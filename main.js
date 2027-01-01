




//this is for flipping of the product cards//

const productcards = document.querySelectorAll('.product-card')

document.addEventListener('DOMContentLoaded', () => {
    // Loop through each cards and thats how i get the flip  on the page//
    productcards.forEach((card, index) => {
        setTimeout(() => {
        card.classList.add('flip');
        }, index *100 );   // 100ms delay between each card
    });
});




const background = document.body

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
    background.classList.add('come-in');
    }, 50);
});

//This is for the add to cart feature//

// Load existing cart from localStorage or start with empty array []
const cart = JSON.parse(localStorage.getItem('cart')) || [];

const addtocartbutton = document.querySelectorAll('.cart-button');
const cartcount = document.querySelector('.cart-count');

// Function to update the badge number in navbar
function updateCartCount() {
  if (cartcount) {
    cartcount.textContent = cart.length;
  }
}

// Set badge count right away when page loads
updateCartCount();

// Click event for "Add to Cart" buttons
addtocartbutton.forEach((button) => {
  button.addEventListener('click', (event) => {
    const card = event.target.closest('.product-card');

    const title = card.querySelector('h3').innerText;
    const priceText = card.querySelector('p').innerText;
    const price = parseFloat(priceText.replace('$', ''));

    // 1. Add item to cart array
    cart.push({ title, price });

    // 2. Save array to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));

    // 3. Update counter badge in navbar
    updateCartCount();
  });
});



const contact = document.querySelector('.contact-form-section')

document.addEventListener('DOMContentLoaded', () => {
    // Loop through each cards and thats how i get the flip  on the page//
    if (contact) {
    setTimeout(() => {
      contact.classList.add('flip');
    }, 150); // Small delay for a smooth entrance
  }
});



document.addEventListener('DOMContentLoaded', () => {
  const promoSection = document.getElementById('promo-split');
  if (!promoSection) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          promoSection.classList.add('in-view');
          observer.unobserve(promoSection); // animate once
        }
      });
    },
    { threshold: 0.25 }
  );

  observer.observe(promoSection);
});


const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      if (entry.target.classList.contains('about-band')) {
        entry.target.classList.add('in-view');
      } else if (entry.target.classList.contains('contact-form-section')) {
        entry.target.classList.add('flip');
      }

      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.18, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('.about-band, .contact-form-section').forEach((el) => {
  if (prefersReducedMotion) {
    el.classList.add(el.classList.contains('about-band') ? 'in-view' : 'flip');
  } else {
    revealObserver.observe(el);
  }
});

window.addEventListener("DOMContentLoaded", () => {
  const track = document.getElementById("showcaseTrack");
  if (!track) return;

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      track.classList.add("is-settled");
    });
  });
});