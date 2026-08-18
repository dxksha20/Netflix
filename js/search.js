// ====================================================
// search.js — handles search.html
// Relies on browse.js being loaded first, since it reuses
// window.NETFLIX_MOVIES and window.NETFLIX_createMovieCard.
// ====================================================

function runSearch(query) {
  const grid = document.getElementById("search-grid");
  const emptyMsg = document.getElementById("search-empty");
  if (!grid) return;

  grid.innerHTML = "";
  const trimmed = query.trim().toLowerCase();

  if (!trimmed) {
    emptyMsg.hidden = true;
    return;
  }

  const movies = window.NETFLIX_MOVIES.filter((movie) => {
    const haystack = [movie.title, ...movie.genres, ...movie.tags].join(" ").toLowerCase();
    return haystack.includes(trimmed);
  });

  if (movies.length === 0) {
    emptyMsg.hidden = false;
    emptyMsg.textContent = `Your search for "${query}" did not have any matches.`;
    return;
  }

  emptyMsg.hidden = true;
  movies.forEach((movie) => grid.appendChild(window.NETFLIX_createMovieCard(movie)));
}

// Keep a short list of searches in the browser for the next visit.
function saveRecentSearch(query) {
  const cleanQuery = query.trim();
  if (cleanQuery.length < 2) return;
  let searches = JSON.parse(localStorage.getItem("netflix_recent_searches") || "[]");
  searches = searches.filter((item) => item.toLowerCase() !== cleanQuery.toLowerCase());
  searches.unshift(cleanQuery);
  localStorage.setItem("netflix_recent_searches", JSON.stringify(searches.slice(0, 5)));
}

function renderRecentSearches(input) {
  const container = document.getElementById("recent-searches");
  if (!container) return;
  const searches = JSON.parse(localStorage.getItem("netflix_recent_searches") || "[]");
  container.innerHTML = searches.length ? "<span>Recent:</span>" : "";
  searches.forEach((search) => {
    const button = document.createElement("button");
    button.textContent = search;
    button.addEventListener("click", () => { input.value = search; runSearch(search); });
    container.appendChild(button);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("search-input");
  if (!input) return;

  // Pre-fill from a ?q= query string, e.g. search.html?q=heist
  const params = new URLSearchParams(window.location.search);
  const initialQuery = params.get("q") || "";
  if (initialQuery) input.value = initialQuery;
  runSearch(initialQuery);
  renderRecentSearches(input);

  input.addEventListener("input", (event) => runSearch(event.target.value));
  input.addEventListener("change", () => { saveRecentSearch(input.value); renderRecentSearches(input); });
  document.querySelectorAll("#search-chips button").forEach((button) => {
    button.addEventListener("click", () => { input.value = button.textContent; runSearch(input.value); saveRecentSearch(input.value); renderRecentSearches(input); });
  });
});
