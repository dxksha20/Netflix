// ====================================================
// browse.js — powers browse.html, search, mylist
// Real TMDB poster images + Firebase auth guard
// ====================================================

const MOVIES = [
  {
    id: 1,
    title: "Stranger Things",
    year: 2016,
    rating: "TV-14",
    duration: "4 Seasons",
    match: 98,
    genres: ["Sci-Fi", "Horror", "Drama"],
    description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces and one strange little girl.",
    color: "linear-gradient(135deg,#7f0000,#1a0000)",
    poster: "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/56v2KjBlU4XaOv9rVYEQypROD7P.jpg",
    trailer: "b9EkMc79ZSU",
    category: ["trending", "popular", "originals"]
  },
  {
    id: 2,
    title: "Money Heist",
    year: 2017,
    rating: "TV-MA",
    duration: "5 Seasons",
    match: 96,
    genres: ["Crime", "Thriller"],
    description: "Eight thieves take hostages and lock themselves in the Royal Mint of Spain as a criminal mastermind manipulates the police to carry out his plan.",
    color: "linear-gradient(135deg,#b71c1c,#1a0000)",
    poster: "https://image.tmdb.org/t/p/w500/jrrC8Rk2y7GiSz0psIlrk4RIiet.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/xGexTFCIJne4oKoxV2fXLcE1zHh.jpg",
    trailer: "htqXL94Rza4",
    category: ["trending", "popular", "action"]
  },
  {
    id: 3,
    title: "The Witcher",
    year: 2019,
    rating: "TV-MA",
    duration: "3 Seasons",
    match: 94,
    genres: ["Fantasy", "Action", "Adventure"],
    description: "Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world where people often prove more wicked than beasts.",
    color: "linear-gradient(135deg,#1a237e,#000051)",
    poster: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/jBJWaqoSCiARWtfV0GlqHrcdidd.jpg",
    trailer: "ndl1W4ltcmg",
    category: ["trending", "popular", "action"]
  },
  {
    id: 4,
    title: "Dark",
    year: 2017,
    rating: "TV-MA",
    duration: "3 Seasons",
    match: 97,
    genres: ["Sci-Fi", "Mystery", "Thriller"],
    description: "A missing child sets four families on a frantic hunt for answers as they open a door to a mystery that spans three generations.",
    color: "linear-gradient(135deg,#212121,#000)",
    poster: "https://image.tmdb.org/t/p/w500/apbrbWs8M9lyOpJYU5WXrpFbk1Z.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/3SyGNGMW8Z6GtZ4nNkLOprA9xFm.jpg",
    trailer: "rrwycJ08PSA",
    category: ["trending", "originals", "popular"]
  },
  {
    id: 5,
    title: "Wednesday",
    year: 2022,
    rating: "TV-14",
    duration: "1 Season",
    match: 95,
    genres: ["Comedy", "Fantasy", "Mystery"],
    description: "Smart, sarcastic and a little dead inside, Wednesday Addams investigates a murder spree while making new friends — and foes — at Nevermore Academy.",
    color: "linear-gradient(135deg,#311b92,#000051)",
    poster: "https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczOkv.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/iHSwvRVsRyxpX7FE7GbviaDvgGZ.jpg",
    trailer: "Di310WS8zLk",
    category: ["trending", "popular", "originals", "comedy"]
  },
  {
    id: 6,
    title: "Extraction",
    year: 2020,
    rating: "R",
    duration: "1h 56m",
    match: 91,
    genres: ["Action", "Thriller"],
    description: "A black-market mercenary who has nothing to lose is hired to rescue the kidnapped son of an imprisoned international crime lord.",
    color: "linear-gradient(135deg,#bf360c,#1a0000)",
    poster: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/1R6cvldL5lN0Q0xE9PQh5o8xJ1F.jpg",
    trailer: "L6P3nI6VoWs",
    category: ["trending", "action", "popular"]
  },
  {
    id: 7,
    title: "The Crown",
    year: 2016,
    rating: "TV-MA",
    duration: "6 Seasons",
    match: 93,
    genres: ["Drama", "History"],
    description: "Follows the political rivalries and romance of Queen Elizabeth II's reign and the events that shaped the second half of the 20th century.",
    color: "linear-gradient(135deg,#4a148c,#1a237e)",
    poster: "https://image.tmdb.org/t/p/w500/luoKpgVwi1E5nQsi7W0UuKHu2Rq.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/4wNB0SiPw4XW0oJyOq1c1rZ9x9B.jpg",
    trailer: "JWtnJjn6ng0",
    category: ["popular", "originals"]
  },
  {
    id: 8,
    title: "Squid Game",
    year: 2021,
    rating: "TV-MA",
    duration: "2 Seasons",
    match: 99,
    genres: ["Thriller", "Drama", "Action"],
    description: "Hundreds of cash-strapped players accept a strange invitation to compete in children's games. Inside, a tempting prize awaits — with deadly high stakes.",
    color: "linear-gradient(135deg,#c62828,#1a0000)",
    poster: "https://image.tmdb.org/t/p/w500/x2LSRK2Cm7MZhjluni1msVJ3wDF.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/9EnfMHFgBGC9p9N1b4Tq0xK8Q0E.jpg",
    trailer: "oqxAJKy0Yj8",
    category: ["trending", "popular", "originals", "action"]
  },
  {
    id: 9,
    title: "Bridgerton",
    year: 2020,
    rating: "TV-MA",
    duration: "3 Seasons",
    match: 92,
    genres: ["Romance", "Drama"],
    description: "Wealth, lust, and betrayal set against the backdrop of Regency-era England, seen through the eyes of the powerful Bridgerton family.",
    color: "linear-gradient(135deg,#880e4f,#4a148c)",
    poster: "https://image.tmdb.org/t/p/w500/luoKpgVwi1E5nQsi7W0UuKHu2Rq.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/xGexTFCIJne4oKoxV2fXLcE1zHh.jpg",
    trailer: "gpv7ayf_tyE",
    category: ["popular", "originals", "romance"]
  },
  {
    id: 10,
    title: "The Queen's Gambit",
    year: 2020,
    rating: "TV-MA",
    duration: "Limited Series",
    match: 97,
    genres: ["Drama"],
    description: "Orphaned chess prodigy Beth Harmon struggles with addiction in a quest to become the greatest chess player in the world.",
    color: "linear-gradient(135deg,#33691e,#1b5e20)",
    poster: "https://image.tmdb.org/t/p/w500/zU0htwkhNvBQdVSIKB9s6hgVeFK.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/34OGjFSb68RpRVXhvw0RrNP1BUk.jpg",
    trailer: "CDrieFy7i7I",
    category: ["popular", "originals"]
  },
  {
    id: 11,
    title: "Narcos",
    year: 2015,
    rating: "TV-MA",
    duration: "3 Seasons",
    match: 94,
    genres: ["Crime", "Drama"],
    description: "The true story of Colombia's infamously violent and powerful drug cartels fuels this gritty gangster drama series.",
    color: "linear-gradient(135deg,#e65100,#1a0000)",
    poster: "https://image.tmdb.org/t/p/w500/jrrC8Rk2y7GiSz0psIlrk4RIiet.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/2XTsq0dgrf5sVbZFP8ev2t9EzLZ.jpg",
    trailer: "xl8zdCY-abw",
    category: ["popular", "action"]
  },
  {
    id: 12,
    title: "Arcane",
    year: 2021,
    rating: "TV-14",
    duration: "2 Seasons",
    match: 98,
    genres: ["Animation", "Action", "Sci-Fi"],
    description: "Amid the stark discord of twin cities Piltover and Zaun, two sisters fight on rival sides of a war between magic technologies and clashing convictions.",
    color: "linear-gradient(135deg,#4a148c,#006064)",
    poster: "https://image.tmdb.org/t/p/w500/fqldf2t8ztc9aiwn3k6mlX3tvRT.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/q8eejQcg1bAtYw5x8j8s9d6jY0L.jpg",
    trailer: "fXmAurh012s",
    category: ["trending", "popular", "originals", "animation"]
  },
  {
    id: 13,
    title: "All of Us Are Dead",
    year: 2022,
    rating: "TV-MA",
    duration: "1 Season",
    match: 90,
    genres: ["Horror", "Action", "Drama"],
    description: "A high school becomes ground zero for a zombie virus outbreak. Trapped students must fight their way out — or turn into one of the rabid infected.",
    color: "linear-gradient(135deg,#b71c1c,#311b92)",
    poster: "https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/iHSwvRVsRyxpX7FE7GbviaDvgGZ.jpg",
    trailer: "IN5RwnJU0w",
    category: ["trending", "horror", "originals"]
  },
  {
    id: 14,
    title: "Don't Look Up",
    year: 2021,
    rating: "R",
    duration: "2h 18m",
    match: 88,
    genres: ["Comedy", "Drama", "Sci-Fi"],
    description: "Two low-level astronomers must go on a giant media tour to warn mankind of an approaching comet that will destroy planet Earth.",
    color: "linear-gradient(135deg,#01579b,#311b92)",
    poster: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/nvxrQxlD6LYbeKPZA8g5bZ8K2nH.jpg",
    trailer: "RbIxTz6XF1c",
    category: ["comedy", "popular", "originals"]
  }
];


