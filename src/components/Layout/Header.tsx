import React, { useState } from 'react'
import { Menu, HelpCircle, FileText, User, Github, Linkedin } from 'lucide-react'

interface HeaderProps {
  onMenuClick: () => void
}

const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  const [showHelp, setShowHelp] = useState(false)
  return (
    <header className="bg-amber-50 dark:bg-amber-900 shadow-sm border-b border-amber-100 dark:border-amber-800">
      <div className="flex items-center justify-between px-4 py-3">
        {/* Parte esquerda - Logo e menu */}
        <div className="flex items-center space-x-4">
          <button
            onClick={onMenuClick}
            className="p-2 rounded-md hover:bg-amber-100 dark:hover:bg-amber-800 transition-colors lg:hidden"
            aria-label="Menu"
          >
            <Menu className="w-6 h-6 text-amber-600 dark:text-amber-300" />
          </button>
          
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-amber-500 rounded-md flex items-center justify-center">
              <svg className="w-6 h-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a2 2 0 012-2h2a2 2 0 012 2v5m-4 0h4" />
              </svg>
            </div>
          </div>
        </div>
        
        {/* Parte central - Título */}
        <h1 className="text-xl md:text-2xl font-semibold text-gray-900 dark:text-amber-50">Dashboard Loja de Móveis – 2024</h1>
        
        {/* Parte direita - Ícones de ação */}
        <div className="flex items-center space-x-3">
          <button 
            onClick={() => setShowHelp(!showHelp)}
            className="p-1.5 rounded-full hover:bg-amber-100 dark:hover:bg-amber-800 transition-colors relative"
            aria-label="Ajuda"
          >
            <HelpCircle className="w-5 h-5 text-amber-600 dark:text-amber-300" />
            {showHelp && (
              <div className="absolute top-full right-0 mt-2 w-80 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg p-4 z-50">
                <p className="text-sm text-gray-700 dark:text-gray-300">
                  MVP de um dashboard interativo para gestão de loja de móveis, com foco em controle de vendas, clientes e produtos - desenvolvido por Matheus Reis
                </p>
              </div>
            )}
          </button>
          
          <a 
            href="https://github.com/matheus-reis-ae7" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-1.5 rounded-full hover:bg-amber-100 dark:hover:bg-amber-800 transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-5 h-5 text-amber-600 dark:text-amber-300" />
          </a>
          
          <a 
            href="https://www.linkedin.com/in/matheus-reis-ae7tecnologia/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-1.5 rounded-full hover:bg-amber-100 dark:hover:bg-amber-800 transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-5 h-5 text-amber-600 dark:text-amber-300" />
          </a>
          
          <button className="p-1.5 rounded-full hover:bg-amber-100 dark:hover:bg-amber-800 transition-colors" aria-label="Exportar">
            <FileText className="w-5 h-5 text-amber-600 dark:text-amber-300" />
          </button>
          
          <button className="p-1.5 rounded-full hover:bg-amber-100 dark:hover:bg-amber-800 transition-colors" aria-label="Perfil">
            <User className="w-5 h-5 text-amber-600 dark:text-amber-300" />
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header