import React, { useEffect, useState } from 'react';

interface Client {
  id: number;
  name: string;
  email?: string;
  phone?: string;
}

export const MarketingPage: React.FC = () => {
  const [inactive, setInactive] = useState<Client[]>([]);
  const [birthday, setBirthday] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      fetch('http://localhost:8000/marketing/inactive-clients').then(res => res.json()),
      fetch('http://localhost:8000/marketing/birthday-clients').then(res => res.json())
    ])
      .then(([inactiveData, birthdayData]) => {
        setInactive(inactiveData);
        setBirthday(birthdayData);
        setLoading(false);
      })
      .catch(() => setError('Erro ao carregar marketing'));
  }, []);

  if (loading) return <div className="text-center mt-8">Carregando...</div>;
  if (error) return <div className="text-red-500 mt-8">{error}</div>;

  return (
    <div className="max-w-5xl mx-auto py-8">
      <h2 className="text-2xl font-bold mb-6">Marketing & Relacionamento</h2>
      <div className="mb-8">
        <h3 className="font-semibold mb-2">Clientes Inativos</h3>
        <ul>
          {inactive.map(c => (
            <li key={c.id}>{c.name} {c.email && `- ${c.email}`}</li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="font-semibold mb-2">Clientes Aniversariantes</h3>
        <ul>
          {birthday.map(c => (
            <li key={c.id}>{c.name} {c.email && `- ${c.email}`}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
