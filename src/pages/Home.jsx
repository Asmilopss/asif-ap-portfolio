import HeroSection from '../components/sections/HeroSection';
import ApcoBridgeSection from '../components/sections/ApcoBridgeSection';
import ContactSection from '../components/sections/ContactSection';

/**
 * Minimal one-page personal portfolio composing Hero, Founder of APCO Steels,
 * and Contact Me.
 */
export default function Home() {
  return (
    <>
      <HeroSection />
      <ApcoBridgeSection />
      <ContactSection />
    </>
  );
}
