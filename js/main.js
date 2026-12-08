import { I18N } from "./i18n.js?v=7";

const html = document.documentElement;

function currentLang() {
  return html.dataset.lang === "en" ? "en" : "ru";
}

function currentTheme() {
  return html.dataset.theme === "light" ? "light" : "dark";
}

function setNamedMeta(attr, key, value) {
  if (!value) return;
  const node = document.querySelector(`meta[${attr}="${key}"]`);
  if (node) node.setAttribute("content", value);
}

function translate(key) {
  const table = I18N[currentLang()];
  if (!Object.prototype.hasOwnProperty.call(table, key)) {
    console.warn("Missing translation:", currentLang(), key);
    return null;
  }
  return table[key];
}

function applyI18n() {
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const value = translate(el.dataset.i18n);
    if (value !== null) el.textContent = value;
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    const value = translate(el.dataset.i18nAria);
    if (value !== null) el.setAttribute("aria-label", value);
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    const value = translate(el.dataset.i18nAlt);
    if (value !== null) el.alt = value;
  });

  const title = translate("meta.title");
  const description = translate("meta.description");
  if (title) document.title = title;
  const meta = document.querySelector('meta[name="description"]');
  if (meta && description) meta.setAttribute("content", description);
  setNamedMeta("property", "og:title", title);
  setNamedMeta("property", "og:description", description);
  setNamedMeta("property", "og:locale", currentLang() === "en" ? "en_US" : "ru_RU");
  setNamedMeta("name", "twitter:title", title);
  setNamedMeta("name", "twitter:description", description);
  setNamedMeta("property", "og:url", "https://xypherax.github.io/portfolio/");
  setNamedMeta("property", "og:image", "https://xypherax.github.io/portfolio/assets/portrait.png");
  html.lang = currentLang();

  document.querySelectorAll("[data-lang-set]").forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.langSet === currentLang() ? "true" : "false");
  });

  const themeButton = document.querySelector("[data-theme-toggle]");
  if (themeButton) {
    const labelKey = currentTheme() === "dark" ? "a11y.themeToLight" : "a11y.themeToDark";
    const label = translate(labelKey);
    if (label) themeButton.setAttribute("aria-label", label);
    themeButton.setAttribute("aria-pressed", currentTheme() === "dark" ? "true" : "false");
  }

  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) {
    themeColor.setAttribute("content", currentTheme() === "light" ? "#f3efe6" : "#0c0c0b");
  }
}

function store(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    console.warn("Preference was not saved.", error);
  }
}

function setLang(next) {
  html.dataset.lang = next === "en" ? "en" : "ru";
  store("lang", html.dataset.lang);
  applyI18n();
}

function setTheme(next) {
  html.dataset.theme = next === "light" ? "light" : "dark";
  store("theme", html.dataset.theme);
  applyI18n();
}

document.querySelectorAll("[data-lang-set]").forEach((button) => {
  button.addEventListener("click", () => setLang(button.dataset.langSet));
});

document.querySelector("[data-theme-toggle]")?.addEventListener("click", () => {
  setTheme(currentTheme() === "dark" ? "light" : "dark");
});

const header = document.querySelector(".site-header");
const markHeader = () => header?.classList.toggle("is-scrolled", window.scrollY > 8);
markHeader();
window.addEventListener("scroll", markHeader, { passive: true });

const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".nav a")];

if ("IntersectionObserver" in window && sections.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          if (link.getAttribute("href") === `#${entry.target.id}`) {
            link.setAttribute("aria-current", "true");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px", threshold: 0 },
  );
  sections.forEach((section) => observer.observe(section));
}

document.querySelectorAll(".project").forEach((card) => {
  const body = card.querySelector(".project-body");
  const sync = () => body?.toggleAttribute("inert", !card.open);
  sync();
  card.addEventListener("toggle", sync);
});

const motionOk = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
if (motionOk && "IntersectionObserver" in window) {
  const reveal = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        reveal.unobserve(entry.target);
      });
    },
    { threshold: 0.12 },
  );
  document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));
}

const year = document.querySelector("[data-year]");
if (year) year.textContent = String(new Date().getFullYear());

applyI18n();
