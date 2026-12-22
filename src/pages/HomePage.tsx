import { CinematicHero } from '../components/CinematicHero';
import { InstitutionalIntroSection } from '../components/InstitutionalIntroSection';
import { JourneyOfBoardSection } from '../components/JourneyOfBoardSection';
import { ProductFinder } from '../components/ProductFinder';
import { ConsortiumSection } from '../components/ConsortiumSection';
import { ProofBand } from '../components/ProofBand';

interface HomePageProps {
  onNavigate: (pageId: string) => void;
  onEnquireWithNote: (note: string) => void;
}

/** Six calm chapters: overview, one roof, journey, finder, consortium, proof. */
export function HomePage({ onNavigate, onEnquireWithNote }: HomePageProps) {
  return (
    <>
      <CinematicHero onNavigate={onNavigate} />
      <div id="glance">
        <InstitutionalIntroSection onNavigate={onNavigate} />
      </div>
      <JourneyOfBoardSection onBookStage={onEnquireWithNote} />
      <ProductFinder onNavigate={onNavigate} onEnquire={onEnquireWithNote} />
      <ConsortiumSection />
      <ProofBand onNavigate={onNavigate} />
    </>
  );
}
