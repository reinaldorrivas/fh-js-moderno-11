import { quoteBtn, mainElement } from "../constants/global";

/**
 *
 * @returns {Promise<object>} Breaking Bad quote with autor
 */
const fetchQuote = async () => {
  const response = await fetch("https://api.breakingbadquotes.xyz/v1/quotes");
  const data = await response.json();

  return data[0];
};

const loadingContent = () => {
  const element = document.body.querySelector(mainElement);

  element.innerHTML = /* html */ `
    <h2>Loading...</h2>
  `;
};

const renderQuote = (quoteData) => {
  const element = document.body.querySelector(mainElement);
  const container = document.createElement("section");
  const quoteHeading = document.createElement("h2");
  const quoteContainer = document.createElement("blockquote");

  quoteHeading.textContent = quoteData.author;
  quoteContainer.textContent = quoteData.quote;

  container.append(quoteHeading, quoteContainer);
  element.replaceChildren(container);
};

const getQuote = async () => {
  const btn = document.body.querySelector(quoteBtn);

  btn.disabled = true;

  try {
    const quoteData = await fetchQuote();
    renderQuote(quoteData);
  } catch (error) {
    console.error(error);
    element.innerHTML = /* html */ `<p>No se encontró la data.</p>`;
  } finally {
    btn.disabled = false;
  }
};

/**
 *
 * @param {string} mainElement
 */
export const BreakingBadApp = async () => {
  const element = document.body.querySelector(mainElement);
  const btn = document.body.querySelector(quoteBtn);

  if (!element) {
    throw new Error(`No se encontró el elemento: ${mainElement}`);
  }

  if (!btn) {
    throw new Error(`No se encontró el elemento: ${quoteBtn}`);
  }

  loadingContent();
  getQuote();

  btn.addEventListener("click", () => {
    loadingContent();
    getQuote();
  });
};
