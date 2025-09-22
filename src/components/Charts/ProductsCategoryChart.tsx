import React, { useMemo } from 'react';
import ChartContainer from './ChartContainer';
import { Product, Sale, ChartConfig } from '../../types';

interface ProductsCategoryChartProps {
  products: Product[];
  sales: Sale[];
}

const ProductsCategoryChart: React.FC<ProductsCategoryChartProps> = ({ products, sales }) => {
  // Calcular dados de categoria
  const chartData = useMemo(() => {
    // Agrupar vendas por categoria
    const categorySales: Record<string, {revenue: number, quantity: number}> = {};
    
    sales.forEach(sale => {
      if (!categorySales[sale.category]) {
        categorySales[sale.category] = {revenue: 0, quantity: 0};
      }
      categorySales[sale.category].revenue += sale.total;
      categorySales[sale.category].quantity += sale.quantity;
    });
    
    // Preparar dados para o gráfico
    const categories = Object.keys(categorySales);
    const revenueData = categories.map(category => categorySales[category].revenue);
    
    // Gerar cores diferentes para cada categoria
    const generateColors = (count: number) => {
      const baseColors = [
        'rgba(245, 158, 11, 0.7)',  // amber
        'rgba(99, 102, 241, 0.7)',  // indigo
        'rgba(16, 185, 129, 0.7)',  // emerald
        'rgba(239, 68, 68, 0.7)',   // red
        'rgba(139, 92, 246, 0.7)',  // violet
        'rgba(14, 165, 233, 0.7)',  // sky
        'rgba(249, 115, 22, 0.7)',  // orange
        'rgba(236, 72, 153, 0.7)'   // pink
      ];
      
      const borderColors = [
        'rgb(245, 158, 11)',  // amber
        'rgb(99, 102, 241)',  // indigo
        'rgb(16, 185, 129)',  // emerald
        'rgb(239, 68, 68)',   // red
        'rgb(139, 92, 246)',  // violet
        'rgb(14, 165, 233)',  // sky
        'rgb(249, 115, 22)',  // orange
        'rgb(236, 72, 153)'   // pink
      ];
      
      const backgroundColors = [];
      const borders = [];
      
      for (let i = 0; i < count; i++) {
        backgroundColors.push(baseColors[i % baseColors.length]);
        borders.push(borderColors[i % borderColors.length]);
      }
      
      return { backgroundColors, borders };
    };
    
    const { backgroundColors, borders } = generateColors(categories.length);
    
    return {
      labels: categories,
      datasets: [
        {
          data: revenueData,
          backgroundColor: backgroundColors,
          borderColor: borders,
          borderWidth: 1,
          hoverOffset: 10
        }
      ]
    };
  }, [sales]);

  const options = {
    maintainAspectRatio: false,
    responsive: true,
    cutout: '60%',
    plugins: {
      legend: {
        position: 'bottom' as const,
        labels: {
          padding: 20,
          boxWidth: 12,
          usePointStyle: true,
          pointStyle: 'circle'
        }
      },
      title: {
        display: true,
        text: 'Distribuição por Categoria',
        font: {
          size: 16,
          weight: 'bold',
        },
        padding: {
          top: 10,
          bottom: 10,
        },
        color: '#4B5563',
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            const label = context.label || '';
            const value = context.raw;
            const total = context.chart.getDatasetMeta(0).total;
            const percentage = Math.round((value / total) * 100);
            const formattedValue = new Intl.NumberFormat('pt-BR', {
              style: 'currency',
              currency: 'BRL'
            }).format(value);
            return `${label}: ${formattedValue} (${percentage}%)`;
          }
        }
      }
    }
  };

  const config: ChartConfig = {
    type: 'doughnut',
    title: 'Distribuição por Categoria',
    data: chartData,
    options: options,
  };

  return (
    <ChartContainer 
      config={config}
      height={300}
    />
  );
};

export default ProductsCategoryChart;