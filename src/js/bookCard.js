export function createBookCard(book, interactive = true) {
  const card = document.createElement("article");
  card.classList.add("book-card");

  if (interactive) {
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `See details for ${book.title}`);
    card.tabIndex = 0;
    card.addEventListener("click", async () => {
      const { showBookDetails } = await import("./bookDetail.js");
      showBookDetails(book);
    });
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        card.click();
      }
    });
  }

  if (book.cover_i) {
    const cover = document.createElement("img");
    cover.src = `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`;
    cover.alt = `Cover of ${book.title}`;
    card.appendChild(cover);
  }

  const content = document.createElement("div");
  content.classList.add("book-card-content");

  const title = document.createElement("h3");
  title.textContent = book.title;
  content.appendChild(title);

  const author = document.createElement("p");
  author.textContent = book.author_name
    ? book.author_name.join(", ")
    : "Unknown author";
  content.appendChild(author);

  card.appendChild(content);
  return card;
}

export function showBooks(books, addMore = false) {
  const booksGrid = document.querySelector("#books-grid");
  if (!addMore) {
    booksGrid.innerHTML = "";
  }

  if (books.length === 0 && !addMore) {
    booksGrid.textContent = "No books found.";
    return;
  }

  books.forEach((book) => {
    booksGrid.appendChild(createBookCard(book));
  });
}

