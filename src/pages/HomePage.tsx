import { CinematicHero } from '../components/CinematicHero';
import { InstitutionalIntroSection } from '../components/InstitutionalIntroSection';
import { JourneyOfBoardSection } from '../components/JourneyOfBoardSection';
import { ProductFinder } from '../components/ProductFinder';
import { ConsortiumSection } from '../components/ConsortiumSection';
import { ProofBand } from '../components/ProofBand';

interface HomePageProps {
  onNavigate: (pageId: string) => void;
}

/** Six calm chapters: overview, one roof, journey, finder, consortium, proof. Informational only: no booking buttons. */
export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <>
      <CinematicHero />
      <div id="glance">
        <InstitutionalIntroSection />
      </div>
      <JourneyOfBoardSection />
      <ProductFinder onNavigate={onNavigate} />
      <ConsortiumSection />
      <ProofBand />
    </>
  );
}
