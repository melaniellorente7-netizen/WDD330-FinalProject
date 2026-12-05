const READING_LIST_KEY = "myReadingList";
const VALID_STATUSES = ["to-be-read", "reading", "finished"];

export function getReadingList() {
    const savedBooks = localStorage.getItem(READING_LIST_KEY);

    if (savedBooks === null) {
        return [];
    }

    try {
        const books = JSON.parse(savedBooks);

        if (!Array.isArray(books)) {
            throw new Error("The saved reading list is not an array.");
        }

        return books;
    } catch (error) {
        console.error("Could not read the saved reading list.", error);
        throw error;
    }
}

export function saveReadingList(books) {
    localStorage.setItem(READING_LIST_KEY, JSON.stringify(books));
}

export function addBookToReadingList(book) {
    if (!book || !book.key) {
        throw new Error("Cannot add a book without a work key");
    }
    const books = getReadingList();
    const alreadySaved = books.some(
        (savedBooks) => savedBooks.key === book.key
    );

    if (alreadySaved) {
        return false;
    }

    books.push({ ...book, status: "to-be-read" });
    saveReadingList(books);
    return true;
}

export function updateBookStatus(bookKey, newStatus) {
    if (!VALID_STATUSES.includes(newStatus)) {
        throw new Error("Invalid reading status.");
    }

    const books = getReadingList();
    const bookIndex = books.findIndex((book) => book.key === bookKey);
    if (bookIndex === -1) {
        return false;
    }

    books[bookIndex] = { ...books[bookIndex], status: newStatus };
    saveReadingList(books);
    return true;
}

export function removeBookFromReadingList(bookKey) {
  const books = getReadingList();
  const updatedBooks = books.filter((book) => book.key !== bookKey);

  if (updatedBooks.length === books.length) {
    return false;
  }

  saveReadingList(updatedBooks);
  return true;
}