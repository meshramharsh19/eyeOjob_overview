import { useEffect } from 'react';
import { ScrollTrigger } from '../animations/gsap';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Hero } from '../sections/Hero/Hero';
import { Problem } from '../sections/Problem/Problem';
import { Solution } from '../sections/Solution/Solution';
import { HowItWorks } from '../sections/HowItWorks/HowItWorks';
import { DemoGallery } from '../sections/DemoGallery/DemoGallery';
import { EmailIntelligence } from '../sections/EmailIntelligence/EmailIntelligence';
import { ApplicationPipeline } from '../sections/ApplicationPipeline/ApplicationPipeline';
import { Features } from '../sections/Features/Features';
import { Privacy } from '../sections/Privacy/Privacy';
import { Audience } from '../sections/Audience/Audience';
import { FAQ } from '../sections/FAQ/FAQ';
import { CTA } from '../sections/CTA/CTA';

export function App() {
  // Web fonts change text metrics; re-measure scroll scenes once they're ready.
  useEffect(() => {
    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Problem />
        <Solution />
        <HowItWorks />
        <DemoGallery />
        <EmailIntelligence />
        <ApplicationPipeline />
        <Features />
        <Privacy />
        <Audience />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
