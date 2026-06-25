import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import SalesData from './pages/SalesData';
import DescriptiveStats from './pages/DescriptiveStats';
import ProbabilityAnalysis from './pages/ProbabilityAnalysis';
import Charts from './pages/Charts';
import Simulation from './pages/Simulation';
import Reports from './pages/Reports';

import { SalesDataProvider } from './context/SalesDataContext';

function App() {
  return (
    <SalesDataProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="data" element={<SalesData />} />
            <Route path="statistics" element={<DescriptiveStats />} />
            <Route path="probability" element={<ProbabilityAnalysis />} />
            <Route path="charts" element={<Charts />} />
            <Route path="simulation" element={<Simulation />} />
            <Route path="reports" element={<Reports />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </SalesDataProvider>
  );
}

export default App;
