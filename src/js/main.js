import { searchBooks } from "./openLibrary.js";
import { showBooks } from "./bookCard.js";
import { setupSearchBar } from "./searchBar.js";
import { setupFilterBar } from "./filterBar.js";
import { showRandomBook } from "./randomBook.js";
import { setupQuote } from "./quote.js";



const booksGrid = document.querySelector("#books-grid");
const loadMoreButton = document.querySelector("#load-more-btn");
const surpriseButton = document.querySelector("#surprise-btn");

setupQuote();
surpriseButton.addEventListener("click", showRandomBook);

let currentQuery = "";
let currentPage = 1;

async function loadBooks(addMore = false) {
  const nextPage = addMore ? currentPage + 1 : 1;

  if (!addMore) {
    currentPage = 0;
    loadMoreButton.hidden = true;
    booksGrid.textContent = "Loading books...";
  }

  try {
    const books = await searchBooks(currentQuery, nextPage);
    showBooks(books, addMore);
    currentPage = nextPage;
    loadMoreButton.hidden = books.length < 12;
  } catch (error) {
    console.error(error);
    if (!addMore) {
      booksGrid.textContent = "Could not load books. Please try again later.";
    }
  }
}

setupSearchBar((query) => {
  currentQuery = query;
  loadBooks();
});

setupFilterBar((genre) => {
  currentQuery = genre ? `subject:${genre}` : "";
  loadBooks();
})

loadMoreButton.addEventListener("click", () => {
  loadBooks(true);
});

loadBooks();