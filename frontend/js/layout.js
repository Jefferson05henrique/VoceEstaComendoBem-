// Nomes curtos usados no código: $ = busca um elemento da página, a = alimento,
// g = gramas, i = posição na lista, e = evento (clique ou digitação).

// Menu e rodapé iguais em todas as páginas: edite só aqui.
const PAGINAS = [
    ["index.html", "Início"],
    ["alimentos.html", "Alimentos"],
    ["cardapio.html", "Cardápio"],
    ["substituicao.html", "Substituições"],
    ["estudos.html", "Minha conta"],
];

// Cria os links do menu; a página aberta ganha a classe "ativa"
function links() {
    const atual = location.pathname.split("/").pop() || "index.html";
    return PAGINAS.map(
        ([url, nome]) =>
            `<a href="${url}" class="${url === atual ? "ativa" : ""}">${nome}</a>`,
    ).join("");
}

// O logo é um link que volta para a página inicial
document.querySelector("header").innerHTML =
    `<a class="logo" href="index.html">Você Está Comendo <span>Bem?</span>
        </a>
        <nav>${links()}</nav>`;
document.querySelector("footer").innerHTML = `
<div class="rodape">
  <div>
      <h3>Você Está Comendo Bem?</h3>
      <p>Informação nutricional simples para o dia a dia.</p>
      </div>
  <div>
      <h3>Navegação</h3>${links()}</div>
  <div>
      <h3>Contato</h3>
      <p>(11) 90000-0000</p>
      <p>contato@exemplo.com</p>
      </div>
  <div>
      <h3>Redes</h3>
      <a href="https://instagram.com">Instagram</a>
      <a href="https://youtube.com">YouTube</a>
      <a href="https://wa.me/5511900000000">WhatsApp</a>
      </div>
</div>
<p class="direitos">© 2026 · Conteúdo educativo: não substitui um nutricionista.</p>`;
