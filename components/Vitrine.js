'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import Card from './Card';
import { useLoja } from './Loja';

const sem = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

export default function Vitrine({ produtos }) {
  const { busca, cat, setCat } = useLoja();
  const [ordem, setOrdem] = useState('nome');
  const cats = ['Tudo', ...new Set(produtos.map((p) => p.categoria))];
  const lista = produtos
    .filter((p) => (cat === 'Tudo' || p.categoria === cat) && sem(p.nome).includes(sem(busca)))
    .sort((a, b) => ordem === 'nome' ? a.nome.localeCompare(b.nome, 'pt-BR') : ordem === 'menor' ? a.preco - b.preco : b.preco - a.preco);

  return (
    <section id="produtos" className="vitrine">
      <h2>Todos os produtos</h2>
      <div className="filtros">
        <div className="chips">
          {cats.map((c) => (
            <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c}>
              {cat === c && <motion.span layoutId="chip" className="chip-fundo" />}
              <span>{c}</span>
            </button>
          ))}
        </div>
        <select value={ordem} onChange={(e) => setOrdem(e.target.value)} aria-label="Ordenar">
          <option value="nome">Ordenar pelo nome</option>
          <option value="menor">Menor preço</option>
          <option value="maior">Maior preço</option>
        </select>
      </div>
      <div className="grade">
        <AnimatePresence mode="popLayout">
          {lista.map((p, i) => <Card key={p.slug} p={p} i={i} />)}
        </AnimatePresence>
      </div>
      {!lista.length && <p className="vazio">Nada com esse nome na banca. Tente outra busca.</p>}
    </section>
  );
}
