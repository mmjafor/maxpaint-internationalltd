import { Home, Building2, Factory, Palette, Droplet } from 'lucide-react';
import interiorImg from '../assets/product/interior-sealer.jpeg';
import exteriorImg from '../assets/product/exterior-sealer.jpeg';
import industrialImg from '../assets/gallery/mpi-3.jpeg';
import decorativeImg from '../assets/gallery/mpi-2.webp';
import primerImg from '../assets/gallery/mpi-6.webp';
import comingsoonImg from '../assets/product/coming-soon.png';

const Products = () => {
  const products = [
    {
      icon: <Home size={48} className="text-blue-600" />,
      title: 'Interior Paints',
      description: 'Durable interior sealer that prevents dampness and improves paint grip. Ideal for smooth, moisture-free indoor walls.',
      image: interiorImg,
      packageSize: 'Available Packs: 18.2 Ltr, 3.64 Ltr, 0.91 Ltr',
    },
    {
      icon: <Building2 size={48} className="text-green-600" />,
      title: 'Exterior Paints',
      description: 'High-quality exterior sealer that protects walls from moisture, fungus, and weather damage. Ensures strong paint adhesion and long-lasting finish.',
      image: exteriorImg,
      packageSize: 'Available Packs: 18.2 Ltr, and 3.64 Ltr',
    },
    {
      icon: <Factory size={48} className="text-gray-600" />,
      title: 'Industrial Paints',
      description: 'Heavy-duty coatings for machinery, metal structures, and industrial equipment.',
      image: industrialImg,
      upcoming: true,
    },
    {
      icon: <Palette size={48} className="text-yellow-600" />,
      title: 'Decorative Coatings',
      description: 'Specialty finishes including textured, metallic, and designer wall effects.',
      image: decorativeImg,
      upcoming: true,
    },
    {
      icon: <Droplet size={48} className="text-red-600" />,
      title: 'Primers & Thinners',
      description: 'Essential preparation products for optimal paint adhesion and application.',
      image: primerImg,
      upcoming: true,
    },
  ];

  return (
    <section id="products" className="py-20 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Our Products
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Explore our comprehensive range of high-quality paints and coatings
            designed for every application and surface.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
            >
              <div
                className="h-48 bg-cover bg-center relative"
                style={{ backgroundImage: `url(${product.image})` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent">
                  {product.upcoming && <img src={comingsoonImg} alt="Coming Soon" width={120} />}
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-center mb-4">{product.icon}</div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3 text-center">
                  {product.title}
                </h3>
                <p className="mb-6 text-center" style={{color:'rgb(88 113 254)', fontWeight:600, fontSize: 14}}>
                  {product.packageSize}
                </p>
                <p className="text-gray-600 mb-6 text-center">
                  {product.description}
                </p>
                
                <button className="w-full bg-red-600 text-white py-3 rounded-full hover:bg-red-700 transition-colors duration-300 font-semibold">
                  Learn More
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
