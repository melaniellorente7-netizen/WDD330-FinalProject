import { getRandomBook } from "./openLibrary.js";
import { createBookCard } from "./bookCard.js";

export async function showRandomBook() {
  const randomCard = document.querySelector("#random-book-card");
  randomCard.textContent = "Choosing a random book...";

  try {
    const book = await getRandomBook();
    randomCard.replaceChildren(createBookCard(book));
  } catch (error) {
    console.error(error);
    randomCard.textContent = "Could not load a random book. Please try again.";
  }
}