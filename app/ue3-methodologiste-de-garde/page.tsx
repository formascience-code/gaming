import type { Metadata } from 'next';
import GardeGame from './game';

export const metadata: Metadata = {
  title: 'UE3 - Méthodologiste de garde · formaScience Gaming',
};

export default function GardePage() {
  return <GardeGame/>;
}
