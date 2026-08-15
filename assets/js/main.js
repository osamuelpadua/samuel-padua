/**
 * Interatividade da página — substitui jQuery + Elementor + ElementsKit
 * (~700 KB de scripts) pelo que a home realmente usa.
 */
(() => {
  'use strict';

  /* ---------------------------------------------------------------- portfólio
     Faixa de trabalhos em rolagem contínua. Os 12 slides estão duplicados no
     HTML, então basta voltar meio caminho para o laço ser invisível. Pausa
     quando o ponteiro entra e aceita arraste com mouse ou dedo.            */
  const faixa = document.querySelector('.elementor-image-carousel.swiper-wrapper');
  if (faixa) {
    const DURACAO = 90000; // um ciclo de 12 slides, em ms
    let pos = 0;
    let ultimo = 0;
    let parado = false;
    let arrastando = false;
    let origemX = 0;
    let origemPos = 0;

    const ciclo = () => faixa.scrollWidth / 2 || 1;

    const desenhar = (agora) => {
      const dt = ultimo ? agora - ultimo : 0;
      ultimo = agora;

      if (!parado && !arrastando) pos -= (ciclo() / DURACAO) * dt;

      const c = ciclo();
      if (pos <= -c) pos += c;
      if (pos > 0) pos -= c;

      faixa.style.transform = `translate3d(${pos.toFixed(2)}px, 0, 0)`;
      requestAnimationFrame(desenhar);
    };
    requestAnimationFrame(desenhar);

    faixa.addEventListener('pointerenter', () => { parado = true; });
    faixa.addEventListener('pointerleave', () => { parado = false; });

    faixa.addEventListener('pointerdown', (e) => {
      arrastando = true;
      origemX = e.clientX;
      origemPos = pos;
      faixa.classList.add('sp-arrastando');
      faixa.setPointerCapture(e.pointerId);
    });

    faixa.addEventListener('pointermove', (e) => {
      if (!arrastando) return;
      pos = origemPos + (e.clientX - origemX);
    });

    const soltar = (e) => {
      if (!arrastando) return;
      arrastando = false;
      faixa.classList.remove('sp-arrastando');
      if (e.pointerId !== undefined && faixa.hasPointerCapture?.(e.pointerId)) {
        faixa.releasePointerCapture(e.pointerId);
      }
    };
    faixa.addEventListener('pointerup', soltar);
    faixa.addEventListener('pointercancel', soltar);

    // a aba em segundo plano não acumula tempo: evita o salto ao voltar
    document.addEventListener('visibilitychange', () => { ultimo = 0; });
  }

  /* ---------------------------------------------------- animações de entrada
     O Elementor deixava o elemento com .elementor-invisible e trocava por
     .animated <nome> ao entrar na viewport, respeitando _animation_delay. */
  const animated = document.querySelectorAll('.elementor-invisible[data-settings]');
  if (animated.length) {
    const reveal = (el) => {
      let cfg = {};
      try { cfg = JSON.parse(el.dataset.settings); } catch { /* sem animação */ }
      const name = cfg._animation;
      if (!name) { el.classList.remove('elementor-invisible'); return; }
      setTimeout(() => {
        el.classList.remove('elementor-invisible');
        el.classList.add('animated', name);
      }, cfg._animation_delay || 0);
    };

    const io = new IntersectionObserver((entries, obs) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        obs.unobserve(e.target);
        reveal(e.target);
      }
    }, { rootMargin: '0px 0px -10% 0px' });

    animated.forEach((el) => io.observe(el));
  }

  /* --------------------------------------------------------------- accordion
     <details> nativo já abre e fecha. Falta o que o widget configura:
     um item aberto por vez e a transição de altura.                        */
  const accordion = document.querySelector('.e-n-accordion');
  if (accordion) {
    const items = [...accordion.querySelectorAll('.e-n-accordion-item')];
    const duration = 400;

    const panelOf = (item) => item.querySelector(':scope > [role="region"]');

    const slide = (item, opening) => {
      const panel = panelOf(item);
      if (!panel) return;
      const height = panel.scrollHeight;
      panel.style.overflow = 'hidden';
      panel.animate(
        opening
          ? [{ height: 0, opacity: 0 }, { height: height + 'px', opacity: 1 }]
          : [{ height: height + 'px', opacity: 1 }, { height: 0, opacity: 0 }],
        { duration, easing: 'ease' }
      ).finished.then(() => {
        panel.style.overflow = '';
        if (!opening) item.open = false;
      }).catch(() => { if (!opening) item.open = false; });
    };

    items.forEach((item) => {
      const summary = item.querySelector(':scope > summary');
      if (!summary) return;

      summary.addEventListener('click', (ev) => {
        ev.preventDefault();
        const wasOpen = item.open;

        if (wasOpen) {
          summary.setAttribute('aria-expanded', 'false');
          slide(item, false);
          return;
        }

        // um por vez (max_items_expended: one)
        items.filter((o) => o !== item && o.open).forEach((o) => {
          o.querySelector(':scope > summary')?.setAttribute('aria-expanded', 'false');
          slide(o, false);
        });

        item.open = true;
        summary.setAttribute('aria-expanded', 'true');
        slide(item, true);
      });
    });
  }

  /* ------------------------------------------------------ comparador antes/depois
     Posição em --tt-pos; o CSS recorta as duas imagens e move a alça.      */
  document.querySelectorAll('.twentytwenty-container').forEach((box) => {
    const start = parseFloat(box.dataset.offset || '0.5');
    const hover = box.dataset.move_slider_on_hover === 'true';
    let dragging = false;

    // As imagens são absolutas, então a altura tem de ser dada. O CSS já traz a
    // proporção, mas dentro do container flex do Elementor essa altura não sobe
    // até o widget — a medida explícita, como o plugin fazia, resolve.
    const img = box.querySelector('img');
    const altura = () => {
      const razao = (img.naturalHeight || 2560) / (img.naturalWidth || 1419);
      box.style.height = box.getBoundingClientRect().width * razao + 'px';
    };
    if (img.complete) altura(); else img.addEventListener('load', altura);
    addEventListener('resize', altura);

    const setPos = (clientX) => {
      const r = box.getBoundingClientRect();
      const pct = Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100));
      box.style.setProperty('--tt-pos', pct + '%');
    };

    box.style.setProperty('--tt-pos', start * 100 + '%');

    box.addEventListener('pointerdown', (e) => {
      dragging = true;
      box.setPointerCapture(e.pointerId);
      box.classList.add('active');
      setPos(e.clientX);
    });
    box.addEventListener('pointermove', (e) => {
      if (dragging || hover) setPos(e.clientX);
    });
    box.addEventListener('pointerup', (e) => {
      dragging = false;
      box.releasePointerCapture(e.pointerId);
      box.classList.remove('active');
    });
    box.addEventListener('pointerleave', () => {
      dragging = false;
      box.classList.remove('active');
      box.style.setProperty('--tt-pos', start * 100 + '%');
    });
  });

  /* -------------------------------------------------------------- depoimentos
     Quantas colunas cabem vem do CSS (--sp-colunas); aqui só andamos a faixa,
     um cartão por vez, com setas, teclado e autoplay que pausa no hover.   */
  document.querySelectorAll('.sp-depoimentos').forEach((bloco) => {
    const faixa = bloco.querySelector('.sp-depoimentos-faixa');
    const total = faixa.children.length;
    const espera = parseInt(bloco.dataset.autoplay || '0', 10);
    let passo = 0;
    let timer;

    const colunas = () => parseInt(getComputedStyle(bloco).getPropertyValue('--sp-colunas'), 10) || 1;

    const mostrar = () => {
      const ultimo = Math.max(0, total - colunas());
      if (passo > ultimo) passo = 0;
      if (passo < 0) passo = ultimo;
      bloco.style.setProperty('--sp-passo', passo);
      // fora de vista não deve receber foco por tabulação
      [...faixa.children].forEach((cartao, i) => {
        const visivel = i >= passo && i < passo + colunas();
        cartao.inert = !visivel;
        cartao.setAttribute('aria-hidden', visivel ? 'false' : 'true');
      });
    };

    const andar = (quanto) => { passo += quanto; mostrar(); };

    bloco.querySelector('.sp-depoimentos-anterior').addEventListener('click', () => andar(-1));
    bloco.querySelector('.sp-depoimentos-proximo').addEventListener('click', () => andar(1));
    bloco.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') andar(-1);
      if (e.key === 'ArrowRight') andar(1);
    });

    const tocar = () => {
      if (!espera) return;
      clearInterval(timer);
      timer = setInterval(() => andar(1), espera);
    };
    bloco.addEventListener('mouseenter', () => clearInterval(timer));
    bloco.addEventListener('mouseleave', tocar);
    bloco.addEventListener('focusin', () => clearInterval(timer));

    addEventListener('resize', mostrar);
    mostrar();
    tocar();
  });
})();
