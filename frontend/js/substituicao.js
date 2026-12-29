// Nomes curtos usados no código: $ = busca um elemento da página, a = alimento,
// g = gramas, i = posição na lista, e = evento (clique ou digitação).

// Trocas padrão: [de, gramas, para, gramas, motivo]. Máximo de 50.
const PADROES = [
    [
        "Arroz, tipo 1, cozido",
        150,
        "Arroz, integral, cozido",
        150,
        "Versão integral ou com mais grão no prato.",
    ],
    [
        "Arroz, tipo 1, cozido",
        150,
        "Batata, doce, cozida",
        180,
        "Varia o cardápio sem complicar.",
    ],
    [
        "Pão, trigo, francês",
        50,
        "Pão, trigo, forma, integral",
        50,
        "Versão integral ou com mais grão no prato.",
    ],
    [
        "Lingüiça, porco, grelhada",
        100,
        "Frango, peito, sem pele, grelhado",
        100,
        "Alimento fresco no lugar do embutido ou ultraprocessado.",
    ],
    [
        "Manteiga, com sal",
        10,
        "Azeite, de oliva, extra virgem",
        8,
        "Muda o tipo de gordura usada.",
    ],
    [
        "Iogurte, sabor morango",
        170,
        "Iogurte, natural, desnatado",
        170,
        "Versão mais simples, sem calda ou sabor adicionado.",
    ],
    ["Refrigerante, tipo cola", 250, "Coco, água de", 250, "Bebida menos processada."],
    [
        "Refrigerante, tipo guaraná",
        250,
        "Laranja, pêra, suco",
        250,
        "Bebida menos processada.",
    ],
    [
        "Refrigerante, tipo laranja",
        250,
        "Laranja, pêra, crua",
        180,
        "Bebida menos processada.",
    ],
    [
        "Biscoito, doce, recheado com chocolate",
        30,
        "Banana, prata, crua",
        80,
        "Fruta no lugar do doce industrializado.",
    ],
    [
        "Biscoito, doce, wafer, recheado de morango",
        30,
        "Morango, cru",
        150,
        "Fruta no lugar do doce industrializado.",
    ],
    [
        "Biscoito, doce, maisena",
        30,
        "Aveia, flocos, crua",
        30,
        "Versão integral ou com mais grão no prato.",
    ],
    [
        "Biscoito, salgado, cream cracker",
        30,
        "Torrada, pão francês",
        30,
        "Varia o cardápio sem complicar.",
    ],
    [
        "Chocolate, ao leite",
        30,
        "Chocolate, meio amargo",
        30,
        "Varia o cardápio sem complicar.",
    ],
    [
        "Doce, de leite, cremoso",
        30,
        "Banana, nanica, crua",
        100,
        "Fruta no lugar do doce industrializado.",
    ],
    [
        "Goiaba, doce em pasta",
        40,
        "Goiaba, vermelha, com casca, crua",
        150,
        "Fruta no lugar do doce industrializado.",
    ],
    [
        "Pêssego, enlatado, em calda",
        120,
        "Pêssego, Aurora, cru",
        150,
        "Versão mais simples, sem calda ou sabor adicionado.",
    ],
    [
        "Figo, enlatado, em calda",
        80,
        "Figo, cru",
        120,
        "Versão mais simples, sem calda ou sabor adicionado.",
    ],
    [
        "Ameixa, calda, enlatada",
        80,
        "Ameixa, crua",
        120,
        "Versão mais simples, sem calda ou sabor adicionado.",
    ],
    [
        "Banana, doce em barra",
        30,
        "Banana, prata, crua",
        80,
        "Fruta no lugar do doce industrializado.",
    ],
    ["Açúcar, refinado", 10, "Mel, de abelha", 10, "Varia o cardápio sem complicar."],
    ["Açúcar, cristal", 10, "Açúcar, mascavo", 10, "Varia o cardápio sem complicar."],
    [
        "Açaí, polpa, com xarope de guaraná e glucose",
        150,
        "Açaí, polpa, congelada",
        150,
        "Versão mais simples, sem calda ou sabor adicionado.",
    ],
    [
        "Cereal matinal, milho, açúcar",
        40,
        "Aveia, flocos, crua",
        40,
        "Versão integral ou com mais grão no prato.",
    ],
    [
        "Macarrão, instantâneo",
        80,
        "Macarrão, trigo, cru",
        80,
        "Alimento fresco no lugar do embutido ou ultraprocessado.",
    ],
    [
        "Farinha, de trigo",
        50,
        "Farinha, de centeio, integral",
        50,
        "Versão integral ou com mais grão no prato.",
    ],
    [
        "Mortadela",
        40,
        "Ovo, de galinha, inteiro, cozido/10minutos",
        50,
        "Alimento fresco no lugar do embutido ou ultraprocessado.",
    ],
    [
        "Salame",
        40,
        "Queijo, minas, frescal",
        40,
        "Alimento fresco no lugar do embutido ou ultraprocessado.",
    ],
    [
        "Presunto, com capa de gordura",
        40,
        "Queijo, ricota",
        40,
        "Varia o cardápio sem complicar.",
    ],
    [
        "Hambúrguer, bovino, frito",
        100,
        "Carne, bovina, patinho, sem gordura, grelhado",
        100,
        "Muda o preparo ou o corte.",
    ],
    [
        "Frango, peito, com pele, assado",
        120,
        "Frango, peito, sem pele, grelhado",
        120,
        "Muda o preparo ou o corte.",
    ],
    [
        "Ovo, de galinha, inteiro, frito",
        50,
        "Ovo, de galinha, inteiro, cozido/10minutos",
        50,
        "Muda o preparo ou o corte.",
    ],
    [
        "Lingüiça, frango, frita",
        100,
        "Salmão, sem pele, fresco, grelhado",
        100,
        "Alimento fresco no lugar do embutido ou ultraprocessado.",
    ],
    [
        "Atum, conserva em óleo",
        80,
        "Sardinha, assada",
        80,
        "Varia o cardápio sem complicar.",
    ],
    [
        "Queijo, prato",
        30,
        "Queijo, minas, frescal",
        40,
        "Varia o cardápio sem complicar.",
    ],
    ["Creme de Leite", 30, "Iogurte, natural", 40, "Muda o tipo de gordura usada."],
    [
        "Leite, condensado",
        30,
        "Leite, de vaca, desnatado, UHT",
        100,
        "Versão mais simples, sem calda ou sabor adicionado.",
    ],
    [
        "Amendoim, torrado, salgado",
        30,
        "Castanha-do-Brasil, crua",
        15,
        "Varia o cardápio sem complicar.",
    ],
    [
        "Feijão, carioca, cozido",
        100,
        "Lentilha, cozida",
        100,
        "Varia o cardápio sem complicar.",
    ],
    [
        "Margarina, com óleo interesterificado, com sal (65%de lipídeos)",
        10,
        "Abacate, cru",
        40,
        "Muda o tipo de gordura usada.",
    ],
];

