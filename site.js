const menuButton = document.querySelector("#mobile-menu-button");
const menu = document.querySelector("#mobile-menu");
function setMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  menu.classList.toggle("hidden", !open);
  menuButton
    .querySelector("path")
    .setAttribute(
      "d",
      open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7",
    );
}
menuButton.addEventListener("click", () =>
  setMenu(menu.classList.contains("hidden")),
);
menu.addEventListener("click", () => setMenu(false));

const questions = document.querySelectorAll("#faq button[aria-controls]");
for (const question of questions) {
  question.addEventListener("click", () => {
    const expand = question.getAttribute("aria-expanded") === "false";
    for (const button of questions) {
      const open = button === question && expand;
      button.setAttribute("aria-expanded", String(open));
      button.classList.toggle("text-white", !open);
      button.classList.toggle("text-yellow-500", open);
      button.classList.toggle("bg-gray-700", open);
      button.querySelector("svg").classList.toggle("rotate", open);
      document
        .getElementById(button.getAttribute("aria-controls"))
        .classList.toggle("hidden", !open);
    }
  });
}

const items = Array.from(document.querySelectorAll(".gallery-item"));
const viewer = document.querySelector("#lightbox");
const photo = document.querySelector("#lightbox-img");
const closeButton = document.querySelector("#lightbox-close");
const nextButton = document.querySelector("#lightbox-next");
let current = 0;
let opener;
function showPhoto(index) {
  current = (index + items.length) % items.length;
  const image = items[current].querySelector("img");
  photo.src = image.src;
  photo.alt = image.alt;
}
function closeViewer() {
  viewer.hidden = true;
  opener.focus();
}
for (const [index, item] of items.entries()) {
  item.addEventListener("click", () => {
    opener = item;
    showPhoto(index);
    viewer.hidden = false;
    closeButton.focus();
  });
  item.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      item.click();
    }
  });
}
closeButton.addEventListener("click", closeViewer);
nextButton.addEventListener("click", () => showPhoto(current + 1));
document
  .querySelector("#lightbox-prev")
  .addEventListener("click", () => showPhoto(current - 1));
viewer.addEventListener("click", (event) => {
  if (event.target === viewer) closeViewer();
});
viewer.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeViewer();
  if (event.key === "ArrowRight") showPhoto(current + 1);
  if (event.key === "ArrowLeft") showPhoto(current - 1);
  if (event.key === "Tab") {
    if (event.shiftKey && document.activeElement === closeButton) {
      event.preventDefault();
      nextButton.focus();
    } else if (!event.shiftKey && document.activeElement === nextButton) {
      event.preventDefault();
      closeButton.focus();
    }
  }
});
document.querySelector("#ano").textContent = new Date().getFullYear();

const heroQuote = document.querySelector(".hero-actions a");
if ("IntersectionObserver" in window) {
  const visibleQuoteButtons = new Set();
  const quoteObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.intersectionRatio >= 0.8) {
        visibleQuoteButtons.add(entry.target);
      } else {
        visibleQuoteButtons.delete(entry.target);
      }
    }
    document.body.classList.toggle("quote-cta-visible", visibleQuoteButtons.size > 0);
  }, { threshold: 0.8 });
  quoteObserver.observe(heroQuote);
  quoteObserver.observe(document.querySelector("#contato a"));
}

const mobileLayout = window.matchMedia("(max-width: 639px)");
const whatsappLinks = document.querySelectorAll('a[href^="https://api.whatsapp.com/send?"]');
const originalQuote = heroQuote.href;
const mobileQuote = new URL(originalQuote);
mobileQuote.searchParams.set(
  "text",
  "Olá! Vi o site da Emiliano e gostaria de um orçamento de guindaste para um serviço em ___, no dia ___.",
);

function updateQuoteLinks() {
  for (const link of whatsappLinks) {
    link.href = mobileLayout.matches ? mobileQuote.href : originalQuote;
  }
}
mobileLayout.addEventListener("change", updateQuoteLinks);
updateQuoteLinks();

const galleryGrid = document.querySelector("#gallery-grid");
const galleryToggle = document.querySelector(".gallery-toggle");
galleryGrid.classList.add("is-collapsed");
galleryToggle.hidden = false;
galleryToggle.addEventListener("click", () => {
  const collapsed = galleryGrid.classList.toggle("is-collapsed");
  galleryToggle.setAttribute("aria-expanded", String(!collapsed));
  galleryToggle.textContent = collapsed ? "Ver todas as fotos" : "Mostrar menos fotos";
  if (collapsed) galleryToggle.scrollIntoView({ block: "nearest" });
});
