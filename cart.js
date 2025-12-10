document.addEventListener("DOMContentLoaded", () => {
    // Mostrar todo lo que tiene la animación 'fade'
  document.querySelectorAll(".fade").forEach(el => el.classList.add("visible"));
  const cartContainer = document.getElementById("cart-container");
  const cartTotal = document.getElementById("cart-total");

  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  renderCart();

  function renderCart() {
    cartContainer.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
      // Fila del producto
      const row = document.createElement("div");
      row.className = "cart-row";

      // Imagen
      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.name;
      img.className = "cart-img";

      //nombre + cantidad
      const center = document.createElement("div");
      center.className = "cart-center";

      const name = document.createElement("div");
      name.className = "cart-name";
      name.textContent = item.name;

      const controls = document.createElement("div");
      controls.className = "cart-controls";

      const minusBtn = document.createElement("button");
      minusBtn.textContent = "−";
      minusBtn.addEventListener("click", () => {
        if (item.quantity > 1) {
          item.quantity -= 1;
        } else {
          cart = cart.filter(p => p.name !== item.name);
        }
        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart();
      });

      const qty = document.createElement("span");
      qty.textContent = item.quantity;

      const plusBtn = document.createElement("button");
      plusBtn.textContent = "+";
      plusBtn.addEventListener("click", () => {
        item.quantity += 1;
        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart();
      });

      controls.appendChild(minusBtn);
      controls.appendChild(qty);
      controls.appendChild(plusBtn);

      center.appendChild(name);
      center.appendChild(controls);

      // eliminar + precio
      const right = document.createElement("div");
      right.className = "cart-right";

      const removeBtn = document.createElement("button");
      removeBtn.textContent = "Eliminar";
      removeBtn.className = "remove-btn";
      removeBtn.addEventListener("click", () => {
        cart = cart.filter(p => p.name !== item.name);
        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart();
      });

      const price = document.createElement("div");
      price.className = "cart-price";
      price.textContent = `$${item.price.toLocaleString("es-AR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
})}`;

      right.appendChild(removeBtn);
      right.appendChild(price);
      row.appendChild(img);
      row.appendChild(center);
      row.appendChild(right);

      cartContainer.appendChild(row);

      total += item.price * item.quantity;
    });

    cartTotal.textContent = `Total: $${total.toLocaleString("es-AR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
})}`;
  }
});