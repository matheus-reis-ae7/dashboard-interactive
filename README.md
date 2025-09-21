# 📊 Dashboard Interativo - Loja de Móveis

## 🎯 Visão Geral

Este é um **dashboard interativo avançado** desenvolvido para gestão completa de uma loja de móveis, oferecendo visualizações dinâmicas e análises detalhadas dos dados de negócio. O projeto foi construído como um **MVP/protótipo** demonstrativo para apresentar capacidades de gestão empresarial através de gráficos interativos e insights automatizados.

### ✨ Características Principais

- 📈 **Gráficos Dinâmicos**: Visualizações interativas com Chart.js
- 🎨 **Design Moderno**: Interface elegante com Tailwind CSS
- 🌓 **Dark/Light Mode**: Alternância de temas
- 📱 **Responsivo**: Funciona perfeitamente em todos os dispositivos
- 🚀 **Performance**: Construído com Vite para máxima velocidade
- 📊 **6 Fontes de Dados**: Vendas, produtos, despesas, impostos, funcionários e clientes
- 🤖 **Insights Automáticos**: Engine inteligente de análise de dados
- 💾 **Cache Local**: Dados persistem no navegador

## 🛠️ Stack Tecnológica

### Frontend
- **React 18** - Biblioteca UI
- **TypeScript** - Type safety
- **Vite** - Build tool moderno
- **Tailwind CSS** - Styling e responsividade

### Visualização de Dados
- **Chart.js 4** - Gráficos interativos
- **React-ChartJS-2** - Integração React + Chart.js
- **PapaParse** - Parser de CSV

### Utilitários
- **date-fns** - Manipulação de datas
- **Lucide React** - Ícones modernos

## 📋 Estrutura dos Dados

O dashboard trabalha com **6 conjuntos de dados** mockup representando um ano completo (2024):

### 1. 📈 Vendas (`sales.csv`)
- Vendas por produto, categoria, região
- Faturamento mensal e sazonal
- Análise de produtos mais vendidos

### 2. 📦 Produtos (`products.csv`) 
- Estoque, fornecedores, custos
- Margem de lucro por categoria
- Controle de inventário

### 3. 💸 Despesas (`expenses.csv`)
- Controle de custos operacionais
- Categorização por tipo (fixo, variável)
- Comparação com faturamento

### 4. 🧾 Impostos (`taxes.csv`)
- ICMS, PIS, COFINS, ISS, IRPJ, CSLL
- Carga tributária mensal
- Simulação fiscal

### 5. 👥 Funcionários (`employees.csv`)
- Folha de pagamento
- Análise de custos por funcionário
- % da folha sobre faturamento

### 6. 🏢 Clientes (`customers.csv`)
- Lifetime value
- Análise regional
- Fidelidade e ticket médio

## 🚀 Como Executar o Projeto

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn

### Instalação

```bash
# 1. Clone ou baixe o projeto
cd dashboard-loja-moveis

# 2. Instale as dependências
npm install

# 3. Execute o servidor de desenvolvimento
npm run dev

# 4. Abra no navegador
# O projeto estará disponível em http://localhost:3000
```

### Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build
npm run preview

# Lint do código
npm run lint
```

## 📁 Estrutura do Projeto

```
dashboard-loja-moveis/
├── public/
│   └── mockdata/           # Arquivos CSV com dados mockup
│       ├── sales.csv
│       ├── products.csv
│       ├── expenses.csv
│       ├── taxes.csv
│       ├── employees.csv
│       └── customers.csv
├── src/
│   ├── components/         # Componentes React
│   │   ├── Charts/         # Gráficos Chart.js
│   │   ├── KPICards/       # Cards de KPIs
│   │   ├── Layout/         # Layout principal
│   │   ├── DataLoader/     # Carregador de dados
│   │   ├── TablePreview/   # Visualização de tabelas
│   │   └── Insights/       # Insights automáticos
│   ├── context/           # Context API
│   ├── hooks/             # Hooks customizados
│   ├── lib/               # Utilitários
│   │   ├── parser.ts      # Parser CSV
│   │   ├── utils.ts       # Funções auxiliares
│   │   └── insightsEngine.ts # Engine de insights
│   └── types/             # Tipos TypeScript
├── docs/                  # Documentação
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── README.md
```

## 🎨 Funcionalidades do Dashboard

### 📊 Gráficos Interativos
- **Linha**: Faturamento mensal, tendências
- **Barras**: Produtos mais vendidos, categorias
- **Pizza**: Distribuição de despesas, regiões
- **Área**: Margem de lucro, evolução

### 🎯 KPIs Principais
- Receita bruta vs líquida
- Margem de lucro
- Ticket médio
- Crescimento mensal
- Carga tributária
- Custo da folha

### 🔍 Insights Automáticos
- Melhores e piores meses
- Produtos em falta
- Alertas de margem baixa
- Análise regional
- Eficiência operacional

### 🎛️ Filtros Dinâmicos
- Por período (mês/ano)
- Por categoria de produto
- Por região
- Por tipo de despesa

## 🌐 Deploy

### Vercel (Recomendado)
```bash
# 1. Build do projeto
npm run build

# 2. Deploy no Vercel
npx vercel --prod
```

### Netlify
```bash
# 1. Build
npm run build

# 2. Deploy da pasta dist/
# Arraste a pasta dist/ para o Netlify
```

## 💡 Casos de Uso

### 🎯 Para Empresas
- **Gestão Financeira**: Controle completo de receitas e despesas
- **Análise de Produtos**: Identificação de best-sellers
- **Otimização Fiscal**: Planejamento tributário
- **Gestão de Pessoas**: Controle de folha de pagamento

### 🚀 Para Apresentações
- **Demonstração Tecnológica**: Stack moderna e responsiva  
- **Prova de Conceito**: Capacidades de dashboard empresarial
- **Portfolio**: Exemplo de projeto completo
- **Vendas B2B**: Ferramenta para conquistar clientes

## 🔧 Customização

### Adicionando Novos Dados
1. Crie arquivos CSV em `public/mockdata/`
2. Defina tipos em `src/types/index.ts`
3. Atualize parser em `src/lib/parser.ts`
4. Adicione visualizações nos componentes

### Personalizando Cores
Edite `tailwind.config.js` para alterar paleta de cores:

```javascript
theme: {
  extend: {
    colors: {
      primary: { /* sua cor primária */ },
      secondary: { /* sua cor secundária */ }
    }
  }
}
```

### Adicionando Gráficos
Crie componentes em `src/components/Charts/` usando Chart.js

## 🤝 Contribuição

Este é um projeto demonstrativo, mas contribuições são bem-vindas:

1. Fork do projeto
2. Crie uma branch feature
3. Commit suas alterações  
4. Push para a branch
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob licença MIT. Veja `LICENSE` para mais detalhes.

## 👨‍💻 Autor

Desenvolvido com ❤️ para demonstrar capacidades avançadas de dashboard empresarial.

---

**🎯 Objetivo**: Este dashboard representa a evolução da gestão empresarial digital, combinando dados reais com visualizações interativas para tomada de decisões inteligentes.

**✨ Diferencial**: Interface moderna, insights automáticos e análises profundas em uma solução single-page responsiva e performática.