// Frutas da safra por mês, de janeiro a dezembro (referência geral; varia por região)
const SAFRA = [
    ["Abacaxi, cru", "Melancia, crua", "Uva, Rubi, crua"],
    [
        "Goiaba, vermelha, com casca, crua",
        "Uva, Itália, crua",
        "Maçã, Fuji, com casca, crua",
    ],
    ["Caqui, chocolate, cru", "Goiaba, vermelha, com casca, crua", "Abacate, cru"],
    ["Caqui, chocolate, cru", "Banana, prata, crua", "Abacate, cru"],
    ["Tangerina, Poncã, crua", "Kiwi, cru", "Caqui, chocolate, cru"],
    ["Tangerina, Poncã, crua", "Kiwi, cru", "Laranja, lima, crua"],
    ["Morango, cru", "Tangerina, Poncã, crua", "Laranja, pêra, crua"],
    ["Morango, cru", "Mamão, Papaia, cru", "Laranja, pêra, crua"],
    ["Morango, cru", "Banana, nanica, crua", "Mamão, Formosa, cru"],
    ["Manga, Palmer, crua", "Mamão, Formosa, cru", "Acerola, crua"],
    ["Manga, Tommy Atkins, crua", "Pêssego, Aurora, cru", "Melancia, crua"],
    ["Pêssego, Aurora, cru", "Manga, Tommy Atkins, crua", "Ameixa, crua"],
];

