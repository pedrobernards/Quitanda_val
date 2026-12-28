import Link from 'next/link';

export const metadata = { title: 'Trocas e Devoluções' };

const secoes = [
  ['Confira na entrega', 'Se possível, confira os itens ao receber. Isso agiliza o atendimento, mas não tira o seu direito de reclamar depois.'],
  ['Produto com problema', 'Item estragado, amassado, vencido, com embalagem violada ou diferente do pedido: avise-nos assim que perceber, de preferência com foto. Você pode combinar a troca ou a devolução do valor. O prazo legal para reclamar de alimentos e outros produtos não duráveis é de 30 dias (art. 26 do Código de Defesa do Consumidor).'],
  ['Item que faltou', 'Se algo foi cobrado e não chegou, entregamos o item ou devolvemos o valor, como você preferir.'],
  ['Desistência da compra', 'Em compras pelo site, você pode desistir em até 7 dias após o recebimento (art. 49 do Código de Defesa do Consumidor), com devolução dos valores pagos, inclusive o frete. Fale com a gente para combinar a devolução, sem custo para você.'],
  ['Como recebo o valor', 'A devolução é feita pelo mesmo meio de pagamento usado na compra. No cartão, o prazo para aparecer na fatura depende da operadora.'],
  ['Como pedir', 'Informe o número do pedido, o item e o motivo, por e-mail (quitandadaval@dominio.com.br) ou telefone ((11) 3621-7279).'],
];

export default function Trocas() {
  return (
    <article style={{ maxWidth: 800, margin: '0 auto', padding: '48px 20px 64px', lineHeight: 1.7 }}>
      <h1 style={{ color: '#0f3d2e', lineHeight: 1.2 }}>Trocas e Devoluções</h1>
      {secoes.map(([titulo, texto]) => (
        <section key={titulo}>
          <h2 style={{ color: '#0f3d2e', fontSize: '1.3rem', marginTop: 32 }}>{titulo}</h2>
          <p>{texto}</p>
        </section>
      ))}
      <p style={{ marginTop: 32 }}>
        <Link href="/contato" style={{ display: 'inline-block', background: '#0f3d2e', color: '#fff', borderRadius: 999, padding: '12px 28px', fontWeight: 700 }}>Fale conosco</Link>
      </p>
    </article>
  );
}
