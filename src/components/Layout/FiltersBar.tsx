import React, { useState } from 'react';
import { Filter, ChevronDown, Search, Tag, MapPin, Package, Calendar, X } from 'lucide-react';
import { useData } from '../../context/DataContext';

interface FiltersBarProps {
  className?: string;
}

const FiltersBar: React.FC<FiltersBarProps> = ({ className = "" }) => {
  const { filters, updateFilters } = useData();
  const [showFilters, setShowFilters] = useState(false);
  const [filterOpen, setFilterOpen] = useState<string | null>(null);
  
  // Opções para filtros
  const months = [
    { id: 'janeiro', label: 'Janeiro' },
    { id: 'fevereiro', label: 'Fevereiro' },
    { id: 'marco', label: 'Março' },
    { id: 'abril', label: 'Abril' },
    { id: 'maio', label: 'Maio' },
    { id: 'junho', label: 'Junho' },
    { id: 'julho', label: 'Julho' },
    { id: 'agosto', label: 'Agosto' },
    { id: 'setembro', label: 'Setembro' },
    { id: 'outubro', label: 'Outubro' },
    { id: 'novembro', label: 'Novembro' },
    { id: 'dezembro', label: 'Dezembro' }
  ];
  
  const periods = [
    { id: 'trimestre1', label: '1º Trimestre' },
    { id: 'trimestre2', label: '2º Trimestre' },
    { id: 'trimestre3', label: '3º Trimestre' },
    { id: 'trimestre4', label: '4º Trimestre' },
    { id: 'semestre1', label: '1º Semestre' },
    { id: 'semestre2', label: '2º Semestre' },
    { id: 'todos', label: 'Todo 2024' }
  ];
  
  // Categorias de produtos (exemplo)
  const categories = [
    'Móveis de Sala',
    'Móveis de Quarto',
    'Decoração',
    'Iluminação',
    'Móveis de Escritório'
  ];
  
  // Regiões (exemplo)
  const regions = [
    'Sudeste',
    'Sul',
    'Centro-Oeste',
    'Nordeste',
    'Norte'
  ];

  const handleFilterClick = (filterName: string) => {
    if (filterOpen === filterName) {
      setFilterOpen(null);
    } else {
      setFilterOpen(filterName);
    }
  };

  const handlePeriodSelection = (period: string) => {
    updateFilters({ periodFilter: period });
    setFilterOpen(null);
  };

  const getCurrentFilterLabel = () => {
    const monthFilter = months.find(m => m.id === filters.periodFilter);
    if (monthFilter) return `${monthFilter.label} 2024`;
    
    const periodFilter = periods.find(p => p.id === filters.periodFilter);
    return periodFilter ? periodFilter.label : 'Todo período';
  };

  const toggleShowFilters = () => {
    setShowFilters(!showFilters);
    setFilterOpen(null);
  };

  return (
    <div className={`${className}`}>
      <div className="flex flex-wrap justify-between items-center gap-2 mb-2">
        <div className="flex items-center">
          <button 
            onClick={toggleShowFilters}
            className="flex items-center text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-amber-600 dark:hover:text-amber-500 mr-4"
          >
            <Filter className="w-4 h-4 mr-1" />
            {showFilters ? 'Ocultar filtros' : 'Mostrar filtros'}
          </button>
          
          {/* Filtro de período sempre visível */}
          <div className="relative">
            <button 
              onClick={() => handleFilterClick('period')}
              className="flex items-center justify-between bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-1.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <Calendar className="mr-2 w-4 h-4 text-amber-500" />
              <span className="mr-1">{getCurrentFilterLabel()}</span>
              <ChevronDown className="w-3 h-3 text-gray-500" />
            </button>
            
            {/* Dropdown para período */}
            {filterOpen === 'period' && (
              <div className="absolute left-0 top-full mt-1 w-64 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-20">
                <div className="p-2">
                  <div className="mb-2 px-3 py-1 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                    Meses
                  </div>
                  <div className="max-h-48 overflow-y-auto">
                    <ul className="space-y-0.5">
                      {months.map((month) => (
                        <li key={month.id}>
                          <button
                            className={`w-full text-left px-3 py-1.5 text-sm rounded-md ${
                              filters.periodFilter === month.id 
                                ? 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200' 
                                : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                            }`}
                            onClick={() => handlePeriodSelection(month.id)}
                          >
                            {month.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="mt-2 mb-1 px-3 py-1 text-xs font-medium text-gray-500 dark:text-gray-400 uppercase border-t border-gray-200 dark:border-gray-700 pt-2">
                    Períodos
                  </div>
                  <div className="max-h-48 overflow-y-auto">
                    <ul className="space-y-0.5">
                      {periods.map((period) => (
                        <li key={period.id}>
                          <button
                            className={`w-full text-left px-3 py-1.5 text-sm rounded-md ${
                              filters.periodFilter === period.id 
                                ? 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200' 
                                : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                            }`}
                            onClick={() => handlePeriodSelection(period.id)}
                          >
                            {period.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Pesquisa */}
        <div className="relative flex-1 max-w-xs ml-auto">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-gray-400" />
            </div>
            <input
              type="text"
              className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg py-1.5 pl-10 pr-4 text-sm w-full focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500"
              placeholder="Pesquisar nos dados..."
            />
          </div>
        </div>
      </div>
      
      {/* Filtros adicionais expansíveis */}
      {showFilters && (
        <div className="bg-gray-50 dark:bg-gray-800/50 p-2 rounded-md mt-2 animate-fade-in">
          <div className="flex flex-wrap gap-2">
            {/* Filtro por categoria */}
            <div className="relative">
              <button 
                onClick={() => handleFilterClick('category')}
                className="flex items-center justify-between bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-1.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <Tag className="mr-2 w-4 h-4 text-amber-500" />
                <span className="mr-1">Categorias</span>
                <ChevronDown className="w-3 h-3 text-gray-500" />
              </button>
              
              {filterOpen === 'category' && (
                <div className="absolute left-0 top-full mt-1 w-56 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-20">
                  <div className="p-2 max-h-60 overflow-y-auto">
                    <ul className="space-y-0.5">
                      {categories.map((category) => (
                        <li key={category}>
                          <label className="flex items-center px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md cursor-pointer">
                            <input
                              type="checkbox"
                              className="w-4 h-4 mr-2 rounded border-gray-300 text-amber-600 focus:ring-amber-500"
                            />
                            {category}
                          </label>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
            
            {/* Filtro por região */}
            <div className="relative">
              <button 
                onClick={() => handleFilterClick('region')}
                className="flex items-center justify-between bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-1.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <MapPin className="mr-2 w-4 h-4 text-amber-500" />
                <span className="mr-1">Regiões</span>
                <ChevronDown className="w-3 h-3 text-gray-500" />
              </button>
              
              {filterOpen === 'region' && (
                <div className="absolute left-0 top-full mt-1 w-56 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-20">
                  <div className="p-2">
                    <ul className="space-y-0.5">
                      {regions.map((region) => (
                        <li key={region}>
                          <label className="flex items-center px-3 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md cursor-pointer">
                            <input
                              type="checkbox"
                              className="w-4 h-4 mr-2 rounded border-gray-300 text-amber-600 focus:ring-amber-500"
                            />
                            {region}
                          </label>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
            
            {/* Filtro por produto */}
            <div className="relative">
              <button 
                onClick={() => handleFilterClick('product')}
                className="flex items-center justify-between bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-lg px-3 py-1.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <Package className="mr-2 w-4 h-4 text-amber-500" />
                <span className="mr-1">Produtos</span>
                <ChevronDown className="w-3 h-3 text-gray-500" />
              </button>
              
              {filterOpen === 'product' && (
                <div className="absolute left-0 top-full mt-1 w-56 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-20">
                  <div className="p-2">
                    <div className="relative mb-2">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-3 w-3 text-gray-400" />
                      <input
                        type="text"
                        className="w-full rounded-md border border-gray-300 dark:border-gray-600 py-1 pl-8 pr-3 text-xs"
                        placeholder="Buscar produtos..."
                      />
                    </div>
                    <div className="max-h-48 overflow-y-auto">
                      <p className="text-xs text-gray-500 italic px-2 py-1">
                        Selecione categorias para filtrar produtos disponíveis
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Botão para limpar filtros */}
            <button
              className="flex items-center bg-gray-200 dark:bg-gray-700 rounded-lg px-3 py-1.5 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              onClick={() => {
                updateFilters({
                  periodFilter: 'todos',
                  categories: [],
                  regions: [],
                  products: []
                });
              }}
            >
              <X className="w-3.5 h-3.5 mr-1 text-gray-500 dark:text-gray-400" />
              Limpar filtros
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FiltersBar;