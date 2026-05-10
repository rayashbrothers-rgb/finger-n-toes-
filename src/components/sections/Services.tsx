import { motion } from "motion/react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Scissors, Sparkles, Clock, Check, ShieldCheck, Heart } from "lucide-react";

const services = [
  {
    title: "Signature Manicure",
    price: "$45",
    duration: "45 mins",
    desc: "Restorative treatment with nail shaping, cuticle work, and perfect prep.",
    popular: true
  },
  {
    title: "Russian Hard Gel",
    price: "$85",
    duration: "90 mins",
    desc: "Expertly structured gel overlay for strength and 4+ week longevity.",
    popular: false
  },
  {
    title: "Luxury Pedicure",
    price: "$65",
    duration: "60 mins",
    desc: "Indulgent foot soak, exfoliation, massage and long-lasting polish.",
    popular: false
  }
];

const features = [
  { icon: ShieldCheck, title: "Hygienic Tools", desc: "Medical-grade sterilization for every client." },
  { icon: Sparkles, title: "Expert Artists", desc: "Certified Korean beauty and chrome specialists." },
  { icon: Heart, title: "Personalized", desc: "Designs tailored to your hand shape and lifestyle." }
];

export default function Services() {
  return (
    <>
      <section className="py-24 px-6 bg-white" id="services">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">The Menu</span>
            <h2 className="text-5xl font-serif text-brand-black mt-4">Luxury Services</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <motion.div
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 300 }}
                key={idx}
                className="relative"
              >
                {service.popular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-primary text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-full shadow-lg z-10">
                    Most Requested
                  </div>
                )}
                <Card className={`p-10 flex flex-col gap-6 rounded-[2.5rem] border border-brand-black/5 bg-brand-offwhite/50 h-full ${service.popular ? 'luxury-shadow border-brand-primary/20' : ''}`}>
                  <div className="flex justify-between items-start">
                    <h3 className="text-2xl font-serif text-brand-black">{service.title}</h3>
                    <div className="text-2xl font-light text-brand-primary font-serif">{service.price}</div>
                  </div>
                  
                  <div className="flex items-center gap-2 text-xs font-bold text-brand-black/30 uppercase tracking-widest">
                    <Clock size={14} />
                    {service.duration}
                  </div>

                  <p className="text-brand-black/60 text-sm leading-relaxed">
                    {service.desc}
                  </p>

                  <div className="mt-auto space-y-4 pt-6">
                    <Button variant={service.popular ? "default" : "outline"} className={`w-full rounded-full h-12 ${service.popular ? 'bg-brand-black hover:bg-brand-primary' : 'border-brand-black/10 hover:bg-white'}`}>
                      Book This Service
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 px-6 bg-brand-black text-white relative overflow-hidden" id="why-us">
        {/* Decorative Background Elements */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[300px] h-[300px] bg-brand-primary/20 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-3 gap-12">
            {features.map((f, idx) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                key={idx}
                className="flex flex-col gap-6"
              >
                <div className="w-16 h-16 rounded-3xl bg-white/10 flex items-center justify-center border border-white/10">
                  <f.icon className="text-brand-nude" size={28} />
                </div>
                <h3 className="text-2xl font-serif">{f.title}</h3>
                <p className="text-white/40 text-sm leading-relaxed max-w-xs">
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
