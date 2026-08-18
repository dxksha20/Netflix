// popcorn.js — snacks catalogue, cart, payment (Card / UPI / COD)
const FOOD_PRODUCTS = [
  ['Popcorn', '🍿', 'Butter Popcorn', '149', '4.8'],
  ['Drinks', '🥤', 'Cold Drink', '79', '4.5'],
  ['Pizza', '🍕', 'Cheesy Veg Pizza', '299', '4.9'],
  ['Burger', '🍔', 'Double Cheese Burger', '199', '4.7'],
  ['Fries', '🍟', 'Crispy Salted Fries', '129', '4.6'],
  ['Nachos', '🧀', 'Loaded Nachos', '179', '4.7'],
  ['Chocolates', '🍫', 'Dark Chocolate Bites', '119', '4.8'],
  ['Ice Cream', '🍨', 'Chocolate Sundae', '159', '4.6'],
  ['Wraps', '🌯', 'Spicy Veg Wrap', '189', '4.5'],
  ['Desserts', '🍰', 'Red Velvet Cake', '169', '4.9']
];

function getCart() {
  return JSON.parse(localStorage.getItem('netflix_food_cart') || '[]');
}
function saveCart(cart) {
  localStorage.setItem('netflix_food_cart', JSON.stringify(cart));
}
function money(value) {
  return '₹' + value;
}

function addItem(index) {
  const cart = getCart();
  const found = cart.find((item) => item.index === index);
  if (found) found.quantity++;
  else cart.push({ index, quantity: 1 });
  saveCart(cart);
  renderCart();
}

function renderProducts(category) {
  const grid = document.getElementById('food-grid');
  if (!grid) return;
  grid.innerHTML = '';
  FOOD_PRODUCTS.forEach((food, index) => {
    if (category !== 'All' && food[0] !== category) return;
    const card = document.createElement('article');
    card.className = 'food-card';
    card.innerHTML = `
      <div class="food-image">${food[1]}</div>
      <div class="food-content">
        <h3>${food[2]}</h3>
        <p>Freshly prepared for your binge session.</p>
        <div class="food-meta"><span>★ ${food[4]}</span><strong>${money(food[3])}</strong></div>
        <div class="food-actions">
          <button type="button" class="add">Add to Cart</button>
          <button type="button" class="buy">Buy Now</button>
        </div>
      </div>`;
    card.querySelector('.add').addEventListener('click', () => addItem(index));
    card.querySelector('.buy').addEventListener('click', () => {
      addItem(index);
      window.location.href = 'payment.html';
    });
    grid.appendChild(card);
  });
}

function renderCart() {
  const cart = getCart();
  const list = document.getElementById('cart-items');
  const count = document.getElementById('cart-count');
  if (count) count.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
  if (!list) return;
  list.innerHTML = '';
  let subtotal = 0;
  cart.forEach((item) => {
    const food = FOOD_PRODUCTS[item.index];
    const line = Number(food[3]) * item.quantity;
    subtotal += line;
    const el = document.createElement('div');
    el.className = 'cart-line';
    el.innerHTML = `
      <span>${food[1]}</span>
      <div>
        <strong>${food[2]}</strong><br>
        <small>${money(food[3])}</small><br>
        <button type="button" class="minus">−</button>
        ${item.quantity}
        <button type="button" class="plus">+</button>
        <button type="button" class="remove">Remove</button>
      </div>
      <strong>${money(line)}</strong>`;
    el.querySelector('.plus').onclick = () => {
      item.quantity++;
      saveCart(cart);
      renderCart();
    };
    el.querySelector('.minus').onclick = () => {
      if (item.quantity > 1) item.quantity--;
      saveCart(cart);
      renderCart();
    };
    el.querySelector('.remove').onclick = () => {
      saveCart(cart.filter((x) => x.index !== item.index));
      renderCart();
    };
    list.appendChild(el);
  });
  const delivery = subtotal ? 39 : 0;
  const subEl = document.getElementById('subtotal');
  const delEl = document.getElementById('delivery');
  const totEl = document.getElementById('total');
  if (subEl) subEl.textContent = money(subtotal);
  if (delEl) delEl.textContent = money(delivery);
  if (totEl) totEl.textContent = money(subtotal + delivery);
}

