'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion, useScroll } from 'motion/react';
import { useLoja } from './Loja';
import Localizacao from './Localizacao';
import { criarSupabase } from '@/lib/supabase';
import VoltarTopo from './VoltarTopo';

export default function Topo() {
  const [menu, setMenu] = useState(false);
  const { quantidade, setAberto, cestaRef, busca, setBusca, setCat, irProdutos, verCategoria } = useLoja();
  const { scrollYProgress } = useScroll();
  const fechar = () => setMenu(false);
  const [usuario, setUsuario] = useState(null);

  // acompanha login, logout e alteração do nome
  useEffect(() => {
    const { data } = criarSupabase().auth.onAuthStateChange((_evento, sessao) => setUsuario(sessao?.user || null));
    return () => data.subscription.unsubscribe();
  }, []);
  const primeiroNome = usuario?.user_metadata?.nome?.split(' ')[0] || 'cliente';
  return (
    <header className="topo">
      <motion.div className="progresso" style={{ scaleX: scrollYProgress }} />
      <nav className="barra">
        <Link href="/" className="marca" onClick={fechar}>Quitanda <em>da Val</em></Link>
        <form className="busca" role="search" onSubmit={(e) => { e.preventDefault(); irProdutos(); }}>
          <input type="search" placeholder="O que você procura?" aria-label="Buscar produto" value={busca} onChange={(e) => { setBusca(e.target.value); setCat('Tudo'); }} />
          <button className="botao">Buscar</button>
        </form>
        <div className={`links ${menu ? 'aberto' : ''}`} onClick={fechar}>
          <Localizacao />
          <Link href="/contato">Contato</Link>
          {usuario ? (
            <Link href="/minha-conta">Olá, {primeiroNome}</Link>
          ) : <>
            <Link href="/cadastro">Quero me cadastrar</Link>
            <Link href="/login">Entrar</Link>
          </>}
        </div>
        <button ref={cestaRef} className="cesta" onClick={() => setAberto(true)} aria-label={`Abrir carrinho, ${quantidade} itens`}>
          Cesta <motion.span key={quantidade} initial={{ scale: 1.8 }} animate={{ scale: 1 }}>{quantidade}</motion.span>
        </button>
        <button className="hamburguer" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-label="Menu">{menu ? '✕' : '☰'}</button>
      </nav>
      <nav className="deptos" aria-label="Categorias">
        {['Tudo', 'Frutas', 'Legumes', 'Verduras', 'Temperos', 'Ovos'].map((c) => <button key={c} onClick={() => verCategoria(c)}>{c === 'Tudo' ? 'Todos os produtos' : c}</button>)}
      </nav>
          <VoltarTopo />
    </header>
  );
}