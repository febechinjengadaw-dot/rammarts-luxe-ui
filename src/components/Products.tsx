import { motion } from 'framer-motion';
import { useState } from 'react';
import { Eye, ShoppingCart } from 'lucide-react';

const categories = ['All', 'Plumbing', 'Bathroom', 'Gypsum', 'Tiles', 'Kitchen'];

const products = [
  {
    id: 1,
    title: 'Gold Finish Mixer',
    category: 'Plumbing',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/0d1dc191-c556-48c6-aa27-5548d313e939/luxury-gold-tap-webp-34e8ca7d-1778838236905.webp',
    price: 'Luxe'
  },
  {
    id: 2,
    title: 'Rainfall Shower System',
    category: 'Plumbing',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/0d1dc191-c556-48c6-aa27-5548d313e939/modern-shower-system-webp-5440fd5f-1778838236952.webp',
    price: 'Elite'
  },
  {
    id: 3,
    title: 'Multi-functional Sink',
    category: 'Kitchen',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/0d1dc191-c556-48c6-aa27-5548d313e939/designer-kitchen-sink-webp-a284d3db-1778838236464.webp',
    price: 'Premium'
  },
  {
    id: 4,
    title: 'Luxe Marble Tile',
    category: 'Tiles',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/0d1dc191-c556-48c6-aa27-5548d313e939/marble-tiles-detail-744d188e-1778836771385.webp',
    price: 'Premium'
  },
  {
    id: 5,
    title: 'Modern Gypsum Panel',
    category: 'Gypsum',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/0d1dc191-c556-48c6-aa27-5548d313e939/gypsum-ceiling-detail-819fa263-1778836771624.webp',
    price: 'Custom'
  },
  {
    id: 6,
    title: 'Luxury Vanity Mirror',
    category: 'Bathroom',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/0d1dc191-c556-48c6-aa27-5548d313e939/luxury-bathroom-f1cbbb24-1778836771668.webp',
    price: 'Elite'
  }
];

const Products = () => {
  const [activeTab, setActiveTab] = useState('All');

  const filteredProducts = activeTab === 'All' 
    ? products 
    : products.filter(p => p.category === activeTab);

  return (
    <section id="products" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-xl">
            <span className="text-[#D4AF37] font-medium tracking-[0.3em] uppercase mb-4 block text-sm">
              Our Catalog
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-black mb-0">
              Premium Materials & Fixtures
            </h2>
          </div>
          
          <div className="flex flex-wrap gap-4">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                  activeTab === cat 
                  ? 'bg-black text-white' 
                  : 'bg-[#F5F5F0] text-black hover:bg-[#D4AF37] hover:text-black'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredProducts.map((product, index) => (
            <motion.div
              layout
              key={product.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-[#F5F5F0] relative">
                <img 
                  src={product.image} 
                  alt={product.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-4">
                  <button className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center hover:bg-[#D4AF37] transition-colors">
                    <Eye size={20} />
                  </button>
                  <button className="w-14 h-14 rounded-full bg-[#D4AF37] text-black flex items-center justify-center hover:bg-white transition-colors">
                    <ShoppingCart size={20} />
                  </button>
                </div>
                <div className="absolute top-6 right-6">
                  <span className="bg-white/90 backdrop-blur-md text-black px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                    {product.category}
                  </span>
                </div>
              </div>
              <div className="mt-6 flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-serif text-black group-hover:text-[#D4AF37] transition-colors">{product.title}</h3>
                  <p className="text-gray-400 text-sm mt-1">Exquisite craftsmanship</p>
                </div>
                <span className="text-[#D4AF37] font-serif italic text-lg">{product.price}</span>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <button className="bg-black text-white px-10 py-5 rounded-full font-bold uppercase tracking-widest text-xs hover:bg-[#D4AF37] transition-all">
            View Full Catalog
          </button>
        </div>
      </div>
    </section>
  );
};

export default Products;