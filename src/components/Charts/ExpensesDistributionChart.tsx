import React, { useMemo } from 'react';
import ChartContainer from './ChartContainer';
import { Expense } from '../../types';

interface ExpensesDistributionChartProps {
  data: Expense[];
  height?: number;
}

const ExpensesDistributionChart: React.FC<ExpensesDistributionChartProps> = ({ data, height = 250 }) => {
  // Calcular distribuição de despesas por categoria
  const chartData = useMemo(() => {
    // Agrupa despesas por categoria
    const categoryExpenses = data.reduce((acc, expense) => {
      const category = expense.category;
      if (!acc[category]) {
        acc[category] = 0;
      }
      acc[category] += expense.amount;
      return acc;
    }, {} as Record<string, number>);

    // Ordenar por valor (do maior para o menor)
    const sortedCategories = Object.keys(categoryExpenses).sort(
      (a, b) => categoryExpenses[b] - categoryExpenses[a]
    );

    // Cores para o gráfico
    const backgroundColors = [
      'rgba(54, 162, 235, 0.8)',  // Azul
      'rgba(255, 99, 132, 0.8)',  // Rosa
      'rgba(255, 206, 86, 0.8)',  // Amarelo
      'rgba(75, 192, 192, 0.8)',  // Verde-água
      'rgba(153, 102, 255, 0.8)', // Roxo
      'rgba(255, 159, 64, 0.8)',  // Laranja
      'rgba(199, 199, 199, 0.8)', // Cinza
    ];

    return {
      labels: sortedCategories,
      datasets: [
        {
          data: sortedCategories.map(category => categoryExpenses[category]),
          backgroundColor: backgroundColors.slice(0, sortedCategories.length),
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
        position: 'right' as const,
        labels: {
          boxWidth: 12,
          padding: 15
        }
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            const label = context.label || '';
            const value = context.raw;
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
    title: 'Distribuição de Despesas'
  };

  return (
    <ChartContainer
      title="Distribuição de Despesas"
      description="Proporção de gastos por categoria"
      config={chartConfig}
      height={height}
    />
  );
};

export default ExpensesDistributionChart;