export function setupQuote() {
  const quoteButton = document.querySelector("#get-quote-btn");
  const quoteText = document.querySelector("#quote-text");
  const quoteAuthor = document.querySelector("#quote-author");
  const quoteStatus = document.querySelector("#quote-status");
  const quoteBlock = document.querySelector(".reading-quote blockquote");

  quoteButton.addEventListener("click", async () => {
    quoteButton.disabled = true;
    quoteStatus.textContent = "Loading quote...";

    try {
      const response = await fetch("https://dummyjson.com/quotes/random");

      if (!response.ok) {
        throw new Error(`DummyJSON request failed: ${response.status}`);
      }

      const quote = await response.json();

      if (!quote || !quote.quote || !quote.author) {
        throw new Error("DummyJSON returned an invalid quote.");
      }

      quoteText.textContent = quote.quote;
      quoteAuthor.textContent = quote.author;
      quoteStatus.textContent = "";
      quoteBlock.classList.remove("quote-enter");
      requestAnimationFrame(() => quoteBlock.classList.add("quote-enter"));
    } catch (error) {
      console.error("Could not load a quote from DummyJSON.", error);
      quoteStatus.textContent = "Could not load a quote. Please try again.";
    } finally {
      quoteButton.disabled = false;
    }
  });
}