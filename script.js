 const cartSidebar = document.getElementById("cartSidebar");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const orderNowBtn = document.getElementById("orderNowBtn");
const orderForm = document.getElementById("orderForm");

let cart = [];

// Add to Cart buttons
document.querySelectorAll(".product-card button").forEach((button, index) => {
  button.addEventListener("click", () => {
    const productCard = button.closest(".product-card");
    const name = productCard.querySelector("h3").textContent;
    const price = productCard.querySelector("p").textContent;
    cart.push({ name, price });
    updateCartUI();
    cartSidebar.classList.add("open");
  });
});

function updateCartUI() {
  cartItems.innerHTML = "";
  cart.forEach(item => {
    const li = document.createElement("li");
    li.textContent = `${item.name} - ${item.price}`;
    cartItems.appendChild(li);
  });

  if (cart.length > 0) {
    orderNowBtn.style.display = "block";
  } else {
    orderNowBtn.style.display = "none";
  }
}

closeCart.addEventListener("click", () => {
  cartSidebar.classList.remove("open");
  orderForm.style.display = "none";
});

orderNowBtn.addEventListener("click", () => {
  orderForm.style.display = "block";
});

// Form Submission
orderForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const address = document.getElementById("address").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const payment = document.getElementById("paymentMethod").value;

  if (!phone.startsWith("+92") || phone.length < 13) {
    alert("Enter valid Pakistani number starting with +92");
    return;
  }

  if (!name || !address || !payment) {
    alert("Please fill all details.");
    return;
  }

  alert("Order Confirmed!\nThanks for shopping with us 😊");

  cart = [];
  updateCartUI();
  orderForm.reset();
  orderForm.style.display = "none";
  cartSidebar.classList.remove("open");
});




