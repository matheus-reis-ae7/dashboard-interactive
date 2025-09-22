import React from 'react';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title, 
  Tooltip, 
  Legend, 
  ArcElement, 
  PointElement, 
  LineElement 
} from 'chart.js';
import { Bar, Pie, Line } from 'react-chartjs-2';
import { ChartConfig } from '../../types';

// Registrar os componentes do Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface ChartContainerProps {
  title?: string;
  description?: string;
  className?: string;
  config: ChartConfig;
  height?: number;
}

const ChartContainer: React.FC<ChartContainerProps> = ({ 
  title, 
  description, 
  className = "", 
  config,
  height = 300
}) => {
  // Determinar qual tipo de gráfico renderizar
  const renderChart = () => {
    switch (config.type) {
      case 'bar':
        return <Bar data={config.data} options={config.options} />;
      case 'pie':
      case 'doughnut':
        return <Pie data={config.data} options={config.options} />;
      case 'line':
      case 'area':
        return <Line data={config.data} options={config.options} />;
      default:
        return <div className="text-gray-400">Tipo de gráfico não suportado</div>;
    }
  };

  return (
    <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-5 ${className}`}>
      {title && (
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
        </div>
      )}
      
      {description && (
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">{description}</p>
      )}
      
      <div className="relative" style={{ height: `${height}px` }}>
        {renderChart()}
      </div>
    </div>
  );
};

export default ChartContainer;