import Skills from '@/sections/Skills/Skills.jsx';
import { useDocumentTitle } from '@/hooks/useDocumentTitle.js';

export default function SkillsPage() {
  useDocumentTitle('Skills | Thijien Chikot');
  return <Skills />;
}