import { StandardsExplorer } from '../components/compliance/StandardsExplorer';

interface CompliancePageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote: (note: string) => void;
}

export function CompliancePage({ onNavigate, onEnquireWithNote }: CompliancePageProps) {
  return <StandardsExplorer onNavigate={onNavigate} onEnquire={onEnquireWithNote} />;
}
