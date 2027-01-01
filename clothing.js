const background = document.body

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
    background.classList.add('come-in');
    }, 50);
});


const clothingCards = document.querySelectorAll('.clothing-card');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (clothingCards.length) {
  if (prefersReducedMotion) {
    clothingCards.forEach((card) => card.classList.add('in-view'));
  } else {
    const clothingObserver = new IntersectionObserver(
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

    clothingCards.forEach((card) => clothingObserver.observe(card));
  }
}

// Placeholder Add to Cart handler
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.clothing-card__btn');
  if (!btn) return;

  const card = btn.closest('.clothing-card');
  const productId = card?.dataset.productId;
  btn.textContent = 'Added';
  btn.dataset.pendingId = productId || '';
});