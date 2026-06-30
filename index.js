// Select all cards
const cards = document.querySelectorAll(".card");

// Function to calculate total price
function updateTotal() {
  let total = 0;

  document.querySelectorAll(".card").forEach(card => {
    const quantity = parseInt(card.querySelector(".quantity").textContent);
    const price = parseInt(card.querySelector(".unit-price").textContent);

    total += quantity * price;
  });

  document.querySelector(".total").textContent = total + " $";
}

// Increase quantity
document.querySelectorAll(".fa-plus-circle").forEach(button => {
  button.addEventListener("click", function () {
    let quantity = this.nextElementSibling;
    quantity.textContent = parseInt(quantity.textContent) + 1;
    updateTotal();
  });
});

// Decrease quantity
document.querySelectorAll(".fa-minus-circle").forEach(button => {
  button.addEventListener("click", function () {
    let quantity = this.previousElementSibling;

    if (parseInt(quantity.textContent) > 0) {
      quantity.textContent = parseInt(quantity.textContent) - 1;
      updateTotal();
    }
  });
});

// Delete item
document.querySelectorAll(".fa-trash-alt").forEach(button => {
  button.addEventListener("click", function () {
    this.closest(".card").remove();
    updateTotal();
  });
});

// Like item
document.querySelectorAll(".fa-heart").forEach(button => {
  button.addEventListener("click", function () {
    this.classList.toggle("liked");

    if (this.classList.contains("liked")) {
      this.style.color = "red";
    } else {
      this.style.color = "black";
    }
  });
});

// Initial total
updateTotal();