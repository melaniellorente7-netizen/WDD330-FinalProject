export async function searchBooks(query, page) {
  const searchTerm = query || "subject:fiction";
  const offset = (page - 1) * 12;
  const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(searchTerm)}&limit=12&offset=${offset}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Could not load books from Open Library.");
  }

  const data = await response.json();
  return data.docs;
}