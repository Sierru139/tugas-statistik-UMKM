import React, { createContext, useState, useEffect, useContext } from 'react';
import initialData from '../data/salesData.json';

const SalesDataContext = createContext();

export const useSalesData = () => useContext(SalesDataContext);

export const SalesDataProvider = ({ children }) => {
  const [salesData, setSalesData] = useState(() => {
    const savedData = localStorage.getItem('umkm_sales_data');
    if (savedData) {
      try {
        return JSON.parse(savedData);
      } catch (e) {
        console.error('Failed to parse local storage data');
      }
    }
    return initialData;
  });

  // Save to local storage whenever data changes
  useEffect(() => {
    localStorage.setItem('umkm_sales_data', JSON.stringify(salesData));
  }, [salesData]);

  const addTransaction = (transaction) => {
    setSalesData(prevData => {
      // Generate a simple ID based on the highest existing ID or length
      const newId = prevData.length > 0 ? Math.max(...prevData.map(d => d.id || 0)) + 1 : 1;
      const newEntry = {
        ...transaction,
        id: newId,
        revenue: transaction.quantitySold * transaction.unitPrice
      };
      
      // Add new entry and sort by date
      const newData = [...prevData, newEntry].sort((a, b) => new Date(a.date) - new Date(b.date));
      return newData;
    });
  };

  const resetData = () => {
    setSalesData(initialData);
  };

  return (
    <SalesDataContext.Provider value={{ salesData, addTransaction, resetData }}>
      {children}
    </SalesDataContext.Provider>
  );
};
