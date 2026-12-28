import { CinematicHero } from '../components/CinematicHero';
import { InstitutionalIntroSection } from '../components/InstitutionalIntroSection';
import { JourneyOfBoardSection } from '../components/JourneyOfBoardSection';
import { IndustriesMarquee } from '../components/IndustriesMarquee';
import { ConsortiumSection } from '../components/ConsortiumSection';
import { ProofBand } from '../components/ProofBand';

interface HomePageProps {
  onNavigate: (pageId: string) => void;
}

/** Six calm chapters: overview, one roof, journey, finder, consortium, proof. Informational only: no booking buttons. */
export function HomePage(_props: HomePageProps) {
  return (
    <>
      <CinematicHero />
      <div id="glance">
        <InstitutionalIntroSection />
      </div>
      <JourneyOfBoardSection />
      <ConsortiumSection />
      <ProofBand />
      <IndustriesMarquee />
    </>
  );
}
