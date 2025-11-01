import { useState } from 'react';
import { X } from 'lucide-react';
import img1 from '../assets/gallery/mpi-1.jpeg';
import img2 from '../assets/gallery/mpi-2.webp';
import img3 from '../assets/gallery/mpi-3.jpeg';
import img5 from '../assets/gallery/mpi-5.jpeg';
import img6 from '../assets/gallery/mpi-6.webp';
import img7 from '../assets/gallery/mpi-7.webp';



const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const images = [
    {
      url: img5,
      alt: 'Interior wall painting',
    },
    {
      url: img1,
      alt: 'Colorful paint samples',
    },
    {
      url: img2,
      alt: 'Decorative wall finish',
    },
    {
      url: img3,
      alt: 'Exterior building paint',
    },
    {
      url: img6,
      alt: 'Paint application process',
    },
    {
      url: img7,
      alt: 'Professional painting service',
    },
  ];

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Our Work Gallery
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Witness the transformation and quality of our paint applications across
            various projects.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative h-64 rounded-2xl overflow-hidden cursor-pointer group"
              onClick={() => setSelectedImage(image.url)}
            >
              <img
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <p className="text-white font-semibold">{image.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-red-600 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X size={40} />
          </button>
          <img
            src={selectedImage}
            alt="Gallery"
            className="max-w-full max-h-full object-contain rounded-lg"
          />
        </div>
      )}
    </section>
  );
};

export default Gallery;
