import Link from 'next/link';

export const metadata = { title: 'Termos de Uso' };

const secoes = [
  ['1. Quem somos', ['Este site é operado por Quitanda da Val Ltda ME, CNPJ [PREENCHER CNPJ CORRETO], R. Voluntários da Pátria, 2041, Loja 20, Santana, São Paulo/SP. Contato: quitandadaval@dominio.com.br ou (11) 3621-7279.']],
  ['2. Aceitação', ['Ao usar o site ou fazer um pedido, você declara que leu e concorda com estes Termos. Eles não reduzem nenhum direito garantido pela legislação.']],
  ['3. Cadastro e conta', ['Informe dados verdadeiros e atualizados. A senha é pessoal; avise-nos se suspeitar de uso indevido da sua conta.', 'Compras devem ser feitas por maiores de 18 anos ou com a assistência dos responsáveis.']],
  ['4. Produtos, preços e disponibilidade', ['As imagens são ilustrativas. Itens vendidos por peso podem ter pequena variação, e o valor cobrado deve corresponder ao peso efetivamente entregue.', 'Preços e ofertas valem para compras pelo site e podem mudar, sem afetar pedidos já confirmados.', 'Se um item faltar, entraremos em contato para combinar a substituição ou a devolução do valor. Nada é substituído sem a sua concordância.']],
  ['5. Pedidos, pagamento e entrega', ['Antes de concluir o pedido, são informados o valor total, o frete, as formas de pagamento e o prazo de entrega. Alguém precisa estar no endereço para receber.']],
  ['6. Bebidas alcoólicas', ['A venda é proibida para menores de 18 anos. Podemos exigir documento na entrega e não entregar se a idade não for comprovada. Beba com moderação.']],
  ['7. Arrependimento, trocas e devoluções', ['Em compras pelo site, você pode desistir em até 7 dias após o recebimento (art. 49 do Código de Defesa do Consumidor), com devolução dos valores pagos, inclusive o frete.', 'Produto estragado, avariado ou diferente do pedido: avise-nos assim que perceber, de preferência com foto. Os prazos legais de reclamação continuam valendo.']],
  ['8. Uso do site', ['Não é permitido usar o site para fraudes, tentar acessar áreas restritas ou copiar marca, textos e imagens sem autorização.']],
  ['9. Privacidade', ['Seus dados são tratados conforme a Lei Geral de Proteção de Dados (Lei 13.709/2018) e a nossa Política de Privacidade.']],
  ['10. Alterações e foro', ['Estes Termos podem ser atualizados; vale a versão publicada na data do pedido. Aplica-se a lei brasileira, e você pode recorrer ao foro do seu domicílio.']],
];

export default function Termos() {
  return (
    <article style={{ maxWidth: 800, margin: '0 auto', padding: '48px 20px 64px', lineHeight: 1.7 }}>
      <h1 style={{ color: '#0f3d2e', lineHeight: 1.2 }}>Termos de Uso</h1>
      <p>Última atualização: 25 de dezembro de 2026.</p>
      {secoes.map(([titulo, paragrafos]) => (
        <section key={titulo}>
          <h2 style={{ color: '#0f3d2e', fontSize: '1.3rem', marginTop: 32 }}>{titulo}</h2>
          {paragrafos.map((p) => <p key={p}>{p}</p>)}
        </section>
      ))}
      <p style={{ marginTop: 32 }}>
        Veja também a <Link href="/info/privacidade" style={{ textDecoration: 'underline' }}>Política de Privacidade</Link>.
      </p>
    </article>
  );
}
