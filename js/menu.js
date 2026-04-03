// ELEMENTS
const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");
const closeMenu = document.getElementById("close-menu");

// OPEN
menuToggle.addEventListener("click", () => {
  mobileMenu.classList.add("active");
});

// CLOSE
closeMenu.addEventListener("click", () => {
  mobileMenu.classList.remove("active");
});

// CLICK LINK → CLOSE MENU
mobileMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("active");
  });
});