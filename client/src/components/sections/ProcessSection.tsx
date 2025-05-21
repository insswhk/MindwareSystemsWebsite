const ProcessSection = () => {
  const steps = [
    {
      number: 1,
      title: "Consultation",
      description: "We analyze your brokerage needs and customize our solution to fit your specific requirements."
    },
    {
      number: 2,
      title: "Implementation",
      description: "Our team handles data migration, system setup, and integration with your existing tools."
    },
    {
      number: 3,
      title: "Training",
      description: "Comprehensive training for your team ensures everyone can maximize the software's capabilities."
    },
    {
      number: 4,
      title: "Ongoing Support",
      description: "Dedicated account managers and technical support available whenever you need assistance."
    }
  ];

  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-heading text-primary sm:text-4xl">How Our Software Works</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            A seamless implementation process designed to get your brokerage up and running quickly with minimal disruption.
          </p>
        </div>
        
        <div className="relative">
          {/* Process Steps Line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gray-300 -translate-y-1/2" aria-hidden="true"></div>
          
          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div className="relative" key={index}>
                <div className="md:flex md:flex-col md:items-center text-center">
                  <div className="flex-shrink-0 flex items-center justify-center h-14 w-14 rounded-full bg-primary text-white text-xl font-bold mb-4 md:mb-5 z-10">
                    {step.number}
                  </div>
                  <h3 className="text-xl font-bold font-heading text-gray-800 mb-2">{step.title}</h3>
                  <p className="text-gray-600">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
