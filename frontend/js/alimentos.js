// Nomes curtos usados no código: $ = busca um elemento da página, a = alimento,
// g = gramas, i = posição na lista, e = evento (clique ou digitação).

// [rótulo, unidade, VD diário (ANVISA IN 75/2020), grupo]; mesma ordem das colunas em taco.js
const G = "Principais",
    L = "Gorduras e colesterol",
    M = "Minerais",
    V = "Vitaminas";
const N = [
    ["Energia", "kcal", 2000, G],
    ["Proteínas", "g", 50, G],
    ["Carboidratos", "g", 300, G],
    ["Gorduras totais", "g", 65, G],
    ["Fibra alimentar", "g", 25, G],
    ["Sódio", "mg", 2000, G],
    ["Colesterol", "mg", 300, L],
    ["Saturadas", "g", 20, L],
    ["Monoinsaturadas", "g", 20, L],
    ["Poli-insaturadas", "g", 20, L],
    ["Trans", "g", 2, L],
    ["Ômega 6", "g", 18, L],
    ["Ômega 3", "g", 4, L],
    ["Cálcio", "mg", 1000, M],
    ["Ferro", "mg", 14, M],
    ["Magnésio", "mg", 420, M],
    ["Fósforo", "mg", 700, M],
    ["Potássio", "mg", 3500, M],
    ["Zinco", "mg", 11, M],
    ["Cobre", "mg", 0.9, M],
    ["Manganês", "mg", 3, M],
    ["Retinol (vit. A)", "µg", 800, V],
    ["Tiamina (B1)", "mg", 1.2, V],
    ["Riboflavina (B2)", "mg", 1.2, V],
    ["Vitamina B6", "mg", 1.3, V],
    ["Niacina (B3)", "mg", 15, V],
    ["Vitamina C", "mg", 100, V],
];

// Porção sugerida em gramas por categoria (a pessoa pode mudar na janela)
const PORCOES = {
    "Cereais e derivados": 100,
    "Verduras, hortaliças e derivados": 80,
    "Frutas e derivados": 130,
    "Gorduras e óleos": 10,
    "Leite e derivados": 200,
    "Bebidas (alcoólicas e não alcoólicas)": 200,
    "Ovos e derivados": 50,
    "Produtos açucarados": 20,
    "Nozes e sementes": 20,
    "Alimentos preparados": 150,
};

// Presença conhecida (a TACO não mede quantidades de bioativos nem de enzimas)
const BIO = {
    abacaxi: "Bromelina (enzima)",
    mamao: "Papaína (enzima)",
    kiwi: "Actinidina (enzima)",
    figo: "Ficina (enzima)",
    tomate: "Licopeno",
    melancia: "Licopeno",
    cenoura: "Betacaroteno",
    brocolis: "Glicosinolatos",
    couve: "Glicosinolatos e luteína",
    alho: "Alicina",
    uva: "Polifenóis",
    acai: "Antocianinas",
    morango: "Antocianinas",
    soja: "Isoflavonas",
    aveia: "Beta-glucana",
    linhaca: "Lignanas",
    cafe: "Cafeína e ácidos clorogênicos",
    laranja: "Flavonoides",
};

const $ = (s) => document.querySelector(s);

// Tira acentos e maiúsculas para a busca
const normal = (t) =>
    t
        .normalize("NFD")
        .replace(/\p{Diacritic}/gu, "")
        .toLowerCase();

// Porção do alimento e substância bioativa (enzimas só nos alimentos crus)
const porcao = (a) => PORCOES[a[1]] || 100;

// Substância bioativa conhecida do alimento (enzima só vale se estiver cru)
function bio(a) {
    const n = normal(a[0]),
        b = BIO[n.split(",")[0]] || "";
    return b.includes("enzima") && !n.includes(", cru") ? "" : b;
}

// Valor do nutriente para certa quantidade; null = sem dado, "Tr" (traço) conta como zero
const valor = (a, i, g) =>
    a[i + 2] === null ? null : ((a[i + 2] === "Tr" ? 0 : a[i + 2]) * g) / 100;

// Formata o número no padrão brasileiro
const num = (v) => v.toLocaleString("pt-BR", { maximumFractionDigits: 2 });
let filtros = [],
    limite = 24;

// Verdadeiro se o nome tem todas as palavras digitadas ("feijao preto" acha "Feijão, preto")
const combina = (nome, texto) =>
    normal(texto)
        .split(/\s+/)
        .every((p) => normal(nome).includes(p));

// Verdadeiro se o alimento passa pela busca, categoria, bioativo e todos os filtros
function passa(a) {
    const porPorcao = $("#base").value === "porcao";
    return (
        combina(a[0], $("#busca").value) &&
        (!$("#cat").value || a[1] === $("#cat").value) &&
        (!$("#bio").value || bio(a) === $("#bio").value) &&
        filtros.every((f) => {
            let v = valor(a, f.i, porPorcao ? porcao(a) : 100);
            if (v === null) return false;
            if (f.vd) v = (v / N[f.i][2]) * 100;
            return f.op === "min" ? v >= f.v : v <= f.v;
        })
    );
}

