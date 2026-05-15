import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';

const Hero = () => {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden bg-black">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 animate-subtle-zoom"
          style={{ backgroundImage: 'url("https://storage.googleapis.com/dala-prod-public-storage/generated-images/0d1dc191-c556-48c6-aa27-5548d313e939/hero-living-room-84cc4ceb-1778836770999.webp")' }}
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10 pt-20">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block text-[#D4AF37] font-medium tracking-[0.3em] mb-6 text-sm md:text-base">
              Build Better. Live Smarter.
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-white leading-tight mb-8">
              Transforming <br />
              <span className="italic text-white/90">Spaces Into</span> <br />
              Masterpieces
            </h1>
            <p className="text-lg md:text-xl text-white/70 max-w-2xl mb-12 font-light leading-relaxed">
              Premium Interior Design, Gypsum Ceilings, Tiles, Modern Plumbing & Smart Finishing Solutions by Rammarts Enterprise Limited.
            </p>

            <div className="flex flex-col sm:flex-row gap-6">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#D4AF37] text-black px-10 py-5 rounded-full font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-3 hover:bg-white transition-all shadow-xl shadow-[#D4AF37]/20"
              >
                Explore Our Work
                <ArrowRight size={20} />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border border-white/30 text-white backdrop-blur-sm px-10 py-5 rounded-full font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-3 hover:bg-white/10 transition-all"
              >
                Contact Us
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="absolute bottom-12 left-6 right-6 md:left-auto md:right-12 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-16 border-t border-white/10 pt-12"
        >
          <div className="text-center md:text-left">
            <div className="text-3xl md:text-4xl font-serif text-white flex items-center justify-center md:justify-start">
              <AnimatedCounter end={12} />
              <span className="text-[#D4AF37]">+</span>
            </div>
            <p className="text-xs uppercase tracking-widest text-white/50 mt-2">Years Experience</p>
          </div>
          <div className="text-center md:text-left">
            <div className="text-3xl md:text-4xl font-serif text-white flex items-center justify-center md:justify-start">
              <AnimatedCounter end={500} />
              <span className="text-[#D4AF37]">+</span>
            </div>
            <p className="text-xs uppercase tracking-widest text-white/50 mt-2">Projects Completed</p>
          </div>
          <div className="text-center md:text-left">
            <div className="text-3xl md:text-4xl font-serif text-white flex items-center justify-center md:justify-start">
              <AnimatedCounter end={45} />
              <span className="text-[#D4AF37]">+</span>
            </div>
            <p className="text-xs uppercase tracking-widest text-white/50 mt-2">Expert Team</p>
          </div>
          <div className="text-center md:text-left">
            <div className="text-3xl md:text-4xl font-serif text-white flex items-center justify-center md:justify-start">
              <AnimatedCounter end={100} />
              <span className="text-[#D4AF37]">%</span>
            </div>
            <p className="text-xs uppercase tracking-widest text-white/50 mt-2">Client Satisfaction</p>
          </div>
        </motion.div>
      </div>

      {/* Play Video Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-4">
        <div className="w-[1px] h-20 bg-gradient-to-b from-white/0 via-[#D4AF37] to-white/0" />
        <span className="text-[10px] uppercase tracking-[0.4em] text-white/40 vertical-text">Scroll</span>
      </div>
    </section>
  );
};

export default Hero;