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
