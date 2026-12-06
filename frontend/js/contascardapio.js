// export <-- ele disponibilizar o uso dessa função para outros arquivos. no html temos que por type=module para funcionar <script type=module src="js/cardapio.js">  <-- exemplo
// (celula) <-- ela vai receber o calculo.
export function calcularNutrientesDia(celula) {
    const alimentos = celula.querySelectorAll(".alimento-cardapio");

    // todas propriedades começam com 0
    const totais = {
        energia: 0,
        proteina: 0,
        carboidrato: 0,
        lipidios: 0, 
        fibras: 0,
        calcio: 0,
        ferro: 0,
        sodio: 0,
    };

    // relembrando, o forEach percorre todos os alimentos da linha e soma cada nutriente.
    alimentos.forEach(function (alimento) {
        // += <-- soma as calorias de cada alimento.
        // || 0 <-- faz o cálculo considerar zero quando um atributo estiver ausente ou vazio.
        totais.carboidrato += Number(alimento.dataset.carboidrato || 0);
        totais.calcio += Number(alimento.dataset.calcio || 0);
        totais.energia += Number(alimento.dataset.energia || 0);
        totais.ferro += Number(alimento.dataset.ferro || 0);
        totais.fibras += Number(alimento.dataset.fibras || 0);
        totais.lipidios += Number(alimento.dataset.lipidios || 0);
        totais.proteina += Number(alimento.dataset.proteina || 0);
        totais.sodio += Number(alimento.dataset.sodio || 0);
    });

    return totais;
}

export function calcularNutrientesSemana(tabela) {

    // tabela.querySelectorAll(...) encontra todas as células de refeições dentro da tabela recebida.
    const celulas = tabela.querySelectorAll("td[data-dia][data-refeicao]");

    const totais = {
        energia: 0,
        proteina: 0,
        carboidrato: 0,
        lipidios: 0, 
        fibras: 0,
        calcio: 0,
        ferro: 0,
        sodio: 0
    };

    celulas.forEach(function (celula) {
        const nutrientes = calcularNutrientesDia(celula);

        totais.calcio += nutrientes.calcio;
        totais.carboidrato += nutrientes.carboidrato;
        totais.energia += nutrientes.energia;
        totais.ferro += nutrientes.ferro;
        totais.fibras += nutrientes.fibras;
        totais.lipidios += nutrientes.lipidios;
        totais.proteina += nutrientes.proteina;
        totais.sodio += nutrientes.sodio;
    });

    return totais;

}

export function calcularNutrientesDiario(tabela) {
    const celulas = tabela.querySelectorAll("td[data-refeicao]");

    const totais = {
        energia: 0,
        proteina: 0,
        carboidrato: 0,
        lipidios: 0,
        fibras: 0,
        calcio: 0,
        ferro: 0,
        sodio: 0
    };

    celulas.forEach(function (celula) {
        const nutrientes = calcularNutrientesDia(celula);

        totais.energia += nutrientes.energia;
        totais.proteina += nutrientes.proteina;
        totais.carboidrato += nutrientes.carboidrato;
        totais.lipidios += nutrientes.lipidios;
        totais.fibras += nutrientes.fibras;
        totais.calcio += nutrientes.calcio;
        totais.ferro += nutrientes.ferro;
        totais.sodio += nutrientes.sodio;
    });

    return totais;
}