// Opções que as frutas substituem, na mesma ordem
const TROCAR = [
    ["Biscoito, doce, recheado com chocolate", 30],
    ["Refrigerante, tipo cola", 250],
    ["Chocolate, ao leite", 30],
];

// DEV: null = muda sozinho. Para fixar um mês, use 0 (janeiro) a 11 (dezembro).
const MES_FIXO = null;

// [coluna em taco.js, nome, unidade, tipo]: 1 = mais é bom, -1 = menos é bom, 0 = depende
const NUT = [
    [0, "Energia", "kcal", 0],
    [1, "Proteína", "g", 1],
    [2, "Carboidratos", "g", 0],
    [3, "Gorduras", "g", 0],
    [7, "Gordura saturada", "g", -1],
    [4, "Fibra", "g", 1],
    [5, "Sódio", "mg", -1],
    [6, "Colesterol", "mg", -1],
    [13, "Cálcio", "mg", 1],
    [14, "Ferro", "mg", 1],
    [17, "Potássio", "mg", 1],
    [26, "Vitamina C", "mg", 1],
];
const $ = (id) => document.getElementById(id);

// Encontra o alimento na TACO pelo nome
const buscar = (nome) => TACO.find((a) => a[0] === nome);

// Formata o número no padrão brasileiro
const num = (v) => v.toLocaleString("pt-BR", { maximumFractionDigits: 1 });

// Valor do nutriente para os gramas informados (null = sem dado)
const valor = (a, i, g) =>
    a[i + 2] === null ? null : ((a[i + 2] === "Tr" ? 0 : a[i + 2]) * g) / 100;
let visiveis = 10;

// Compara B com A: "classe" define a cor (sobe, desce, igual) e "bom" diz se é a favor
function comparar(a, ga, b, gb) {
    return NUT.map(([col, nome, un, tipo]) => {
        const va = valor(a, col, ga),
            vb = valor(b, col, gb),
            semDado = va === null || vb === null;
        const dif = semDado ? 0 : vb - va,
            classe = Math.abs(dif) < 0.05 ? "igual" : dif > 0 ? "sobe" : "desce";
        const seta = semDado ? "?" : classe === "igual" ? "=" : dif > 0 ? "▲" : "▼";
        return {
            nome,
            un,
            va,
            vb,
            classe,
            seta,
            bom: classe === "igual" ? 0 : Math.sign(dif) * tipo,
        };
    });
}

// Cartão resumido de uma troca
function cartao([de, ga, para, gb, motivo], i, lista) {
    const marcas = comparar(buscar(de), ga, buscar(para), gb)
        .filter((c) => c.classe !== "igual")
        .slice(0, 4)
        .map((c) => `<span class="${c.classe}">${c.seta} ${c.nome}</span>`)
        .join("");
    return `<button class="cartao" data-lista="${lista}" data-i="${i}">
        <small>Em vez de ${de} (${ga} g)</small>
        <h3>${para} (${gb} g)</h3>
        <p>${motivo}</p>
        <div class="marcas">${marcas}</div>
        </button>`;
}

