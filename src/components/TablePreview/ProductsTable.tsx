import React, { useMemo, useState } from 'react';
import { ArrowUpDown, ArrowUp, ArrowDown, Search } from 'lucide-react';
import { Product, Sale } from '../../types';

interface ProductsTableProps {
  products: Product[];
  sales: Sale[];
  className?: string;
}

const ProductsTable: React.FC<ProductsTableProps> = ({
  products,
  sales,
  className = ""
}) => {
  const [sortColumn, setSortColumn] = useState<string>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // Calcular dados enriquecidos de produtos
  const enrichedProductsData = useMemo(() => {
    // Criar um mapa de vendas por produto
    const productSalesMap: Record<string, {quantity: number, revenue: number}> = {};
    
    sales.forEach(sale => {
      if (!productSalesMap[sale.product]) {
        productSalesMap[sale.product] = {quantity: 0, revenue: 0};
      }
      productSalesMap[sale.product].quantity += sale.quantity;
      productSalesMap[sale.product].revenue += sale.total;
    });
    
    // Adicionar dados de vendas aos produtos
    return products.map(product => {
      const salesData = productSalesMap[product.name] || {quantity: 0, revenue: 0};
      const averagePrice = salesData.quantity > 0 ? salesData.revenue / salesData.quantity : 0;
      const margin = averagePrice > 0 ? ((averagePrice - product.cost_price) / averagePrice) * 100 : 0;
      const stockValue = product.cost_price * product.stock_quantity;
      const potentialRevenue = averagePrice * product.stock_quantity;
      
      return {
        ...product,
        salesQuantity: salesData.quantity,
        salesRevenue: salesData.revenue,
        averagePrice,
        margin,
        stockValue,
        potentialRevenue
      };
    });
  }, [products, sales]);

  // Filtrar produtos por termo de busca
  const filteredProducts = useMemo(() => {
    if (!searchTerm.trim()) return enrichedProductsData;
    
    const lowerCaseSearch = searchTerm.toLowerCase();
    
    return enrichedProductsData.filter(product => 
      product.name.toLowerCase().includes(lowerCaseSearch) || 
      product.category.toLowerCase().includes(lowerCaseSearch) ||
      product.supplier.toLowerCase().includes(lowerCaseSearch)
    );
  }, [enrichedProductsData, searchTerm]);

  // Ordenar produtos
  const sortedProducts = useMemo(() => {
    return [...filteredProducts].sort((a, b) => {
      let comparison = 0;
      
      // Comparar os valores com base na coluna selecionada
      switch (sortColumn) {
        case 'name':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'category':
          comparison = a.category.localeCompare(b.category);
          break;
        case 'supplier':
          comparison = a.supplier.localeCompare(b.supplier);
          break;
        case 'stock':
          comparison = a.stock_quantity - b.stock_quantity;
          break;
        case 'cost':
          comparison = a.cost_price - b.cost_price;
          break;
        case 'sales':
          comparison = a.salesQuantity - b.salesQuantity;
          break;
        case 'revenue':
          comparison = a.salesRevenue - b.salesRevenue;
          break;
        case 'avgPrice':
          comparison = a.averagePrice - b.averagePrice;
          break;
        case 'margin':
          comparison = a.margin - b.margin;
          break;
        case 'stockValue':
          comparison = a.stockValue - b.stockValue;
          break;
        default:
          comparison = 0;
      }
      
      // Ajustar a direção da ordenação
      return sortDirection === 'asc' ? comparison : -comparison;
    });
  }, [filteredProducts, sortColumn, sortDirection]);

  // Paginar os resultados
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return sortedProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [sortedProducts, currentPage]);

  // Manipulador para alternar a ordenação
  const handleSort = (column: string) => {
    if (sortColumn === column) {
      // Se a mesma coluna for clicada novamente, alternar a direção
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      // Se uma nova coluna for clicada, definir essa coluna e ordenação ascendente
      setSortColumn(column);
      setSortDirection('asc');
    }
  };

  // Componente de ícone de ordenação
  const SortIcon = ({ column }: { column: string }) => {
    if (sortColumn !== column) {
      return <ArrowUpDown className="w-4 h-4 ml-1 inline text-gray-400" />;
    }
    return sortDirection === 'asc' 
      ? <ArrowUp className="w-4 h-4 ml-1 inline text-gray-700 dark:text-gray-300" />
      : <ArrowDown className="w-4 h-4 ml-1 inline text-gray-700 dark:text-gray-300" />;
  };

  // Formatar valores monetários
  const formatCurrency = (value: number) => {
    return value.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      minimumFractionDigits: 2
    });
  };

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 ${className}`}>
      <div className="p-5 border-b border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Catálogo Completo de Produtos</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Detalhamento de todos os produtos, estoque, preços e desempenho de vendas
        </p>
        
        {/* Barra de pesquisa */}
        <div className="mt-4 relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="text"
            className="bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg py-2 pl-10 pr-4 w-full max-w-xs text-sm focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500"
            placeholder="Buscar produto, categoria, fornecedor..."
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1); // Voltar para a primeira página ao pesquisar
            }}
          />
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-700 dark:text-gray-300">
          <thead className="text-xs text-gray-500 dark:text-gray-400 uppercase bg-gray-50 dark:bg-gray-700">
            <tr>
              <th 
                className="px-4 py-3 cursor-pointer" 
                onClick={() => handleSort('name')}
              >
                Produto <SortIcon column="name" />
              </th>
              <th 
                className="px-4 py-3 cursor-pointer" 
                onClick={() => handleSort('category')}
              >
                Categoria <SortIcon column="category" />
              </th>
              <th 
                className="px-4 py-3 cursor-pointer" 
                onClick={() => handleSort('supplier')}
              >
                Fornecedor <SortIcon column="supplier" />
              </th>
              <th 
                className="px-4 py-3 cursor-pointer text-right" 
                onClick={() => handleSort('stock')}
              >
                Estoque <SortIcon column="stock" />
              </th>
              <th 
                className="px-4 py-3 cursor-pointer text-right" 
                onClick={() => handleSort('cost')}
              >
                Preço Custo <SortIcon column="cost" />
              </th>
              <th 
                className="px-4 py-3 cursor-pointer text-right" 
                onClick={() => handleSort('avgPrice')}
              >
                Preço Venda <SortIcon column="avgPrice" />
              </th>
              <th 
                className="px-4 py-3 cursor-pointer text-right" 
                onClick={() => handleSort('margin')}
              >
                Margem <SortIcon column="margin" />
              </th>
              <th 
                className="px-4 py-3 cursor-pointer text-right" 
                onClick={() => handleSort('sales')}
              >
                Vendas <SortIcon column="sales" />
              </th>
              <th 
                className="px-4 py-3 cursor-pointer text-right" 
                onClick={() => handleSort('revenue')}
              >
                Receita <SortIcon column="revenue" />
              </th>
              <th 
                className="px-4 py-3 cursor-pointer text-right" 
                onClick={() => handleSort('stockValue')}
              >
                Valor Estoque <SortIcon column="stockValue" />
              </th>
            </tr>
          </thead>
          <tbody>
            {paginatedProducts.length > 0 ? (
              paginatedProducts.map((product) => (
                <tr 
                  key={product.id} 
                  className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  <td className="px-4 py-3 whitespace-nowrap font-medium">{product.name}</td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span className="px-2 py-1 text-xs rounded-full bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">{product.supplier}</td>
                  <td className="px-4 py-3 whitespace-nowrap text-right">
                    <span className={`font-medium ${
                      product.stock_quantity <= 10 
                        ? 'text-red-600 dark:text-red-400' 
                        : 'text-gray-900 dark:text-white'
                    }`}>
                      {product.stock_quantity}
                    </span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-right">
                    {formatCurrency(product.cost_price)}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-right">
                    {product.averagePrice > 0 
                      ? formatCurrency(product.averagePrice) 
                      : <span className="text-gray-400">Não vendido</span>
                    }
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-right">
                    {product.averagePrice > 0 ? (
                      <span className={product.margin >= 30 
                        ? 'text-green-600 dark:text-green-400' 
                        : product.margin < 15 
                          ? 'text-red-600 dark:text-red-400'
                          : 'text-yellow-600 dark:text-yellow-400'
                      }>
                        {product.margin.toFixed(1)}%
                      </span>
                    ) : (
                      <span className="text-gray-400">N/A</span>
                    )}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-right">
                    {product.salesQuantity}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-right">
                    {formatCurrency(product.salesRevenue)}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-right">
                    {formatCurrency(product.stockValue)}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={10} className="px-4 py-6 text-center text-gray-500 dark:text-gray-400">
                  {searchTerm 
                    ? 'Nenhum produto encontrado com esses termos de busca.' 
                    : 'Nenhum produto disponível no momento.'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      {/* Paginação */}
      {sortedProducts.length > itemsPerPage && (
        <div className="p-4 border-t border-gray-200 dark:border-gray-700 flex justify-between items-center text-sm">
          <div className="text-gray-500 dark:text-gray-400">
            Mostrando {(currentPage - 1) * itemsPerPage + 1} a {Math.min(currentPage * itemsPerPage, sortedProducts.length)} de {sortedProducts.length} produtos
          </div>
          <div className="flex space-x-2">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className={`px-3 py-1 rounded-md ${
                currentPage === 1 
                  ? 'bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed' 
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              Anterior
            </button>
            <button
              onClick={() => setCurrentPage(p => Math.min(Math.ceil(sortedProducts.length / itemsPerPage), p + 1))}
              disabled={currentPage >= Math.ceil(sortedProducts.length / itemsPerPage)}
              className={`px-3 py-1 rounded-md ${
                currentPage >= Math.ceil(sortedProducts.length / itemsPerPage)
                  ? 'bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              Próxima
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductsTable;