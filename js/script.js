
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

  cartCount.textContent = cart.length;
  cartItems.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    total += Number(item.price);

    const itemElement = document.createElement("div");
    itemElement.classList.add("cart-item");

    itemElement.innerHTML = `
      <div>
        <strong>${item.name}</strong>
        <p>${item.size} — $${Number(item.price).toFixed(2)}</p>
      </div>
      <button type="button" class="remove-item" data-index="${index}">
        Remove
      </button>
    `;

    cartItems.appendChild(itemElement);
  });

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
    if (event.target.classList.contains("remove-item")) {
      const index = Number(event.target.dataset.index);

      const cart = JSON.parse(
        localStorage.getItem("glowRecipeCart") || "[]"
      );

      cart.splice(index, 1);

      localStorage.setItem(
        "glowRecipeCart",
        JSON.stringify(cart)
      );

      updateCart();
    }
  });

  updateCart();
}

window.addEventListener("cartUpdated", updateCart);
