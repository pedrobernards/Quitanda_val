'use client';
import { useState } from 'react';
import Link from 'next/link';
import { criarSupabase } from '@/lib/supabase';

export default function NovaSenha() {
  const [supabase] = useState(() => criarSupabase());
  const [aviso, setAviso] = useState('');
  const [pronto, setPronto] = useState(false);

  async function salvar(e) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    if (d.get('senha') !== d.get('confirma')) return setAviso('As senhas não são iguais.');
    const { error } = await supabase.auth.updateUser({ password: d.get('senha') });
    if (error) return setAviso('Não deu para alterar. Use uma senha diferente ou peça um novo link.');
    setPronto(true);
    setAviso('Senha alterada com sucesso!');
  }

  return (
    <section className="pagina">
      <h1>Nova senha</h1>
      <form onSubmit={salvar}>
        <label>Nova senha<input name="senha" type="password" minLength={8} required /></label>
        <label>Repita a senha<input name="confirma" type="password" minLength={8} required /></label>
        <button className="botao grande">Salvar senha</button>
        {aviso && <p role="status">{aviso}</p>}
        {pronto && <Link href="/">Ir para a loja</Link>}
      </form>
    </section>
  );
}