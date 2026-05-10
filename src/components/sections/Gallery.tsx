import { motion } from "motion/react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const categories = ["All", "Bridal", "Chrome", "Minimalist", "Cat-Eye"];
const items = [
  { id: 1, category: "Chrome", img: "https://images.unsplash.com/photo-1604654894610-df490c96827c?q=80&w=800&auto=format&fit=crop", title: "Silver Mirror Chrome" },
  { id: 2, category: "Minimalist", img: "https://images.unsplash.com/photo-1632345031435-0819199f896b?q=80&w=800&auto=format&fit=crop", title: "Korean Nude Minimal" },
  { id: 3, category: "Bridal", img: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?q=80&w=800&auto=format&fit=crop", title: "Bridal Pearl White" },
  { id: 4, category: "Cat-Eye", img: "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?q=80&w=800&auto=format&fit=crop", title: "Starry Night Cat-Eye" },
  { id: 5, category: "Minimalist", img: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=800&auto=format&fit=crop", title: "Matte Pastel Pink" },
  { id: 6, category: "Chrome", img: "https://images.unsplash.com/photo-1601569429447-fd9e365691ef?q=80&w=800&auto=format&fit=crop", title: "Rose Gold Chrome" },
];

export default function Gallery() {
  const [activeTab, setActiveTab] = useState("All");

  const filteredItems = activeTab === "All" 
    ? items 
    : items.filter(item => item.category === activeTab);

  return (
    <section className="py-24 px-6 bg-brand-offwhite" id="gallery">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div className="flex flex-col gap-4">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">The Edit</span>
            <h2 className="text-5xl font-serif text-brand-black">Curated Inspiration</h2>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${
                  activeTab === cat 
                    ? "bg-brand-black text-white shadow-lg" 
                    : "bg-white text-brand-black/40 hover:bg-white/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1
              }
            }
          }}
          className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8"
        >
          {filteredItems.map((item) => (
            <motion.div
              layout
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
              key={item.id}
              className="break-inside-avoid relative overflow-hidden rounded-[2rem] group cursor-pointer aspect-[3/4] bg-white border border-white"
            >
              <img 
                src={item.img} 
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-nude mb-1">{item.category}</span>
                <h4 className="text-xl font-serif text-white">{item.title}</h4>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-16 flex justify-center">
          <Button variant="outline" className="rounded-full h-14 px-12 border-brand-black/10 hover:bg-white text-brand-black font-medium transition-all hover:scale-105">
            Follow our Instagram @fingersntoes
          </Button>
        </div>
      </div>
    </section>
  );
}
