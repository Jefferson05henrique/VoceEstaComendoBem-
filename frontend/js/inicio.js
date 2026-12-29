// Nomes curtos usados no código: $ = busca um elemento da página, a = alimento,
// g = gramas, i = posição na lista, e = evento (clique ou digitação).

// ===== Alimentos da busca rápida =====
const dadosAlimentos = [
    {
        id: 1,
        nome: "🍚 Arroz branco cozido",
        categoria: "Cereais e derivados",
        energia: 128,
        proteina: 2.5,
        carboidrato: 28,
        fibras: 1.6,
    },

    {
        id: 2,
        nome: "🍌 Banana prata",
        categoria: "Frutas",
        energia: 90,
        proteina: 1,
        carboidrato: 23,
        fibras: 2,
    },

    {
        id: 3,
        nome: "🥚 Ovo de galinha",
        categoria: "Carnes e ovos",
        energia: 143,
        proteina: 13,
        carboidrato: 1.1,
        fibras: 0,
    },
];

// ===== Busca rápida do topo da página =====
// Seleção dos elementos da página inicial (index.html)
const campoBusca = document.getElementById("campoBusca");
const botaoBuscar = document.getElementById("botao-detalhes");
const modalDetalhes = document.getElementById("modalDetalhes");
const btnFecharModal = document.getElementById("fecharModal");

const modalNome = document.getElementById("modalNome");
const modalCategoria = document.getElementById("modalCategoria");
const modalEnergia = document.getElementById("modalEnergia");
const modalProteina = document.getElementById("modalProteina");
const modalCarboidrato = document.getElementById("modalCarboidrato");
const modalFibras = document.getElementById("modalFibras");

// Função para buscar o alimento no array dadosAlimentos (vindo do dados.js)
function buscarEAbrirModal(termoDigitado) {
    if (!termoDigitado) return;

    const termoFormatado = termoDigitado.trim().toLowerCase();

    // Procura no array removendo emojis para comparar corretamente
    const alimentoEncontrado = dadosAlimentos.find((alimento) => {
        const nomeLimpo = alimento.nome
            .replace(
                /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F1E0}-\u{1F1FF}]/gu,
                "",
            )
            .trim()
            .toLowerCase();

        return (
            nomeLimpo === termoFormatado || alimento.nome.toLowerCase() === termoFormatado
        );
    });

    if (alimentoEncontrado) {
        exibirModal(alimentoEncontrado);
    } else {
        alert("Alimento não encontrado!");
    }
}

// Preenche as informações no HTML e mostra o modal
function exibirModal(alimento) {
    if (!alimento) return;

    modalNome.textContent = alimento.nome;
    modalCategoria.textContent = alimento.categoria;
    modalEnergia.textContent = `🔥 ${alimento.energia} kcal`;
    modalProteina.textContent = `💪 ${alimento.proteina} g proteína`;
    modalCarboidrato.textContent = `🌾 ${alimento.carboidrato} g carboidratos`;
    modalFibras.textContent = `🥬 ${alimento.fibras} g fibras`;

    modalDetalhes.style.display = "flex";
}

// Oculta o modal
function esconderModal() {
    modalDetalhes.style.display = "none";
}

// --- EVENTOS ---

// 1. Detecta quando o usuário clica/seleciona uma opção exata da lista (datalist)
campoBusca.addEventListener("input", function () {
    const valorInput = campoBusca.value.trim().toLowerCase();

    // Verifica se a opção digitada coincide perfeitamente com um item
    const opcaoExata = dadosAlimentos.find((alimento) => {
        const nomeLimpo = alimento.nome
            .replace(
                /[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F1E0}-\u{1F1FF}]/gu,
                "",
            )
            .trim()
            .toLowerCase();
        return nomeLimpo === valorInput || alimento.nome.toLowerCase() === valorInput;
    });

    if (opcaoExata) {
        exibirModal(opcaoExata);
    }
});

// 2. Dispara a busca ao clicar no botão 'Pesquisar'
if (botaoBuscar) {
    botaoBuscar.addEventListener("click", function () {
        buscarEAbrirModal(campoBusca.value);
    });
}

// 3. Permite buscar apertando 'Enter' no teclado
campoBusca.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        buscarEAbrirModal(campoBusca.value);
    }
});

// 4. Fechar modal no botão 'X'
if (btnFecharModal) {
    btnFecharModal.addEventListener("click", esconderModal);
}

// 5. Fechar modal ao clicar fora da janela
window.addEventListener("click", function (event) {
    if (event.target === modalDetalhes) {
        esconderModal();
    }
});

