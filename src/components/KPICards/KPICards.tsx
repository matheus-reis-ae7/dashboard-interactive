import React, { useState } from 'react';
import { ArrowUp, ArrowDown, ChevronDown, ChevronUp } from 'lucide-react';
import { KPIData } from '../../types';

interface KPICardsProps {
  kpis: KPIData;
  className?: string;
}

const KPICards: React.FC<KPICardsProps> = ({ kpis, className = "" }) => {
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

  // KPIs principais, sempre visíveis
  const mainKPIs = [
    {
      title: 'Receita Total',
      value: formatCurrency(kpis.total_revenue),
      change: '+8.5%',
      isPositive: true
    },
    {
      title: 'Lucro Líquido',
      value: formatCurrency(kpis.net_profit),
      change: kpis.growth_rate > 0 ? `+${kpis.growth_rate.toFixed(1)}%` : `${kpis.growth_rate.toFixed(1)}%`,
      isPositive: kpis.growth_rate > 0
    },
    {
      title: 'Margem de Lucro',
      value: `${kpis.profit_margin.toFixed(1)}%`,
      change: '-4.2%',
      isPositive: false
    },
    {
      title: 'Ticket Médio',
      value: formatCurrency(kpis.avg_ticket),
      change: '+2.8%',
      isPositive: true
    }
  ];

  // KPIs adicionais, visíveis apenas quando "Ver mais" é clicado
  const additionalKPIs = [
    {
      title: 'Despesas Operacionais',
      value: formatCurrency(kpis.operational_cost),
      change: '-2.3%',
      isPositive: true
    },
    {
      title: 'Gastos com Marketing',
      value: formatCurrency(kpis.marketing_cost),
      change: '+5.7%',
      isPositive: false
    },
    {
      title: 'Custo de Aquisição',
      value: formatCurrency(kpis.customer_acquisition_cost),
      change: '-1.9%',
      isPositive: true
    },
    {
      title: 'Total de Vendas',
      value: kpis.total_sales.toString(),
      change: '+12.4%',
      isPositive: true
    },
    {
      title: 'Clientes Ativos',
      value: kpis.active_customers.toString(),
      change: '+5.2%',
      isPositive: true
    },
    {
      title: 'Taxa de Conversão',
      value: `${kpis.conversion_rate.toFixed(1)}%`,
      change: '+0.8%',
      isPositive: true
    },
    {
      title: 'Taxa de Repetição',
      value: `${kpis.repeat_purchase_rate.toFixed(1)}%`,
      change: '+3.1%',
      isPositive: true
    },
    {
      title: 'Retorno sobre Investimento',
      value: `${kpis.return_on_investment.toFixed(1)}%`,
      change: '-1.2%',
      isPositive: false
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

export default KPICards;