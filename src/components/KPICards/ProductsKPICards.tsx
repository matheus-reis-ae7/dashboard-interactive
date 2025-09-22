import React, { useState } from 'react';
import { ArrowUp, ArrowDown, ChevronDown, ChevronUp } from 'lucide-react';
import { useData } from '../../context/DataContext';
import { Product, Sale } from '../../types';

interface ProductsKPICardsProps {
  className?: string;
}

const ProductsKPICards: React.FC<ProductsKPICardsProps> = ({ className = "" }) => {
  const { products, sales } = useData();
  const [showMoreKpis, setShowMoreKpis] = useState(false);

  // Função para formatar números
  const formatCurrency = (value: number) => {
    return value.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 2
    });
  };

  // Calcular KPIs relacionados a produtos
  const calculateProductKPIs = (products: Product[], sales: Sale[]) => {
    // Total de produtos em estoque
    const totalProductsInStock = products.reduce((sum, product) => sum + product.stock_quantity, 0);
    
    // Valor total do estoque
    const totalStockValue = products.reduce((sum, product) => sum + (product.cost_price * product.stock_quantity), 0);
    
    // Calcular vendas por produto
    const productSales = sales.reduce((acc, sale) => {
      if (!acc[sale.product]) {
        acc[sale.product] = {
          quantity: 0,
          revenue: 0
        };
      }
      acc[sale.product].quantity += sale.quantity;
      acc[sale.product].revenue += sale.total;
      return acc;
    }, {} as Record<string, { quantity: number; revenue: number }>);
    
    // Produto mais vendido (por quantidade)
    let topSellingProduct = '';
    let maxQuantity = 0;
    
    // Produto com maior receita
    let topRevenueProduct = '';
    let maxRevenue = 0;
    
    Object.entries(productSales).forEach(([product, data]) => {
      if (data.quantity > maxQuantity) {
        maxQuantity = data.quantity;
        topSellingProduct = product;
      }
      
      if (data.revenue > maxRevenue) {
        maxRevenue = data.revenue;
        topRevenueProduct = product;
      }
    });

    // Calcular margens de lucro por produto
    const productProfits = sales.map(sale => {
      const product = products.find(p => p.name === sale.product);
      if (product) {
        const costTotal = product.cost_price * sale.quantity;
        const revenueTotal = sale.total;
        const profitMargin = ((revenueTotal - costTotal) / revenueTotal) * 100;
        return {
          product: sale.product,
          profitMargin
        };
      }
      return null;
    }).filter(Boolean);

    // Agrupar por produto e calcular média de margem
    const productMargins: Record<string, {sum: number, count: number}> = {};
    productProfits.forEach(item => {
      if (item) {
        if (!productMargins[item.product]) {
          productMargins[item.product] = { sum: 0, count: 0 };
        }
        productMargins[item.product].sum += item.profitMargin;
        productMargins[item.product].count += 1;
      }
    });

    // Encontrar produto com maior margem
    let topProfitMarginProduct = '';
    let maxProfitMargin = 0;

    Object.entries(productMargins).forEach(([product, data]) => {
      const avgMargin = data.sum / data.count;
      if (avgMargin > maxProfitMargin) {
        maxProfitMargin = avgMargin;
        topProfitMarginProduct = product;
      }
    });

    // Calcular taxa de giro de estoque (média simples)
    const inventoryTurnover = sales.length > 0 ? sales.reduce((sum, s) => sum + s.quantity, 0) / totalProductsInStock : 0;
    
    // Calcular valor médio de produto
    const avgProductValue = products.length > 0 ? 
      products.reduce((sum, product) => sum + product.cost_price, 0) / products.length : 0;

    // Calcular porcentagem do estoque por categoria
    const stockByCategory: Record<string, {quantity: number, value: number}> = {};
    products.forEach(product => {
      if (!stockByCategory[product.category]) {
        stockByCategory[product.category] = { quantity: 0, value: 0 };
      }
      stockByCategory[product.category].quantity += product.stock_quantity;
      stockByCategory[product.category].value += product.cost_price * product.stock_quantity;
    });

    // Categoria com maior valor em estoque
    let topStockValueCategory = '';
    let maxStockValue = 0;

    Object.entries(stockByCategory).forEach(([category, data]) => {
      if (data.value > maxStockValue) {
        maxStockValue = data.value;
        topStockValueCategory = category;
      }
    });

    return {
      totalProductsInStock,
      totalStockValue,
      topSellingProduct,
      topSellingQuantity: maxQuantity,
      topRevenueProduct,
      topRevenueValue: maxRevenue,
      topProfitMarginProduct,
      topProfitMargin: maxProfitMargin,
      inventoryTurnover,
      avgProductValue,
      topStockValueCategory,
      productCategories: Object.keys(stockByCategory).length
    };
  };

  const productKPIs = calculateProductKPIs(products, sales);

  // KPIs principais, sempre visíveis
  const mainKPIs = [
    {
      title: 'Total de Produtos em Estoque',
      value: productKPIs.totalProductsInStock.toString(),
      change: '+2.5%',
      isPositive: true
    },
    {
      title: 'Valor Total do Estoque',
      value: formatCurrency(productKPIs.totalStockValue),
      change: '+5.8%',
      isPositive: true
    },
    {
      title: 'Produto Mais Vendido',
      value: productKPIs.topSellingProduct,
      change: '+12.3%',
      isPositive: true
    },
    {
      title: 'Produto com Maior Margem',
      value: `${productKPIs.topProfitMargin.toFixed(1)}%`,
      subtitle: productKPIs.topProfitMarginProduct,
      change: '+3.7%',
      isPositive: true
    }
  ];

  // KPIs adicionais, visíveis apenas quando "Ver mais" é clicado
  const additionalKPIs = [
    {
      title: 'Produto com Maior Receita',
      value: productKPIs.topRevenueProduct,
      subtitle: formatCurrency(productKPIs.topRevenueValue),
      change: '+7.2%',
      isPositive: true
    },
    {
      title: 'Categoria com Maior Estoque',
      value: productKPIs.topStockValueCategory,
      subtitle: formatCurrency(productKPIs.totalStockValue / (productKPIs.productCategories || 1)),
      change: '+4.3%',
      isPositive: true
    },
    {
      title: 'Giro de Estoque',
      value: productKPIs.inventoryTurnover.toFixed(2) + 'x',
      change: '+1.5%',
      isPositive: true
    },
    {
      title: 'Valor Médio de Produto',
      value: formatCurrency(productKPIs.avgProductValue),
      change: '+2.1%',
      isPositive: true
    },
    {
      title: 'Categorias de Produtos',
      value: productKPIs.productCategories.toString(),
      change: '0%',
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
            <p className="text-2xl font-bold text-gray-900 dark:text-white">
              {kpi.value}
            </p>
            {kpi.subtitle && (
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 truncate">
                {kpi.subtitle}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* KPIs adicionais (expansíveis) */}
      {showMoreKpis && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-4 mb-4 animate-fade-in">
          {additionalKPIs.map((kpi, index) => (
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
              <p className="text-2xl font-bold text-gray-900 dark:text-white truncate">
                {kpi.value}
              </p>
              {kpi.subtitle && (
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 truncate">
                  {kpi.subtitle}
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
          className="flex items-center bg-amber-50 dark:bg-amber-900/20 text-amber-800 dark:text-amber-400 text-sm px-4 py-2 rounded-full hover:bg-amber-100 dark:hover:bg-amber-900/30 transition-colors"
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

export default ProductsKPICards;