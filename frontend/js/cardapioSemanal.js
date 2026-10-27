export function criarTabelaSemanal() {

    const tabela =
        document.getElementById("tabelaSemanal");

    // tabela.queryselector("tbody") <-- procura o corpo da tabela e se ela existir então ela encerra essa função antes de recriala.
    if (tabela.querySelector("tbody")) {
        return;
    }


    const dias = [

        "Segunda-feira",
        "Terça-feira",
        "Quarta-feira",
        "Quinta-feira",
        "Sexta-feira",
        "Sábado",
        "Domingo"

    ];


    // Cria o conteúdo HTML da tabela semanal.
    //
    // A função map() percorre o array dias
    // e cria uma linha (<tr>) para cada dia.

    tabela.innerHTML = `

        <thead>

            <tr>

                <th>Dia da Semana</th>

                <th>Café da Manhã</th>

                <th>Almoço</th>

                <th>Lanche da Tarde</th>

                <th>Jantar</th>

                <th>Ceia</th>

            </tr>

        </thead>


        <tbody>

            ${dias.map(function (dia) {

                return `

                    <tr>

                        <th>${dia}</th>

                        <td
                            data-dia="${dia}"
                            data-refeicao="cafe">
                        </td>

                        <td
                            data-dia="${dia}"
                            data-refeicao="almoco">
                        </td>

                        <td
                            data-dia="${dia}"
                            data-refeicao="lanche">
                        </td>

                        <td
                            data-dia="${dia}"
                            data-refeicao="jantar">
                        </td>

                        <td
                            data-dia="${dia}"
                            data-refeicao="ceia">
                        </td>

                    </tr>

                `;

            }).join("")}

        </tbody>

    `;

}