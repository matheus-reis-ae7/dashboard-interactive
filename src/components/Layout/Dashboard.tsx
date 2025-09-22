import React, { useState } from 'react'
import { useData } from '../../context/DataContext'
import { Calendar, TrendingUp, ChevronDown, Filter } from 'lucide-react'

interface DashboardProps {
  activeView: string
}

const Dashboard: React.FC<DashboardProps> = ({ activeView }) => {
  const { isLoading, error, kpis } = useData()
  const [selectedFilter, setSelectedFilter] = useState('todos')
  const [filterOpen, setFilterOpen] = useState(false)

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

              {/* Filtros */}
              <div className="relative">
                <button 
                  onClick={() => setFilterOpen(!filterOpen)}
                  className="flex items-center justify-between w-full sm:w-auto bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <Filter className="mr-2 w-4 h-4 text-amber-500" />
                  <span className="mr-1">
                    {selectedFilter === 'todos' ? 'Todo período' : 
                     selectedFilter === 'janeiro' ? 'Janeiro 2024' :
                     selectedFilter === 'fevereiro' ? 'Fevereiro 2024' :
                     selectedFilter === 'marco' ? 'Março 2024' :
                     selectedFilter === 'trimestre1' ? '1º Trimestre 2024' :
                     selectedFilter === 'semestre1' ? '1º Semestre 2024' : 'Todo período'}
                  </span>
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                </button>

                {filterOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-10">
                    <div className="p-2">
                      <div className="mb-2 px-3 py-2 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                        Meses
                      </div>
                      <ul className="space-y-1">
                        {['janeiro', 'fevereiro', 'marco', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'].map((month) => (
                          <li key={month}>
                            <button
                              className={`w-full text-left px-3 py-2 text-sm rounded-md ${
                                selectedFilter === month 
                                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200' 
                                  : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                              }`}
                              onClick={() => {
                                setSelectedFilter(month)
                                setFilterOpen(false)
                              }}
                            >
                              {month.charAt(0).toUpperCase() + month.slice(1)}
                            </button>
                          </li>
                        ))}
                      </ul>
                      
                      <div className="mt-2 mb-2 px-3 py-2 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase border-t border-gray-200 dark:border-gray-700">
                        Períodos
                      </div>
                      <ul className="space-y-1">
                        {[
                          { id: 'trimestre1', label: '1º Trimestre' },
                          { id: 'trimestre2', label: '2º Trimestre' },
                          { id: 'trimestre3', label: '3º Trimestre' },
                          { id: 'trimestre4', label: '4º Trimestre' },
                          { id: 'semestre1', label: '1º Semestre' },
                          { id: 'semestre2', label: '2º Semestre' },
                          { id: 'todos', label: 'Todo 2024' }
                        ].map((period) => (
                          <li key={period.id}>
                            <button
                              className={`w-full text-left px-3 py-2 text-sm rounded-md ${
                                selectedFilter === period.id 
                                  ? 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200' 
                                  : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                              }`}
                              onClick={() => {
                                setSelectedFilter(period.id)
                                setFilterOpen(false)
                              }}
                            >
                              {period.label}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 transition-all hover:shadow-md">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Receita Total</h3>
                  <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">+8.5%</span>
                </div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  R$ {kpis.total_revenue.toLocaleString()}
                </p>
                <div className="mt-2 text-xs text-gray-500 dark:text-gray-400 flex items-center">
                  <Calendar className="w-3 h-3 mr-1" />
                  <span>Atualizado hoje</span>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 transition-all hover:shadow-md">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Lucro Líquido</h3>
                  <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">-12.3%</span>
                </div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  R$ {kpis.net_profit.toLocaleString()}
                </p>
                <div className="mt-2 text-xs text-gray-500 dark:text-gray-400 flex items-center">
                  <Calendar className="w-3 h-3 mr-1" />
                  <span>Atualizado hoje</span>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 transition-all hover:shadow-md">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Margem de Lucro</h3>
                  <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">-4.2%</span>
                </div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {kpis.profit_margin.toFixed(1)}%
                </p>
                <div className="mt-2 text-xs text-gray-500 dark:text-gray-400 flex items-center">
                  <Calendar className="w-3 h-3 mr-1" />
                  <span>Atualizado hoje</span>
                </div>
              </div>
              
              <div className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 transition-all hover:shadow-md">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Ticket Médio</h3>
                  <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">+2.8%</span>
                </div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  R$ {kpis.avg_ticket.toFixed(2)}
                </p>
                <div className="mt-2 text-xs text-gray-500 dark:text-gray-400 flex items-center">
                  <Calendar className="w-3 h-3 mr-1" />
                  <span>Atualizado hoje</span>
                </div>
              </div>
            </div>

            {/* Placeholder para gráficos */}
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Evolução Financeira</h3>
              <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-lg">
                <p className="text-gray-500 dark:text-gray-400">Gráfico de evolução financeira será exibido aqui.</p>
              </div>
            </div>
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