// ===== Alimentos por categoria =====
// Valores aproximados por 100 g: [kcal, proteína, carboidrato, gordura, fibra]. Conferir na TACO.
const BASE = {
    Frutas: {
        "Banana prata": [98, 1.3, 26, 0.1, 2],
        Maçã: [56, 0.3, 15, 0, 1.3],
        Laranja: [37, 1, 9, 0.1, 0.8],
        Mamão: [40, 0.5, 10, 0.1, 1],
        Morango: [30, 0.9, 7, 0.3, 1.7],
    },
    Cereais: {
        "Arroz integral cozido": [124, 2.6, 26, 1, 2.7],
        "Aveia em flocos": [394, 14, 67, 8.5, 9],
        "Pão integral": [253, 9.4, 50, 3.7, 6.9],
        "Milho verde": [98, 3.2, 17, 2.4, 4],
    },
    "Verduras e legumes": {
        Alface: [11, 1.3, 1.7, 0.2, 1.8],
        Tomate: [15, 1.1, 3, 0.2, 1.2],
        Cenoura: [34, 1.3, 8, 0.2, 3.2],
        "Brócolis cozido": [25, 2.1, 4, 0.5, 3.4],
        "Batata-doce cozida": [77, 0.6, 18, 0.1, 2.2],
    },
    Leguminosas: {
        "Feijão preto cozido": [77, 4.5, 14, 0.5, 8.4],
        "Feijão carioca cozido": [76, 4.8, 14, 0.5, 8.5],
        "Lentilha cozida": [93, 6.3, 16, 0.5, 7.9],
    },
    "Carnes e ovos": {
        "Peito de frango grelhado": [159, 32, 0, 2.5, 0],
        "Patinho grelhado": [219, 36, 0, 7.3, 0],
        "Tilápia grelhada": [128, 26, 0, 2.7, 0],
        "Ovo cozido": [146, 13, 0.6, 9.5, 0],
    },
    "Leite e derivados": {
        "Leite integral": [61, 3.2, 4.7, 3.3, 0],
        "Iogurte natural": [51, 4.1, 1.9, 3, 0],
        "Queijo minas": [264, 17, 3.2, 20, 0],
    },
    Oleaginosas: {
        "Castanha-do-pará": [643, 15, 15, 63, 8],
        Amendoim: [544, 27, 20, 44, 8],
        "Castanha de caju": [570, 18.5, 29, 46, 3.7],
    },
    "Óleos e gorduras": {
        "Azeite de oliva": [884, 0, 0, 100, 0],
        Manteiga: [726, 0.4, 0.1, 82, 0],
    },
    "Açúcares e doces": {
        Mel: [309, 0, 84, 0, 0],
        "Açúcar refinado": [387, 0.3, 99.5, 0, 0],
    },
    Bebidas: {
        "Café sem açúcar": [9, 0.7, 1.5, 0.1, 0],
        "Suco de laranja": [33, 0.7, 7.6, 0.1, 0],
    },
};

// ===== Categorias e cardápios padrão =====
const $ = (s) => document.querySelector(s);
const TODOS = Object.assign({}, ...Object.values(BASE));
const REFEICOES = ["Café da manhã", "Almoço", "Lanche", "Jantar", "Ceia"];
const NOMES = ["kcal", "Proteína (g)", "Carboidrato (g)", "Gordura (g)", "Fibra (g)"];

// Cada refeição é uma lista de [alimento, gramas], na ordem de REFEICOES
const CARDAPIOS = [
    {
        id: "equilibrio",
        nome: "Equilíbrio",
        refeicoes: [
            [
                ["Pão integral", 50],
                ["Ovo cozido", 50],
                ["Mamão", 150],
            ],
            [
                ["Arroz integral cozido", 150],
                ["Feijão carioca cozido", 120],
                ["Peito de frango grelhado", 120],
                ["Alface", 50],
                ["Tomate", 80],
            ],
            [
                ["Iogurte natural", 170],
                ["Banana prata", 80],
                ["Aveia em flocos", 20],
            ],
            [
                ["Batata-doce cozida", 150],
                ["Tilápia grelhada", 120],
                ["Brócolis cozido", 100],
                ["Azeite de oliva", 8],
            ],
            [["Maçã", 130]],
        ],
    },
    {
        id: "leve",
        nome: "Mais leve",
        refeicoes: [
            [
                ["Iogurte natural", 170],
                ["Morango", 100],
                ["Aveia em flocos", 25],
            ],
            [
                ["Arroz integral cozido", 100],
                ["Feijão preto cozido", 100],
                ["Peito de frango grelhado", 130],
                ["Brócolis cozido", 100],
                ["Azeite de oliva", 8],
            ],
            [
                ["Maçã", 130],
                ["Castanha de caju", 20],
            ],
            [
                ["Tilápia grelhada", 130],
                ["Cenoura", 100],
                ["Alface", 60],
                ["Batata-doce cozida", 100],
            ],
            [["Leite integral", 200]],
        ],
    },
    {
        id: "massa",
        nome: "Ganho de massa",
        refeicoes: [
            [
                ["Pão integral", 100],
                ["Ovo cozido", 150],
                ["Banana prata", 120],
                ["Leite integral", 250],
            ],
            [
                ["Arroz integral cozido", 250],
                ["Feijão carioca cozido", 150],
                ["Patinho grelhado", 150],
                ["Cenoura", 80],
                ["Azeite de oliva", 10],
            ],
            [
                ["Aveia em flocos", 60],
                ["Iogurte natural", 200],
                ["Amendoim", 30],
                ["Mel", 20],
            ],
            [
                ["Batata-doce cozida", 250],
                ["Peito de frango grelhado", 150],
                ["Brócolis cozido", 100],
            ],
            [["Queijo minas", 60]],
        ],
    },
    {
        id: "vegetariano",
        nome: "Vegetariano",
        refeicoes: [
            [
                ["Pão integral", 50],
                ["Queijo minas", 40],
                ["Mamão", 150],
            ],
            [
                ["Arroz integral cozido", 150],
                ["Lentilha cozida", 180],
                ["Brócolis cozido", 100],
                ["Azeite de oliva", 10],
            ],
            [
                ["Iogurte natural", 170],
                ["Banana prata", 100],
                ["Castanha-do-pará", 10],
            ],
            [
                ["Batata-doce cozida", 150],
                ["Ovo cozido", 100],
                ["Feijão preto cozido", 100],
                ["Tomate", 80],
            ],
            [["Leite integral", 200]],
        ],
    },
];
const AVISO =
    "Cardápio padrão, apenas um exemplo. Não foi feito para você: consulte um nutricionista.";

