import { ButtonLink } from '@/components/ui/button-link';

const CTASection = () => {
  return (
    <section className="py-12 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
          <div>
            <h2 className="text-3xl font-bold font-heading text-white sm:text-4xl">
              Ready to Transform Your Insurance Brokerage?
            </h2>
            <p className="mt-4 text-lg text-white text-opacity-90">
              Schedule a personalized demo to see how our Insurance Brokers Software and Insurance Agency IA Automation can streamline your operations.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <ButtonLink 
                href="#contact" 
                variant="accent"
                size="lg"
              >
                Schedule Demo
              </ButtonLink>
              <ButtonLink 
                href="/"
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:bg-opacity-10"
              >
                Download Brochure
              </ButtonLink>
            </div>
          </div>
          <div className="mt-10 lg:mt-0">
            <img 
              src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800" 
              alt="Insurance professionals meeting" 
              className="rounded-lg shadow-xl w-full h-auto" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
