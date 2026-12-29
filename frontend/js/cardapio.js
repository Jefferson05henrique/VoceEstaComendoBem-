// Nomes curtos usados no código: $ = busca um elemento da página, a = alimento,
// g = gramas, i = posição na lista, e = evento (clique ou digitação).

// Os DADOS ficam em "cardapios"; a tela é só um desenho deles.
// [coluna em taco.js, nome, unidade]
const NUTRIENTES = [
    [0, "Energia", "kcal"],
    [1, "Proteína", "g"],
    [2, "Carboidratos", "g"],
    [3, "Gorduras", "g"],
    [4, "Fibras", "g"],
    [13, "Cálcio", "mg"],
    [14, "Ferro", "mg"],
    [5, "Sódio", "mg"],
];
const REFEICOES = [
    ["cafe", "Café da manhã"],
    ["almoco", "Almoço"],
    ["lanche", "Lanche da tarde"],
    ["jantar", "Jantar"],
    ["ceia", "Ceia"],
];
const PERIODOS = {
    diario: ["Cardápio diário", ["Hoje"]],
    semanal: [
        "Cardápio semanal",
        ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"],
    ],
    mensal: ["Cardápio mensal", Array.from({ length: 30 }, (_, i) => `Dia ${i + 1}`)],
};

const $ = (id) => document.getElementById(id);

// Tira acentos e maiúsculas, para comparar textos
const normal = (t) =>
    t
        .normalize("NFD")
        .replace(/\p{Diacritic}/gu, "")
        .toLowerCase();

// Formata o número no padrão brasileiro
const num = (v) => v.toLocaleString("pt-BR", { maximumFractionDigits: 1 });

// Protege o texto digitado pela pessoa antes de colocá-lo na página
const seguro = (t) => t.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

// Encontra o alimento na TACO pelo nome
const buscar = (nome) => TACO.find((a) => a[0] === nome);

// Valor proporcional aos gramas (sem dado ou traço contam como zero)
const valor = (a, i, g) => ((typeof a[i + 2] === "number" ? a[i + 2] : 0) * g) / 100;

// Lê e grava no navegador sem quebrar a página se não for possível
function ler(chave, padrao) {
    try {
        return JSON.parse(localStorage.getItem(chave)) ?? padrao;
    } catch {
        return padrao;
    }
}

// Grava um dado no navegador
function gravar(chave, dado) {
    try {
        localStorage.setItem(chave, JSON.stringify(dado));
    } catch {
        alert("Não foi possível salvar neste navegador.");
    }
}

let periodo = "diario",
    escolhido = null;
const cardapios = { diario: [], semanal: [], mensal: [], ...ler("cardapios-v1", {}) };
let salvos = ler("cardapios-salvos", []);

// Converte os itens da versão antiga (4 alimentos) para os nomes da TACO
const ANTIGOS = {
    1: "Arroz, integral, cozido",
    2: "Feijão, preto, cozido",
    3: "Frango, peito, sem pele, grelhado",
    4: "Alface, crespa, crua",
};

for (const p in PERIODOS)
    cardapios[p] = cardapios[p]
        .map((i) => ({ ...i, nome: i.nome || ANTIGOS[i.alimentoId] }))
        .filter((i) => buscar(i.nome));

// Soma os nutrientes de uma lista de itens
const somar = (itens) =>
    NUTRIENTES.map(([col]) =>
        itens.reduce((t, i) => t + valor(buscar(i.nome), col, i.gramas), 0),
    );

// Cria a tabela; "dias" define quais linhas aparecem
function tabela(dias) {
    return `<thead>
        <tr>
        <th>Dia</th>${REFEICOES.map(([, n]) => `<th>${n}</th>`).join("")}</tr>
        </thead>
        <tbody>${dias
        .map(
            (dia) =>
                `<tr>
                    <th>${dia}</th>${REFEICOES.map(
                    ([ref]) =>
                        `<td>${cardapios[periodo]
                            .filter((i) => i.dia === dia && i.refeicao === ref)
                            .map(
                                (i) =>
                                    `<button class="alimento-cardapio" data-uid="${i.uid}">${i.nome} (${i.gramas} g)</button>`,
                            )
                            .join("")}</td>`,
                ).join("")}</tr>`,
        )
        .join("")}</tbody>`;
}

