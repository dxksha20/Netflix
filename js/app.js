// ====================================================
// app.js — landing page (index.html)
// ====================================================

const TRENDING_PREVIEW = [
  { title: "Stranger Things", img: "https://image.tmdb.org/t/p/w500/49WJfeN0moxb9IPfGn8AIqMGskD.jpg" },
  { title: "Money Heist", img: "https://image.tmdb.org/t/p/w500/jrrC8Rk2y7GiSz0psIlrk4RIiet.jpg" },
  { title: "Wednesday", img: "https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczOkv.jpg" },
  { title: "The Witcher", img: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg" },
  { title: "Squid Game", img: "https://image.tmdb.org/t/p/w500/x2LSRK2Cm7MZhjluni1msVJ3wDF.jpg" },
  { title: "Arcane", img: "https://image.tmdb.org/t/p/w500/fqldf2t8ztc9aiwn3k6mlX3tvRT.jpg" }
];

function renderTrendingRow() {
  const row = document.getElementById("trending-row");
  if (!row) return;

  TRENDING_PREVIEW.forEach((movie, index) => {
    const card = document.createElement("div");
    card.className = "trending-card";

    const img = document.createElement("img");
    img.src = movie.img;
    img.alt = `${movie.title} poster`;
    img.onerror = () => { img.src = "https://via.placeholder.com/190x270/222/fff?text=" + encodeURIComponent(movie.title); };

    const rank = document.createElement("span");
    rank.className = "rank";
    rank.textContent = index + 1;

    const titleTag = document.createElement("span");
    titleTag.className = "title-tag";
    titleTag.textContent = movie.title;

    card.appendChild(img);
    card.appendChild(rank);
    card.appendChild(titleTag);
    row.appendChild(card);
  });
}

function wireEmailForm(formId, inputId) {
  const form = document.getElementById(formId);
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = document.getElementById(inputId).value.trim();
    if (!email) return;
    window.location.href = `signup.html?email=${encodeURIComponent(email)}`;
  });
}

function wireFaqAccordion() {
  const items = document.querySelectorAll(".faq-item");
  items.forEach((item) => {
    const question = item.querySelector(".faq-question");
    question.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      items.forEach((other) => other.classList.remove("open"));
      if (!isOpen) item.classList.add("open");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderTrendingRow();
  wireEmailForm("email-form", "hero-email");
  wireEmailForm("email-form-2", "faq-email");
  wireFaqAccordion();
});

// Smooth entrance for feature sections
document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll(".feature, .trending-feature, .faq");
  if (!sections.length || !("IntersectionObserver" in window)) {
    sections.forEach((s) => s.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -30px 0px" }
  );
  sections.forEach((s) => io.observe(s));
});
