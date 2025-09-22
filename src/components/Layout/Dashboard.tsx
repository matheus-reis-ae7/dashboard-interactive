import React from 'react'
import { useData } from '../../context/DataContext'
import { TrendingUp, Users } from 'lucide-react'
import FiltersBar from './FiltersBar'
import KPICards from '../KPICards/KPICards'
import SalesKPICards from '../KPICards/SalesKPICards'
import ProductsKPICards from '../KPICards/ProductsKPICards'
import CustomersKPICards from '../KPICards/CustomersKPICards'
import FinancialCharts from '../Charts/FinancialCharts'
import SalesCharts from '../Charts/SalesCharts'
import ProductsCharts from '../Charts/ProductsCharts'
import CustomersCharts from '../Charts/CustomersCharts'
import ReportsCharts from '../Charts/ReportsCharts'
import FinancialTable from '../TablePreview/FinancialTable'
import SalesTable from '../TablePreview/SalesTable'
import ProductsTable from '../TablePreview/ProductsTable'
import CustomersTable from '../TablePreview/CustomersTable'
import InsightList from '../Insights/InsightList'
import AnnualSummary from '../Insights/AnnualSummary'

interface DashboardProps {
  activeView: string
}

const Dashboard: React.FC<DashboardProps> = ({ activeView }) => {
  const { isLoading, error, kpis, sales, expenses, taxes, customers, products, monthlyData } = useData()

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
          <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 text-amber-500">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"></path>
                  <path d="M3 6h18"></path>
                  <path d="M16 10a4 4 0 0 1-8 0"></path>
                </svg>
                Vendas
              </h2>
            </div>

            {/* Filtros */}
            <FiltersBar 
              className="mb-4"
            />
            
            {/* KPIs */}
            <SalesKPICards 
              kpis={kpis} 
              monthlyData={monthlyData}
              className="mb-6"
            />

            {/* Gráficos */}
            <SalesCharts 
              className="mb-6"
            />

            {/* Tabela de Vendas */}
            <SalesTable 
              sales={sales}
              customers={customers}
              className="mb-6"
            />
          </div>
        )
      
      case 'Produtos':
        return (
          <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 text-amber-500">
                  <path d="m7 21 4.3-4.3"></path>
                  <path d="M22 13V7l-5-5H8a2 2 0 0 0-2 2v2"></path>
                  <path d="M19 17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l5 5h3a2 2 0 0 1 2 2Z"></path>
                </svg>
                Produtos
              </h2>
            </div>

            {/* Filtros */}
            <FiltersBar 
              className="mb-4"
            />
            
            {/* KPIs */}
            <ProductsKPICards 
              className="mb-6"
            />

            {/* Gráficos */}
            <ProductsCharts 
              className="mb-6"
            />

            {/* Tabela de Produtos */}
            <ProductsTable 
              products={products}
              sales={sales}
              className="mb-6"
            />
          </div>
        )
      
      case 'Clientes':
        return (
          <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 text-blue-500">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
                Clientes
              </h2>
            </div>

            {/* Filtros */}
            <FiltersBar 
              className="mb-4"
            />
            
            {/* KPIs */}
            <CustomersKPICards 
              customers={customers}
              sales={sales}
              className="mb-6"
            />

            {/* Gráficos */}
            <CustomersCharts 
              className="mb-6"
            />

            {/* Tabela de Clientes */}
            <CustomersTable 
              customers={customers}
              sales={sales}
              className="mb-6"
            />
          </div>
        )
      
      case 'Relatórios':
        return (
          <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 text-amber-500">
                  <path d="M3 3v18h18"></path>
                  <path d="m19 9-5 5-4-4-3 3"></path>
                </svg>
                Relatórios e Análises
              </h2>
            </div>

            {/* Filtros */}
            <FiltersBar 
              className="mb-4"
            />
            
            {/* Resumo Anual */}
            <div className="mb-6">
              <AnnualSummary />
            </div>

            {/* Insights */}
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Insights de Negócio</h3>
              <InsightList maxInsights={6} />
            </div>

            {/* Gráficos */}
            <div className="mb-6">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Métricas Detalhadas</h3>
              <ReportsCharts />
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