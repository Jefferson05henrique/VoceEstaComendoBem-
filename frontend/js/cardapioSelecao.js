export function configurarSelecaoCardapio(botoesDias, botoesRefeicoes) {

    botoesDias.addEventListener("click", function (evento) {
        
        // target identifica o elemento clicado
        const botao = evento.target.closest("button[data-dia]");

        if (!botao) { 
            return;
        }
        // ALTErna A SELEÇÃO DO DIA CLICADO
        botao.classList.add("selecionado");
    });

    botoesRefeicoes.addEventListener("click", function (evento) {
        const botao = evento.target.closest("button[data-refeicao]");

        if (!botao) {
            return;
        }
        // ALTERNA A SELEÇÃO DA REFEIÇÃO CLICADA
        botao.classList.toggle("selecionado");
    });

    // return devolve um valor quando a função é chamada
    return {
        // propriedade: função {} <-corpo
        obterSelecao: function() {

            const dias = Array.from(
                botoesDias.querySelectorAll("button.selecionado[data-dia]")).map(function (botao) {
                    return botao.dataset.dia;
                });

            const refeicoes = Array.from(
                botoesRefeicoes.querySelectorAll("button.selecionado[data-refeicao]")).map(function (botao) {
                    return botao.dataset.refeicao;
                });
            
            // este return devolve outro valor no caso dia e refeição
            return {
                dias: dias,
                refeicoes: refeicoes
            };
        }
    };
}