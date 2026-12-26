import Education from '@/sections/Education/Education.jsx';
import { useDocumentTitle } from '@/hooks/useDocumentTitle.js';

export default function EducationPage() {
  useDocumentTitle('Education | Thijien Chikot');
  return <Education />;
}