'use client';
import { useEffect, useState } from 'react';

const estilo = {
  position: 'fixed', right: 20, bottom: 20, zIndex: 25,
  width: 48, height: 48, borderRadius: 12, border: 0,
  background: 'var(--noite)', color: '#fff', fontSize: '1.4rem',
  boxShadow: '0 4px 14px #0004', cursor: 'pointer',
};

export default function VoltarTopo() {
  const [visivel, setVisivel] = useState(false);

  useEffect(() => {
    const rolou = () => setVisivel(window.scrollY > 300);
    rolou();
    addEventListener('scroll', rolou, { passive: true });
    return () => removeEventListener('scroll', rolou);
  }, []);

  if (!visivel) return null;
  return (
    <button type="button" style={estilo} aria-label="Voltar ao topo"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
      ↑
    </button>
  );
}