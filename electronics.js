const background = document.body

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
    background.classList.add('come-in');
    }, 50);
});

const electronicsCards = document.querySelectorAll('.electronics-card');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (electronicsCards.length) {
  if (prefersReducedMotion) {
    electronicsCards.forEach((card) => card.classList.add('in-view'));
  } else {
    const electronicsObserver = new IntersectionObserver(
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

    electronicsCards.forEach((card) => electronicsObserver.observe(card));
  }
}

// Placeholder Add to Cart handler
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.electronics-card__btn');
  if (!btn) return;

  const card = btn.closest('.electronics-card');
  const productId = card?.dataset.productId;
  btn.textContent = 'Added';
  btn.dataset.pendingId = productId || '';
});