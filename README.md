# Electronic engineering portfolio

This site uses Jekyll to turn Markdown files into blog posts; no HTML is needed
to write them. Its GitHub Actions workflow builds and publishes changes from
`main`, including generated social sharing images.

### One-time GitHub Pages setup

1. Commit and push the workflow and site changes to `main`.
2. On GitHub, open the repository's **Settings > Pages**. Under **Build and
   deployment > Source**, select **GitHub Actions**.
3. Open the **Actions** tab and check **Build and deploy Pages**. If the first
   run failed before the source was changed, select **Run workflow** to run it
   again. The existing site stays online until a new deployment succeeds.

The workflow must succeed before generated sharing images are available.

## Write a post

1. On GitHub, open the repository's **Code** tab and choose **Add file > Create new file**.
2. Name the file `_posts/YYYY-MM-DD-your-title.md`, replacing the date and title.
   For example: `_posts/2026-11-24-my-first-project.md`. Use today's date or an
   earlier date; future-dated posts are omitted until the site is rebuilt after
   their date arrives.
3. Paste the following into the editor and replace the example text:

   ```markdown
   ---
   layout: post
   title: "My first project"
   featured: true
   description: "A short introduction to my project."
   image: /images/project.jpg
   tags: [Electronics, Prototyping]
   ---

   Write your introduction here.

   ## What I made

   Describe your project here.

   ![A description of the photo](../images/project.jpg)
   ```

4. Upload a photo as described below, or delete the `image:` line and the image
   line in the post if you do not need one. Choose **Commit changes** and commit
   to `main`.

The lines between `---` tell Jekyll how to publish the post. Keep them at the
very top of the file. Every post appears automatically on the Journals page,
newest first. To edit a post later, open its file under `_posts`, click the
pencil icon, and commit your changes.

## Choose selected work and tile details

The homepage's Selected Work section shows posts with `featured: true` in their
top section. Change it to `featured: false`, or remove the line, to show a post
only on the Journals page. You can feature as many posts as you like; they
appear newest first.

The optional `description:` is the short text shown on the tile. If omitted, the
first paragraph of the post is used. The optional `image:` selects a tile photo
from the `images` folder, and `tags:` adds labels below the description. If you
omit `image:`, the tile uses a built-in illustration instead. These fields can be
added to existing posts too, between the `---` lines at the top.

The Journals page has a search box for post titles, descriptions, tags and body
text. Search runs in the reader's browser; nothing is sent to a search service.
Without JavaScript, the search box is hidden and all journals remain available.

The taped journal spotlight at the top of the homepage picks from **all published
posts** at random on each page load, independently of `featured`. It uses the
same image and description fields as the tiles. The same post can be picked
again; with only one post, that post is always shown. If JavaScript is disabled,
the latest post is shown instead.

Markdown supports headings (`## Heading`), **bold** (`**bold**`), lists (`- item`),
and links (`[link text](https://example.com)`). GitHub's editor has a Preview
tab so you can check your writing before committing.

### Notebook-style posts

Ordinary Markdown gets the notebook styling automatically:

- Start a paragraph with `>` for a highlighted note.
- Use backticks for `inline code`, or wrap multiple lines in triple backticks for
  a code block. On narrow screens, long code lines wrap visually; copying keeps
  the original line breaks.
- Use `-` or `1.` for lists, `---` on its own line for a hand-drawn divider,
  and Markdown tables for measurements.
- Add images using the format below; they get a paper frame automatically.

The GitHub editor's preview may look different from the published site.

### Image sizing and navigation

Images are responsive by default. GitHub Pages uses Kramdown, which supports
image attributes and CSS classes after a Markdown image:

```markdown
![A small centered image](../images/project.jpg){: width="320" .post-image-center}
```

Available classes are `.post-image-small`, `.post-image-medium`,
`.post-image-wide`, `.post-image-center`, `.post-image-left`, and
`.post-image-right`. A table of contents can link to headings with fragments
such as `[The results](#the-results)`. Keep those fragments in sync if you
rename a heading. See the unpublished formatting test post for examples.

GitHub Pages does not render math expressions automatically. Posts that need
math can set `math: true` in their front matter to load MathJax.

### Search and sharing previews

The homepage, Journals page and posts include search descriptions and social
sharing metadata. When GitHub Actions publishes the site, it creates a
notebook-style sharing image for each post using its title, `description:` and
`image:`. Without a description it uses the opening excerpt; without an image
it uses the site-wide image in `_config.yml`. Long text may be shortened to fit.

To use your own finished sharing image instead, add
`social_image: /images/my-share-image.jpg` to the post's front matter. The
homepage and Journals page use the `social_image:` in `_config.yml`. Use public
images you have permission to share. Platforms may crop images or cache old
previews; after publishing, check a URL with
[LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/).

For an optional local check of the generated images, complete the local Ruby
setup below and install Node.js 22, then run:

```sh
npm ci
npx playwright install chromium
BUNDLE_PATH=vendor/bundle bundle exec jekyll build --config _config.yml,_config-social.yml --unpublished
npm run generate-social-previews
```

The PNGs are in `_site/social-previews/posts/`. The regular local preview and
the previous branch-based publishing method continue to use ordinary photos
for sharing until the GitHub Actions workflow is enabled.

The site also generates `sitemap.xml` from published pages and posts. To connect
it to Google Search Console after publishing:

1. Open [Google Search Console](https://search.google.com/search-console/) and
   add a **URL-prefix** property for
   `https://joewilkyway.github.io/jonathanwilkinson/`.
2. Choose HTML file verification, download the file Google provides, and add it
   unchanged to the repository root. Commit and publish it, then use Google's
   **Verify** button. Keep the file in place to maintain verification.
3. In Search Console's **Sitemaps** section, submit `sitemap.xml`.

Verification requires access to your Google account and cannot be completed by
the site itself. Google decides whether and when to index pages; a sitemap does
not guarantee indexing or a particular search-result description.

### Show a UI screenshot

Put `{: .ui-screenshot}` immediately after an image to give it a browser-style
frame instead of the photo frame:

```markdown
![Describe what the interface shows](../images/screenshot.png)
{: .ui-screenshot}
```

The frame scales to the post width without cropping. For a smaller frame, use
`{: .ui-screenshot .ui-screenshot-medium}` instead. To let readers open the
original image at full size, wrap the image in a Markdown link:

```markdown
[![Describe what the interface shows](../images/screenshot.png)](../images/screenshot.png){: aria-label="Open the full-size interface screenshot"}
{: .ui-screenshot}
```

Replace both image paths and the descriptions. The browser bar is decorative,
not an interactive interface. The formatting test post includes an example;
GitHub's Markdown preview will not show the finished frame.

### Optional notebook animations

The formatting test post demonstrates four optional effects. Put the
appropriate line immediately after a Markdown element:

~~~markdown
## An underlined heading
{: .pencil-underline}

![A photo](../images/project.jpg)
{: .taped-photo}

```python
print("hello")
```
{: .typing-code}

> A note on the project.
{: .taped-note}
~~~

The photo and tape settle, the underline draws in, and code brightens one
character at a time as each item enters view. Code remains visible and
selectable throughout. Leave a blank line before a taped photo so the tape
attaches to the photo rather than the preceding paragraph. Scroll away and
back to replay an effect. Animations are
disabled for reduced-motion preferences; without JavaScript or
IntersectionObserver, decorations remain static. For long code blocks, the
typing effect covers the first 1,000 non-space characters. Browsers without
grapheme segmentation leave non-ASCII code static so its characters stay intact.

### Make an image collage

Copy the contents of `_includes/collage-example.md` into a post, with a blank
line before and after the list. Replace the image paths and descriptions, edit
or remove the captions, and update the `aria-label` to describe the group.
Copy or remove list items to add or remove photos. Keep captions indented and
leave a blank line before each caption and between list items, but not between
the final item or caption and the attribute line.

Photos resize and rearrange to fit the available space without cropping.
Add `{: .collage-wide}` after an item's `*` to make it span the full collage
width, or remove it to let the image sit alongside others. Keep the final
`{: .post-collage ...}` line immediately after the list: it applies the collage
styling. These attributes are Kramdown extensions, so GitHub's Markdown preview
may not show the finished layout. The unpublished formatting test post shows an
example.

### Make a photo carousel

Paste this into a post, leaving a blank line before and after the list:

```markdown
* ![Side view of a mini pump](../images/mini_pump_side.JPEG)

  The pump from the side

* ![Inside the mini pump](../images/inside_mini_pump.JPEG)

  A look inside

* ![The mini pump in action](../images/mini_pump_in_action.JPEG)

  The pump in action
{: .photo-carousel aria-label="Mini pump photographs"}
```

Replace the image paths, descriptions and captions with your own, and change
the `aria-label` to describe the collection. Add or remove list items as needed;
keep captions indented and leave a blank line before each caption and between
items. Keep the final attribute line directly after the list.

Readers can use the sticker arrows to move between photos; the carousel wraps
around and never advances on its own. Images keep their proportions and are not
cropped. If JavaScript is unavailable, all photos and captions are shown. A
single photo is shown without arrows. GitHub's Markdown preview may look
different; see the unpublished formatting test post in the local preview.

### Annotate a photo

On a Mac, open the local tool from the repository root with:

```sh
open _tools/annotate.html
```

Choose a photo, enter a description, and click the photo to add numbered notes.
You can edit or remove notes and adjust their positions with the X and Y fields.
Use **Add marker at centre** if you prefer not to click the image. Copy the
generated Markdown into a post, with a blank line before and after it.

The tool runs locally and does not upload the photo. Put the same file in
`images` before publishing. Numbered links appear over the photo and lead to
the notes, which remain visible even if JavaScript is disabled. See the
unpublished formatting test post for an example. The attribute syntax is a
Kramdown extension, so GitHub's Markdown preview will look different.

## Add a photo to a post

1. Open the `images` folder on GitHub and choose **Add file > Upload files**.
2. Drag and drop your photo onto the upload area and commit it to `main`. Use a
   simple filename without spaces, such as `project.jpg`.
3. In the post, add `![Description of the photo](../images/project.jpg)`,
   replacing the description and filename. Filenames are case-sensitive.

Images are limited to standard dynamic range in browsers that support the CSS
`dynamic-range-limit` property. Browsers without support may still display HDR
images brightly; export photos as SDR before uploading if consistent brightness
across browsers is important.

All repository files and posts are public. Do not upload anything private.

## Customize the portfolio

- Edit `index.html` to update the introduction, interests, and contact link.
- Edit the name label in both `index.html` and `journals.html` to change the
  notebook-style header.
- Feature journal posts to choose the projects displayed on the homepage.
- Adjust colours and styling in `style.css`.
- The seamless paper texture in `images/paper-texture.webp` is derived from
  `slightly-textured-wallpaper-pattern.jpg` and tiled across the notebook page,
  project cards, and portrait frame. Its low-opacity detail is baked into the
  image; `background-size` controls the texture scale without changing the ruling.
- The portrait currently uses `images/me.jpeg`. To change it, upload a square
  photo to `images`, then update the image path and its `alt` text in
  `index.html`. The frame, shadow and corner tape are applied automatically.
- `baseurl` in `_config.yml` is set for this repository's project-site address.
  Update it if the repository is renamed or a custom domain is configured.

Bootstrap and the optional Google Fonts are loaded from CDNs; the page uses
system fonts if the fonts are unavailable.

## Publishing

In the repository's **Settings > Pages**, choose **GitHub Actions** as the
source, as described in the setup above. Jekyll must process the files, so
opening `index.html` directly in a browser does not produce the finished site.

## Preview locally

Install Ruby, then install Bundler 2.4.22:

```sh
gem install --user-install bundler -v 2.4.22 --no-document
```

Then install the site's gems and start the preview:

```sh
BUNDLE_PATH=vendor/bundle bundle install
BUNDLE_PATH=vendor/bundle bundle exec jekyll serve --baseurl "" --unpublished --livereload
```

Open `http://localhost:4000`. Jekyll rebuilds the site and refreshes the browser
when files change; `--unpublished` includes the formatting test post without
publishing it to GitHub Pages. `Gemfile` pins Jekyll and its GFM parser to the
versions used by GitHub Pages, without installing the full set of Pages plugins.
The gems are installed under the ignored `vendor/` folder, not into the system
Ruby.
