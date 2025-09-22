import React, { useMemo } from 'react';
import ChartContainer from './ChartContainer';
import { MonthlyData } from '../../types';

interface MonthlySalesChartProps {
  data: MonthlyData[];
  height?: number;
}

const MonthlySalesChart: React.FC<MonthlySalesChartProps> = ({ data, height = 300 }) => {
  const chartData = useMemo(() => {
    return {
      labels: data.map(item => item.month),
      datasets: [
        {
          label: 'Vendas Mensais',
          data: data.map(item => item.revenue),
          fill: false,
          backgroundColor: 'rgba(245, 158, 11, 0.7)', // Cor âmbar
          borderColor: 'rgb(245, 158, 11)',
          borderWidth: 2,
          tension: 0.4, // Suaviza a linha do gráfico
          pointRadius: 4,
          pointBackgroundColor: 'rgb(245, 158, 11)',
          pointBorderColor: '#fff',
          pointBorderWidth: 2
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
          display: true,
          color: 'rgba(0, 0, 0, 0.05)'
        }
      },
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value: any) {
            return 'R$ ' + (value / 1000).toFixed(0) + 'k';
          }
        },
        grid: {
          display: true,
          color: 'rgba(0, 0, 0, 0.05)'
        }
      }
    }
  };

  const chartConfig = {
    type: 'line' as const,
    data: chartData,
    options: chartOptions,
    title: 'Evolução de Vendas'
  };

  return (
    <ChartContainer
      title="Evolução de Vendas"
      description="Valor total das vendas mês a mês ao longo do ano"
      config={chartConfig}
      height={height}
    />
  );
};

export default MonthlySalesChart;