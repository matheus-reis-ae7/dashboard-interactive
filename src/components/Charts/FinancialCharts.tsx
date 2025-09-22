import React from 'react';
import RevenueExpensesChart from '../Charts/RevenueExpensesChart';
import ExpensesDistributionChart from '../Charts/ExpensesDistributionChart';
import ProfitChart from '../Charts/ProfitChart';
import { useData } from '../../context/DataContext';

interface FinancialChartsProps {
  className?: string;
}

const FinancialCharts: React.FC<FinancialChartsProps> = ({ className = "" }) => {
  const { monthlyData, expenses } = useData();

  return (
    <div className={`${className} space-y-6`}>
      {/* Gráfico de receitas x despesas em tela cheia */}
      <div className="w-full">
        <RevenueExpensesChart data={monthlyData} height={400} />
      </div>
      
      {/* Gráficos de distribuição de despesas e lucro líquido em duas colunas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ExpensesDistributionChart data={expenses} />
        <ProfitChart data={monthlyData} />
      </div>
    </div>
  );
};

export default FinancialCharts;