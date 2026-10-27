# Você Está Comendo Bem?

Protótipo de aplicação web para consultar informações nutricionais de alimentos e organizar refeições em cardápios. O projeto está em desenvolvimento e, atualmente, funciona como uma experiência front-end com dados de demonstração.

> **Estado do projeto:** as páginas e os cálculos demonstrativos rodam no navegador. O backend Python, a API e o banco MySQL ainda não estão conectados à interface. Os valores nutricionais não têm uma fonte de referência documentada e não devem ser usados para orientar decisões de saúde.

## Funcionalidades disponíveis

### Página inicial

- Apresenta o objetivo do projeto e categorias alimentares informativas.
- Permite consultar arroz branco cozido, banana prata e ovo de galinha.
- Abre os detalhes do alimento ao selecionar um nome sugerido, clicar em **Pesquisar** ou pressionar **Enter**. A busca compara o nome completo.
- Exibe energia, proteínas, carboidratos e fibras por 100 g.

### Consulta de alimentos

- Exibe os mesmos três alimentos da página inicial.
- Filtra os cards enquanto o texto é digitado e conforme a categoria selecionada.
- Abre os detalhes pelo botão **Ver detalhes**. O modal fecha pelo botão **X** ou ao clicar fora dele.
- O botão **Pesquisar** não tem uma ação própria; os filtros são aplicados durante a digitação ou a seleção da categoria.

### Montador de cardápios

- Oferece visualizações diária, semanal e mensal.
- Gera uma tabela diária com cinco refeições, uma tabela semanal com sete dias e cinco refeições por dia, ou uma estrutura mensal de quatro semanas.
- Usa um conjunto de quatro alimentos de demonstração próprio: arroz integral, feijão preto, peito de frango e salada verde. Esse conjunto é diferente dos dados da consulta de alimentos.
- Na visualização semanal, permite escolher alimento, quantidade em gramas, dia e refeição antes de adicionar o alimento à tabela.
- Calcula os valores proporcionais à quantidade informada, usando os valores do alimento por 100 g.
- Permite remover um alimento adicionado clicando sobre ele e recalcula os totais semanais de energia, proteínas, carboidratos e fibras.

**Limitações do cardápio:** a inclusão de alimentos funciona apenas na tabela semanal. As estruturas diária e mensal são exibidas, mas ainda não estão conectadas ao fluxo de inclusão. Os indicadores de totais diário e mensal, veredito, dados corporais e gráficos são espaços reservados. Os dados adicionados não são salvos e desaparecem ao recarregar ou fechar a página.

## Como executar

Não há dependências de front-end para instalar. Como o cardápio usa módulos JavaScript, sirva os arquivos por HTTP em vez de abrir as páginas diretamente com `file://`.

1. Abra um terminal na pasta raiz do projeto.
2. Inicie um servidor estático com Python:

   ```bash
   python -m http.server 5500
   ```

   No Windows, também é possível usar `py -m http.server 5500`.

3. Abra uma das páginas:

   - Início: <http://localhost:5500/frontend/index.html>
   - Alimentos: <http://localhost:5500/frontend/alimentos.html>
   - Cardápio: <http://localhost:5500/frontend/cardapio.html>

Para encerrar o servidor, pressione `Ctrl+C` no terminal em que ele está rodando.

## Tecnologias

- **HTML5** para a estrutura das páginas.
- **CSS3** para estilos e layout.
- **JavaScript** sem framework para filtros, modais, tabelas e cálculos demonstrativos.
- **Python** apenas para servir os arquivos localmente durante o desenvolvimento.
- **MySQL** previsto no esquema inicial em `database/schema.sql`, ainda sem conexão com a aplicação.

## Estrutura do projeto

```text
.
├── backend/
│   ├── app.py                     # Arquivo vazio; API ainda não implementada
│   └── requirements.txt           # Arquivo vazio; dependências Python não definidas
├── comentarios/
│   ├── comentarios.md             # Notas sobre o processo de desenvolvimento
│   └── minhaVersao.html           # Versão experimental de interface
├── data/
│   └── alimentos.csv              # Arquivo vazio, reservado para dados
├── database/
│   ├── schema.sql                 # Estrutura inicial do banco MySQL
│   └── seed.sql                   # Arquivo vazio, reservado para dados iniciais
├── frontend/
│   ├── index.html                 # Página inicial e busca
│   ├── alimentos.html             # Lista, filtros e detalhes dos alimentos
│   ├── cardapio.html              # Montador diário, semanal e mensal
│   ├── estudos.html               # Arquivo vazio; página não implementada
│   ├── substituicao.html          # Arquivo vazio; página não implementada
│   ├── css/
│   │   └── style.css              # Estilos das páginas
│   └── js/
│       ├── dados.js               # Dados da consulta de alimentos
│       ├── alimentos.js           # Filtro por nome e categoria
│       ├── modal.js               # Modal da página de alimentos
│       ├── modalIndex.js          # Busca e modal da página inicial
│       ├── cardapio.js            # Fluxo do montador e dados de demonstração
│       ├── cardapioAlimento.js    # Cartão de alimento e valores proporcionais
│       ├── cardapioSelecao.js     # Seleção de dia e refeição
│       ├── cardapioSemanal.js     # Criação da tabela semanal
│       └── contascardapio.js      # Cálculos por refeição e semana
└── README.md
```

## Dados e banco de dados

Os dados exibidos pela página inicial e pela lista de alimentos estão definidos em `frontend/js/dados.js`. O montador de cardápios mantém seus próprios quatro alimentos de demonstração em `frontend/js/cardapio.js`; os conjuntos ainda não são unificados.

O arquivo `database/schema.sql` contém um esquema inicial para MySQL, com as tabelas:

- `categorias`: categorias dos alimentos.
- `alimentos`: nome, categoria, tipo, descrição e código de fonte.
- `nutrientes`: nome e unidade de cada nutriente.
- `composicao_nutricional`: valores de nutrientes por 100 g e associação com alimentos.
- `medidas`: medidas caseiras e seus pesos em gramas por alimento.

O esquema é apenas uma proposta inicial. Não há migrações, carga inicial ou conexão entre o banco, uma API e o front-end. `database/seed.sql` e `data/alimentos.csv` estão vazios.

## Revisão do estado atual e próximos passos

- **Navegação incompleta:** os menus apontam para `substituicoes.html`, que não existe; o arquivo presente é `substituicao.html` e está vazio. `estudos.html` também está vazio, e na página inicial o link **Estudos** aponta para `#`.
- **Integração de dados pendente:** as telas usam conjuntos de demonstração separados; a API e o banco ainda não participam da aplicação.
- **Cardápios parcialmente implementados:** adicionar/remover alimentos e atualizar alguns totais funciona na visualização semanal; as visualizações diária e mensal e seus indicadores ainda não têm esse fluxo.
- **Sem persistência ou testes automatizados:** o estado do cardápio existe apenas na página aberta e o repositório não contém uma configuração de testes.
- **Conteúdo nutricional demonstrativo:** documentar e validar uma fonte confiável antes de usar os dados fora do protótipo.

## Aviso

Os valores nutricionais atuais são demonstrativos e não têm fonte de referência documentada. Este protótipo não fornece diagnóstico, prescrição ou orientação nutricional. Para qualquer uso real, use dados confiáveis com a origem identificada e valide as informações com profissionais qualificados.
