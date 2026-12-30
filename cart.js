// Get cart items saved from main page
let cart = JSON.parse(localStorage.getItem('cart')) || [];

const cartitemscontainer = document.querySelector('.cart-items');
const carttotal = document.querySelector('.cart-total');

function renderCart() {
  cartitemscontainer.innerHTML = '';
  let total = 0;

  if (cart.length === 0) {
    cartitemscontainer.innerHTML = '<li>Your cart is empty!</li>';
    carttotal.textContent = '0.00';
    return;
  }

  cart.forEach((item, index) => {
    total += item.price;

    const li = document.createElement('li');
    li.innerHTML = `
      <span>${item.title} - $${item.price.toFixed(2)}</span>
      <button class="remove-btn">✕</button>
    `;

    // Remove button logic
    const removeBtn = li.querySelector('.remove-btn');
    removeBtn.addEventListener('click', () => {
      cart.splice(index, 1);
      // Update localStorage after removal
      localStorage.setItem('cart', JSON.stringify(cart));
      // Redraw cart
      renderCart();
    });

    cartitemscontainer.appendChild(li);
  });

  carttotal.textContent = total.toFixed(2);
}

// Render cart immediately when cart.html loads
renderCart();

// --- CHECKOUT BUTTON BACKEND INTEGRATION ---
const checkoutBtn = document.querySelector('.checkout-btn');

if (checkoutBtn) {
  checkoutBtn.addEventListener('click', async () => {
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    const totalAmount = parseFloat(carttotal.textContent) || 0;

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          cartItems: cart,
          totalAmount
        })
      });

      const payload = await response.json();

      if (!response.ok) {
        alert(payload.error || `Checkout failed (HTTP ${response.status}).`);
        return;
      }

      const order = payload.data;
      alert(`Order #${order.id} placed for $${Number(order.totalAmount).toFixed(2)}!`);

      localStorage.removeItem('cart');
      cart = [];
      renderCart();
    } catch (error) {
      console.error('Error connecting to backend server:', error);
      alert('Failed to connect to checkout server.');
    }
  });
}