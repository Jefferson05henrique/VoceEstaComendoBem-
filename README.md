# Você Está Comendo Bem?

Aplicação web educativa para consulta de alimentos, comparação nutricional, substituições alimentares, montagem de cardápios e acompanhamento pessoal. O projeto utiliza dados da Tabela Brasileira de Composição de Alimentos (TACO) diretamente no navegador e foi desenvolvido como uma aplicação front-end estática.

> **Estado atual:** o projeto já possui páginas, buscas, filtros, modais, persistência local e cardápios funcionais. Backend, banco de dados e API ainda não estão integrados à interface. O acompanhamento de peso é uma referência educativa para adultos e não substitui avaliação médica ou nutricional.

## Objetivo central

O objetivo do projeto é ajudar o usuário a compreender melhor os alimentos que consome e a organizar refeições de forma mais consciente.

O sistema oferece:

- Consulta da composição nutricional de alimentos da TACO.
- Filtros por categoria, nome, substância bioativa e nutrientes.
- Comparação de porções e substituições alimentares.
- Montagem de cardápios diário, semanal e mensal.
- Cálculo proporcional dos nutrientes pela quantidade em gramas.
- Salvamento local de cardápios e dados pessoais.
- Exportação de dados e preparação de impressão/PDF.
- Compartilhamento de cardápios por celular ou área de transferência.

Os dados são aproximados e a aplicação possui avisos constantes informando que não substitui um nutricionista.

## Funcionalidades atuais

### Página inicial — `frontend/index.html`

- Apresenta o projeto e o objetivo da aplicação.
- Exibe categorias de alimentos com seus itens.
- Exibe cardápios padrão por objetivo:
  - Equilíbrio;
  - Mais leve;
  - Ganho de massa;
  - Vegetariano.
- Permite abrir o conteúdo de uma categoria em uma janela modal.
- Permite visualizar e compartilhar cardápios padrão.
- Permite enviar o cardápio para impressão ou salvar como PDF pela opção **Salvar como PDF** do navegador.
- Mantém cabeçalho e rodapé compartilhados em todas as páginas por meio de `base.js` e `layout.js`.

### Página de alimentos — `frontend/alimentos.html`

- Pesquisa alimentos da TACO pelo nome.
- Sugere até oito alimentos enquanto o usuário digita.
- Filtra por categoria e substância bioativa ou enzima.
- Filtra por qualquer um dos 27 nutrientes cadastrados.
- Permite condições de no mínimo ou no máximo.
- Permite informar o valor em unidade ou como percentual do valor diário (VD).
- Inclui atalhos rápidos, como proteína mínima, fibra mínima, sódio máximo e energia máxima.
- Permite visualizar valores por 100 g ou por uma porção sugerida.
- Permite ordenar os resultados pelo nutriente escolhido.
- Exibe os principais nutrientes em cartões.
- Abre uma janela detalhada com grupos nutricionais expansíveis.
- Permite mudar a porção dentro da janela sem perder quais grupos estavam abertos.
- Permite marcar um alimento como favorito.
- Guarda os oito últimos alimentos vistos no histórico.
- Abre automaticamente um alimento quando recebe o parâmetro `?alimento=` na URL.

### Montador de cardápios — `frontend/cardapio.html`

- Permite alternar entre os períodos diário, semanal e mensal.
- Monta o cardápio com café da manhã, almoço, lanche, jantar e ceia.
- Pesquisa alimentos em tempo real e apresenta sugestões da TACO.
- Permite informar a quantidade em gramas.
- Permite selecionar dias e refeições na janela de inclusão.
- Permite incluir um alimento em várias combinações de dia e refeição.
- Permite remover um alimento diretamente pela tabela.
- Calcula energia, proteína, carboidratos, gorduras, fibras, cálcio, ferro e sódio.
- Exibe média por dia preenchido nos períodos semanal e mensal.
- Permite salvar o cardápio atual no navegador.
- Permite abrir ou excluir cardápios previamente salvos.
- Permite limpar todo o cardápio do período aberto.
- Permite baixar o cardápio pela impressão do navegador.
- Permite compartilhar pelo Web Share ou copiar o texto para a área de transferência.

No modo diário, o dia é representado como `Hoje`. O modo semanal contém os sete dias da semana e o modo mensal cria 30 dias numerados.

### Substituições — `frontend/substituicao.html`

