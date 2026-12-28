import { Cesta } from '@/components/Loja';
export const metadata = { title: 'Carrinho' };
export default function Carrinho() {
  return <section className="pagina"><h1>Sua cesta</h1><Cesta /></section>;
}
