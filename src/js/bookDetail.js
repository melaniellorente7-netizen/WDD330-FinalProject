import { getWorkDetails, getWorkRatings } from "./openLibrary.js";
import { showAuthorInfo } from "./authorInfo.js";
import { addBookToReadingList } from "./storage.js";



const dialog = document.querySelector('#book-detail-dialog');
const closeButton = document.querySelector('#book-detail-close');
const saveButton = document.querySelector("#book-detail-save");
let selectedBook = null;

closeButton.addEventListener("click", () => dialog.close());

saveButton.addEventListener("click", () => {
    const wasAdded = addBookToReadingList(selectedBook);
    saveButton.textContent = wasAdded
        ? "Added to My Reading List"
        : "Already in My Reading List";
});




export async function showBookDetails(book) {

    selectedBook = book;
    saveButton.textContent = "Add to My Reading List";
    const titleElement = document.querySelector('#book-detail-title');
    const authorElement = document.querySelector('#book-detail-author');
    const coverElement = document.querySelector('#book-detail-cover');
    const descriptionElement = document.querySelector("#book-detail-description");
    const subjectList = document.querySelector('#book-detail-subjects');
    const pages = document.querySelector('#book-detail-pages');
    const published = document.querySelector('#book-detail-published');
    const ratingElement = document.querySelector('#book-detail-rating');


    titleElement.textContent = book.title;
    authorElement.replaceChildren();

    const authorNames = Array.isArray(book.author_name) ? book.author_name : [];
    const authorKeys = Array.isArray(book.author_key) ? book.author_key : [];

    if (authorNames.length === 0) {
        authorElement.textContent = "Unknown author";
    } else {
        authorNames.forEach((name, index) => {
            if (index > 0) {
                authorElement.appendChild(document.createTextNode(", "));
            }

            const authorKey = authorKeys[index];

            if (authorKey) {
                const authorButton = document.createElement("button");
                authorButton.type = "button";
                authorButton.textContent = name;
                authorButton.addEventListener("click", () => {
                    dialog.close();
                    showAuthorInfo(authorKey, name);
                });
                authorElement.appendChild(authorButton);
            } else {
                authorElement.appendChild(document.createTextNode(name));
            }
        });
    }

    if (book.cover_i) {
        coverElement.src = `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`;
        coverElement.alt = `Cover of ${book.title}`;
        coverElement.hidden = false;
    } else {
        coverElement.hidden = true;
        coverElement.removeAttribute("src");
    }
    descriptionElement.textContent = "Loading details...";
    subjectList.textContent = "";
    pages.textContent = book.number_of_pages_median
        ? `${book.number_of_pages_median} (median)`
        : "Not available";

    const publishedDate = Array.isArray(book.publish_date)
        ? book.publish_date[0]
        : book.publish_date || book.first_publish_year;
    published.textContent = publishedDate || "Not available";
    ratingElement.textContent = "Loading rating..."

    dialog.showModal();

    try {
        const work = await getWorkDetails(book.key);
        const subjects = Array.isArray(work.subjects)
            ? work.subjects.slice(0, 4)
            : [];

        if (typeof work.description === "string") {
            descriptionElement.textContent = work.description;
        } else if (work.description && work.description.value) {
            descriptionElement.textContent = work.description.value;
        } else {
            descriptionElement.textContent = "No description available.";
        }

        if (subjects.length === 0) {
            const item = document.createElement("li");
            item.textContent = "No categories available.";
            subjectList.appendChild(item);
        } else {
            subjects.forEach((subject) => {
                const item = document.createElement("li");
                item.textContent = subject;
                subjectList.appendChild(item);
            });
        }
    } catch (error) {
        console.error(error);
        descriptionElement.textContent = "Could not load book details.";
    }

    try {
        const ratings = await getWorkRatings(book.key);
        const average = ratings.summary ? ratings.summary.average : null;

        if (typeof average === "number") {
            ratingElement.textContent = `${average.toFixed(1)} / 5`;
        } else {
            ratingElement.textContent = "No ratings yet.";
        }
    } catch (error) {
        console.error(error);
        ratingElement.textContent = "Rating unavailable.";
    }


}

