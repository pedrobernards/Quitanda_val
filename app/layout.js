import Link from 'next/link';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/figtree';
import './globals.css';
import { LojaProvider } from '@/components/Loja';
import Topo from '@/components/Topo';

export const metadata = { title: { default: 'Quitanda da Val', template: '%s :: Quitanda da Val' }, description: 'Da roça pra sua mesa.' };

const colunas = [
  ['Institucional', [['Quem Somos', '/quem-somos'], ['Termos de Uso', '/info/termos'], ['Contato pelo site', '/contato']]],
  ['Links Úteis', [['Fale conosco', '/contato'], ['Trocas e Devoluções', '/info/trocas'], ['Política de Privacidade', '/info/privacidade']]],
  ['Acesso', [['Login', '/login'], ['Criar Conta', '/cadastro'], ['Carrinho', '/carrinho']]],
];

// Troque o "#" pelos links reais
const redes = [['Facebook', 'f', '#'], ['Instagram', 'ig', '#'], ['YouTube', '▶', '#']];

export default function Layout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <LojaProvider>
          <Topo />
          <main>{children}</main>
          <footer className="rodape">
            <div className="rod-caixa">
              <div className="rod-grade">
                <div className="rod-sobre">
                  <Link href="/" className="rod-marca">Quitanda <em>da Val</em></Link>
                  <strong>Da roça pra sua mesa.</strong>
                  <p>Frutas, verduras e legumes frescos, escolhidos com cuidado para chegar até a sua casa com qualidade.</p>
                  <div className="rod-redes">
                    {redes.map(([nome, icone, url]) => <a key={nome} href={url} aria-label={nome}>{icone}</a>)}
                  </div>
                  <div className="rod-app">
                    <h3>Baixe nosso App</h3>
                    <div>
                      <a href="#">▷ Google Play</a>
                      <a href="#">⌘ App Store</a>
                    </div>
                  </div>
                </div>

                {colunas.map(([titulo, links]) => (
                  <nav key={titulo} aria-label={titulo}>
                    <h3>{titulo}</h3>
                    <ul>
                      {links.map(([texto, url]) => <li key={texto}><Link href={url}>{texto}</Link></li>)}
                    </ul>
                  </nav>
                ))}

                <div className="rod-ofertas">
                  <h3>Receba Ofertas e Promoções!</h3>
                  <p>Não perca as ofertas da semana!<br />Cadastre-se e seja avisado primeiro.</p>
                  <form action="/cadastro">
                    <input type="email" aria-label="Seu e-mail" required />
                    <button>Cadastrar</button>
                  </form>
                  <small>Ao prosseguir, você confirma ter lido e aceita a <Link href="/info/privacidade">Política de Privacidade</Link>.</small>
                </div>
              </div>

              <div className="rod-selos">
                <h3>Certificados e garantias</h3>
                <span>✔ Coloque aqui os seus selos</span>
              </div>

              <p className="rod-aviso">Informações importantes: itens vendidos por peso podem sofrer variação. Preços, ofertas e condições são exclusivos para compras pelo site e podem mudar sem aviso prévio. A venda está sujeita à disponibilidade de estoque no dia da entrega.</p>
            </div>

            <div className="rod-base">
              <div>
                <p>Copyright © 2022–2026 Quitanda da Val. Todos os direitos reservados.<br />
                  <strong>Quitanda da Val Ltda ME · R. Voluntários da Pátria, 2041, Loja 20, Santana · CNPJ 159.458.657/0001-30</strong><br />
                  <a href="mailto:quitandadaval@dominio.com.br">quitandadaval@dominio.com.br</a> · <a href="tel:+551136217279">(11) 3621-7279</a>
                </p>
                <p>Feito com muito <span className="rod-coracao">♥</span> para você</p>
              </div>
            </div>
          </footer>
        </LojaProvider>
      </body>
    </html>
  );
}