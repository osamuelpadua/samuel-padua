import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Pilha dos projetos da home (referência: owinteractive.com/projetos).
// Cada linha fica presa no alto (sticky, no CSS); enquanto a próxima sobe, a de trás encolhe e escurece.
// A capa de quem entra se assenta de um zoom leve. Tudo atrelado à rolagem (scrub), sem tempo fixo.
// Com movimento reduzido, tela estreita ou baixa, nada disso roda: as linhas ficam em lista comum.
const mm = gsap.matchMedia();

mm.add('(prefers-reduced-motion: no-preference) and (min-width: 901px) and (min-height: 640px)', () => {
  const itens = gsap.utils.toArray<HTMLElement>('.projeto');

  itens.forEach((item, i) => {
    const cartao = item.querySelector<HTMLElement>('.projeto__cartao');
    const capa = item.querySelector<HTMLElement>('.projeto__img .capa');
    const topo = () => parseFloat(getComputedStyle(item).top) || 0;

    if (capa) {
      gsap.fromTo(capa, { scale: 1.14 }, {
        scale: 1,
        ease: 'none',
        scrollTrigger: { trigger: item, start: 'top bottom', end: () => `top ${topo()}px`, scrub: 0.6, invalidateOnRefresh: true },
      });
    }

    const proximo = itens[i + 1];
    if (!cartao || !proximo) return;
    gsap.fromTo(cartao, { scale: 1, '--veu': 0 }, {
      scale: 0.92,
      '--veu': 0.55,
      ease: 'none',
      scrollTrigger: {
        trigger: proximo,
        start: 'top bottom',
        end: () => `top ${topo() + 14}px`,
        scrub: 0.6,
        invalidateOnRefresh: true,
      },
    });
  });

  // Ao sair da condição (redimensionou ou ligou movimento reduzido), o gsap.matchMedia desfaz tudo.
});
