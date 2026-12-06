# Você Está Comendo Bem?

Aplicação web educacional criada para aproximar o usuário das informações nutricionais dos alimentos e facilitar a organização de refeições em cardápios diários, semanais e mensais.

> **Estado atual:** este repositório é um protótipo funcional de front-end. A interface usa dados locais simulados em JavaScript. Não há backend, banco de dados ou API conectados à aplicação em funcionamento. Os valores nutricionais são demonstrativos e não devem ser usados para diagnóstico, prescrição ou orientação médica.

## Objetivo central

O objetivo do projeto é oferecer uma experiência simples para:

- Consultar alimentos e suas informações nutricionais.
- Filtrar alimentos por nome e categoria.
- Visualizar os principais macronutrientes por 100 g.
- Montar cardápios organizados por dia e refeição.
- Informar uma quantidade em gramas e calcular os nutrientes proporcionais.
- Somar os nutrientes dos alimentos adicionados ao cardápio semanal.

A ideia do projeto combina educação nutricional e organização prática de refeições. A implementação ainda é um estudo/protótipo e não substitui dados oficiais de tabelas nutricionais ou orientação de profissionais de saúde.

## Funcionalidades

### Página inicial (`frontend/index.html`)

- Apresenta o propósito do projeto e categorias alimentares.
- Disponibiliza uma busca com sugestões via `<datalist>`.
- Permite pesquisar os três alimentos cadastrados no conjunto demonstrativo.
- Aceita pesquisa pelo botão ou pela tecla `Enter`.
- Abre um modal com os nutrientes do alimento encontrado.
- Fecha o modal pelo botão `X` ou clicando fora da caixa.

### Página de alimentos (`frontend/alimentos.html`)

- Exibe cartões para arroz branco cozido, banana prata e ovo de galinha.
- Filtra cards em tempo real pelo texto digitado no campo de busca.
- Filtra os cards pela categoria escolhida em um `<select>`.
- A busca por nome ignora o emoji no nome antes da comparação.
- Cada card possui um identificador `data-id` e informações nutricionais em atributos `data-*`.
- O botão **Ver detalhes** busca os dados correspondentes e abre o modal nutricional.

O botão **Pesquisar** da página de alimentos não executa uma ação própria: a filtragem ocorre nos eventos `input` e `change` dos controles.

### Montador de cardápios (`frontend/cardapio.html`)

- Permite alternar entre visualização diária, semanal e mensal.
- Gera uma tabela diária com cinco refeições.
- Gera uma tabela semanal com sete dias e cinco refeições por dia.
- Gera quatro tabelas semanais na visualização mensal.
- Oferece quatro alimentos demonstrativos: arroz integral, feijão preto, peito de frango e salada verde.
- Permite digitar a quantidade em gramas.
- Permite escolher um ou mais dias e uma ou mais refeições no modal.
- Cria um cartão dentro de cada célula selecionada da tabela.
- Permite remover um alimento clicando sobre o cartão.
- Recalcula os totais semanais de energia, proteína, carboidratos e fibras.

A seleção usa o conjunto próprio de `alimentosCardapio`, diferente dos três alimentos cadastrados em `dadosAlimentos`. Por isso, os dados das telas ainda não estão unificados.

### Indicadores e áreas preparadas

- Existem campos visuais para veredito, Kcal, proteína, carboidratos e fibras.
- Existem áreas reservadas para altura, peso, IMC, peso atual e opinião do usuário.
- Os elementos `<canvas>` representam locais preparados para futuros gráficos.
- O estado do cardápio é temporário e desaparece ao recarregar a página.

## Como executar

Não há instalação de pacotes de front-end. Os módulos JavaScript exigem que os arquivos sejam servidos por HTTP; abrir uma página diretamente com `file://` pode impedir o carregamento correto dos módulos.

Na pasta raiz do projeto:

```bash
python -m http.server 5500
```

Alternativas no Windows:

```powershell
py -m http.server 5500
```

Em seguida, acesse:

