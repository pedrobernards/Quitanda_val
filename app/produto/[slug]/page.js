import { notFound } from 'next/navigation';
import Detalhe from '@/components/Detalhe';
import { produtos } from '@/lib/produtos';
import { comFoto } from '@/lib/fotos';

export const generateStaticParams = () => produtos.map(({ slug }) => ({ slug }));

export default async function Produto({ params }) {
  const { slug } = await params;
  const p = produtos.find((x) => x.slug === slug);
  if (!p) notFound();
  return <Detalhe p={comFoto(p)} />;
}
