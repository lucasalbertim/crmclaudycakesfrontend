import React, { useEffect, useState } from 'react';

interface Client {
  id: number;
  name: string;
  cpf: string;
  phone: string;
  email: string;
  wedding_date?: string;
  wedding_location?: string;
  guests?: number;
  bride_name?: string;
  groom_name?: string;
  preferences?: string;
  restrictions?: string;
  cake_style?: string;
}

export const ClientList: React.FC = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:8000/clients/')
      .then(res => res.json())
      .then(data => {
        setClients(data);
        setLoading(false);
      })
      .catch(() => {
        setError('Erro ao carregar clientes');
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-center mt-8">Carregando...</div>;
  if (error) return <div className="text-red-500 mt-8">{error}</div>;

  return (
    <div className="max-w-4xl mx-auto mt-8 bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">Lista de Clientes</h2>
      <table className="w-full table-auto border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2">Nome</th>
            <th className="p-2">Telefone</th>
            <th className="p-2">E-mail</th>
            <th className="p-2">Casamento</th>
          </tr>
        </thead>
        <tbody>
          {clients.map(client => (
            <tr key={client.id} className="border-t">
              <td className="p-2">{client.name}</td>
              <td className="p-2">{client.phone}</td>
              <td className="p-2">{client.email}</td>
              <td className="p-2">{client.wedding_date ? new Date(client.wedding_date).toLocaleDateString() : '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
