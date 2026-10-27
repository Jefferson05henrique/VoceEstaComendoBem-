export function configurarSelecaoCardapio(botoesDias, botoesRefeicoes) {
    let diaSelecionado = null;
    let refeicaoSelecionada = null;

    botoesDias.addEventListener("click", function (evento) {
        
        // target identifica o elemento clicado
        const botao = evento.target.closest("button[data-dia]");

        if (!botao) 
            return;

        // dataset lê os valores
        diaSelecionado = botao.dataset.dia;

        botoesDias.querySelectorAll("button").forEach(function (item) {
            // classlist destaca a opção
            item.classList.remove("selecionado");
        });

        botao.classList.add("selecionado");
    });

    botoesRefeicoes.addEventListener("click", function (evento) {
        const botao = evento.target.closest("button[data-refeicao]");

        if (!botao)
            return;

        refeicaoSelecionada = botao.dataset.refeicao;

        botoesRefeicoes.querySelectorAll("button").forEach(function (item) {
            item.classList.remove("selecionado");
        });

        botao.classList.add("selecionado");
    });

    // return devolve um valor quando a função é chamada
    return {
        // propriedade: função {} <-corpo
        obterSelecao: function() {
            // este return devolve outro valor no caso dia e refeição
            return {
                dia: diaSelecionado,
                refeicao: refeicaoSelecionada
            };
        }
    };
}