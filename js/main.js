const menuButton = document.querySelector(".mobile-menu");
const sectionNav = document.querySelector(".sidebar-nav");
const entryScreen = document.querySelector("#entry-screen");
const enterButton = document.querySelector("#enter-button");
const siteContent = document.querySelector("#site-content");

enterButton?.addEventListener("click", () => {
  entryScreen?.classList.add("is-leaving");
  siteContent?.removeAttribute("inert");
  siteContent?.classList.add("is-visible");
  window.setTimeout(() => {
    entryScreen?.setAttribute("aria-hidden", "true");
    document.querySelector("#hero-title")?.setAttribute("tabindex", "-1");
    document.querySelector("#hero-title")?.focus({ preventScroll: true });
  }, 700);
});

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  sectionNav?.classList.toggle("is-open", !isOpen);
});

sectionNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    sectionNav.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open navigation");
  });
});

const currentYear = new Date().getFullYear();
document.querySelector("#year").textContent = currentYear;
document.querySelector("#sidebar-year").textContent = currentYear;
