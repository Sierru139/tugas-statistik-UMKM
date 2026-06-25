import React, { useState } from 'react';
import { useSalesData } from '../context/SalesDataContext';

const SalesData = () => {
  const { salesData } = useSalesData();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'ascending' });
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;

  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  // Filter
  const filteredData = salesData.filter(item => 
    item.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sort
  const sortedData = [...filteredData].sort((a, b) => {
    if (a[sortConfig.key] < b[sortConfig.key]) {
      return sortConfig.direction === 'ascending' ? -1 : 1;
    }
    if (a[sortConfig.key] > b[sortConfig.key]) {
      return sortConfig.direction === 'ascending' ? 1 : -1;
    }
    return 0;
  });

  // Pagination
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = sortedData.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(sortedData.length / itemsPerPage);

  const formatCurrency = (val) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(val);

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Dataset Penjualan</h2>
        <input 
          type="text" 
          placeholder="Cari produk atau kategori..." 
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
          value={searchTerm}
          onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-y border-gray-200">
              <th className="p-3 font-semibold text-gray-600 cursor-pointer" onClick={() => handleSort('date')}>Tanggal</th>
              <th className="p-3 font-semibold text-gray-600 cursor-pointer" onClick={() => handleSort('productName')}>Nama Produk</th>
              <th className="p-3 font-semibold text-gray-600 cursor-pointer" onClick={() => handleSort('category')}>Kategori</th>
              <th className="p-3 font-semibold text-gray-600 cursor-pointer text-right" onClick={() => handleSort('quantitySold')}>Kuantitas</th>
              <th className="p-3 font-semibold text-gray-600 cursor-pointer text-right" onClick={() => handleSort('unitPrice')}>Harga Satuan</th>
              <th className="p-3 font-semibold text-gray-600 cursor-pointer text-right" onClick={() => handleSort('revenue')}>Pendapatan</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.map((row, idx) => (
              <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="p-3 text-gray-800">{row.date}</td>
                <td className="p-3 text-gray-800">{row.productName}</td>
                <td className="p-3 text-gray-600">{row.category}</td>
                <td className="p-3 text-gray-800 text-right">{row.quantitySold}</td>
                <td className="p-3 text-gray-600 text-right">{formatCurrency(row.unitPrice)}</td>
                <td className="p-3 font-medium text-gray-900 text-right">{formatCurrency(row.revenue)}</td>
              </tr>
            ))}
            {currentItems.length === 0 && (
              <tr>
                <td colSpan="6" className="p-6 text-center text-gray-500">Tidak ada data ditemukan</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex justify-between items-center mt-6">
        <span className="text-sm text-gray-500">
          Menampilkan {indexOfFirstItem + 1} hingga {Math.min(indexOfLastItem, sortedData.length)} dari {sortedData.length} entri
        </span>
        <div className="flex space-x-2">
          <button 
            disabled={currentPage === 1} 
            onClick={() => setCurrentPage(p => p - 1)}
            className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 hover:bg-gray-50 transition-colors"
          >
            Sblm
          </button>
          <button 
            disabled={currentPage === totalPages || totalPages === 0} 
            onClick={() => setCurrentPage(p => p + 1)}
            className="px-4 py-2 border border-gray-300 rounded-lg disabled:opacity-50 hover:bg-gray-50 transition-colors"
          >
            Lanjut
          </button>
        </div>
      </div>
    </div>
  );
};

export default SalesData;
