const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('.nav-links');

menuButton?.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

menu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menu.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forAll = undefined;
document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
document.querySelectorAll('.reveal').forEach((element) => {
  if (element.getBoundingClientRect().top < window.innerHeight) {
    element.classList.add('visible');
  }
});

document.getElementById('year').textContent = new Date().getFullYear();
