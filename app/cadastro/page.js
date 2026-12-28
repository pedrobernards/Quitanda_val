import Formulario from '@/components/Formulario';
export const metadata = { title: 'Cadastro' };
export default function Page() {
  return <Formulario titulo="Quero me cadastrar" botao="Cadastrar" campos={[['nome','Nome','text'],['email','E-mail','email'],['senha','Senha','password']]} />;
}
