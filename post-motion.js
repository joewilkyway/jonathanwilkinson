const decorations = document.querySelectorAll(
  ".post-content .taped-photo, .post-content .typing-code, .post-content .pencil-underline, .post-content .taped-note"
);

function prepareTyping(block) {
  const code = block.querySelector("pre code");
  if (!code || code.dataset.typingPrepared) return;

  const walker = document.createTreeWalker(code, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);

  const segmenter = typeof Intl.Segmenter === "function"
    ? new Intl.Segmenter(undefined, { granularity: "grapheme" })
    : null;
  if (!segmenter && /[^\x00-\x7f]/.test(code.textContent)) return;

  const segments = textNodes.map(node => segmenter
    ? Array.from(segmenter.segment(node.textContent), part => part.segment)
    : Array.from(node.textContent));
  const characterCount = Math.min(1000, segments.reduce(
    (count, characters) => count + characters.filter(character => !/\s/.test(character)).length, 0
  ));
  const step = Math.min(.045, 3 / Math.max(characterCount - 1, 1));
  let index = 0;

  textNodes.forEach((node, nodeIndex) => {
    const fragment = document.createDocumentFragment();
    let unchanged = "";
    segments[nodeIndex].forEach(character => {
      if (/\s/.test(character) || index >= characterCount) {
        unchanged += character;
        return;
      }
      if (unchanged) {
        fragment.appendChild(document.createTextNode(unchanged));
        unchanged = "";
      }
      const span = document.createElement("span");
      span.className = "typing-character";
      span.style.animationDelay = `${index * step}s`;
      span.textContent = character;
      fragment.appendChild(span);
      index += 1;
    });
    if (unchanged) fragment.appendChild(document.createTextNode(unchanged));
    node.replaceWith(fragment);
  });
  code.dataset.typingPrepared = "true";
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (entry.target.classList.contains("typing-code") &&
            window.matchMedia("(prefers-reduced-motion: no-preference)").matches) {
          prepareTyping(entry.target);
        }
        entry.target.classList.add("is-in-view");
      } else {
        entry.target.classList.remove("is-in-view");
      }
    });
  }, { rootMargin: "0px 0px -15% 0px" });
  decorations.forEach(element => observer.observe(element));
}
