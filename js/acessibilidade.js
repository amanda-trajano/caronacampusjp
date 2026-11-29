/* CaronaCampus — acessibilidade
   1. Guarda as preferências da barra de acessibilidade (alto contraste,
      texto maior, espaçamento e modo foco) para valerem em todas as páginas.
      O visual de cada opção é feito só com CSS (seletor :has).
   2. Carrega o VLibras, tradutor de português para Libras do governo federal. */

(function () {
  var ids = ['a11y-contraste', 'a11y-texto', 'a11y-espaco', 'a11y-foco'];

  ids.forEach(function (id) {
    var caixa = document.getElementById(id);
    if (!caixa) return;
    try {
      caixa.checked = localStorage.getItem(id) === '1';
    } catch (erro) { /* navegador sem armazenamento: a opção vale só nesta página */ }
    caixa.addEventListener('change', function () {
      try {
        localStorage.setItem(id, caixa.checked ? '1' : '0');
      } catch (erro) { /* ignora */ }
    });
  });

  // VLibras: carrega o script e inicia o widget quando ele terminar de carregar
  var script = document.createElement('script');
  script.src = 'https://vlibras.gov.br/app/vlibras-plugin.js';
  script.onload = function () {
    try {
      new window.VLibras.Widget('https://vlibras.gov.br/app');
    } catch (erro) { /* serviço indisponível: o site continua funcionando */ }
  };
  document.body.appendChild(script);
})();
