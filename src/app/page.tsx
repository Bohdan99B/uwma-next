import { CtaSection } from '@/components/sections/cta-section';
import { ContactSection } from '@/components/sections/contact-section';
import { ActivityMarquee } from '@/components/motion/activity-marquee';
import { HomeContent } from '@/components/sections/home-content';
import { HomeHero } from '@/components/sections/home-hero';
import { HomePriorities } from '@/components/sections/home-priorities';
import { NewsletterSection } from '@/components/sections/newsletter-section';

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <ActivityMarquee />
      <HomePriorities />
      <HomeContent />
      <ContactSection home />
      <NewsletterSection />
      <CtaSection />
    </>
  );
}
