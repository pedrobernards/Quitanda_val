import Formulario from '@/components/Formulario';
export const metadata = { title: 'Entrar' };
export default function Page() {
  return <Formulario titulo="Entrar" botao="Entrar" campos={[['email','E-mail','email'],['senha','Senha','password']]} />;
}
