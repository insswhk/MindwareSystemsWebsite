import { Check } from 'lucide-react';
import { ButtonLink } from '@/components/ui/button-link';

const SolutionDetailsSection = () => {
  const benefits = [
    "Streamlined policy management and document handling",
    "Automated client communications and follow-ups",
    "Integrated compliance and regulatory tools",
    "Comprehensive reporting and business intelligence",
    "Secure client portal for self-service options"
  ];

  return (
    <section id="about" className="py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div className="order-2 lg:order-1 mt-10 lg:mt-0">
            <h2 className="text-3xl font-bold font-heading text-primary sm:text-4xl mb-6">
              Insurance Company Software Development
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Our comprehensive Insurance Brokers Software is designed specifically for the unique needs of insurance intermediaries. With decades of industry experience, we've developed a solution that addresses the complex challenges brokers face daily.
            </p>
            <ul className="space-y-4">
              {benefits.map((benefit, index) => (
                <li className="flex items-start" key={index}>
                  <span className="text-secondary mr-2"><Check className="h-5 w-5" /></span>
                  <span className="text-gray-700">{benefit}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <ButtonLink 
                href="#contact" 
                variant="primary"
                size="lg"
              >
                Learn More
              </ButtonLink>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <img 
              src="https://pixabay.com/get/g897d549f1f2a701ee1d11cdc67f8f7e093ccd95ae6793ca807f73948d7bd68f6bc3f3808648c1c258c64c243f8392223de9507c70619cae5bcd4c393b3dd4f59_1280.jpg" 
              alt="Insurance software dashboard on desktop and mobile devices" 
              className="rounded-lg shadow-lg w-full h-auto" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SolutionDetailsSection;
