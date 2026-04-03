const toggle = document.getElementById("menu-toggle");
const menu = document.getElementById("mobile-menu");
const closeBtn = document.getElementById("close-btn");

/* open */
toggle.addEventListener("click", () => {
  menu.classList.add("active");
});

/* close (ปุ่ม X) */
closeBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  menu.classList.remove("active");
});

/* click พื้นที่มืด = ปิด */
menu.addEventListener("click", (e) => {
  if (e.target === menu) {
    menu.classList.remove("active");
  }
});

/* navbar scroll */
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  navbar.classList.toggle("scrolled", window.scrollY > 50);
});