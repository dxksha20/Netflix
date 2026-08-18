/* ====================================================
   movie.js — player, trailer, AI food subtitle popup
==================================================== */

const video = document.getElementById("movie-video");
const playButton = document.getElementById("play");
const centerPlay = document.getElementById("center-play");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const muteButton = document.getElementById("mute");
const fullscreenButton = document.getElementById("fullscreen");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const subtitleButton = document.getElementById("subtitle-button");
const subtitleText = document.getElementById("subtitle-text");
const trailerBtn = document.getElementById("trailer-btn");
const ytContainer = document.getElementById("yt-container");
const ytIframe = document.getElementById("yt-iframe");

let currentMovie = null;
let subtitlesOn = true;
let showingTrailer = false;
let lastFoodCue = null;

/* Mock subtitle timeline (simulates real-time CC analysis) */
const SUBTITLE_CUES = [
  { t: 2,  text: "Hey, grab some popcorn — this is going to be good." },
  { t: 5,  text: "I could really go for a cold drink right now." },
  { t: 9,  text: "Nothing beats pizza on a movie night." },
  { t: 13, text: "Pass the nachos, this scene is intense." },
  { t: 17, text: "Maybe some fries later with the next episode." },
  { t: 21, text: "Chocolate always helps after a plot twist." },
  { t: 25, text: "Should we order ice cream or a burger?" },
  { t: 28, text: "Ramen and tacos sound perfect for binge watching." }
];

const FOOD_KEYWORDS = {
  popcorn: { name: "Butter Popcorn", emoji: "🍿", eta: 18, index: 0 },
  drink:   { name: "Cold Drink", emoji: "🥤", eta: 15, index: 1 },
  pizza:   { name: "Cheesy Veg Pizza", emoji: "🍕", eta: 28, index: 2 },
  burger:  { name: "Double Cheese Burger", emoji: "🍔", eta: 25, index: 3 },
  fries:   { name: "Crispy Salted Fries", emoji: "🍟", eta: 20, index: 4 },
  nachos:  { name: "Loaded Nachos", emoji: "🧀", eta: 22, index: 5 },
  chocolate: { name: "Dark Chocolate Bites", emoji: "🍫", eta: 16, index: 6 },
  ice:     { name: "Chocolate Sundae", emoji: "🍨", eta: 18, index: 7 },
  ramen:   { name: "Spicy Veg Wrap", emoji: "🌯", eta: 24, index: 8 },
  tacos:   { name: "Spicy Veg Wrap", emoji: "🌯", eta: 24, index: 8 }
};

function loadMovie() {
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id")) || Number(localStorage.getItem("netflix_continue")) || 1;
  const movies = window.NETFLIX_MOVIES || [];
  currentMovie = movies.find((m) => m.id === id) || movies[0];
  if (!currentMovie) return;

  document.getElementById("title").textContent = currentMovie.title;
  document.getElementById("meta").textContent =
    `${currentMovie.year} • ${currentMovie.rating} • ${currentMovie.duration}`;
  document.getElementById("desc").textContent = currentMovie.description;
  document.title = `${currentMovie.title} | Netflix Clone`;
  if (currentMovie.poster) video.poster = currentMovie.poster;

  const similar = document.getElementById("similar-row");
  if (similar && movies.length) {
    similar.innerHTML = "";
    movies.filter((m) => m.id !== currentMovie.id).slice(0, 6).forEach((m) => {
      const card = document.createElement("div");
      card.className = "similar-card";
      card.innerHTML = `
        <img src="${m.poster}" alt="${m.title}" loading="lazy"
             onerror="this.src='https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=160&h=230&fit=crop'">
        <p>${m.title}</p>`;
      card.onclick = () => (window.location.href = `movie.html?id=${m.id}`);
      similar.appendChild(card);
    });
  }
}

function playVideo() {
  if (showingTrailer) return;
  video.play();
  playButton.textContent = "⏸";
  centerPlay.style.display = "none";
}
function pauseVideo() {
  video.pause();
  playButton.textContent = "▶";
  centerPlay.style.display = "block";
}

playButton.addEventListener("click", () => (video.paused ? playVideo() : pauseVideo()));
centerPlay.addEventListener("click", () => {
  if (currentMovie && currentMovie.trailer) {
    // Prefer official YouTube trailer
    showingTrailer = true;
    video.pause();
    video.style.display = "none";
    const controls = document.getElementById("video-controls");
    if (controls) controls.style.display = "none";
    centerPlay.style.display = "none";
    ytContainer.hidden = false;
    ytIframe.src = `https://www.youtube.com/embed/${currentMovie.trailer}?autoplay=1&rel=0&modestbranding=1`;
  } else {
    playVideo();
  }
});
video.addEventListener("click", () => (video.paused ? playVideo() : pauseVideo()));

video.addEventListener("timeupdate", () => {
  if (video.duration) progress.value = (video.currentTime / video.duration) * 100;
  currentTimeEl.textContent = formatTime(video.currentTime);
  runSubtitleAI(video.currentTime);
});

progress.addEventListener("input", () => {
  if (video.duration) video.currentTime = (progress.value / 100) * video.duration;
});

video.addEventListener("loadedmetadata", () => {
  durationEl.textContent = formatTime(video.duration);
});

