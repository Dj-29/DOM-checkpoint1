// Wait for the DOM to load
document.addEventListener("DOMContentLoaded", () => {
  const plusButtons = document.querySelectorAll(".plus-btn");
  const minusButtons = document.querySelectorAll(".minus-btn");
  const deleteButtons = document.querySelectorAll(".delete-btn");
  const likeButtons = document.querySelectorAll(".like-btn");
  const totalPriceElement = document.querySelector(".total-price");

  // Function to calculate total price
  function updateTotal() {
    let total = 0;
    const items = document.querySelectorAll(".cart-item");
    items.forEach((item) => {
      const price = parseFloat(
        item.querySelector(".unit-price").textContent.replace("$", "")
      );
      const quantity = parseInt(item.querySelector(".quantity").textContent);
      total += price * quantity;
    });
    totalPriceElement.textContent = `$${total.toFixed(2)}`;
  }

  // Increase quantity
  plusButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const quantityEl = btn.parentElement.querySelector(".quantity");
      let quantity = parseInt(quantityEl.textContent);
      quantityEl.textContent = quantity + 1;
      updateTotal();
    });
  });

  // Decrease quantity
  minusButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const quantityEl = btn.parentElement.querySelector(".quantity");
      let quantity = parseInt(quantityEl.textContent);
      if (quantity > 1) {
        quantityEl.textContent = quantity - 1;
        updateTotal();
      }
    });
  });

  // Delete item
  deleteButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".cart-item");
      item.remove();
      updateTotal();
    });
  });

  // Like (toggle heart color)
  likeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.classList.toggle("liked");
      // Optional: change heart color
      if (btn.classList.contains("liked")) {
        btn.style.color = "red";
      } else {
        btn.style.color = "gray";
      }
    });
  });

  // Initial total calculation
  updateTotal();
});
