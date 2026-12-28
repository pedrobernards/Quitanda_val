import Hero from '@/components/Hero';
import Prateleiras from '@/components/Prateleiras';
import Vitrine from '@/components/Vitrine';
import { produtos } from '@/lib/produtos';
import { comFoto } from '@/lib/fotos';
import { comEstoque } from '@/lib/estoque';

export const dynamic = 'force-dynamic'; // consulta o banco a cada visita

export default async function Home() {
  const lista = (await comEstoque(produtos)).map(comFoto);
  return <>
    <Hero />
    <Prateleiras produtos={lista} />
    <Vitrine produtos={lista} />
  </>;
}