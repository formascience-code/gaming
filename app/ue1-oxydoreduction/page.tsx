import type { Metadata } from 'next';
import RedoxGame from './game';

export const metadata: Metadata = {
  title: 'UE1 - Oxydoréduction · formaScience Gaming',
};

export default function RedoxPage() {
  return <RedoxGame/>;
}
