import React, { useState } from 'react';
import { useSalesData } from '../context/SalesDataContext';
import { FiEdit2, FiTrash2 } from 'react-icons/fi';
import EditDataModal from '../components/EditDataModal';

const SalesData = () => {
  const { salesData, deleteTransaction, clearAllData, resetData } = useSalesData();
  const [searchTerm, setSearchTerm] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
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

  const handleEditClick = (item) => {
    setEditingItem(item);
    setIsEditModalOpen(true);
  };

  const handleDeleteClick = (id) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus transaksi ini?')) {
      deleteTransaction(id);
    }
  };

  const handleClearAll = () => {
    if (window.confirm('PERINGATAN: Apakah Anda yakin ingin menghapus SEMUA data penjualan? Tindakan ini tidak dapat dibatalkan secara langsung.')) {
      clearAllData();
      setCurrentPage(1);
    }
  };

  const handleReset = () => {
    if (window.confirm('Apakah Anda yakin ingin mereset data ke versi awal bawaan aplikasi? Semua data tambahan Anda akan hilang.')) {
      resetData();
      setCurrentPage(1);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 space-y-4 md:space-y-0">
        <h2 className="text-2xl font-bold text-gray-800">Dataset Penjualan</h2>
        <div className="flex flex-col sm:flex-row w-full md:w-auto items-center space-y-2 sm:space-y-0 sm:space-x-3">
          <input 
            type="text" 
            placeholder="Cari produk atau kategori..." 
            className="w-full sm:w-auto border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            value={searchTerm}
            onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
          />
          <button 
            onClick={handleClearAll}
            className="w-full sm:w-auto px-4 py-2 bg-red-50 text-red-600 border border-red-200 rounded-lg hover:bg-red-100 transition-colors font-medium text-sm whitespace-nowrap"
          >
            Hapus Semua
          </button>
          <button 
            onClick={handleReset}
            className="w-full sm:w-auto px-4 py-2 bg-gray-50 text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-100 transition-colors font-medium text-sm whitespace-nowrap"
          >
            Reset Bawaan
          </button>
        </div>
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
              <th className="p-3 font-semibold text-gray-600 text-center">Aksi</th>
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
                <td className="p-3 text-center">
                  <div className="flex items-center justify-center space-x-3">
                    <button onClick={() => handleEditClick(row)} className="text-blue-500 hover:text-blue-700 transition-colors" title="Ubah Data">
                      <FiEdit2 size={18} />
                    </button>
                    <button onClick={() => handleDeleteClick(row.id)} className="text-red-500 hover:text-red-700 transition-colors" title="Hapus Data">
                      <FiTrash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {currentItems.length === 0 && (
              <tr>
                <td colSpan="7" className="p-6 text-center text-gray-500">Tidak ada data ditemukan</td>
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
      
      <EditDataModal 
        isOpen={isEditModalOpen} 
        onClose={() => { setIsEditModalOpen(false); setEditingItem(null); }} 
        transaction={editingItem} 
      />
    </div>
  );
};

export default SalesData;
