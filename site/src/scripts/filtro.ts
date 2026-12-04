const raiz = document.querySelector<HTMLElement>('[data-filtros]');
if (raiz) {
  const botoes = [...raiz.querySelectorAll<HTMLButtonElement>('button[data-filtro]')];
  const cards = [...document.querySelectorAll<HTMLElement>('.card')];
  const divisor = document.querySelector<HTMLElement>('[data-divisor]');
  const contador = document.querySelector<HTMLElement>('[data-contador]');

  const aplicar = (filtro: string) => {
    let n = 0;
    for (const card of cards) {
      const [campo, valor] = filtro.split(':');
      const ok = filtro === 'todos'
        || (campo === 'entrega' && (card.dataset.entregas ?? '').split(' ').includes(valor))
        || (campo === 'categoria' && card.dataset.categoria === valor)
        || (campo === 'trilha' && card.dataset.trilha === valor);
      card.hidden = !ok;
      if (ok) n++;
    }
    if (divisor) divisor.hidden = !cards.some((c) => !c.hidden && c.dataset.categoria === 'fora-da-saude');
    if (contador) contador.textContent = `${n} ${n === 1 ? (contador.dataset.singular ?? 'caso') : (contador.dataset.plural ?? 'casos')}`;
    botoes.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtro === filtro)));
  };

  botoes.forEach((b) => b.addEventListener('click', () => aplicar(b.dataset.filtro!)));
  raiz.hidden = false;
}
