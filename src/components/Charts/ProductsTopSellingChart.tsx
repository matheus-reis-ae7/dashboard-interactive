import React, { useMemo } from 'react';
import ChartContainer from './ChartContainer';
import { Product, Sale, ChartConfig } from '../../types';

interface ProductsTopSellingChartProps {
  products: Product[];
  sales: Sale[];
}

const ProductsTopSellingChart: React.FC<ProductsTopSellingChartProps> = ({ products, sales }) => {
  // Calcular produtos mais vendidos por quantidade
  const chartData = useMemo(() => {
    const productQuantities: Record<string, number> = {};
    
    // Calcular quantidade total vendida por produto
    sales.forEach(sale => {
      if (!productQuantities[sale.product]) {
        productQuantities[sale.product] = 0;
      }
      productQuantities[sale.product] += sale.quantity;
    });
    
    // Ordenar por quantidade e obter os top 10
    const topProducts = Object.entries(productQuantities)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 10);
    
    const labels = topProducts.map(([product]) => product);
    const quantityData = topProducts.map(([, quantity]) => quantity);
    
    return {
      labels,
      datasets: [
        {
          label: 'Quantidade Vendida',
          data: quantityData,
          backgroundColor: 'rgba(79, 70, 229, 0.6)',
          borderColor: 'rgb(79, 70, 229)',
          borderWidth: 1,
          barPercentage: 0.7,
          borderRadius: 4,
        },
      ],
    };
  }, [sales]);

  const options = {
    indexAxis: 'y' as const,
    maintainAspectRatio: false,
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      title: {
        display: true,
        text: 'Produtos Mais Vendidos',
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
    },
    scales: {
      x: {
        beginAtZero: true,
        grid: {
          display: true,
          color: 'rgba(0, 0, 0, 0.05)',
        },
        ticks: {
          stepSize: 1,
        },
      },
      y: {
        grid: {
          display: false,
        },
        ticks: {
          callback: function(value: any) {
            const label = this.getLabelForValue(value);
            return label.length > 25 ? label.substring(0, 22) + '...' : label;
          },
        },
      },
    },
  };

  const config: ChartConfig = {
    type: 'bar',
    title: 'Produtos Mais Vendidos',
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

export default ProductsTopSellingChart;