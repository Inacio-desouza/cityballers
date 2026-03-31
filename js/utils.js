/* ============================================
   CITY BALLERS — Shared Utilities
   ============================================ */

/**
 * Highlight the current page link in the navigation.
 * Matches by comparing the href filename to the current page filename.
 */
function highlightCurrentPage() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const linkPage = link.getAttribute('href').split('/').pop();
    if (linkPage === currentPage) {
      link.setAttribute('aria-current', 'page');
    }
  });
}

/**
 * Add scroll shadow to nav on scroll.
 */
function initNavScroll() {
  const nav = document.querySelector('.site-nav');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 10);
  }, { passive: true });
}

/**
 * Set the copyright year in the footer.
 */
function setFooterYear() {
  const el = document.getElementById('copyright-year');
  if (el) el.textContent = new Date().getFullYear();
}

/* Run shared init on DOM ready */
document.addEventListener('DOMContentLoaded', () => {
  highlightCurrentPage();
  initNavScroll();
  setFooterYear();
});
