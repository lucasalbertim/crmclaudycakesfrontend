import React, { useEffect, useState } from 'react';

interface Schedule {
  id: number;
  client_id: number;
  order_id?: number;
  delivery_datetime: string;
  location: string;
  status: string;
  notes?: string;
  project_photo?: string;
  latitude?: string;
  longitude?: string;
}

export const SchedulePage: React.FC = () => {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:8000/schedules/')
      .then(res => res.json())
      .then(setSchedules)
      .catch(() => setError('Erro ao carregar agenda'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center mt-8">Carregando...</div>;
  if (error) return <div className="text-red-500 mt-8">{error}</div>;

  return (
    <div className="max-w-5xl mx-auto py-8">
      <h2 className="text-2xl font-bold mb-6">Agenda de Entregas</h2>
      <table className="w-full table-auto border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2">Data/Hora</th>
            <th className="p-2">Local</th>
            <th className="p-2">Status</th>
            <th className="p-2">Notas</th>
          </tr>
        </thead>
        <tbody>
          {schedules.map(s => (
            <tr key={s.id} className="border-t">
              <td className="p-2">{s.delivery_datetime ? new Date(s.delivery_datetime).toLocaleString() : '-'}</td>
              <td className="p-2">{s.location}</td>
              <td className="p-2">{s.status}</td>
              <td className="p-2">{s.notes || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
