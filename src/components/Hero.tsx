import { ChevronDown } from 'lucide-react';
import bgImage from '../assets/gallery/mpi-7.webp';

const Hero = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center bg-gradient-to-br from-red-500 via-blue-500 to-yellow-500 overflow-hidden"
    >
      <div className="absolute inset-0 bg-black opacity-40"></div>

      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      ></div>

      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
          Max Paint International Ltd
        </h1>
        <p className="text-xl md:text-3xl mb-8 font-light">
          Coloring your world with quality & innovation
        </p>
        <button
          onClick={() => scrollToSection('#contact')}
          className="bg-red-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-red-700 transform hover:scale-105 transition-all duration-300 shadow-lg"
        >
          Get a Quote
        </button>
      </div>

      <button
        onClick={() => scrollToSection('#about')}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce cursor-pointer"
      >
        <ChevronDown size={40} />
      </button>
    </section>
  );
};

export default Hero;
