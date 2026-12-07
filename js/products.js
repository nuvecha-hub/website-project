// PRODUCT SEARCH
function handleSearch(event) {
  if (event) event.preventDefault();

  const searchInput = document.querySelector(".search-bar input");
  const searchTerm = searchInput ? searchInput.value.toLowerCase().trim() : "";

  filterProducts(searchTerm);
}

function filterProducts(searchTerm) {
  const products = document.querySelectorAll(".product-clickable");

  products.forEach(product => {
    const title = product.dataset.title.toLowerCase();
    const description = product.querySelector("p")?.textContent.toLowerCase() || "";

    product.style.display =
      title.includes(searchTerm) || description.includes(searchTerm)
        ? ""
        : "none";
  });
}

// Read search query from URL
const urlParams = new URLSearchParams(window.location.search);
const searchQuery = urlParams.get("search");

if (searchQuery) {
  const searchInput = document.querySelector(".search-bar input");
  if (searchInput) searchInput.value = searchQuery;

  filterProducts(searchQuery.toLowerCase().trim());
}


// ADD PRODUCTS TO CART DIRECTLY FROM CARDS

document.querySelectorAll(".product-purchase").forEach(section => {
  const card = section.closest(".product-clickable");
  const sizeSelect = section.querySelector(".product-size");
  const addButton = section.querySelector(".add-to-cart");
  const message = section.querySelector(".cart-message");

  addButton.addEventListener("click", () => {
    const selectedSize = sizeSelect.value;

const priceKey = `price${selectedSize.charAt(0).toUpperCase()}${selectedSize.slice(1)}`;
const selectedPrice = card.dataset[priceKey];

    const cartItem = {
      name: card.dataset.title,
      size: selectedSize,
      price: selectedPrice
    };

    const cart = JSON.parse(
      localStorage.getItem("glowRecipeCart") || "[]"
    );

    cart.push(cartItem);

localStorage.setItem("glowRecipeCart", JSON.stringify(cart));

// Notify the cart that a product has been added
window.dispatchEvent(new Event("cartUpdated"));

message.textContent = "✓ Added to your bag!";
addButton.textContent = "Added!";
  });
});





// Product image switching based on cursor position

document.querySelectorAll('.product-images').forEach(gallery => {
  const images = gallery.querySelectorAll('img');

  if (images.length === 0) return;

  // Show the first image by default
  images[0].classList.add('is-active');

  gallery.addEventListener('mousemove', function(event) {
    const rect = gallery.getBoundingClientRect();
    const mouseX = event.clientX - rect.left;
    const sectionWidth = rect.width / images.length;

    let activeIndex = Math.floor(mouseX / sectionWidth);

    activeIndex = Math.min(activeIndex, images.length - 1);

    images.forEach((img, index) => {
      img.classList.toggle('is-active', index === activeIndex);
    });
  });

  // Return to the first image when cursor leaves
  gallery.addEventListener('mouseleave', function() {
    images.forEach((img, index) => {
      img.classList.toggle('is-active', index === 0);
    });
  });
});
// SHOPPING CART DISPLAY

const cartToggle = document.getElementById("cartToggle");
const cartPanel = document.getElementById("cartPanel");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

function updateCart() {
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
        <p>${item.size} — $${item.price}</p>
      </div>
      <button type="button" class="remove-item" data-index="${index}">
        Remove
      </button>
    `;

    cartItems.appendChild(itemElement);
  });

  cartTotal.textContent = total.toFixed(2);
}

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

    localStorage.setItem("glowRecipeCart", JSON.stringify(cart));

    updateCart();
  }
});

window.addEventListener("cartUpdated", updateCart);

updateCart();