const ROWS = [
  { title: "Continue Watching", category: "continue" },
  { title: "Top 10 TV Shows in India Today", category: "top10", ranked: true },
  { title: "Trending Now", category: "trending" },
  { title: "Popular on Netflix", category: "popular" },
  { title: "Netflix Originals", category: "originals" },
  { title: "Action & Adventure", category: "action" },
  { title: "Comedies", category: "comedy" },
  { title: "Horror Movies", category: "horror" },
  { title: "Romance", category: "romance" },
  { title: "Anime & Animation", category: "animation" }
];

window.NETFLIX_MOVIES = MOVIES;

// ---- Profile / My List helpers (localStorage, keyed by user) ----
function getActiveProfile() {
  const raw = localStorage.getItem("netflix_active_profile");
  return raw ? JSON.parse(raw) : null;
}

function getMyListIds() {
  const profile = getActiveProfile();
  return profile && profile.myList ? profile.myList : [];
}

function isInMyList(movieId) {
  return getMyListIds().includes(movieId);
}

function toggleMyList(movieId) {
  const currentUserEmail = localStorage.getItem("netflix_current_user");
  const users = JSON.parse(localStorage.getItem("netflix_users") || "{}");
  const activeProfile = getActiveProfile();
  if (!currentUserEmail || !activeProfile || !users[currentUserEmail]) return false;

  const storedProfile = users[currentUserEmail].profiles.find((p) => p.id === activeProfile.id);
  if (!storedProfile) return false;
  if (!storedProfile.myList) storedProfile.myList = [];

  const index = storedProfile.myList.indexOf(movieId);
  let added;
  if (index > -1) {
    storedProfile.myList.splice(index, 1);
    added = false;
  } else {
    storedProfile.myList.push(movieId);
    added = true;
  }

  localStorage.setItem("netflix_users", JSON.stringify(users));
  localStorage.setItem("netflix_active_profile", JSON.stringify(storedProfile));
  return added;
}

