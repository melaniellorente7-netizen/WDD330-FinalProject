import { getAuthorDetails, getAuthorWorks } from "./openLibrary.js";

const authorDialog = document.querySelector('#author-info-dialog');
const closeButton = document.querySelector('#author-info-close');

closeButton.addEventListener("click", () => authorDialog.close());

export async function showAuthorInfo(authorKey,authorName) {
 const title = document.querySelector('#author-info-title');
 const bio = document.querySelector('#author-info-bio');
 const topWorks = document.querySelector('#author-top-works');
 const otherWorks = document.querySelector('#author-other-works');

 title.textContent = authorName;
 bio.textContent = "Loading biography...";
 topWorks.textContent = "";
 otherWorks.textContent = "";

 authorDialog.showModal();

  try {
    const author = await getAuthorDetails(authorKey);
    const biography =
      typeof author.bio === "string"
        ? author.bio
        : author.bio && author.bio.value;

    bio.textContent = biography || "No biography available.";
  } catch (error) {
    console.error(error);
    bio.textContent = "Could not load biography.";
  }

  try {
  const worksData = await getAuthorWorks(authorKey);
  const works = Array.isArray(worksData.entries) ? worksData.entries : [];

  const renderWorks = (items, list, emptyMessage) => {
    if (items.length === 0) {
      const item = document.createElement("li");
      item.textContent = emptyMessage;
      list.appendChild(item);
      return;
    }

    items.forEach((work) => {
      const item = document.createElement("li");
      item.textContent = work.title || "Untitled work";
      list.appendChild(item);
    });
  };

  renderWorks(works.slice(0, 5), topWorks, "No featured works available.");
  renderWorks(works.slice(5, 10), otherWorks, "No other books available.");
} catch (error) {
  console.error(error);

  [topWorks, otherWorks].forEach((list) => {
    const item = document.createElement("li");
    item.textContent = "Could not load author works.";
    list.appendChild(item);
  });
}

}