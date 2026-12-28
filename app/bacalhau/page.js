import Lista from './Lista';
import { bacalhau } from '@/lib/bacalhau';
import './bacalhau.css';

export const metadata = { title: 'Bacalhau' };

export default function Page() {
  return <Lista produtos={bacalhau} />;
}
