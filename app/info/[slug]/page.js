import { notFound } from 'next/navigation';

const paginas = { privacidade: 'Política de Privacidade', termos: 'Termos de Uso', quemsomos: 'Quem Somos', trocas: 'Trocas e Devoluções' };
export const generateStaticParams = () => Object.keys(paginas).map((slug) => ({ slug }));

export default async function Info({ params }) {
  const { slug } = await params;
  if (!paginas[slug]) notFound();
  return <section className="pagina"><h1>{paginas[slug]}</h1><p>Texto em construção.</p></section>;
}
