import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Entradas ao rolar a página, inspiradas no site da Relíquia. Com movimento liberado, os blocos sobem
// desfocando, títulos entram linha a linha, imagens de card abrem em cortina e o selo do "Quem faz"
// gira com a rolagem. Com movimento reduzido no sistema, tudo vira só um esmaecer, sem deslocamento.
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
      // Cards com imagem: a imagem abre de baixo para cima e se assenta.
      lote.forEach((el, i) => {
        const img = el.querySelector<HTMLElement>('.card__img');
        if (!img) return;
        gsap.fromTo(img, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'power4.inOut', delay: i * 0.12, clearProps: 'clipPath' });
        gsap.from(img.firstElementChild, { scale: 1.18, duration: 2.2, ease: 'expo.out', delay: i * 0.12, clearProps: 'scale' });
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
  const arte = document.querySelector('.hero__arte');
  if (arte) gsap.to(arte, { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // Foto do "Quem faz": aproxima ao entrar; o selo gira conforme a rolagem.
  const foto = document.querySelector('.retrato__foto img');
  if (foto) gsap.fromTo(foto, { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.retrato', start: 'top bottom', end: 'center center', scrub: true } });
  const selo = document.querySelector('.retrato__selo svg');
  if (selo) gsap.to(selo, { rotation: 360, ease: 'none', scrollTrigger: { trigger: '.retrato', start: 'top bottom', end: 'bottom top', scrub: true } });

  // Números do processo: entram girando levemente.
  gsap.utils.toArray<HTMLElement>('.passo__num').forEach((el) => {
    gsap.from(el, { opacity: 0, scale: 0.6, rotation: -20, duration: 1.4, ease: 'back.out(1.6)', scrollTrigger: { trigger: el, start: INICIO, once: true } });
  });
});
