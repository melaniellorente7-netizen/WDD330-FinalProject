export async function searchBooks(query, page) {
  const searchTerm = query || "subject:fiction";
  const offset = (page - 1) * 12;
  const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(searchTerm)}&limit=12&offset=${offset}&fields=key,title,author_name,cover_i,number_of_pages_median,publish_date,first_publish_year,author_key`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Could not load books from Open Library.");
  }

  const data = await response.json();
  return data.docs;
}

export async function getWorkDetails(key) {
  const url = `https://openlibrary.org${key}.json`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Could not load book details from Open Library Services")
  }

  return response.json();
}

export async function getWorkRatings(key) {
  const url = `https://openlibrary.org${key}/ratings.json`
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Could not load book ratings from Open Library Services")
  }
  return response.json();
}

export async function getAuthorDetails(authorKey) {
  const url = `https://openlibrary.org/authors/${authorKey}.json`
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Could not load author details from Open Library Services")
  }
  return response.json();
}

export async function getAuthorWorks(authorKey) {
  const url = `https://openlibrary.org/authors/${authorKey}/works.json?limit=10`
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Could not load author books from Open Library Services")
  }
  return response.json();
}

export async function getRandomBook() {
  const url =
    "https://openlibrary.org/search.json?q=subject%3Afiction%20AND%20cover_i%3A%2A&limit=30&sort=random&fields=key,title,author_name,cover_i,number_of_pages_median,publish_date,first_publish_year,author_key";

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error("Could not load a random book from Open Library.");
  }

  const data = await response.json();

  if (!data.docs || data.docs.length === 0) {
    throw new Error("Open Library did not return any books with covers.");
  }

  const randomIndex = Math.floor(Math.random() * data.docs.length);
  return data.docs[randomIndex];
}