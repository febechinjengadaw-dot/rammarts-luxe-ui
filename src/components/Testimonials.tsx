import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Sarah Wanjiku",
    role: "Homeowner, Runda",
    content: "The gypsum ceiling work performed by Rammarts is simply stunning. It completely changed the ambiance of my living room. Truly professional team.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    rating: 5
  },
  {
    name: "David Maina",
    role: "Office Manager, Delta Towers",
    content: "We hired Rammarts for our office renovation. Their partitions and lighting solutions are modern and high-quality. Delivered on time and within budget.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
    rating: 5
  },
  {
    name: "Grace Mutua",
    role: "Interior Designer",
    content: "As a professional designer, I am very picky about finishers. Rammarts is my go-to partner for all marble and tile work. Their precision is unmatched.",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=Grace",
    rating: 5
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-[#F5F5F0] relative overflow-hidden">
      {/* Abstract Shapes */}
      <div className="absolute top-1/4 -left-20 w-64 h-64 bg-[#D4AF37]/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 -right-20 w-64 h-64 bg-black/5 rounded-full blur-[100px]" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-[#D4AF37] font-medium tracking-[0.3em] uppercase mb-4 block text-sm">
            Kind Words
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-black mb-6">
            What Our <span className="italic text-black/60">Clients Say</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white/40 backdrop-blur-xl border border-white/60 p-10 rounded-3xl shadow-sm relative group hover:bg-white transition-all duration-500"
            >
              <Quote className="absolute top-8 right-8 text-[#D4AF37]/20" size={48} />
              
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>

              <p className="text-gray-700 italic leading-relaxed mb-8">
                "{t.content}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full overflow-hidden bg-[#F5F5F0] border-2 border-white shadow-sm">
                  <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h4 className="text-black font-serif font-bold">{t.name}</h4>
                  <p className="text-gray-500 text-[10px] uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;