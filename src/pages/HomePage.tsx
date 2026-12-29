import { ExplodedHero } from '../components/exploded-hero/ExplodedHero';
import { InstitutionalIntroSection } from '../components/InstitutionalIntroSection';
import { JourneyOfBoardSection } from '../components/JourneyOfBoardSection';
import { IndustriesMarquee } from '../components/IndustriesMarquee';
import { ConsortiumSection } from '../components/ConsortiumSection';
import { ProofBand } from '../components/ProofBand';
import { ClosingBand } from '../components/ClosingBand';

interface HomePageProps {
  onNavigate: (pageId: string) => void;
}

/** Overview, one roof, journey, consortium, proof and industries, closing on a quote prompt. */
export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <>
      <ExplodedHero onNavigate={onNavigate} />
      <div id="glance">
        <InstitutionalIntroSection />
      </div>
      <JourneyOfBoardSection />
      <ConsortiumSection />
      <ProofBand />
      <IndustriesMarquee />
      <ClosingBand onBook={() => onNavigate('contact')} />
    </>
  );
}
