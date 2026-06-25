import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  FiHome, FiDatabase, FiPieChart,
  FiActivity, FiTarget, FiFileText, FiTrendingUp
} from 'react-icons/fi';

const Sidebar = () => {
  const links = [
    { name: 'Ringkasan', path: '/', icon: FiHome },
    { name: 'Data Penjualan', path: '/data', icon: FiDatabase },
    { name: 'Statistik Deskriptif', path: '/statistics', icon: FiPieChart },
    { name: 'Probabilitas', path: '/probability', icon: FiActivity },
    { name: 'Visualisasi Data', path: '/charts', icon: FiTrendingUp },
    { name: 'Simulasi', path: '/simulation', icon: FiTarget },
    { name: 'Laporan', path: '/reports', icon: FiFileText },
  ];

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex flex-col h-full shrink-0">
      <div className="p-6 border-b border-gray-100 flex items-center space-x-3">
        <div className="bg-primary-600 text-white p-2 rounded-lg">
          <FiPieChart size={24} />
        </div>
        <div>
          <h1 className="font-bold text-gray-900 leading-tight">Statistik<br />UMKM<br /></h1>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        <p className="px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Modul</p>
        {links.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-colors font-medium text-sm ${isActive
                ? 'bg-primary-50 text-primary-700'
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`
            }
          >
            <link.icon size={18} className={({ isActive }) => isActive ? 'text-primary-600' : 'text-gray-400'} />
            <span>{link.name}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-gray-200">
        <div className="bg-blue-50 text-blue-800 p-3 rounded-lg text-xs">
          <p className="font-semibold mb-1">Proyek Universitas</p>
          <p className="text-blue-600">Statistika & Probabilitas</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
