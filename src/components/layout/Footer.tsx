import { Instagram, Facebook, Twitter, Mail } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="bg-brand-black text-white pt-24 pb-12 px-6 overflow-hidden relative">
      {/* Decorative gradient */}
      <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-brand-primary/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-16 items-start relative z-10">
        <div className="flex flex-col gap-8 lg:col-span-2">
          <span className="text-4xl font-serif font-bold tracking-tighter italic">Fingers N Toes</span>
          <p className="text-white/40 max-w-sm leading-relaxed text-sm">
            Setting the global standard for luxury nail artistry. Our mission is to provide 
            a transformative beauty experience through meticulous craft and modern tech.
          </p>
          <div className="flex gap-6">
            {[Instagram, Facebook, Twitter, Mail].map((Icon, idx) => (
              <a key={idx} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-brand-black transition-all group">
                <Icon size={18} className="group-hover:scale-110 transition-transform" />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <h4 className="text-xs font-bold uppercase tracking-widest text-brand-nude">Quick Links</h4>
          <div className="flex flex-col gap-4">
            {["Gallery", "Services", "About", "Contact", "Privacy Policy"].map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-sm text-white/40 hover:text-white transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <h4 className="text-xs font-bold uppercase tracking-widest text-brand-nude">Keep in Touch</h4>
          <p className="text-sm text-white/40 leading-relaxed">
            Join our exclusive list for style tips and member-only events.
          </p>
          <div className="space-y-3">
             <Input className="bg-white/5 border-white/10 rounded-full h-12 focus:border-brand-primary text-sm" placeholder="Your email address" />
             <Button className="w-full rounded-full h-12 bg-white text-brand-black hover:bg-brand-nude transition-all text-xs font-bold uppercase tracking-widest">
                Subscribe
             </Button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[10px] uppercase tracking-[0.2em] text-white/20">
          © 2026 Fingers N Toes Beauty Startup. All Rights Reserved.
        </p>
        <p className="text-[10px] uppercase tracking-[0.2em] text-white/20">
          Made with Love & Artistry
        </p>
      </div>
    </footer>
  );
}
