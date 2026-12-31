document.querySelectorAll(".post-content .photo-carousel").forEach(list => {
  const slides = Array.from(list.children).filter(item => item.tagName === "LI");
  if (slides.length < 2) return;

  const carousel = document.createElement("section");
  carousel.className = "photo-carousel-frame";
  carousel.setAttribute("aria-label", list.getAttribute("aria-label") || "Photo gallery");
  carousel.setAttribute("aria-roledescription", "carousel");
  list.before(carousel);
  carousel.appendChild(list);

  const controls = document.createElement("div");
  controls.className = "photo-carousel-controls";

  const previous = document.createElement("button");
  previous.type = "button";
  previous.className = "photo-carousel-arrow annotation-sticker";
  previous.setAttribute("aria-label", "Previous photo");
  previous.textContent = "←";

  const status = document.createElement("span");
  status.className = "photo-carousel-status";
  status.setAttribute("aria-live", "polite");
  status.setAttribute("aria-atomic", "true");

  const next = document.createElement("button");
  next.type = "button";
  next.className = "photo-carousel-arrow annotation-sticker";
  next.setAttribute("aria-label", "Next photo");
  next.textContent = "→";

  controls.append(previous, status, next);
  carousel.appendChild(controls);

  let current = 0;
  const show = index => {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      slide.hidden = slideIndex !== current;
    });
    status.textContent = `Photo ${current + 1} of ${slides.length}`;
  };
  previous.addEventListener("click", () => show(current - 1));
  next.addEventListener("click", () => show(current + 1));
  show(0);
});
