import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Star, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden bg-brand-offwhite">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full z-0 overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-brand-nude/30 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-primary/10 blur-[100px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.2
              }
            }
          }}
          className="flex flex-col gap-8"
        >
          <motion.div 
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 }
            }}
            className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full w-fit"
          >
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-brand-nude" />
              ))}
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-black/60">
              4.8★ rating • 369+ Happy Clients
            </span>
          </motion.div>

          <motion.h1 
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 }
            }}
            transition={{ duration: 0.8 }}
            className="text-6xl md:text-8xl font-serif text-brand-black leading-[1.1]"
          >
            Elevated <br />
            <span className="italic text-brand-primary">Artistry</span> <br />
            at Your Fingertips
          </motion.h1>

          <motion.p 
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 }
            }}
            className="text-lg text-brand-black/60 max-w-md leading-relaxed ml-1"
          >
            Experience luxury nail care in a serene, modern space. Effortless beauty, 
            tailored perfectly to your unique style.
          </motion.p>

          <motion.div 
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 }
            }}
            className="flex flex-col sm:flex-row gap-4 mt-4"
          >
            <Button className="rounded-full h-16 px-10 text-lg bg-brand-black text-white hover:bg-brand-primary transition-all group">
              Book Appointment
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="outline" className="rounded-full h-16 px-10 text-lg border-brand-black/10 hover:bg-white transition-all">
              Explore Designs
            </Button>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative hidden lg:block"
        >
          {/* Main Hero Image Placeholder */}
          <div className="relative z-10 rounded-[3rem] overflow-hidden luxury-shadow border-[12px] border-white/40 aspect-[4/5] w-full max-w-[500px] mx-auto">
            <img 
              src="https://images.unsplash.com/photo-1632345031435-0819199f896b?q=80&w=1200&auto=format&fit=crop" 
              alt="Luxury Nail Art"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Floating Glass Cards */}
          <motion.div
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 z-20 glass p-6 rounded-3xl shadow-xl w-48"
          >
            <div className="flex gap-1 mb-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={14} className="fill-brand-primary text-brand-primary" />
              ))}
            </div>
            <p className="text-xs font-semibold text-brand-black">"The best chrome finish I've ever had!"</p>
            <p className="text-[10px] text-brand-black/40 mt-1">— Sarah M.</p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-10 -left-10 z-20 bg-white/90 backdrop-blur-md p-5 rounded-3xl shadow-xl border border-white/50"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-brand-nude flex items-center justify-center">
                <Star size={20} className="text-brand-primary fill-brand-primary" />
              </div>
              <div>
                <p className="text-sm font-bold text-brand-black">Premium Artisans</p>
                <p className="text-[10px] text-brand-black/40 uppercase">Certified Experts</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
