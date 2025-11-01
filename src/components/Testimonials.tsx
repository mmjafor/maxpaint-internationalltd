import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Ahmed Rahman',
      role: 'Homeowner',
      rating: 5,
      text: 'Max Paint International Ltd transformed our home with their excellent interior paints. The colors are vibrant and the quality is outstanding. Highly recommended!',
    },
    {
      name: 'Fatima Khan',
      role: 'Business Owner',
      rating: 5,
      text: 'We used their exterior paints for our commercial building. Even after two years, the paint looks fresh and new. Exceptional durability!',
    },
    {
      name: 'Karim Abdullah',
      role: 'Contractor',
      rating: 5,
      text: 'As a professional contractor, I trust Max Paint International Ltd for all my projects. Their products are reliable and the finish is always perfect.',
    },
    {
      name: 'Nadia Begum',
      role: 'Interior Designer',
      rating: 5,
      text: 'The range of colors and finishes from Max Paint International Ltd gives me endless creative possibilities. My clients are always satisfied with the results.',
    },
    {
      name: 'Rafiq Hossain',
      role: 'Factory Manager',
      rating: 5,
      text: 'Their industrial coatings have proven to be highly resistant to harsh conditions. Great value for money and excellent customer service.',
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: rating }).map((_, i) => (
      <Star key={i} size={20} className="text-yellow-500 fill-yellow-500" />
    ));
  };

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-red-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Hear from our satisfied customers about their experience with Max Paint International Ltd
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
            <div className="flex justify-center mb-6">
              {renderStars(testimonials[currentIndex].rating)}
            </div>
            <p className="text-xl text-gray-700 mb-8 text-center leading-relaxed">
              "{testimonials[currentIndex].text}"
            </p>
            <div className="text-center">
              <h4 className="text-2xl font-bold text-gray-800">
                {testimonials[currentIndex].name}
              </h4>
              <p className="text-gray-600">{testimonials[currentIndex].role}</p>
            </div>
          </div>

          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 bg-white rounded-full p-3 shadow-lg hover:bg-red-600 hover:text-white transition-all duration-300"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 bg-white rounded-full p-3 shadow-lg hover:bg-red-600 hover:text-white transition-all duration-300"
          >
            <ChevronRight size={24} />
          </button>

          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex ? 'bg-red-600 w-8' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
