import React from 'react';
import MonthlySalesChart from './MonthlySalesChart';
import SalesByCategoryChart from './SalesByCategoryChart';
import SalesByRegionChart from './SalesByRegionChart';
import { useData } from '../../context/DataContext';

interface SalesChartsProps {
  className?: string;
}

const SalesCharts: React.FC<SalesChartsProps> = ({ className = "" }) => {
  const { monthlyData, categoryData, regionData } = useData();

  return (
    <div className={`${className} space-y-6`}>
      {/* Gráfico de vendas mensais em tela cheia */}
      <div className="w-full">
        <MonthlySalesChart data={monthlyData} height={400} />
      </div>
      
      {/* Gráficos de vendas por categoria e região em duas colunas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SalesByCategoryChart data={categoryData} />
        <SalesByRegionChart data={regionData} />
      </div>
    </div>
  );
};

export default SalesCharts;