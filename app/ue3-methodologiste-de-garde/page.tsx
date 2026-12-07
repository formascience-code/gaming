import type { Metadata } from 'next';
import GardeGame from './game';

export const metadata: Metadata = {
  title: 'UE3 - Choix du test statistique · formaScience Gaming',
};

export default function GardePage() {
  return <GardeGame/>;
}
