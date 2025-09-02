import React, { useEffect, useState } from 'react';

interface Order {
  id: number;
  contract_number?: string;
  event_date: string;
  status: string;
  total_value: number;
  description?: string;
  notes?: string;
}

export const ContractsPage: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:8000/orders/')
      .then(res => res.json())
      .then(setOrders)
      .catch(() => setError('Erro ao carregar contratos/propostas'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center mt-8">Carregando...</div>;
  if (error) return <div className="text-red-500 mt-8">{error}</div>;

  return (
    <div className="max-w-5xl mx-auto py-8">
      <h2 className="text-2xl font-bold mb-6">Contratos & Propostas</h2>
      <table className="w-full table-auto border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2">Contrato</th>
            <th className="p-2">Data do Evento</th>
            <th className="p-2">Status</th>
            <th className="p-2">Valor</th>
            <th className="p-2">Descrição</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(o => (
            <tr key={o.id} className="border-t">
              <td className="p-2">{o.contract_number || '-'}</td>
              <td className="p-2">{o.event_date ? new Date(o.event_date).toLocaleDateString() : '-'}</td>
              <td className="p-2">{o.status}</td>
              <td className="p-2">R$ {o.total_value.toLocaleString('pt-br', {minimumFractionDigits:2})}</td>
              <td className="p-2">{o.description || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
