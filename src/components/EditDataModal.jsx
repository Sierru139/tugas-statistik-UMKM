import React, { useState, useEffect } from 'react';
import { useSalesData } from '../context/SalesDataContext';
import { FiX } from 'react-icons/fi';

const EditDataModal = ({ isOpen, onClose, transaction }) => {
  const { updateTransaction } = useSalesData();
  
  const [formData, setFormData] = useState({
    date: '',
    productName: '',
    category: 'Makanan',
    quantitySold: '',
    unitPrice: ''
  });

  useEffect(() => {
    if (transaction) {
      setFormData({
        date: transaction.date || '',
        productName: transaction.productName || '',
        category: transaction.category || 'Makanan',
        quantitySold: transaction.quantitySold || '',
        unitPrice: transaction.unitPrice || ''
      });
    }
  }, [transaction]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const qty = Number(formData.quantitySold);
    const price = Number(formData.unitPrice);

    if (!formData.productName || price <= 0 || qty <= 0) {
      alert('Harap isi semua kolom dengan benar.');
      return;
    }
    
    updateTransaction(transaction.id, {
      ...formData,
      quantitySold: qty,
      unitPrice: price
    });
    
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center p-5 border-b border-gray-100 bg-gray-50">
          <h3 className="font-bold text-lg text-gray-800">Ubah Transaksi</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <FiX size={24} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Tanggal</label>
            <input 
              type="date" 
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nama Produk</label>
            <input 
              type="text" 
              name="productName"
              placeholder="cth. Nasi Goreng Spesial"
              value={formData.productName}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Kategori</label>
            <select 
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="Makanan">Makanan</option>
              <option value="Minuman">Minuman</option>
              <option value="Snack">Snack</option>
              <option value="Produk Lokal">Produk Lokal</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Kuantitas</label>
              <input 
                type="number" 
                name="quantitySold"
                min="1"
                value={formData.quantitySold}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Harga Satuan (Rp)</label>
              <input 
                type="number" 
                name="unitPrice"
                min="1"
                value={formData.unitPrice}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary-500"
                required
              />
            </div>
          </div>
          
          <div className="bg-blue-50 p-3 rounded-lg mt-2">
            <p className="text-sm text-blue-800 flex justify-between">
              <span>Total Pendapatan:</span>
              <span className="font-bold">Rp {(formData.quantitySold * formData.unitPrice).toLocaleString('id-ID')}</span>
            </p>
          </div>

          <div className="pt-4 flex space-x-3">
            <button 
              type="button" 
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
            >
              Batal
            </button>
            <button 
              type="submit"
              className="flex-1 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
            >
              Ubah Data
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditDataModal;
