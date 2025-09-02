import React, { useEffect, useState } from 'react';

interface Stage {
  stage: { id: number; name: string; order: number };
  orders: Array<{ id: number; description?: string; status: string }>;
}

export const PipelinePage: React.FC = () => {
  const [kanban, setKanban] = useState<Stage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:8000/pipeline/kanban')
      .then(res => res.json())
      .then(setKanban)
      .catch(() => setError('Erro ao carregar funil de vendas'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center mt-8">Carregando...</div>;
  if (error) return <div className="text-red-500 mt-8">{error}</div>;

  return (
    <div className="max-w-6xl mx-auto py-8">
      <h2 className="text-2xl font-bold mb-6">Funil de Vendas (Pipeline)</h2>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {kanban.map((col) => (
          <div key={col.stage.id} className="bg-white rounded shadow p-4">
            <h3 className="font-semibold mb-2 text-center">{col.stage.name}</h3>
            <ul>
              {col.orders.map(order => (
                <li key={order.id} className="mb-2 p-2 bg-pink-50 rounded border">
                  {order.description || order.status}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