- Exibe substituições alimentares comuns.
- Considera substituições de frutas pela safra do mês atual.
- Permite fixar um mês durante o desenvolvimento usando `MES_FIXO`.
- Permite clicar em uma substituição padrão e abrir o comparador preenchido.
- Compara duas porções em relação a energia, proteína, carboidratos, gorduras, gordura saturada, fibra, sódio, colesterol, cálcio, ferro, potássio e vitamina C.
- Calcula automaticamente uma porção do alimento novo com calorias equivalentes ao alimento original.
- Exibe prós, contras, aumentos, diminuições e valores iguais ou sem dado.
- Mostra quais valores são favoráveis ou desfavoráveis de acordo com o objetivo básico da comparação.

A classificação é educativa e não determina que uma substituição seja adequada para todos os objetivos e condições de saúde.

### Minha conta — `frontend/estudos.html`

Apesar do nome do arquivo continuar `estudos.html`, o menu apresenta esta página como **Minha conta**.

- Exibe nome, objetivo, favoritos e quantidade de cardápios salvos.
- Permite salvar nome e objetivo pessoal.
- Permite registrar preferências: lactose, glúten, frutos do mar e amendoim.
- Permite consentir o armazenamento local de peso e altura.
- Calcula o IMC de adultos com as últimas medidas registradas.
- Exibe faixa aproximada de referência conforme critérios gerais da OMS.
- Desenha um gráfico de evolução do peso em SVG, sem biblioteca gráfica.
- Permite remover registros de peso individualmente.
- Exibe favoritos, histórico recente e cardápios salvos.
- Permite exportar todos os dados em JSON.
- Permite apagar todos os dados locais da aplicação.

Os dados são armazenados no `localStorage` deste navegador. Não há login nem servidor nesta versão.

## Base nutricional

### Tabela TACO

O arquivo `frontend/js/taco.js` contém o conjunto principal de dados. A constante `TACO` representa alimentos da Tabela Brasileira de Composição de Alimentos, 4ª edição, com valores aproximados por 100 g.

Cada linha segue a estrutura:

```text
[nome, categoria, energia, proteínas, carboidratos, gorduras totais, fibras,
 outros valores nutricionais da TACO]
```

O arquivo `frontend/js/alimentos.js` converte essas posições em rótulos comprensíveis e em unidades como kcal, g, mg e µg.

Comportamentos importantes dos dados:

- Valores ausentes são representados como `null` ou não possuem dado na fonte.
- A sigla `Tr` representa traço e é tratada como zero nos cálculos.
- Todos os cálculos proporcionais são feitos pela fórmula `valor_por_100g × gramas ÷ 100`.
- A presença de substâncias bioativas é informativa; a TACO não fornece valores medidos dessas substâncias na maior parte dos casos.

Os valores não devem ser usados como receita clínica ou prescrição individual.

## Tecnologias

### Utilizadas

- **HTML5:** estrutura das páginas, formulários, tabelas, diálogos e seções.
- **CSS3:** tema visual, Flexbox, Grid, responsividade, estados visuais e impressão.
- **JavaScript puro:** manipulação do DOM, eventos, cálculos e persistência local.
- **SVG:** gráfico da evolução de peso na área Minha conta.
- **Web APIs:** `localStorage`, `dialog`, `navigator.share`, área de transferência, impressão e `window.print()`.
- **Python `http.server`:** servidor estático opcional para executar o projeto localmente.
- **MySQL:** esquema inicial definido, mas ainda não conectado à aplicação.

### Não utilizadas nesta versão

- React, Vue, Angular ou outro framework JavaScript.
- Node.js ou processo de build.
- TypeScript.
- Biblioteca de gráficos.
- Biblioteca de componentes ou framework CSS.
- API REST ou framework web Python.
- ORM ou driver Python de banco de dados.
- Testes automatizados.
- Sistemas de login ou autenticação.

Não existe `package.json`, portanto não é necessário executar `npm install`.

## Como executar

O projeto pode ser servido por HTTP na pasta raiz:

```bash
python -m http.server 5500
```

No Windows, também pode ser usado:

```powershell
py -m http.server 5500
```

Depois, acesse:

