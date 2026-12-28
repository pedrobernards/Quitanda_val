'use client';
import { useState } from 'react';
import Link from 'next/link';
import { criarSupabase } from '@/lib/supabase';

export default function EsqueciSenha() {
  const [aviso, setAviso] = useState('');
  const [enviando, setEnviando] = useState(false);

  async function enviar(e) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get('email');
    setEnviando(true);
    const { error } = await criarSupabase().auth.resetPasswordForEmail(email, {
      redirectTo: `${location.origin}/nova-senha`,
    });
    setEnviando(false);
    setAviso(error ? 'Não foi possível enviar. Aguarde um pouco e tente de novo.'
      : 'Se o e-mail estiver cadastrado, você vai receber um link.');
  }

  return (
    <section className="pagina">
      <h1>Esqueci minha senha</h1>
      <form onSubmit={enviar}>
        <label>E-mail<input name="email" type="email" required /></label>
        <button className="botao grande" disabled={enviando}>{enviando ? 'Aguarde...' : 'Enviar link'}</button>
        {aviso && <p role="status">{aviso}</p>}
        <Link href="/login">Voltar para Entrar</Link>
      </form>
    </section>
  );
}