import React, { useEffect, useState } from 'react';

interface ProjectCake {
  id: number;
  name: string;
  description?: string;
  category: string;
  photo?: string;
  date?: string;
  is_reference?: boolean;
}

export const ProjetosPage: React.FC = () => {
  const [projects, setProjects] = useState<ProjectCake[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('http://localhost:8000/project-cakes/')
      .then(res => res.json())
      .then(setProjects)
      .catch(() => setError('Erro ao carregar projetos'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center mt-8">Carregando...</div>;
  if (error) return <div className="text-red-500 mt-8">{error}</div>;

  return (
    <div className="max-w-5xl mx-auto py-8">
      <h2 className="text-2xl font-bold mb-6">Biblioteca de Projetos</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map(p => (
          <div key={p.id} className="bg-white rounded shadow p-4 flex flex-col items-center">
            {p.photo && <img src={p.photo} alt={p.name} className="w-32 h-32 object-cover rounded mb-2" />}
            <div className="font-bold">{p.name}</div>
            <div className="text-sm text-gray-500 mb-1">{p.category}</div>
            <div className="text-xs mb-1">{p.description}</div>
            <div className="text-xs">{p.date ? new Date(p.date).toLocaleDateString() : '-'}</div>
            {p.is_reference && <span className="text-pink-600 font-semibold mt-2">Modelo de referência</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
