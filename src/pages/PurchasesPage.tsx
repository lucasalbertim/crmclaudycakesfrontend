import React, { useEffect, useState } from 'react';

interface Purchase {
  id: number;
  supplier_id: number;
  date: string;
  item: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  status: string;
  notes?: string;
}

export const PurchasesPage: React.FC = () => {
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:8000/purchases/')
      .then(res => res.json())
      .then(setPurchases)
      .catch(() => setError('Erro ao carregar compras'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center mt-8">Carregando...</div>;
  if (error) return <div className="text-red-500 mt-8">{error}</div>;

  return (
    <div className="max-w-5xl mx-auto py-8">
      <h2 className="text-2xl font-bold mb-6">Compras</h2>
      <table className="w-full table-auto border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2">Data</th>
            <th className="p-2">Item</th>
            <th className="p-2">Quantidade</th>
            <th className="p-2">Valor Total</th>
            <th className="p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {purchases.map(p => (
            <tr key={p.id} className="border-t">
              <td className="p-2">{p.date ? new Date(p.date).toLocaleDateString() : '-'}</td>
              <td className="p-2">{p.item}</td>
              <td className="p-2">{p.quantity}</td>
              <td className="p-2">R$ {p.total_price.toLocaleString('pt-br', {minimumFractionDigits:2})}</td>
              <td className="p-2">{p.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
