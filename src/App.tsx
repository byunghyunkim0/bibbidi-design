import { DocsLayout } from './docs/layout/DocsLayout';
import { useDocPage } from './docs/hooks/useDocPage';

export default function App() {
  const navigation = useDocPage();
  return <DocsLayout {...navigation} />;
}
