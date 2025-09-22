import React from 'react'
import ChartContainer from './ChartContainer'
import { useData } from '../../context/DataContext'
import { ChartConfig } from '../../types'

interface ReportsChartsProps {
  className?: string
}

const ReportsCharts: React.FC<ReportsChartsProps> = ({ className = '' }) => {
  const { monthlyData, categoryData, regionData, expenses } = useData()
  
  // Dados para o gráfico anual comparativo
  const annualComparisonChartConfig: ChartConfig = {
    type: 'line',
    title: 'Desempenho Financeiro Anual',
    data: {
      labels: monthlyData.map(d => d.month),
      datasets: [
        {
          label: 'Receita',
          data: monthlyData.map(d => d.revenue),
          borderColor: 'rgba(59, 130, 246, 1)', // blue-500
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          borderWidth: 2,
          fill: true,
          tension: 0.3,
        },
        {
          label: 'Despesas',
          data: monthlyData.map(d => d.expenses),
          borderColor: 'rgba(239, 68, 68, 1)', // red-500
          backgroundColor: 'rgba(239, 68, 68, 0.1)',
          borderWidth: 2,
          fill: true,
          tension: 0.3,
        },
        {
          label: 'Lucro',
          data: monthlyData.map(d => d.profit),
          borderColor: 'rgba(34, 197, 94, 1)', // green-500
          backgroundColor: 'rgba(34, 197, 94, 0.1)',
          borderWidth: 2,
          fill: true,
          tension: 0.3,
        }
      ]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true,
          ticks: {
            callback: (value: any) => `R$${value.toLocaleString('pt-BR')}`
          }
        }
      },
      plugins: {
        tooltip: {
          callbacks: {
            label: (context: any) => `${context.dataset.label}: R$${context.parsed.y.toLocaleString('pt-BR')}`
          }
        }
      }
    }
  }

  // Dados para o gráfico de categorias com melhor desempenho
  const sortedCategories = [...categoryData].sort((a, b) => b.revenue - a.revenue).slice(0, 5)
  
  const topCategoriesChartConfig: ChartConfig = {
    type: 'bar',
    title: 'Top 5 Categorias em Receita',
    data: {
      labels: sortedCategories.map(c => c.category),
      datasets: [
        {
          label: 'Receita',
          data: sortedCategories.map(c => c.revenue),
          backgroundColor: [
            'rgba(59, 130, 246, 0.8)', // blue
            'rgba(99, 102, 241, 0.8)', // indigo
            'rgba(139, 92, 246, 0.8)', // purple
            'rgba(168, 85, 247, 0.8)', // violet
            'rgba(217, 70, 239, 0.8)', // fuchsia
          ],
          borderColor: 'rgba(255, 255, 255, 0.5)',
          borderWidth: 2,
        }
      ]
    },
    options: {
      indexAxis: 'y' as const,
      scales: {
        x: {
          beginAtZero: true,
          ticks: {
            callback: (value: any) => `R$${value.toLocaleString('pt-BR')}`
          }
        }
      },
      plugins: {
        tooltip: {
          callbacks: {
            label: (context: any) => `Receita: R$${context.parsed.x.toLocaleString('pt-BR')}`
          }
        }
      }
    }
  }

  // Dados para o gráfico de sazonalidade de vendas
  const quarterlyData = [
    {
      label: '1º Trimestre (Jan-Mar)',
      value: monthlyData.slice(0, 3).reduce((sum, m) => sum + m.sales_count, 0)
    },
    {
      label: '2º Trimestre (Abr-Jun)',
      value: monthlyData.slice(3, 6).reduce((sum, m) => sum + m.sales_count, 0)
    },
    {
      label: '3º Trimestre (Jul-Set)',
      value: monthlyData.slice(6, 9).reduce((sum, m) => sum + m.sales_count, 0)
    },
    {
      label: '4º Trimestre (Out-Dez)',
      value: monthlyData.slice(9, 12).reduce((sum, m) => sum + m.sales_count, 0)
    }
  ]

  const seasonalityChartConfig: ChartConfig = {
    type: 'bar',
    title: 'Sazonalidade de Vendas',
    data: {
      labels: quarterlyData.map(q => q.label),
      datasets: [
        {
          label: 'Quantidade de Vendas',
          data: quarterlyData.map(q => q.value),
          backgroundColor: [
            'rgba(34, 197, 94, 0.8)', // green
            'rgba(245, 158, 11, 0.8)', // amber
            'rgba(249, 115, 22, 0.8)', // orange
            'rgba(239, 68, 68, 0.8)', // red
          ],
          borderColor: 'rgba(255, 255, 255, 0.5)',
          borderWidth: 2,
        }
      ]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true
        }
      },
      plugins: {
        tooltip: {
          callbacks: {
            label: (context: any) => `${context.dataset.label}: ${context.parsed.y} vendas`
          }
        }
      }
    }
  }

  // Dados para o gráfico de distribuição de despesas
  const expenseCategories = expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + expense.amount
    return acc
  }, {} as Record<string, number>)

  const expensesChartConfig: ChartConfig = {
    type: 'doughnut',
    title: 'Distribuição de Despesas',
    data: {
      labels: Object.keys(expenseCategories),
      datasets: [
        {
          label: 'Despesas',
          data: Object.values(expenseCategories),
          backgroundColor: [
            'rgba(239, 68, 68, 0.8)', // red
            'rgba(249, 115, 22, 0.8)', // orange
            'rgba(245, 158, 11, 0.8)', // amber
            'rgba(234, 179, 8, 0.8)',  // yellow
            'rgba(132, 204, 22, 0.8)', // lime
            'rgba(34, 197, 94, 0.8)',  // green
            'rgba(16, 185, 129, 0.8)', // emerald
            'rgba(20, 184, 166, 0.8)', // teal
          ],
          borderColor: 'rgba(255, 255, 255, 0.5)',
          borderWidth: 2,
        }
      ]
    },
    options: {
      plugins: {
        tooltip: {
          callbacks: {
            label: (context: any) => `${context.label}: R$${context.parsed.toLocaleString('pt-BR')}`
          }
        },
        legend: {
          position: 'bottom'
        }
      }
    }
  }

  // Dados para o gráfico de vendas regionais
  const regionSalesChartConfig: ChartConfig = {
    type: 'pie',
    title: 'Vendas por Região',
    data: {
      labels: regionData.map(r => r.region),
      datasets: [
        {
          label: 'Vendas por Região',
          data: regionData.map(r => r.revenue),
          backgroundColor: [
            'rgba(59, 130, 246, 0.8)', // blue
            'rgba(16, 185, 129, 0.8)', // emerald
            'rgba(245, 158, 11, 0.8)', // amber
            'rgba(239, 68, 68, 0.8)', // red
            'rgba(139, 92, 246, 0.8)', // purple
            'rgba(20, 184, 166, 0.8)', // teal
            'rgba(249, 115, 22, 0.8)', // orange
            'rgba(217, 70, 239, 0.8)', // fuchsia
          ],
          borderColor: 'rgba(255, 255, 255, 0.5)',
          borderWidth: 2,
        }
      ]
    },
    options: {
      plugins: {
        tooltip: {
          callbacks: {
            label: (context: any) => `${context.label}: R$${context.parsed.toLocaleString('pt-BR')}`
          }
        },
        legend: {
          position: 'bottom'
        }
      }
    }
  }

  return (
    <div className={`space-y-6 ${className}`}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Receita x Despesas x Lucro - Gráfico de Área */}
        <ChartContainer
          title="Desempenho Financeiro Anual"
          config={annualComparisonChartConfig}
        />

        {/* Sazonalidade de Vendas - Gráfico de Barras */}
        <ChartContainer
          title="Sazonalidade de Vendas"
          config={seasonalityChartConfig}
        />

        {/* Top 5 Categorias - Gráfico de Barras Horizontal */}
        <ChartContainer
          title="Top 5 Categorias em Receita"
          config={topCategoriesChartConfig}
        />

        {/* Distribuição de Despesas - Gráfico de Pizza */}
        <ChartContainer
          title="Distribuição de Despesas"
          config={expensesChartConfig}
        />

        {/* Vendas por Região - Gráfico de Pizza */}
        <ChartContainer
          title="Vendas por Região"
          config={regionSalesChartConfig}
        />
      </div>
    </div>
  )
}

export default ReportsCharts