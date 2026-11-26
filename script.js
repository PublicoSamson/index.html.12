const FALLBACK_QUOTES = [
  { quote: "The best way to predict the future is to create it.", author: "Peter Drucker" },
  { quote: "Small progress every day adds up to big results.", author: "Unknown" },
  { quote: "Simplicity is about subtracting the obvious and adding the meaningful.", author: "John Maeda" }
];

const quoteTextEl = document.getElementById("quote-text");
const quoteAuthorEl = document.getElementById("quote-author");
const newQuoteBtn = document.getElementById("new-quote-btn");
const postsContainerEl = document.getElementById("posts-container");

function renderQuote(quote, author) {
  if (quoteTextEl) quoteTextEl.textContent = "${quote}";
  if (quoteAuthorEl) quoteAuthorEl.textContent = author ? — ${author} : "";
}

async function loadQuote() {
  if (quoteTextEl) quoteTextEl.textContent = "Loading quote...";
  try {
    const res = await fetch("https://dummyjson.com/quotes/random");
    if (!res.ok) throw new Error(HTTP ${res.status});
    const data = await res.json();
    renderQuote(data.quote, data.author);
  } catch (err) {
    console.warn("Quote API fallback used:", err);
    const pick = FALLBACK_QUOTES[Math.floor(Math.random() * FALLBACK_QUOTES.length)];
    renderQuote(pick.quote, pick.author);
  }
}

function loadPosts() {
  if (!postsContainerEl) return;
  const posts = JSON.parse(localStorage.getItem("blogPosts") || "[]");
  postsContainerEl.innerHTML = "";

  if (posts.length === 0) {
    postsContainerEl.innerHTML = "<p>No posts yet. Click + New Post to create one.</p>";
    return;
  }

  posts.forEach((post) => {
    const card = document.createElement("article");
    card.className = "post-card";
    card.innerHTML = `
      <h2>${post.title || "Untitled Post"}</h2>
      <p>${post.content || ""}</p>
    `;
    postsContainerEl.appendChild(card);
  });
}

if (newQuoteBtn) {
  newQuoteBtn.addEventListener("click", loadQuote);
}

loadQuote();
loadPosts();