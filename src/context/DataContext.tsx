import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { DataContextType, FilterState, Sale, Product, Expense, Tax, Employee, Customer, KPIData, MonthlyData, CategoryData, RegionData } from '../types'
import { loadAllData } from '../lib/parser'

const DataContext = createContext<DataContextType | undefined>(undefined)

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [sales, setSales] = useState<Sale[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [taxes, setTaxes] = useState<Tax[]>([])
  const [employees, setEmployees] = useState<Employee[]>([])
  const [customers, setCustomers] = useState<Customer[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filters, setFilters] = useState<FilterState>({
    dateRange: { start: '', end: '' },
    categories: [],
    regions: [],
    products: []
  })
  const [kpis, setKpis] = useState<KPIData>({
    total_revenue: 0,
    total_expenses: 0,
    total_taxes: 0,
    net_profit: 0,
    profit_margin: 0,
    avg_ticket: 0,
    total_sales: 0,
    active_customers: 0,
    top_selling_category: '',
    growth_rate: 0
  })
  const [monthlyData, setMonthlyData] = useState<MonthlyData[]>([])
  const [categoryData, setCategoryData] = useState<CategoryData[]>([])
  const [regionData, setRegionData] = useState<RegionData[]>([])

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      setIsLoading(true)
      setError(null)
      const data = await loadAllData()
      setSales(data.sales)
      setProducts(data.products)
      setExpenses(data.expenses)
      setTaxes(data.taxes)
      setEmployees(data.employees)
      setCustomers(data.customers)

      // Calculate derived data
      const calculatedKPIs = calculateKPIs(data.sales, data.expenses, data.taxes, data.customers)
      setKpis(calculatedKPIs)

      const calculatedMonthly = calculateMonthlyData(data.sales, data.expenses, data.taxes)
      setMonthlyData(calculatedMonthly)

      const calculatedCategory = calculateCategoryData(data.sales, data.products)
      setCategoryData(calculatedCategory)

      const calculatedRegion = calculateRegionData(data.sales, data.customers)
      setRegionData(calculatedRegion)

    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setIsLoading(false)
    }
  }

  const updateFilters = (newFilters: Partial<FilterState>) => {
    setFilters(prev => ({ ...prev, ...newFilters }))
  }

  const refreshData = async () => {
    await loadData()
  }

  return (
    <DataContext.Provider value={{
      sales,
      products,
      expenses,
      taxes,
      employees,
      customers,
      isLoading,
      error,
      filters,
      kpis,
      monthlyData,
      categoryData,
      regionData,
      updateFilters,
      refreshData
    }}>
      {children}
    </DataContext.Provider>
  )
}

export const useData = () => {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within DataProvider')
  }
  return context
}

// Helper functions
function calculateKPIs(sales: Sale[], expenses: Expense[], taxes: Tax[], customers: Customer[]): KPIData {
  const totalRevenue = sales.reduce((sum, s) => sum + s.total, 0)
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0)
  const totalTaxes = taxes.reduce((sum, t) => sum + t.tax_amount, 0)
  const netProfit = totalRevenue - totalExpenses - totalTaxes
  const profitMargin = totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : 0
  const avgTicket = sales.length > 0 ? totalRevenue / sales.length : 0
  const totalSales = sales.length
  const activeCustomers = customers.length

  const categorySales = sales.reduce((acc, s) => {
    acc[s.category] = (acc[s.category] || 0) + s.total
    return acc
  }, {} as Record<string, number>)

  const topSellingCategory = Object.keys(categorySales).reduce((a, b) =>
    categorySales[a] > categorySales[b] ? a : b, '')

  return {
    total_revenue: totalRevenue,
    total_expenses: totalExpenses,
    total_taxes: totalTaxes,
    net_profit: netProfit,
    profit_margin: profitMargin,
    avg_ticket: avgTicket,
    total_sales: totalSales,
    active_customers: activeCustomers,
    top_selling_category: topSellingCategory,
    growth_rate: 0 // Placeholder
  }
}

function calculateMonthlyData(sales: Sale[], expenses: Expense[], taxes: Tax[]): MonthlyData[] {
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
  ]

  return months.map((month, index) => {
    const monthSales = sales.filter(s => new Date(s.date).getMonth() === index)
    const revenue = monthSales.reduce((sum, s) => sum + s.total, 0)
    const monthExpenses = expenses.filter(e => new Date(e.date).getMonth() === index)
    const exp = monthExpenses.reduce((sum, e) => sum + e.amount, 0)
    const monthTaxes = taxes.filter(t => new Date(t.date).getMonth() === index)
    const tax = monthTaxes.reduce((sum, t) => sum + t.tax_amount, 0)
    const profit = revenue - exp - tax
    const salesCount = monthSales.length

    return {
      month,
      revenue,
      expenses: exp,
      taxes: tax,
      profit,
      sales_count: salesCount
    }
  })
}

function calculateCategoryData(sales: Sale[], products: Product[]): CategoryData[] {
  const categoryMap = sales.reduce((acc, s) => {
    if (!acc[s.category]) {
      acc[s.category] = { revenue: 0, quantity: 0, cost: 0 }
    }
    acc[s.category].revenue += s.total
    acc[s.category].quantity += s.quantity
    const product = products.find(p => p.name === s.product)
    if (product) {
      acc[s.category].cost += product.cost_price * s.quantity
    }
    return acc
  }, {} as Record<string, { revenue: number; quantity: number; cost: number }>)

  return Object.entries(categoryMap).map(([category, data]) => ({
    category,
    revenue: data.revenue,
    quantity: data.quantity,
    profit_margin: data.revenue > 0 ? ((data.revenue - data.cost) / data.revenue) * 100 : 0
  }))
}

function calculateRegionData(sales: Sale[], customers: Customer[]): RegionData[] {
  const regionMap = sales.reduce((acc, s) => {
    if (!acc[s.customer_region]) {
      acc[s.customer_region] = { revenue: 0 }
    }
    acc[s.customer_region].revenue += s.total
    return acc
  }, {} as Record<string, { revenue: number }>)

  return Object.entries(regionMap).map(([region, data]) => {
    const regionCustomers = customers.filter(c => c.region === region)
    return {
      region,
      revenue: data.revenue,
      customers: regionCustomers.length,
      avg_ticket: regionCustomers.length > 0 ? data.revenue / regionCustomers.length : 0
    }
  })
}