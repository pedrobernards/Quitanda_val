'use client';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';

export function salvarLocal(texto) {
  try { localStorage.setItem('local', texto); } catch {}
  dispatchEvent(new CustomEvent('local', { detail: texto }));
}

const estiloBotao = {
  background: 'none', border: '1px solid #cfdccb', borderRadius: 999, padding: '8px 16px',
  font: 'inherit', color: 'inherit', cursor: 'pointer', whiteSpace: 'nowrap',
  maxWidth: 240, overflow: 'hidden', textOverflow: 'ellipsis',
};

export default function Localizacao() {
  const [local, setLocal] = useState('');
  const [aberto, setAberto] = useState(false);
  const [aviso, setAviso] = useState('');

  useEffect(() => {
    try { setLocal(localStorage.getItem('local') || ''); } catch {}
    const mudou = (e) => setLocal(e.detail);
    addEventListener('local', mudou);
    return () => removeEventListener('local', mudou);
  }, []);

  async function trocar(e) {
    e.preventDefault();
    const cep = new FormData(e.currentTarget).get('cep').replace(/\D/g, '');
    if (cep.length !== 8) return setAviso('Digite um CEP com 8 números.');
    try {
      const d = await (await fetch(`https://viacep.com.br/ws/${cep}/json/`)).json();
      if (d.erro) return setAviso('CEP não encontrado.');
      salvarLocal([d.bairro, d.localidade, d.uf].filter(Boolean).join(', '));
      setAviso('');
      setAberto(false);
    } catch {
      setAviso('Não foi possível consultar o CEP.');
    }
  }

  return <>
    <button type="button" style={estiloBotao} onClick={() => setAberto(true)}>
      📍 {local || 'Informe seu CEP'}
    </button>
    {aberto && createPortal(<>
      <div className="fundo" onClick={() => setAberto(false)} />
      <aside className="gaveta" role="dialog" aria-label="Trocar localização">
        <header><h2>Trocar localização</h2><button className="x" onClick={() => setAberto(false)} aria-label="Fechar">✕</button></header>
        {local && <p>Você está em: <b>{local}</b></p>}
        <form onSubmit={trocar}>
          <input name="cep" inputMode="numeric" placeholder="CEP" required />
          <button className="botao grande">Trocar localização</button>
        </form>
        {aviso && <p role="status">{aviso}</p>}
        <Link href="/lojas" onClick={() => setAberto(false)}>Ver todas as lojas</Link>
      </aside>
    </>, document.body)}
  </>;
}