- [Página inicial](http://localhost:5500/frontend/index.html)
- [Consulta de alimentos](http://localhost:5500/frontend/alimentos.html)
- [Montador de cardápios](http://localhost:5500/frontend/cardapio.html)

Para encerrar o servidor, pressione `Ctrl+C` no terminal.

## Tecnologias e bibliotecas

### Utilizadas atualmente

- **HTML5:** estrutura semântica das páginas, formulários, tabelas e modais.
- **CSS3:** variáveis de tema, Flexbox, Grid, estados `hover`, responsividade e estilos dos modais/tabelas.
- **JavaScript puro:** manipulação do DOM, eventos, filtros, modais, módulos ES e cálculos. Não há framework como React, Vue ou Angular.
- **Módulos JavaScript ES:** usados pelo cardápio com `import` e `export`.
- **Python — servidor local:** o módulo padrão `http.server` disponibiliza os arquivos durante o desenvolvimento.
- **MySQL:** representado pela estrutura inicial em `database/schema.sql`; ainda não está conectado ao front-end.

### Não utilizadas atualmente

- Framework CSS.
- Biblioteca de gráficos.
- Biblioteca de busca ou manipulação de dados.
- Framework ou servidor Python para API.
- ORM ou driver Python para banco de dados.
- Testes automatizados ou bundler de front-end.

Por isso, não há um `package.json`, `npm install` ou processo de compilação.

## Estrutura do projeto

```text
VoceEstaComendoBem/
├── backend/
│   ├── app.py                 # Reservado para a API; ainda vazio
│   └── requirements.txt       # Reservado para dependências Python; ainda vazio
├── comentarios/
│   ├── comentarios.md         # Observações do processo de desenvolvimento
│   └── minhaVersao.html       # Versão experimental da interface
├── data/
│   └── alimentos.csv          # Reservado para dados; atualmente vazio
├── database/
│   ├── schema.sql             # Modelo inicial das tabelas MySQL
│   └── seed.sql               # Reservado para carga inicial; atualmente vazio
├── frontend/
│   ├── index.html             # Página inicial e busca rápida
│   ├── alimentos.html         # Consulta e filtros de alimentos
│   ├── cardapio.html          # Montador diário, semanal e mensal
│   ├── estudos.html           # Arquivo vazio e não integrado
│   ├── substituicao.html      # Arquivo vazio e não integrado
│   ├── css/
│   │   └── style.css          # Tema e layout compartilhados
│   └── js/
│       ├── dados.js           # Conjunto de dados usado na consulta
│       ├── alimentos.js       # Filtros por nome e categoria
│       ├── modal.js           # Modal da página de alimentos
│       ├── modalIndex.js      # Busca e modal da página inicial
│       ├── cardapio.js        # Integração, eventos e fluxo principal do cardápio
│       ├── cardapioAlimento.js# Cria cartões e converte nutrientes pela quantidade
│       ├── cardapioSelecao.js # Controla os botões de dia e refeição
│       ├── cardapioSemanal.js # Gera a estrutura da tabela semanal
│       └── contascardapio.js   # Soma os nutrientes por célula e por tabela
└── README.md
```

## Ligações entre arquivos

### `index.html`

- Carrega `css/style.css`.
- Carrega `js/dados.js` e depois `js/modalIndex.js`.
- `dados.js` fornece o array `dadosAlimentos`.
- `modalIndex.js` encontra um alimento, preenche os elementos do modal e controla os eventos da busca.

### `alimentos.html`

- Carrega `css/style.css`.
- Carrega `js/dados.js`, `js/alimentos.js` e `js/modal.js`, nesta ordem.
- `dados.js` fornece os dados utilizados pelo modal.
- `alimentos.js` lê o campo de busca e o filtro de categoria e altera `display` dos cards.
- `modal.js` associa cada botão **Ver detalhes** ao item correspondente.

### `cardapio.html`

- Carrega `css/style.css`.
- Carrega `js/cardapio.js` como módulo ES.
- `cardapio.js` importa:
  - `calcularNutrientesSemana` de `contascardapio.js`;
  - `criarTabelaSemanal` de `cardapioSemanal.js`;
  - `configurarSelecaoCardapio` de `cardapioSelecao.js`;
  - `criarCartaoAlimento` de `cardapioAlimento.js`.
- Todo o fluxo depende de IDs presentes no HTML, como `campoBusca`, `botaoAdicionarAlimento`, `modalAlimento` e `tabelaSemanal`.

## Funções JavaScript importantes

### Consulta de alimentos

- `filtrarAlimentos()` — combina o texto digitado e a categoria escolhida e mostra ou oculta cada card.
- `buscarEAbrirModal(termoDigitado)` — procura um alimento exato em `dadosAlimentos` e abre o modal correspondente.
- `exibirModal(alimento)` — escreve nome, categoria e nutrientes nos elementos do modal.
- `esconderModal()` — oculta o modal da página inicial.

### Montador de cardápios

- `criarTabelaDiaria()` — monta uma linha com as cinco refeições do dia.
- `criarTabelaSemanal()` — gera o cabeçalho e as células dos sete dias da semana.
- `criarCardapioMensal()` — cria quatro blocos de tabelas semanais.
- `configurarSelecaoCardapio()` — registra a seleção dos botões de dia e refeição.
- `obterSelecao()` — devolve os arrays de dias e refeições selecionados.
- `criarCartaoAlimento(alimento, quantidade)` — calcula nutrientes proporcionais a `quantidade / 100` e cria o cartão removível.
- `calcularNutrientesDia(celula)` — soma os valores armazenados em `dataset` dentro de uma célula.
- `calcularNutrientesDiario(tabela)` — soma os nutrientes das células da tabela diária.
- `calcularNutrientesSemana(tabela)` — percorre todas as células semanais e soma os nutrientes.

### Cálculo proporcional

Os valores são armazenados por 100 g. Para uma porção de `q` gramas, o fator aplicado é:

```text
q / 100
```

Exemplo: uma porção de 250 g multiplica cada nutriente por `250 / 100`, ou seja, `2,5`.

## Dados demonstrativos

`frontend/js/dados.js` contém `dadosAlimentos`, usado pelas páginas de consulta:

- Arroz branco cozido;
- Banana prata;
- Ovo de galinha.

`frontend/js/cardapio.js` contém `alimentosCardapio`, usado pelo montador:

- Arroz integral;
- Feijão preto;
- Peito de frango;
- Salada verde.

Os conjuntos são independentes e mantêm valores diferentes em sua estrutura. Nenhum dos dois é atualmente alimentado por `data/alimentos.csv`, pela API ou pelo banco MySQL.

## Modelo inicial do banco de dados

`database/schema.sql` cria o banco `voce_esta_comendo_bem` e define:

- `categorias` — categorias dos alimentos;
- `alimentos` — nome, categoria, tipo, descrição e código de fonte;
- `nutrientes` — nome e unidade de medida;
- `composicao_nutricional` — valor do nutriente por 100 g;
- `medidas` — medidas caseiras e seu peso em gramas.

Relacionamentos principais:

- `alimentos.categoria_id` → `categorias.id`;
- `composicao_nutricional.alimento_id` → `alimentos.id`;
- `composicao_nutricional.nutriente_id` → `nutrientes.id`;
- `medidas.alimento_id` → `alimentos.id`.

A restrição `UNIQUE (alimento_id, nutriente_id)` impede duplicação do mesmo nutriente para o mesmo alimento. `database/seed.sql` e `data/alimentos.csv` estão vazios.

## Tags HTML importantes

- `<header>` e `<nav>` — cabeçalho e navegação compartilhada.
- `<main>` — conteúdo principal de cada página.
- `<section>` — agrupa áreas como busca, categorias e montagem do cardápio.
- `<input>` — busca, quantidade e opinião do usuário.
- `<datalist>` — fornece sugestões ao campo de busca.
- `<select>` e `<option>` — filtro de categorias.
- `<button>` — ações de busca, pesquisa, seleção e confirmação.
- `<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>` e `<td>` — estrutura dos cardápios.
- `<div class="modal...">` — overlay visual dos modais.
- `<canvas>` — área reservada para futuros gráficos.
- `<footer>` — rodapé das páginas.

### Atributos importantes

- `id` — identifica elementos únicos consultados pelo JavaScript com `getElementById()`.
- `class` — agrupa elementos estilizados pelo CSS e selecionados com `querySelector()`.
- `data-id` — identifica o alimento associado a cada card.
- `data-categoria`, `data-dia` e `data-refeicao` — classificam cards e células.
- `data-energia`, `data-proteina`, `data-carboidrato`, `data-fibras` — armazenam valores úteis ao cálculo.
- `type="module"` — permite importar e exportar funções no cardápio.
- `list="listaAlimentos"` — conecta um campo de busca ao respectivo `<datalist>`.

## Comentários precisos no código

- Blocos em HTML explicam seções, tabelas, modais e seleções.
- `dados.js` organiza objetos com ID, nome, categoria e nutrientes.
- `alimentos.js` separa `correspondeNome` e `correspondeCategoria` dentro do filtro.
- `cardapioAlimento.js` calcula o fator da quantidade e preenche `dataset`.
- `contascardapio.js` inicializa os totais com zero e soma os cards de cada célula.
- `cardapioSemanal.js` cria dinamicamente as linhas da semana com `map()` e template strings.
- `schema.sql` marca chaves primárias, estrangeiras, restrições e o campo usado por 100 g.

Trechos comentados em `modal.js` representam uma implementação anterior e não são executados; a lógica ativa está no restante do arquivo.

## Estado conhecido do projeto

- Integração incompleta: não existe backend Flask/FastAPI ou conexão MySQL ativa.
- Dados duplicados: a consulta e o cardápio possuem conjuntos separados de alimentos.
- Navegação incompleta: os links **Substituições** apontam para `substituicoes.html`, enquanto o arquivo existente é `substituicao.html`.
- Arquivos vazios: `estudos.html`, `substituicao.html`, `backend/app.py`, `backend/requirements.txt`, `data/alimentos.csv` e `database/seed.sql`.
- Cardápio parcial: a adição, remoção e soma semanal estão implementadas; veredito, IMC, peso atual e gráficos ainda não possuem cálculo real.
- Erro de integração observado no JavaScript: `cardapio.js` atualiza elementos chamados `resultadoKcal`, `resultadoProteina`, `resultadoCarboidratos` e `resultadoFibras`, mas essas constantes não aparecem inicializadas nesse arquivo. Antes da soma semanal funcionar de forma confiável, elas devem ser obtidas com `getElementById()` ou conectadas ao HTML correspondente.
- Sem testes automatizados: não há configuração formal de testes, lint ou CI.
- Sem persistência: alterações não são gravadas em banco ou armazenamento local.

## Próximos passos recomendados

1. Conectar o front-end a uma API Python.
2. Executar o esquema MySQL e adicionar dados iniciais validados.
3. Unificar os conjuntos de alimentos em uma única fonte de dados.
4. Corrigir a inicialização dos elementos de resultados do cardápio semanal.
5. Implementar cálculo correto para os totais diário e mensal.
6. Adicionar validação de dados, tratamento de erros e estados vazios.
7. Implementar persistência de cardápios.
8. Corrigir links e concluir as páginas de substituições e estudos.
9. Implementar testes unitários para cálculos e testes de navegação para as páginas.
10. Substituir os valores demonstrativos por uma fonte nutricional documentada.

## Aviso nutricional

Os valores exibidos são dados demonstrativos, não foram vinculados a uma fonte pública ou oficial neste repositório e não têm validação clínica. Não devem ser usados para diagnósticos, prescrição de dieta, cálculo de necessidade individual ou tomada de decisão em saúde sem validação profissional.
