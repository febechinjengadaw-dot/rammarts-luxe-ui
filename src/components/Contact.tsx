import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageSquare, Send } from 'lucide-react';
import { toast } from 'sonner';

const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent successfully! We'll contact you shortly.");
  };

  return (
    <section id="contact" className="py-24 bg-[#0A0A0A] text-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <span className="text-[#D4AF37] font-medium tracking-[0.3em] uppercase mb-4 block text-sm">
              Get In Touch
            </span>
            <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">
              Let's Start Your <br />
              <span className="italic text-white/60 font-light">Transformation</span>
            </h2>
            <p className="text-white/50 text-lg mb-12">
              Ready to elevate your space with luxury finishing and professional plumbing? Contact Rammarts Enterprise Limited today.
            </p>

            <div className="space-y-10">
              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-[#D4AF37] group-hover:text-black transition-all duration-500 shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-white/40 text-[10px] uppercase tracking-widest mb-1">Call Us Directly</p>
                  <p className="text-xl font-serif">0720569130</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-[#D4AF37] group-hover:text-black transition-all duration-500 shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-white/40 text-[10px] uppercase tracking-widest mb-1">Email Address</p>
                  <p className="text-xl font-serif">info@rammarts.co.ke</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-[#D4AF37] group-hover:text-black transition-all duration-500 shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-white/40 text-[10px] uppercase tracking-widest mb-1">Our Branches</p>
                  <div className="space-y-6">
                    <div>
                      <p className="text-lg font-serif text-[#D4AF37]">Kalundu Branch (Head Office)</p>
                      <p className="text-sm text-white/50 leading-relaxed">Kitui Town, opposite Isuzi TMD</p>
                    </div>
                    <div>
                      <p className="text-lg font-serif text-white/90">Kitui Town Branch</p>
                      <p className="text-sm text-white/50 leading-relaxed">Near the National Cereal Board</p>
                    </div>
                    <div>
                      <p className="text-lg font-serif text-white/90">Kabati Branch</p>
                      <p className="text-sm text-white/50 leading-relaxed">Kitui, opposite Rubis Petrol Station</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-16 flex gap-6">
               <motion.a
                 href="tel:0720569130"
                 whileHover={{ scale: 1.05 }}
                 className="flex-1 bg-white text-black py-4 rounded-xl font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-3"
               >
                 <Phone size={16} />
                 Call Now
               </motion.a>
               <motion.a
                 href="https://wa.me/254720569130"
                 target="_blank"
                 rel="noopener noreferrer"
                 whileHover={{ scale: 1.05 }}
                 className="flex-1 bg-[#25D366] text-white py-4 rounded-xl font-bold uppercase tracking-widest text-xs flex items-center justify-center gap-3"
               >
                 <MessageSquare size={16} />
                 WhatsApp
               </motion.a>
            </div>
          </div>

          <div className="bg-white/5 p-10 md:p-12 rounded-3xl border border-white/10 backdrop-blur-md h-fit">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/50">Full Name</label>
                  <input 
                    type="text" 
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                    placeholder="Enter your name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/50">Phone Number</label>
                  <input 
                    type="tel" 
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
                    placeholder="07..."
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/50">Service Needed</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-colors appearance-none">
                  <option className="bg-black">Gypsum Ceiling</option>
                  <option className="bg-black">Tiles & Marble</option>
                  <option className="bg-black">Plumbing Installation</option>
                  <option className="bg-black">Bathroom Fittings</option>
                  <option className="bg-black">Kitchen Fittings</option>
                  <option className="bg-black">General Renovation</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/50">Your Message</label>
                <textarea 
                  rows={4}
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-colors resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full bg-[#D4AF37] text-black py-4 rounded-xl font-bold uppercase tracking-widest text-sm flex items-center justify-center gap-3 hover:bg-white transition-all"
              >
                Send Inquiry
                <Send size={18} />
              </motion.button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;