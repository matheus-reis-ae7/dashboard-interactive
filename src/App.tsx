import { useState } from 'react'
import { DataProvider } from './context/DataContext'
import Header from './components/Layout/Header'
import Sidebar from './components/Layout/Sidebar'
import Dashboard from './components/Layout/Dashboard'
import { ThemeProvider } from './context/ThemeContext'

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeItem, setActiveItem] = useState('Financeiro') // Definir "Financeiro" como tela inicial
  
  // Função para manipular clique nos itens do menu
  const handleItemClick = (item: string) => {
    setActiveItem(item)
    // Em telas pequenas, fechar o sidebar automaticamente após um clique
    if (window.innerWidth < 1024) {
      setSidebarOpen(false)
    }
  }

  return (
    <ThemeProvider>
      <DataProvider>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
          <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
          
          <div className="flex h-[calc(100vh-64px)]">
            {/* Barra lateral */}
            <Sidebar 
              isOpen={sidebarOpen} 
              onClose={() => setSidebarOpen(false)} 
              activeItem={activeItem}
              onItemClick={handleItemClick}
            />
            
            {/* Conteúdo principal */}
            <main className={`flex-1 transition-all duration-300 overflow-y-auto ${
              sidebarOpen ? 'lg:ml-0' : 'ml-0'
            }`}>
              <div className="p-4 md:p-6">
                <Dashboard activeView={activeItem} />
              </div>
            </main>
          </div>
        </div>
      </DataProvider>
    </ThemeProvider>
  )
}

export default App