// Tipos para os dados da loja de móveis

export interface Sale {
  id: string
  date: string
  product: string
  category: string
  quantity: number
  unit_price: number
  total: number
  customer_region: string
}

export interface Product {
  id: string
  name: string
  category: string
  supplier: string
  cost_price: number
  stock_quantity: number
}

export interface Expense {
  id: string
  date: string
  expense_type: string
  category: string
  amount: number
  description: string
}

export interface Tax {
  id: string
  date: string
  tax_type: string
  base_value: number
  tax_rate: number
  tax_amount: number
}

export interface Employee {
  id: string
  name: string
  role: string
  salary: number
  bonus: number
  hire_date: string
}

export interface Customer {
  id: string
  name: string
  region: string
  purchase_count: number
  lifetime_value: number
}

// Tipos agregados para KPIs e relatórios
export interface MonthlyData {
  month: string
  revenue: number
  expenses: number
  taxes: number
  profit: number
  sales_count: number
}

export interface CategoryData {
  category: string
  revenue: number
  quantity: number
  profit_margin: number
}

export interface RegionData {
  region: string
  revenue: number
  customers: number
  avg_ticket: number
}

export interface KPIData {
  total_revenue: number
  total_expenses: number
  total_taxes: number
  net_profit: number
  profit_margin: number
  avg_ticket: number
  total_sales: number
  active_customers: number
  top_selling_category: string
  growth_rate: number
  // Novos KPIs
  operational_cost: number
  marketing_cost: number
  customer_acquisition_cost: number
  avg_sale_value: number
  conversion_rate: number
  repeat_purchase_rate: number
  inventory_turnover: number
  return_on_investment: number
}

// Tipos para filtros
export interface FilterState {
  dateRange: {
    start: string
    end: string
  }
  periodFilter: string // 'todos', 'janeiro', 'fevereiro', 'trimestre1', etc.
  categories: string[]
  regions: string[]
  products: string[]
}

// Tipos para contexto de dados
export interface DataContextType {
  sales: Sale[]
  products: Product[]
  expenses: Expense[]
  taxes: Tax[]
  employees: Employee[]
  customers: Customer[]
  isLoading: boolean
  error: string | null
  filters: FilterState
  kpis: KPIData
  monthlyData: MonthlyData[]
  categoryData: CategoryData[]
  regionData: RegionData[]
  updateFilters: (filters: Partial<FilterState>) => void
  refreshData: () => Promise<void>
}

// Tipos para temas
export interface ThemeContextType {
  isDark: boolean
  toggleTheme: () => void
}

// Tipos para gráficos
export interface ChartConfig {
  type: 'line' | 'bar' | 'doughnut' | 'pie' | 'area'
  title: string
  data: {
    labels: string[];
    datasets: any[];
  }
  options?: any
  responsive?: boolean
  maintainAspectRatio?: boolean
}

export interface InsightItem {
  id: string
  title: string
  description: string
  type: 'positive' | 'negative' | 'neutral' | 'warning'
  value?: string | number
  trend?: 'up' | 'down' | 'stable'
  priority: 'high' | 'medium' | 'low'
}