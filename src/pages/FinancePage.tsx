import React, { useEffect, useState } from 'react';

interface Transaction {
  id: number;
  type: string;
  category: string;
  description?: string;
  value: number;
  date: string;
}

export const FinancePage: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:8000/transactions/')
      .then(res => res.json())
      .then(setTransactions)
      .catch(() => setError('Erro ao carregar financeiro'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center mt-8">Carregando...</div>;
  if (error) return <div className="text-red-500 mt-8">{error}</div>;

  return (
    <div className="max-w-5xl mx-auto py-8">
      <h2 className="text-2xl font-bold mb-6">Financeiro</h2>
      <table className="w-full table-auto border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2">Tipo</th>
            <th className="p-2">Categoria</th>
            <th className="p-2">Descrição</th>
            <th className="p-2">Valor</th>
            <th className="p-2">Data</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map(t => (
            <tr key={t.id} className="border-t">
              <td className="p-2">{t.type}</td>
              <td className="p-2">{t.category}</td>
              <td className="p-2">{t.description || '-'}</td>
              <td className="p-2">R$ {t.value.toLocaleString('pt-br', {minimumFractionDigits:2})}</td>
              <td className="p-2">{t.date ? new Date(t.date).toLocaleDateString() : '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