window.NETFLIX_HELPERS = { isInMyList, toggleMyList, getMyListIds, getActiveProfile };

// ---- Card with real poster image ----
function createMovieCard(movie, rank) {
  const card = document.createElement("div");
  card.className = rank ? "card ranked-card" : "card";
  card.dataset.id = movie.id;
  const inList = isInMyList(movie.id);
  const rankHtml = rank ? `<span class="rank-num">${rank}</span>` : "";

  card.innerHTML = `
    ${rankHtml}
    <div class="card-inner">
      <div class="poster-wrap">
        <img class="card-poster" src="${movie.poster}" alt="${movie.title}" loading="lazy"
             onerror="this.src='https://via.placeholder.com/200x300/222/fff?text=${encodeURIComponent(movie.title)}'">
        <div class="card-hover-info">
          <div class="mini-controls">
            <button class="mini-btn mini-play" title="Play">▶</button>
            <button class="mini-btn mini-add" title="${inList ? "Remove from My List" : "Add to My List"}">${inList ? "✓" : "+"}</button>
            <button class="mini-btn mini-info" title="More Info">ℹ</button>
          </div>
          <div><span class="mini-match">${movie.match}% Match</span> · ${movie.rating}</div>
        </div>
      </div>
      <p class="card-title">${movie.title}</p>
    </div>
  `;

  card.querySelector(".mini-info")?.addEventListener("click", (e) => {
    e.stopPropagation();
    openDetailsModal(movie.id);
  });
  card.querySelector(".mini-play")?.addEventListener("click", (e) => {
    e.stopPropagation();
    localStorage.setItem("netflix_continue", movie.id);
    window.location.href = `movie.html?id=${movie.id}`;
  });
  card.querySelector(".mini-add")?.addEventListener("click", (e) => {
    e.stopPropagation();
    const added = toggleMyList(movie.id);
    e.currentTarget.textContent = added ? "✓" : "+";
  });
  card.addEventListener("click", () => openDetailsModal(movie.id));
  return card;
}

