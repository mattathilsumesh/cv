// =====================================================
// Sumesh Mohan — Portfolio interactions
// =====================================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- Footer year ----
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---- Mobile nav toggle ----
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    mainNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---- Scroll reveal ----
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  // ---- Terminal typing animation ----
  const typedLines = document.querySelectorAll('#terminalBody .typed-line');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function typeLine(el, text, speed) {
    return new Promise(resolve => {
      if (prefersReducedMotion) {
        el.textContent = text;
        resolve();
        return;
      }
      let i = 0;
      const tick = () => {
        el.textContent = text.slice(0, i);
        i++;
        if (i <= text.length) {
          setTimeout(tick, speed);
        } else {
          resolve();
        }
      };
      tick();
    });
  }

  async function runTerminal() {
    for (const line of typedLines) {
      const text = line.getAttribute('data-text') || '';
      await typeLine(line, text, 14);
      await new Promise(r => setTimeout(r, 120));
    }
  }

  // Kick off typing once hero is in view (or immediately if already visible)
  const terminal = document.getElementById('terminalBody');
  if (terminal) {
    if ('IntersectionObserver' in window) {
      const termIO = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            runTerminal();
            obs.disconnect();
          }
        });
      }, { threshold: 0.3 });
      termIO.observe(terminal);
    } else {
      runTerminal();
    }
  }

  // ---- Contact form → Formspree ----
  const form = document.getElementById('contactForm');
  const formNote = document.getElementById('formNote');
  const submitBtn = document.getElementById('contactSubmit');

  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';
      formNote.style.color = '';
      formNote.textContent = 'Sending your message…';

      try {
        const response = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          formNote.textContent = 'Message sent — thanks! I\u2019ll get back to you soon.';
          formNote.style.color = '#1F9D55';
          form.reset();
        } else {
          const data = await response.json().catch(() => null);
          const errMsg = data && data.errors
            ? data.errors.map(err => err.message).join(', ')
            : 'Something went wrong — please try again or email me directly.';
          formNote.textContent = errMsg;
          formNote.style.color = '#C4841F';
        }
      } catch (err) {
        formNote.textContent = 'Network error — please try again or email me directly.';
        formNote.style.color = '#C4841F';
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send message';
      }
    });
  }
});
