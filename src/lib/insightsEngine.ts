import type { 
  Sale, 
  Product, 
  Expense, 
  Tax, 
  Employee, 
  Customer, 
  KPIData, 
  MonthlyData,
  InsightItem 
} from '../types'

/**
 * Advanced insights engine that analyzes business data and generates actionable insights
 */
export class InsightsEngine {
  private sales: Sale[]
  private products: Product[]
  private expenses: Expense[]
  private taxes: Tax[]
  private employees: Employee[]
  private customers: Customer[]

  constructor(data: {
    sales: Sale[]
    products: Product[]
    expenses: Expense[]
    taxes: Tax[]
    employees: Employee[]
    customers: Customer[]
  }) {
    this.sales = data.sales
    this.products = data.products
    this.expenses = data.expenses
    this.taxes = data.taxes
    this.employees = data.employees
    this.customers = data.customers
  }

  /**
   * Generate all insights
   */
  generateInsights(): InsightItem[] {
    const insights: InsightItem[] = []

    insights.push(...this.generateRevenueInsights())
    insights.push(...this.generateProductInsights())
    insights.push(...this.generateCustomerInsights())
    insights.push(...this.generateExpenseInsights())
    insights.push(...this.generateTaxInsights())
    insights.push(...this.generateEmployeeInsights())

    return insights.sort((a, b) => {
      const priorityOrder = { high: 3, medium: 2, low: 1 }
      return priorityOrder[b.priority] - priorityOrder[a.priority]
    })
  }

  /**
   * Revenue and sales insights
   */
  private generateRevenueInsights(): InsightItem[] {
    const insights: InsightItem[] = []
    const totalRevenue = this.sales.reduce((sum, sale) => sum + sale.total, 0)
    const avgMonthlyRevenue = totalRevenue / 12

    // Monthly performance
    const monthlyRevenue = this.getMonthlyRevenue()
    const bestMonth = monthlyRevenue.reduce((max, current) => 
      current.revenue > max.revenue ? current : max
    )
    const worstMonth = monthlyRevenue.reduce((min, current) => 
      current.revenue < min.revenue ? current : min
    )

    insights.push({
      id: 'best-month',
      title: `Melhor mês: ${bestMonth.month}`,
      description: `${bestMonth.month} foi seu melhor mês com R$ ${bestMonth.revenue.toLocaleString()}`,
      type: 'positive',
      value: bestMonth.revenue,
      trend: 'up',
      priority: 'high'
    })

    if (worstMonth.revenue < avgMonthlyRevenue * 0.7) {
      insights.push({
        id: 'worst-month',
        title: `Atenção: ${worstMonth.month}`,
        description: `${worstMonth.month} teve desempenho 30% abaixo da média`,
        type: 'warning',
        value: worstMonth.revenue,
        trend: 'down',
        priority: 'medium'
      })
    }

    return insights
  }

  /**
   * Product performance insights
   */
  private generateProductInsights(): InsightItem[] {
    const insights: InsightItem[] = []

    // Top selling products
    const productSales = this.sales.reduce((acc, sale) => {
      acc[sale.product] = (acc[sale.product] || 0) + sale.total
      return acc
    }, {} as Record<string, number>)

    const topProduct = Object.entries(productSales)
      .sort(([,a], [,b]) => b - a)[0]

    insights.push({
      id: 'top-product',
      title: 'Produto mais vendido',
      description: `${topProduct[0]} gerou R$ ${topProduct[1].toLocaleString()} em vendas`,
      type: 'positive',
      value: topProduct[1],
      priority: 'high'
    })

    // Low stock alerts
    const lowStockProducts = this.products.filter(product => product.stock_quantity < 5)
    if (lowStockProducts.length > 0) {
      insights.push({
        id: 'low-stock',
        title: 'Alerta de Estoque Baixo',
        description: `${lowStockProducts.length} produtos com estoque crítico`,
        type: 'warning',
        value: lowStockProducts.length,
        priority: 'high'
      })
    }

    // Margin analysis
    const avgMargin = this.calculateAverageMargin()
    if (avgMargin < 30) {
      insights.push({
        id: 'low-margin',
        title: 'Margem de Lucro Baixa',
        description: `Margem média de ${avgMargin.toFixed(1)}% está abaixo do ideal`,
        type: 'negative',
        value: avgMargin,
        priority: 'medium'
      })
    }

    return insights
  }

