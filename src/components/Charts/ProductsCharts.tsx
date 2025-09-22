import React from 'react';
import ProductsRevenueChart from './ProductsRevenueChart';
import ProductsTopSellingChart from './ProductsTopSellingChart';
import ProductsCategoryChart from './ProductsCategoryChart';
import { useData } from '../../context/DataContext';

interface ProductsChartsProps {
  className?: string;
}

const ProductsCharts: React.FC<ProductsChartsProps> = ({ className = "" }) => {
  const { products, sales } = useData();

  return (
    <div className={`${className} space-y-6`}>
      {/* Gráfico de Produtos com Maior Receita em tela cheia */}
      <div className="w-full">
        <ProductsRevenueChart products={products} sales={sales} height={400} />
      </div>
      
      {/* Gráficos de Top Produtos e Distribuição por Categoria em duas colunas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ProductsTopSellingChart products={products} sales={sales} />
        <ProductsCategoryChart products={products} sales={sales} />
      </div>
    </div>
  );
};

export default ProductsCharts;