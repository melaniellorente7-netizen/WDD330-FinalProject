export function setupSearchBar(onSearch) {
  const searchForm = document.querySelector("#search-form");
  const searchInput = document.querySelector("#search-input");

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    onSearch(searchInput.value.trim());
  });
}
