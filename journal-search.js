const searchForm = document.querySelector(".journal-search");

if (searchForm) {
  const searchInput = document.querySelector("#journal-search-input");
  const searchStatus = document.querySelector("#journal-search-status");
  const cards = Array.from(document.querySelectorAll("[data-search]"));

  function updateSearch() {
    const query = searchInput.value.trim().toLocaleLowerCase();
    const terms = query ? query.split(/\s+/) : [];
    let matches = 0;

    cards.forEach(card => {
      const text = card.dataset.search.toLocaleLowerCase();
      const visible = terms.every(term => text.includes(term));
      card.hidden = !visible;
      if (visible) matches += 1;
    });

    if (!query) {
      searchStatus.textContent = "";
    } else if (matches === 0) {
      searchStatus.textContent = "No journals found. Try another search.";
    } else {
      searchStatus.textContent = `Showing ${matches} of ${cards.length} ${cards.length === 1 ? "journal" : "journals"}.`;
    }
  }

  searchForm.addEventListener("submit", event => event.preventDefault());
  searchInput.addEventListener("input", updateSearch);
  updateSearch();
  searchForm.hidden = false;
}
