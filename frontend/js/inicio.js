const $ = (s) => document.querySelector(s);
const TODOS = Object.assign({}, ...Object.values(BASE));
const REFEICOES = ["Café da manhã","Almoço","Lanche","Jantar","Ceia"];
const NOMES = ["kcal","Proteína (g)","Carboidrato (g)","Gordura (g)","Fibra (g)"];
// Cada refeição é uma lista de [alimento, gramas], na ordem de REFEICOES
const CARDAPIOS = [
 {id:"equilibrio", nome:"Equilíbrio", refeicoes:[[["Pão integral",50],["Ovo cozido",50],["Mamão",150]],[["Arroz integral cozido",150],["Feijão carioca cozido",120],["Peito de frango grelhado",120],["Alface",50],["Tomate",80]],[["Iogurte natural",170],["Banana prata",80],["Aveia em flocos",20]],[["Batata-doce cozida",150],["Tilápia grelhada",120],["Brócolis cozido",100],["Azeite de oliva",8]],[["Maçã",130]]]},
 {id:"leve", nome:"Mais leve", refeicoes:[[["Iogurte natural",170],["Morango",100],["Aveia em flocos",25]],[["Arroz integral cozido",100],["Feijão preto cozido",100],["Peito de frango grelhado",130],["Brócolis cozido",100],["Azeite de oliva",8]],[["Maçã",130],["Castanha de caju",20]],[["Tilápia grelhada",130],["Cenoura",100],["Alface",60],["Batata-doce cozida",100]],[["Leite integral",200]]]},
 {id:"massa", nome:"Ganho de massa", refeicoes:[[["Pão integral",100],["Ovo cozido",150],["Banana prata",120],["Leite integral",250]],[["Arroz integral cozido",250],["Feijão carioca cozido",150],["Patinho grelhado",150],["Cenoura",80],["Azeite de oliva",10]],[["Aveia em flocos",60],["Iogurte natural",200],["Amendoim",30],["Mel",20]],[["Batata-doce cozida",250],["Peito de frango grelhado",150],["Brócolis cozido",100]],[["Queijo minas",60]]]},
 {id:"vegetariano", nome:"Vegetariano", refeicoes:[[["Pão integral",50],["Queijo minas",40],["Mamão",150]],[["Arroz integral cozido",150],["Lentilha cozida",180],["Brócolis cozido",100],["Azeite de oliva",10]],[["Iogurte natural",170],["Banana prata",100],["Castanha-do-pará",10]],[["Batata-doce cozida",150],["Ovo cozido",100],["Feijão preto cozido",100],["Tomate",80]],[["Leite integral",200]]]}
];
const AVISO = "Cardápio padrão, apenas um exemplo. Não foi feito para você: consulte um nutricionista.";

// Soma os nutrientes do dia, proporcionalmente aos gramas
function totais(c) {
  return c.refeicoes.flat().reduce((soma, [nome, g]) => soma.map((v, i) => v + TODOS[nome][i] * g / 100), [0,0,0,0,0]);
}
// Monta o resumo com os n primeiros nutrientes
const resumo = (c, n) => `<div class="resumo">${totais(c).slice(0, n).map((v, i) => `<span><b>${Math.round(v)}</b>${NOMES[i]}</span>`).join("")}</div>`;
// Monta o cardápio completo (usado na janela e no PDF)
function completo(c) {
  return `<h2>${c.nome}</h2><p class="aviso">${AVISO}</p>` + c.refeicoes.map((itens, i) =>
    `<h3>${REFEICOES[i]}</h3><ul>${itens.map(([nome, g]) => `<li>${nome}: ${g} g</li>`).join("")}</ul>`).join("") + `<h3>Total do dia</h3>${resumo(c, 5)}`;
}
// Abre a janela (<dialog> já fecha com a tecla Esc)
function abrir(html) {
  $("#janela .corpo").innerHTML = html;
  $("#janela").showModal();
}
// PDF: copia o cardápio para uma área de impressão; na janela, escolha "Salvar como PDF"
function baixarPdf(c) {
  $("#impressao").innerHTML = completo(c);
  window.print();
}
// Compartilha pelo celular ou, se o navegador não permitir, copia o texto
async function compartilhar(c) {
  const texto = `${c.nome}\n` + c.refeicoes.map((r, i) => `${REFEICOES[i]}: ${r.map(([n, g]) => `${n} ${g} g`).join(", ")}`).join("\n") + `\n${AVISO}`;
  try {
    if (navigator.share) await navigator.share({ title: c.nome, text: texto });
    else { await navigator.clipboard.writeText(texto); alert("Cardápio copiado!"); }
  } catch { /* a pessoa cancelou */ }
}
// Mostra os alimentos principais da categoria
function abrirCategoria(nome) {
  abrir(`<h2>${nome}</h2><p>Valores aproximados por 100 g</p><table><tr><th>Alimento</th>${NOMES.map((n) => `<th>${n}</th>`).join("")}</tr>${Object.entries(BASE[nome]).map(([a, v]) => `<tr><td>${a}</td>${v.map((x) => `<td>${x}</td>`).join("")}</tr>`).join("")}</table>`);
}
// Abre o cardápio e liga os dois botões
function abrirCardapio(c) {
  abrir(completo(c) + `<p><button id="pdf" class="botao">Baixar PDF</button> <button id="enviar" class="botao">Compartilhar</button></p>`);
  $("#pdf").onclick = () => baixarPdf(c);
  $("#enviar").onclick = () => compartilhar(c);
}
// Desenha os cartões de categorias e cardápios
$("#categorias").innerHTML = Object.keys(BASE).map((n) => `<button class="categoria" data-nome="${n}">${n}<small>Ver alimentos →</small></button>`).join("");
$("#cardapios").innerHTML = CARDAPIOS.map((c) => `<button class="cartao" data-id="${c.id}"><div class="foto" style="background-image:url('assets/images/cardapio-${c.id}.jpg'),linear-gradient(135deg,var(--roxo),var(--azul))"></div><h3>${c.nome}</h3>${resumo(c, 4)}</button>`).join("");
document.querySelectorAll(".categoria").forEach((b) => b.onclick = () => abrirCategoria(b.dataset.nome));
document.querySelectorAll(".cartao").forEach((b) => b.onclick = () => abrirCardapio(CARDAPIOS.find((c) => c.id === b.dataset.id)));
$("#janela .fechar").onclick = () => $("#janela").close();
