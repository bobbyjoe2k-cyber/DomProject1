// Select all needed elements
const plusBtns = document.querySelectorAll(".fa-plus-circle");
const minusBtns = document.querySelectorAll(".fa-minus-circle");
const trashBtns = document.querySelectorAll(".fa-trash-alt");
const heartBtns = document.querySelectorAll(".fa-heart");
const totalSpan = document.querySelector(".total");

// Function to calculate total price
function updateTotal() {
  let total = 0;

  const cards = document.querySelectorAll(".card-body");

  cards.forEach(card => {
    const unitPrice = parseInt(
      card.querySelector(".unit-price").textContent
    );
    const quantity = parseInt(
      card.querySelector(".quantity").textContent
    );

    total += unitPrice * quantity;
  });

  totalSpan.textContent = `${total} $`;
}

/* ================================
   Quantity Increment
================================ */
plusBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const quantitySpan = btn.nextElementSibling;
    quantitySpan.textContent = parseInt(quantitySpan.textContent) + 1;
    updateTotal();
  });
});

/* ================================
   Quantity Decrement
================================ */
minusBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const quantitySpan = btn.previousElementSibling;
    if (parseInt(quantitySpan.textContent) > 0) {
      quantitySpan.textContent = parseInt(quantitySpan.textContent) - 1;
      updateTotal();
    }
  });
});

/* ================================
   Delete Item
================================ */
trashBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const cardBody = btn.closest(".card-body");
    cardBody.remove();
    updateTotal();
  });
});

/* ================================
   Like Item (Heart)
================================ */
heartBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    btn.classList.toggle("text-danger");
  });
});
