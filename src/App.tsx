import { motion, AnimatePresence } from "motion/react";
import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import AINailPreview from "./components/sections/AINailPreview";
import Gallery from "./components/sections/Gallery";
import Services from "./components/sections/Services";
import Testimonials from "./components/sections/Testimonials";
import Booking from "./components/sections/Booking";
import Footer from "./components/layout/Footer";
import { useEffect, useState } from "react";
import AdminDashboard from "./components/admin/AdminDashboard";

export default function App() {
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  useEffect(() => {
    // Check if the URL has ?admin=true to automatically open (convenient for setup)
    if (window.location.search.includes('admin=true')) {
      setIsAdminOpen(true);
    }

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

      {/* Admin Toggle (Semi-Hidden) */}
      <div className="py-8 bg-brand-offwhite flex justify-center border-t border-brand-black/5">
         <button 
           onClick={() => setIsAdminOpen(true)}
           className="text-[10px] font-bold uppercase tracking-widest text-brand-black/20 hover:text-brand-primary transition-colors"
         >
           Administrative Access
         </button>
      </div>

      <AnimatePresence>
        {isAdminOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100]"
          >
            <AdminDashboard onClose={() => setIsAdminOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Aesthetics */}
      <div className="fixed inset-0 pointer-events-none z-[9999]">
         <div 
           className="absolute top-0 left-0 w-full h-full opacity-[0.03]" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2v-4h4v-2h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2v-4h4v-2H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }}
         />
      </div>
    </div>
  );
}
