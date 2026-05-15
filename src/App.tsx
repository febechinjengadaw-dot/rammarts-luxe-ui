import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Products from './components/Products';
import Portfolio from './components/Portfolio';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import { Toaster } from 'sonner';

function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-[#D4AF37] selection:text-black">
      <Toaster position="top-right" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Products />
        <Portfolio />
        <WhyChooseUs />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;