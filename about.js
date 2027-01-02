const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// 1. Scroll progress bar
const bar = document.querySelector("#progress");
addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
});

if (!calm) {
  // 2. Typing effect
  const words = ["full stack websites", "web design", "web maintenance"];
  const typed = document.querySelector("#typed");
  let word = 0, length = words[0].length, deleting = true;

  function type() {
    length += deleting ? -1 : 1;
    typed.textContent = words[word].slice(0, length);
    let delay = deleting ? 40 : 90;
    if (length === 0) {
      deleting = false;
      word = (word + 1) % words.length;
    } else if (!deleting && length === words[word].length) {
      deleting = true;
      delay = 1600;
    }
    setTimeout(type, delay);
  }
  setTimeout(type, 1600);

  // 3. Service cards tilt towards the mouse
  document.querySelectorAll(".cards article").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const box = card.getBoundingClientRect();
      const x = (e.clientX - box.left) / box.width - 0.5;
      const y = (e.clientY - box.top) / box.height - 0.5;
      card.style.transform = `perspective(700px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg)`;
    });
    card.addEventListener("pointerleave", () => (card.style.transform = ""));
  });

  // 4. Headings and timeline items slide in as you scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove("hidden");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.2 });

  document.querySelectorAll("section h2, ol li").forEach((el) => {
    el.classList.add("reveal", "hidden");
    observer.observe(el);
  });
}