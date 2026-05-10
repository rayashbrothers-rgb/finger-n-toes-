import { motion } from "motion/react";
import { Quote, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const reviews = [
  {
    name: "Elena G.",
    text: "Absolutely the best nail salon experience I've ever had. The attention to detail is unmatched, and the space is so serene.",
    rating: 5,
    img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop"
  },
  {
    name: "Jessica T.",
    text: "The AI preview helped me choose a chrome finish I didn't think would suit my skin tone. It was perfect!",
    rating: 5,
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=150&auto=format&fit=crop"
  },
  {
    name: "Sofia R.",
    text: "Expert nail artists who actually care about nail health. My natural nails have never been stronger.",
    rating: 5,
    img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop"
  }
];

export default function Testimonials() {
  return (
    <section className="py-32 px-6 bg-brand-offwhite overflow-hidden" id="reviews">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">Patron Experiences</span>
          <h2 className="text-5xl font-serif text-brand-black mt-4 italic">Kind Words</h2>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {reviews.map((rev, idx) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              key={idx}
              className="flex-1 glass p-10 rounded-[3rem] relative luxury-shadow group hover:bg-white transition-all duration-500"
            >
              <Quote size={48} className="text-brand-primary/10 absolute top-8 right-10 group-hover:text-brand-primary/20 transition-colors" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(rev.rating)].map((_, i) => (
                  <Star key={i} size={14} className="fill-brand-primary text-brand-primary" />
                ))}
              </div>

              <p className="text-lg text-brand-black/70 italic leading-relaxed mb-8 font-serif">
                "{rev.text}"
              </p>

              <div className="flex items-center gap-4">
                <img src={rev.img} alt={rev.name} className="w-12 h-12 rounded-full border-2 border-white grayscale hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
                <div>
                  <h4 className="font-bold text-brand-black text-sm">{rev.name}</h4>
                  <p className="text-[10px] uppercase tracking-widest text-brand-black/30">Verified Client</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Social Feed Mockup */}
        <div className="mt-32 pt-20 border-t border-brand-black/5">
           <div className="flex flex-col gap-12 items-center">
              <h3 className="text-3xl font-serif text-brand-black">As seen on Instagram</h3>
              <div className="flex flex-wrap justify-center gap-6">
                 {[
                   "https://images.unsplash.com/photo-1604654894610-df490c96827c?q=80&w=300&auto=format&fit=crop",
                   "https://images.unsplash.com/photo-1632345031435-0819199f896b?q=80&w=300&auto=format&fit=crop",
                   "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?q=80&w=300&auto=format&fit=crop",
                   "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?q=80&w=300&auto=format&fit=crop"
                 ].map((img, i) => (
                    <motion.div 
                      whileHover={{ scale: 1.05 }}
                      key={i} 
                      className="w-48 h-64 rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all cursor-pointer relative"
                    >
                       <img src={img} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                       <div className="absolute inset-0 bg-brand-black/20" />
                    </motion.div>
                 ))}
              </div>
              <Button variant="link" className="text-brand-primary font-bold uppercase tracking-widest text-xs">
                 Follow @fingersntoesartistry
              </Button>
           </div>
        </div>
      </div>
    </section>
  );
}
