import { motion } from 'framer-motion';
import { Facebook, Instagram, Twitter, Linkedin, ChevronUp, Phone, User } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socials = [
    { icon: Facebook, href: "https://facebook.com/rammartsenterpriseltd", name: "Facebook" },
    { icon: Instagram, href: "https://instagram.com/rammartsenterpriseltd", name: "Instagram" },
    { icon: Twitter, href: "https://twitter.com/rammartsenterpriseltd", name: "Twitter" },
    { icon: Linkedin, href: "https://linkedin.com/company/rammartsenterpriseltd", name: "LinkedIn" }
  ];

  return (
    <footer className="bg-black text-white py-20 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          <div className="col-span-1 lg:col-span-1">
            <span className="text-2xl font-serif font-bold tracking-tighter mb-2 block">
              Rammarts Enterprise <span className="text-[#D4AF37]">Limited</span>
            </span>
            <span className="text-[10px] tracking-[0.2em] text-[#D4AF37] block mb-4 font-medium">
              Build Better. Live Smarter.
            </span>
            <div className="flex items-center gap-2 text-white/60 mb-8 group transition-colors hover:text-[#D4AF37]">
              <User size={14} className="text-[#D4AF37]" />
              <span className="text-xs font-medium uppercase tracking-widest">CEO: Rahab Murimi</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-8">
              Premium interior design, professional plumbing, and finishing solutions based in Kenya. We transform ordinary spaces into extraordinary masterpieces.
            </p>
            <div className="flex gap-4">
              {socials.map((social, i) => (
                <a 
                  key={i} 
                  href={social.href} 
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#D4AF37] hover:text-black transition-all"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[#D4AF37] font-bold uppercase tracking-widest text-xs mb-8">Quick Links</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><a href="#" className="hover:text-[#D4AF37] transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-[#D4AF37] transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-[#D4AF37] transition-colors">Our Services</a></li>
              <li><a href="#portfolio" className="hover:text-[#D4AF37] transition-colors">Portfolio</a></li>
              <li><a href="#products" className="hover:text-[#D4AF37] transition-colors">Products</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#D4AF37] font-bold uppercase tracking-widest text-xs mb-8">Contact Info</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li className="flex items-center gap-3">
                <Phone size={14} className="text-[#D4AF37]" />
                <span>0720569130</span>
              </li>
              <li className="flex justify-between mt-4">
                <span>Mon \u2014 Sat</span>
                <span>8:00 AM \u2014 6:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday</span>
                <span className="text-[#D4AF37]">Closed</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-[#D4AF37] font-bold uppercase tracking-widest text-xs mb-8">Newsletter</h4>
            <p className="text-sm text-white/40 mb-6">Subscribe to get luxury design inspiration.</p>
            <div className="flex bg-white/5 rounded-full p-1 border border-white/10">
              <input 
                type="email" 
                placeholder="Your email"
                className="bg-transparent px-4 py-2 text-xs flex-1 focus:outline-none"
              />
              <button className="bg-white text-black px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-white/30 text-[10px] uppercase tracking-widest">
            \u00a9 {new Date().getFullYear()} Rammarts Enterprise Limited. All rights reserved.
          </p>
          
          <button 
            onClick={scrollToTop}
            className="group flex items-center gap-3 text-white/40 hover:text-white transition-colors uppercase tracking-[0.3em] text-[10px]"
          >
            Back to top
            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-[#D4AF37] transition-all">
              <ChevronUp size={16} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;