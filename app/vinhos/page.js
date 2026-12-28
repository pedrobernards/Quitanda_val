import Lista from '../bacalhau/Lista';
import { vinhos } from '@/lib/vinhos';
import '../bacalhau/bacalhau.css';

export const metadata = { title: 'Vinhos e Espumantes' };

export default function Page() {
  return (
    <>
      <Lista produtos={vinhos} titulo="Vinhos e Espumantes" filtro="Tipo" />
      <p style={{ textAlign: 'center', padding: 16 }}>
        Venda proibida para menores de 18 anos. Beba com moderação.
      </p>
    </>
  );
}
