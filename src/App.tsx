import { motion, AnimatePresence } from "motion/react";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import AINailPreview from "./components/sections/AINailPreview";
import Gallery from "./components/sections/Gallery";
import Services from "./components/sections/Services";
import Testimonials from "./components/sections/Testimonials";
import Booking from "./components/sections/Booking";
import Footer from "./components/layout/Footer";
import { useEffect } from "react";

export default function App() {
  useEffect(() => {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        if (href) {
          const target = document.querySelector(href);
          if (target) {
            target.scrollIntoView({
              behavior: 'smooth'
            });
          }
        }
      });
    });
  }, []);

  return (
    <div className="min-h-screen bg-brand-offwhite selection:bg-brand-nude selection:text-brand-black">
      <Navbar />
      
      <main>
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <Hero />
            <Services />
            <AINailPreview />
            <Gallery />
            <Testimonials />
            <Booking />
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
      
      {/* Global Aesthetics */}
      <div className="fixed inset-0 pointer-events-none z-[9999]">
         <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/p6.png')] opacity-[0.03]" />
      </div>
    </div>
  );
}
