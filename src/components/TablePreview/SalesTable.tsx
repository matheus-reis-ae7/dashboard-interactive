import React from 'react';
import { Sale, Customer } from '../../types';

interface SalesTableProps {
  sales: Sale[];
  customers: Customer[];
  className?: string;
}

const SalesTable: React.FC<SalesTableProps> = ({
  sales,
  customers,
  className = ""
}) => {
  // Combinar todos os dados de vendas em uma estrutura organizada por mês
  const salesData = React.useMemo(() => {
    const months = [
      'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
      'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
    ];
    
    // Inicializar array com dados para cada mês
    const data = months.map((name, index) => {
      // Filtrar vendas por mês
      const monthSales = sales.filter(s => new Date(s.date).getMonth() === index);
      
      // Calcular totais
      const revenue = monthSales.reduce((sum, s) => sum + s.total, 0);
      const salesCount = monthSales.length;
      const totalProducts = monthSales.reduce((sum, s) => sum + s.quantity, 0);
      const avgTicket = salesCount > 0 ? revenue / salesCount : 0;
      
      // Encontrar clientes únicos
      const uniqueCustomerRegions = [...new Set(monthSales.map(sale => sale.customer_region))];
      const customerCount = uniqueCustomerRegions.length;
      
      // Categorias mais vendidas
      const salesByCategory = monthSales.reduce((acc, s) => {
        acc[s.category] = (acc[s.category] || 0) + s.total;
        return acc;
      }, {} as Record<string, number>);
      
      // Encontrar a categoria mais vendida
      const topCategory = Object.entries(salesByCategory)
        .sort(([, a], [, b]) => b - a)
        .shift();
      
      return {
        month: name,
        monthIndex: index,
        revenue,
        salesCount,
        totalProducts,
        avgTicket,
        customerCount,
        topCategory: topCategory ? topCategory[0] : 'N/A',
        topCategoryValue: topCategory ? topCategory[1] : 0
      };
    });
    
    // Adicionar totais anuais
    const annualData = {
      month: 'Total Anual',
      monthIndex: -1,
      revenue: data.reduce((sum, m) => sum + m.revenue, 0),
      salesCount: data.reduce((sum, m) => sum + m.salesCount, 0),
      totalProducts: data.reduce((sum, m) => sum + m.totalProducts, 0),
      avgTicket: data.reduce((sum, m) => sum + m.avgTicket, 0) / 12,
      customerCount: customers.length,
      topCategory: 'N/A',
      topCategoryValue: 0
    };
    
    // Encontrar a categoria mais vendida do ano
    const annualSalesByCategory = sales.reduce((acc, s) => {
      acc[s.category] = (acc[s.category] || 0) + s.total;
      return acc;
    }, {} as Record<string, number>);
    
    const annualTopCategory = Object.entries(annualSalesByCategory)
      .sort(([, a], [, b]) => b - a)
      .shift();
      
    if (annualTopCategory) {
      annualData.topCategory = annualTopCategory[0];
      annualData.topCategoryValue = annualTopCategory[1];
    }
    
    return [...data, annualData];
  }, [sales, customers]);

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 ${className}`}>
      <div className="p-5 border-b border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Detalhamento de Vendas Anual</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Dados detalhados de vendas de todo o ano
        </p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-700 dark:text-gray-300">
          <thead className="text-xs text-gray-500 dark:text-gray-400 uppercase bg-gray-50 dark:bg-gray-700">
            <tr>
              <th className="px-4 py-3">Mês</th>
              <th className="px-4 py-3">Receita</th>
              <th className="px-4 py-3">Nº Pedidos</th>
              <th className="px-4 py-3">Produtos Vendidos</th>
              <th className="px-4 py-3">Ticket Médio</th>
              <th className="px-4 py-3">Clientes</th>
              <th className="px-4 py-3">Categoria Principal</th>
            </tr>
          </thead>
          <tbody>
            {salesData.map((item) => (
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
                  {item.salesCount}
                </td>
                <td className="px-4 py-3">
                  {item.totalProducts}
                </td>
                <td className="px-4 py-3">
                  R$ {item.avgTicket.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </td>
                <td className="px-4 py-3">
                  {item.customerCount}
                </td>
                <td className="px-4 py-3">
                  <div className="flex flex-col">
                    <span>{item.topCategory}</span>
                    {item.topCategoryValue > 0 && (
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        R$ {item.topCategoryValue.toLocaleString('pt-BR', { minimumFractionDigits: 0 })}
                      </span>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SalesTable;