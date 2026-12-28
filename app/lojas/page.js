'use client';
import { useState } from 'react';
import { lojas } from '@/lib/lojas';
import { salvarLocal } from '@/components/Localizacao';

export default function Lojas() {
  const [busca, setBusca] = useState('');
  const lista = lojas.filter((l) =>
    `${l.nome} ${l.cidade} ${l.endereco}`.toLowerCase().includes(busca.toLowerCase()));

  return (
    <section style={{ maxWidth: 1100, margin: '40px auto', padding: '0 16px' }}>
      <h1>Nossas lojas</h1>
      <input placeholder="Buscar por nome ou cidade" value={busca} onChange={(e) => setBusca(e.target.value)} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 16, marginTop: 24 }}>
        {lista.map((l) => (
          <article key={l.nome} style={{ border: '1px solid #ddd', borderRadius: 12, padding: 16 }}>
            <h3>{l.nome}</h3>
            <p>{l.endereco}<br />{l.cidade}</p>
            <p>{l.horario}<br />{l.telefone}</p>
            <button className="botao" onClick={() => salvarLocal(`Retirar em ${l.nome}`)}>Clique e retire</button>
          </article>
        ))}
      </div>
    </section>
  );
}