function formatTime(t) {
  if (isNaN(t)) return "0:00";
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return m + ":" + String(s).padStart(2, "0");
}

volume.addEventListener("input", () => {
  video.volume = volume.value;
  muteButton.textContent = video.volume === 0 ? "🔇" : "🔊";
});

muteButton.addEventListener("click", () => {
  video.muted = !video.muted;
  muteButton.textContent = video.muted ? "🔇" : "🔊";
  volume.value = video.muted ? 0 : video.volume || 1;
});

fullscreenButton.addEventListener("click", () => {
  const player = document.getElementById("player");
  if (player.requestFullscreen) player.requestFullscreen();
});

subtitleButton.addEventListener("click", () => {
  subtitlesOn = !subtitlesOn;
  subtitleText.style.display = subtitlesOn ? "block" : "none";
  subtitleButton.style.color = subtitlesOn ? "#e50914" : "white";
  if (!subtitlesOn) subtitleText.textContent = "Subtitles are OFF";
});

if (trailerBtn) trailerBtn.textContent = "▶ Trailer";
trailerBtn.addEventListener("click", () => {
  if (!currentMovie || !currentMovie.trailer) {
    alert("No trailer available for this title.");
    return;
  }
  showingTrailer = true;
  video.pause();
  video.style.display = "none";
  document.getElementById("video-controls").style.display = "none";
  centerPlay.style.display = "none";
  ytContainer.hidden = false;
  ytIframe.src = `https://www.youtube.com/embed/${currentMovie.trailer}?autoplay=1&rel=0`;
});

window.addEventListener("beforeunload", () => { ytIframe.src = ""; });

/* ========== AI Contextual Food Recognition ========== */
function runSubtitleAI(time) {
  if (!subtitlesOn) return;

  // Find active cue
  let active = null;
  for (let i = SUBTITLE_CUES.length - 1; i >= 0; i--) {
    if (time >= SUBTITLE_CUES[i].t) {
      active = SUBTITLE_CUES[i];
      break;
    }
  }
  if (!active) return;

  subtitleText.textContent = 'Subtitle: "' + active.text + '"';
  subtitleText.style.display = "block";

  // Scan for food keywords
  const lower = active.text.toLowerCase();
  for (const key of Object.keys(FOOD_KEYWORDS)) {
    if (lower.includes(key) && lastFoodCue !== active.t + key) {
      lastFoodCue = active.t + key;
      showFoodToast(FOOD_KEYWORDS[key]);
      break;
    }
  }
}

function showFoodToast(food) {
  let toast = document.getElementById("food-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "food-toast";
    toast.className = "food-toast";
    document.body.appendChild(toast);
  }
  toast.innerHTML = `
    <button class="toast-dismiss" aria-label="Dismiss">×</button>
    <div class="toast-body">
      <span class="toast-emoji">${food.emoji}</span>
      <div>
        <strong>Craving ${food.name}?</strong>
        <p>Available nearby — direct delivery in ~${food.eta} mins.</p>
      </div>
    </div>
    <div class="toast-actions">
      <button class="toast-order">Order Now</button>
      <button class="toast-later">Dismiss</button>
    </div>`;
  toast.hidden = false;
  toast.classList.add("show");

  toast.querySelector(".toast-dismiss").onclick = hideFoodToast;
  toast.querySelector(".toast-later").onclick = hideFoodToast;
  toast.querySelector(".toast-order").onclick = () => {
    // Pre-fill cart with this item and go to snacks
    try {
      const cart = JSON.parse(localStorage.getItem("netflix_food_cart") || "[]");
      const found = cart.find((x) => x.index === food.index);
      if (found) found.quantity++;
      else cart.push({ index: food.index, quantity: 1 });
      localStorage.setItem("netflix_food_cart", JSON.stringify(cart));
    } catch (_) {}
    window.location.href = "popcorn.html";
  };

  // Auto-hide after 12s
  clearTimeout(window._foodToastTimer);
  window._foodToastTimer = setTimeout(hideFoodToast, 12000);
}

function hideFoodToast() {
  const toast = document.getElementById("food-toast");
  if (toast) {
    toast.classList.remove("show");
    setTimeout(() => { toast.hidden = true; }, 300);
  }
}

/* Legacy recommend box (kept, secondary) */
const recommend = document.getElementById("recommend");
if (recommend) {
  document.getElementById("close")?.addEventListener("click", () => {
    recommend.style.display = "none";
  });
  setTimeout(() => { recommend.style.display = "block"; }, 8000);
}

document.addEventListener("DOMContentLoaded", () => {
  if (!localStorage.getItem("netflix_current_user")) {
    window.location.href = "login.html";
    return;
  }
  loadMovie();
// Auto-play YouTube trailer for a real online video experience
function autoPlayTrailer() {
  if (currentMovie && currentMovie.trailer && ytIframe) {
    const video = document.getElementById("movie-video");
    const ytBox = document.getElementById("yt-container");
    if (video) video.hidden = true;
    if (ytBox) ytBox.hidden = false;
    ytIframe.src = "https://www.youtube.com/embed/" + currentMovie.trailer + "?autoplay=1&rel=0&modestbranding=1";
  }
}
setTimeout(autoPlayTrailer, 400);
});
