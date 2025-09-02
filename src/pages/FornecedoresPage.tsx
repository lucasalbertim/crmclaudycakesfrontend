import React, { useEffect, useState } from 'react';

interface Supplier {
  id: number;
  name: string;
  contact?: string;
  email?: string;
  phone?: string;
  notes?: string;
}

export const FornecedoresPage: React.FC = () => {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:8000/suppliers/')
      .then(res => res.json())
      .then(setSuppliers)
      .catch(() => setError('Erro ao carregar fornecedores'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center mt-8">Carregando...</div>;
  if (error) return <div className="text-red-500 mt-8">{error}</div>;

  return (
    <div className="max-w-5xl mx-auto py-8">
      <h2 className="text-2xl font-bold mb-6">Fornecedores</h2>
      <table className="w-full table-auto border">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2">Nome</th>
            <th className="p-2">Contato</th>
            <th className="p-2">E-mail</th>
            <th className="p-2">Telefone</th>
            <th className="p-2">Observações</th>
          </tr>
        </thead>
        <tbody>
          {suppliers.map(s => (
            <tr key={s.id} className="border-t">
              <td className="p-2">{s.name}</td>
              <td className="p-2">{s.contact || '-'}</td>
              <td className="p-2">{s.email || '-'}</td>
              <td className="p-2">{s.phone || '-'}</td>
              <td className="p-2">{s.notes || '-'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
