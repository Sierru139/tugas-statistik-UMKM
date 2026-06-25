import React from 'react';
import { useSalesData } from '../context/SalesDataContext';
import { 
  calculateMean, 
  calculateMedian, 
  calculateMode, 
  calculateVariance, 
  calculateStdDeviation, 
  calculateQuartiles 
} from '../utils';
import StatFormulaCard from '../components/StatFormulaCard';
import { FiPieChart, FiTrendingUp, FiActivity, FiLayers } from 'react-icons/fi';

const DescriptiveStats = () => {
  const { salesData } = useSalesData();
  const quantities = salesData.map(d => d.quantitySold);
  const maxQty = Math.max(...quantities);
  const minQty = Math.min(...quantities);
  const range = maxQty - minQty;
  const n = quantities.length;

  const mean = calculateMean(quantities);
  const median = calculateMedian(quantities);
  const modes = calculateMode(quantities);
  const variance = calculateVariance(quantities);
  const stdDev = calculateStdDeviation(quantities);
  const { q1, q2, q3, iqr } = calculateQuartiles(quantities);

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Statistik Deskriptif</h2>
        <p className="text-gray-600">
          Bagian ini menganalisis tendensi sentral, dispersi, dan posisi dari variabel "Kuantitas Terjual" di seluruh {n} transaksi yang tercatat.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Mean */}
        <StatFormulaCard 
          title="Rata-rata (Mean)"
          icon={FiPieChart}
          colorClass="bg-blue-500"
          formula="X̄ = Σx / n"
          substitution={`X̄ = ${quantities.reduce((a,b)=>a+b,0)} / ${n}`}
          result={mean.toFixed(2)}
          interpretation={`Rata-rata kuantitas terjual per transaksi adalah sekitar ${mean.toFixed(2)} unit.`}
        />

        {/* Median */}
        <StatFormulaCard 
          title="Nilai Tengah (Median)"
          icon={FiActivity}
          colorClass="bg-indigo-500"
          formula="Me = x_((n+1)/2) jika n ganjil, else (x_(n/2) + x_(n/2 + 1))/2"
          substitution={`n=${n} (Genap), Me = rata-rata dari nilai ke-${n/2} dan ke-${(n/2)+1}`}
          result={median}
          interpretation={`Setengah dari transaksi memiliki kuantitas terjual sebanyak ${median} unit atau kurang.`}
        />

        {/* Mode */}
        <StatFormulaCard 
          title="Modus (Mode)"
          icon={FiTrendingUp}
          colorClass="bg-purple-500"
          formula="Mo = nilai yang paling sering muncul dalam dataset"
          substitution={`Frekuensi dihitung, frekuensi tertinggi diidentifikasi`}
          result={modes.join(', ')}
          interpretation={`Kuantitas terjual yang paling umum dalam satu transaksi adalah ${modes.join(' dan ')} unit.`}
        />

        {/* Range */}
        <StatFormulaCard 
          title="Jangkauan (Range)"
          icon={FiLayers}
          colorClass="bg-orange-500"
          formula="Range = Max - Min"
          substitution={`Range = ${maxQty} - ${minQty}`}
          result={range}
          interpretation={`Perbedaan antara kuantitas terjual tertinggi dan terendah adalah ${range} unit.`}
        />

        {/* Variance */}
        <StatFormulaCard 
          title="Variansi (Populasi)"
          icon={FiActivity}
          colorClass="bg-red-500"
          formula="σ² = Σ(x - X̄)² / n"
          substitution={`σ² = Σ(x - ${mean.toFixed(2)})² / ${n}`}
          result={variance.toFixed(2)}
          interpretation={`Rata-rata kuadrat penyimpangan dari mean kuantitas adalah ${variance.toFixed(2)} unit kuadrat.`}
        />

        {/* Standard Deviation */}
        <StatFormulaCard 
          title="Simpangan Baku (Standard Deviation)"
          icon={FiPieChart}
          colorClass="bg-pink-500"
          formula="σ = √(σ²)"
          substitution={`σ = √(${variance.toFixed(2)})`}
          result={stdDev.toFixed(2)}
          interpretation={`Kuantitas terjual biasanya bervariasi sebesar ${stdDev.toFixed(2)} unit dari rata-rata.`}
        />
        
        {/* Quartiles */}
        <StatFormulaCard 
          title="Kuartil Pertama (Q1)"
          icon={FiLayers}
          colorClass="bg-teal-500"
          formula="Q1 = Median dari setengah bagian bawah data"
          substitution={`Median dari ${Math.floor(n/2)} item pertama yang diurutkan`}
          result={q1}
          interpretation={`25% dari transaksi memiliki kuantitas terjual sebanyak ${q1} unit atau kurang.`}
        />
        <StatFormulaCard 
          title="Kuartil Ketiga (Q3)"
          icon={FiLayers}
          colorClass="bg-cyan-500"
          formula="Q3 = Median dari setengah bagian atas data"
          substitution={`Median dari ${Math.ceil(n/2)} item terakhir yang diurutkan`}
          result={q3}
          interpretation={`75% dari transaksi memiliki kuantitas terjual sebanyak ${q3} unit atau kurang.`}
        />
        <StatFormulaCard 
          title="Jangkauan Antarkuartil (IQR)"
          icon={FiLayers}
          colorClass="bg-green-500"
          formula="IQR = Q3 - Q1"
          substitution={`IQR = ${q3} - ${q1}`}
          result={iqr}
          interpretation={`50% transaksi yang berada di tengah memiliki sebaran sebesar ${iqr} unit.`}
        />
      </div>
    </div>
  );
};

export default DescriptiveStats;
