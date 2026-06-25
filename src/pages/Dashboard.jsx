import React from 'react';
import { useSalesData } from '../context/SalesDataContext';
import { calculateMean } from '../utils/mean';
import { FiDollarSign, FiShoppingBag, FiTrendingUp, FiAward } from 'react-icons/fi';

const Dashboard = () => {
  const { salesData } = useSalesData();
  const totalRevenue = salesData.reduce((acc, curr) => acc + curr.revenue, 0);
  const totalSalesCount = salesData.reduce((acc, curr) => acc + curr.quantitySold, 0);
  const revenueValues = salesData.map(d => d.revenue);
  const averageRevenue = calculateMean(revenueValues);

  // Best selling product
  const productSales = {};
  salesData.forEach(item => {
    productSales[item.productName] = (productSales[item.productName] || 0) + item.quantitySold;
  });
  
  let bestSellingProduct = '';
  let maxSold = 0;
  for (const [product, count] of Object.entries(productSales)) {
    if (count > maxSold) {
      maxSold = count;
      bestSellingProduct = product;
    }
  }

  const formatCurrency = (val) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(val);

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-primary-600 to-primary-500 rounded-2xl p-8 text-white shadow-lg flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold mb-2">Selamat Datang di Analitik UMKM</h1>
          <p className="text-primary-100 max-w-lg">
            Dashboard ini menerapkan metode statistika dan probabilitas untuk menganalisis kinerja penjualan harian. 
            Navigasikan melalui modul untuk menjelajahi distribusi data, teorema probabilitas, dan perkiraan.
          </p>
        </div>
        <div className="hidden md:block opacity-80">
          <FiTrendingUp size={100} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Revenue */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center space-x-4">
            <div className="bg-blue-50 text-blue-600 p-3 rounded-lg">
              <FiDollarSign size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Total Pendapatan</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalRevenue)}</p>
            </div>
          </div>
        </div>

        {/* Total Sales */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center space-x-4">
            <div className="bg-green-50 text-green-600 p-3 rounded-lg">
              <FiShoppingBag size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Total Barang Terjual</p>
              <p className="text-2xl font-bold text-gray-900">{totalSalesCount} unit</p>
            </div>
          </div>
        </div>

        {/* Average Revenue */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center space-x-4">
            <div className="bg-purple-50 text-purple-600 p-3 rounded-lg">
              <FiTrendingUp size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Rata-rata Pend/Transaksi</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(averageRevenue)}</p>
            </div>
          </div>
        </div>

        {/* Best Selling */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center space-x-4">
            <div className="bg-orange-50 text-orange-600 p-3 rounded-lg">
              <FiAward size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500 font-medium">Produk Terlaris</p>
              <p className="text-xl font-bold text-gray-900 leading-tight">{bestSellingProduct}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
