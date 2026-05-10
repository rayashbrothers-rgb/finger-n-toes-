import { motion } from "motion/react";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Calendar as CalendarIcon, Phone, MapPin, Clock as ClockIcon, CheckCircle2 } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";

import { db, OperationType, handleFirestoreError, auth, loginWithGoogle } from "../../lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function Booking() {
  const [date, setDate] = useState<Date>();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    time: "",
    notes: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!date) return alert("Please select a date");
    
    setIsLoading(true);
    try {
      // Check if logged in, if not, login to follow rules (isSignedIn)
      if (!auth.currentUser) {
        await loginWithGoogle();
      }

      const bookingData = {
        ...formData,
        date: date.toISOString(),
        status: "pending",
        createdAt: serverTimestamp(),
      };

      await addDoc(collection(db, "bookings"), bookingData);
      setIsSubmitted(true);
      setFormData({ name: "", phone: "", service: "", time: "", notes: "" });
      setDate(undefined);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, "bookings");
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));
  };

  const handleSelectChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section className="py-24 px-6 bg-white" id="contact">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-10"
          >
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-primary">Reservations</span>
              <h2 className="text-5xl font-serif text-brand-black">Secure Your <br />Moment of Calm</h2>
              <p className="text-brand-black/60 max-w-sm leading-relaxed">
                Experience the pinnacle of Korean nail artistry. Book your private session today.
              </p>
            </div>

            <motion.div 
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
              className="space-y-8"
            >
              {[
                { icon: MapPin, title: "Our Studio", detail: "123 Aesthetic Blvd, Seoul Lane, NY 10012" },
                { icon: Phone, title: "Phone", detail: "+1 (555) 369-NAIL" },
                { icon: ClockIcon, title: "Hours", detail: "Mon-Sat: 10am — 8pm | Sun: Closed" }
              ].map((item, idx) => (
                <motion.div 
                  variants={{
                    hidden: { opacity: 0, x: -20 },
                    visible: { opacity: 1, x: 0 }
                  }}
                  key={idx} 
                  className="flex gap-6 items-start"
                >
                  <div className="w-12 h-12 rounded-2xl bg-brand-offwhite flex items-center justify-center border border-brand-primary/10 flex-shrink-0">
                    <item.icon className="text-brand-primary" size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold text-brand-black text-sm">{item.title}</h4>
                    <p className="text-brand-black/50 text-sm mt-1">{item.detail}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <div className="w-full h-64 rounded-[2.5rem] bg-brand-nude/20 border border-brand-primary/10 overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-700">
               <div className="absolute inset-0 flex items-center justify-center bg-brand-nude/10">
                  <span className="text-brand-primary/40 font-serif italic">Map Placeholder</span>
               </div>
            </div>
          </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.05
                  }
                }
              }}
              className="glass p-10 md:p-12 rounded-[3.5rem] border border-brand-primary/10 luxury-shadow relative overflow-hidden"
            >
              {isSubmitted && (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  className="absolute inset-0 z-50 glass flex flex-col items-center justify-center p-12 text-center"
                >
                  <div className="w-20 h-20 rounded-full bg-brand-primary/10 flex items-center justify-center mb-6">
                    <CheckCircle2 size={40} className="text-brand-primary" />
                  </div>
                  <h3 className="text-3xl font-serif text-brand-black mb-4">Request Received</h3>
                  <p className="text-brand-black/60 max-w-xs">We'll reach out shortly to confirm your luxury nail session.</p>
                  <Button onClick={() => setIsSubmitted(false)} variant="link" className="mt-8 text-brand-primary uppercase tracking-widest text-xs font-bold">Close</Button>
                </motion.div>
              )}
  
              <form onSubmit={handleSubmit} className="grid gap-6">
                <motion.div 
                  variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                  className="grid sm:grid-cols-2 gap-6"
                >
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-brand-black/40 ml-1">Full Name</Label>
                    <Input id="name" required value={formData.name} onChange={handleInputChange} className="rounded-2xl h-14 bg-white/50 border-brand-black/5 focus:bg-white" placeholder="Jane Doe" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-xs font-bold uppercase tracking-widest text-brand-black/40 ml-1">Phone Number</Label>
                    <Input id="phone" type="tel" required value={formData.phone} onChange={handleInputChange} className="rounded-2xl h-14 bg-white/50 border-brand-black/5 focus:bg-white" placeholder="(555) 000-0000" />
                  </div>
                </motion.div>
  
                <motion.div 
                  variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                  className="space-y-2"
                >
                  <Label className="text-xs font-bold uppercase tracking-widest text-brand-black/40 ml-1">Service Selection</Label>
                  <Select required value={formData.service} onValueChange={(v) => handleSelectChange('service', v)}>
                    <SelectTrigger className="rounded-2xl h-14 bg-white/50 border-brand-black/5 focus:bg-white">
                      <SelectValue placeholder="Choose a treatment" />
                    </SelectTrigger>
                    <SelectContent className="rounded-2xl">
                      <SelectItem value="manicure">Signature Manicure</SelectItem>
                      <SelectItem value="gel">Russian Hard Gel</SelectItem>
                      <SelectItem value="pedicure">Luxury Pedicure</SelectItem>
                      <SelectItem value="art">Custom Artistry</SelectItem>
                    </SelectContent>
                  </Select>
                </motion.div>
  
                <motion.div 
                  variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                  className="grid sm:grid-cols-2 gap-6"
                >
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-widest text-brand-black/40 ml-1">Preferred Date</Label>
                    <Popover>
                      <PopoverTrigger render={
                        <Button
                          variant="outline"
                          className={`w-full h-14 justify-start text-left font-normal rounded-2xl bg-white/50 border-brand-black/5 ${!date && "text-muted-foreground"}`}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {date ? format(date, "PPP") : <span>Pick a date</span>}
                        </Button>
                      } />
                      <PopoverContent className="w-auto p-0 rounded-2xl overflow-hidden" align="start">
                        <Calendar
                          mode="single"
                          selected={date}
                          onSelect={setDate}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-bold uppercase tracking-widest text-brand-black/40 ml-1">Preferred Time</Label>
                    <Select required value={formData.time} onValueChange={(v) => handleSelectChange('time', v)}>
                      <SelectTrigger className="rounded-2xl h-14 bg-white/50 border-brand-black/5 focus:bg-white">
                        <SelectValue placeholder="Select time" />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl">
                        {["10:00 AM", "12:00 PM", "02:00 PM", "04:00 PM", "06:00 PM"].map(time => (
                          <SelectItem key={time} value={time}>{time}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </motion.div>
  
                <motion.div 
                  variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
                  className="space-y-2"
                >
                  <Label htmlFor="notes" className="text-xs font-bold uppercase tracking-widest text-brand-black/40 ml-1">Notes / Preferences</Label>
                  <Textarea id="notes" value={formData.notes} onChange={handleInputChange} className="rounded-2xl bg-white/50 border-brand-black/5 focus:bg-white" placeholder="Nail shape, inspiration, or allergies..." rows={3} />
                </motion.div>
  
                <motion.div variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}>
                  <Button type="submit" disabled={isLoading} className="w-full rounded-full h-16 bg-brand-black text-white text-lg hover:bg-brand-primary transition-all mt-4">
                    {isLoading ? "Processing..." : "Confirm Request"}
                  </Button>
                </motion.div>
                
                <motion.p 
                  variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
                  className="text-center text-[10px] text-brand-black/30 font-medium uppercase tracking-[0.2em]"
                >
                  Fastest support via WhatsApp
                </motion.p>
              </form>
            </motion.div>
        </div>
      </div>
    </section>
  );
}
