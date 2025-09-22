import React from 'react';
import { Sale, Expense, Tax } from '../../types';

interface FinancialTableProps {
  sales: Sale[];
  expenses: Expense[];
  taxes: Tax[];
  className?: string;
}

const FinancialTable: React.FC<FinancialTableProps> = ({
  sales,
  expenses,
  taxes,
  className = ""
}) => {
  // Combinar todos os dados financeiros em uma estrutura organizada por mês
  const financialData = React.useMemo(() => {
    const months = [
      'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
      'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
    ];
    
    // Inicializar array com dados para cada mês
    const data = months.map((name, index) => {
      // Filtrar dados por mês
      const monthSales = sales.filter(s => new Date(s.date).getMonth() === index);
      const monthExpenses = expenses.filter(e => new Date(e.date).getMonth() === index);
      const monthTaxes = taxes.filter(t => new Date(t.date).getMonth() === index);
      
      // Calcular totais
      const revenue = monthSales.reduce((sum, s) => sum + s.total, 0);
      const totalExpenses = monthExpenses.reduce((sum, e) => sum + e.amount, 0);
      const totalTaxes = monthTaxes.reduce((sum, t) => sum + t.tax_amount, 0);
      const profit = revenue - totalExpenses - totalTaxes;
      
      // Calcular detalhes adicionais
      const salesCount = monthSales.length;
      const avgTicket = salesCount > 0 ? revenue / salesCount : 0;
      const profitMargin = revenue > 0 ? (profit / revenue) * 100 : 0;
      
      // Categorizar despesas
      const expenseByCategory = monthExpenses.reduce((acc, e) => {
        acc[e.category] = (acc[e.category] || 0) + e.amount;
        return acc;
      }, {} as Record<string, number>);
      
      // Encontrar as 3 maiores categorias de despesas
      const topExpenses = Object.entries(expenseByCategory)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 3)
        .map(([category, amount]) => ({ category, amount }));
      
      return {
        month: name,
        monthIndex: index,
        revenue,
        expenses: totalExpenses,
        taxes: totalTaxes,
        profit,
        salesCount,
        avgTicket,
        profitMargin,
        topExpenses
      };
    });
    
    // Adicionar totais anuais
    const annualData = {
      month: 'Total Anual',
      monthIndex: -1,
      revenue: data.reduce((sum, m) => sum + m.revenue, 0),
      expenses: data.reduce((sum, m) => sum + m.expenses, 0),
      taxes: data.reduce((sum, m) => sum + m.taxes, 0),
      profit: data.reduce((sum, m) => sum + m.profit, 0),
      salesCount: data.reduce((sum, m) => sum + m.salesCount, 0),
      avgTicket: data.reduce((sum, m) => sum + m.avgTicket, 0) / 12,
      profitMargin: data.reduce((sum, m) => sum + m.profitMargin, 0) / 12,
      topExpenses: [] // Não aplicável para o total anual
    };
    
    return [...data, annualData];
  }, [sales, expenses, taxes]);

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 ${className}`}>
      <div className="p-5 border-b border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Detalhamento Financeiro Anual</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Dados financeiros detalhados de todo o ano
        </p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-700 dark:text-gray-300">
          <thead className="text-xs text-gray-500 dark:text-gray-400 uppercase bg-gray-50 dark:bg-gray-700">
            <tr>
              <th className="px-4 py-3">Mês</th>
              <th className="px-4 py-3">Receita</th>
              <th className="px-4 py-3">Despesas</th>
              <th className="px-4 py-3">Impostos</th>
              <th className="px-4 py-3">Lucro</th>
              <th className="px-4 py-3">Margem</th>
              <th className="px-4 py-3">Vendas</th>
              <th className="px-4 py-3">Ticket Médio</th>
              <th className="px-4 py-3">Principais Gastos</th>
            </tr>
          </thead>
          <tbody>
            {financialData.map((item) => (
              <tr 
                key={item.month} 
                className={`border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 
                  ${item.monthIndex === -1 ? 'font-semibold bg-gray-50 dark:bg-gray-800' : ''}`}
              >
                <td className="px-4 py-3 whitespace-nowrap">{item.month}</td>
                <td className="px-4 py-3">
                  R$ {item.revenue.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </td>
                <td className="px-4 py-3">
                  R$ {item.expenses.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </td>
                <td className="px-4 py-3">
                  R$ {item.taxes.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </td>
                <td className={`px-4 py-3 ${item.profit >= 0 ? 'text-green-600 dark:text-green-500' : 'text-red-600 dark:text-red-500'}`}>
                  R$ {item.profit.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </td>
                <td className={`px-4 py-3 ${item.profitMargin >= 0 ? 'text-green-600 dark:text-green-500' : 'text-red-600 dark:text-red-500'}`}>
                  {item.profitMargin.toFixed(1)}%
                </td>
                <td className="px-4 py-3">{item.salesCount}</td>
                <td className="px-4 py-3">
                  R$ {item.avgTicket.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </td>
                <td className="px-4 py-3">
                  {item.monthIndex === -1 ? (
                    <span className="text-gray-500 dark:text-gray-400">N/A</span>
                  ) : (
                    <div className="flex flex-col gap-1 text-xs">
                      {item.topExpenses.map((exp, i) => (
                        <div key={i}>
                          {exp.category}: R$ {exp.amount.toLocaleString('pt-BR', { minimumFractionDigits: 0 })}
                        </div>
                      ))}
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FinancialTable;