// Filtra, ordena e desenha os cartões
function desenhar() {
    const ord = $("#ordem").value,
        sentido = $("#sentido").value === "maior" ? -1 : 1;
    const g = (a) => ($("#base").value === "porcao" ? porcao(a) : 100);
    // Alimentos sem o dado ficam sempre no fim da ordenação
    const chave = (a) => {
        const v = valor(a, +ord, g(a));
        return v === null ? sentido * Infinity : v;
    };
    const lista = TACO.filter(passa).sort((a, b) =>
        ord === "" ? a[0].localeCompare(b[0]) : (chave(a) - chave(b)) * sentido || 0,
    );
    $("#total").textContent = `${lista.length} alimentos encontrados`;
    $("#lista").innerHTML = lista
        .slice(0, limite)
        .map(
            (a) =>
                `<button class="cartao" data-id="${TACO.indexOf(a)}">
                    <h3>${a[0]}</h3>
                    <small>${a[1]} · ${g(a)} g</small>
                    <div class="resumo">${[
                    3,
                ]
                    .map((i) => {
                        const v = valor(a, i, g(a));
                        return `<span>
                            <b>${v === null ? "–" : num(v)}</b>${N[i][0]} (${N[i][1]})</span>`;
                    })
                    .join("")}</div>
                        </button>`,
        )
        .join("");
    $("#mais").hidden = lista.length <= limite;
    $("#chips").innerHTML = filtros
        .map(
            (f, k) =>
                `<button class="botao" data-k="${k}">${N[f.i][0]} ${f.op === "min" ? "≥" : "≤"} ${f.v} ${f.vd ? "%VD" : N[f.i][1]} ✕</button>`,
        )
        .join("");
}

// Uma linha de nutriente, com barra mostrando o %VD
function linha(a, i, g) {
    const [nome, un, vd] = N[i],
        v = valor(a, i, g),
        pct = v === null ? 0 : Math.round((v / vd) * 100);
    const texto =
        v === null ? "sem dado" : a[i + 2] === "Tr" ? "traço" : `${num(v)} ${un}`;
    return `<div class="linha">
        <span>${nome}</span>
        <b>${texto}</b>
        <div class="trilho">
        <div style="width:${Math.min(pct, 100)}%">
        </div>
        </div>
        <small>${v === null ? "–" : pct + "% VD"}</small>
        </div>`;
}

// Monta o conteúdo da janela: destaques, grupos que abrem e fecham, bioativos e rendimento
function detalhes(a, g) {
    const destaques = [0, 1, 2, 3]
        .map((i) => {
            const v = valor(a, i, g);
            return `<div>
                <b>${v === null ? "–" : num(v)}</b>
                <span>${N[i][0]} (${N[i][1]})</span>
                </div>`;
        })
        .join("");
    const grupos = [...new Set(N.map((n) => n[3]))]
        .map(
            (grupo, k) =>
                `<details ${k === 0 ? "open" : ""}>
                    <summary>${grupo}</summary>${N.map((n, i) => (n[3] === grupo ? linha(a, i, g) : "")).join("")}</details>`,
        )
        .join("");
    return `<div class="destaques">${destaques}</div>${grupos}
  <div class="bio">
      <h3>Substâncias bioativas e enzimas</h3>
      <p>${bio(a) || "Sem informação na fonte"}</p>
      </div>
  <p>1 kg rende cerca de <b>${Math.floor(1000 / g) || 0}</b> porções de ${g} g.</p>
  <p class="aviso">Fonte: TACO (NEPA/Unicamp). %VD com base em 2.000 kcal. Bioativos: apenas presença.</p>`;
}

// Favoritos e histórico (mostrados na página Minha conta)
const lerLista = (c) => {
    try {
        return JSON.parse(localStorage.getItem(c)) || [];
    } catch {
        return [];
    }
};

// Grava uma lista no navegador
const salvarLista = (c, l) => {
    try {
        localStorage.setItem(c, JSON.stringify(l));
    } catch {
        /* sem armazenamento */
    }
};

// Põe ou tira o alimento dos favoritos
function favoritar(nome, botao) {
    const l = lerLista("favoritos"),
        tem = l.includes(nome);
    salvarLista("favoritos", tem ? l.filter((n) => n !== nome) : [...l, nome]);
    botao.textContent = tem ? "♡ Favoritar" : "♥ Favorito";
}

