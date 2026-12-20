// Checkout oficial da Cakto. Todos os botões de compra usam este endereço.
export const CHECKOUT_URL = "https://pay.cakto.com.br/r79dpd9_1509421";

document.querySelectorAll('[data-purchase]').forEach(link => {
  link.setAttribute('href', CHECKOUT_URL);
});


// Setas da galeria de páginas reais. O deslize nativo funciona no celular.
const gallery = document.querySelectorAll('[data-gallery]')[0];
if (gallery) {
  document.querySelectorAll('[data-gallery-step]').forEach(button => {
    button.addEventListener('click', () => {
      const card = gallery.querySelector('figure');
      const distance = card ? card.getBoundingClientRect().width + 11 : gallery.clientWidth;
      gallery.scrollBy({ left: Number(button.dataset.galleryStep) * distance, behavior: 'smooth' });
    });
  });
}

// Ampliar páginas reais (galeria e bônus) ao tocar/clicar.
const lightbox = document.querySelector('#lightbox');
if (lightbox) {
  const lightboxImg = lightbox.querySelector('img');
  document.querySelectorAll('[data-zoom]').forEach(button => {
    button.addEventListener('click', () => {
      const img = button.querySelector('img');
      if (!img) return;
      lightboxImg.src = img.currentSrc || img.src;
      lightboxImg.alt = img.alt;
      if (typeof lightbox.showModal === 'function') lightbox.showModal();
      else lightbox.setAttribute('open', '');
    });
  });
  lightbox.querySelector('[data-lightbox-close]')?.addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) lightbox.close();
  });
}

// Entrada suave das seções ao rolar.
const revealTargets = document.querySelectorAll('.section, .bonus-card, .track, .benefit-list article, .step');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(el => { el.classList.add('reveal'); observer.observe(el); });
}
