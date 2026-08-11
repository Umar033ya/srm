import NavBar from './components/NavBar';
import Hero from './sections/Hero';
import TrustStrip from './sections/TrustStrip';
import Problem from './sections/Problem';
import SolutionHub from './sections/SolutionHub';
import Features from './sections/Features';
import ProductShowcase from './sections/ProductShowcase';
import ForWhom from './sections/ForWhom';
import WhyDeepen from './sections/WhyDeepen';
import Process from './sections/Process';
import Pricing from './sections/Pricing';
import ContactForm from './sections/ContactForm';
import FAQ from './sections/FAQ';
import FinalCTA from './sections/FinalCTA';
import Footer from './sections/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <NavBar />
      <Hero />
      <TrustStrip />
      <Problem />
      <SolutionHub />
      <Features />
      <ProductShowcase />
      <ForWhom />
      <WhyDeepen />
      <Process />
      <Pricing />
      <ContactForm />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}
