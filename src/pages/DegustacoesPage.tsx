import React, { useEffect, useState } from 'react';

interface Tasting {
  id: number;
  client_id: number;
  datetime: string;
  location?: string;
  status: string;
  feedback?: string;
}

export const DegustacoesPage: React.FC = () => {
  const [tastings, setTastings] = useState<Tasting[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:8000/tastings/')
      .then(res => res.json())
      .then(setTastings)
      .catch(() => setError('Erro ao carregar degustações'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center mt-8">Carregando...</div>;
  if (error) return <div className="text-red-500 mt-8">{error}</div>;

  return (
    <div className="max-w-5xl mx-auto py-8">
      <h2 className="text-2xl font-bold mb-6">Degustações & Reuniões</h2>
      <table className="w-full table-auto border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2">Data/Hora</th>
            <th className="p-2">Local</th>
            <th className="p-2">Status</th>
            <th className="p-2">Feedback</th>
          </tr>
        </thead>
        <tbody>
          {tastings.map(t => (
            <tr key={t.id} className="border-t">
              <td className="p-2">{t.datetime ? new Date(t.datetime).toLocaleString() : '-'}</td>
              <td className="p-2">{t.location || '-'}</td>
              <td className="p-2">{t.status}</td>
              <td className="p-2">{t.feedback || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
