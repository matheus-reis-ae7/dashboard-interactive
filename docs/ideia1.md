

Objetivo: construir uma interface front-end com a visualização completa de todos os dados de uma LOJA DE MÓVEIS.

Este projeto será apenas o front-end em React, TypeScript, CSS e Vite. Simples e leve para fazer deploy no vercel.

Iremos utilizar o charts js de forma avançada para os gráficos.

Iremos usar as seguintes tabelas com DADOS MOCKUP, por mês para todo o ano de 2024

Design moderno, bonito e intuitivo!

// -------------------- //

Tabelas de gestão que iremos visualizar no FRONT-END COM GRÁFICOS DINÂMICOS

1. Vendas (sales.csv)

id, date, product, category, quantity, unit_price, total, customer_region
📊 Usado para: faturamento, produtos mais vendidos, sazonalidade, mapa de vendas.

2. Produtos (products.csv)

id, name, category, supplier, cost_price, stock_quantity
📊 Usado para: margem de lucro por produto, estoque, fornecedores principais.

3. Despesas (expenses.csv)

id, date, expense_type, category, amount, description
📊 Ex.: aluguel, energia, marketing, logística, salários.
📊 Usado para: controle de custos, pizza de despesas, comparação com vendas.

4. Impostos (taxes.csv)

id, date, tax_type, base_value, tax_rate, tax_amount
📊 Ex.: ICMS, ISS, IRPJ.
📊 Usado para: simulação de carga tributária, cálculo de receita líquida.

5. Funcionários (employees.csv)

id, name, role, salary, bonus, hire_date
📊 Usado para: folha de pagamento, custo por funcionário, % da folha sobre faturamento.

6. Clientes (customers.csv) (extra, se quiser)

id, name, region, purchase_count, lifetime_value
📊 Usado para: fidelidade, região que mais compra, ticket médio.

🔑 Resumo prático:

Essenciais: sales, expenses, taxes

Valor extra: products, employees, customers

Total: 5–6 tabelas → suficientes para mostrar gestão financeira + vendas + insights reais.


/ --------------------- /

Base de Dados mockup para o ano de 2024, separados por dia/mês e assim o usuário terá uma visão detalhada dos melhores meses, melhores clientes etc.

Tudo será como um painel "single page".

Este será um protótipo / MVP poderoso, onde irei apresentar para diferentes empresas e oferecer essa ideia de GESTÃO AVANÇADA E DETALHADA COM GRÁFICOS INTERATIVOS E REAIS!


// ---------------------- // 


PASSO 1 – Criar estrutura inicial de pastas e arquivos

Crie as pastas:

/public
/public/mockdata
/src
/src/components
/src/components/KPIcards
/src/components/Charts
/src/components/DataLoader
/src/components/TablePreview
/src/components/Insights
/src/hooks
/src/lib


Crie os arquivos:

/src/App.tsx
/src/main.tsx
/src/hooks/useLocalStorage.ts
/src/lib/parser.ts
/src/lib/insightsEngine.ts
/src/lib/serializer.ts
/src/index.css
/public/mockdata/sales.csv
/public/mockdata/expenses.csv
/public/mockdata/taxes.csv
/public/mockdata/products.csv
/public/mockdata/employees.csv
/public/mockdata/customers.csv
README.md


Objetivo: preparar o ambiente, pastas e arquivos básicos para o front-end e os dados mockup.

PASSO 2 – Configurar projeto e dependências

Instale: React, TypeScript, Vite, Tailwind CSS, Chart.js, React-Chartjs-2, PapaParse.

Configure Tailwind com dark/light mode no index.css.

Objetivo: ter o projeto pronto para estilização e gráficos interativos.

PASSO 3 – Criar arquivos CSV mockup iniciais

Em /public/mockdata/ crie arquivos: sales.csv, expenses.csv, taxes.csv, products.csv, employees.csv, customers.csv.

Cada CSV deve ter 10 linhas iniciais de exemplo com dados coerentes de loja de móveis 2024 (datas, valores, produtos, categorias).

Objetivo: ter dados para carregar e testar visualizações iniciais no front-end.

PASSO 4 – Criar parser CSV

Em /src/lib/parser.ts, crie funções para:

Carregar CSV via PapaParse.

Converter datas (YYYY-MM-DD) e números (unit_price, amount, tax_amount).

Objetivo: normalizar dados para usar nos gráficos e KPIs.

PASSO 5 – Criar hook de LocalStorage

Em /src/hooks/useLocalStorage.ts, crie useLocalStorage para salvar dados carregados no navegador.

Objetivo: manter estado persistente durante testes sem backend.

PASSO 6 – Criar DataLoader

Em /src/components/DataLoader/index.tsx, crie componente que:

Carrega todos os CSVs via parser.ts.

Salva no estado global ou context para uso pelos gráficos e KPIs.

Objetivo: centralizar os dados mockup carregados para todos os componentes.

PASSO 7 – Criar layout base da página

Em App.tsx:

Header com título da loja e ano.

Barra lateral com filtros: mês/ano, categoria de produto, região do cliente.

Área principal: gráficos, KPIs e tabelas.

Objetivo: layout único “single page” pronto para exibir informações dinâmicas.

PASSO 8 – Criar KPIs principais

Em /src/components/KPIcards/, criar componente mostrando:

Receita bruta, despesas totais, impostos, lucro líquido.

Objetivo: permitir visão rápida da saúde financeira da loja.

PASSO 9 – Criar gráficos de vendas

Em /src/components/Charts/, crie:

Gráfico de linha: faturamento mês a mês.

Gráfico de barras: produtos mais vendidos.

Objetivo: visualizar receita, sazonalidade e produtos de destaque.

PASSO 10 – Criar gráficos de despesas e impostos

Gráfico pizza de despesas por categoria.

Linha mostrando impostos mensais ao longo do ano.

Objetivo: identificar áreas de gasto e carga tributária.

PASSO 11 – Criar visualização de funcionários

Componente tabela + gráfico de custo da folha por mês.

Objetivo: mostrar quanto cada funcionário/cargo impacta no custo mensal da empresa.

PASSO 12 – Criar visualização de clientes

Tabela com top 10 clientes, ticket médio, compras totais.

Gráfico de regiões de compra (mapa ou barras).

Objetivo: insights sobre fidelidade e localização de clientes.

PASSO 13 – Criar motor de insights automáticos

Em /src/lib/insightsEngine.ts, criar funções que:

Identificam top produtos, variação mensal de receita e despesas.

Detectam outliers e geram frases de insight.

Objetivo: fornecer valor extra ao usuário sem precisar interpretar tabelas.

PASSO 14 – Criar TablePreview

Componente para exibir dados brutos carregados de cada CSV em tabela.

Objetivo: permitir drill-down e conferência dos dados mockup.

PASSO 15 – Ajustes finais e README

Aplicar dark/light mode, responsividade, hover nos gráficos.

Criar README.md explicando objetivo do projeto, stack e como rodar localmente.

Objetivo: deixar projeto apresentável, pronto para deploy no Vercel e avaliação por clientes.