  /**
   * Customer insights
   */
  private generateCustomerInsights(): InsightItem[] {
    const insights: InsightItem[] = []

    // Regional performance
    const regionalSales = this.sales.reduce((acc, sale) => {
      acc[sale.customer_region] = (acc[sale.customer_region] || 0) + sale.total
      return acc
    }, {} as Record<string, number>)

    const topRegion = Object.entries(regionalSales)
      .sort(([,a], [,b]) => b - a)[0]

    insights.push({
      id: 'top-region',
      title: 'Região Líder',
      description: `${topRegion[0]} representa ${((topRegion[1] / this.sales.reduce((s, sale) => s + sale.total, 0)) * 100).toFixed(1)}% das vendas`,
      type: 'positive',
      value: topRegion[1],
      priority: 'medium'
    })

    // Customer lifetime value
    const avgLifetimeValue = this.customers.reduce((sum, customer) => 
      sum + customer.lifetime_value, 0) / this.customers.length

    insights.push({
      id: 'customer-ltv',
      title: 'Valor Médio por Cliente',
      description: `Lifetime value médio de R$ ${avgLifetimeValue.toLocaleString()}`,
      type: 'neutral',
      value: avgLifetimeValue,
      priority: 'low'
    })

    return insights
  }

  /**
   * Expense insights
   */
  private generateExpenseInsights(): InsightItem[] {
    const insights: InsightItem[] = []
    const totalExpenses = this.expenses.reduce((sum, expense) => sum + expense.amount, 0)
    const totalRevenue = this.sales.reduce((sum, sale) => sum + sale.total, 0)
    const expenseRatio = (totalExpenses / totalRevenue) * 100

    if (expenseRatio > 60) {
      insights.push({
        id: 'high-expenses',
        title: 'Gastos Elevados',
        description: `Despesas representam ${expenseRatio.toFixed(1)}% da receita`,
        type: 'negative',
        value: expenseRatio,
        priority: 'high'
      })
    }

    // Biggest expense categories
    const expenseCategories = this.expenses.reduce((acc, expense) => {
      acc[expense.category] = (acc[expense.category] || 0) + expense.amount
      return acc
    }, {} as Record<string, number>)

    const biggestExpense = Object.entries(expenseCategories)
      .sort(([,a], [,b]) => b - a)[0]

    insights.push({
      id: 'biggest-expense',
      title: 'Maior Categoria de Gasto',
      description: `${biggestExpense[0]}: R$ ${biggestExpense[1].toLocaleString()}`,
      type: 'neutral',
      value: biggestExpense[1],
      priority: 'medium'
    })

    return insights
  }

  /**
   * Tax insights
   */
  private generateTaxInsights(): InsightItem[] {
    const insights: InsightItem[] = []
    const totalTaxes = this.taxes.reduce((sum, tax) => sum + tax.tax_amount, 0)
    const totalRevenue = this.sales.reduce((sum, sale) => sum + sale.total, 0)
    const taxRate = (totalTaxes / totalRevenue) * 100

    insights.push({
      id: 'tax-burden',
      title: 'Carga Tributária',
      description: `Impostos representam ${taxRate.toFixed(1)}% da receita`,
      type: taxRate > 25 ? 'warning' : 'neutral',
      value: taxRate,
      priority: 'medium'
    })

    return insights
  }

  /**
   * Employee insights
   */
  private generateEmployeeInsights(): InsightItem[] {
    const insights: InsightItem[] = []
    const totalSalaries = this.employees.reduce((sum, emp) => sum + emp.salary + emp.bonus, 0)
    const totalRevenue = this.sales.reduce((sum, sale) => sum + sale.total, 0)
    const payrollRatio = (totalSalaries * 12 / totalRevenue) * 100

    if (payrollRatio > 30) {
      insights.push({
        id: 'high-payroll',
        title: 'Folha de Pagamento Elevada',
        description: `Folha representa ${payrollRatio.toFixed(1)}% da receita anual`,
        type: 'warning',
        value: payrollRatio,
        priority: 'medium'
      })
    }

    return insights
  }

  /**
   * Helper methods
   */
  private getMonthlyRevenue(): Array<{ month: string; revenue: number }> {
    const months = [
      'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
      'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
    ]

    return months.map((month, index) => {
      const monthRevenue = this.sales
        .filter(sale => new Date(sale.date).getMonth() === index)
        .reduce((sum, sale) => sum + sale.total, 0)

      return { month, revenue: monthRevenue }
    })
  }

  private calculateAverageMargin(): number {
    let totalRevenue = 0
    let totalCost = 0

    this.sales.forEach(sale => {
      const product = this.products.find(p => p.name === sale.product)
      if (product) {
        totalRevenue += sale.total
        totalCost += product.cost_price * sale.quantity
      }
    })

    return totalRevenue > 0 ? ((totalRevenue - totalCost) / totalRevenue) * 100 : 0
  }
}