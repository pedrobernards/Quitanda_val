'use client';

// Troque pelo e-mail real da loja
const EMAIL = 'quitandadaval@dominio.com.br';

const campo = { width: '100%', padding: '12px 14px', border: '2px solid #cfdccb', borderRadius: 12, font: 'inherit', marginTop: 6 };

export default function Contato() {
  function enviar(e) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const corpo = `Nome: ${d.get('nome')}\nE-mail: ${d.get('email')}\n\n${d.get('mensagem')}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(d.get('assunto'))}&body=${encodeURIComponent(corpo)}`;
  }

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '48px 20px 64px', lineHeight: 1.6 }}>
      <h1 style={{ color: '#0f3d2e', lineHeight: 1.2 }}>Fale com a gente</h1>
      <p>Dúvidas, pedidos ou sugestões? Escreva pra gente ou ligue para <a href="tel:+551136217279">(11) 3621-7279</a>.</p>
      <p>R. Voluntários da Pátria, 2041, Loja 20, Santana, São Paulo/SP</p>

      <form onSubmit={enviar} style={{ display: 'grid', gap: 16, marginTop: 28 }}>
        <label>Nome<input name="nome" required style={campo} /></label>
        <label>E-mail<input name="email" type="email" required style={campo} /></label>
        <label>Assunto
          <select name="assunto" style={campo}>
            <option>Dúvida</option>
            <option>Meu pedido</option>
            <option>Troca ou devolução</option>
            <option>Sugestão</option>
          </select>
        </label>
        <label>Mensagem<textarea name="mensagem" rows={5} required style={campo} /></label>
        <button style={{ background: '#0f3d2e', color: '#fff', border: 0, borderRadius: 999, padding: '14px 28px', fontWeight: 700, cursor: 'pointer' }}>
          Abrir e-mail para enviar
        </button>
      </form>
    </div>
  );
}
