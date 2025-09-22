import React from 'react'
import { useData } from '../../context/DataContext'
import { TrendingUp } from 'lucide-react'
import FiltersBar from './FiltersBar'
import KPICards from '../KPICards/KPICards'
import FinancialCharts from '../Charts/FinancialCharts'
import FinancialTable from '../TablePreview/FinancialTable'

interface DashboardProps {
  activeView: string
}

const Dashboard: React.FC<DashboardProps> = ({ activeView }) => {
  const { isLoading, error, kpis, sales, expenses, taxes } = useData()

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-500"></div>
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

  // Renderiza o conteúdo com base na visualização ativa
  const renderContent = () => {
    switch (activeView) {
      case 'Financeiro':
        return (
          <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
                <TrendingUp className="mr-2 text-amber-500" size={24} />
                Financeiro
              </h2>
            </div>

            {/* Filtros */}
            <FiltersBar 
              className="mb-4"
            />
            
            {/* KPIs */}
            <KPICards 
              kpis={kpis} 
              className="mb-6"
            />

            {/* Gráficos */}
            <FinancialCharts 
              className="mb-6"
            />

            {/* Tabela de Dados Financeiros */}
            <FinancialTable 
              sales={sales}
              expenses={expenses}
              taxes={taxes}
              className="mb-6"
            />
          </div>
        )
      
      case 'Vendas':
        return (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Vendas</h2>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
              <p className="text-gray-500 dark:text-gray-400">Conteúdo da página de Vendas será exibido aqui.</p>
            </div>
          </div>
        )
      
      case 'Produtos':
        return (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Produtos</h2>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
              <p className="text-gray-500 dark:text-gray-400">Conteúdo da página de Produtos será exibido aqui.</p>
            </div>
          </div>
        )
      
      case 'Clientes':
        return (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Clientes</h2>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
              <p className="text-gray-500 dark:text-gray-400">Conteúdo da página de Clientes será exibido aqui.</p>
            </div>
          </div>
        )
      
      case 'Relatórios':
        return (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Relatórios</h2>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
              <p className="text-gray-500 dark:text-gray-400">Conteúdo da página de Relatórios será exibido aqui.</p>
            </div>
          </div>
        )
      
      default:
        return (
          <div className="animate-fade-in">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Página não encontrada</h2>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
              <p className="text-gray-500 dark:text-gray-400">A página solicitada não existe.</p>
            </div>
          </div>
        )
    }
  }

  return (
    <div>
      {renderContent()}
    </div>
  )
}

export default Dashboard