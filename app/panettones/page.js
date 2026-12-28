import Lista from '../bacalhau/Lista';
import { panettones } from '@/lib/panettones';
import '../bacalhau/bacalhau.css';

export const metadata = { title: 'Panettones' };

export default function Page() {
  return <Lista produtos={panettones} titulo="Panettones" />;
}
