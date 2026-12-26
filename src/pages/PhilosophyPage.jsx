import Philosophy from '@/sections/Philosophy/Philosophy.jsx';
import { useDocumentTitle } from '@/hooks/useDocumentTitle.js';

export default function PhilosophyPage() {
  useDocumentTitle('Philosophy | Thijien Chikot');
  return <Philosophy />;
}