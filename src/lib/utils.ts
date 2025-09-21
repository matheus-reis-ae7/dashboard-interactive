import { format, parseISO, startOfMonth, endOfMonth, eachMonthOfInterval } from 'date-fns'
import type { 
  Sale, 
  Product, 
  Expense, 
  Tax, 
  Employee, 
  Customer, 
  KPIData, 
  MonthlyData, 
  CategoryData, 
  RegionData,
  InsightItem
} from '../types'

/**
 * Calculate KPIs from all data sources
 */
export function calculateKPIs(
  sales: Sale[],
  expenses: Expense[],
  taxes: Tax[],
  products: Product[],
  customers: Customer[]
): KPIData {
  const totalRevenue = sales.reduce((sum, sale) => sum + sale.total, 0)
  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0)
  const totalTaxes = taxes.reduce((sum, tax) => sum + tax.tax_amount, 0)
  const netProfit = totalRevenue - totalExpenses - totalTaxes
  const profitMargin = totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : 0
  const totalSales = sales.length
  const avgTicket = totalSales > 0 ? totalRevenue / totalSales : 0
  const activeCustomers = customers.length

  // Find top selling category
  const categorySales = sales.reduce((acc, sale) => {
    acc[sale.category] = (acc[sale.category] || 0) + sale.total
    return acc
  }, {} as Record<string, number>)
  
  const topSellingCategory = Object.entries(categorySales)
    .sort(([,a], [,b]) => b - a)[0]?.[0] || 'N/A'

  // Calculate growth rate (simplified - comparing first vs last quarter)
  const sortedSales = sales.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
  const firstQuarter = sortedSales.slice(0, Math.floor(sortedSales.length / 4))
  const lastQuarter = sortedSales.slice(-Math.floor(sortedSales.length / 4))
  
  const firstQuarterRevenue = firstQuarter.reduce((sum, sale) => sum + sale.total, 0)
  const lastQuarterRevenue = lastQuarter.reduce((sum, sale) => sum + sale.total, 0)
  const growthRate = firstQuarterRevenue > 0 
    ? ((lastQuarterRevenue - firstQuarterRevenue) / firstQuarterRevenue) * 100 
    : 0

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
    growth_rate: growthRate
  }
}

/**
 * Generate monthly data for charts
 */
export function generateMonthlyData(
  sales: Sale[],
  expenses: Expense[],
  taxes: Tax[]
): MonthlyData[] {
  const months = eachMonthOfInterval({
    start: new Date(2024, 0, 1),
    end: new Date(2024, 11, 31)
  })

  return months.map(month => {
    const monthStr = format(month, 'yyyy-MM')
    const monthStart = startOfMonth(month)
    const monthEnd = endOfMonth(month)

    const monthlySales = sales.filter(sale => {
      const saleDate = parseISO(sale.date)
      return saleDate >= monthStart && saleDate <= monthEnd
    })

    const monthlyExpenses = expenses.filter(expense => {
      const expenseDate = parseISO(expense.date)
      return expenseDate >= monthStart && expenseDate <= monthEnd
    })

    const monthlyTaxes = taxes.filter(tax => {
      const taxDate = parseISO(tax.date)
      return taxDate >= monthStart && taxDate <= monthEnd
    })

    const revenue = monthlySales.reduce((sum, sale) => sum + sale.total, 0)
    const expenseAmount = monthlyExpenses.reduce((sum, expense) => sum + expense.amount, 0)
    const taxAmount = monthlyTaxes.reduce((sum, tax) => sum + tax.tax_amount, 0)

    return {
      month: format(month, 'MMM'),
      revenue,
      expenses: expenseAmount,
      taxes: taxAmount,
      profit: revenue - expenseAmount - taxAmount,
      sales_count: monthlySales.length
    }
  })
}

/**
 * Generate category data for analysis
 */
