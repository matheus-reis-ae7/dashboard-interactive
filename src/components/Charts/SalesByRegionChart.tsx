import React, { useMemo } from 'react';
import ChartContainer from './ChartContainer';
import { RegionData } from '../../types';

interface SalesByRegionChartProps {
  data: RegionData[];
}

const SalesByRegionChart: React.FC<SalesByRegionChartProps> = ({ data }) => {
  const chartData = useMemo(() => {
    // Mapeamento de cores por região
    const regionColors: Record<string, string> = {
      'Sudeste': 'rgba(245, 158, 11, 0.8)', // Âmbar
      'Sul': 'rgba(59, 130, 246, 0.8)',     // Azul
      'Centro-Oeste': 'rgba(16, 185, 129, 0.8)', // Verde
      'Nordeste': 'rgba(239, 68, 68, 0.8)', // Vermelho
      'Norte': 'rgba(139, 92, 246, 0.8)'    // Roxo
    };
    
    // Ordenar por receita para melhor visualização
    const sortedData = [...data].sort((a, b) => b.revenue - a.revenue);

    return {
      labels: sortedData.map(item => item.region),
      datasets: [
        {
          label: 'Receita',
          data: sortedData.map(item => item.revenue),
          backgroundColor: sortedData.map(item => regionColors[item.region] || 'rgba(156, 163, 175, 0.8)'),
          borderColor: sortedData.map(item => regionColors[item.region]?.replace('0.8)', '1)') || 'rgb(156, 163, 175)'),
          borderWidth: 1,
          borderRadius: 4,
          maxBarThickness: 40
        },
        {
          label: 'Clientes',
          data: sortedData.map(item => item.customers * 1000), // Multiplicando para escala visível
          yAxisID: 'y1',
          type: 'line',
          fill: false,
          borderColor: '#6366F1',
          borderWidth: 2,
          pointRadius: 4,
          pointBackgroundColor: '#6366F1',
          tension: 0.3,
          order: 0
        }
      ]
    };
  }, [data]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            const label = context.dataset.label || '';
            const value = context.parsed.y;
            
            if (label === 'Clientes') {
              return `${label}: ${Math.round(value / 1000)}`;
            }
            return `${label}: R$ ${value.toLocaleString('pt-BR')}`;
          }
        }
      }
    },
    scales: {
      x: {
        grid: {
          display: false
        }
      },
      y: {
        title: {
          display: true,
          text: 'Receita (R$)'
        },
        beginAtZero: true,
        ticks: {
          callback: function(value: any) {
            return 'R$ ' + (value / 1000).toFixed(0) + 'k';
          }
        }
      },
      y1: {
        position: 'right' as const,
        beginAtZero: true,
        title: {
          display: true,
          text: 'Clientes'
        },
        ticks: {
          callback: function(value: any) {
            return (value / 1000).toFixed(0);
          }
        },
        grid: {
          drawOnChartArea: false
        }
      }
    }
  };

  const chartConfig = {
    type: 'bar' as const,
    data: chartData,
    options: chartOptions,
    title: 'Vendas por Região'
  };

  return (
    <>
      <ChartContainer
        title="Vendas por Região"
        description="Distribuição geográfica das vendas com número de clientes por região"
        config={chartConfig}
      />
      <div className="mt-2 text-xs text-gray-500 dark:text-gray-400 italic">
        Barras representam o valor das vendas e a linha representa o número de clientes em cada região.
      </div>
    </>
  );
};

export default SalesByRegionChart;