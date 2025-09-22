import React, { useMemo } from 'react';
import ChartContainer from './ChartContainer';
import { Product, Sale, ChartConfig } from '../../types';

interface ProductsRevenueChartProps {
  products: Product[];
  sales: Sale[];
  height?: number;
}

const ProductsRevenueChart: React.FC<ProductsRevenueChartProps> = ({ products, sales, height = 300 }) => {
  // Calcular receita por produto
  const chartData = useMemo(() => {
    const productRevenue: Record<string, number> = {};
    
    // Calcular receita total por produto
    sales.forEach(sale => {
      if (!productRevenue[sale.product]) {
        productRevenue[sale.product] = 0;
      }
      productRevenue[sale.product] += sale.total;
    });
    
    // Ordenar por receita e obter os top 10
    const topProducts = Object.entries(productRevenue)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 10);
    
    const labels = topProducts.map(([product]) => product);
    const revenueData = topProducts.map(([, revenue]) => revenue);
    
    return {
      labels,
      datasets: [
        {
          label: 'Receita (R$)',
          data: revenueData,
          backgroundColor: 'rgba(245, 158, 11, 0.6)',
          borderColor: 'rgb(245, 158, 11)',
          borderWidth: 1,
          borderRadius: 6,
          maxBarThickness: 40,
        },
      ],
    };
  }, [sales]);

  const options = {
    maintainAspectRatio: false,
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: 'Produtos com Maior Receita',
        font: {
          size: 16,
          weight: 'bold',
        },
        padding: {
          top: 20,
          bottom: 20,
        },
        color: '#4B5563',
      },
      tooltip: {
        callbacks: {
          label: (context: any) => {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            if (context.parsed.y !== null) {
              label += new Intl.NumberFormat('pt-BR', {
                style: 'currency',
                currency: 'BRL',
              }).format(context.parsed.y);
            }
            return label;
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          maxRotation: 45,
          minRotation: 45,
          callback: function(value: any, index: number) {
            const label = this.getLabelForValue(value);
            return label.length > 20 ? label.substring(0, 18) + '...' : label;
          },
        },
      },
      y: {
        beginAtZero: true,
        ticks: {
          callback: function(value: any) {
            return new Intl.NumberFormat('pt-BR', {
              style: 'currency',
              currency: 'BRL',
              maximumSignificantDigits: 3
            }).format(value);
          },
        },
      },
    },
  };

  const config: ChartConfig = {
    type: 'bar',
    title: 'Produtos com Maior Receita',
    data: chartData,
    options: options,
  };

  return (
    <ChartContainer
      config={config}
      height={height}
    />
  );
};

export default ProductsRevenueChart;