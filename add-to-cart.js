const CART_KEY = 'cart';

function readCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(CART_KEY) || '[]');
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function parsePrice(text) {
  const num = Number(String(text || '').replace(/[^0-9.]/g, ''));
  return Number.isFinite(num) ? num : 0;
}

function getProductFromCard(card) {
  const id = card?.dataset.productId || '';
  const title = card?.querySelector('h3')?.textContent?.trim() || '';
  const priceEl = card?.querySelector(
    '.book-card__price, .electronics-card__price, .kitchen-card__price, .clothing-card__price'
  );
  const price = parsePrice(priceEl?.textContent);

  if (!title || price <= 0) return null;
  return { id, title, price };
}

function refreshCartBadges() {
  const count = readCart().length;
  document.querySelectorAll('[data-cart-count]').forEach((el) => {
    el.textContent = String(count);
  });
}

document.addEventListener('click', (e) => {
  const btn = e.target.closest(
    '.book-card__btn, .electronics-card__btn, .kitchen-card__btn, .clothing-card__btn'
  );
  if (!btn) return;

  const card = btn.closest(
    '.book-card, .electronics-card, .kitchen-card, .clothing-card'
  );
  const product = getProductFromCard(card);
  if (!product) return;

  const cart = readCart();
  cart.push(product);
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  refreshCartBadges();

  const original = btn.textContent;
  btn.textContent = 'Added';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = original;
    btn.disabled = false;
  }, 800);
});

document.addEventListener('DOMContentLoaded', refreshCartBadges);
window.addEventListener('storage', (e) => {
  if (e.key === CART_KEY) refreshCartBadges();
});