import React, { useState } from 'react';

interface ClientFormProps {
  onSuccess?: () => void;
}

const initialState = {
  name: '',
  cpf: '',
  phone: '',
  email: '',
  wedding_date: '',
  wedding_location: '',
  guests: '',
  bride_name: '',
  groom_name: '',
  preferences: '',
  restrictions: '',
  cake_style: '',
};

export const ClientForm: React.FC<ClientFormProps> = ({ onSuccess }) => {
  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);
    try {
      const res = await fetch('http://localhost:8000/clients/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          guests: form.guests ? Number(form.guests) : undefined,
          wedding_date: form.wedding_date || undefined,
        }),
      });
      if (!res.ok) throw new Error('Erro ao cadastrar cliente');
      setSuccess(true);
      setForm(initialState);
      if (onSuccess) onSuccess();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="max-w-xl mx-auto bg-white p-6 rounded shadow" onSubmit={handleSubmit}>
      <h2 className="text-2xl font-bold mb-4">Cadastro de Cliente</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input name="name" value={form.name} onChange={handleChange} required placeholder="Nome" className="input" />
        <input name="cpf" value={form.cpf} onChange={handleChange} required placeholder="CPF" className="input" />
        <input name="phone" value={form.phone} onChange={handleChange} required placeholder="Telefone" className="input" />
        <input name="email" value={form.email} onChange={handleChange} required placeholder="E-mail" className="input" />
        <input name="wedding_date" value={form.wedding_date} onChange={handleChange} type="date" placeholder="Data do casamento" className="input" />
        <input name="wedding_location" value={form.wedding_location} onChange={handleChange} placeholder="Local do casamento" className="input" />
        <input name="guests" value={form.guests} onChange={handleChange} type="number" placeholder="Nº de convidados" className="input" />
        <input name="bride_name" value={form.bride_name} onChange={handleChange} placeholder="Nome da noiva" className="input" />
        <input name="groom_name" value={form.groom_name} onChange={handleChange} placeholder="Nome do noivo" className="input" />
      </div>
      <textarea name="preferences" value={form.preferences} onChange={handleChange} placeholder="Preferências (sabores, estilos)" className="input mt-4" />
      <textarea name="restrictions" value={form.restrictions} onChange={handleChange} placeholder="Restrições alimentares" className="input mt-2" />
      <input name="cake_style" value={form.cake_style} onChange={handleChange} placeholder="Estilo de bolo" className="input mt-2" />
      {error && <div className="text-red-500 mt-2">{error}</div>}
      {success && <div className="text-green-500 mt-2">Cliente cadastrado com sucesso!</div>}
      <button type="submit" className="btn-primary mt-4" disabled={loading}>{loading ? 'Salvando...' : 'Salvar'}</button>
    </form>
  );
};

// Estilos utilitários Tailwind
// Adicione no seu CSS global:
// .input { @apply w-full p-2 border rounded outline-none focus:ring; }
// .btn-primary { @apply bg-pink-600 text-white px-4 py-2 rounded hover:bg-pink-700; }
