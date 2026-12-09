const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
const cartCount = document.querySelector(".cart-count");
const addButton = document.querySelector(".add-button");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

addButton.addEventListener("click", () => {
  const nextCount = Number(cartCount.textContent) + 1;
  cartCount.textContent = String(nextCount);
  addButton.textContent = "Da them";

  window.setTimeout(() => {
    addButton.textContent = "Them vao gio";
  }, 1000);
});