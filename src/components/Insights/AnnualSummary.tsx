import React from 'react'
import { useData } from '../../context/DataContext'
import { ArrowUp, ArrowDown, TrendingUp, DollarSign, ShoppingBag, Package, AlertTriangle } from 'lucide-react'

interface AnnualSummaryProps {
  className?: string
  year?: number
}

const AnnualSummary: React.FC<AnnualSummaryProps> = ({ className = '', year = 2024 }) => {
  const { kpis, monthlyData, categoryData, regionData } = useData()

  // Encontrar meses com melhores e piores desempenhos
  const bestMonth = [...monthlyData].sort((a, b) => b.profit - a.profit)[0]
  const worstMonth = [...monthlyData].sort((a, b) => a.profit - b.profit)[0]

  // Encontrar categorias com melhores e piores desempenhos
  const bestCategory = [...categoryData].sort((a, b) => b.revenue - a.revenue)[0]
  const worstCategory = [...categoryData].sort((a, b) => a.revenue - b.revenue)[0]

  // Encontrar região com maior receita
  const bestRegion = [...regionData].sort((a, b) => b.revenue - a.revenue)[0]

  // Calcular totais anuais
  const annualRevenue = monthlyData.reduce((sum, month) => sum + month.revenue, 0)
  const annualExpenses = monthlyData.reduce((sum, month) => sum + month.expenses, 0)
  const annualProfit = monthlyData.reduce((sum, month) => sum + month.profit, 0)
  const annualSales = monthlyData.reduce((sum, month) => sum + month.sales_count, 0)

  // Calcular métricas para o último trimestre
  const lastQuarterMonths = monthlyData.slice(9, 12) // Out, Nov, Dez
  const lastQuarterRevenue = lastQuarterMonths.reduce((sum, month) => sum + month.revenue, 0)
  const lastQuarterSales = lastQuarterMonths.reduce((sum, month) => sum + month.sales_count, 0)
  const lastQuarterProfit = lastQuarterMonths.reduce((sum, month) => sum + month.profit, 0)
  
  // Calcular a proporção que o último trimestre representa no ano
  const lastQuarterRevenuePercentage = ((lastQuarterRevenue / annualRevenue) * 100).toFixed(1)
  const lastQuarterSalesPercentage = ((lastQuarterSales / annualSales) * 100).toFixed(1)
  const lastQuarterProfitPercentage = ((lastQuarterProfit / annualProfit) * 100).toFixed(1)

  // Calcular crescimento comparando primeiro e último trimestre
  const firstQuarterMonths = monthlyData.slice(0, 3) // Jan, Fev, Mar
  const firstQuarterRevenue = firstQuarterMonths.reduce((sum, month) => sum + month.revenue, 0)
  const growthRate = ((lastQuarterRevenue - firstQuarterRevenue) / firstQuarterRevenue * 100).toFixed(1)

  // Determinar alertas e oportunidades
  const hasStrongQ4 = parseFloat(lastQuarterRevenuePercentage) > 30
  const hasPositiveGrowth = parseFloat(growthRate) > 0
  const hasHealthyMargin = kpis.profit_margin > 25

  return (
    <div className={`${className}`}>
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 flex items-center">
          <TrendingUp className="mr-2 text-amber-500" />
          Resumo Anual {year}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {/* Indicadores Financeiros */}
          <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 border border-blue-100 dark:border-blue-800">
            <div className="flex items-center mb-2">
              <DollarSign className="w-5 h-5 text-blue-500 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Financeiro</h3>
            </div>
            <div className="space-y-2">
              <div>
                <span className="text-gray-600 dark:text-gray-400">Receita Total:</span>
                <span className="float-right font-bold text-gray-900 dark:text-white">
                  R$ {annualRevenue.toLocaleString('pt-BR', { maximumFractionDigits: 2 })}
                </span>
              </div>
              <div>
                <span className="text-gray-600 dark:text-gray-400">Despesas Totais:</span>
                <span className="float-right font-bold text-gray-900 dark:text-white">
                  R$ {annualExpenses.toLocaleString('pt-BR', { maximumFractionDigits: 2 })}
                </span>
              </div>
              <div>
                <span className="text-gray-600 dark:text-gray-400">Lucro Líquido:</span>
                <span className="float-right font-bold text-gray-900 dark:text-white">
                  R$ {annualProfit.toLocaleString('pt-BR', { maximumFractionDigits: 2 })}
                </span>
              </div>
              <div>
                <span className="text-gray-600 dark:text-gray-400">Margem de Lucro:</span>
                <span className="float-right font-bold text-gray-900 dark:text-white">
                  {kpis.profit_margin.toFixed(2)}%
                </span>
              </div>
            </div>
          </div>

          {/* Indicadores de Vendas */}
          <div className="bg-amber-50 dark:bg-amber-900/20 rounded-xl p-4 border border-amber-100 dark:border-amber-800">
            <div className="flex items-center mb-2">
              <ShoppingBag className="w-5 h-5 text-amber-500 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Vendas</h3>
            </div>
            <div className="space-y-2">
              <div>
                <span className="text-gray-600 dark:text-gray-400">Total de Vendas:</span>
                <span className="float-right font-bold text-gray-900 dark:text-white">
                  {annualSales}
                </span>
              </div>
              <div>
                <span className="text-gray-600 dark:text-gray-400">Ticket Médio:</span>
                <span className="float-right font-bold text-gray-900 dark:text-white">
                  R$ {(annualRevenue / annualSales).toLocaleString('pt-BR', { maximumFractionDigits: 2 })}
                </span>
              </div>
              <div>
                <span className="text-gray-600 dark:text-gray-400">Melhor Mês:</span>
                <span className="float-right font-bold text-gray-900 dark:text-white">
                  {bestMonth.month}
                </span>
              </div>
              <div>
                <span className="text-gray-600 dark:text-gray-400">Taxa de Crescimento:</span>
                <span className={`float-right font-bold flex items-center ${parseFloat(growthRate) >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                  {parseFloat(growthRate) >= 0 ? <ArrowUp className="w-3 h-3 mr-1" /> : <ArrowDown className="w-3 h-3 mr-1" />}
                  {growthRate}%
                </span>
              </div>
            </div>
          </div>

          {/* Indicadores de Produtos */}
          <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4 border border-green-100 dark:border-green-800">
            <div className="flex items-center mb-2">
              <Package className="w-5 h-5 text-green-500 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Produtos</h3>
            </div>
            <div className="space-y-2">
              <div>
                <span className="text-gray-600 dark:text-gray-400">Melhor Categoria:</span>
                <span className="float-right font-bold text-gray-900 dark:text-white">
                  {bestCategory?.category || '-'}
                </span>
              </div>
              <div>
                <span className="text-gray-600 dark:text-gray-400">Receita da Categoria:</span>
                <span className="float-right font-bold text-gray-900 dark:text-white">
                  R$ {bestCategory?.revenue.toLocaleString('pt-BR', { maximumFractionDigits: 2 }) || '-'}
                </span>
              </div>
              <div>
                <span className="text-gray-600 dark:text-gray-400">Margem da Categoria:</span>
                <span className="float-right font-bold text-gray-900 dark:text-white">
                  {bestCategory?.profit_margin.toFixed(2)}% 
                </span>
              </div>
              <div>
                <span className="text-gray-600 dark:text-gray-400">Melhor Região:</span>
                <span className="float-right font-bold text-gray-900 dark:text-white">
                  {bestRegion?.region || '-'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Análise do último trimestre */}
        <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-4 border border-purple-100 dark:border-purple-800 mb-6">
          <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2">
            Desempenho do 4º Trimestre (Out-Dez)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-3 bg-white dark:bg-gray-800 rounded-lg">
              <div className="text-sm text-gray-500 dark:text-gray-400">Receita</div>
              <div className="text-xl font-bold text-gray-900 dark:text-white">
                R$ {lastQuarterRevenue.toLocaleString('pt-BR', { maximumFractionDigits: 2 })}
              </div>
              <div className="text-sm text-amber-600 dark:text-amber-400">{lastQuarterRevenuePercentage}% do ano</div>
            </div>
            <div className="p-3 bg-white dark:bg-gray-800 rounded-lg">
              <div className="text-sm text-gray-500 dark:text-gray-400">Vendas</div>
              <div className="text-xl font-bold text-gray-900 dark:text-white">
                {lastQuarterSales}
              </div>
              <div className="text-sm text-amber-600 dark:text-amber-400">{lastQuarterSalesPercentage}% do ano</div>
            </div>
            <div className="p-3 bg-white dark:bg-gray-800 rounded-lg">
              <div className="text-sm text-gray-500 dark:text-gray-400">Lucro</div>
              <div className="text-xl font-bold text-gray-900 dark:text-white">
                R$ {lastQuarterProfit.toLocaleString('pt-BR', { maximumFractionDigits: 2 })}
              </div>
              <div className="text-sm text-amber-600 dark:text-amber-400">{lastQuarterProfitPercentage}% do ano</div>
            </div>
          </div>
        </div>

        {/* Insights e alertas */}
        <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
          <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2">
            Insights do Ano
          </h3>
          <ul className="space-y-2">
            {hasStrongQ4 && (
              <li className="flex items-start">
                <div className="mr-2 mt-0.5 text-green-500 dark:text-green-400">
                  <ArrowUp className="w-4 h-4" />
                </div>
                <span className="text-gray-700 dark:text-gray-300">
                  O último trimestre representou uma parte significativa ({lastQuarterRevenuePercentage}%) da receita anual, indicando forte sazonalidade no final do ano.
                </span>
              </li>
            )}
            
            {hasPositiveGrowth ? (
              <li className="flex items-start">
                <div className="mr-2 mt-0.5 text-green-500 dark:text-green-400">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <span className="text-gray-700 dark:text-gray-300">
                  A empresa teve um crescimento de {growthRate}% na receita comparando o último trimestre com o primeiro.
                </span>
              </li>
            ) : (
              <li className="flex items-start">
                <div className="mr-2 mt-0.5 text-amber-500 dark:text-amber-400">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <span className="text-gray-700 dark:text-gray-300">
                  Houve uma queda de {Math.abs(parseFloat(growthRate))}% na receita comparando o último trimestre com o primeiro.
                </span>
              </li>
            )}
            
            {bestCategory && (
              <li className="flex items-start">
                <div className="mr-2 mt-0.5 text-blue-500 dark:text-blue-400">
                  <Package className="w-4 h-4" />
                </div>
                <span className="text-gray-700 dark:text-gray-300">
                  A categoria "{bestCategory.category}" foi a mais lucrativa, representando {((bestCategory.revenue / annualRevenue) * 100).toFixed(1)}% da receita total.
                </span>
              </li>
            )}
            
            {!hasHealthyMargin && (
              <li className="flex items-start">
                <div className="mr-2 mt-0.5 text-amber-500 dark:text-amber-400">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <span className="text-gray-700 dark:text-gray-300">
                  A margem de lucro de {kpis.profit_margin.toFixed(1)}% está abaixo do ideal para o setor. Considere estratégias para reduzir custos ou aumentar preços.
                </span>
              </li>
            )}
            
            {worstMonth && (
              <li className="flex items-start">
                <div className="mr-2 mt-0.5 text-amber-500 dark:text-amber-400">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <span className="text-gray-700 dark:text-gray-300">
                  {worstMonth.month} foi o mês com menor desempenho, com lucro de R$ {worstMonth.profit.toLocaleString('pt-BR', { maximumFractionDigits: 2 })}.
                </span>
              </li>
            )}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default AnnualSummary