// Ideia central: os DADOS ficam no objeto "cardapios" e a tela é só um desenho deles.
// Mudou algum dado? Salva e chama desenhar().

// Valores por 100 g (provisórios: conferir na TACO ou TBCA)
const alimentos = [
  { id: 1, nome: "Arroz Integral", energia: 128, proteina: 2.5, carboidrato: 28, lipidios: 0.2, fibras: 1.6, calcio: 5, ferro: 0.2, sodio: 1 },
  { id: 2, nome: "Feijão Preto", energia: 77, proteina: 4.5, carboidrato: 14, lipidios: 0.5, fibras: 8, calcio: 27, ferro: 1.3, sodio: 2 },
  { id: 3, nome: "Peito de Frango", energia: 159, proteina: 32, carboidrato: 0, lipidios: 3.2, fibras: 0, calcio: 5, ferro: 0.4, sodio: 74 },
  { id: 4, nome: "Salada Verde", energia: 20, proteina: 1.5, carboidrato: 3, lipidios: 0.2, fibras: 1.5, calcio: 40, ferro: 0.5, sodio: 15 }
];

const NUTRIENTES = [
  ["energia", "Energia", "kcal"], ["proteina", "Proteína", "g"], ["carboidrato", "Carboidratos", "g"],
  ["lipidios", "Lipídios", "g"], ["fibras", "Fibras", "g"], ["calcio", "Cálcio", "mg"],
  ["ferro", "Ferro", "mg"], ["sodio", "Sódio", "mg"]
];
const REFEICOES = [["cafe", "Café da manhã"], ["almoco", "Almoço"], ["lanche", "Lanche da tarde"], ["jantar", "Jantar"], ["ceia", "Ceia"]];
const PERIODOS = {
  diario: { titulo: "Cardápio diário", dias: ["Hoje"] },
  semanal: { titulo: "Cardápio semanal", dias: ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"] },
  mensal: { titulo: "Cardápio mensal", dias: Array.from({ length: 30 }, (_, i) => `Dia ${i + 1}`) }
};
const CHAVE = "cardapios-v1";
const $ = (id) => document.getElementById(id);

let periodo = "diario";
let escolhido = null;
let cardapios = { diario: [], semanal: [], mensal: [] };
try { cardapios = { ...cardapios, ...JSON.parse(localStorage.getItem(CHAVE)) }; } catch { /* começa vazio */ }

function salvar() {
  try { localStorage.setItem(CHAVE, JSON.stringify(cardapios)); } catch { /* sem armazenamento */ }
}

const buscarPorId = (id) => alimentos.find((a) => a.id === id);
// Ignora acentos e maiúsculas: "feijao preto" encontra "Feijão Preto"
const normalizar = (t) => t.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
const formatar = (v) => v.toLocaleString("pt-BR", { maximumFractionDigits: 1 });

function somar(itens) {
  return NUTRIENTES.map(([chave]) =>
    itens.reduce((total, item) => total + buscarPorId(item.alimentoId)[chave] * item.gramas / 100, 0));
}

function desenhar() {
  const { titulo, dias } = PERIODOS[periodo];
  const itens = cardapios[periodo];
  $("tituloPeriodo").textContent = titulo;

  const linhas = dias.map((dia) => `<tr><th>${dia}</th>${REFEICOES.map(([ref]) => `<td>${itens
    .filter((i) => i.dia === dia && i.refeicao === ref)
    .map((i) => `<button type="button" class="alimento-cardapio" data-uid="${i.uid}" title="Clique para remover">
      ${buscarPorId(i.alimentoId).nome} (${i.gramas} g)</button>`).join("")}</td>`).join("")}</tr>`).join("");

  $("tabela").innerHTML = `<thead><tr><th>Dia</th>${REFEICOES.map(([, nome]) => `<th>${nome}</th>`).join("")}</tr></thead><tbody>${linhas}</tbody>`;

  const diasPreenchidos = new Set(itens.map((i) => i.dia)).size || 1;
  $("totais").innerHTML = somar(itens).map((total, n) => {
    const [, nome, unidade] = NUTRIENTES[n];
    const media = periodo === "diario" ? "" : `<small>média/dia: ${formatar(total / diasPreenchidos)}</small>`;
    return `<div class="resultadoCardapio"><h3>${nome}</h3><p>${formatar(total)} ${unidade}</p>${media}</div>`;
  }).join("");
}

function botoes(lista) {
  return lista.map(([valor, texto]) => `<button type="button" data-valor="${valor}">${texto}</button>`).join("");
}

function mostrarNutrientes() {
  const gramas = Number($("quantidadeAlimento").value) || 0;
  $("nutrientesAlimentoModal").innerHTML = NUTRIENTES.map(([chave, nome, unidade]) =>
    `<p>${nome}: ${formatar(escolhido[chave] * gramas / 100)} ${unidade}</p>`).join("");
}

function abrirModal() {
  escolhido = alimentos.find((a) => normalizar(a.nome) === normalizar($("campoBusca").value));
  if (!escolhido) return alert("Alimento não encontrado.");
  $("campoBusca").value = "";
  $("nomeAlimentoModal").textContent = escolhido.nome;
  $("quantidadeAlimento").value = 100;
  // Recriar os botões limpa a seleção anterior
  $("botoesDias").innerHTML = botoes(PERIODOS[periodo].dias.map((d) => [d, d]));
  $("botoesRefeicoes").innerHTML = botoes(REFEICOES);
  $("selecaoDias").style.display = periodo === "diario" ? "none" : "block";
  mostrarNutrientes();
  $("modalAlimento").style.display = "flex";
}

const fecharModal = () => { $("modalAlimento").style.display = "none"; };
const marcados = (id) => [...$(id).querySelectorAll(".selecionado")].map((b) => b.dataset.valor);

function confirmar() {
  const gramas = Number($("quantidadeAlimento").value);
  const dias = periodo === "diario" ? ["Hoje"] : marcados("botoesDias");
  const refeicoes = marcados("botoesRefeicoes");
  if (!(gramas > 0)) return alert("Digite uma quantidade válida.");
  if (!dias.length || !refeicoes.length) return alert("Escolha o dia e a refeição.");

  for (const dia of dias) {
    for (const refeicao of refeicoes) {
      cardapios[periodo].push({ uid: crypto.randomUUID(), alimentoId: escolhido.id, gramas, dia, refeicao });
    }
  }
  salvar();
  desenhar();
  fecharModal();
}

// Eventos (cada um é registrado uma única vez)
$("listaAlimentos").innerHTML = alimentos.map((a) => `<option value="${a.nome}"></option>`).join("");

document.querySelectorAll("[data-periodo]").forEach((botao) => botao.addEventListener("click", () => {
  periodo = botao.dataset.periodo;
  $("editor").hidden = false;
  desenhar();
}));

$("botaoAdicionarAlimento").addEventListener("click", abrirModal);
$("campoBusca").addEventListener("keydown", (e) => { if (e.key === "Enter") abrirModal(); });
$("quantidadeAlimento").addEventListener("input", mostrarNutrientes);
$("botaoConfirmarAlimento").addEventListener("click", confirmar);
$("fecharModalAlimento").addEventListener("click", fecharModal);
$("modalAlimento").addEventListener("click", (e) => { if (e.target.id === "modalAlimento") fecharModal(); });

["botoesDias", "botoesRefeicoes"].forEach((id) => $(id).addEventListener("click", (e) => {
  e.target.closest("button")?.classList.toggle("selecionado");
}));

$("tabela").addEventListener("click", (e) => {
  const cartao = e.target.closest("[data-uid]");
  if (!cartao) return;
  cardapios[periodo] = cardapios[periodo].filter((i) => i.uid !== cartao.dataset.uid);
  salvar();
  desenhar();
});