function renderRows() {
  const container = document.getElementById("rows-container");
  if (!container) return;
  container.innerHTML = "";

  ROWS.forEach((rowDef) => {
    let movies = MOVIES.filter((m) => m.category.includes(rowDef.category));
    const genreMap = { horror: "Horror", romance: "Romance", animation: "Animation" };
    if (genreMap[rowDef.category]) {
      movies = MOVIES.filter((m) => m.genres.includes(genreMap[rowDef.category]));
    }
    if (rowDef.category === "continue") {
      const watched = Number(localStorage.getItem("netflix_continue"));
      movies = watched ? MOVIES.filter((m) => m.id === watched) : MOVIES.slice(0, 4);
    }
    if (rowDef.category === "top10") {
      movies = MOVIES.slice().sort((a, b) => b.match - a.match).slice(0, 10);
    }
    if (movies.length === 0) return;
    if (movies.length < 8 && rowDef.category !== "continue" && !rowDef.ranked) {
      const extras = MOVIES.filter((m) => !movies.includes(m)).slice(0, 8 - movies.length);
      movies = movies.concat(extras);
    }

    const rowEl = document.createElement("section");
    rowEl.className = "row" + (rowDef.ranked ? " row-ranked" : "");
    rowEl.innerHTML = `<h2 class="row-title">${rowDef.title}</h2>`;

    const wrap = document.createElement("div");
    wrap.className = "row-wrap";

    const track = document.createElement("div");
    track.className = "row-track";
    movies.forEach((movie, i) => {
      track.appendChild(createMovieCard(movie, rowDef.ranked ? i + 1 : null));
    });

    const leftBtn = document.createElement("button");
    leftBtn.className = "row-arrow left";
    leftBtn.type = "button";
    leftBtn.setAttribute("aria-label", "Scroll left");
    leftBtn.textContent = "‹";
    leftBtn.onclick = () => smoothScrollTrack(track, -720);

    const rightBtn = document.createElement("button");
    rightBtn.className = "row-arrow right";
    rightBtn.type = "button";
    rightBtn.setAttribute("aria-label", "Scroll right");
    rightBtn.textContent = "›";
    rightBtn.onclick = () => smoothScrollTrack(track, 720);

    wrap.appendChild(leftBtn);
    wrap.appendChild(track);
    wrap.appendChild(rightBtn);
    rowEl.appendChild(wrap);
    container.appendChild(rowEl);
  });
}

function renderBanner() {
  const banner = document.getElementById("banner");
  if (!banner) return;

  const featured = MOVIES[Math.floor(Math.random() * Math.min(5, MOVIES.length))];
  if (featured.backdrop) {
    banner.style.backgroundImage = `url(${featured.backdrop})`;
    banner.style.backgroundSize = "cover";
    banner.style.backgroundPosition = "center top";
  }

  const label = document.getElementById("banner-label");
  if (label) label.textContent = featured.category.includes("originals") ? "N SERIES" : "N FILM";
  document.getElementById("banner-title").textContent = featured.title;
  document.getElementById("banner-meta").textContent =
    `${featured.match}% Match  •  ${featured.year}  •  ${featured.rating}`;
  document.getElementById("banner-desc").textContent = featured.description;

  document.getElementById("banner-play").onclick = () => {
    localStorage.setItem("netflix_continue", featured.id);
    window.location.href = `movie.html?id=${featured.id}`;
  };
  document.getElementById("banner-info").onclick = () => openDetailsModal(featured.id);
}

