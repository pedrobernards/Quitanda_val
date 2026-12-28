'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'motion/react';
import { criarSupabase } from '@/lib/supabase';
import Link from 'next/link';

const erros = {
  invalid_credentials: 'E-mail ou senha incorretos.',
  user_already_exists: 'Este e-mail já está cadastrado.',
  weak_password: 'Senha fraca. Use pelo menos 8 caracteres.',
  email_not_confirmed: 'Confirme seu e-mail antes de entrar.',
  over_email_send_rate_limit: 'Muitas tentativas. Aguarde um pouco e tente de novo.',
};

export default function Formulario({ titulo, campos, botao }) {
  const [aviso, setAviso] = useState('');
  const [enviando, setEnviando] = useState(false);
  const router = useRouter();
  const nomes = campos.map(([nome]) => nome);
  const autenticacao = nomes.includes('senha');
  const cadastro = autenticacao && nomes.includes('nome');

  async function enviar(e) {
    e.preventDefault();
    if (!autenticacao) {
      setAviso('Formulário validado. O envio ainda não está ligado a um servidor, então nada foi salvo.');
      return;
    }
    const d = new FormData(e.currentTarget);
    const email = d.get('email');
    const password = d.get('senha');
    setAviso('');
    setEnviando(true);
    try {
      const supabase = criarSupabase();
      const { data, error } = cadastro
        ? await supabase.auth.signUp({ email, password, options: { data: { nome: d.get('nome') } } })
        : await supabase.auth.signInWithPassword({ email, password });

      if (error) setAviso(erros[error.code] || `Não foi possível continuar: ${error.message}`);
      else if (data.session) {
        router.push('/');
        router.refresh();
      } else setAviso('Cadastro recebido! Verifique seu e-mail para confirmar.');
    } catch {
      setAviso('Falha de conexão. Confira o arquivo .env.local e tente de novo.');
    } finally {
      setEnviando(false);
    }
  }

  return (
    <motion.section className="pagina" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
      <h1>{titulo}</h1>
      <form onSubmit={enviar}>
        {campos.map(([nome, label, tipo]) => (
          <label key={nome}>{label}
            {tipo === 'textarea'
              ? <textarea name={nome} rows="5" required />
              : <input name={nome} type={tipo} required minLength={cadastro && nome === 'senha' ? 8 : undefined} />}
          </label>
        ))}
        <button className="botao grande" disabled={enviando}>{enviando ? 'Aguarde...' : botao}</button>
        {aviso && <p role="status">{aviso}</p>}
                {autenticacao && !cadastro && <Link href="/esqueci-senha">Esqueci minha senha</Link>}
      </form>
    </motion.section>
  );
}