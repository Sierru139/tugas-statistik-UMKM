import React from 'react';
import { useSalesData } from '../context/SalesDataContext';
import { 
  calculateProbability,
  calculateUnionProbability,
  calculateConditionalProbability
} from '../utils';
import StatFormulaCard from '../components/StatFormulaCard';
import { FiActivity } from 'react-icons/fi';

const ProbabilityAnalysis = () => {
  const { salesData } = useSalesData();
  const totalTransactions = salesData.length;
  
  // A = Customer buys food
  const foodSales = salesData.filter(d => d.category === 'Makanan').length;
  // B = Customer buys drink
  const drinkSales = salesData.filter(d => d.category === 'Minuman').length;
  
  const aIntersectB = 0; // mutually exclusive categories in a single row
  
  const probA = calculateProbability(foodSales, totalTransactions);
  const probB = calculateProbability(drinkSales, totalTransactions);
  const probAandB = calculateProbability(aIntersectB, totalTransactions);
  const probAorB = calculateUnionProbability(probA, probB, probAandB);
  const probAGivenB = calculateConditionalProbability(probAandB, probB);

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Analisis Probabilitas</h2>
        <p className="text-gray-600">
          Analisis kemungkinan kejadian penjualan tertentu.
          Total Ruang Sampel (Transaksi) = {totalTransactions}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <StatFormulaCard 
          title="Probabilitas Makanan P(A)"
          icon={FiActivity}
          colorClass="bg-blue-500"
          formula="P(A) = n(A) / n(S)"
          substitution={`P(Makanan) = ${foodSales} / ${totalTransactions}`}
          result={probA.toFixed(4)}
          interpretation={`Terdapat peluang sebesar ${(probA * 100).toFixed(2)}% bahwa transaksi acak adalah produk makanan.`}
        />

        <StatFormulaCard 
          title="Probabilitas Minuman P(B)"
          icon={FiActivity}
          colorClass="bg-green-500"
          formula="P(B) = n(B) / n(S)"
          substitution={`P(Minuman) = ${drinkSales} / ${totalTransactions}`}
          result={probB.toFixed(4)}
          interpretation={`Terdapat peluang sebesar ${(probB * 100).toFixed(2)}% bahwa transaksi acak adalah produk minuman.`}
        />

        <StatFormulaCard 
          title="Probabilitas Gabungan (Joint) P(A ∩ B)"
          icon={FiActivity}
          colorClass="bg-purple-500"
          formula="P(A ∩ B) = n(A ∩ B) / n(S)"
          substitution={`P(Makanan ∩ Minuman) = ${aIntersectB} / ${totalTransactions}`}
          result={probAandB.toFixed(4)}
          interpretation={`Karena satu transaksi hanya mencatat satu kategori, Makanan dan Minuman saling lepas (mutually exclusive). Peluangnya adalah ${(probAandB * 100).toFixed(2)}%.`}
        />

        <StatFormulaCard 
          title="Probabilitas Gabungan (Union) P(A ∪ B)"
          icon={FiActivity}
          colorClass="bg-orange-500"
          formula="P(A ∪ B) = P(A) + P(B) - P(A ∩ B)"
          substitution={`P(Makanan ∪ Minuman) = ${probA.toFixed(4)} + ${probB.toFixed(4)} - 0`}
          result={probAorB.toFixed(4)}
          interpretation={`Terdapat peluang sebesar ${(probAorB * 100).toFixed(2)}% bahwa sebuah transaksi adalah Makanan atau Minuman.`}
        />
      </div>
    </div>
  );
};

export default ProbabilityAnalysis;