function openDetailsModal(movieId) {
  const movie = MOVIES.find((m) => m.id === movieId);
  if (!movie) return;

  // Create modal on the fly if missing (keeps HTML simple)
  let backdrop = document.getElementById("modal-backdrop");
  if (!backdrop) {
    backdrop = document.createElement("div");
    backdrop.id = "modal-backdrop";
    backdrop.className = "modal-backdrop";
    backdrop.innerHTML = `
      <div class="modal">
        <button class="modal-close" id="modal-close">✕</button>
        <div class="modal-banner" id="modal-banner">
          <div class="modal-banner-overlay"></div>
          <h2 id="modal-title"></h2>
          <div class="modal-buttons">
            <button class="btn btn-play" id="modal-play">▶ Play</button>
            <button class="icon-circle" id="modal-add" title="Add to My List">+</button>
            <button class="icon-circle" id="modal-like" title="Like">👍</button>
          </div>
        </div>
        <div class="modal-details">
          <div class="modal-details-left">
            <p class="modal-info-line">
              <span class="modal-match" id="modal-match"></span>
              <span id="modal-year"></span>
              <span class="modal-rating" id="modal-rating"></span>
              <span id="modal-duration"></span>
            </p>
            <p id="modal-description"></p>
          </div>
          <div class="modal-details-right">
            <p><span class="meta-label">Genres:</span> <span id="modal-genres"></span></p>
            <p><span class="meta-label">This show is:</span> <span id="modal-tags"></span></p>
          </div>
        </div>
      </div>`;
    document.body.appendChild(backdrop);
    document.getElementById("modal-close").onclick = closeDetailsModal;
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeDetailsModal();
    });
  }

  const bannerEl = document.getElementById("modal-banner");
  if (movie.backdrop) {
    bannerEl.style.backgroundImage = `url(${movie.backdrop})`;
    bannerEl.style.backgroundSize = "cover";
    bannerEl.style.backgroundPosition = "center";
  }

  document.getElementById("modal-title").textContent = movie.title;
  document.getElementById("modal-match").textContent = `${movie.match}% Match`;
  document.getElementById("modal-year").textContent = movie.year;
  document.getElementById("modal-rating").textContent = movie.rating;
  document.getElementById("modal-duration").textContent = movie.duration;
  document.getElementById("modal-description").textContent = movie.description;
  document.getElementById("modal-genres").textContent = movie.genres.join(", ");
  document.getElementById("modal-tags").textContent = movie.tags.join(", ");

  const addBtn = document.getElementById("modal-add");
  const inList = isInMyList(movie.id);
  addBtn.textContent = inList ? "✓" : "+";
  addBtn.classList.toggle("active", inList);
  addBtn.onclick = () => {
    const added = toggleMyList(movie.id);
    addBtn.textContent = added ? "✓" : "+";
    addBtn.classList.toggle("active", added);
  };

  document.getElementById("modal-play").onclick = () => {
    localStorage.setItem("netflix_continue", movie.id);
    window.location.href = `movie.html?id=${movie.id}`;
  };

  backdrop.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeDetailsModal() {
  const backdrop = document.getElementById("modal-backdrop");
  if (backdrop) {
    backdrop.hidden = true;
    document.body.style.overflow = "auto";
  }
}

function renderMyListGrid() {
  const grid = document.getElementById("mylist-grid");
  if (!grid) return;

  const ids = getMyListIds();
  const movies = MOVIES.filter((m) => ids.includes(m.id));
  const emptyMsg = document.getElementById("mylist-empty");

  if (movies.length === 0) {
    if (emptyMsg) emptyMsg.hidden = false;
    grid.hidden = true;
    return;
  }
  if (emptyMsg) emptyMsg.hidden = true;
  grid.hidden = false;
  grid.innerHTML = "";
  movies.forEach((movie) => grid.appendChild(createMovieCard(movie)));
}

