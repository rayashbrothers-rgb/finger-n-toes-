import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Upload, Sparkles, Wand2, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function AINailPreview() {
  return (
    <section className="py-24 px-6 bg-white overflow-hidden" id="ai-preview">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-6"
        >
          <div className="flex items-center gap-2 text-brand-primary font-semibold tracking-wider uppercase text-xs">
            <Sparkles size={16} />
            AI Design Labs
          </div>
          <h2 className="text-5xl font-serif text-brand-black leading-tight">
            Visualize Your <br />
            <span className="italic">Perfect Set</span> Before <br />
            You Even Visit
          </h2>
          <p className="text-brand-black/60 max-w-md leading-relaxed">
            Our exclusive AI-powered try-on feature allows you to upload a photo of your hand 
            and see how different nail styles and colors look on you instantly.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            {[
              { icon: Wand2, title: "Virtual Try-On", desc: "See it on your hands" },
              { icon: Sparkles, title: "Smart Suggestions", desc: "Based on skin tone" }
            ].map((item, idx) => (
              <Card key={idx} className="p-6 border-none bg-brand-offwhite rounded-3xl hover:bg-brand-nude/40 transition-colors cursor-default group">
                <item.icon className="text-brand-primary mb-4 group-hover:scale-110 transition-transform" size={24} />
                <h4 className="font-bold text-brand-black">{item.title}</h4>
                <p className="text-sm text-brand-black/40">{item.desc}</p>
              </Card>
            ))}
          </div>

          <Button className="w-fit rounded-full h-14 px-8 mt-4 bg-brand-black text-white hover:bg-brand-primary transition-all">
            Find My Nail Style
            <ArrowRight className="ml-2" size={18} />
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="glass rounded-[3rem] p-8 aspect-square flex flex-col items-center justify-center border-2 border-dashed border-brand-primary/20 relative group overflow-hidden">
            <div className="z-10 flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-brand-nude flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <Upload size={32} className="text-brand-primary" />
              </div>
              <h3 className="text-xl font-bold text-brand-black mb-2">Upload Hand Photo</h3>
              <p className="text-sm text-brand-black/40 text-center max-w-[200px]">
                Drop your photo here or click to browse files
              </p>
            </div>
            
            {/* Animated Gradient Behind */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-tr from-brand-nude/20 via-brand-primary/10 to-transparent opacity-50 blur-3xl z-0" />
          </div>

          {/* Floating UI Elements */}
          <motion.div
            animate={{ x: [0, 10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -top-6 -right-6 glass p-4 rounded-2xl shadow-lg border border-white/60 z-20 flex flex-col gap-3 w-40"
          >
            <p className="text-[10px] font-bold uppercase tracking-wider text-brand-black/40">Style Matches</p>
            <div className="space-y-2">
              {[
                { label: "Chrome Minimalist", percent: 98 },
                { label: "Ombre Pearl", percent: 85 }
              ].map((style, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between text-[10px] font-bold text-brand-black">
                    <span>{style.label}</span>
                    <span>{style.percent}%</span>
                  </div>
                  <div className="w-full h-1 bg-brand-black/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: `${style.percent}%` }}
                      className="h-full bg-brand-primary" 
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
