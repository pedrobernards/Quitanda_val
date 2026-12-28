'use client';
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import { produtos, brl } from '@/lib/produtos';
import Fruta from './Fruta';
import { criarSupabase } from '@/lib/supabase';

const Ctx = createContext(null);
export const useLoja = () => useContext(Ctx);

export function LojaProvider({ children }) {
  const [carrinho, setCarrinho] = useState({});
  const [favoritos, setFavoritos] = useState(() => produtos.filter((p) => p.favorito).map((p) => p.slug));
  const [aberto, setAberto] = useState(false);
  const [voos, setVoos] = useState([]);
  const [pronto, setPronto] = useState(false);
  const [busca, setBusca] = useState('');
  const [cat, setCat] = useState('Tudo');
  const router = useRouter();
  const path = usePathname();
  const irProdutos = () => path === '/' ? document.getElementById('produtos')?.scrollIntoView() : router.push('/#produtos');
  const verCategoria = (c) => { setBusca(''); setCat(c); irProdutos(); };
  const cestaRef = useRef(null);
  const reduzir = useReducedMotion();

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem('quitanda'));
      if (s) { setCarrinho(s.carrinho || {}); setFavoritos(s.favoritos || []); }
    } catch {}
    setPronto(true);
  }, []);
  useEffect(() => {
    if (pronto) try { localStorage.setItem('quitanda', JSON.stringify({ carrinho, favoritos })); } catch {}
  }, [carrinho, favoritos, pronto]);
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && setAberto(false);
    addEventListener('keydown', esc);
    return () => removeEventListener('keydown', esc);
  }, []);

  const mudar = (slug, d) => setCarrinho((c) => {
    const q = (c[slug] || 0) + d;
    const n = { ...c, [slug]: q };
    if (q <= 0) delete n[slug];
    return n;
  });

  // adiciona e faz a fruta "voar" até a cesta
  const adicionar = (p, origem) => {
    mudar(p.slug, 1);
    const de = origem?.getBoundingClientRect();
    const para = cestaRef.current?.getBoundingClientRect();
    if (reduzir || !de || !para) return;
    setVoos((v) => [...v, { id: Date.now() + Math.random(), p, de: { x: de.left, y: de.top }, para: { x: para.left, y: para.top } }]);
  };

  const favoritar = (slug) => setFavoritos((f) => (f.includes(slug) ? f.filter((s) => s !== slug) : [...f, slug]));
  const limpar = () => setCarrinho({});
  const itens = produtos.filter((p) => carrinho[p.slug]).map((p) => ({ ...p, qtd: carrinho[p.slug] }));
  const total = itens.reduce((s, i) => s + i.preco * i.qtd, 0);
  const quantidade = itens.reduce((s, i) => s + i.qtd, 0);

  return (
    <Ctx.Provider value={{ limpar, itens, total, quantidade, mudar, adicionar, favoritos, favoritar, setAberto, cestaRef, busca, setBusca, cat, setCat, verCategoria, irProdutos }}>
      <MotionConfig reducedMotion="user">
        {children}
        {voos.map((v) => (
          <motion.div key={v.id} className="voo"
            initial={{ x: v.de.x, y: v.de.y, scale: 1, rotate: 0 }}
            animate={{ x: v.para.x, y: [v.de.y, Math.min(v.de.y, v.para.y) - 90, v.para.y], scale: 0.25, rotate: 320 }}
            transition={{ duration: 0.8, ease: 'easeInOut' }}
            onAnimationComplete={() => setVoos((l) => l.filter((x) => x.id !== v.id))}>
            <Fruta slug={v.p.slug} foto={v.p.foto} />
          </motion.div>
        ))}
        <AnimatePresence>
          {aberto && <>
            <motion.div key="fundo" className="fundo" onClick={() => setAberto(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
            <motion.aside key="gaveta" className="gaveta" role="dialog" aria-label="Carrinho"
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', damping: 30, stiffness: 260 }}>
              <header><h2>Sua cesta</h2><button className="x" onClick={() => setAberto(false)} aria-label="Fechar">✕</button></header>
              <Cesta />
            </motion.aside>
          </>}
        </AnimatePresence>
      </MotionConfig>
    </Ctx.Provider>
  );
}

export function Cesta() {
  const { itens, total, mudar, setAberto, limpar } = useLoja();
  const [aviso, setAviso] = useState('');
  const [enviando, setEnviando] = useState(false);
  const router = useRouter();

  async function finalizar() {
    setAviso('');
    setEnviando(true);
    try {
      const { data } = await criarSupabase().auth.getSession();
      if (!data.session) { setAberto(false); router.push('/login'); return; }
      const r = await fetch('/api/pedidos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${data.session.access_token}` },
        body: JSON.stringify({ itens: itens.map(({ slug, qtd }) => ({ slug, qtd })) }),
      });
      const resposta = await r.json();
      if (!r.ok) return setAviso(resposta.erro);
      limpar();
      router.refresh();
      setAviso(`Pedido nº ${resposta.id} recebido! Veja em Minha conta.`);
    } catch {
      setAviso('Falha ao enviar o pedido. Tente de novo.');
    } finally {
      setEnviando(false);
    }
  }

  if (!itens.length && aviso) return <p className="vazio" role="status">{aviso} <Link href="/minha-conta" onClick={() => setAberto(false)}>Ver pedido</Link></p>;
  if (!itens.length) return <p className="vazio">A cesta está vazia. <Link href="/#produtos" onClick={() => setAberto(false)}>Ver os produtos</Link></p>;
  return <>
    <ul className="itens">
      <AnimatePresence initial={false}>
        {itens.map((i) => (
          <motion.li key={i.slug} layout initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }}>
            <span className="mini" style={{ '--cor': i.cor }}><Fruta slug={i.slug} foto={i.foto} /></span>
            <span className="info"><b>{i.nome}</b><small>{brl(i.preco)} / {i.unidade}</small></span>
            <span className="qtd">
              <button onClick={() => mudar(i.slug, -1)} aria-label={`Menos ${i.nome}`}>−</button>
              <output>{i.qtd}</output>
              <button onClick={() => mudar(i.slug, 1)} aria-label={`Mais ${i.nome}`}>+</button>
            </span>
          </motion.li>
        ))}
      </AnimatePresence>
    </ul>
    <div className="total"><span>Total</span><motion.strong key={total} initial={{ scale: 1.25 }} animate={{ scale: 1 }}>{brl(total)}</motion.strong></div>
    <button className="botao grande" onClick={finalizar} disabled={enviando}>{enviando ? 'Enviando...' : 'Finalizar pedido'}</button>
    {aviso && <p className="aviso" role="status">{aviso} <Link href="/minha-conta" onClick={() => setAberto(false)}>Minha conta</Link></p>}
    <p className="aviso">O pagamento online ainda não está disponível.</p>
  </>;
}