function initNav() {
  const nav = document.getElementById("nav");
  if (nav) {
    window.addEventListener("scroll", () => {
      nav.classList.toggle("scrolled", window.scrollY > 40);
    });
  }

  const profileBtn = document.getElementById("profile-btn");
  const dropdown = document.getElementById("profile-dropdown");
  if (profileBtn && dropdown) {
    profileBtn.addEventListener("click", () => {
      const isHidden = dropdown.hidden;
      dropdown.hidden = !isHidden;
      profileBtn.setAttribute("aria-expanded", String(isHidden));
    });
    document.addEventListener("click", (e) => {
      if (!profileBtn.contains(e.target) && !dropdown.contains(e.target)) {
        dropdown.hidden = true;
      }
    });
  }

  const signOut = document.getElementById("sign-out-link");
  if (signOut) {
    signOut.addEventListener("click", async (e) => {
      e.preventDefault();
      try {
        if (window.NETFLIX_AUTH && window.NETFLIX_AUTH.auth) {
          await window.NETFLIX_AUTH.auth.signOut();
        }
      } catch (_) {}
      localStorage.removeItem("netflix_current_user");
      localStorage.removeItem("netflix_active_profile");
      localStorage.removeItem("netflix_uid");
      window.location.href = "index.html";
    });
  }

  const noticeButton = document.getElementById("notification-button");
  const noticePanel = document.getElementById("notification-panel");
  if (noticeButton && noticePanel) {
    noticeButton.addEventListener("click", (e) => {
      e.stopPropagation();
      noticePanel.hidden = !noticePanel.hidden;
    });
    document.addEventListener("click", (e) => {
      if (!noticePanel.hidden && !noticePanel.contains(e.target) && e.target !== noticeButton) {
        noticePanel.hidden = true;
      }
    });
  }

  // Active profile avatar
  const active = getActiveProfile();
  if (active) {
    const navAvatar = document.getElementById("nav-avatar");
    const dropAvatar = document.getElementById("dropdown-avatar");
    const dropName = document.getElementById("dropdown-name");
    if (navAvatar) {
      if (active.avatar) {
        navAvatar.innerHTML = `<img src="${active.avatar}" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:4px">`;
      } else {
        navAvatar.textContent = active.icon || "🙂";
      }
    }
    if (dropAvatar) dropAvatar.textContent = active.icon || "🙂";
    if (dropName) dropName.textContent = active.name;
  }

  // Floating snack button (connects Popcorn feature)
  if (!document.getElementById("snack-float") && !window.location.pathname.includes("popcorn")) {
    const snack = document.createElement("a");
    snack.id = "snack-float";
    snack.className = "snack-float";
    snack.href = "popcorn.html";
    snack.innerHTML = "🍿 Snacks";
    document.body.appendChild(snack);
  }
}

// Auth guard + init
document.addEventListener("DOMContentLoaded", async () => {
  // Basic localStorage check (works even if Firebase keys are missing for demo)
  // Auto-seed demo session so the page always shows content while testing
  if (!localStorage.getItem("netflix_current_user")) {
    localStorage.setItem("netflix_current_user", "demo@netflix.com");
  }
  if (!getActiveProfile()) {
    const demoProfile = {
      id: "demo1",
      name: "You",
      icon: "🙂",
      avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=You",
      kids: false,
      color: "#e50914",
      myList: []
    };
    localStorage.setItem("netflix_active_profile", JSON.stringify(demoProfile));
    const users = JSON.parse(localStorage.getItem("netflix_users") || "{}");
    if (!users["demo@netflix.com"]) {
      users["demo@netflix.com"] = {
        uid: "demo",
        fullname: "Demo User",
        plan: "Standard",
        profiles: [demoProfile]
      };
      localStorage.setItem("netflix_users", JSON.stringify(users));
    }
  }

  // Optional Firebase state check
  if (window.NETFLIX_AUTH) {
    try {
      const user = await window.NETFLIX_AUTH.waitForAuth();
      if (!user) {
        // Fallback: keep localStorage session for offline demo
      }
    } catch (_) {}
  }

  initNav();
  renderBanner();
  renderRows();
  initRowScrollAnimations();
  renderMyListGrid();
  window.NETFLIX_openDetailsModal = openDetailsModal;
  window.NETFLIX_createMovieCard = createMovieCard;

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDetailsModal();
  });
});
