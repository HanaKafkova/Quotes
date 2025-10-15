const quoteBox = document.querySelector(".quote-box");
const quoteText = document.querySelector(".quote");
const quoteAuthor = document.querySelector(".author");
const googleBtn = document.querySelector(".google-button");
const nextQuoteBtn = document.querySelector(".next-quote");
const loader = document.querySelector(".loader");

/* Funkce */

// Display loader
const loading = () => {
  loader.hidden = false;
  quoteBox.hidden = true;
};

// Hide loader
const hideLoading = () => {
  if (!loader.hidden) {
    loader.hidden = true;
    quoteBox.hidden = false;
  }
};

// API
const getQuote = () => {
  fetch("https://dummyjson.com/quotes")
    .then((response) => response.json())
    .then((data) => {
      const randomNumber = Math.floor(Math.random() * data["quotes"].length);
      quoteText.textContent = data["quotes"][randomNumber].quote;

      if (data["quotes"][randomNumber].author.includes("(")) {
        const authorArray = data["quotes"][randomNumber].author.split("(");
        quoteAuthor.textContent = authorArray[0];
      } else {
        quoteAuthor.textContent = data["quotes"][randomNumber].author;
      }

      hideLoading();
    });
};

// Google Search
const googleSearch = () => {
  const quote = quoteText.textContent;
  const author = quoteAuthor.textContent;
  const url = `https://www.google.com/search?q=${quote} - ${author}`;
  window.open(url, "_blank");
};

loading();
getQuote();

googleBtn.addEventListener("click", googleSearch);
nextQuoteBtn.addEventListener("click", getQuote);
