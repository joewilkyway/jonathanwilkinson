const fs = require("node:fs/promises");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require("playwright");

async function main() {
  const siteDirectory = path.resolve(process.argv[2] || "_site");
  const template = path.join(siteDirectory, "social-preview-cards.html");
  const outputDirectory = path.join(siteDirectory, "social-previews");
  const browser = await chromium.launch();

  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
    await page.goto(pathToFileURL(template).href, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    const cards = page.locator(".social-preview");
    const count = await cards.count();

    for (let index = 0; index < count; index += 1) {
      const card = cards.nth(index);
      const postUrl = await card.getAttribute("data-post-url");
      if (!postUrl || !postUrl.startsWith("/") || /[?#]/.test(postUrl)) {
        throw new Error(`Invalid post URL for social preview: ${postUrl}`);
      }

      const suffix = postUrl.endsWith("/") ? "preview.png" : ".png";
      const output = path.resolve(outputDirectory, `.${decodeURIComponent(postUrl)}${suffix}`);
      if (!output.startsWith(`${outputDirectory}${path.sep}`)) {
        throw new Error(`Social preview path escapes output directory: ${postUrl}`);
      }

      await card.scrollIntoViewIfNeeded();
      const photo = card.locator("img");
      try {
        await photo.evaluate(image => image.decode());
      } catch (error) {
        throw new Error(`Cannot load photo for ${postUrl}: ${await photo.getAttribute("src")}`, { cause: error });
      }
      const size = await card.boundingBox();
      if (!size || size.width !== 1200 || size.height !== 630) {
        throw new Error(`Unexpected preview dimensions for ${postUrl}`);
      }
      const image = await card.screenshot({ animations: "disabled" });
      if (image.length > 5_000_000) throw new Error(`Social preview exceeds 5 MB: ${postUrl}`);
      await fs.mkdir(path.dirname(output), { recursive: true });
      await fs.writeFile(output, image);
      console.log(`Generated ${path.relative(siteDirectory, output)}`);
    }

    await fs.unlink(template);
    await fs.unlink(path.join(siteDirectory, "social-preview.css"));
    console.log(`Generated ${count} social preview${count === 1 ? "" : "s"}.`);
  } finally {
    await browser.close();
  }
}

main().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
