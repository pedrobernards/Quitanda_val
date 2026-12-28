export const metadata = { title: 'Política de Privacidade' };

const secoes = [
  ['Quem é o responsável', 'Quitanda da Val Ltda ME, CNPJ [PREENCHER CNPJ CORRETO], R. Voluntários da Pátria, 2041, Loja 20, Santana, São Paulo/SP. Assuntos de privacidade: quitandadaval@dominio.com.br.'],
  ['Quais dados coletamos', 'Dados de cadastro e contato (como nome, e-mail e telefone), endereço de entrega, dados dos pedidos e mensagens que você envia. O site também pode registrar dados de navegação e guardar informações no seu navegador, como os itens da cesta.'],
  ['Para que usamos', 'Para criar sua conta, processar, cobrar e entregar pedidos, atender você, prevenir fraudes e cumprir obrigações legais e fiscais, com base na execução do contrato, na lei e no legítimo interesse. Ofertas por e-mail são enviadas com o seu consentimento, e você pode cancelar quando quiser.'],
  ['Com quem compartilhamos', 'Somente com quem precisa deles para o serviço funcionar, como empresas de pagamento, entrega e hospedagem, e com autoridades quando a lei exigir. Não vendemos os seus dados.'],
  ['Armazenamento e segurança', 'Guardamos os dados pelo tempo necessário às finalidades acima e aos prazos legais. Adotamos medidas de segurança, mas nenhum sistema é totalmente imune a falhas.'],
  ['Seus direitos (art. 18 da LGPD)', 'Você pode pedir confirmação do tratamento, acesso, correção, anonimização, bloqueio ou eliminação de dados desnecessários, portabilidade, informação sobre compartilhamento e revogação do consentimento. Também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).'],
  ['Cookies', 'Você pode bloquear ou apagar cookies e dados do site nas configurações do navegador. Algumas funções, como a cesta, podem deixar de funcionar.'],
  ['Alterações', 'Esta Política pode ser atualizada. A versão em vigor é a publicada nesta página.'],
];

export default function Privacidade() {
  return (
    <article style={{ maxWidth: 800, margin: '0 auto', padding: '48px 20px 64px', lineHeight: 1.7 }}>
      <h1 style={{ color: '#0f3d2e', lineHeight: 1.2 }}>Política de Privacidade</h1>
      <p>Última atualização: 25 de dezembro de 2026. Tratamos seus dados conforme a Lei Geral de Proteção de Dados (Lei 13.709/2018).</p>
      {secoes.map(([titulo, texto]) => (
        <section key={titulo}>
          <h2 style={{ color: '#0f3d2e', fontSize: '1.3rem', marginTop: 32 }}>{titulo}</h2>
          <p>{texto}</p>
        </section>
      ))}
    </article>
  );
}
