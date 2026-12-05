import { getReadingList, updateBookStatus, removeBookFromReadingList } from "./storage.js";
import { createBookCard } from "./bookCard.js";

const containers = {
    "to-be-read": document.querySelector("#to-be-read-books"),
    reading: document.querySelector("#reading-books"),
    finished: document.querySelector("#finished-books"),
};

function renderReadingList() {
    const books = getReadingList();

    Object.values(containers).forEach((container) => {
        container.replaceChildren();
    });

    books.forEach((book) => {
        const container = containers[book.status];

        if (!container) {
            throw new Error(`Unknown reading status: ${book.status}`);
        }

        const card = createBookCard(book, false);
        card.classList.add("reading-list-card");
        const statusSelect = document.createElement("select");
        statusSelect.setAttribute(
            "aria-label",
            `Change reading status for ${book.title}`
        );

        const options = [
            ["to-be-read", "To Be Read"],
            ["reading", "Reading"],
            ["finished", "Finished"],
        ];

        options.forEach(([value, label]) => {
            const option = document.createElement("option");
            option.value = value;
            option.textContent = label;
            statusSelect.appendChild(option);
        });

        statusSelect.value = book.status;
        statusSelect.addEventListener("change", () => {
            if (!updateBookStatus(book.key, statusSelect.value)) {
                throw new Error(`Could not update status for ${book.key}`);
            }

            renderReadingList();
        });

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.textContent = "Remove";
        removeButton.setAttribute(
            "aria-label",
            `Remove ${book.title} from reading list`
        );
        removeButton.addEventListener("click", () => {
            if (!removeBookFromReadingList(book.key)) {
                throw new Error(`Could not remove ${book.key} from the reading list`);
            }

            renderReadingList();
        });

        card.append(statusSelect, removeButton);
        container.appendChild(card);
    });
}

renderReadingList();