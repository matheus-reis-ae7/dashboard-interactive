import React, { useState } from 'react';
import ChartContainer from './ChartContainer';
import { useData } from '../../context/DataContext';
import { ChevronDown } from 'lucide-react';

interface CustomersChartsProps {
  className?: string;
}

const CustomersCharts: React.FC<CustomersChartsProps> = ({ className = "" }) => {
  const { customers, sales } = useData();
  const [selectedCustomer, setSelectedCustomer] = useState<string>('all');
  const [dropdownOpen, setDropdownOpen] = useState<boolean>(false);

  // Generate purchase timeline data
  const getPurchaseTimelineData = () => {
    // If "all" selected, show overall purchase trend
    if (selectedCustomer === 'all') {
      // Group sales by month
      const monthData: Record<string, number> = {};
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      
      sales.forEach(sale => {
        const date = new Date(sale.date);
        const month = months[date.getMonth()];
        monthData[month] = (monthData[month] || 0) + 1;
      });

      return {
        labels: months,
        datasets: [
          {
            label: 'Compras Totais',
            data: months.map(month => monthData[month] || 0),
            borderColor: 'rgb(59, 130, 246)',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            borderWidth: 2,
            tension: 0.3,
            fill: true,
            pointBackgroundColor: 'rgb(59, 130, 246)',
            pointRadius: 4
          }
        ]
      };
    } else {
      // Show individual customer purchases
      // For demo purposes, we'll create simulated purchase dates
      const selectedCustomerData = customers.find(c => c.id === selectedCustomer);
      if (!selectedCustomerData) return { labels: [], datasets: [] };
      
      // Create purchase timeline based on purchase_count
      // Distribute purchases throughout the year
      const purchaseCount = selectedCustomerData.purchase_count;
      const purchaseDates: string[] = [];
      const purchaseValues: number[] = [];
      
      // Generate some random purchase dates
      const baseDate = new Date('2024-01-01');
      const endDate = new Date('2024-08-31');
      
      for (let i = 0; i < purchaseCount; i++) {
        const randomDays = Math.floor(Math.random() * ((endDate.getTime() - baseDate.getTime()) / (1000 * 60 * 60 * 24)));
        const purchaseDate = new Date(baseDate);
        purchaseDate.setDate(purchaseDate.getDate() + randomDays);
        
        // Format date for display
        const formattedDate = `${purchaseDate.getDate()}/${purchaseDate.getMonth() + 1}`;
        purchaseDates.push(formattedDate);
        
        // Random purchase value between 500 and 5000
        const purchaseValue = 500 + Math.random() * 4500;
        purchaseValues.push(purchaseValue);
      }
      
      // Sort dates chronologically
      const sortedIndices = purchaseDates.map((_, idx) => idx).sort((a, b) => {
        const dateA = purchaseDates[a].split('/');
        const dateB = purchaseDates[b].split('/');
        if (parseInt(dateA[1]) !== parseInt(dateB[1])) {
          return parseInt(dateA[1]) - parseInt(dateB[1]); // Sort by month
        }
        return parseInt(dateA[0]) - parseInt(dateB[0]); // Then by day
      });
      
      const sortedDates = sortedIndices.map(idx => purchaseDates[idx]);
      const sortedValues = sortedIndices.map(idx => purchaseValues[idx]);
      
      return {
        labels: sortedDates,
        datasets: [
          {
            label: 'Valor da Compra (R$)',
            data: sortedValues,
            borderColor: 'rgb(59, 130, 246)',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            borderWidth: 2,
            tension: 0.3,
            fill: true,
            pointBackgroundColor: 'rgb(59, 130, 246)',
            pointRadius: 6
          }
        ]
      };
    }
  };

  // Generate top customers data
  const getTopCustomersData = () => {
    // Sort customers by lifetime value and get top 10
    const topCustomers = [...customers]
      .sort((a, b) => b.lifetime_value - a.lifetime_value)
      .slice(0, 10);
      
    return {
      labels: topCustomers.map(c => c.name.length > 20 ? c.name.substring(0, 20) + '...' : c.name),
      datasets: [
        {
          label: 'Receita Total (R$)',
          data: topCustomers.map(c => c.lifetime_value),
          backgroundColor: 'rgba(234, 88, 12, 0.8)',
          borderColor: 'rgb(234, 88, 12)',
          borderWidth: 1
        }
      ]
    };
  };

  // Generate customer distribution by region data
  const getCustomerRegionData = () => {
    // Count customers by region
    const regionCounts: Record<string, number> = {};
    customers.forEach(c => {
      regionCounts[c.region] = (regionCounts[c.region] || 0) + 1;
    });
    
    // Define colors for regions
    const backgroundColors = [
      'rgba(59, 130, 246, 0.7)', // Blue
      'rgba(16, 185, 129, 0.7)', // Green
      'rgba(245, 158, 11, 0.7)', // Amber
      'rgba(236, 72, 153, 0.7)', // Pink
      'rgba(139, 92, 246, 0.7)', // Purple
      'rgba(6, 182, 212, 0.7)',  // Cyan
      'rgba(249, 115, 22, 0.7)', // Orange
      'rgba(248, 113, 113, 0.7)' // Red
    ];
    
    return {
      labels: Object.keys(regionCounts),
      datasets: [
        {
          data: Object.values(regionCounts),
          backgroundColor: Object.keys(regionCounts).map((_, i) => backgroundColors[i % backgroundColors.length]),
          borderColor: 'rgba(255, 255, 255, 0.8)',
          borderWidth: 1
        }
      ]
    };
  };

  // Customer purchase timeline chart options
  const purchaseTimelineOptions = {
    maintainAspectRatio: false,
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: selectedCustomer === 'all' 
          ? 'Visão Geral de Compras - Todos os Clientes' 
          : `Visão Geral de Compras - ${customers.find(c => c.id === selectedCustomer)?.name || 'Cliente'}`,
        color: 'rgb(107, 114, 128)',
        font: {
          size: 14,
          weight: 'bold'
        }
      },
      legend: {
        display: selectedCustomer !== 'all',
        position: 'top',
      }
    },
    scales: {
      x: {
        title: {
          display: true,
          text: selectedCustomer === 'all' ? 'Mês' : 'Data',
          color: 'rgb(107, 114, 128)'
        },
        grid: {
          display: false
        }
      },
      y: {
        title: {
          display: true,
          text: selectedCustomer === 'all' ? 'Número de Compras' : 'Valor (R$)',
          color: 'rgb(107, 114, 128)'
        },
        beginAtZero: true
      }
    }
  };

  // Top customers chart options
  const topCustomersOptions = {
    indexAxis: 'y' as const,
    maintainAspectRatio: false,
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: 'Top 10 Clientes por Receita',
        color: 'rgb(107, 114, 128)',
        font: {
          size: 14,
          weight: 'bold'
        }
      },
      legend: {
        display: false,
      }
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Receita Total (R$)',
          color: 'rgb(107, 114, 128)'
        },
        ticks: {
          callback: (value: number) => {
            return value.toLocaleString('pt-BR', { minimumFractionDigits: 0 });
          }
        }
      }
    }
  };

  // Customer region distribution chart options
  const regionDistributionOptions = {
    maintainAspectRatio: false,
    responsive: true,
    plugins: {
      title: {
        display: true,
        text: 'Distribuição de Clientes por Região',
        color: 'rgb(107, 114, 128)',
        font: {
          size: 14,
          weight: 'bold'
        }
      },
      legend: {
        position: 'right' as const,
      },
      tooltip: {
        callbacks: {
          label: function(context: any) {
            const label = context.label || '';
            const value = context.parsed || 0;
            const total = context.dataset.data.reduce((a: number, b: number) => a + b, 0);
            const percentage = Math.round((value * 100) / total);
            return `${label}: ${value} clientes (${percentage}%)`;
          }
        }
      }
    }
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Cliente selector for the first chart */}
      <div className="flex justify-end mb-2">
        <div className="relative">
          <button 
            className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-1.5 text-sm flex items-center text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            onClick={() => setDropdownOpen(!dropdownOpen)}
          >
            <span>
              {selectedCustomer === 'all' 
                ? 'Todos os Clientes' 
                : `${customers.find(c => c.id === selectedCustomer)?.name.substring(0, 20) || 'Cliente'}`}
            </span>
            <ChevronDown className="w-4 h-4 ml-2" />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-20 w-64 max-h-80 overflow-y-auto">
              <ul>
                <li>
                  <button
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 ${selectedCustomer === 'all' ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' : ''}`}
                    onClick={() => {
                      setSelectedCustomer('all');
                      setDropdownOpen(false);
                    }}
                  >
                    Todos os Clientes
                  </button>
                </li>
                <li className="border-t border-gray-100 dark:border-gray-700 my-1"></li>
                {customers.map(customer => (
                  <li key={customer.id}>
                    <button
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 ${selectedCustomer === customer.id ? 'bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' : ''}`}
                      onClick={() => {
                        setSelectedCustomer(customer.id);
                        setDropdownOpen(false);
                      }}
                    >
                      {customer.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Full-width customer purchase timeline chart */}
      <ChartContainer 
        className="mb-6" 
        height={350}
        config={{
          type: 'line',
          title: 'Visão Geral de Compras por Cliente',
          data: getPurchaseTimelineData(),
          options: purchaseTimelineOptions
        }} 
      />

      {/* Two-column charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top 10 customers by revenue */}
        <ChartContainer 
          height={500}
          config={{
            type: 'bar',
            title: 'Top 10 Clientes por Receita',
            data: getTopCustomersData(),
            options: topCustomersOptions
          }} 
        />

        {/* Customer distribution by region */}
        <ChartContainer 
          height={500}
          config={{
            type: 'pie',
            title: 'Distribuição de Clientes por Região',
            data: getCustomerRegionData(),
            options: regionDistributionOptions
          }} 
        />
      </div>
    </div>
  );
};

export default CustomersCharts;