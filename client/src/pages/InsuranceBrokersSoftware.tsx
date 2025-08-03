import { Helmet } from 'react-helmet';
import { Link } from 'wouter';
import { ButtonLink } from '@/components/ui/button-link';
import FeaturesSection from '@/components/sections/FeaturesSection';
import BenefitsSection from '@/components/sections/BenefitsSection';
import CTASection from '@/components/sections/CTASection';
import ContactSection from '@/components/sections/ContactSection';
import { Check, ArrowRight } from 'lucide-react';

const InsuranceBrokersSoftware = () => {
  return (
    <>
      <Helmet>
        <title>Insurance Brokers Software | Mindware Systems</title>
        <meta name="description" content="Optimize your insurance brokerage with Mindware's comprehensive Insurance Brokers Software. Streamline policy management, automate workflows, and enhance client experience." />
        <meta name="keywords" content="Insurance Brokers Software, Insurance Software, Insurance Agency IA Automation, Insurance Management System" />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content="Insurance Brokers Software | Mindware Systems" />
        <meta property="og:description" content="Optimize your insurance brokerage with our comprehensive software solutions." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.mindwaresys.com/insurance-brokers-software" />
        
        {/* Additional SEO tags */}
        <link rel="canonical" href="https://www.mindwaresys.com/insurance-brokers-software" />
      </Helmet>
      
      <main>
        {/* Hero Section for Insurance Brokers Software */}
        <section className="bg-primary text-white overflow-hidden">
          <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 lg:py-20">
            <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
              <div>
                <h1 className="text-4xl font-bold font-heading tracking-tight sm:text-5xl lg:text-6xl mb-6">
                  Insurance Brokers Software
                </h1>
                <p className="mt-6 max-w-3xl text-lg leading-7">
                  Our cutting-edge Insurance Brokers Software streamlines your entire brokerage operation with powerful tools for policy management, client relationships, and business growth.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  <ButtonLink 
                    href="#contact" 
                    variant="accent"
                    size="lg"
                  >
                    Request Demo
                  </ButtonLink>
                  <ButtonLink 
                    href="#features" 
                    variant="outline"
                    size="lg"
                    className="border-white text-white hover:bg-white hover:bg-opacity-10"
                  >
                    View Features
                  </ButtonLink>
                </div>
              </div>
              <div className="mt-12 lg:mt-0 lg:ml-8">
                <img 
                  src="https://images.unsplash.com/photo-1563986768609-322da13575f3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800" 
                  alt="Insurance broker software dashboard" 
                  className="rounded-lg shadow-xl w-full h-auto object-cover" 
                />
              </div>
            </div>
          </div>
        </section>
        
        {/* Key Capabilities */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold font-heading text-primary sm:text-4xl">Key Capabilities</h2>
              <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
                Our Insurance Brokers Software provides everything you need to modernize your operations and enhance client satisfaction.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-md bg-primary text-white">
                  <Check className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Comprehensive Policy Management</h3>
                  <p className="text-gray-600">Centralized dashboard for all policies, with automated renewals and electronic document storage.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-md bg-primary text-white">
                  <Check className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Client Relationship Management</h3>
                  <p className="text-gray-600">360-degree view of all client interactions, history, preferences, and communication logs.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-md bg-primary text-white">
                  <Check className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Client Self-Service Portal</h3>
                  <p className="text-gray-600">Branded portal allowing clients to access policies, request changes, and submit claims 24/7.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-md bg-primary text-white">
                  <Check className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Automated Workflows</h3>
                  <p className="text-gray-600">Customizable workflows to automate routine tasks, approvals, and notifications.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-md bg-primary text-white">
                  <Check className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Integrated Accounting</h3>
                  <p className="text-gray-600">Premium tracking, commission management, and financial reporting in one system.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-md bg-primary text-white">
                  <Check className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Advanced Reporting</h3>
                  <p className="text-gray-600">Customizable dashboards with real-time analytics and scheduled reporting capabilities.</p>
                </div>
              </div>
            </div>
            
            <div className="mt-12 text-center">
              <Link href="#contact">
                <a className="inline-flex items-center text-primary font-medium">
                  Learn more about our full feature set
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Link>
            </div>
          </div>
        </section>
        
        {/* Reuse the Features Section from the home page */}
        <FeaturesSection />
        
        {/* Reuse the Benefits Section from the home page */}
        <BenefitsSection />
        
        {/* Integrations Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold font-heading text-primary sm:text-4xl">Seamless Integrations</h2>
              <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
                Our Insurance Brokers Software connects with all the tools you already use, ensuring a smooth workflow.
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="flex flex-col items-center">
                <div className="h-20 w-20 flex items-center justify-center bg-gray-100 rounded-full mb-4">
                  <span className="text-primary font-bold">API 1</span>
                </div>
                <h3 className="text-lg font-semibold text-center">Payment Gateways</h3>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="h-20 w-20 flex items-center justify-center bg-gray-100 rounded-full mb-4">
                  <span className="text-primary font-bold">API 2</span>
                </div>
                <h3 className="text-lg font-semibold text-center">Accounting Software</h3>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="h-20 w-20 flex items-center justify-center bg-gray-100 rounded-full mb-4">
                  <span className="text-primary font-bold">API 3</span>
                </div>
                <h3 className="text-lg font-semibold text-center">Email Marketing</h3>
              </div>
              
              <div className="flex flex-col items-center">
                <div className="h-20 w-20 flex items-center justify-center bg-gray-100 rounded-full mb-4">
                  <span className="text-primary font-bold">API 4</span>
                </div>
                <h3 className="text-lg font-semibold text-center">Document Management</h3>
              </div>
            </div>
            
            <div className="mt-12 text-center">
              <ButtonLink 
                href="#contact" 
                variant="primary"
              >
                Request Integration Details
              </ButtonLink>
            </div>
          </div>
        </section>
        
        {/* Reuse the CTA Section from the home page */}
        <CTASection />
        
        {/* Reuse the Contact Section from the home page */}
        <ContactSection />
      </main>
    </>
  );
};

export default InsuranceBrokersSoftware;
