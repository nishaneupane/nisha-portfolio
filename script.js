const themeToggle = document.getElementById('themeToggle');
const downloadButton = document.getElementById('downloadResume');
const toast = document.getElementById('toast');

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  themeToggle.textContent = isDark ? '☼' : '◐';
  themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
});

downloadButton.addEventListener('click', () => {
  // Uses the browser's print dialog so the visitor can save the portfolio as a PDF.
  window.print();
});

document.getElementById('year').textContent = new Date().getFullYear();

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.setTimeout(() => toast.classList.remove('show'), 2800);
}
