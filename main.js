window.addEventListener("DOMContentLoaded", () => {
  // Hero entrance animation
  const heroContent = document.querySelector(".hero-content");
  if (heroContent) heroContent.style.animationPlayState = "running";

  // Hamburger and Nav Elements
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  const body = document.body;
  const menuOverlay = document.getElementById("menuOverlay");

  function closeMenu() {
    hamburger.classList.remove("open");
    navLinks.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
    body.classList.remove("nav-open");
    if (menuOverlay) menuOverlay.classList.remove("active");
  }

  function openMenu() {
    hamburger.classList.add("open");
    navLinks.classList.add("active");
    hamburger.setAttribute("aria-expanded", "true");
    body.classList.add("nav-open");
    if (menuOverlay) menuOverlay.classList.add("active");
  }

  hamburger.addEventListener("click", () => {
    if (hamburger.classList.contains("open")) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // Overlay click closes menu
  if (menuOverlay) {
    menuOverlay.addEventListener("click", closeMenu);
  }

  // Close nav on link click (mobile)
  document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Keyboard: ESC closes menu
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && hamburger.classList.contains("open")) {
      closeMenu();
    }
  });
});
