'use client';
import { useState } from 'react';
import Link from 'next/link';
import Card from '@/components/Card';

export default function Lista({ produtos, titulo = 'Bacalhau', filtro = 'Marca' }) {
  const [ordem, setOrdem] = useState('nome');
  const [marcas, setMarcas] = useState([]);
  const [limite, setLimite] = useState(8);
  const todas = [...new Set(produtos.map((p) => p.marca))];
  const marcar = (m) => setMarcas((l) => (l.includes(m) ? l.filter((x) => x !== m) : [...l, m]));
  const lista = produtos
    .filter((p) => !marcas.length || marcas.includes(p.marca))
    .sort((a, b) => ordem === 'nome' ? a.nome.localeCompare(b.nome, 'pt-BR') : ordem === 'menor' ? a.preco - b.preco : b.preco - a.preco);

  return (
    <div className="bac">
      <p className="bac-trilha"><Link href="/">Início</Link> › <b>{titulo}</b></p>
      <div className="bac-corpo">
        <aside>
          <h2>Filtros</h2>
          <fieldset>
            <legend>{filtro}</legend>
            {todas.map((m) => (
              <label key={m}><input type="checkbox" checked={marcas.includes(m)} onChange={() => marcar(m)} /> {m}</label>
            ))}
          </fieldset>
        </aside>
        <section>
          <header>
            <span>{lista.length} resultados</span>
            <label>Ordenar por:{' '}
              <select value={ordem} onChange={(e) => setOrdem(e.target.value)}>
                <option value="nome">Nome</option>
                <option value="menor">Menor preço</option>
                <option value="maior">Maior preço</option>
              </select>
            </label>
          </header>
          <div className="grade">{lista.slice(0, limite).map((p, i) => <Card key={p.slug} p={p} i={i} />)}</div>
          {limite < lista.length && (
            <button className="botao bac-mais" onClick={() => setLimite(limite + 8)}>Ver mais</button>
          )}
        </section>
      </div>
    </div>
  );
}
