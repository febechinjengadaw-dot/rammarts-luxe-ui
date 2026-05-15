import { motion } from 'framer-motion';
import { 
  Box, 
  Layers, 
  Layout, 
  Grid, 
  Droplets, 
  Lightbulb, 
  Paintbrush, 
  Maximize2,
  Wrench,
  Bath,
  Pipette
} from 'lucide-react';

const services = [
  {
    title: 'Gypsum Ceilings',
    desc: 'Intricate and modern gypsum ceiling designs with integrated lighting solutions.',
    icon: Layers,
  },
  {
    title: 'Professional Plumbing',
    desc: 'Expert plumbing installation, leak detection, and full water system maintenance.',
    icon: Wrench,
  },
  {
    title: 'Bathroom Fixtures',
    desc: 'Installation of luxury showers, basins, and smart toilets with precision.',
    icon: Bath,
  },
  {
    title: 'Marble & Tile Finishes',
    desc: 'Premium tile installation and luxury marble finishes for floors and walls.',
    icon: Grid,
  },
  {
    title: 'Kitchen & Taps',
    desc: 'Modern kitchen sinks, designer taps, and mixers for high-end functionality.',
    icon: Pipette,
  },
  {
    title: 'TV Wall Designs',
    desc: 'Bespoke entertainment units and decorative wall panels for modern living rooms.',
    icon: Layout,
  },
  {
    title: 'Interior Painting',
    desc: 'Expert wall moulding and premium painting for a flawless, luxurious finish.',
    icon: Paintbrush,
  },
  {
    title: 'Decorative Lighting',
    desc: 'Strategic lighting design that enhances the mood and architectural features.',
    icon: Lightbulb,
  }
];

const Services = () => {
  return (
    <section id="services" className="py-24 bg-[#F5F5F0]">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-[#D4AF37] font-medium tracking-[0.3em] uppercase mb-4 block text-sm"
          >
            What We Do
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-serif text-black mb-6"
          >
            Crafting Elegance Through <br /> Our Specialist Services
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-gray-600"
          >
            From luxury interior finishing to professional plumbing solutions, we provide a comprehensive range of premium services.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className={`p-10 rounded-2xl transition-all duration-300 group shadow-sm hover:shadow-2xl hover:bg-white bg-white`}
            >
              <div className="w-16 h-16 rounded-xl bg-[#F5F5F0] flex items-center justify-center mb-8 group-hover:bg-[#D4AF37] transition-colors duration-500">
                <service.icon size={32} className="text-[#D4AF37] group-hover:text-black transition-colors" />
              </div>
              <h3 className="text-xl font-serif text-black mb-4 group-hover:text-[#D4AF37] transition-colors">{service.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                {service.desc}
              </p>
              <button className="text-[10px] uppercase tracking-widest font-bold flex items-center gap-2 text-black/40 group-hover:text-black transition-colors">
                View Details
                <Box size={14} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;