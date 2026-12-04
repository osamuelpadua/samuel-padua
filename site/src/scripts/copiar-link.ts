// Botão "Copiar link": só aparece com JavaScript e com a API de área de transferência disponível.
for (const botao of document.querySelectorAll<HTMLButtonElement>('button[data-copiar]')) {
  if (!navigator.clipboard) continue;
  const original = botao.textContent;
  botao.hidden = false;
  botao.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(botao.dataset.copiar!);
      botao.textContent = 'Link copiado';
    } catch {
      botao.textContent = 'Não deu para copiar';
    }
    setTimeout(() => { botao.textContent = original; }, 2000);
  });
}
