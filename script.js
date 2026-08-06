const textoSobre = document.querySelector('.sobre > section > p');

const observer = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add('visivel');
    }
  });
}, {
  threshold: 0.2
});

observer.observe(textoSobre);