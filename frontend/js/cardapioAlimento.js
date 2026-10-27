export function criarCartaoAlimento(alimento, quantidade) {
    const alimentoCard = document.createElement("div");

    alimentoCard.classList.add("alimento-cardapio");

    const fatorQuantidade = quantidade / 100;

    // fatorQuantidade: transforma a quantidade em um fator relativo à referência de 100 g.
    const carboidratoCalculado = alimento.carboidrato * fatorQuantidade;
    const calcioCalculado = alimento.calcio * fatorQuantidade;
    const energiaCalculada = alimento.energia * fatorQuantidade;
    const fibrasCalculadas = alimento.fibras * fatorQuantidade;
    const ferroCalculado = alimento.ferro * fatorQuantidade;
    const lipidiosCalculados = alimento.lipidios * fatorQuantidade;
    const proteinaCalculada = alimento.proteina * fatorQuantidade;
    const sodioCalculado = alimento.sodio * fatorQuantidade;

    // dataset armazena os valores calculados
    alimentoCard.dataset.carboidrato = carboidratoCalculado;
    alimentoCard.dataset.calcio = calcioCalculado;
    alimentoCard.dataset.energia = energiaCalculada;
    alimentoCard.dataset.fibras = fibrasCalculadas;
    alimentoCard.dataset.ferro = ferroCalculado;
    alimentoCard.dataset.lipidios = lipidiosCalculados;
    alimentoCard.dataset.proteina = proteinaCalculada;
    alimentoCard.dataset.sodio = sodioCalculado;

    alimentoCard.textContent = `${alimento.nome} (${quantidade}g) - ${energiaCalculada.toFixed(2)} kcal`;

    // devolve o elemento html
    return alimentoCard;
}