// Cartões com os totais e a média por dia preenchido
function totais() {
    const itens = cardapios[periodo],
        dias = new Set(itens.map((i) => i.dia)).size || 1;
    return somar(itens)
        .map(
            (t, k) =>
                `<div class="resultadoCardapio">
                    <h3>${NUTRIENTES[k][1]}</h3>
                    <p>${num(t)} ${NUTRIENTES[k][2]}</p>${periodo === "diario" ? "" : `<small>média/dia: ${num(t / dias)}</small>`}</div>`,
        )
        .join("");
}

// Redesenha tabela, totais e cardápios salvos
function desenhar() {
    $("tituloPeriodo").textContent = PERIODOS[periodo][0];
    $("tabela").innerHTML = tabela(PERIODOS[periodo][1]);
    $("totais").innerHTML = totais();
    document
        .querySelectorAll("[data-periodo]")
        .forEach((b) => b.classList.toggle("ativo", b.dataset.periodo === periodo));
    $("salvos").innerHTML =
        salvos
            .map(
                (s) =>
                    `<li>
                        <span>
                        <b>${seguro(s.titulo)}</b> · ${PERIODOS[s.periodo][0]}</span>
                        <button class="botao" data-abrir="${s.id}">Abrir</button>
                        <button class="botao" data-excluir="${s.id}">Excluir</button>
                        </li>`,
            )
            .join("") || "<li>Nenhum cardápio salvo ainda.</li>";
}

// Grava o rascunho atual e redesenha
function atualizar() {
    gravar("cardapios-v1", cardapios);
    desenhar();
}

// Sugestões abaixo do campo enquanto a pessoa digita
function sugerir() {
    const t = normal($("campoBusca").value.trim());
    const achados = t
        ? TACO.filter((a) => normal(a[0]).includes(t))
              .sort((a, b) => normal(b[0]).startsWith(t) - normal(a[0]).startsWith(t))
              .slice(0, 8)
        : [];
    $("sug").innerHTML = achados
        .map((a) => `<li>
            <button data-id="${TACO.indexOf(a)}">${a[0]}</button>
            </li>`)
        .join("");
    $("sug").hidden = !achados.length;
}

// Botões de escolha da janela
const botoes = (lista) =>
    lista
        .map(([v, t]) => `<button type="button" data-valor="${v}">${t}</button>`)
        .join("");

// Lista os valores dos botões selecionados
const marcados = (id) =>
    [...$(id).querySelectorAll(".selecionado")].map((b) => b.dataset.valor);

// Fecha a janela do alimento
const fechar = () => {
    $("modalAlimento").style.display = "none";
};

// Calcula os nutrientes para os gramas digitados
function mostrarNutrientes() {
    const g = Number($("quantidadeAlimento").value) || 0;
    $("nutrientesAlimentoModal").innerHTML = NUTRIENTES.map(
        ([col, n, u]) => `<p>${n}: ${num(valor(escolhido, col, g))} ${u}</p>`,
    ).join("");
}

// Abre a janela para o alimento escolhido nas sugestões
function abrirModal(a) {
    escolhido = a;
    $("campoBusca").value = "";
    $("sug").hidden = true;
    $("nomeAlimentoModal").textContent = a[0];
    $("quantidadeAlimento").value = 100;
    $("botoesDias").innerHTML = botoes(PERIODOS[periodo][1].map((d) => [d, d]));
    $("botoesRefeicoes").innerHTML = botoes(REFEICOES);
    $("selecaoDias").style.display = periodo === "diario" ? "none" : "block";
    mostrarNutrientes();
    $("modalAlimento").style.display = "flex";
}

// Adiciona o alimento em cada dia e refeição marcados
function confirmar() {
    const gramas = Number($("quantidadeAlimento").value),
        refs = marcados("botoesRefeicoes");
    const dias = periodo === "diario" ? ["Hoje"] : marcados("botoesDias");
    if (!(gramas > 0) || !dias.length || !refs.length)
        return alert("Informe a quantidade, o dia e a refeição.");
    for (const dia of dias)
        for (const refeicao of refs)
            cardapios[periodo].push({
                uid: crypto.randomUUID(),
                nome: escolhido[0],
                gramas,
                dia,
                refeicao,
            });
    atualizar();
    fechar();
}

