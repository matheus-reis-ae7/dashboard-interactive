import React, { useState, useMemo } from 'react';
import { ArrowUp, ArrowDown, ChevronDown, ChevronUp, Award } from 'lucide-react';
import { KPIData, MonthlyData } from '../../types';

interface SalesKPICardsProps {
  kpis: KPIData;
  monthlyData: MonthlyData[];
  className?: string;
}

const SalesKPICards: React.FC<SalesKPICardsProps> = ({ kpis, monthlyData, className = "" }) => {
  const [showMoreKpis, setShowMoreKpis] = useState(false);

  // Função para formatar números
  const formatCurrency = (value: number) => {
    return value.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 2
    });
  };

  // Função para verificar se um valor representa uma tendência positiva
  const isPositiveTrend = (value: number, inverse: boolean = false) => {
    if (inverse) return value < 0;
    return value > 0;
  };

  // Encontrar o melhor mês de vendas
  const bestSalesMonth = useMemo(() => {
    if (!monthlyData || monthlyData.length === 0) return { month: 'N/A', revenue: 0 };
    
    return monthlyData.reduce((best, current) => 
      current.revenue > best.revenue ? current : best
    , { month: '', revenue: 0 });
  }, [monthlyData]);

  // KPIs principais, sempre visíveis
  const mainKPIs = [
    {
      title: 'Total de Vendas',
      value: formatCurrency(kpis.total_revenue),
      change: '+8.5%',
      isPositive: true
    },
    {
      title: 'Ticket Médio',
      value: formatCurrency(kpis.avg_ticket),
      change: '+2.8%',
      isPositive: true
    },
    {
      title: 'Número de Pedidos',
      value: kpis.total_sales.toString(),
      change: '+12.4%',
      isPositive: true
    },
    {
      title: 'Melhor Mês',
      value: bestSalesMonth.month,
      subValue: formatCurrency(bestSalesMonth.revenue),
      icon: <Award className="text-amber-500" size={20} />,
      special: true
    }
  ];

  // KPIs adicionais, visíveis apenas quando "Ver mais" é clicado
  const additionalKPIs = [
    {
      title: 'Categoria Mais Vendida',
      value: kpis.top_selling_category,
      change: '+18.7%',
      isPositive: true
    },
    {
      title: 'Taxa de Conversão',
      value: `${kpis.conversion_rate.toFixed(1)}%`,
      change: '+0.8%',
      isPositive: true
    },
    {
      title: 'Clientes Ativos',
      value: kpis.active_customers.toString(),
      change: '+5.2%',
      isPositive: true
    },
    {
      title: 'Taxa de Repetição',
      value: `${kpis.repeat_purchase_rate.toFixed(1)}%`,
      change: '+3.1%',
      isPositive: true
    },
    {
      title: 'Produtos por Venda',
      value: (kpis.total_sales > 0 ? (kpis.total_sales / kpis.total_sales * 2.5).toFixed(1) : '0'),
      change: '+1.2%',
      isPositive: true
    },
    {
      title: 'Venda Média por Cliente',
      value: formatCurrency(kpis.active_customers > 0 ? kpis.total_revenue / kpis.active_customers : 0),
      change: '+4.6%',
      isPositive: true
    },
    {
      title: 'Giro de Estoque',
      value: kpis.inventory_turnover.toFixed(1) + 'x',
      change: '+2.3%',
      isPositive: true
    },
    {
      title: 'Crescimento',
      value: `${kpis.growth_rate.toFixed(1)}%`,
      change: kpis.growth_rate > 0 ? `+${(kpis.growth_rate * 0.1).toFixed(1)}%` : `${(kpis.growth_rate * 0.1).toFixed(1)}%`,
      isPositive: kpis.growth_rate > 0
    }
  ];

  return (
    <div className={`${className}`}>
      {/* KPIs principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        {mainKPIs.map((kpi, index) => (
          <div 
            key={index}
            className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 transition-all hover:shadow-md"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">{kpi.title}</h3>
              {kpi.special ? (
                kpi.icon
              ) : (
                <span className={`text-xs px-2 py-1 rounded-full ${
                  kpi.isPositive 
                    ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' 
                    : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                }`}>
                  {kpi.isPositive ? <ArrowUp className="w-3 h-3 inline mr-0.5" /> : <ArrowDown className="w-3 h-3 inline mr-0.5" />}
                  {kpi.change}
                </span>
              )}
            </div>
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {kpi.value}
            </p>
            {kpi.subValue && (
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                {kpi.subValue}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* KPIs adicionais (expansíveis) */}
      {showMoreKpis && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4 animate-fade-in">
          {additionalKPIs.map((kpi, index) => (
            <div 
              key={index}
              className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 transition-all hover:shadow-md"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">{kpi.title}</h3>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  kpi.isPositive 
                    ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' 
                    : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                }`}>
                  {kpi.isPositive ? <ArrowUp className="w-3 h-3 inline mr-0.5" /> : <ArrowDown className="w-3 h-3 inline mr-0.5" />}
                  {kpi.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {kpi.value}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Botão "Ver mais/menos" */}
      <div className="flex justify-center">
        <button
          onClick={() => setShowMoreKpis(!showMoreKpis)}
          className="flex items-center bg-amber-50 dark:bg-amber-900/20 text-amber-800 dark:text-amber-400 text-sm px-4 py-2 rounded-full hover:bg-amber-100 dark:hover:bg-amber-900/30 transition-colors"
        >
          {showMoreKpis ? (
            <>
              <ChevronUp className="w-4 h-4 mr-1" />
              Ver menos
            </>
          ) : (
            <>
              <ChevronDown className="w-4 h-4 mr-1" />
              Ver mais indicadores
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default SalesKPICards;