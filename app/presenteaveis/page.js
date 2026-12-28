import Lista from '../bacalhau/Lista';
import { presenteaveis } from '@/lib/presenteaveis';
import '../bacalhau/bacalhau.css';

export const metadata = { title: 'Presenteáveis' };

export default function Page() {
  return <Lista produtos={presenteaveis} titulo="Presenteáveis" filtro="Tipo" />;
}
