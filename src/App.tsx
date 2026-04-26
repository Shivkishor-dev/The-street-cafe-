/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { 
  Instagram, 
  Facebook, 
  Twitter, 
  MapPin, 
  Phone, 
  Clock, 
  ChevronRight, 
  Menu as MenuIcon, 
  X, 
  Coffee, 
  Utensils, 
  Star, 
  Clock3, 
  MapPinned, 
  Zap, 
  Heart,
  MessageCircle,
  ArrowUp
} from 'lucide-react';
import { useState, useEffect } from 'react';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'Home', href: '#' },
    { name: 'About', href: '#about' },
    { name: 'Menu', href: '#menu' },
    { name: 'Offers', href: '#offers' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-zinc-950/80 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="font-display text-2xl font-bold tracking-tighter flex items-center gap-2">
          <span className="text-emerald-500 font-black">THE</span>
          <span className="text-white">STREET</span>
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {menuItems.map((item) => (
            <a 
              key={item.name} 
              href={item.href} 
              className="text-sm font-medium uppercase tracking-widest text-zinc-400 hover:text-emerald-400 transition-colors"
            >
              {item.name}
            </a>
          ))}
          <button className="neon-btn text-xs py-2 px-6">Book Table</button>
        </div>

        {/* Mobile Toggle */}
        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-zinc-100">
          {isOpen ? <X /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 w-full bg-zinc-900 border-b border-emerald-500/20 p-6 flex flex-col gap-4 text-center"
          >
            {menuItems.map((item) => (
              <a 
                key={item.name} 
                href={item.href} 
                onClick={() => setIsOpen(false)}
                className="text-lg font-display uppercase tracking-widest text-zinc-100 py-2 hover:text-emerald-400"
              >
                {item.name}
              </a>
            ))}
            <button className="neon-btn w-full mt-4">Book Table</button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionHeading = ({ subtitle, title, alignment = "center" }: { subtitle: string, title: string, alignment?: "center" | "left" }) => (
  <div className={`mb-16 ${alignment === "center" ? 'text-center' : 'text-left'}`}>
    <motion.span 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="text-emerald-400 font-display uppercase tracking-[0.3em] text-xs font-semibold mb-3 block"
    >
      {subtitle}
    </motion.span>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className="text-4xl md:text-5xl font-display font-bold tracking-tight"
    >
      {title}
    </motion.h2>
  </div>
);

const BookingPopup = ({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative bg-zinc-900 border border-emerald-500/30 p-8 rounded-3xl w-full max-w-md"
        >
          <button onClick={onClose} className="absolute top-4 right-4 text-zinc-500 hover:text-white">
            <X size={24} />
          </button>
          <h3 className="text-2xl font-display font-bold mb-6 text-emerald-400">Reserve a Spot</h3>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Name" className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors" />
            <input type="tel" placeholder="Phone Number" className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors" />
            <div className="grid grid-cols-2 gap-4">
              <input type="date" className="bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors" />
              <input type="time" className="bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors" />
            </div>
            <select className="w-full bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 focus:outline-none focus:border-emerald-500 transition-colors appearance-none">
              <option>Guests: 2</option>
              <option>Guests: 4</option>
              <option>Guests: 6</option>
              <option>Guests: 8+</option>
            </select>
            <button className="neon-btn w-full py-4 mt-4">Confirm Booking</button>
          </form>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

export default function App() {
  const [showBooking, setShowBooking] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative font-sans overflow-hidden">
      <Navbar />

      {/* --- Hero Section --- */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2047&auto=format&fit=crop" 
            alt="The Street Cafe Interior" 
            className="w-full h-full object-cover scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/70 via-zinc-950/60 to-zinc-950" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-6xl md:text-8xl font-display font-black tracking-tight mb-6 flex flex-col md:flex-row items-center justify-center gap-x-6">
              <span className="text-emerald-500 neon-glow italic">THE</span>
              <span className="text-white">STREET</span>
            </h1>
            <p className="text-xl md:text-2xl text-zinc-300 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
              Dhanbad's premier urban hangout where <span className="text-emerald-400 font-medium">Gourmet flavors</span> meet <span className="text-emerald-400 font-medium">Street aesthetic</span>.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a 
                href="https://wa.me/918340678788?text=Hi!%20I'd%20like%20to%20place%20an%20order%20from%20The%20Street%20Cafe." 
                target="_blank" 
                rel="noopener noreferrer"
                className="neon-btn px-10 py-4 flex items-center gap-2 group"
              >
                Order on WhatsApp <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <button 
                onClick={() => setShowBooking(true)}
                className="px-10 py-4 rounded-full border border-zinc-700 text-white font-medium hover:bg-zinc-800 transition-colors"
              >
                Book a Table
              </button>
              <a href="tel:+918340678788" className="md:hidden flex items-center gap-2 text-emerald-400 font-semibold tracking-wider uppercase text-sm">
                <Phone size={16} /> Call Now
              </a>
            </div>
          </motion.div>
        </div>

        {/* Floating Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-zinc-500"
        >
          <div className="w-6 h-10 border-2 border-zinc-700 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-emerald-500 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* --- About Section --- */}
      <section id="about" className="py-24 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto flex flex-col lg:grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden neon-border">
              <img 
                src="https://images.unsplash.com/photo-1544145945-f904253d0c7b?q=80&w=1887&auto=format&fit=crop" 
                alt="About The Street" 
                className="w-full h-[500px] object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 -z-10 w-full h-full bg-emerald-950/20 rounded-[3rem] blur-2xl" />
          </motion.div>

          <div className="space-y-6">
            <SectionHeading alignment="left" subtitle="Our Story" title="Trendy Vibes, Unforgettable Flavors" />
            <p className="text-zinc-400 text-lg leading-relaxed">
              Located on Saraidhela Main Road, <span className="text-white font-medium">The Street Cafe Cum Restaurant</span> is more than just a dining spot—it's an urban refuge for foodies and friends. We pair industrial street design with neon energy to create the perfect backdrop for your stories.
            </p>
            <p className="text-zinc-400 text-lg leading-relaxed">
              From the first sip of our artisanal coffee to the last bite of our signature burgers, every dish is crafted with fresh ingredients and a lot of heart. Join us for the ultimate Dhanbad hangout experience.
            </p>
            <div className="flex items-center gap-8 pt-6">
              <div>
                <span className="text-3xl font-display font-bold text-white block">50+</span>
                <span className="text-zinc-500 text-sm uppercase tracking-widest">Gourmet Items</span>
              </div>
              <div className="w-px h-12 bg-zinc-800" />
              <div>
                <span className="text-3xl font-display font-bold text-white block">12k+</span>
                <span className="text-zinc-500 text-sm uppercase tracking-widest">Happy Guests</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Why Choose Us --- */}
      <section className="py-24 px-6 bg-zinc-900/50">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="Why Us" title="The Urban Advantage" />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            {[
              { icon: <MapPinned />, title: "Prime Location", desc: "Heart of Saraidhela" },
              { icon: <Zap />, title: "Fast Service", desc: "No long waits" },
              { icon: <Heart />, title: "Fresh Food", desc: "Quality ingredients" },
              { icon: <Star />, title: "Trendy Decor", desc: "Insta-ready spots" },
              { icon: <Utensils />, title: "Value Prices", desc: "Pocket-friendly" },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-zinc-950 p-8 rounded-3xl border border-zinc-800 hover:border-emerald-500/30 transition-all hover:-translate-y-2 group text-center"
              >
                <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-emerald-400 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-xl font-display font-bold mb-2">{item.title}</h3>
                <p className="text-zinc-500 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Menu Section --- */}
      <section id="menu" className="py-24 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="Menu Highlights" title="Street Flavors Reimagined" />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[
              { name: "Monster Burger", price: "₹249", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1899&auto=format&fit=crop", tag: "Best Seller" },
              { name: "Peri-Peri Momos", price: "₹189", img: "https://images.unsplash.com/photo-1625220194771-7ebdea0b70b9?q=80&w=2070&auto=format&fit=crop", tag: "Crowd Favorite" },
              { name: "Neon Mocktail", price: "₹149", img: "https://images.unsplash.com/photo-1536935338218-d413d80b7e53?q=80&w=1887&auto=format&fit=crop", tag: "Trendy" },
              { name: "Loaded Cheese Pizza", price: "₹349", img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=2070&auto=format&fit=crop" },
              { name: "Schezwan Noodles", price: "₹210", img: "https://images.unsplash.com/photo-1585032226651-759b368d7246?q=80&w=1984&auto=format&fit=crop" },
              { name: "Hazelnut Latte", price: "₹129", img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1887&auto=format&fit=crop" },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group relative overflow-hidden rounded-[2.5rem] bg-zinc-900 hover:shadow-[0_0_50px_rgba(16,185,129,0.15)] transition-all"
              >
                <div className="h-64 overflow-hidden">
                  <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                </div>
                {item.tag && (
                  <span className="absolute top-4 left-4 bg-emerald-500 text-zinc-950 font-bold text-[10px] uppercase tracking-tighter px-3 py-1 rounded-full">{item.tag}</span>
                )}
                <div className="p-8">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-2xl font-display font-bold">{item.name}</h4>
                    <span className="text-emerald-400 font-display font-bold text-xl">{item.price}</span>
                  </div>
                  <p className="text-zinc-500 text-sm mb-6">Experience the perfect blend of spices and premium quality ingredients.</p>
                  <button className="text-emerald-400 font-display font-bold text-xs uppercase tracking-widest flex items-center gap-2 group/btn">
                    Details <ChevronRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <button className="neon-btn">Download Full Menu</button>
          </div>
        </div>
      </section>

      {/* --- Special Offers --- */}
      <section id="offers" className="py-24 px-6 relative">
        <div className="absolute inset-0 bg-emerald-500/5 -z-10" />
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="Special Deals" title="Offers You Can't Resist" />
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Student Combo", deal: "Burger + Fries + Coke", price: "₹199", icon: <Utensils /> },
              { title: "Birthday Setup", deal: "Free Decor on Pre-booking", price: "FREE", icon: <Star /> },
              { title: "Weekend Vibe", deal: "15% Off on Bill > ₹999", price: "SAVE 15%", icon: <Zap /> },
            ].map((offer, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.02 }}
                className="bg-zinc-900 border-2 border-emerald-500/20 p-10 rounded-[3rem] relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 p-8 text-emerald-500/10 group-hover:text-emerald-500/20 transition-colors">
                  {offer.icon}
                </div>
                <h3 className="text-emerald-400 text-sm font-bold uppercase tracking-widest mb-2">{offer.title}</h3>
                <p className="text-white text-2xl font-display font-bold mb-4">{offer.deal}</p>
                <div className="text-4xl font-black text-white">{offer.price}</div>
                <button className="mt-8 text-white font-bold inline-flex items-center gap-2">Claim Now <ChevronRight size={16} /></button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Gallery Section --- */}
      <section id="gallery" className="py-24 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="Inside The Street" title="Insta-worthy Moments" />
          
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {[
              "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2070&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?q=80&w=2070&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop",
              "https://images.unsplash.com/photo-1551024506-0bccd828d307?q=80&w=1964&auto=format&fit=crop",
            ].map((img, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="relative rounded-3xl overflow-hidden group border border-zinc-800"
              >
                <img src={img} alt={`Gallery ${idx}`} className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-emerald-500/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Instagram className="text-white" size={32} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Testimonials --- */}
      <section className="py-24 px-6 bg-zinc-900/40">
        <div className="max-w-7xl mx-auto">
          <SectionHeading subtitle="Testimonials" title="Loved by Locals" />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Rahul Singh", role: "Local Foodie", text: "The best burger I've had in Dhanbad! The neon vibes are perfect for hanging out with friends." },
              { name: "Priya Sharma", role: "Student", text: "Very affordable student combos and the interior is so cool. Highly recommended for birthday parties!" },
              { name: "Amit Verma", role: "Artist", text: "A creative space with great coffee. The staff is friendly and service is super fast." },
            ].map((review, idx) => (
              <motion.div
                key={idx}
                className="bg-zinc-950 p-10 rounded-[3rem] border border-zinc-800"
              >
                <div className="flex gap-1 text-emerald-400 mb-6 font-bold">
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                </div>
                <p className="text-zinc-300 italic mb-8">"{review.text}"</p>
                <div>
                  <h4 className="font-display font-bold text-white uppercase tracking-widest">{review.name}</h4>
                  <span className="text-zinc-500 text-xs">{review.role}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Contact & Map --- */}
      <section id="contact" className="py-24 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">
          <div>
            <SectionHeading alignment="left" subtitle="Reach Out" title="Visit The Street" />
            <div className="space-y-8">
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-zinc-900 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-zinc-950 transition-all">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-lg mb-1">Our Location</h4>
                  <p className="text-zinc-400">Saraidhela Main Road, Dhanbad, Jharkhand 828127</p>
                </div>
              </div>
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-zinc-900 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-zinc-950 transition-all">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-lg mb-1">Call Us</h4>
                  <p className="text-zinc-400">+91 83406 78788</p>
                </div>
              </div>
              <div className="flex items-start gap-6 group">
                <div className="w-12 h-12 rounded-2xl bg-zinc-900 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-zinc-950 transition-all">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-display font-bold text-lg mb-1">Opening Hours</h4>
                  <p className="text-zinc-400">Mon - Sun: 11:00 AM - 11:00 PM</p>
                </div>
              </div>
            </div>
            
            <div className="mt-12 flex gap-4">
              <a 
                href="https://wa.me/918340678788?text=Hi!%20I'd%20like%20to%20enquire%20about%20ordering%20from%20The%20Street%20Cafe." 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 transition-all shadow-lg active:scale-95"
              >
                <MessageCircle size={20} /> Chat on WhatsApp
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-400 hover:text-emerald-400 hover:border-emerald-400 transition-all">
                <Instagram size={24} />
              </a>
            </div>
          </div>

          <div className="rounded-[3rem] overflow-hidden neon-border h-[400px] lg:h-auto min-h-[400px]">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14605.514781498616!2d86.44498357870198!3d23.822924195192135!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f6bb753a819b5b%3A0xe5a3c631e84a20b2!2sSaraidhela%2C%20Dhanbad%2C%20Jharkhand!5e0!3m2!1sen!2sin!4v1714115161000!5m2!1sen!2sin" 
              className="w-full h-full grayscale invert border-0"
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="py-16 px-6 bg-zinc-950 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="max-w-sm">
            <a href="#" className="font-display text-3xl font-bold tracking-tighter flex items-center gap-2 mb-6">
              <span className="text-emerald-500 font-black">THE</span>
              <span className="text-white">STREET</span>
            </a>
            <p className="text-zinc-500 leading-relaxed mb-8">
              The ultimate spot in Dhanbad for cafe lovers and casual diners. Elevating your street food experience one bite at a time.
            </p>
            <div className="flex gap-6">
              <Instagram className="text-zinc-500 hover:text-emerald-400 cursor-pointer" size={20} />
              <Facebook className="text-zinc-500 hover:text-emerald-400 cursor-pointer" size={20} />
              <Twitter className="text-zinc-500 hover:text-emerald-400 cursor-pointer" size={20} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-16 gap-y-8">
            <div>
              <h5 className="font-display font-bold uppercase tracking-widest text-white mb-6">Links</h5>
              <ul className="space-y-4 text-zinc-500 text-sm">
                <li><a href="#" className="hover:text-emerald-400">Home</a></li>
                <li><a href="#about" className="hover:text-emerald-400">Our Story</a></li>
                <li><a href="#menu" className="hover:text-emerald-400">Popular Dishes</a></li>
                <li><a href="#offers" className="hover:text-emerald-400">Special Offers</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-display font-bold uppercase tracking-widest text-white mb-6">Service</h5>
              <ul className="space-y-4 text-zinc-500 text-sm">
                <li>Dine-In</li>
                <li>Takeaway</li>
                <li>Party Booking</li>
                <li>Gift Cards</li>
              </ul>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between text-zinc-600 text-xs gap-4">
          <p>© 2026 The Street Cafe Cum Restaurant Dhanbad. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-zinc-400">Privacy Policy</a>
            <a href="#" className="hover:text-zinc-400">Terms of Service</a>
          </div>
        </div>
      </footer>

      {/* --- Floating Actions --- */}
      <a 
        href="https://wa.me/918340678788?text=Hi%20The%20Street%20Cafe!%20I&#x27;d%20like%20to%20see%20the%20menu%20and%20order." 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 left-8 z-[90] w-14 h-14 bg-emerald-500 text-zinc-950 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:scale-110 transition-transform active:scale-95"
      >
        <MessageCircle size={28} />
      </a>

      {showScrollTop && (
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 z-[90] w-14 h-14 bg-zinc-900 text-emerald-400 border border-emerald-500/30 rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
        >
          <ArrowUp size={24} />
        </button>
      )}

      {/* --- Popups --- */}
      <BookingPopup isOpen={showBooking} onClose={() => setShowBooking(false)} />

    </div>
  );
}
