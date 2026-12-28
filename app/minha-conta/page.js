'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLoja } from '@/components/Loja';
import { produtos, brl } from '@/lib/produtos';
import { criarSupabase } from '@/lib/supabase';

const campos = [
  ['nome', 'Nome completo'], ['telefone', 'Telefone'], ['cep', 'CEP'], ['rua', 'Rua'],
  ['numero', 'Número'], ['complemento', 'Complemento'], ['bairro', 'Bairro'], ['cidade', 'Cidade'],
];

const cartao = { border: '1px solid #dfe8dd', borderRadius: 16, padding: 24 };
const botao = { background: '#0f3d2e', color: '#fff', border: 0, borderRadius: 999, padding: '10px 22px', fontWeight: 700, cursor: 'pointer' };
const entrada = { width: '100%', padding: '10px 12px', border: '2px solid #cfdccb', borderRadius: 10, font: 'inherit', marginTop: 4 };

export default function MinhaConta() {
  const router = useRouter();
  const { itens, total, favoritos, adicionar, setAberto } = useLoja();
  const [usuario, setUsuario] = useState(null);
  const [aviso, setAviso] = useState('');
  const [pedidos, setPedidos] = useState([]);

  useEffect(() => {
    criarSupabase().auth.getUser().then(({ data }) => {
      if (data.user) setUsuario(data.user);
      else router.replace('/login');
    });
  }, [router]);

  // recarrega quando a cesta muda (inclusive ao finalizar um pedido)
  useEffect(() => {
    criarSupabase().from('pedidos').select('*').order('criado_em', { ascending: false })
      .then(({ data }) => setPedidos(data || []));
  }, [usuario, itens.length]);

  async function salvar(e) {
    e.preventDefault();
    setAviso('Salvando...');
    const dados = Object.fromEntries(new FormData(e.currentTarget));
    const { error } = await criarSupabase().auth.updateUser({ data: dados });
    setAviso(error ? 'Não foi possível salvar. Tente de novo.' : 'Dados salvos!');
  }

  async function sair() {
    await criarSupabase().auth.signOut();
    router.push('/');
  }

  if (!usuario) return <p style={{ padding: 48, textAlign: 'center' }}>Carregando...</p>;

  const perfil = usuario.user_metadata;
  const primeiroNome = perfil.nome?.split(' ')[0] || 'cliente';
  const meusFavoritos = produtos.filter((p) => favoritos.includes(p.slug));

  return (
    <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 20px 64px' }}>
      <header style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
        <div>
          <h1 style={{ color: '#0f3d2e', margin: 0 }}>Olá, {primeiroNome}!</h1>
          <p style={{ margin: 0 }}>{usuario.email}</p>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <Link href="/#produtos" style={{ ...botao, background: '#ffd23f', color: '#0f3d2e' }}>Comprar</Link>
          <button onClick={sair} style={botao}>Sair</button>
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24, marginTop: 32 }}>
        <section style={cartao}>
          <h2>Meus dados e endereço</h2>
          <form onSubmit={salvar} style={{ display: 'grid', gap: 12 }}>
            {campos.map(([nome, rotulo]) => (
              <label key={nome}>{rotulo}
                <input name={nome} defaultValue={perfil[nome] || ''} required={nome === 'nome'} style={entrada} />
              </label>
            ))}
            <button style={botao}>Salvar</button>
            {aviso && <p role="status">{aviso}</p>}
          </form>
        </section>

        <div style={{ display: 'grid', gap: 24, alignContent: 'start' }}>
          <section style={cartao}>
            <h2>Minha cesta</h2>
            {itens.length ? <>
              <p>{itens.length} produto(s), total de <b>{brl(total)}</b></p>
              <button onClick={() => setAberto(true)} style={botao}>Abrir cesta</button>
            </> : <p>Sua cesta está vazia.</p>}
          </section>

          <section style={cartao}>
            <h2>Favoritos</h2>
            {!meusFavoritos.length && <p>Toque no coração de um produto para guardar aqui.</p>}
            {meusFavoritos.map((p) => (
              <div key={p.slug} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, padding: '8px 0' }}>
                <span>{p.nome}<br /><small>{brl(p.preco)} / {p.unidade}</small></span>
                <button onClick={(e) => adicionar(p, e.currentTarget)} style={botao}>Adicionar</button>
              </div>
            ))}
          </section>

          <section style={cartao}>
            <h2>Meus pedidos</h2>
            {!pedidos.length && <p>Você ainda não tem pedidos.</p>}
            {pedidos.map((pedido) => (
              <div key={pedido.id} style={{ borderTop: '1px solid #dfe8dd', padding: '12px 0' }}>
                <b>Pedido nº {pedido.id}</b>, {new Date(pedido.criado_em).toLocaleDateString('pt-BR')}<br />
                <small>{pedido.itens.map((i) => `${i.qtd}x ${i.nome}`).join(', ')}</small><br />
                {brl(Number(pedido.total))} ({pedido.status})
              </div>
            ))}
          </section>
        </div>
      </div>
    </div>
  );
}
