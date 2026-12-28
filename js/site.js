// Light and dark mode. Light is the default; the visitor's choice is saved in their browser.
const root = document.documentElement;
const themeToggle = document.querySelector('.theme-toggle');

function updateThemeLabel() {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  themeToggle.setAttribute('aria-label', `Switch to ${next} mode`);
}

themeToggle.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  updateThemeLabel();
  try {
    localStorage.setItem('theme', root.dataset.theme);
  } catch (error) {
    // Storage is blocked: the choice lasts until the page is closed.
  }
});

updateThemeLabel();
themeToggle.hidden = false;

// Phone menu. Without JavaScript the links stay visible, so the button starts hidden.
const header = document.querySelector('.header');
const menuButton = document.querySelector('.menu-button');

function isMenuOpen() {
  return menuButton.getAttribute('aria-expanded') === 'true';
}

function setMenuOpen(open) {
  header.classList.toggle('menu-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
}

menuButton.addEventListener('click', () => setMenuOpen(!isMenuOpen()));

document.addEventListener('click', (event) => {
  if (!header.contains(event.target)) setMenuOpen(false);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && isMenuOpen()) {
    setMenuOpen(false);
    menuButton.focus();
  }
});

header.classList.add('has-menu');
menuButton.hidden = false;
