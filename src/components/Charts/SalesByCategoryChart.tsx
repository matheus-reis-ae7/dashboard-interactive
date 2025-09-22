import React, { useMemo } from 'react';
import ChartContainer from './ChartContainer';
import { CategoryData } from '../../types';

interface SalesByCategoryChartProps {
  data: CategoryData[];
}

const SalesByCategoryChart: React.FC<SalesByCategoryChartProps> = ({ data }) => {
  const chartData = useMemo(() => {
    // Geração de cores para cada categoria
    const generateColors = (length: number) => {
      const baseColors = [
        'rgba(245, 158, 11, 0.8)',  // Âmbar
        'rgba(59, 130, 246, 0.8)',  // Azul
        'rgba(16, 185, 129, 0.8)',  // Verde
        'rgba(239, 68, 68, 0.8)',   // Vermelho
        'rgba(139, 92, 246, 0.8)',  // Roxo
      ];
      
      return Array.from({ length }, (_, i) => baseColors[i % baseColors.length]);
    };
    
    const colors = generateColors(data.length);
    const borderColors = colors.map(color => color.replace('0.8)', '1)'));

    return {
      labels: data.map(item => item.category),
      datasets: [
        {
          data: data.map(item => item.revenue),
          backgroundColor: colors,
          borderColor: borderColors,
          borderWidth: 1,
          hoverOffset: 15
        }
      ]
    };
  }, [data]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          boxWidth: 12,
          padding: 15
        }
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            const label = context.label || '';
            const value = context.parsed;
            const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0);
            const percentage = Math.round((value / total) * 100);
            return `${label}: R$ ${value.toLocaleString('pt-BR')} (${percentage}%)`;
          }
        }
      }
    }
  };

  const chartConfig = {
    type: 'pie' as const,
    data: chartData,
    options: chartOptions,
    title: 'Vendas por Categoria'
  };

  return (
    <ChartContainer
      title="Vendas por Categoria"
      description="Distribuição das vendas por categoria de produtos"
      config={chartConfig}
    />
  );
};

export default SalesByCategoryChart;