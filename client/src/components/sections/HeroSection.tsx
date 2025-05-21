import { ButtonLink } from '@/components/ui/button-link';

const HeroSection = () => {
  return (
    <section className="bg-primary text-white overflow-hidden">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 lg:py-20">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
          <div>
            <h1 className="text-4xl font-bold font-heading tracking-tight sm:text-5xl lg:text-6xl mb-6">
              Transform Your Insurance Brokerage with Advanced Software
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-7">
              Streamline your operations, enhance client experience, and increase productivity with our comprehensive Insurance Brokers Software solutions.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <ButtonLink 
                href="#contact" 
                variant="accent"
                size="lg"
              >
                Get Started
              </ButtonLink>
              <ButtonLink 
                href="#features" 
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:bg-opacity-10"
              >
                Explore Features
              </ButtonLink>
            </div>
          </div>
          <div className="mt-12 lg:mt-0 lg:ml-8">
            <img 
              src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=800" 
              alt="Insurance professional using digital software" 
              className="rounded-lg shadow-xl w-full h-auto object-cover" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
