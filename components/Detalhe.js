'use client';
import { useRef } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { brl, textoEstoque } from '@/lib/produtos';
import { useLoja } from './Loja';
import { Coracao } from './Card';
import Fruta from './Fruta';

export default function Detalhe({ p }) {
  const { adicionar } = useLoja();
  const arte = useRef(null);
  return (
    <section className="detalhe" style={{ '--cor': p.cor }}>
      <motion.div className="arte" ref={arte} initial={{ scale: 0.6, rotate: -20, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} transition={{ type: 'spring' }}>
        <Fruta slug={p.slug} foto={p.foto} nome={p.nome} />
      </motion.div>
      <motion.div initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
        <Link href="/#produtos">← Voltar para a banca</Link>
        <h1>{p.nome}</h1>
        <p>{p.descricao}</p>
        <p className="preco">{brl(p.preco)} <span>/{p.unidade}</span></p>
        <small>{textoEstoque(p)}</small>
        <div className="acoes">
          <button className="botao grande" disabled={p.estoque === 0} onClick={() => adicionar(p, arte.current)}>{p.estoque === 0 ? 'Reabastecendo estoque' : 'Adicionar à cesta'}</button>
          <Coracao p={p} />
        </div>
      </motion.div>
    </section>
  );
}
