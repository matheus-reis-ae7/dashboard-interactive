import React from 'react'
import { ChevronRight, Settings, CreditCard, ShoppingBag, Package, Users, BarChart3 } from 'lucide-react'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
  activeItem: string
  onItemClick: (item: string) => void
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, activeItem, onItemClick }) => {
  const menuItems = [
    { name: 'Financeiro', icon: <CreditCard className="w-5 h-5" /> },
    { name: 'Vendas', icon: <ShoppingBag className="w-5 h-5" /> },
    { name: 'Produtos', icon: <Package className="w-5 h-5" /> },
    { name: 'Clientes', icon: <Users className="w-5 h-5" /> },
    { name: 'Relatórios', icon: <BarChart3 className="w-5 h-5" /> },
  ]

  return (
    <>
      {/* Overlay para telas pequenas */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Barra lateral */}
      <aside 
        className={`fixed top-0 left-0 z-30 h-full w-60 bg-white dark:bg-gray-800 shadow-lg transform transition-transform duration-300 ease-in-out overflow-hidden ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } lg:relative lg:z-0`}
      >
        {/* Cabeçalho da barra lateral */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-amber-500 rounded-md flex items-center justify-center">
              <span className="text-white font-bold text-sm">LM</span>
            </div>
            <h2 className="text-lg font-medium text-gray-900 dark:text-white">Menu</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 lg:hidden"
          >
            <ChevronRight className="w-5 h-5 text-gray-500 dark:text-gray-400" />
          </button>
        </div>

        {/* Menu principal */}
        <div className="h-full flex flex-col">
          <nav className="mt-4">
            <ul className="space-y-1 px-3">
              {menuItems.map((item) => (
                <li key={item.name}>
                  <button 
                    className={`w-full flex items-center px-4 py-2.5 text-left rounded-lg transition-colors duration-200 ${
                      activeItem === item.name 
                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-200 font-medium'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                    onClick={() => onItemClick(item.name)}
                  >
                    <span className="mr-3 text-amber-600 dark:text-amber-500">{item.icon}</span>
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Item Configurações no rodapé */}
          <div className="absolute bottom-0 left-0 right-0 px-3 pb-4">
            <button 
              className="w-full flex items-center px-4 py-2.5 text-left rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
            >
              <span className="mr-3 text-amber-600 dark:text-amber-500"><Settings className="w-5 h-5" /></span>
              Configurações
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar