'use client';
import { useEffect, useState } from 'react';
import { useLoja } from './Loja';

const slides = [
  { img: 'banner1.png', titulo: 'Da roça pra sua mesa', texto: 'Frutas, legumes, verduras e ovos da quitanda de Santana.', cat: 'Tudo', fundo: '#ffd23f', cor: '#0f3d2e' },
  { img: 'banner2.png', titulo: 'Frutas fresquinhas', texto: 'Escolha as suas e monte a cesta.', cat: 'Frutas', fundo: '#e8432c', cor: '#fff' },
  { img: 'banner3.png', titulo: 'Verde para a semana toda', texto: 'Verduras para o almoço e o jantar.', cat: 'Verduras', fundo: '#0f3d2e', cor: '#fff' },
  { img: 'banner4.png', titulo: 'Ovos caipiras', texto: 'Bandejas com 12 ovos.', cat: 'Ovos', fundo: '#f6ecd6', cor: '#0f3d2e' },
];

export default function Hero() {
  const [i, setI] = useState(0);
  const [pausa, setPausa] = useState(false);
  const { verCategoria } = useLoja();
  const ir = (d) => setI((v) => (v + d + slides.length) % slides.length);

  useEffect(() => {
    if (pausa || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => ir(1), 6000);
    return () => clearInterval(t);
  }, [pausa]);

  const s = slides[i];
  return (
    <section className="banner foto" aria-label="Destaques"
      style={{ backgroundColor: s.fundo, backgroundImage: `url(/img/banners/${s.img})`, color: s.cor }}
      onMouseEnter={() => setPausa(true)} onMouseLeave={() => setPausa(false)}>
      <button className="seta" onClick={() => ir(-1)} aria-label="Anterior">‹</button>
      <div className="banner-texto">
        <h1 style={{ color: s.cor }}>{s.titulo}</h1>
        <p>{s.texto}</p>
        <button className="botao" onClick={() => verCategoria(s.cat)}>Ver produtos</button>
      </div>
      <button className="seta" onClick={() => ir(1)} aria-label="Próximo">›</button>
    </section>
  );
}