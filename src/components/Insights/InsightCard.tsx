import React, { useState } from 'react'
import { AlertTriangle, Info, Check, ArrowUp, ArrowDown, ArrowRight } from 'lucide-react'
import { InsightItem } from '../../types'

interface InsightCardProps {
  insight: InsightItem
  className?: string
}

const InsightCard: React.FC<InsightCardProps> = ({ insight, className = '' }) => {
  const [isHovered, setIsHovered] = useState(false)

  // Define cores e ícones com base no tipo e tendência do insight
  const getTypeStyles = () => {
    switch (insight.type) {
      case 'positive':
        return {
          bgColor: 'bg-green-50 dark:bg-green-900/20',
          borderColor: 'border-green-200 dark:border-green-800',
          textColor: 'text-green-700 dark:text-green-400',
          icon: <Check className="w-5 h-5" />
        }
      case 'negative':
        return {
          bgColor: 'bg-red-50 dark:bg-red-900/20',
          borderColor: 'border-red-200 dark:border-red-800',
          textColor: 'text-red-700 dark:text-red-400',
          icon: <AlertTriangle className="w-5 h-5" />
        }
      case 'warning':
        return {
          bgColor: 'bg-amber-50 dark:bg-amber-900/20',
          borderColor: 'border-amber-200 dark:border-amber-800',
          textColor: 'text-amber-700 dark:text-amber-400',
          icon: <AlertTriangle className="w-5 h-5" />
        }
      default:
        return {
          bgColor: 'bg-blue-50 dark:bg-blue-900/20',
          borderColor: 'border-blue-200 dark:border-blue-800',
          textColor: 'text-blue-700 dark:text-blue-400',
          icon: <Info className="w-5 h-5" />
        }
    }
  }

  const getTrendIcon = () => {
    switch (insight.trend) {
      case 'up':
        return <ArrowUp className="w-4 h-4 ml-1 text-green-600 dark:text-green-400" />
      case 'down':
        return <ArrowDown className="w-4 h-4 ml-1 text-red-600 dark:text-red-400" />
      default:
        return <ArrowRight className="w-4 h-4 ml-1 text-gray-500 dark:text-gray-400" />
    }
  }

  const { bgColor, borderColor, textColor, icon } = getTypeStyles()

  const formatValue = (value?: string | number) => {
    if (value === undefined) return ''
    
    if (typeof value === 'number') {
      // Verificar se é uma porcentagem
      if (value <= 100 && insight.description.includes('%')) {
        return `${value.toFixed(1)}%`
      }
      // Formato de moeda para valores grandes
      if (value >= 1000) {
        return `R$ ${value.toLocaleString('pt-BR', { maximumFractionDigits: 2, minimumFractionDigits: 2 })}`
      }
      return value.toLocaleString('pt-BR', { maximumFractionDigits: 2 })
    }
    
    return value
  }

  return (
    <div
      className={`rounded-xl border p-4 shadow-sm ${bgColor} ${borderColor} ${className} 
        transition-all duration-300 ease-in-out 
        ${isHovered ? 'transform scale-[1.03] shadow-md' : ''}
        animate-fade-in`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-center space-x-2">
        <div className={`p-2 rounded-full ${bgColor} ${textColor}`}>
          {icon}
        </div>
        <h3 className="font-semibold text-gray-900 dark:text-white">{insight.title}</h3>
      </div>

      <div className="mt-2 transition-opacity duration-300 ease-in-out">
        {insight.value !== undefined && (
          <div className="flex items-center mt-2">
            <span className="text-2xl font-bold text-gray-900 dark:text-white">
              {formatValue(insight.value)}
            </span>
            {insight.trend && getTrendIcon()}
          </div>
        )}
      </div>

      <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
        {insight.description}
      </p>

      <div className={`mt-3 h-1 w-full rounded-full bg-gray-200 dark:bg-gray-700`}>
        <div 
          className={`h-1 rounded-full ${
            insight.type === 'positive' ? 'bg-green-500' :
            insight.type === 'negative' ? 'bg-red-500' :
            insight.type === 'warning' ? 'bg-amber-500' :
            'bg-blue-500'
          }`}
          style={{ 
            width: insight.priority === 'high' ? '100%' : 
                  insight.priority === 'medium' ? '66%' : '33%' 
          }}
        />
      </div>
    </div>
  )
}

export default InsightCard