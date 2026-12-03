// PRODUCT SEARCH
function handleSearch(event) {
  event.preventDefault();

  const searchInput = document.querySelector(".search-bar input");
  const searchTerm = searchInput.value.toLowerCase().trim();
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


// PRODUCT DETAILS MODAL
function openProductModal(product) {
  const title = product.dataset.title;
  const description = product.dataset.desc;
  const benefits = product.dataset.for;
  const image = product.dataset.img;
  const reviews = product.dataset.reviews;
  const price = product.dataset.priceFull;

  const existingModal = document.getElementById("productModal");
  if (existingModal) existingModal.remove();

  const modal = document.createElement("div");
  modal.id = "productModal";
  modal.className = "product-modal";

  modal.innerHTML = `
    <div class="modal-content">
      <button class="modal-close" aria-label="Close">&times;</button>

      <div class="modal-product">
        <img src="${image}" alt="${title}">

        <div class="modal-details">
          <h2>${title}</h2>
          <p class="modal-reviews">${reviews} reviews</p>
          <p>${description}</p>

          <p><strong>Best for:</strong> ${benefits}</p>

          <label for="productSize">Choose size:</label>
          <select id="productSize">
            <option value="full">Full Size - $${product.dataset.priceFull}</option>
            <option value="mini">Mini Size - $${product.dataset.priceMini}</option>
            <option value="jumbo">Jumbo Size - $${product.dataset.priceJumbo}</option>
          </select>

          <p class="modal-price">Price: $${product.dataset.priceFull}</p>

          <button class="add-to-cart">Add to Bag</button>
          <p class="cart-message" aria-live="polite"></p>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(modal);

  const closeButton = modal.querySelector(".modal-close");
  const sizeSelect = modal.querySelector("#productSize");
  const priceDisplay = modal.querySelector(".modal-price");
  const addButton = modal.querySelector(".add-to-cart");
  const message = modal.querySelector(".cart-message");

  closeButton.addEventListener("click", () => modal.remove());

  modal.addEventListener("click", event => {
    if (event.target === modal) modal.remove();
  });

  sizeSelect.addEventListener("change", () => {
    const selectedSize = sizeSelect.value;
    const selectedPrice = product.dataset[`price${selectedSize.charAt(0).toUpperCase() + selectedSize.slice(1)}`];

    priceDisplay.textContent = `Price: $${selectedPrice}`;
  });

  addButton.addEventListener("click", () => {
    const selectedSize = sizeSelect.value;
    const selectedPrice = product.dataset[`price${selectedSize.charAt(0).toUpperCase() + selectedSize.slice(1)}`];

    const cartItem = {
      name: title,
      size: selectedSize,
      price: selectedPrice
    };

    const cart = JSON.parse(localStorage.getItem("glowRecipeCart") || "[]");
    cart.push(cartItem);
    localStorage.setItem("glowRecipeCart", JSON.stringify(cart));

    message.textContent = "✓ Added to your bag!";
    addButton.textContent = "Added!";
  });
}


// CLOSE MODAL WITH ESCAPE KEY
document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    const modal = document.getElementById("productModal");
    if (modal) modal.remove();
  }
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
