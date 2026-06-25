import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { FiPlus } from 'react-icons/fi';
import AddDataModal from './AddDataModal';

const Header = () => {
  const location = useLocation();
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const getPageTitle = () => {
    switch(location.pathname) {
      case '/': return 'Ringkasan Dashboard';
      case '/data': return 'Data Penjualan';
      case '/statistics': return 'Statistik Deskriptif';
      case '/probability': return 'Analisis Probabilitas';
      case '/charts': return 'Visualisasi Data';
      case '/simulation': return 'Simulasi Probabilitas';
      case '/reports': return 'Pembuatan Laporan';
      default: return 'Dashboard';
    }
  };

  return (
    <>
      <header className="bg-white border-b border-gray-200 h-16 flex items-center px-6 shrink-0 justify-between">
        <h2 className="text-lg font-semibold text-gray-800">{getPageTitle()}</h2>
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center space-x-2 bg-primary-50 text-primary-600 hover:bg-primary-100 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors border border-primary-200"
          >
            <FiPlus size={16} />
            <span>Tambah Data</span>
          </button>
          <span className="bg-gray-100 px-3 py-1 rounded-full font-medium text-sm text-gray-500">Tahun Ajaran 2024/2025</span>
        </div>
      </header>
      <AddDataModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default Header;
