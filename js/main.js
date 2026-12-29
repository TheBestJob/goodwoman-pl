document.addEventListener('DOMContentLoaded', () => {
  const cartBtn = document.querySelector('.cart-btn');
  let count = 0;
  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', () => {
      count++;
      const span = document.querySelector('.cart-count');
      if (span) span.textContent = count;
      alert('Dodano do koszyka (placeholder)');
    });
  });
});