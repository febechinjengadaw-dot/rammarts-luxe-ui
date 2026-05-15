import { motion } from 'framer-motion';

const Portfolio = () => {
  const projects = [
    {
      title: 'Penthouse Living',
      location: 'Kilimani, Nairobi',
      image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/0d1dc191-c556-48c6-aa27-5548d313e939/hero-living-room-84cc4ceb-1778836770999.webp',
      span: 'col-span-1 md:col-span-2'
    },
    {
      title: 'Modern Corporate Office',
      location: 'Westlands, Nairobi',
      image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/0d1dc191-c556-48c6-aa27-5548d313e939/office-interior-1-acc697f0-1778836770494.webp',
      span: 'col-span-1'
    },
    {
      title: 'Luxury Master Bath',
      location: 'Muthaiga, Nairobi',
      image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/0d1dc191-c556-48c6-aa27-5548d313e939/luxury-bathroom-f1cbbb24-1778836771668.webp',
      span: 'col-span-1'
    },
    {
      title: 'Gourmet Kitchen',
      location: 'Karen, Nairobi',
      image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/0d1dc191-c556-48c6-aa27-5548d313e939/modern-kitchen-b692a5d7-1778836771383.webp',
      span: 'col-span-1 md:col-span-2'
    }
  ];

  return (
    <section id="portfolio" className="py-24 bg-black text-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-[#D4AF37] font-medium tracking-[0.3em] uppercase mb-4 block text-sm">
            Featured Projects
          </span>
          <h2 className="text-4xl md:text-5xl font-serif mb-6">
            Showcasing Our <span className="italic text-white/60">Portfolio</span>
          </h2>
          <p className="text-white/50">
            A curation of high-end interior spaces we have transformed across Kenya.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`group relative overflow-hidden rounded-3xl ${project.span}`}
            >
              <div className="aspect-[16/9] md:aspect-auto md:h-[450px]">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                
                <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-[#D4AF37] text-xs uppercase tracking-[0.3em] mb-2">{project.location}</p>
                  <h3 className="text-2xl md:text-3xl font-serif mb-4">{project.title}</h3>
                  <button className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-white text-black px-6 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest">
                    View Project
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;