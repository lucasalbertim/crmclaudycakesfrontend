import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { ClientsPage } from './pages/ClientsPage';
import { DashboardPage } from './pages/DashboardPage';
import { SchedulePage } from './pages/SchedulePage';
import { FinancePage } from './pages/FinancePage';
import { PipelinePage } from './pages/PipelinePage';
import { FornecedoresPage } from './pages/FornecedoresPage';
import { ProjetosPage } from './pages/ProjetosPage';
import { MarketingPage } from './pages/MarketingPage';
import { DegustacoesPage } from './pages/DegustacoesPage';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/clientes" element={<ClientsPage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/agenda" element={<SchedulePage />} />
        <Route path="/financeiro" element={<FinancePage />} />
        <Route path="/pipeline" element={<PipelinePage />} />
        <Route path="/fornecedores" element={<FornecedoresPage />} />
        <Route path="/projetos" element={<ProjetosPage />} />
        <Route path="/marketing" element={<MarketingPage />} />
        <Route path="/degustacoes" element={<DegustacoesPage />} />
        <Route path="/" element={<Navigate to="/dashboard" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
