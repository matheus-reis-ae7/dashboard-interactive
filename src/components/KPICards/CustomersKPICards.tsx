import React, { useState, useMemo } from 'react';
import { ArrowUp, ArrowDown, ChevronDown, ChevronUp, Users, UserPlus, Crown, Clock } from 'lucide-react';
import { Customer, Sale } from '../../types';

interface CustomersKPICardsProps {
  customers: Customer[];
  sales: Sale[];
  className?: string;
}

const CustomersKPICards: React.FC<CustomersKPICardsProps> = ({ customers, sales, className = "" }) => {
  const [showMoreKpis, setShowMoreKpis] = useState(false);

  // Função para formatar números
  const formatCurrency = (value: number) => {
    return value.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 2
    });
  };

  // Cálculos para KPIs de clientes
  const kpiData = useMemo(() => {
    if (!customers || customers.length === 0 || !sales || sales.length === 0) {
      return {
        totalCustomers: 0,
        newCustomers: 0,
        vipCustomers: 0,
        avgPurchaseFrequency: 0,
        customerRetention: 0,
        customerLifetimeValue: 0,
        avgOrdersPerCustomer: 0,
        customerAcquisitionRate: 0,
        topCustomerRevenue: 0,
        topCustomerName: 'N/A',
        regionWithMostCustomers: 'N/A',
        customerCount: 0
      };
    }
    
    // Total de clientes ativos
    const totalCustomers = customers.length;
    
    // Novos clientes (simulado como 15% do total para demonstração)
    const newCustomers = Math.floor(totalCustomers * 0.15);
    
    // Clientes VIP (aqueles com lifetime_value acima de 40000)
    const vipCustomers = customers.filter(c => c.lifetime_value > 40000).length;
    
    // Média de frequência de compra (em dias)
    // Cálculo simplificado: assumindo 365 dias / média de compras por cliente
    const avgPurchasesPerCustomer = customers.reduce((sum, c) => sum + c.purchase_count, 0) / totalCustomers;
    const avgPurchaseFrequency = Math.round(365 / avgPurchasesPerCustomer);
    
    // Taxa de retenção de clientes (simulada para demonstração)
    const customerRetention = 65 + Math.random() * 20; // 65-85%
    
    // Valor médio do cliente ao longo do tempo
    const customerLifetimeValue = customers.reduce((sum, c) => sum + c.lifetime_value, 0) / totalCustomers;
    
    // Média de pedidos por cliente
    const avgOrdersPerCustomer = customers.reduce((sum, c) => sum + c.purchase_count, 0) / totalCustomers;
    
    // Taxa de aquisição de clientes (simulada para demonstração)
    const customerAcquisitionRate = 5 + Math.random() * 10; // 5-15%
    
    // Cliente que mais gasta
    const topCustomer = customers.reduce((max, c) => c.lifetime_value > max.lifetime_value ? c : max, { lifetime_value: 0, name: 'N/A' } as Customer);
    
    // Região com mais clientes
    const regionCounts: Record<string, number> = {};
    customers.forEach(c => {
      regionCounts[c.region] = (regionCounts[c.region] || 0) + 1;
    });
    
    let maxCount = 0;
    let regionWithMostCustomers = 'N/A';
    
    Object.entries(regionCounts).forEach(([region, count]) => {
      if (count > maxCount) {
        maxCount = count;
        regionWithMostCustomers = region;
      }
    });
    
    return {
      totalCustomers,
      newCustomers,
      vipCustomers,
      avgPurchaseFrequency,
      customerRetention,
      customerLifetimeValue,
      avgOrdersPerCustomer,
      customerAcquisitionRate,
      topCustomerRevenue: topCustomer.lifetime_value,
      topCustomerName: topCustomer.name,
      regionWithMostCustomers,
      customerCount: maxCount
    };
  }, [customers, sales]);

  // KPIs principais, sempre visíveis
  const mainKPIs = [
    {
      title: 'Total de Clientes Ativos',
      value: kpiData.totalCustomers.toString(),
      change: '+5.8%',
      isPositive: true,
      icon: <Users className="text-blue-500" size={20} />
    },
    {
      title: 'Novos Clientes',
      value: kpiData.newCustomers.toString(),
      change: '+12.3%',
      isPositive: true,
      icon: <UserPlus className="text-green-500" size={20} />
    },
    {
      title: 'Clientes VIP',
      value: kpiData.vipCustomers.toString(),
      change: '+4.2%',
      isPositive: true,
      icon: <Crown className="text-amber-500" size={20} />
    },
    {
      title: 'Frequência Média de Compra',
      value: `${kpiData.avgPurchaseFrequency} dias`,
      change: '-2.1%',
      isPositive: true, // Menos dias entre compras é positivo
      icon: <Clock className="text-purple-500" size={20} />
    }
  ];

  // KPIs adicionais, visíveis apenas quando "Ver mais" é clicado
  const additionalKPIs = [
    {
      title: 'Taxa de Retenção',
      value: `${kpiData.customerRetention.toFixed(1)}%`,
      change: '+3.5%',
      isPositive: true
    },
    {
      title: 'Valor Médio do Cliente',
      value: formatCurrency(kpiData.customerLifetimeValue),
      change: '+8.7%',
      isPositive: true
    },
    {
      title: 'Pedidos por Cliente',
      value: kpiData.avgOrdersPerCustomer.toFixed(1),
      change: '+6.2%',
      isPositive: true
    },
    {
      title: 'Taxa de Aquisição',
      value: `${kpiData.customerAcquisitionRate.toFixed(1)}%`,
      change: '+2.8%',
      isPositive: true
    },
    {
      title: 'Cliente Top',
      value: kpiData.topCustomerName.length > 15 
        ? kpiData.topCustomerName.substring(0, 15) + '...' 
        : kpiData.topCustomerName,
      subValue: formatCurrency(kpiData.topCustomerRevenue),
      special: true
    },
    {
      title: 'Região Principal',
      value: kpiData.regionWithMostCustomers,
      subValue: `${kpiData.customerCount} clientes`,
      special: true
    },
    {
      title: 'Fidelidade Média',
      value: '1.8 anos',
      change: '+15.2%',
      isPositive: true
    },
    {
      title: 'Taxa de Conversão',
      value: '42.5%',
      change: '+3.8%',
      isPositive: true
    }
  ];

  return (
    <div className={`${className}`}>
      {/* KPIs principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
        {mainKPIs.map((kpi, index) => (
          <div 
            key={index}
            className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 transition-all hover:shadow-md"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">{kpi.title}</h3>
              <span className={`text-xs px-2 py-1 rounded-full ${
                kpi.isPositive 
                  ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' 
                  : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
              }`}>
                {kpi.isPositive ? <ArrowUp className="w-3 h-3 inline mr-0.5" /> : <ArrowDown className="w-3 h-3 inline mr-0.5" />}
                {kpi.change}
              </span>
            </div>
            <div className="flex items-center">
              {kpi.icon && <span className="mr-3">{kpi.icon}</span>}
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {kpi.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* KPIs adicionais (expansíveis) */}
      {showMoreKpis && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4 animate-fade-in">
          {additionalKPIs.map((kpi, index) => (
            <div 
              key={index}
              className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 transition-all hover:shadow-md"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">{kpi.title}</h3>
                {!kpi.special && (
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    kpi.isPositive 
                      ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' 
                      : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                  }`}>
                    {kpi.isPositive ? <ArrowUp className="w-3 h-3 inline mr-0.5" /> : <ArrowDown className="w-3 h-3 inline mr-0.5" />}
                    {kpi.change}
                  </span>
                )}
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {kpi.value}
              </p>
              {kpi.subValue && (
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  {kpi.subValue}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Botão "Ver mais/menos" */}
      <div className="flex justify-center">
        <button
          onClick={() => setShowMoreKpis(!showMoreKpis)}
          className="flex items-center bg-blue-50 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400 text-sm px-4 py-2 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
        >
          {showMoreKpis ? (
            <>
              <ChevronUp className="w-4 h-4 mr-1" />
              Ver menos
            </>
          ) : (
            <>
              <ChevronDown className="w-4 h-4 mr-1" />
              Ver mais indicadores
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default CustomersKPICards;