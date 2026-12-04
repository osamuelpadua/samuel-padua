import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Entradas ao rolar a página, inspiradas no site da Relíquia. Com movimento liberado, os blocos sobem
// desfocando e os títulos entram linha a linha.
// Com movimento reduzido no sistema, tudo vira só um esmaecer, sem deslocamento.
const mm = gsap.matchMedia();
const INICIO = 'top 88%';

mm.add({ livre: '(prefers-reduced-motion: no-preference)', reduzido: '(prefers-reduced-motion: reduce)' }, (ctx) => {
  const livre = Boolean(ctx.conditions?.livre);
  const todos = gsap.utils.toArray<HTMLElement>('[data-revela]');

  // Títulos em duas linhas: cada linha entra separada.
  todos.filter((el) => el.classList.contains('titulo-duplo')).forEach((el) => {
    gsap.from(el.children, {
      ...(livre ? { y: 50, filter: 'blur(10px)', duration: 1.3 } : { duration: 0.9 }),
      opacity: 0,
      ease: 'expo.out',
      stagger: 0.14,
      clearProps: 'filter,transform',
      scrollTrigger: { trigger: el, start: INICIO, once: true },
    });
  });

  // Demais blocos: os que entram juntos na tela vêm em sequência.
  const blocos = todos.filter((el) => !el.classList.contains('titulo-duplo'));
  gsap.set(blocos, { opacity: 0, ...(livre ? { y: 48 } : {}) });
  ScrollTrigger.batch(blocos, {
    start: INICIO,
    once: true,
    onEnter: (lote) => {
      gsap.to(lote, { opacity: 1, y: 0, duration: livre ? 1.2 : 0.9, ease: 'expo.out', stagger: 0.12, clearProps: 'transform' });
      if (!livre) return;
      // Cards com imagem: a imagem aparece inteira desde o início e só se assenta com um leve zoom.
      lote.forEach((el, i) => {
        const img = el.querySelector<HTMLElement>('.card__img');
        if (!img) return;
        gsap.from(img.firstElementChild, { scale: 1.1, duration: 2, ease: 'expo.out', delay: i * 0.12, clearProps: 'scale' });
      });
    },
  });

  // Etiquetas em pílula fora do topo da home: abrem o espaçamento das letras.
  gsap.utils.toArray<HTMLElement>('.pill').filter((el) => !el.closest('.hero')).forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      ...(livre ? { letterSpacing: '.45em' } : {}),
      duration: 1.2,
      ease: 'expo.out',
      clearProps: 'letterSpacing',
      scrollTrigger: { trigger: el, start: INICIO, once: true },
    });
  });

  if (!livre) return;

  // Arte do topo desce mais devagar que a página.
  const arte = gsap.utils.toArray<HTMLElement>('.hero__arte');
  if (arte.length) gsap.to(arte, { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // Foto do "Quem faz": aproxima ao entrar.
  const foto = document.querySelector('.retrato__foto img');
  if (foto) gsap.fromTo(foto, { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.retrato', start: 'top bottom', end: 'center center', scrub: true } });
  // O isotipo no canto só entra crescendo e termina sempre reto: logo não gira.
  const selo = document.querySelector('.retrato__selo');
  if (selo) gsap.from(selo, { scale: 0.4, opacity: 0, duration: 1.1, ease: 'back.out(1.8)', clearProps: 'all', scrollTrigger: { trigger: '.retrato', start: 'top 75%', once: true } });

  // Números do processo: entram girando levemente.
  gsap.utils.toArray<HTMLElement>('.passo__num').forEach((el) => {
    gsap.from(el, { opacity: 0, scale: 0.6, rotation: -20, duration: 1.4, ease: 'back.out(1.6)', scrollTrigger: { trigger: el, start: INICIO, once: true } });
  });
});

// Link do menu para uma seção da home vindo de outra página (/#faq): o navegador às vezes para no topo,
// porque a página ainda muda de altura enquanto carrega e as animações medem tudo. Depois do carregamento,
// leva a tela até a seção de uma vez.
if (location.hash.length > 1) {
  const alvo = document.getElementById(decodeURIComponent(location.hash.slice(1)));
  const ajustar = () => requestAnimationFrame(() => {
    if (alvo && Math.abs(alvo.getBoundingClientRect().top) > 2) alvo.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  if (alvo) {
    if (document.readyState === 'complete') ajustar();
    else addEventListener('load', ajustar, { once: true });
  }
}
