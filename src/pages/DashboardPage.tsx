import React, { useEffect, useState } from 'react';

export const DashboardPage: React.FC = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:8000/dashboard/')
      .then(res => res.json())
      .then(setData)
      .catch(() => setError('Erro ao carregar dashboard'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center mt-8">Carregando...</div>;
  if (error) return <div className="text-red-500 mt-8">{error}</div>;
  if (!data) return null;

  return (
    <div className="max-w-5xl mx-auto py-8">
      <h2 className="text-2xl font-bold mb-6">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Próximas Entregas</h3>
          <ul>
            {data.upcoming_deliveries.map((d: any) => (
              <li key={d.id} className="mb-1">
                {d.delivery_datetime ? new Date(d.delivery_datetime).toLocaleString() : '-'} - {d.location}
              </li>
            ))}
          </ul>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Pedidos em Produção</h3>
          <ul>
            {data.production_orders.map((o: any) => (
              <li key={o.id}>{o.description || o.status}</li>
            ))}
          </ul>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Receita Prevista no Mês</h3>
          <div className="text-xl font-bold">R$ {data.receita_prevista.toLocaleString('pt-br', {minimumFractionDigits:2})}</div>
        </div>
        <div className="bg-white p-4 rounded shadow">
          <h3 className="font-semibold mb-2">Pendências de Pagamento</h3>
          <ul>
            {data.pendentes_pagamento.map((p: any) => (
              <li key={p.id}>Pedido #{p.order_id} - Vencimento: {p.due_date ? new Date(p.due_date).toLocaleDateString() : '-'} - R$ {p.value}</li>
            ))}
          </ul>
        </div>
        <div className="bg-white p-4 rounded shadow col-span-2">
          <h3 className="font-semibold mb-2">Leads no Funil</h3>
          <ul className="flex gap-4">
            {Object.entries(data.pipeline).map(([stage, count]) => (
              <li key={stage} className="bg-pink-100 px-4 py-2 rounded">{stage}: {String(count)}</li>
            ))}
          </ul>
        </div>
        {data.alertas.length > 0 && (
          <div className="bg-yellow-100 p-4 rounded shadow col-span-2">
            <h3 className="font-semibold mb-2">Alertas</h3>
            <ul>
              {data.alertas.map((a: string, i: number) => (
                <li key={i} className="text-yellow-800">{a}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
