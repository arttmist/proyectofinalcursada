document.addEventListener("DOMContentLoaded", () => {
  const buyButtons = document.querySelectorAll(".buy-button");
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  buyButtons.forEach(button => {
    button.addEventListener("click", (e) => {
      e.preventDefault(); 

      const card = button.closest(".card");
      const name = card.querySelector("h3").textContent;
      const price = parseFloat(card.querySelector(".price").textContent.replace("$", ""));
      const image = card.querySelector("img").src;

      const existing = cart.find(item => item.name === name);
      if (existing) {
        existing.quantity += 1;
      } else {
        cart.push({ name, price, quantity: 1, image });
      }

      localStorage.setItem("cart", JSON.stringify(cart));
      alert(`${name} agregado al carrito 🛒`);
    });
  });
});