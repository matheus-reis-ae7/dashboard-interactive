import React, { useEffect, useState } from 'react'
import InsightCard from './InsightCard'
import { InsightItem } from '../../types'
import { InsightsEngine } from '../../lib/insightsEngine'
import { useData } from '../../context/DataContext'
import { AlertTriangle } from 'lucide-react'

interface InsightListProps {
  className?: string
  filterType?: 'all' | 'positive' | 'negative' | 'warning' | 'neutral'
  priorityFilter?: 'all' | 'high' | 'medium' | 'low'
  maxInsights?: number
}

const InsightList: React.FC<InsightListProps> = ({ 
  className = '', 
  filterType = 'all', 
  priorityFilter = 'all',
  maxInsights 
}) => {
  const [insights, setInsights] = useState<InsightItem[]>([])
  const [loading, setLoading] = useState(true)
  const { sales, products, expenses, taxes, employees, customers, error } = useData()

  useEffect(() => {
    if (!sales.length) return

    const insightsEngine = new InsightsEngine({
      sales,
      products,
      expenses,
      taxes,
      employees,
      customers
    })

    // Gerar insights e aplicar filtros
    let generatedInsights = insightsEngine.generateInsights()

    // Filtrar por tipo
    if (filterType !== 'all') {
      generatedInsights = generatedInsights.filter(insight => insight.type === filterType)
    }

    // Filtrar por prioridade
    if (priorityFilter !== 'all') {
      generatedInsights = generatedInsights.filter(insight => insight.priority === priorityFilter)
    }

    // Limitar quantidade
    if (maxInsights) {
      generatedInsights = generatedInsights.slice(0, maxInsights)
    }

    setInsights(generatedInsights)
    setLoading(false)
  }, [sales, products, expenses, taxes, employees, customers, filterType, priorityFilter, maxInsights])

  if (error) {
    return (
      <div className={`p-4 rounded-lg bg-red-50 dark:bg-red-900/20 ${className}`}>
        <div className="flex items-center space-x-2 text-red-600 dark:text-red-400">
          <AlertTriangle size={20} />
          <span>Erro ao carregar insights: {error}</span>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className={`p-4 ${className}`}>
        <div className="animate-pulse space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-32 bg-gray-200 dark:bg-gray-700 rounded-xl" />
          ))}
        </div>
      </div>
    )
  }

  if (!insights.length) {
    return (
      <div className={`p-4 rounded-lg bg-amber-50 dark:bg-amber-900/20 ${className}`}>
        <div className="flex items-center justify-center p-4 text-amber-600 dark:text-amber-400">
          <span>Nenhum insight encontrado com os filtros aplicados.</span>
        </div>
      </div>
    )
  }

  return (
    <div className={`grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 ${className}`}>
      {insights.map((insight, index) => (
        <div 
          key={insight.id} 
          style={{ animationDelay: `${index * 100}ms` }}
          className="animate-fade-in"
        >
          <InsightCard insight={insight} />
        </div>
      ))}
    </div>
  )
}

export default InsightList