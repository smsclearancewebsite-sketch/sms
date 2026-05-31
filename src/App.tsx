import { useEffect } from 'react';
import {
  Navbar,
  Hero,
  Services,
  WhyUs,
  Mission,
  Contact,
  ContactForm,
  Footer,
} from './components/sections';

export default function App() {
  useEffect(() => {
    // WWW redirect
    if (typeof window !== 'undefined' && window.location.hostname.startsWith('www.')) {
      window.location.replace(window.location.href.replace('://www.', '://'));
    }
  }, []);

  return (
    <div className="font-cairo bg-[#0a0a0a] text-white min-h-screen" dir="rtl">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <WhyUs />
        <Mission />
        <Contact />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
