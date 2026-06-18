// =====================
// IMAGE LOAD DETECTION
// =====================
document.querySelectorAll(".movie-list-item-img").forEach((img) => {
  if (img.complete) {
    img.classList.add("loaded");
  } else {
    img.addEventListener("load", () => img.classList.add("loaded"));
  }
});

// =====================
// MOVIE LIST SCROLL
// =====================
const ITEM_WIDTH = 290;

document.querySelectorAll(".movie-list-wrapper").forEach((wrapper) => {
  const list      = wrapper.querySelector(".movie-list");
  const leftArrow = wrapper.querySelector(".arrow-left");
  const rightArrow = wrapper.querySelector(".arrow-right");

  let offset = 0;

  function getMaxOffset() {
    return list.scrollWidth - wrapper.offsetWidth;
  }

  function updateArrows() {
    leftArrow.style.opacity  = offset <= 0 ? "0.2" : "0.6";
    rightArrow.style.opacity = offset >= getMaxOffset() ? "0.2" : "0.6";
  }

  rightArrow.addEventListener("click", () => {
    const max = getMaxOffset();
    offset = offset + ITEM_WIDTH >= max ? max : offset + ITEM_WIDTH;
    list.style.transform = `translateX(-${offset}px)`;
    updateArrows();
  });

  leftArrow.addEventListener("click", () => {
    offset = offset - ITEM_WIDTH <= 0 ? 0 : offset - ITEM_WIDTH;
    list.style.transform = `translateX(-${offset}px)`;
    updateArrows();
  });

  updateArrows();
});

// =====================
// DARK MODE TOGGLE
// =====================
const toggleBall = document.querySelector(".toggle-ball");
const toggle     = document.querySelector(".toggle");

function activateDarkMode() {
  document.body.classList.add("dark");
  localStorage.setItem("theme", "dark");
}

function activateLightMode() {
  document.body.classList.remove("dark");
  localStorage.setItem("theme", "light");
}

toggleBall.addEventListener("click", () => {
  document.body.classList.contains("dark") ? activateLightMode() : activateDarkMode();
});

toggle.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") toggleBall.click();
});

if (localStorage.getItem("theme") === "dark") activateDarkMode();