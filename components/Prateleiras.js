'use client';
import { useRef } from 'react';
import { useRouter } from 'next/navigation';
import Card from './Card';
import { useLoja } from './Loja';
import './natal.css';

// Se as imagens não forem .png, troque aqui (ex.: 'jpg' ou 'webp')
const EXT = 'png';
const natal = ['Bacalhau', 'Panettones', 'Empório', 'Presenteáveis', 'Vinhos e Espumantes'];

function Prateleira({ titulo, itens }) {
  const trilho = useRef(null);
  const rolar = (d) => trilho.current.scrollBy({ left: d * trilho.current.clientWidth * 0.8, behavior: 'smooth' });
  if (!itens.length) return null;
  return (
    <section className="secao">
      <header><h2>{titulo}</h2>
        <button className="seta" onClick={() => rolar(-1)} aria-label={`Voltar em ${titulo}`}>‹</button>
        <button className="seta" onClick={() => rolar(1)} aria-label={`Avançar em ${titulo}`}>›</button>
      </header>
      <div className="trilho" ref={trilho}>{itens.map((p, i) => <Card key={p.slug} p={p} i={i} />)}</div>
    </section>
  );
}

export default function Prateleiras({ produtos }) {
  const { verCategoria } = useLoja();
  const router = useRouter();
  const rotas = { Bacalhau: '/bacalhau', Panettones: '/panettones', 'Empório': '/emporio', 'Presenteáveis': '/presenteaveis', 'Vinhos e Espumantes': '/vinhos' };
  const abrir = (nome) => (rotas[nome] ? router.push(rotas[nome]) : verCategoria('Tudo'));
  return <>
    <section className="secao natal">
      {natal.map((nome, i) => (
        <button key={nome} onClick={() => abrir(nome)}>
          <img src={`/img/Natal/icone%20${i + 1}.${EXT}`} alt={nome} />
        </button>
      ))}
    </section>
    <Prateleira titulo="Queridinhos da banca" itens={produtos.filter((p) => p.favorito && p.estoque > 0)} />
    <Prateleira titulo="Frutas" itens={produtos.filter((p) => p.categoria === 'Frutas')} />
  </>;
}
