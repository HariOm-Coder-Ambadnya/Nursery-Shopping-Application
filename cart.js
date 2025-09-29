let cart = JSON.parse(localStorage.getItem('cart')) || {};

function addToCart(name, price) {
  if (cart[name]) {
    cart[name].quantity++;
  } else {
    cart[name] = { price: price, quantity: 1 };
  }
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartDisplay();
}

function removeFromCart(name) {
  delete cart[name];
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartDisplay();
  renderCartPage();
}

function increaseQuantity(name) {
  cart[name].quantity++;
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartDisplay();
  renderCartPage();
}

function decreaseQuantity(name) {
  if (cart[name].quantity > 1) {
    cart[name].quantity--;
  } else {
    removeFromCart(name);
    return;
  }
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartDisplay();
  renderCartPage();
}

function updateCartDisplay() {
  const count = Object.values(cart).reduce((acc, item) => acc + item.quantity, 0);
  document.querySelectorAll('#cart-count').forEach(el => el.innerText = count);
}

function renderCartPage() {
  if (!document.getElementById('cart-items')) return;

  const tbody = document.getElementById('cart-items');
  tbody.innerHTML = '';

  let totalItems = 0;
  let totalCost = 0;

  for (let name in cart) {
    const item = cart[name];
    const row = document.createElement('tr');

    row.innerHTML = `
      <td>${name}</td>
      <td>$${item.price}</td>
      <td>
        <button onclick="decreaseQuantity('${name}')">−</button>
        ${item.quantity}
        <button onclick="increaseQuantity('${name}')">+</button>
      </td>
      <td>$${item.price * item.quantity}</td>
      <td><button onclick="removeFromCart('${name}')">Delete</button></td>
    `;

    tbody.appendChild(row);

    totalItems += item.quantity;
    totalCost += item.price * item.quantity;
  }

  document.getElementById('total-items').innerText = totalItems;
  document.getElementById('total-cost').innerText = totalCost;
}

function checkout() {
  if (Object.keys(cart).length === 0) {
    alert('Your cart is empty!');
    return;
  }
  alert('Thank you for your purchase!');
  cart = {};
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartDisplay();
  renderCartPage();
}

// Initialize cart display
updateCartDisplay();
renderCartPage();