function getSelectedPayMethod() {
  const checked = document.querySelector('input[name="pay"]:checked');
  return checked ? checked.value : 'card';
}

function updatePaymentFields() {
  const method = getSelectedPayMethod();
  const cardFields = document.getElementById('card-fields');
  const upiFields = document.getElementById('upi-fields');
  const codNote = document.getElementById('cod-note');
  const cardNumber = document.getElementById('card-number');
  const cardExpiry = document.getElementById('card-expiry');
  const cardCvv = document.getElementById('card-cvv');
  const upiId = document.getElementById('upi-id');

  if (cardFields) cardFields.hidden = method !== 'card';
  if (upiFields) upiFields.hidden = method !== 'upi';
  if (codNote) codNote.hidden = method !== 'cod';

  // Required attributes only for visible method
  if (cardNumber) cardNumber.required = method === 'card';
  if (cardExpiry) cardExpiry.required = method === 'card';
  if (cardCvv) cardCvv.required = method === 'card';
  if (upiId) upiId.required = method === 'upi';
}

function renderPayment() {
  const items = document.getElementById('payment-items');
  if (!items) return;

  let total = 0;
  items.innerHTML = '';
  getCart().forEach((item) => {
    const food = FOOD_PRODUCTS[item.index];
    const line = Number(food[3]) * item.quantity;
    total += line;
    items.innerHTML += `<p>${food[1]} ${food[2]} × ${item.quantity} — ${money(line)}</p>`;
  });
  const delivery = total ? 39 : 0;
  document.getElementById('payment-total').textContent = money(total + delivery);

  // Method toggle
  
  // UPI app chips on snack payment
  let snackUpiApp = "GPay";
  document.querySelectorAll("#snack-upi-apps button").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      document.querySelectorAll("#snack-upi-apps button").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      snackUpiApp = btn.dataset.app;
    });
  });

  document.querySelectorAll('input[name="pay"]').forEach((radio) => {
    radio.addEventListener('change', updatePaymentFields);
  });
  updatePaymentFields();

  const form = document.getElementById('payment-form');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const method = getSelectedPayMethod();
    const name = document.getElementById('full-name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();

    if (!name || !phone || !address) {
      alert('Please fill in your name, phone number and delivery address.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      alert('Please enter a valid 10-digit phone number.');
      return;
    }

    if (method === 'card') {
      const num = document.getElementById('card-number').value.replace(/\s/g, '');
      const exp = document.getElementById('card-expiry').value.trim();
      const cvv = document.getElementById('card-cvv').value.trim();
      if (num.length < 12 || !exp || cvv.length < 3) {
        alert('Please enter complete card details.');
        return;
      }
    }

    if (method === 'upi') {
      const upi = document.getElementById('upi-id').value.trim();
      if (!upi || !upi.includes('@')) {
        alert('Please enter a valid UPI ID (e.g. name@upi).');
        return;
      }
    }

    // Save order snapshot (demo)
    localStorage.setItem(
      'netflix_last_order',
      JSON.stringify({ method, name, phone, address, total: total + delivery, at: Date.now() })
    );
    localStorage.removeItem('netflix_food_cart');
    window.location.href = 'order-success.html';
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const bar = document.getElementById('category-bar');
  if (bar) {
    ['All', ...FOOD_PRODUCTS.map((food) => food[0])].forEach((name, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = name;
      if (!i) b.className = 'active';
      b.onclick = () => {
        bar.querySelectorAll('button').forEach((x) => x.classList.remove('active'));
        b.classList.add('active');
        renderProducts(name);
      };
      bar.appendChild(b);
    });
    renderProducts('All');
    renderCart();
    const cartBtn = document.getElementById('cart-button');
    const closeCart = document.getElementById('close-cart');
    const checkout = document.getElementById('checkout');
    if (cartBtn) {
      cartBtn.onclick = () => {
        document.getElementById('cart-drawer').hidden = false;
        document.getElementById('shade').hidden = false;
      };
    }
    if (closeCart) {
      closeCart.onclick = () => {
        document.getElementById('cart-drawer').hidden = true;
        document.getElementById('shade').hidden = true;
      };
    }
    if (checkout) {
      checkout.onclick = () => {
        if (getCart().length) window.location.href = 'payment.html';
      };
    }
  }
  renderPayment();
});