export function generateCategoryData(sales: Sale[], products: Product[]): CategoryData[] {
  const categoryMap = new Map<string, { revenue: number; quantity: number; cost: number }>()

  sales.forEach(sale => {
    const current = categoryMap.get(sale.category) || { revenue: 0, quantity: 0, cost: 0 }
    const product = products.find(p => p.name === sale.product)
    const cost = product ? product.cost_price * sale.quantity : 0

    categoryMap.set(sale.category, {
      revenue: current.revenue + sale.total,
      quantity: current.quantity + sale.quantity,
      cost: current.cost + cost
    })
  })

  return Array.from(categoryMap.entries()).map(([category, data]) => ({
    category,
    revenue: data.revenue,
    quantity: data.quantity,
    profit_margin: data.revenue > 0 ? ((data.revenue - data.cost) / data.revenue) * 100 : 0
  }))
}

/**
 * Generate region data for analysis
 */
export function generateRegionData(sales: Sale[], customers: Customer[]): RegionData[] {
  const regionMap = new Map<string, { revenue: number; customerIds: Set<string> }>()

  sales.forEach(sale => {
    const current = regionMap.get(sale.customer_region) || { 
      revenue: 0, 
      customerIds: new Set() 
    }
    
    regionMap.set(sale.customer_region, {
      revenue: current.revenue + sale.total,
      customerIds: current.customerIds
    })
  })

  // Add customer data
  customers.forEach(customer => {
    const current = regionMap.get(customer.region)
    if (current) {
      current.customerIds.add(customer.id)
    }
  })

  return Array.from(regionMap.entries()).map(([region, data]) => ({
    region,
    revenue: data.revenue,
    customers: data.customerIds.size,
    avg_ticket: data.customerIds.size > 0 ? data.revenue / data.customerIds.size : 0
  }))
}

/**
 * Format currency values
 */
export function formatCurrency(value: number, currency = 'BRL'): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2
  }).format(value)
}

/**
 * Format percentage values
 */
export function formatPercentage(value: number, decimals = 1): string {
  return `${value.toFixed(decimals)}%`
}

/**
 * Format number with thousand separators
 */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat('pt-BR').format(value)
}

/**
 * Get trend direction based on comparison
 */
export function getTrend(current: number, previous: number): 'up' | 'down' | 'stable' {
  if (current > previous) return 'up'
  if (current < previous) return 'down'
  return 'stable'
}

/**
 * Calculate percentage change
 */
export function calculatePercentageChange(current: number, previous: number): number {
  if (previous === 0) return current > 0 ? 100 : 0
  return ((current - previous) / Math.abs(previous)) * 100
}

/**
 * Generate color palette for charts
 */
export function generateChartColors(count: number): string[] {
  const baseColors = [
    '#0ea5e9', // blue-500
    '#10b981', // emerald-500
    '#f59e0b', // amber-500
    '#ef4444', // red-500
    '#8b5cf6', // violet-500
    '#06b6d4', // cyan-500
    '#84cc16', // lime-500
    '#f97316', // orange-500
    '#ec4899', // pink-500
    '#6366f1'  // indigo-500
  ]

  const colors: string[] = []
  for (let i = 0; i < count; i++) {
    colors.push(baseColors[i % baseColors.length])
  }
  
  return colors
}

/**
 * Serialize data for export
 */
export function serializeForExport<T>(data: T[], format: 'json' | 'csv' = 'json'): string {
  if (format === 'json') {
    return JSON.stringify(data, null, 2)
  }

  if (format === 'csv' && data.length > 0) {
    const headers = Object.keys(data[0] as object)
    const csvRows = [
      headers.join(','),
      ...data.map(row => 
        headers.map(header => {
          const value = (row as any)[header]
          return typeof value === 'string' && value.includes(',') 
            ? `"${value}"` 
            : String(value)
        }).join(',')
      )
    ]
    return csvRows.join('\n')
  }

  return ''
}