import { Award, Leaf, Clock } from 'lucide-react';
import directorImg from "../assets/chairman/director-1.jpeg";
import chairmanImg from "../assets/chairman/chairman.jpeg";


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


        <div className="text-center mb-16 mt-16">
          <h2 className="text-4xl md:text-4xl font-bold text-gray-800 mb-4">
            Meet Our Leaders
          </h2>
        </div>

        {/* Chairman Section */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-10 mb-20">
          <div className="w-full lg:w-1/3 flex justify-center">
            <img
              src={chairmanImg}
              alt="Chairman"
              className="rounded-2xl shadow-lg w-72 h-80 object-cover border-4 border-white"
            />
          </div>

          <div className="w-full lg:w-2/3 text-center lg:text-left">            
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Md Pair Hossain Sumon
            </h2>
            <p className="text-gray-600 italic mb-6">
              Chairman
            </p>

            <div className="relative text-gray-700 leading-relaxed">
              <p className=''>Our vision is to establish MAX PAINT INTERNATIONAL LTD as a trusted symbol of innovation, quality, and sustainability — not just a paint manufacturer, but a brand of confidence and excellence.</p>
              <p className='mt-4'>We aspire to set global standards in Bangladesh’s construction and industrial sectors through advanced technology, eco-friendly production, and superior service. Every home and every building should reflect strength, durability, and beauty — inspired by MAX PAINT.</p>
              <p className='mt-4'>Through sustainable development, continuous innovation, and a deep sense of responsibility, we aim to empower industries, enhance workforce capabilities, and contribute to a cleaner, brighter future for our nation.</p>
            </div>
          </div>
        </div>

        {/* Director Section */}
        <div className="flex flex-col-reverse lg:flex-row items-center lg:items-start gap-10">
          <div className="w-full lg:w-2/3 text-center lg:text-right">            
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Md Jashim Uddin
            </h2>
            <p className="text-gray-600 italic mb-6">
              Managing Director
            </p>

            <div className="relative text-gray-700 leading-relaxed">
              <p className=''>Proud to lead Max Paint International Ltd as the Managing Director. Our vision is to deliver innovation, quality, and trust in every drop of paint we produce.Together, we are building colors that last — and a brand that stands for excellence.</p>
            </div>
          </div>

          <div className="w-full lg:w-1/3 flex justify-center">
            <img
              src={directorImg}
              alt="Director"
              className="rounded-2xl shadow-lg w-72 h-80 object-cover border-4 border-white"
            />
          </div>
        </div>
        

      </div>
    </section>
  );
};

export default About;