- [Página inicial](http://localhost:5500/frontend/index.html)
- [Alimentos](http://localhost:5500/frontend/alimentos.html)
- [Cardápio](http://localhost:5500/frontend/cardapio.html)
- [Substituições](http://localhost:5500/frontend/substituicao.html)
- [Minha conta](http://localhost:5500/frontend/estudos.html)

Pressione `Ctrl+C` no terminal para encerrar o servidor.

O uso de servidor HTTP é recomendado principalmente por consistência no carregamento dos arquivos JavaScript e no comportamento de módulos, navegação e parâmetros da URL.

## Estrutura do projeto

```text
VoceEstaComendoBem/
├── backend/
│   ├── app.py                 # Reservado para API; atualmente vazio
│   └── requirements.txt       # Reservado para dependências Python; vazio
├── comentarios/
│   ├── comentarios.md         # Notas pessoais sobre o desenvolvimento
│   └── minhaVersao.html       # Versão experimental anterior
├── data/
│   └── alimentos.csv          # Arquivo reservado; atualmente vazio
├── database/
│   ├── schema.sql             # Modelo inicial do banco MySQL
│   └── seed.sql               # Dados iniciais; atualmente vazio
├── frontend/
│   ├── index.html             # Página inicial, categorias e cardápios padrão
│   ├── alimentos.html         # Consulta, filtros e detalhes nutricionais
│   ├── cardapio.html          # Montador de cardápios
│   ├── substituicao.html      # Comparação e substituições
│   ├── estudos.html           # Área pessoal, evolução e LGPD
│   ├── css/
│   │   └── style.css          # Variáveis, tema, layout e responsividade
│   └── js/
│       ├── layout.js          # Gera cabeçalho, navegação e rodapé
│       ├── base.js            # Versão alternativa/antiga de layout
│       ├── taco.js            # Dados TACO por 100 g
│       ├── inicio.js          # Categorias e cardápios padrão da página inicial
│       ├── alimentos.js       # Filtros, ordenação, modais e favoritos
│       ├── cardapio.js        # Montagem, cálculo, persistência e compartilhamento
│       ├── substituicao.js    # Comparação e frutas da safra
│       ├── conta.js           # Perfil, IMC, peso, listas e LGPD
│       ├── dados.js           # Dados antigos da primeira versão
│       ├── modalIndex.js      # Modal antigo da página inicial
│       └── modal.js           # Modal antigo da página de alimentos
└── README.md
```

## Ligações entre arquivos

### Layout compartilhado

- `layout.js` preenche os elementos vazios `<header>` e `<footer>` de todas as páginas novas.
- A constante `PAGINAS` define início, alimentos, cardápio, substituições e minha conta.
- A página atual recebe a classe `ativa` no link correspondente.
- `base.js` contém uma versão anterior de construção de cabeçalho e rodapé e não é usado pelas páginas mais novas.

### Página inicial

- `index.html` carrega `layout.js`, `base.js` e `inicio.js`.
- `inicio.js` depende de `base.js`, que contém `BASE` e `CARDAPIOS`.
- `inicio.js` usa `<dialog id="janela">` para categorias e cardápios padrão.
- `window.print()` envia o cardápio da área `#impressao` para impressão/PDF.

### Alimentos

- `alimentos.html` carrega `layout.js`, `taco.js` e `alimentos.js`.
- `taco.js` fornece o array global `TACO`.
- `alimentos.js` cria filtros, cartões, detalhes, favoritos e histórico.
- Os links da área pessoal usam `alimentos.html?alimento=Nome` e reabrem o alimento no modal.

### Cardápio

- `cardapio.html` carrega `layout.js`, `taco.js` e `cardapio.js`.
- `cardapio.js` usa o array `TACO` para pesquisar e calcular nutrientes.
- A tabela recebe itens por dia e refeição.
- Os rascunhos são gravados em `cardapios-v1`.
- As cópias nomeadas são gravadas em `cardapios-salvos`.
- Tanto a tabela quanto os totais são recriados com base no estado em memória.

### Substituições

- `substituicao.html` carrega `layout.js`, `taco.js` e `substituicao.js`.
- `substituicao.js` encontra cada nome da substituição dentro de `TACO`.
- O comparador calcula cada nutriente das listas `NUT` e `comparar()`.
- As frutas de safra são escolhidas pelo mês atual ou pela constante `MES_FIXO`.

### Minha conta

- `estudos.html` carrega `layout.js` e `conta.js`.
- `conta.js` usa `localStorage` para perfil, pesos, favoritos, histórico e cardápios.
- `favoritos` e `historico` são escritos pela página de alimentos.
- `cardapios-salvos` é escrito pela página de cardápio.
- O gráfico é construído como uma linha SVG sem nenhuma biblioteca externa.

## Funções JavaScript importantes

### Dados e constantes principais

- `TACO` — conjunto completo de alimentos e nutrientes por 100 g.
- `N` — nomes, unidades e percentuais de referência dos nutrientes exibidos na página de alimentos.
- `NUTRIENTES` — nutrientes calculados pelo cardápio.
- `REFEICOES` — lista das cinco refeições disponíveis.
- `PERIODOS` — períodos diário, semanal e mensal e os respectivos dias.
- `PADROES` — substituições comuns predefinidas.
- `SAFRA` — frutas sugeridas por mês.
- `CHAVES` — chaves locais exportadas pela área Minha conta.

### Página de alimentos

- `normal()` — remove acentos e converte textos para comparação.
- `combina()` — permite pesquisa por todas as palavras digitadas.
- `porcao()` — devolve a porção padrão da categoria.
- `valor()` — calcula o nutriente proporcional aos gramas.
- `passa()` — valida busca, categoria, substância e filtros ativos.
- `desenhar()` — filtra, ordena e renderiza os cartões.
- `linha()` — monta um nutriente, barra percentual e VD.
- `detalhes()` — cria a janela completa do alimento.
- `favoritar()` — adiciona ou remove o alimento dos favoritos.
- `abrir()` — mostra os detalhes e atualiza o histórico.
- `adicionar()` — inclui um filtro de nutriente.

### Página de cardápio

- `somar()` — soma os nutrientes de uma lista de itens.
- `tabela()` — cria a estrutura HTML do período atual.
- `totais()` — calcula totais e médias por dia preenchido.
- `desenhar()` — atualiza tabela, resultados e cardápios salvos.
- `sugerir()` — procura alimentos no TACO e monta sugestões.
- `abrirModal()` — abre o modal e prepara dias, refeições e quantidade.
- `confirmar()` — inclui o alimento em todas as seleções válidas.
- `guardar()` — salva uma cópia nomeada no `localStorage`.
- `baixarPdf()` — monta uma área temporária e chama a impressão.
- `compartilhar()` — usa Web Share ou copia o texto.
- `atualizar()` — grava o rascunho atual e redesenha a página.

### Substituições

- `buscar()` — encontra um alimento pelo nome exato no TACO.
- `valor()` — calcula o valor de um nutriente proporcional à porção.
- `comparar()` — diferencia os dois lados de uma substituição.
- `cartao()` — cria o resumo visual de uma substituição.
- `mostrar()` — monta os dois lados e os blocos de comparação completa.
- `igualar()` — ajusta a porção da opção nova para calorias equivalentes.

### Minha conta

- `ler()` e `gravar()` — encapsulam leitura e escrita no `localStorage`.
- `imc()` — calcula o IMC com peso e altura mais recentes.
- `grafico()` — transforma os registros em SVG.
- `lista()` — desenha uma lista removível.
- `registrar()` — valida consentimento, altura, peso e data.
- `preferencias()` — salva nome, objetivo e restrições.
- `exportar()` — gera o arquivo `meus-dados.json`.
- `desenhar()` — atualiza indicadores e todas as listas da página.

## Tags e atributos HTML importantes

- `<header>` e `<nav>` — cabeçalho e navegação compartilhados.
- `<main>` e `<section>` — estrutura do conteúdo principal.
- `<aside>` — painel lateral de filtros dos alimentos.
- `<dialog>` — modal para detalhes, categorias e cardápios padrão.
- `<input>`, `<select>` e `<datalist>` — busca, filtros, porções e sugestões.
- `<table>`, `<thead>`, `<tbody>`, `<tr>`, `<th>` e `<td>` — cardápios em forma de tabela.
- `<details>` e `<summary>` — grupos nutricionais expansíveis.
- `<button>` — filtros, atalhos, inclusão, remoção e exportação.
- `<canvas>` não está em uso atualmente; o gráfico de peso é SVG.
- `<svg>`, `<polyline>`, `<circle>` e `<text>` — desenho do gráfico de evolução.
- `<footer>` — rodapé compartilhado com navegação e informações de contato.

### Atributos relevantes

- `id` — conecta elementos JavaScript a partes específicas da página.
- `class` — aplica estilos compartilhados e estados como `.ativo`, `.selecionado` e `.aviso`.
- `data-id` — associa cartões e sugestões a um índice da TACO.
- `data-periodo` — alterna os tipos de cardápio.
- `data-dia` e `data-refeicao` — selecionam posição do alimento no cardápio.
- `data-uid` — identifica cada alimento inserido na tabela para remoção.
- `data-lista` e `data-i` — identificam substituições padrão ou da safra.
- `autocomplete="off"` — evita sugestões estranhas em campos personalizados.
- `aria-label` — melhora a descrição de controles sem texto visual.
- `type="module"` não é usado: os scripts são carregados normalmente na página.

## CSS

O arquivo `frontend/css/style.css` concentra o projeto visual.

Principais recursos:

- Variáveis de tema em `:root`.
- Cores compartilhadas e reset global.
- Cabeçalho, navegação e rodapé.
- Páginas de hero, categorias e cartões.
- Layouts com Flexbox e Grid.
- Modais e diálogos.
- Tabelas de cardápios.
- Botões, chips, atalhos e feedback visual.
- Área de perfil e evolução.
- Ajustes responsivos para telas menores.
- Estilos específicos para impressão e geração de PDF.

## Persistência no navegador

Chaves atuais do `localStorage`:

- `perfil` — nome, objetivo, restrições, altura e consentimento.
- `pesos` — registros de peso com data.
- `favoritos` — nomes marcados como favoritos.
- `historico` — últimos alimentos vistos.
- `cardapios-v1` — rascunho dos três períodos.
- `cardapios-salvos` — cópias nomeadas dos cardápios.

A limpeza de todos esses dados está disponível no botão **Apagar tudo** da página Minha conta.

## Banco de dados

`database/schema.sql` cria o banco `voce_esta_comendo_bem` e contém as tabelas:

- `categorias` — nome e descrição da categoria.
- `alimentos` — nome, categoria, tipo, descrição e código de fonte.
- `nutrientes` — nome e unidade do nutriente.
- `composicao_nutricional` — valor por 100 g de um nutriente.
- `medidas` — medida caseira e peso em gramas.

Relacionamentos:

- `alimentos.categoria_id` → `categorias.id`.
- `composicao_nutricional.alimento_id` → `alimentos.id`.
- `composicao_nutricional.nutriente_id` → `nutrientes.id`.
- `medidas.alimento_id` → `alimentos.id`.

A restrição `UNIQUE (alimento_id, nutriente_id)` impede duplicidade de nutriente para um mesmo alimento.

Neste momento:

- `backend/app.py` está vazio.
- `backend/requirements.txt` está vazio.
- `database/seed.sql` está vazio.
- `data/alimentos.csv` está vazio.
- Não há migração, API ou conexão ativa com MySQL.

## Comentários existentes no código

- `taco.js` documenta que os valores correspondem à TACO e são por 100 g.
- `layout.js` explica que a navegação e o rodapé podem ser editados em um único arquivo.
- `inicio.js` explica cálculo do dia, composição dos cardápios, compartilhamento e impressão.
- `alimentos.js` marca a relação entre posições da TACO, porções, filtros e valores diários.
- `cardapio.js` separa dados, cálculo, tabela, sugestões, modal e persistência em blocos comentados.
- `substituicao.js` explica safra, classificação dos nutrientes, prós, contras e equivalência calórica.
- `conta.js` destaca LGPD, proteção de texto, cálculo do IMC, gráfico e remoção de dados.
- `schema.sql` identifica tabelas, chaves e valores por 100 g.
- `comentarios/comentarios.md` registra observações pessoais do processo de desenvolvimento.

O projeto contém comentários educativos e técnicos que ajudam a localizar cada parte da lógica. Parte dos comentários antigos representa o processo de aprendizagem do autor, não documentação da implementação atual.

## Estado atual e limitações

- Não há backend ou API ativa.
- Os dados nutricionais são carregados por JavaScript no navegador.
- Não existe banco de dados conectado.
- Não existe sistema real de login.
- O perfil e os cardápios não são sincronizados entre dispositivos.
- O esquema MySQL é apenas uma base preparada para integração futura.
- `data/alimentos.csv` e `database/seed.sql` ainda não estão preenchidos.
- O gráfico não considera músculos, gestação ou outras condições especiais.
- Os dados da TACO foram integrados diretamente ao front-end e podem ser ampliados ou revisados.
- Algumas referências visuais podem exigir ajuste; os arquivos antigos `dados.js` e `modalIndex.js` não são necessários para a versão principal da página inicial.

## Próximos passos recomendados

1. Criar uma API Python para servir os dados da TACO.
2. Migrar os dados para MySQL ou outro banco relacional.
3. Preencher `database/seed.sql` e validar os registros.
4. Conectar perfil, peso e cardápios ao banco.
5. Implementar autenticação e contas reais.
6. Substituir dados locais da TACO pela API depois da migração.
7. Criar testes unitários para cálculo proporcional, filtros e substituições.
8. Revisar acessibilidade, contraste e navegação por teclado.
9. Validar todas as referências nutricionais com profissionais e fontes oficiais.
10. Implementar sincronização entre dispositivos e proteção adequada dos dados pessoais.

## Aviso nutricional e de privacidade

A aplicação fornece informações educativas aproximadas. Não fornece diagnóstico, prescrição, plano alimentar individual ou orientação clínica.

Os dados pessoais desta versão permanecem no navegador e podem ser baixados ou apagados pela página Minha conta. Não são enviados automaticamente para um servidor.
