import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/0d1dc191-c556-48c6-aa27-5548d313e939/office-interior-1-acc697f0-1778836770494.webp" 
                alt="Rammarts Office Interior" 
                className="w-full h-auto object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-[#F5F5F0] -z-0 rounded-2xl" />
            <div className="absolute -top-10 -left-10 w-32 h-32 border-2 border-[#D4AF37] -z-0 rounded-2xl" />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="absolute bottom-10 -left-6 bg-black p-8 rounded-xl shadow-xl z-20 max-w-[200px]"
            >
              <p className="text-[#D4AF37] text-4xl font-serif mb-2">12+</p>
              <p className="text-white text-xs uppercase tracking-widest leading-relaxed">Years of Architectural Excellence</p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:pl-12"
          >
            <span className="text-[#D4AF37] font-medium tracking-[0.3em] uppercase mb-4 block text-sm">
              Our Legacy
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-black mb-8 leading-tight">
              A Trusted Partner in <br />
              <span className="italic text-black/60 font-light">Luxury Finishing</span>
            </h2>
            <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
              <p>
                Rammarts Enterprise Limited is a premier interior finishing and design company based in Kenya. We specialize in delivering modern, elegant, and high-quality spaces tailored for luxury homes, high-end apartments, corporate offices, hotels, and commercial buildings.
              </p>
              <p>
                Our philosophy centers on the marriage of functionality and aesthetic grandeur. From the initial conceptual design to the final finishing touch, we ensure every square inch of your space reflects sophistication and master craftsmanship.
              </p>
              <p>
                Whether it's an intricate gypsum ceiling, premium marble flooring, or bespoke kitchen fittings, our team of experts is dedicated to exceeding expectations and bringing your vision to life.
              </p>
            </div>
            <div className="mt-12">
              <button className="group flex items-center gap-4 text-black font-bold uppercase tracking-widest text-sm">
                Learn More About Us
                <span className="w-12 h-[1px] bg-black group-hover:w-20 transition-all duration-300" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;