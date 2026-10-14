# Você Está Comendo Bem?

Protótipo de aplicação web para consultar informações nutricionais de alimentos e organizar alimentos em refeições. O projeto está em desenvolvimento e, no estado atual, funciona como uma experiência front-end com dados de demonstração.

> **Estado atual:** as páginas e cálculos demonstrativos executam no navegador. O backend, a API, o banco de dados e a persistência ainda não estão conectados à interface.

## Resumo

O projeto apresenta uma página inicial com busca de alimentos, uma tela para consultar e filtrar alimentos por nome e categoria e uma área para visualizar cardápios diários, semanais ou mensais. A consulta nutricional usa um conjunto de três exemplos; o montador de cardápios mantém outro conjunto de quatro exemplos. Na visualização semanal, é possível escolher alimento, quantidade, dia e refeição, adicionar o alimento à tabela, removê-lo clicando nele e atualizar os totais semanais de energia, proteínas, carboidratos e fibras.

## Objetivos

- Facilitar a consulta e a exploração de alimentos e informações nutricionais.
- Organizar alimentos em refeições e visualizar estruturas de cardápio em diferentes períodos.
- Demonstrar cálculos de nutrientes conforme a quantidade escolhida.
- Evoluir a aplicação para usar dados centralizados, API e banco de dados.
- Desenvolver o projeto gradualmente como prática de desenvolvimento web.

## Funcionalidades implementadas

### Página inicial

- Apresenta o propósito do projeto e categorias alimentares informativas.
- Permite pesquisar arroz branco cozido, banana prata e ovo de galinha.
- Abre os detalhes ao selecionar o nome sugerido, clicar em **Pesquisar** ou pressionar **Enter**. A busca exige o nome completo; a comparação ignora os emojis dos nomes.
- Exibe categoria, energia, proteínas, carboidratos e fibras por 100 g.

### Consulta de alimentos

- Exibe cards para arroz branco cozido, banana prata e ovo de galinha.
- Filtra os cards em tempo real por parte do nome e por categoria.
- Abre detalhes nutricionais pelo botão **Ver detalhes** e fecha a janela pelo botão **X** ou clicando fora dela.
- O botão **Pesquisar** desta página não possui ação própria; a filtragem é feita enquanto o texto é digitado.

### Montador de cardápios

- Alterna entre visualizações diária, semanal e mensal.
- Gera uma tabela diária com cinco refeições, uma tabela semanal com sete dias e cinco refeições por dia e uma estrutura mensal com quatro semanas.
- Mantém quatro alimentos de demonstração próprios: arroz integral, feijão preto, peito de frango e salada verde.
- Na visualização semanal, permite selecionar um alimento pelo nome, informar quantidade em gramas, escolher dia e refeição e adicioná-lo à célula correspondente.
- Calcula proporcionalmente os nutrientes do alimento selecionado em relação aos valores cadastrados para 100 g.
- Permite remover um alimento da tabela clicando sobre ele e atualiza os totais semanais.

**Limitações do cardápio:** os totais exibidos são calculados sobre a tabela semanal. A inclusão não está conectada corretamente à tabela diária, que não tem células identificadas por dia, nem à estrutura mensal, cujas células de semanas diferentes não são distinguidas. Os totais diário e mensal, o veredito, os dados corporais e os gráficos aparecem como espaços reservados e não são calculados. Os dados do cardápio existem apenas enquanto a página está aberta.

## Funções principais

- `filtrarAlimentos()` em `frontend/js/alimentos.js`: combina o texto digitado com a categoria selecionada e mostra ou oculta os cards.
- `buscarEAbrirModal()` em `frontend/js/modalIndex.js`: procura o alimento da página inicial e abre os detalhes quando encontra uma correspondência.
- `exibirModal()` e `esconderModal()` em `frontend/js/modalIndex.js`: preenchem e controlam a janela de detalhes da página inicial.
- `criarTabelaDiaria()`, `criarTabelaSemanal()` e `criarCardapioMensal()` em `frontend/js/cardapio.js`: constroem as tabelas das visualizações do cardápio.
- `calcularNutrientesDia(celula)` em `frontend/js/contascardapio.js`: soma os nutrientes dos alimentos existentes em uma célula de refeição.
- `calcularNutrientesSemana(tabela)` em `frontend/js/contascardapio.js`: percorre as células identificadas da tabela semanal e soma os nutrientes.

## Como executar

Não há dependências de front-end para instalar. Como a página de cardápio usa módulos JavaScript, abra o projeto por um servidor HTTP, não diretamente pelo caminho `file://`.

