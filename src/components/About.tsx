import { Award, Leaf, Clock } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Award size={48} className="text-red-600" />,
      title: 'High Quality',
      description: 'Premium paints that meet international standards',
    },
    {
      icon: <Leaf size={48} className="text-green-600" />,
      title: 'Eco-Friendly',
      description: 'Environmentally safe and non-toxic formulations',
    },
    {
      icon: <Clock size={48} className="text-blue-600" />,
      title: 'Long Lasting',
      description: 'Durable coatings that stand the test of time',
    },
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            About Max Paint International Ltd
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Max Paint International Ltd is a leading paint manufacturing company in Bangladesh,
            dedicated to providing high-quality paints and coatings for residential,
            commercial, and industrial applications. With years of expertise and
            commitment to excellence, we bring vibrant colors and lasting protection
            to every surface.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className="flex justify-center mb-4">{item.icon}</div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
