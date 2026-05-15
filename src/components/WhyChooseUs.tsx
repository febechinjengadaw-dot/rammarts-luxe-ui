import { motion } from 'framer-motion';
import { 
  Award, 
  Clock, 
  Gem, 
  Users, 
  CheckCircle2, 
  Zap, 
  Smile 
} from 'lucide-react';

const reasons = [
  {
    title: 'Professional Workmanship',
    desc: 'Our artisans are masters of their craft, delivering precision in every detail.',
    icon: Award
  },
  {
    title: 'Modern Designs',
    desc: 'We stay ahead of global trends to provide world-class aesthetic solutions.',
    icon: Gem
  },
  {
    title: 'Trusted Quality',
    desc: 'We use only premium materials that stand the test of time and usage.',
    icon: CheckCircle2
  },
  {
    title: 'Fast Project Completion',
    desc: 'Efficiency is at our core. We deliver luxury on schedule without compromise.',
    icon: Zap
  },
  {
    title: 'Affordable Pricing',
    desc: 'Luxury finishing made accessible through transparent and competitive pricing.',
    icon: Clock
  },
  {
    title: 'Experienced Team',
    desc: 'Over a decade of industry expertise in large scale luxury projects.',
    icon: Users
  }
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative BG element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#F5F5F0]/30 -z-10" />

      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-[#D4AF37] font-medium tracking-[0.3em] uppercase mb-4 block text-sm">
              The Rammarts Edge
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-black mb-8 leading-tight">
              Why Discerning Clients <br />
              <span className="italic text-black/60 font-light">Choose Us</span>
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-12">
              We don't just finish spaces; we create environments that inspire. Our commitment to excellence has made us a leader in Kenya's luxury finishing industry.
            </p>
            
            <div className="bg-black p-10 rounded-2xl text-white relative overflow-hidden group">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#D4AF37]/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000" />
              <Smile className="text-[#D4AF37] mb-6" size={48} />
              <h3 className="text-2xl font-serif mb-4">100% Client Satisfaction</h3>
              <p className="text-white/70 leading-relaxed">
                "Our vision was to create a sanctuary, and Rammarts delivered exactly that. Their attention to detail in the gypsum work is unparalleled."
              </p>
              <div className="mt-8 pt-8 border-t border-white/10 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gray-800" />
                <div>
                  <p className="font-bold text-sm">John Doe</p>
                  <p className="text-white/40 text-[10px] uppercase tracking-widest">CEO, Luxury Villas Ltd</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="p-8 border border-gray-100 rounded-2xl hover:border-[#D4AF37] hover:shadow-xl transition-all duration-500"
              >
                <div className="w-12 h-12 rounded-lg bg-[#F5F5F0] flex items-center justify-center mb-6 text-[#D4AF37]">
                  <reason.icon size={24} />
                </div>
                <h4 className="text-xl font-serif text-black mb-3">{reason.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{reason.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;