// SALVAR: guarda uma cópia do cardápio atual na lista
function guardar() {
    if (!cardapios[periodo].length) return alert("Adicione um alimento antes de salvar.");
    const titulo =
        $("nomeCardapio").value.trim() ||
        `Salvo em ${new Date().toLocaleDateString("pt-BR")}`;
    salvos.push({
        id: crypto.randomUUID(),
        titulo,
        periodo,
        itens: structuredClone(cardapios[periodo]),
    });
    gravar("cardapios-salvos", salvos);
    $("nomeCardapio").value = "";
    desenhar();
}

// Dias que têm pelo menos um alimento
const preenchidos = () =>
    PERIODOS[periodo][1].filter((d) => cardapios[periodo].some((i) => i.dia === d));

// PDF: monta a folha só com os dias preenchidos; escolha "Salvar como PDF" na impressão
function baixarPdf() {
    if (!cardapios[periodo].length) return alert("O cardápio está vazio.");
    $("impressao").innerHTML =
        `<h2>${PERIODOS[periodo][0]}</h2>
            <div class="tabelacardapio">
            <table>${tabela(preenchidos())}</table>
            </div>
            <div class="vereditoCardapio" style="flex-wrap:wrap">${totais()}</div>
            <p>Não substitui um nutricionista.</p>`;
    window.print();
}

// COMPARTILHAR: envia o texto pelo celular ou copia para colar onde quiser
async function compartilhar() {
    if (!cardapios[periodo].length) return alert("O cardápio está vazio.");
    const texto =
        `${PERIODOS[periodo][0]}\n` +
        preenchidos()
            .map(
                (dia) =>
                    `\n${dia}\n` +
                    REFEICOES.map(([ref, nome]) => {
                        const l = cardapios[periodo]
                            .filter((i) => i.dia === dia && i.refeicao === ref)
                            .map((i) => `${i.nome} ${i.gramas} g`);
                        return l.length ? `${nome}: ${l.join("; ")}\n` : "";
                    }).join(""),
            )
            .join("");
    try {
        if (navigator.share)
            await navigator.share({ title: PERIODOS[periodo][0], text: texto });
        else {
            await navigator.clipboard.writeText(texto);
            alert("Cardápio copiado!");
        }
    } catch {
        /* a pessoa cancelou */
    }
}

// Eventos
document.querySelectorAll("[data-periodo]").forEach(
    (b) =>
        (b.onclick = () => {
            periodo = b.dataset.periodo;
            desenhar();
        }),
);
$("campoBusca").oninput = sugerir;
$("sug").onclick = (e) => {
    const b = e.target.closest("[data-id]");
    if (b) abrirModal(TACO[b.dataset.id]);
};

document.addEventListener("click", (e) => {
    if (!e.target.closest(".auto")) $("sug").hidden = true;
});

$("quantidadeAlimento").oninput = mostrarNutrientes;
$("botaoConfirmarAlimento").onclick = confirmar;
$("fecharModalAlimento").onclick = fechar;
["botoesDias", "botoesRefeicoes"].forEach(
    (id) =>
        ($(id).onclick = (e) =>
            e.target.closest("button")?.classList.toggle("selecionado")),
);
$("tabela").onclick = (e) => {
    const c = e.target.closest("[data-uid]");
    if (c) {
        cardapios[periodo] = cardapios[periodo].filter((i) => i.uid !== c.dataset.uid);
        atualizar();
    }
};

$("guardar").onclick = guardar;
$("pdf").onclick = baixarPdf;
$("enviar").onclick = compartilhar;
$("limpar").onclick = () => {
    if (confirm("Apagar todos os alimentos deste período?")) {
        cardapios[periodo] = [];
        atualizar();
    }
};

$("salvos").onclick = (e) => {
    const { abrir, excluir } = e.target.dataset;
    if (abrir) {
        const s = salvos.find((x) => x.id === abrir);
        if (
            cardapios[s.periodo].length &&
            !confirm("Substituir o cardápio que está na tela?")
        )
            return;
        periodo = s.periodo;
        cardapios[periodo] = structuredClone(s.itens);
        atualizar();
    }
    if (excluir && confirm("Excluir este cardápio salvo?")) {
        salvos = salvos.filter((x) => x.id !== excluir);
        gravar("cardapios-salvos", salvos);
        desenhar();
    }
};

desenhar();
