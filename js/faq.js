/* ============================================
   CITY BALLERS — FAQ Accordion
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const isExpanded = btn.getAttribute('aria-expanded') === 'true';
      const answer = document.getElementById(btn.getAttribute('aria-controls'));

      /* Close all other items */
      document.querySelectorAll('.faq-question').forEach(other => {
        if (other !== btn) {
          other.setAttribute('aria-expanded', 'false');
          const otherAnswer = document.getElementById(other.getAttribute('aria-controls'));
          if (otherAnswer) otherAnswer.style.maxHeight = '0';
        }
      });

      /* Toggle current item */
      btn.setAttribute('aria-expanded', String(!isExpanded));
      if (answer) {
        answer.style.maxHeight = !isExpanded ? answer.scrollHeight + 'px' : '0';
      }
    });
  });
});
