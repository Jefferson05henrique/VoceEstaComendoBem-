// Nomes curtos usados no código: $ = busca um elemento da página, a = alimento,
// g = gramas, i = posição na lista, e = evento (clique ou digitação).

// Área do usuário. Tudo fica no localStorage; com o back-end, irá para o banco de dados.
const $ = (id) => document.getElementById(id);
const CHAVES = [
    "perfil",
    "pesos",
    "favoritos",
    "historico",
    "cardapios-salvos",
    "cardapios-v1",
];

// Lê e grava no navegador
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
        alert("Não foi possível salvar.");
    }
}

// Protege textos antes de colocá-los na página
const seguro = (t) => String(t).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

// Converte a data de 2026-12-29 para 29/12/2026
const dataBr = (d) => d.split("-").reverse().join("/");
let perfil = ler("perfil", {}),
    pesos = ler("pesos", []);

// IMC = peso / altura². Faixas da OMS para adultos
function imc() {
    const ultimo = pesos.at(-1);
    if (!ultimo || !perfil.altura) return null;
    const v = ultimo.kg / (perfil.altura / 100) ** 2;
    const faixa =
        v < 18.5
            ? "abaixo da faixa de referência"
            : v < 25
              ? "dentro da faixa de referência"
              : v < 30
                ? "acima da faixa de referência (sobrepeso)"
                : "na faixa de obesidade";
    return { v: v.toFixed(1), faixa };
}

// Gráfico de linha em SVG, sem biblioteca
function grafico() {
    if (pesos.length < 2)
        return "<p>Registre pelo menos dois pesos para ver o gráfico.</p>";
    const kgs = pesos.map((p) => p.kg),
        min = Math.min(...kgs) - 1,
        max = Math.max(...kgs) + 1;
    const pontos = pesos.map((p, i) => [
        40 + (i * 520) / (pesos.length - 1),
        180 - ((p.kg - min) / (max - min)) * 150,
    ]);
    return `<svg viewBox="0 0 600 220" role="img" aria-label="Evolução do peso">
        <polyline points="${pontos.join(" ")}" fill="none" stroke="var(--roxo)" stroke-width="4" stroke-linejoin="round"/>${pontos.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="6" fill="var(--vinho)"/>${pesos.length < 9 ? `<text x="${x}" y="${y - 12}" text-anchor="middle" font-size="13">${pesos[i].kg}</text>` : ""}`).join("")}<text x="40" y="212" font-size="13">${dataBr(pesos[0].data)}</text>
        <text x="560" y="212" text-anchor="end" font-size="13">${dataBr(pesos.at(-1).data)}</text>
        </svg>`;
}

// Lista com botão de remover; "linha" monta o texto de cada item
function lista(id, itens, linha, vazio) {
    $(id).innerHTML =
        itens
            .map(
                (x, i) =>
                    `<li>
                        <span>${linha(x)}</span>
                        <button data-lista="${id}" data-i="${i}" aria-label="Remover">✕</button>
                        </li>`,
            )
            .join("") || `<li>${vazio}</li>`;
}

// Cria o link que abre o alimento na página Alimentos
const link = (nome) =>
    `<a href="alimentos.html?alimento=${encodeURIComponent(nome)}">${seguro(nome)}</a>`;

// Redesenha a página inteira a partir dos dados
function desenhar() {
    const fav = ler("favoritos", []),
        salvos = ler("cardapios-salvos", []),
        r = imc();
    $("ola").textContent = perfil.nome ? `Olá, ${perfil.nome}!` : "Olá!";
    $("avatar").textContent = (perfil.nome || "?")[0].toUpperCase();
    $("numeros").innerHTML = [
        [fav.length, "favoritos"],
        [salvos.length, "cardápios salvos"],
        [pesos.length ? pesos.at(-1).kg + " kg" : "–", "peso atual"],
        [r ? r.v : "–", "IMC"],
    ]
        .map(([v, t]) => `<div>
            <b>${v}</b>${t}</div>`)
        .join("");
    $("imc").textContent = r
        ? `IMC ${r.v}: ${r.faixa}. É só uma referência para adultos (não considera músculos nem gestação); converse com um profissional.`
        : "";
    $("grafico").innerHTML = grafico();
    lista(
        "pesos",
        pesos,
        (p) => `${dataBr(p.data)}: ${p.kg} kg`,
        "Nenhum registro ainda.",
    );
    lista("favoritos", fav, link, "Toque em ♡ na página Alimentos.");
    lista("historico", ler("historico", []), link, "Nada visto ainda.");
    lista(
        "meus",
        salvos,
        (s) => `<a href="cardapio.html">${seguro(s.titulo)}</a>`,
        "Nenhum cardápio salvo.",
    );
}

// Registra o peso, só com consentimento
function registrar() {
    if (!$("aceite").checked) return alert("Marque o consentimento para registrar.");
    const altura = +$("altura").value,
        kg = +$("peso").value,
        data = $("data").value;
    if (!(altura >= 100 && altura <= 250 && kg >= 20 && kg <= 350 && data))
        return alert("Confira altura, peso e data.");
    perfil = { ...perfil, altura, aceite: true };
    pesos = [...pesos.filter((p) => p.data !== data), { data, kg }].sort((a, b) =>
        a.data.localeCompare(b.data),
    );
    gravar("perfil", perfil);
    gravar("pesos", pesos);
    $("peso").value = "";
    desenhar();
}

// Salva nome, objetivo e restrições
function preferencias() {
    perfil = {
        ...perfil,
        nome: $("nome").value.trim(),
        objetivo: $("objetivo").value,
        restricoes: [...document.querySelectorAll("#restricoes input:checked")].map(
            (c) => c.value,
        ),
    };
    gravar("perfil", perfil);
    desenhar();
}

// LGPD: baixa um arquivo com tudo o que está guardado
function exportar() {
    const dados = Object.fromEntries(CHAVES.map((c) => [c, ler(c, null)]));
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
        new Blob([JSON.stringify(dados, null, 2)], { type: "application/json" }),
    );
    a.download = "meus-dados.json";
    a.click();
}

// Preenche os campos com o que já foi salvo
$("restricoes").innerHTML = ["Lactose", "Glúten", "Frutos do mar", "Amendoim"]
    .map(
        (r) =>
            `<label class="etiqueta">
                <input type="checkbox" value="${r}" ${perfil.restricoes?.includes(r) ? "checked" : ""}> Sem ${r.toLowerCase()}</label>`,
    )
    .join("");
$("nome").value = perfil.nome || "";
$("objetivo").value = perfil.objetivo || "Equilíbrio";
$("altura").value = perfil.altura || "";
$("aceite").checked = !!perfil.aceite;
$("data").value = new Date().toLocaleDateString("sv");
$("registrar").onclick = registrar;
$("exportar").onclick = exportar;
["nome", "objetivo", "restricoes"].forEach((id) => ($(id).onchange = preferencias));

// Apaga todos os dados do site neste navegador
$("apagar").onclick = () => {
    if (confirm("Apagar tudo? Não dá para desfazer.")) {
        CHAVES.forEach((c) => localStorage.removeItem(c));
        location.reload();
    }
};

// Remover item de qualquer lista
document.querySelector("main").onclick = (e) => {
    const { lista: id, i } = e.target.dataset;
    if (!id) return;
    const chave = {
        pesos: "pesos",
        favoritos: "favoritos",
        historico: "historico",
        meus: "cardapios-salvos",
    }[id];
    const itens = ler(chave, []);
    itens.splice(+i, 1);
    gravar(chave, itens);
    if (id === "pesos") pesos = itens;
    desenhar();
};

desenhar();
