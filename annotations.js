document.querySelectorAll(".post-content img.annotated-photo").forEach((image, imageIndex) => {
  const paragraph = image.parentElement;
  const notes = paragraph && paragraph.nextElementSibling;
  if (!paragraph || paragraph.tagName !== "P" || paragraph.children.length !== 1 ||
      !notes || notes.tagName !== "OL" || !notes.classList.contains("photo-notes")) {
    console.warn("An annotated photo must be followed by a photo-notes list.", image);
    return;
  }

  const frame = document.createElement("span");
  frame.className = "annotation-frame";
  image.replaceWith(frame);
  frame.appendChild(image);

  const overlay = document.createElement("span");
  overlay.className = "annotation-overlay";
  frame.appendChild(overlay);

  Array.from(notes.children).forEach((note, noteIndex) => {
    const x = Number(note.dataset.x);
    const y = Number(note.dataset.y);
    if (!note.hasAttribute("data-x") || !note.hasAttribute("data-y") ||
        !Number.isFinite(x) || !Number.isFinite(y) || x < 0 || x > 100 || y < 0 || y > 100) {
      console.warn("An annotation needs x and y coordinates between 0 and 100.", note);
      return;
    }

    let id = `photo-note-${imageIndex + 1}-${noteIndex + 1}`;
    while (document.getElementById(id)) id += "-note";
    note.id = id;

    const marker = document.createElement("a");
    marker.className = "annotation-marker annotation-sticker";
    marker.href = `#${id}`;
    marker.textContent = String(noteIndex + 1);
    marker.setAttribute("aria-label", `Go to note ${noteIndex + 1}: ${note.textContent.trim()}`);
    marker.style.left = `clamp(16px, ${x}%, calc(100% - 16px))`;
    marker.style.top = `clamp(16px, ${y}%, calc(100% - 16px))`;
    marker.addEventListener("click", event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (location.hash !== `#${id}`) history.pushState(null, "", `#${id}`);
      note.tabIndex = -1;
      note.focus({ preventScroll: true });
      note.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "auto" });
    });
    overlay.appendChild(marker);
  });
});
