import { Helmet } from 'react-helmet';
import HeroSection from '@/components/sections/HeroSection';
import TrustSection from '@/components/sections/TrustSection';
import FeaturesSection from '@/components/sections/FeaturesSection';
import ProcessSection from '@/components/sections/ProcessSection';
import SolutionDetailsSection from '@/components/sections/SolutionDetailsSection';
import BenefitsSection from '@/components/sections/BenefitsSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import CTASection from '@/components/sections/CTASection';
import ContactSection from '@/components/sections/ContactSection';

const Home = () => {
  return (
    <>
      <Helmet>
        <title>Mindware Systems - Comprehensive Insurance Brokers Software Solutions</title>
        <meta name="description" content="Mindware offers cutting-edge Insurance Brokers Software, Insurance App solutions, and Insurance Agency IA Automation to optimize your operations." />
        <meta name="keywords" content="Insurance Software, Insurance App, Insurance Company Software Development, Insurance Brokers Software, Insurance Agency IA Automation" />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content="Mindware Systems - Insurance Brokers Software" />
        <meta property="og:description" content="Transform your insurance brokerage with our advanced software solutions." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.mindwaresys.com" />
        
        {/* Additional SEO tags */}
        <link rel="canonical" href="https://www.mindwaresys.com" />
      </Helmet>
      <main>
        <HeroSection />
        <TrustSection />
        <FeaturesSection />
        <ProcessSection />
        <SolutionDetailsSection />
        <BenefitsSection />
        <TestimonialsSection />
        <CTASection />
        <ContactSection />
      </main>
    </>
  );
};

export default Home;
