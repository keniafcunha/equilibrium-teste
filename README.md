# Equilibrium

App pessoal de rotinas (skin care). Mobile-first, em um único HTML.

- Entrada: index.html (carrega css/base.css?v=N e js/app.js?v=N)
- Nova versão: substitui os mesmos arquivos, sobe o ?v= e o nome do cache no sw.js. Não guardar arquivos vNNN antigos.
- sw.js: rede primeiro, cache só como reserva offline.
- Dados: localStorage (chave equilibrium_skin_v1), só no aparelho.
