import { motion } from "motion/react";
import { Link } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "py-4 glass dark:glass-dark shadow-sm" : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl font-serif font-bold tracking-tighter text-brand-black dark:text-white">
            Fingers N Toes
          </span>
        </div>

        <div className="hidden md:flex items-center gap-10">
          {["Gallery", "Services", "About", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm font-medium text-brand-black/70 hover:text-brand-primary dark:text-white/70 dark:hover:text-brand-nude transition-colors"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <Button
            variant="default"
            className="rounded-full px-8 bg-brand-black text-white hover:bg-brand-primary transition-all duration-300 transform hover:scale-105"
          >
            Book Now
          </Button>
        </div>
      </div>
    </motion.nav>
  );
}
