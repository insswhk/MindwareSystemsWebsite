type BenefitCardProps = {
  percentage: string;
  title: string;
  description: string;
}

const BenefitCard = ({ percentage, title, description }: BenefitCardProps) => (
  <div className="bg-white rounded-lg p-6 shadow hover:shadow-md transition-all">
    <div className="text-accent text-4xl font-bold mb-2">{percentage}</div>
    <h3 className="text-xl font-bold font-heading text-gray-800 mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </div>
);

const BenefitsSection = () => {
  const benefits = [
    {
      percentage: "30%",
      title: "Increase in Productivity",
      description: "Automation of routine tasks frees up your team to focus on building client relationships and growing your business."
    },
    {
      percentage: "40%",
      title: "Reduction in Processing Time",
      description: "Streamlined workflows and digital processes significantly reduce the time needed for policy administration."
    },
    {
      percentage: "25%",
      title: "Improved Client Retention",
      description: "Enhanced client experience and communication tools lead to higher satisfaction and loyalty."
    },
    {
      percentage: "50%",
      title: "Decreased Data Entry Errors",
      description: "Automated data validation and intelligent forms significantly reduce costly mistakes and compliance issues."
    },
    {
      percentage: "20%",
      title: "Revenue Growth",
      description: "Cross-selling opportunities and efficient workflows help brokers increase their book of business."
    },
    {
      percentage: "100%",
      title: "Compliance Assurance",
      description: "Built-in regulatory tools ensure your brokerage stays compliant with industry regulations and standards."
    }
  ];

  return (
    <section id="benefits" className="py-16 bg-secondary bg-opacity-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-heading text-primary sm:text-4xl">The Benefits of Our Insurance Software</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Experience significant operational improvements and business growth with our comprehensive insurance solution.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <BenefitCard 
              key={index}
              percentage={benefit.percentage}
              title={benefit.title}
              description={benefit.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
