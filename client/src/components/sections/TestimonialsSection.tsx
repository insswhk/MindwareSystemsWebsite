import { Star } from 'lucide-react';

type TestimonialCardProps = {
  quote: string;
  name: string;
  title: string;
}

const TestimonialCard = ({ quote, name, title }: TestimonialCardProps) => (
  <div className="bg-gray-100 rounded-lg p-6 shadow-sm">
    <div className="flex items-center mb-4">
      <div className="text-accent flex">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="h-5 w-5 fill-current" />
        ))}
      </div>
    </div>
    <p className="text-gray-700 mb-6 italic">{quote}</p>
    <div className="flex items-center">
      <div>
        <h4 className="text-lg font-semibold text-gray-800">{name}</h4>
        <p className="text-gray-600">{title}</p>
      </div>
    </div>
  </div>
);

const TestimonialsSection = () => {
  const testimonials = [
    {
      quote: "Mindware's Insurance Brokers Software has revolutionized how we manage our clients and policies. The automation features alone have saved us countless hours of administrative work.",
      name: "Sarah Johnson",
      title: "CEO, Johnson Insurance Brokers"
    },
    {
      quote: "The client portal and mobile app have significantly improved our customer satisfaction scores. Our clients love being able to access their policies and request changes 24/7.",
      name: "Michael Rodriguez",
      title: "Operations Director, Global Insurance Services"
    },
    {
      quote: "The implementation was smooth, and the support team has been exceptional. Mindware truly understands the unique challenges of insurance brokers and has built a solution that addresses our needs perfectly.",
      name: "David Thompson",
      title: "Managing Partner, Thompson & Associates"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-heading text-primary sm:text-4xl">What Our Clients Say</h2>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Hear from insurance brokers who have transformed their operations with our software.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard 
              key={index}
              quote={testimonial.quote}
              name={testimonial.name}
              title={testimonial.title}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
