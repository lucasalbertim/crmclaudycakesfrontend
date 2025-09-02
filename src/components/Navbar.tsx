import React from 'react';
import { Link } from 'react-router-dom';

export const Navbar: React.FC = () => (
  <nav className="bg-pink-600 text-white px-6 py-3 flex items-center justify-between shadow">
    <div className="font-bold text-lg">Claudycakes CRM</div>
    <div className="space-x-4">
      <Link to="/dashboard" className="hover:underline">Dashboard</Link>
      <Link to="/clientes" className="hover:underline">Clientes</Link>
      <Link to="/agenda" className="hover:underline">Agenda</Link>
      <Link to="/financeiro" className="hover:underline">Financeiro</Link>
      <Link to="/pipeline" className="hover:underline">Pipeline</Link>
      <Link to="/fornecedores" className="hover:underline">Fornecedores</Link>
      <Link to="/projetos" className="hover:underline">Projetos</Link>
      <Link to="/marketing" className="hover:underline">Marketing</Link>
      <Link to="/degustacoes" className="hover:underline">Degustações</Link>
    </div>
  </nav>
);
