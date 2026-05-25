// Replace Feather icon placeholders once DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  feather.replace({ "stroke-width": 2 });
  initTheme();
});

/* ── Theme ──────────────────────────────────────────────────── */
const STORAGE_KEY = "profile-card-theme";

function initTheme() {
  const saved = localStorage.getItem(STORAGE_KEY);
  // Honour OS preference when no saved choice exists
  const prefersDark =
    saved === "dark" ||
    (saved === null && window.matchMedia("(prefers-color-scheme: dark)").matches);

  if (prefersDark) applyTheme("dark");

  document.getElementById("theme-toggle").addEventListener("click", toggleTheme);
  document.getElementById("theme-toggle").addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleTheme();
    }
  });
}

function toggleTheme() {
  const isDark = document.documentElement.dataset.theme === "dark";
  applyTheme(isDark ? "light" : "dark");
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem(STORAGE_KEY, theme);

  const btn = document.getElementById("theme-toggle");
  const isDark = theme === "dark";

  // Swap icon: sun in dark mode, moon in light mode
  btn.innerHTML = isDark
    ? `<i data-feather="sun"  aria-hidden="true"></i><span class="theme-btn__label">Light mode</span>`
    : `<i data-feather="moon" aria-hidden="true"></i><span class="theme-btn__label">Dark mode</span>`;

  btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  btn.setAttribute("aria-pressed", String(isDark));

  // Re-render new icon
  feather.replace({ "stroke-width": 2 });
}
