import { ClipboardCheck, Users, BarChart3, Wallet, Smartphone, Bot } from 'lucide-react';

type FeatureCardProps = {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard = ({ icon, title, description }: FeatureCardProps) => (
  <div className="bg-gray-100 rounded-lg p-6 shadow-sm hover:shadow-md transition-all">
    <div className="inline-flex items-center justify-center p-2 bg-primary text-white rounded-lg mb-4">
      {icon}
    </div>
    <h3 className="text-xl font-bold font-heading text-gray-800 mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

const FeaturesSection = () => {
  const features = [
    {
      icon: <ClipboardCheck className="h-5 w-5" />,
      title: "Policy Management",
      description: "Effortlessly manage all client policies from a single dashboard with automated renewals, document storage, and status tracking."
    },
    {
      icon: <Users className="h-5 w-5" />,
      title: "Client Relationship Management",
      description: "Build stronger client relationships with a comprehensive CRM designed specifically for insurance brokers."
    },
    {
      icon: <BarChart3 className="h-5 w-5" />,
      title: "Advanced Analytics",
      description: "Gain actionable insights through powerful reporting tools and real-time dashboards to make informed business decisions."
    },
    {
      icon: <Wallet className="h-5 w-5" />,
      title: "Commission Tracking",
      description: "Automatically calculate, track, and report on all commission payments with detailed breakdowns and projections."
    },
    {
      icon: <Smartphone className="h-5 w-5" />,
      title: "Mobile Insurance App",
      description: "Provide clients with a branded mobile app for policy access, claims submission, and direct communication."
    },
    {
      icon: <Bot className="h-5 w-5" />,
      title: "Insurance Agency IA Automation",
      description: "Leverage intelligent automation to handle routine tasks, reducing administrative burdens and streamlining workflows."
    }
  ];

  return (
    <section id="features" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-heading text-primary sm:text-4xl">Comprehensive Insurance Brokers Software</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Our powerful, all-in-one solution delivers everything you need to streamline your insurance brokerage operations.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard 
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
