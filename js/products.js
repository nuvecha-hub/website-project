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

    const existingItem = cart.find(item =>
      item.name === cartItem.name &&
      item.size === cartItem.size
    );

    if (existingItem) {
      existingItem.quantity = (Number(existingItem.quantity) || 1) + 1;
    } else {
      cart.push({
        ...cartItem,
        quantity: 1
      });
    }

    localStorage.setItem("glowRecipeCart", JSON.stringify(cart));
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
