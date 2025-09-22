import React, { useMemo } from 'react';
import ChartContainer from './ChartContainer';
import { MonthlyData } from '../../types';

interface ProfitChartProps {
  data: MonthlyData[];
  height?: number;
}

const ProfitChart: React.FC<ProfitChartProps> = ({ data, height = 250 }) => {
  const chartData = useMemo(() => {
    return {
      labels: data.map(item => item.month),
      datasets: [
        {
          label: 'Lucro Líquido',
          data: data.map(item => item.profit),
          backgroundColor: data.map(item => 
            item.profit >= 0 
              ? 'rgba(16, 185, 129, 0.7)'  // Verde para lucro
              : 'rgba(239, 68, 68, 0.7)'   // Vermelho para prejuízo
          ),
          borderColor: data.map(item => 
            item.profit >= 0 
              ? 'rgb(16, 185, 129)' 
              : 'rgb(239, 68, 68)'
          ),
          borderWidth: 1,
        }
      ]
    };
  }, [data]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            const value = context.parsed.y;
            const label = value >= 0 ? 'Lucro: ' : 'Prejuízo: ';
            return `${label}R$ ${Math.abs(value).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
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
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)'
        },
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
    title: 'Lucro Líquido Mensal'
  };

  return (
    <ChartContainer
      title="Lucro Líquido Mensal"
      description="Lucro líquido (receita - despesas - impostos) por mês"
      config={chartConfig}
      height={height}
    />
  );
};

export default ProfitChart;