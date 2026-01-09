const hero = document.querySelector('.hero');

const observer = new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting) hero.classList.add('is-visible');
});

observer.observe(hero);
