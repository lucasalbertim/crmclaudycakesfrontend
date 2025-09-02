import React from 'react';
import { ClientForm } from '../components/ClientForm';
import { ClientList } from '../components/ClientList';

export const ClientsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto">
        <ClientForm />
        <ClientList />
      </div>
    </div>
  );
}
