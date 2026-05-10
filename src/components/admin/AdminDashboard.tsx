import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  db, 
  auth, 
  OperationType, 
  handleFirestoreError, 
  loginWithGoogle, 
  logout 
} from "../../lib/firebase";
import { 
  collection, 
  query, 
  orderBy, 
  onSnapshot, 
  doc, 
  updateDoc, 
  getDoc,
  setDoc 
} from "firebase/firestore";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  LogOut, 
  Calendar, 
  Clock, 
  User, 
  Phone, 
  CheckCircle, 
  XCircle, 
  Filter,
  RefreshCcw,
  ShieldCheck
} from "lucide-react";

interface Booking {
  id: string;
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  notes?: string;
  createdAt: any;
}

export default function AdminDashboard({ onClose }: { onClose: () => void }) {
  const [user, setUser] = useState(auth.currentUser);
  const [isAdmin, setIsAdmin] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [verifying, setVerifying] = useState(true);

  useEffect(() => {
    const unsubscribeAuth = auth.onAuthStateChanged(async (u) => {
      setUser(u);
      if (u) {
        try {
          const adminRef = doc(db, 'admins', u.uid);
          const adminDoc = await getDoc(adminRef);
          
          if (adminDoc.exists()) {
            setIsAdmin(true);
          } else if (u.email === 'rayashbrothers@gmail.com') {
            // Auto-bootstrap common admin email
            await setDoc(adminRef, { email: u.email, role: 'owner' });
            setIsAdmin(true);
            console.log("Admin account bootstrapped for:", u.email);
          } else {
            setIsAdmin(false);
          }
        } catch (error) {
          console.error("Error checking admin status:", error);
          setIsAdmin(false);
        }
      } else {
        setIsAdmin(false);
      }
      setVerifying(false);
    });

    return () => unsubscribeAuth();
  }, []);

  useEffect(() => {
    if (!isAdmin) return;

    const q = query(collection(db, "bookings"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Booking[];
      setBookings(data);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, "bookings");
    });

    return () => unsubscribe();
  }, [isAdmin]);

  const updateStatus = async (id: string, status: 'confirmed' | 'cancelled' | 'pending') => {
    try {
      await updateDoc(doc(db, "bookings", id), { status });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `bookings/${id}`);
    }
  };

  if (verifying) {
    return (
      <div className="fixed inset-0 z-[100] bg-white flex items-center justify-center">
        <RefreshCcw className="animate-spin text-brand-primary" size={32} />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="fixed inset-0 z-[100] bg-white flex items-center justify-center p-6">
        <Card className="max-w-md w-full p-10 text-center flex flex-col gap-6 rounded-[3rem] shadow-2xl border-brand-primary/10">
          <ShieldCheck size={48} className="mx-auto text-brand-primary" />
          <h2 className="text-3xl font-serif">Admin Portal</h2>
          <p className="text-brand-black/60">Authentication required to access the dashboard.</p>
          <Button onClick={loginWithGoogle} className="rounded-full h-14 bg-brand-black hover:bg-brand-primary">
            Login with Google
          </Button>
          <Button variant="ghost" onClick={onClose}>Back to Site</Button>
        </Card>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="fixed inset-0 z-[100] bg-white flex items-center justify-center p-6">
        <Card className="max-w-md w-full p-10 text-center flex flex-col gap-6 rounded-[3rem] shadow-2xl border-destructive/10">
          <XCircle size={48} className="mx-auto text-destructive" />
          <h2 className="text-3xl font-serif text-destructive">Access Denied</h2>
          <p className="text-brand-black/60">Your account ({user.email}) does not have administrator privileges.</p>
          <Button onClick={logout} variant="outline" className="rounded-full">Logout</Button>
          <Button variant="ghost" onClick={onClose}>Back to Site</Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] bg-brand-offwhite overflow-auto">
      <nav className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-brand-black/5 z-10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="text-2xl font-serif font-bold italic text-brand-black">Studio Admin</span>
            <Badge variant="secondary" className="bg-brand-nude text-brand-primary border-none">Dashboard</Badge>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-brand-black/40 hidden sm:inline">{user.email}</span>
            <Button variant="ghost" size="icon" onClick={logout} className="rounded-full">
              <LogOut size={20} />
            </Button>
            <Button size="sm" onClick={onClose} className="rounded-full">Exit</Button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-6 flex flex-col gap-8 pb-20">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-4xl font-serif text-brand-black">Booking Requests</h1>
            <p className="text-brand-black/40 mt-1">Manage your upcoming appointments and client requests.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="rounded-full gap-2">
              <Filter size={16} /> Filter
            </Button>
          </div>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { label: "Total Requests", value: bookings.length, color: "text-brand-black" },
            { label: "Pending", value: bookings.filter(b => b.status === 'pending').length, color: "text-brand-primary" },
            { label: "Confirmed", value: bookings.filter(b => b.status === 'confirmed').length, color: "text-green-600" }
          ].map((stat, i) => (
            <Card key={i} className="p-6 rounded-3xl border-brand-black/5 luxury-shadow text-center">
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand-black/30 block mb-1">{stat.label}</span>
              <span className={`text-4xl font-serif ${stat.color}`}>{stat.value}</span>
            </Card>
          ))}
        </div>

        {loading ? (
          <div className="py-20 flex justify-center">
            <RefreshCcw className="animate-spin text-brand-primary" />
          </div>
        ) : bookings.length === 0 ? (
          <Card className="py-20 text-center border-dashed border-2 border-brand-black/10 rounded-[2.5rem]">
            <Calendar className="mx-auto text-brand-black/10 mb-4" size={48} />
            <p className="text-brand-black/40">No booking requests found.</p>
          </Card>
        ) : (
          <div className="grid gap-6">
            <AnimatePresence mode="popLayout">
              {bookings.map((booking) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  key={booking.id}
                >
                  <Card className="p-8 rounded-[2.5rem] border-brand-black/5 luxury-shadow hover:border-brand-primary/20 transition-all group overflow-hidden relative">
                    <div className="flex flex-col lg:flex-row justify-between gap-8 relative z-10">
                      <div className="flex flex-col gap-4">
                        <div className="flex items-center gap-3">
                          <h3 className="text-xl font-bold text-brand-black">{booking.name}</h3>
                          <Badge 
                            className={`
                              ${booking.status === 'confirmed' ? 'bg-green-100 text-green-700' : ''}
                              ${booking.status === 'cancelled' ? 'bg-red-100 text-red-700' : ''}
                              ${booking.status === 'pending' ? 'bg-brand-nude/50 text-brand-primary' : ''}
                              border-none rounded-full px-3 py-0.5 text-[10px] uppercase font-bold
                            `}
                          >
                            {booking.status}
                          </Badge>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-4 text-sm">
                          <div className="flex items-center gap-2 text-brand-black/60">
                            <Calendar size={16} className="text-brand-primary/40" />
                            {new Date(booking.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })} at {booking.time}
                          </div>
                          <div className="flex items-center gap-2 text-brand-black/60">
                            <Phone size={16} className="text-brand-primary/40" />
                            {booking.phone}
                          </div>
                          <div className="flex items-center gap-2 text-brand-black/60 lg:col-span-2 capitalize">
                            <Badge variant="outline" className="border-brand-primary/10 text-brand-primary font-medium">
                              {booking.service}
                            </Badge>
                          </div>
                        </div>
                        {booking.notes && (
                          <div className="mt-2 p-4 rounded-2xl bg-brand-offwhite text-sm text-brand-black/60 italic border border-brand-black/5">
                            "{booking.notes}"
                          </div>
                        )}
                      </div>

                      <div className="flex lg:flex-col justify-end gap-3 min-w-[160px]">
                        {booking.status === 'pending' && (
                          <>
                            <Button 
                              onClick={() => updateStatus(booking.id, 'confirmed')}
                              className="rounded-full gap-2 bg-brand-black hover:bg-brand-primary h-12"
                            >
                              <CheckCircle size={18} /> Confirm
                            </Button>
                            <Button 
                              variant="outline" 
                              onClick={() => updateStatus(booking.id, 'cancelled')}
                              className="rounded-full gap-2 border-brand-black/10 h-12 hover:bg-red-50 hover:text-red-600 hover:border-red-100 transition-colors"
                            >
                              <XCircle size={18} /> Cancel
                            </Button>
                          </>
                        )}
                        {(booking.status === 'confirmed' || booking.status === 'cancelled') && (
                          <Button 
                            variant="ghost" 
                            onClick={() => updateStatus(booking.id, 'pending')}
                            className="rounded-full text-xs text-brand-black/30 hover:text-brand-primary"
                          >
                            Reset to Pending
                          </Button>
                        )}
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </main>
    </div>
  );
}
