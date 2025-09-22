import React, { useMemo } from 'react';
import ChartContainer from './ChartContainer';
import { MonthlyData } from '../../types';

interface RevenueExpensesChartProps {
  data: MonthlyData[];
  height?: number;
}

const RevenueExpensesChart: React.FC<RevenueExpensesChartProps> = ({ data, height = 300 }) => {
  const chartData = useMemo(() => {
    return {
      labels: data.map(item => item.month),
      datasets: [
        {
          label: 'Receita',
          data: data.map(item => item.revenue),
          backgroundColor: 'rgba(16, 185, 129, 0.7)',
          borderColor: 'rgb(16, 185, 129)',
          borderWidth: 1
        },
        {
          label: 'Despesas',
          data: data.map(item => item.expenses + item.taxes),
          backgroundColor: 'rgba(239, 68, 68, 0.7)',
          borderColor: 'rgb(239, 68, 68)',
          borderWidth: 1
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
      tooltip: {
        callbacks: {
          label: function(context: any) {
            const label = context.dataset.label || '';
            const value = context.parsed.y;
            return `${label}: R$ ${value.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
          }
        }
      }
    },
    scales: {
      x: {
        grid: {
          display: false,
        }
      },
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value: any) {
            return 'R$ ' + (value / 1000).toFixed(0) + 'k';
          }
        }
      }
    }
  };

  const chartConfig = {
    type: 'bar' as const,
    data: chartData,
    options: chartOptions,
    title: 'Receita x Despesas por Mês'
  };

  return (
    <ChartContainer
      title="Receita x Despesas por Mês"
      description="Comparação entre a receita total e as despesas (incluindo impostos) ao longo dos meses"
      config={chartConfig}
      height={height}
    />
  );
};

export default RevenueExpensesChart;