1. Abra um terminal na pasta raiz do projeto.
2. Inicie o servidor:

	```bash
	python -m http.server 5500
	```

3. Acesse as páginas no navegador:

	- Início: `http://localhost:5500/frontend/index.html`
	- Alimentos: `http://localhost:5500/frontend/alimentos.html`
	- Cardápio: `http://localhost:5500/frontend/cardapio.html`

Para encerrar o servidor, pressione `Ctrl+C` no terminal em que ele está rodando.

## Tecnologias

- **HTML5** para as páginas e sua estrutura.
- **CSS3** para apresentação e regras de layout responsivo.
- **JavaScript** sem framework para busca, filtros, modais, tabelas e cálculos demonstrativos.
- **MySQL** como banco planejado no esquema SQL, ainda sem conexão com a aplicação.
- **Python** usado acima apenas para servir os arquivos localmente. O backend Python ainda não está implementado; Flask não está instalado nem declarado como dependência.

## Estrutura do projeto

```text
.
├── backend/
│   ├── app.py                     # Arquivo vazio; API ainda não implementada
│   ├── requirements.txt           # Arquivo vazio; dependências não definidas
│   ├── calculations/              # Pasta reservada para cálculos do backend
│   ├── routes/                    # Pasta reservada para rotas
│   └── services/                  # Pasta reservada para serviços
├── comentarios/
│   ├── comentarios.md             # Notas sobre o processo de desenvolvimento
│   └── minhaVersao.html           # Versão de trabalho/experimento
├── data/
│   └── alimentos.csv              # Arquivo vazio, reservado para dados
├── database/
│   ├── schema.sql                 # Estrutura inicial do banco MySQL
│   └── seed.sql                   # Arquivo vazio, reservado para dados iniciais
├── frontend/
│   ├── index.html                 # Página inicial e busca
│   ├── alimentos.html             # Lista, filtros e detalhes de alimentos
│   ├── cardapio.html              # Montador de cardápios
│   ├── estudos.html               # Arquivo vazio; página não implementada
│   ├── substituicao.html           # Arquivo vazio; página não implementada
│   ├── assets/                    # Pasta de recursos estáticos
│   ├── css/
│   │   └── style.css              # Estilos das páginas
│   └── js/
│       ├── dados.js               # Três alimentos da consulta nutricional
│       ├── alimentos.js           # Filtro de nome e categoria
│       ├── modal.js               # Modal de detalhes da lista de alimentos
│       ├── modalIndex.js          # Busca e modal da página inicial
│       ├── cardapio.js            # Tabelas, seleção e inclusão de alimentos
│       ├── contascardapio.js      # Soma de nutrientes por célula e semana
│       └── teste.js               # Código experimental, não carregado pelas páginas
└── README.md
```

## Banco de dados planejado

`database/schema.sql` cria o banco `voce_esta_comendo_bem` e define cinco tabelas:

- `categorias`: nome e descrição das categorias.
- `alimentos`: nome, categoria, tipo, descrição e código de fonte.
- `nutrientes`: nome e unidade do nutriente.
- `composicao_nutricional`: relação entre alimento e nutriente, com valor por 100 g e restrição contra associações duplicadas.
- `medidas`: medidas caseiras e seus pesos em gramas por alimento.

O esquema ainda é inicial. `database/seed.sql` está vazio; não há conexão configurada, serviço de backend ou integração com as páginas. O arquivo `data/alimentos.csv` também está vazio.

## Pendências conhecidas

- Implementar a API e conectar interface, backend e banco de dados.
- Definir uma fonte confiável para os dados nutricionais, registrar sua origem e carregar dados reais.
- Unificar os conjuntos de alimentos usados na consulta e no montador de cardápios.
- Corrigir e completar a inclusão de alimentos nas visualizações diária e mensal.
- Implementar os cálculos e atualizações de totais diário e mensal, veredito, dados corporais e gráficos.
- Implementar as páginas de estudos e substituições. Os arquivos existentes estão vazios; alguns links do menu apontam para `substituicoes.html`, que não existe, ou para `#`.
- Adicionar persistência de cardápios, validações, tratamento de erros e testes automatizados.

## Aviso sobre informações nutricionais

Os valores do protótipo são demonstrativos e não têm fonte de referência documentada. Não devem ser usados para diagnóstico, prescrição ou orientação nutricional. Para qualquer uso real, substitua-os por dados confiáveis com fonte identificada e valide as informações com profissionais qualificados.