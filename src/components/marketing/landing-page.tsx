import { LandingHeader } from './landing-header';
import { LandingHero } from './landing-hero';
import { LandingFeatures } from './landing-features';
import { LandingWorkflow } from './landing-workflow';
import { LandingUseCases } from './landing-use-cases';
import { LandingFaq } from './landing-faq';
import { LandingCta } from './landing-cta';
import { LandingFooter } from './landing-footer';

export default function LandingPage() {
  return (
    <main className="overflow-hidden bg-[#fafafa] text-cp-text">
      <LandingHeader />
      <LandingHero />
      <LandingFeatures />
      <LandingWorkflow />
      <LandingUseCases />
      <LandingFaq />
      <LandingCta />
      <LandingFooter />
    </main>
  );
}
