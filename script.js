
document.addEventListener("DOMContentLoaded", () => {
  const bookBtn = document.getElementById("bookBtn");
  const formPopup = document.getElementById("formPopup");
  const closeBtn = document.getElementById("closeBtn");

  if (bookBtn && formPopup && closeBtn) {
    bookBtn.addEventListener("click", () => {
      formPopup.style.display = "flex";
    });

    closeBtn.addEventListener("click", () => {
      formPopup.style.display = "none";
    });
  }

  let cart = [];
  let total = 0;

  const cartItems = document.getElementById("cartItems");
  const totalBill = document.getElementById("totalBill");

  function updateCart() {
    cartItems.innerHTML = "";

    cart.forEach((item, index) => {
      const li = document.createElement("li");

      
      const removeBtn = document.createElement("button");
      removeBtn.textContent = "Remove";
      removeBtn.addEventListener("click", () => removeItem(index));

      li.textContent = `${item.name} - Rs.${item.price} `;
      li.appendChild(removeBtn);

      cartItems.appendChild(li);
    });

    totalBill.textContent = total;
  }

  function removeItem(index) {
    total -= cart[index].price;
    cart.splice(index, 1);
    updateCart();
  }

  document.querySelectorAll(".addBtn").forEach(button => {
    button.addEventListener("click", function() {
      const name = this.dataset.name;
      const price = parseInt(this.dataset.price, 10);

      cart.push({ name, price });
      total += price;

      updateCart();
    });
  });
  const loginForm = document.getElementById("loginForm");

  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      const username = document.getElementById("username").value.trim();
      const password = document.getElementById("password").value.trim();

      if (!username || !password) {
        e.preventDefault();
        alert("⚠️ Please enter both username and password.");
      } else {
        console.log("Login attempt:", username);
      }
    });
  }
});
const openBtn = document.getElementById('openFormBtn');
const closeBtn = document.getElementById('closeBtn');
const popup = document.getElementById('formPopup');

openBtn.addEventListener('click', () => {
  popup.classList.add('show');
});

closeBtn.addEventListener('click', () => {
  popup.classList.remove('show');
});