// Soma os nutrientes do dia, proporcionalmente aos gramas
function totais(c) {
    return c.refeicoes
        .flat()
        .reduce(
            (soma, [nome, g]) => soma.map((v, i) => v + (TODOS[nome][i] * g) / 100),
            [0, 0, 0, 0, 0],
        );
}

// Monta o resumo com os n primeiros nutrientes
const resumo = (c, n) =>
    `<div class="resumo">${totais(c)
        .slice(0, n)
        .map((v, i) => `<span>
            <b>${Math.round(v)}</b>${NOMES[i]}</span>`)
        .join("")}</div>`;

// Monta o cardápio completo (usado na janela e no PDF)
function completo(c) {
    return (
        `<h2>${c.nome}</h2>
            <p class="aviso">${AVISO}</p>` +
        c.refeicoes
            .map(
                (itens, i) =>
                    `<h3>${REFEICOES[i]}</h3>
                        <ul>${itens.map(([nome, g]) => `<li>${nome}: ${g} g</li>`).join("")}</ul>`,
            )
            .join("") +
        `<h3>Total do dia</h3>${resumo(c, 5)}`
    );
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
    const texto =
        `${c.nome}\n` +
        c.refeicoes
            .map(
                (r, i) =>
                    `${REFEICOES[i]}: ${r.map(([n, g]) => `${n} ${g} g`).join(", ")}`,
            )
            .join("\n") +
        `\n${AVISO}`;
    try {
        if (navigator.share) await navigator.share({ title: c.nome, text: texto });
        else {
            await navigator.clipboard.writeText(texto);
            alert("Cardápio copiado!");
        }
    } catch {
        /* a pessoa cancelou */
    }
}

// Mostra os alimentos principais da categoria
function abrirCategoria(nome) {
    abrir(
        `<h2>${nome}</h2>
            <p>Valores aproximados por 100 g</p>
            <table>
            <tr>
            <th>Alimento</th>${NOMES.map((n) => `<th>${n}</th>`).join("")}</tr>${Object.entries(
            BASE[nome],
        )
            .map(
                ([a, v]) =>
                    `<tr>
                        <td>${a}</td>${v.map((x) => `<td>${x}</td>`).join("")}</tr>`,
            )
            .join("")}</table>`,
    );
}

// Abre o cardápio e liga os dois botões
function abrirCardapio(c) {
    abrir(
        completo(c) +
            `<p>
                <button id="pdf" class="botao">Baixar PDF</button> <button id="enviar" class="botao">Compartilhar</button>
                </p>`,
    );
    $("#pdf").onclick = () => baixarPdf(c);
    $("#enviar").onclick = () => compartilhar(c);
}

// Desenha os cartões de categorias e cardápios
$("#categorias").innerHTML = Object.keys(BASE)
    .map(
        (n) =>
            `<button class="categoria" data-nome="${n}">${n}<small>Ver alimentos →</small>
                </button>`,
    )
    .join("");
$("#cardapios").innerHTML = CARDAPIOS.map(
    (c) =>
        `<button class="cartao" data-id="${c.id}">
            <div class="foto" style="background-image:url('assets/images/cardapio-${c.id}.jpg'),linear-gradient(135deg,var(--roxo),var(--azul))">
            </div>
            <h3>${c.nome}</h3>${resumo(c, 4)}</button>`,
).join("");
document
    .querySelectorAll(".categoria")
    .forEach((b) => (b.onclick = () => abrirCategoria(b.dataset.nome)));
document
    .querySelectorAll(".cartao")
    .forEach(
        (b) =>
            (b.onclick = () =>
                abrirCardapio(CARDAPIOS.find((c) => c.id === b.dataset.id))),
    );
$("#janela .fechar").onclick = () => $("#janela").close();
