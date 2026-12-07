
// Select the contact form and message element
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

// Contact form submission
if (contactForm) {
  contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      return;
    }

    const userName = document.getElementById("fullName").value.trim();

    formMessage.textContent =
      `Thank you, ${userName}! Your message has been submitted successfully.`;

    formMessage.style.display = "block";
    contactForm.reset();
  });
}

// SHOPPING CART DISPLAY

const cartToggle = document.getElementById("cartToggle");
const cartPanel = document.getElementById("cartPanel");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

function updateCart() {
  if (!cartCount || !cartItems || !cartTotal) return;

  const cart = JSON.parse(
    localStorage.getItem("glowRecipeCart") || "[]"
  );

  let total = 0;
  let totalQuantity = 0;

  cartItems.innerHTML = "";

  cart.forEach((item, index) => {
    const quantity = Number(item.quantity) || 1;
    const price = Number(item.price);
    const lineTotal = price * quantity;

    total += lineTotal;
    totalQuantity += quantity;

    const itemElement = document.createElement("div");
    itemElement.classList.add("cart-item");

    itemElement.innerHTML = `
      <div class="cart-item-info">
        <strong>${item.name}</strong>
        <p>${item.size} — $${price.toFixed(2)} each</p>

        <div class="quantity-control">
          <button
            type="button"
            class="quantity-btn"
            data-action="decrease"
            data-index="${index}"
            aria-label="Decrease quantity"
          >−</button>

          <span>${quantity}</span>

          <button
            type="button"
            class="quantity-btn"
            data-action="increase"
            data-index="${index}"
            aria-label="Increase quantity"
          >+</button>
        </div>
      </div>

      <div class="cart-item-actions">
        <strong>$${lineTotal.toFixed(2)}</strong>

        <button
          type="button"
          class="remove-item"
          data-index="${index}"
        >
          Remove
        </button>
      </div>
    `;

    cartItems.appendChild(itemElement);
  });

  cartCount.textContent = totalQuantity;
  cartTotal.textContent = total.toFixed(2);
}

if (cartToggle && cartPanel && closeCart && cartItems) {

  cartToggle.addEventListener("click", () => {
    updateCart();
    cartPanel.classList.add("open");
  });

  closeCart.addEventListener("click", () => {
    cartPanel.classList.remove("open");
  });

  cartItems.addEventListener("click", event => {
    const button = event.target.closest("button");

    if (!button) return;

    const index = Number(button.dataset.index);

    const cart = JSON.parse(
      localStorage.getItem("glowRecipeCart") || "[]"
    );

    if (!cart[index]) return;

    if (button.classList.contains("remove-item")) {
      cart.splice(index, 1);
    }

    else if (button.dataset.action === "increase") {
      cart[index].quantity = (Number(cart[index].quantity) || 1) + 1;
    }

    else if (button.dataset.action === "decrease") {
      cart[index].quantity = (Number(cart[index].quantity) || 1) - 1;

      if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
      }
    }

    localStorage.setItem(
      "glowRecipeCart",
      JSON.stringify(cart)
    );

    updateCart();
  });

  updateCart();
}

window.addEventListener("cartUpdated", updateCart);
