import { useState } from 'react'
import { DataProvider } from './context/DataContext'
import Header from './components/Layout/Header'
import Sidebar from './components/Layout/Sidebar'
import Dashboard from './components/Layout/Dashboard'
import { ThemeProvider } from './context/ThemeContext'

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <ThemeProvider>
      <DataProvider>
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
          <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
          
          <div className="flex">
            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            
            <main className={`flex-1 transition-all duration-300 ${
              sidebarOpen ? 'lg:ml-64' : 'ml-0'
            }`}>
              <div className="p-6">
                <Dashboard />
              </div>
            </main>
          </div>
        </div>
      </DataProvider>
    </ThemeProvider>
  )
}

export default App