/**
 * SCRIPT JAVASCRIPT 2 - interfata.js
 * Funcționalitate: gestionează componentele interactivale ale paginii.
 * Toate mesajele sunt în limba română, cu diacritice.
 */

export function initMeniuMobil() {
  const buton = document.getElementById("buton-meniu-mobil");
  const meniu = document.getElementById("meniu-mobil");
  if (!buton || !meniu) return;

  buton.addEventListener("click", () => {
    const deschis = meniu.classList.contains("hidden");
    if (deschis) {
      meniu.classList.remove("hidden");
      buton.setAttribute("aria-expanded", "true");
    } else {
      meniu.classList.add("hidden");
      buton.setAttribute("aria-expanded", "false");
    }
  });
}

export function initAnimațiiScroll() {
  const observabil = document.querySelectorAll("[data-animate]");
  if (!observabil.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate-slide-up");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  observabil.forEach((el) => observer.observe(el));
}

export function initButonSus() {
  const btn = document.getElementById("buton-sus");
  if (!btn) return;

  const toggle = () => {
    if (window.scrollY > 300) {
      btn.classList.remove("hidden");
    } else {
      btn.classList.add("hidden");
    }
  };

  window.addEventListener("scroll", toggle);
  toggle();

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
