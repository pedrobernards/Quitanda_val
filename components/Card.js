'use client';
import { useRef } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { brl, textoEstoque } from '@/lib/produtos';
import { useLoja } from './Loja';
import Fruta from './Fruta';

export function Coracao({ p }) {
  const { favoritos, favoritar } = useLoja();
  const on = favoritos.includes(p.slug);
  return (
    <motion.button className={`coracao ${on ? 'on' : ''}`} whileTap={{ scale: 1.6 }} onClick={() => favoritar(p.slug)} aria-pressed={on} aria-label={`Favoritar ${p.nome}`}>
      {on ? '♥' : '♡'}
    </motion.button>
  );
}

export default function Card({ p, i }) {
  const { adicionar } = useLoja();
  const arte = useRef(null);
  const esgotado = p.estoque === 0;
  return (
    <motion.article layout className={`card ${esgotado ? 'esgotado' : ''}`} style={{ '--cor': p.cor }}
      initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }}
      exit={{ opacity: 0, scale: 0.8 }} transition={{ delay: (i % 4) * 0.07 }} whileHover={{ y: -8 }}>
      <Coracao p={p} />
      <Link href={`/produto/${p.slug}`} className="arte" ref={arte}><Fruta slug={p.slug} foto={p.foto} nome={p.nome} /></Link>
      <h3>{p.nome}</h3>
      <p className="desc">{p.descricao}</p>
      <small>{textoEstoque(p)}</small>
      <div className="rodape-card">
        <strong>{brl(p.preco)}<span>/{p.unidade}</span></strong>
        <motion.button className="botao" whileTap={{ scale: 0.9 }} disabled={esgotado} onClick={() => adicionar(p, arte.current)}>
          {esgotado ? 'Reabastecendo' : 'Adicionar'}
        </motion.button>
      </div>
    </motion.article>
  );
}
