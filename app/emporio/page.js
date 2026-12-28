import Lista from '../bacalhau/Lista';
import { emporio } from '@/lib/emporio';
import '../bacalhau/bacalhau.css';

export const metadata = { title: 'Empório' };

export default function Page() {
  return <Lista produtos={emporio} titulo="Empório" />;
}