// Resultado: os dois alimentos, resumo e três blocos coloridos (sobe, desce, igual ou sem dado)
function mostrar() {
    const a = buscar($("nomeA").value),
        b = buscar($("nomeB").value),
        ga = +$("gA").value,
        gb = +$("gB").value;
    if (!a || !b || !(ga > 0) || !(gb > 0)) {
        $("resultado").innerHTML = "";
        return;
    }
    const c = comparar(a, ga, b, gb),
        texto = (v, un) => (v === null ? "sem dado" : `${num(v)} ${un}`);
    // Prós e contras do alimento novo: diz se ele tem mais ou menos de cada nutriente
    const cartaoLado = (sinal, classe, titulo, icone) =>
        `<div class="lado ${classe}">
            <h4>${titulo}</h4>
            <ul>${
            c
                .filter((x) => x.bom === sinal)
                .map(
                    (x) =>
                        `<li>
                            <i>${icone}</i>
                            <span>${x.classe === "sobe" ? "Mais" : "Menos"} ${x.nome.toLowerCase()}</span>
                            </li>`,
                )
                .join("") || "<li>Nenhum destaque</li>"
        }</ul>
            </div>`;
    const bloco = (classe, titulo) =>
        `<div class="bloco ${classe}">
            <h4>${titulo}</h4>${
            c
                .filter((x) => x.classe === classe)
                .map(
                    (x) =>
                        `<div class="item">
                            <span>${x.seta} ${x.nome}</span>
                            <b>${texto(x.va, x.un)} → ${texto(x.vb, x.un)}</b>
                            </div>`,
                )
                .join("") || "<p>Nada aqui.</p>"
        }</div>`;
    const topo = (al, g, rotulo) =>
        `<div class="alimento">
            <small>${rotulo} · ${g} g</small>
            <h4>${al[0]}</h4>
            <b>${texto(valor(al, 0, g), "kcal")}</b>
            </div>`;
    $("resultado").innerHTML =
        `<div class="dupla-sub">${topo(a, ga, "Em vez de")}${topo(b, gb, "Comer")}</div>
  <div class="lados">${cartaoLado(1, "sobe", "Prós", "✓")}${cartaoLado(-1, "desce", "Contras", "!")}</div>
  <div class="blocos">${bloco("sobe", "▲ Aumenta")}${bloco("desce", "▼ Diminui")}${bloco("igual", "= Igual ou sem dado")}</div>`;
}

// Escolhe o mês (automático, pela data do aparelho) e monta as três trocas da safra
const mes = MES_FIXO ?? new Date().getMonth();
const DO_MES = SAFRA[mes].map((fruta, i) => [
    TROCAR[i][0],
    TROCAR[i][1],
    fruta,
    150,
    `${fruta.split(",")[0]} costuma estar na safra nesta época.`,
]);

// Desenha só as trocas visíveis; o botão some quando acabam
function listar() {
    $("padroes").innerHTML = PADROES.slice(0, visiveis)
        .map((t, i) => cartao(t, i, "padrao"))
        .join("");
    $("mais").hidden = visiveis >= PADROES.length;
}

$("tituloMes").textContent =
    "Substituições de " +
    new Date(2027, mes).toLocaleDateString("pt-BR", { month: "long" });
$("mes").innerHTML = DO_MES.map((t, i) => cartao(t, i, "mes")).join("");
listar();
$("mais").onclick = () => {
    visiveis += 10;
    listar();
};

// Clicar em um cartão preenche o comparador e rola até ele
document.querySelector("main").addEventListener("click", (e) => {
    const el = e.target.closest("[data-lista]");
    if (!el) return;
    [$("nomeA").value, $("gA").value, $("nomeB").value, $("gB").value] = (
        el.dataset.lista === "mes" ? DO_MES : PADROES
    )[el.dataset.i];
    mostrar();
    $("comparador").scrollIntoView({ behavior: "smooth" });
});

// Sugestões do navegador e atualização ao digitar
$("nomes").innerHTML = TACO.map((a) => `<option value="${a[0]}">
    </option>`).join("");
["nomeA", "nomeB"].forEach((id) => $(id).setAttribute("list", "nomes"));
["nomeA", "nomeB", "gA", "gB"].forEach((id) => ($(id).oninput = mostrar));

// Limpa os campos e o resultado
$("limpar").onclick = () => {
    $("nomeA").value = $("nomeB").value = "";
    $("gA").value = $("gB").value = 100;
    mostrar();
};

// Mesmas calorias nos dois lados
$("igualar").onclick = () => {
    const a = buscar($("nomeA").value),
        b = buscar($("nomeB").value);
    if (!a || !b || !(valor(b, 0, 100) > 0)) return;
    $("gB").value = Math.round((valor(a, 0, +$("gA").value) / valor(b, 0, 100)) * 100);
    mostrar();
};
