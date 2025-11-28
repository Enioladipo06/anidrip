const cart = [];

const cartButtons = document.querySelectorAll(".btn-purple");
const cartItemsList = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const cartSidebar = document.getElementById("cartSidebar");
const closeCartBtn = document.getElementById("closeCart");
const cartIconBtn = document.getElementById("openCartBtn");


//To open the cart sidebar
cartIconBtn.addEventListener("click", () => {
  cartSidebar.classList.add("open");
});

// To close the cart
closeCartBtn.addEventListener("click", () => {
  cartSidebar.classList.remove("open");
});

cartButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // get details from card
    const productCard = button.closest(".product-card");
    const productName = productCard.querySelector(".card-title").textContent;
    const productPrice = parseInt(productCard
      .querySelector(".card-text")
      .textContent.replace(/[^0-9]/g, ""));

    const quantityInput = productCard.querySelector(".quantity-input");
    const quantity = parseInt(quantityInput.value) || 1;  

    // check if product exists in the cart
    const existingItem = cart.find((item) => item.name === productName);

    if (existingItem) {
      existingItem.quantity += quantity; 
    } else {
      cart.push({
        name: productName,
        price: productPrice,
        quantity: quantity
      });
      console.log(cart);
    }

    button.textContent = "✔ Added to Cart";
    button.disabled = true;
    button.classList.add("bg-success");

    cartUpdate();
  });
});

function cartUpdate() {
  cartItemsList.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    const itemTotal = item.price * item.quantity;
    const li = document.createElement("li");
    li.classList.add("d-flex", "justify-content-between", "align-items-center");

    li.innerHTML = `
      <span>${item.name} x ${item.quantity} = ${itemTotal.toLocaleString()}</span>
      <button class="btn btn-sm btn-danger remove-btn" data-index="${index}">X</button>
    `
    cartItemsList.appendChild(li);
    total += itemTotal;
  });

  cartTotal.textContent = total.toLocaleString();

  const removeButtons = document.querySelectorAll(".remove-btn");
  removeButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const index = e.target.dataset.index;
      cart.splice(index, 1);
      cartUpdate();
    })
  })
}




document.querySelectorAll('.product-card').forEach(card => {
  card.addEventListener('click', function () {
    if (window.innerWidth <= 768) {
      // Remove 'show-overlay' from all other cards
      document.querySelectorAll('.product-card').forEach(c => {
        if (c !== card) c.classList.remove('show-overlay');
      });

      // Toggle this one
      card.classList.toggle('show-overlay');
    }
  });
});




