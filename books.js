const background = document.body

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
    background.classList.add('come-in');
    }, 50);
});

const bookCards = document.querySelectorAll('.book-card');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (bookCards.length) {
  if (prefersReducedMotion) {
    bookCards.forEach((card) => card.classList.add('in-view'));
  } else {
    const cardObserver = new IntersectionObserver(
      (entries, observer) => {
        let delayStep = 0;

        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const card = entry.target;
          card.style.transitionDelay = `${delayStep * 80}ms`;
          delayStep += 1;

          card.classList.add('in-view');
          observer.unobserve(card);
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -30px 0px' }
    );

    bookCards.forEach((card) => cardObserver.observe(card));
  }
}

// Placeholder click handler until your backend API is ready
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.book-card__btn');
  if (!btn) return;

  const card = btn.closest('.book-card');
  const productId = card?.dataset.productId;
  btn.textContent = 'Added';
  btn.dataset.pendingId = productId || '';
});