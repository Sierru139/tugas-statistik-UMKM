import React, { useMemo } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  BarChart, Bar, PieChart, Pie, Cell, ScatterChart, Scatter, ZAxis
} from 'recharts';
import { useSalesData } from '../context/SalesDataContext';

const COLORS = ['#2563EB', '#06B6D4', '#10B981', '#F59E0B', '#8B5CF6'];

const Charts = () => {
  const { salesData } = useSalesData();
  
  // 1. Daily Sales Trend
  const dailyData = useMemo(() => {
    const map = {};
    salesData.forEach(item => {
      if (!map[item.date]) {
        map[item.date] = { date: item.date, revenue: 0, quantity: 0 };
      }
      map[item.date].revenue += item.revenue;
      map[item.date].quantity += item.quantitySold;
    });
    return Object.values(map).sort((a, b) => new Date(a.date) - new Date(b.date));
  }, [salesData]);

  // 2. Category Distribution
  const categoryData = useMemo(() => {
    const map = {};
    salesData.forEach(item => {
      map[item.category] = (map[item.category] || 0) + item.revenue;
    });
    return Object.keys(map).map(key => ({ name: key, value: map[key] }));
  }, [salesData]);

  // 3. Scatter Plot (Quantity vs Revenue)
  const scatterData = salesData.map(item => ({
    x: item.quantitySold,
    y: item.revenue,
    z: 1, // just for sizing if needed
    name: item.productName
  }));

  const formatCurrency = (value) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(value);

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Visualisasi Data</h2>
        <p className="text-gray-600">Representasi visual dari distribusi dan tren data penjualan UMKM.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Line Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-4">Tren Pendapatan Penjualan Harian</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={dailyData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="date" tick={{fontSize: 12, fill: '#6B7280'}} tickMargin={10} />
                <YAxis tickFormatter={(val) => `Rp${val/1000}k`} tick={{fontSize: 12, fill: '#6B7280'}} />
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Legend />
                <Line type="monotone" dataKey="revenue" name="Pendapatan" stroke="#2563EB" strokeWidth={3} dot={false} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-4">Kuantitas Terjual Harian</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dailyData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                <XAxis dataKey="date" tick={{fontSize: 12, fill: '#6B7280'}} />
                <YAxis tick={{fontSize: 12, fill: '#6B7280'}} />
                <Tooltip />
                <Legend />
                <Bar dataKey="quantity" name="Kuantitas Terjual" fill="#06B6D4" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-4">Distribusi Pendapatan Berdasarkan Kategori</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => formatCurrency(value)} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Scatter Plot */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-800 mb-4">Sebaran Kuantitas vs Pendapatan</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" dataKey="x" name="Kuantitas" />
                <YAxis type="number" dataKey="y" name="Pendapatan" tickFormatter={(val) => `Rp${val/1000}k`} />
                <ZAxis type="number" dataKey="z" range={[60, 60]} />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} formatter={(val, name, props) => [val, name === 'x' ? 'Kuantitas' : 'Pendapatan']} />
                <Scatter name="Transaksi" data={scatterData} fill="#10B981" fillOpacity={0.6} />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Charts;