// Abre a janela do alimento; ao mudar a porção, recalcula sem fechar os grupos abertos
function abrir(a) {
    $("#janela .corpo").innerHTML =
        `<div class="topo">
            <small>${a[1]}</small>
            <h2>${a[0]}</h2>
            <label>Porção <input type="number" id="qtd" min="1" value="${porcao(a)}"> g</label> <button class="botao" id="fav">♡ Favoritar</button>
            </div>
            <div id="dados">${detalhes(a, porcao(a))}</div>`;
    $("#qtd").oninput = (e) => {
        if (!(+e.target.value > 0)) return;
        const abertos = [...document.querySelectorAll("#dados details")].map(
            (d) => d.open,
        );
        $("#dados").innerHTML = detalhes(a, +e.target.value);
        document
            .querySelectorAll("#dados details")
            .forEach((d, k) => (d.open = abertos[k]));
    };
    if (lerLista("favoritos").includes(a[0])) $("#fav").textContent = "♥ Favorito";
    $("#fav").onclick = (e) => favoritar(a[0], e.target);
    salvarLista(
        "historico",
        [a[0], ...lerLista("historico").filter((n) => n !== a[0])].slice(0, 8),
    );
    $("#janela").showModal();
}

// Mostra até 8 sugestões abaixo do campo; nomes que começam com o texto vêm primeiro
function sugerir() {
    const t = normal($("#busca").value.trim());
    const achados = t
        ? TACO.filter((a) => normal(a[0]).includes(t))
              .sort((a, b) => normal(b[0]).startsWith(t) - normal(a[0]).startsWith(t))
              .slice(0, 8)
        : [];
    $("#sug").innerHTML = achados
        .map((a) => `<li>
            <button data-id="${TACO.indexOf(a)}">${a[0]}</button>
            </li>`)
        .join("");
    $("#sug").hidden = !achados.length;
}

// Acrescenta um filtro de nutriente
function adicionar(i, op, v, vd) {
    filtros.push({ i, op, v, vd });
    limite = 24;
    desenhar();
}

// Preenche as listas e liga os eventos
const opcoes = (l) => l.map((x) => `<option>${x}</option>`).join("");
const nutrientes = [...new Set(N.map((n) => n[3]))]
    .map(
        (g) =>
            `<optgroup label="${g}">${N.map((n, i) => (n[3] === g ? `<option value="${i}">${n[0]}</option>` : "")).join("")}</optgroup>`,
    )
    .join("");
$("#cat").innerHTML += opcoes([...new Set(TACO.map((a) => a[1]))]);
$("#bio").innerHTML += opcoes([...new Set(Object.values(BIO))]);
$("#nut").innerHTML = nutrientes;
$("#ordem").innerHTML += nutrientes;
["#busca", "#cat", "#bio", "#base", "#ordem", "#sentido"].forEach(
    (s) =>
        ($(s).oninput = () => {
            limite = 24;
            desenhar();
        }),
);
$("#add").onclick = () => {
    if ($("#val").value !== "")
        adicionar(
            +$("#nut").value,
            $("#op").value,
            +$("#val").value,
            $("#un").value === "vd",
        );
};

document.querySelectorAll("[data-atalho]").forEach(
    (b) =>
        (b.onclick = () => {
            const [i, op, v] = b.dataset.atalho.split(",");
            adicionar(+i, op, +v, false);
        }),
);
$("#chips").onclick = (e) => {
    const k = e.target.dataset.k;
    if (k !== undefined) {
        filtros.splice(k, 1);
        desenhar();
    }
};

// Volta todos os campos e filtros ao estado inicial
// Limpar: volta todos os campos ao valor inicial
$("#limpar").onclick = () => {
    filtros = [];
    limite = 24;
    document
        .querySelectorAll("#filtros input,#cat,#bio,#ordem")
        .forEach((c) => (c.value = ""));
    $("#base").value = "100";
    $("#sentido").value = "maior";
    $("#un").value = "un";
    $("#op").value = "min";
    $("#sug").hidden = true;
    desenhar();
};

// Sugestões: aparecem ao digitar e somem ao clicar fora ou apertar Esc
$("#busca").addEventListener("input", sugerir);
$("#sug").onclick = (e) => {
    const b = e.target.closest("[data-id]");
    if (!b) return;
    const a = TACO[b.dataset.id];
    $("#busca").value = a[0];
    $("#sug").hidden = true;
    desenhar();
    abrir(a);
};

document.addEventListener("click", (e) => {
    if (!e.target.closest(".auto")) $("#sug").hidden = true;
});

$("#busca").onkeydown = (e) => {
    if (e.key === "Escape") $("#sug").hidden = true;
};

$("#mais").onclick = () => {
    limite += 24;
    desenhar();
};

$("#lista").onclick = (e) => {
    const c = e.target.closest("[data-id]");
    if (c) abrir(TACO[c.dataset.id]);
};

$("#janela .fechar").onclick = () => $("#janela").close();
desenhar();

// Abre direto o alimento pedido no endereço (links da Minha conta)
const pedido = TACO.find(
    (a) => a[0] === new URLSearchParams(location.search).get("alimento"),
);
if (pedido) abrir(pedido);
