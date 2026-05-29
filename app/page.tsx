import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import AIStudio from './components/AIStudio';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import CTA from './components/CTA';
import Footer from './components/Footer';

export default function Home() {
  return (
    <div className="w-full">
      <Navbar />
      <Hero />
      <Features />
      <AIStudio />
      <HowItWorks />
      <Testimonials />
      <Pricing />
      <CTA />
      <Footer />
    </div>
  );
}
