import React, { useState } from 'react';
import { FiPlayCircle, FiRefreshCw } from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Simulation = () => {
  const [numCustomers, setNumCustomers] = useState(100);
  const [simResults, setSimResults] = useState(null);

  const P_FOOD = 0.40;
  const P_DRINK = 0.35;
  const P_SNACK = 0.15;
  const P_LOCAL = 0.10;

  const runSimulation = () => {
    let foodCount = 0;
    let drinkCount = 0;
    let snackCount = 0;
    let localCount = 0;

    for (let i = 0; i < numCustomers; i++) {
      const rand = Math.random();
      if (rand < P_FOOD) foodCount++;
      else if (rand < P_FOOD + P_DRINK) drinkCount++;
      else if (rand < P_FOOD + P_DRINK + P_SNACK) snackCount++;
      else localCount++;
    }

    setSimResults({
      food: foodCount,
      drink: drinkCount,
      snack: snackCount,
      local: localCount,
      total: numCustomers
    });
  };

  const chartData = simResults ? [
    { name: 'Makanan', expected: numCustomers * P_FOOD, simulated: simResults.food },
    { name: 'Minuman', expected: numCustomers * P_DRINK, simulated: simResults.drink },
    { name: 'Snack', expected: numCustomers * P_SNACK, simulated: simResults.snack },
    { name: 'Produk Lokal', expected: numCustomers * P_LOCAL, simulated: simResults.local },
  ] : [];

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Simulasi Probabilitas Monte Carlo</h2>
        <p className="text-gray-600 mb-6">
          Mensimulasikan perilaku pembelian acak dari N pelanggan berdasarkan probabilitas teoretis yang telah ditentukan.
        </p>

        <div className="flex items-end space-x-4 mb-8 bg-gray-50 p-4 rounded-lg border border-gray-200">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Jumlah Pelanggan (N)</label>
            <input 
              type="number" 
              value={numCustomers}
              onChange={(e) => setNumCustomers(Number(e.target.value))}
              className="border border-gray-300 rounded-lg px-4 py-2 w-48 focus:outline-none focus:ring-2 focus:ring-primary-500"
              min="10"
              max="100000"
            />
          </div>
          <button 
            onClick={runSimulation}
            className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center space-x-2"
          >
            <FiPlayCircle size={18} />
            <span>Jalankan Simulasi</span>
          </button>
        </div>

        {simResults && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-center">
                <p className="text-blue-600 text-sm font-medium mb-1">Pembelian Makanan</p>
                <p className="text-2xl font-bold text-blue-900">{simResults.food}</p>
                <p className="text-xs text-blue-500 mt-1">Hrp: {Math.round(numCustomers * P_FOOD)}</p>
              </div>
              <div className="bg-green-50 p-4 rounded-xl border border-green-100 text-center">
                <p className="text-green-600 text-sm font-medium mb-1">Pembelian Minuman</p>
                <p className="text-2xl font-bold text-green-900">{simResults.drink}</p>
                <p className="text-xs text-green-500 mt-1">Hrp: {Math.round(numCustomers * P_DRINK)}</p>
              </div>
              <div className="bg-orange-50 p-4 rounded-xl border border-orange-100 text-center">
                <p className="text-orange-600 text-sm font-medium mb-1">Pembelian Snack</p>
                <p className="text-2xl font-bold text-orange-900">{simResults.snack}</p>
                <p className="text-xs text-orange-500 mt-1">Hrp: {Math.round(numCustomers * P_SNACK)}</p>
              </div>
              <div className="bg-purple-50 p-4 rounded-xl border border-purple-100 text-center">
                <p className="text-purple-600 text-sm font-medium mb-1">Pembelian Produk Lokal</p>
                <p className="text-2xl font-bold text-purple-900">{simResults.local}</p>
                <p className="text-xs text-purple-500 mt-1">Hrp: {Math.round(numCustomers * P_LOCAL)}</p>
              </div>
            </div>

            <div className="h-80 border-t border-gray-100 pt-8">
              <h3 className="text-center font-semibold text-gray-700 mb-4">Frekuensi yang Diharapkan vs Simulasi</h3>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="expected" name="Teoretis (Harapan)" fill="#94A3B8" />
                  <Bar dataKey="simulated" name="Hasil Simulasi" fill="#3B82F6" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            
            <div className="bg-gray-50 p-4 rounded-lg text-sm text-gray-600">
              <span className="font-semibold text-gray-800">Hukum Bilangan Besar (Law of Large Numbers):</span> Seiring bertambahnya jumlah pelanggan (N), frekuensi relatif simulasi akan semakin mendekati probabilitas teoretis.
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Simulation;
