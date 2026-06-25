import React from 'react';

const StatFormulaCard = ({ title, formula, substitution, result, interpretation, icon: Icon, colorClass = "bg-primary-500" }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
      <div className="p-5 border-b border-gray-100 flex items-center justify-between">
        <h3 className="font-semibold text-gray-800 text-lg">{title}</h3>
        {Icon && (
          <div className={`p-2 rounded-lg text-white ${colorClass}`}>
            <Icon size={20} />
          </div>
        )}
      </div>
      <div className="p-5 space-y-4">
        {/* Formula Section */}
        <div>
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Rumus</p>
          <div className="bg-gray-50 p-3 rounded-lg font-mono text-sm text-gray-800 font-medium whitespace-pre-wrap">
            {formula}
          </div>
        </div>

        {/* Calculation Section */}
        <div>
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Perhitungan</p>
          <div className="bg-blue-50 p-3 rounded-lg font-mono text-sm text-blue-800">
            {substitution}
            <div className="mt-2 pt-2 border-t border-blue-200 text-lg font-bold">
              = {result}
            </div>
          </div>
        </div>

        {/* Interpretation Section */}
        <div>
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">Interpretasi</p>
          <p className="text-sm text-gray-600 leading-relaxed italic">
            "{interpretation}"
          </p>
        </div>
      </div>
    </div>
  );
};

export default StatFormulaCard;
