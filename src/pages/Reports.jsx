import React from 'react';
import { useSalesData } from '../context/SalesDataContext';
import { calculateMean } from '../utils';
import { FiPrinter, FiDownload } from 'react-icons/fi';

const Reports = () => {
  const { salesData } = useSalesData();
  const totalTransactions = salesData.length;
  const totalRevenue = salesData.reduce((acc, curr) => acc + curr.revenue, 0);
  const quantities = salesData.map(d => d.quantitySold);
  const totalSold = quantities.reduce((a, b) => a + b, 0);
  const meanQty = calculateMean(quantities);

  const handlePrint = () => {
    window.print();
  };

  const formatCurrency = (val) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(val);

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6 print:hidden">
        <h2 className="text-2xl font-bold text-gray-800">Pembuatan Laporan</h2>
        <div className="space-x-3">
          <button 
            onClick={handlePrint}
            className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center inline-flex space-x-2"
          >
            <FiPrinter size={18} />
            <span>Cetak ke PDF</span>
          </button>
        </div>
      </div>

      {/* Printable Report Container */}
      <div className="bg-white p-10 rounded-xl shadow-sm border border-gray-200 print:shadow-none print:border-none print:p-0">
        <div className="text-center mb-10 pb-6 border-b-2 border-gray-800">
          <h1 className="text-3xl font-bold text-gray-900 uppercase tracking-widest">Laporan Statistik Penjualan</h1>
          <p className="text-gray-500 mt-2 text-lg">Proyek Analitik Data UMKM</p>
          <p className="text-sm text-gray-400 mt-1">Dibuat pada: {new Date().toLocaleDateString('id-ID')}</p>
        </div>

        <div className="mb-8">
          <h3 className="text-xl font-bold text-gray-800 mb-4 border-l-4 border-primary-600 pl-3">1. Ringkasan Eksekutif</h3>
          <p className="text-gray-600 leading-relaxed text-justify mb-4">
            Laporan ini menyajikan analisis statistik dari data penjualan UMKM selama periode yang tercatat.
            Sebanyak <strong>{totalTransactions} transaksi</strong> telah dianalisis, menghasilkan total pendapatan sebesar <strong>{formatCurrency(totalRevenue)}</strong>.
            Total volume barang yang terjual mencapai <strong>{totalSold} unit</strong>.
          </p>
        </div>

        <div className="mb-8 flex space-x-6">
          <div className="flex-1 bg-gray-50 p-4 border border-gray-200 rounded-lg text-center">
            <p className="text-sm text-gray-500 uppercase font-semibold">Total Pendapatan</p>
            <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalRevenue)}</p>
          </div>
          <div className="flex-1 bg-gray-50 p-4 border border-gray-200 rounded-lg text-center">
            <p className="text-sm text-gray-500 uppercase font-semibold">Total Unit</p>
            <p className="text-2xl font-bold text-gray-900">{totalSold}</p>
          </div>
          <div className="flex-1 bg-gray-50 p-4 border border-gray-200 rounded-lg text-center">
            <p className="text-sm text-gray-500 uppercase font-semibold">Rata-rata Qty / Trans</p>
            <p className="text-2xl font-bold text-gray-900">{meanQty.toFixed(2)}</p>
          </div>
        </div>

        <div className="mb-8">
          <h3 className="text-xl font-bold text-gray-800 mb-4 border-l-4 border-primary-600 pl-3">2. Temuan Statistik</h3>
          <ul className="list-disc pl-6 space-y-2 text-gray-600">
            <li>Rata-rata kuantitas barang yang terjual per transaksi menunjukkan perilaku pembelian yang konsisten dari pelanggan.</li>
            <li>Perhitungan Variansi dan Simpangan Baku (tersedia di modul Statistik Deskriptif) menunjukkan dispersi penjualan harian, membantu mengidentifikasi hari-hari penjualan yang sangat fluktuatif.</li>
            <li>Analisis Probabilitas mengungkapkan kemungkinan kategori tertentu untuk dibeli, memberikan wawasan yang dapat ditindaklanjuti untuk pengisian stok (restocking).</li>
          </ul>
        </div>

        <div className="mb-8">
          <h3 className="text-xl font-bold text-gray-800 mb-4 border-l-4 border-primary-600 pl-3">3. Rekomendasi Bisnis</h3>
          <div className="bg-blue-50 border border-blue-100 p-5 rounded-lg text-blue-900 space-y-3">
            <p><strong>Optimalkan Inventaris:</strong> Berdasarkan produk dengan probabilitas tertinggi, tingkatkan stok untuk 2 kategori terlaris.</p>
            <p><strong>Strategi Pemasaran:</strong> Korelasi antara pembelian kuantitas tinggi dan hari-hari tertentu menyarankan untuk menjalankan promosi di luar jam sibuk untuk menyeimbangkan variansi penjualan.</p>
            <p><strong>Bundling Produk:</strong> Manfaatkan wawasan probabilitas gabungan untuk menggabungkan barang-barang yang sering dibeli secara bersamaan.</p>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-gray-200 text-center text-gray-400 text-sm">
          <p>Akhir Laporan</p>
          <p>Proyek Universitas Statistika & Probabilitas</p>
        </div>
      </div>
    </div>
  );
};

export default Reports;
