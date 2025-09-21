import React from 'react'
import { useData } from '../../context/DataContext'

const Dashboard: React.FC = () => {
  const { isLoading, error, kpis } = useData()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-red-500">Erro ao carregar dados: {error}</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h2>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Receita Total</h3>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            R$ {kpis.total_revenue.toLocaleString()}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Lucro Líquido</h3>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            R$ {kpis.net_profit.toLocaleString()}
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Margem de Lucro</h3>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {kpis.profit_margin.toFixed(1)}%
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow">
          <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Ticket Médio</h3>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            R$ {kpis.avg_ticket.toFixed(2)}
          </p>
        </div>
      </div>

      {/* Placeholder for charts */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Gráficos</h3>
        <p className="text-gray-500 dark:text-gray-400">Gráficos serão implementados aqui.</p>
      </div>
    </div>
  )
}

export default Dashboard