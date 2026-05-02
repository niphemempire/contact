/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Mail, Phone, MapPin, Clock, Send, Menu } from 'lucide-react';
import { motion } from 'motion/react';

const Header = () => (
  <header id="header" className="sticky top-0 z-50 bg-background border-b border-outline-variant w-full">
    <div className="flex justify-between items-center px-12 py-8 max-w-7xl mx-auto">
      <div className="text-2xl font-serif tracking-[0.2em] uppercase italic text-on-surface">ConnectPro</div>
      <nav className="hidden md:flex gap-12 text-[10px] font-bold tracking-widest uppercase items-center text-on-surface-variant">
        <a className="hover:text-primary transition-colors" href="#">Collections</a>
        <a className="hover:text-primary transition-colors" href="#">Experiences</a>
        <a className="hover:text-primary transition-colors" href="#">Journal</a>
        <div className="w-10 h-10 rounded-full border border-outline flex items-center justify-center bg-surface shadow-sm">
          <div className="w-4 h-4 rounded-full bg-primary"></div>
        </div>
      </nav>
      <button className="md:hidden text-on-surface">
        <Menu size={24} />
      </button>
    </div>
  </header>
);

const Footer = () => (
  <footer id="footer" className="bg-surface-container-low border-t border-outline-variant w-full mt-auto">
    <div className="w-full py-12 px-12 flex flex-col md:flex-row justify-between items-center gap-8 max-w-7xl mx-auto">
      <div className="flex flex-col items-center md:items-start gap-2">
        <span className="text-xl font-serif tracking-widest uppercase italic text-on-surface">ConnectPro</span>
        <p className="text-[10px] uppercase tracking-widest text-on-surface-variant opacity-70">© 2024 ConnectPro Services. All rights reserved.</p>
      </div>
      <div className="flex gap-12 text-[10px] font-bold tracking-widest uppercase text-on-surface-variant">
        <a className="hover:text-primary transition-colors cursor-pointer" href="#">Privacy</a>
        <a className="hover:text-primary transition-colors cursor-pointer" href="#">Terms</a>
        <a className="hover:text-primary transition-colors cursor-pointer" href="#">Support</a>
      </div>
    </div>
    <div className="pb-8 text-[10px] text-center italic text-on-surface-variant uppercase tracking-[0.2em] opacity-60">
      Every connection supports global forest local conservation.
    </div>
  </footer>
);

export default function App() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans text-on-background selection:bg-primary/20">
      <Header />
      <main className="flex-1 px-12 pb-12 max-w-7xl mx-auto w-full">
        <motion.section 
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="pt-12"
        >
          <div className="mb-lg space-y-4">
            <motion.h2 variants={itemVariants} className="font-display-lg text-on-surface max-w-xl">Get in touch with our expert team.</motion.h2>
            <motion.p variants={itemVariants} className="font-body-lg text-on-surface-variant max-w-xl opacity-80">
              Whether you're seeking a serene escape or professional consultation, our dedicated team is here to guide your journey.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Contact Form Column */}
            <div className="lg:col-span-8 flex flex-col gap-8">
              <motion.div 
                variants={itemVariants}
                id="contact-form"
                className="bg-white rounded-[40px] p-10 shadow-xl border border-outline-variant relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full pointer-events-none"></div>
                <form className="space-y-8 relative z-10">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-on-surface-variant opacity-60 ml-1" htmlFor="name">Full Name</label>
                      <input 
                        className="w-full bg-surface-container-low border border-outline-variant rounded-2xl px-6 py-4 focus:ring-1 focus:ring-primary focus:border-primary transition-all outline-none font-body-md" 
                        id="name" 
                        placeholder="Your name" 
                        type="text" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-on-surface-variant opacity-60 ml-1" htmlFor="email">Email Address</label>
                      <input 
                        className="w-full bg-surface-container-low border border-outline-variant rounded-2xl px-6 py-4 focus:ring-1 focus:ring-primary focus:border-primary transition-all outline-none font-body-md" 
                        id="email" 
                        placeholder="your@email.com" 
                        type="email" 
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase tracking-widest font-bold text-on-surface-variant opacity-60 ml-1" htmlFor="subject">Subject</label>
                    <input 
                      className="w-full bg-surface-container-low border border-outline-variant rounded-2xl px-6 py-4 focus:ring-1 focus:ring-primary focus:border-primary transition-all outline-none font-body-md" 
                      id="subject" 
                      placeholder="Topic of discussion" 
                      type="text" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase tracking-widest font-bold text-on-surface-variant opacity-60 ml-1" htmlFor="message">Message</label>
                    <textarea 
                      className="w-full bg-surface-container-low border border-outline-variant rounded-2xl px-6 py-4 focus:ring-1 focus:ring-primary focus:border-primary transition-all outline-none resize-none font-body-md" 
                      id="message" 
                      placeholder="Tell us what you're thinking..." 
                      rows={4} 
                    />
                  </div>
                  <motion.button 
                    whileHover={{ backgroundColor: '#4a594b' }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-primary text-white py-5 rounded-[20px] font-bold uppercase text-[11px] tracking-[0.2em] shadow-lg transition-all" 
                    type="submit"
                  >
                    Send Message
                  </motion.button>
                </form>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <motion.div 
                  variants={itemVariants}
                  className="bg-surface-container rounded-[32px] p-8 flex flex-col justify-between border border-outline-variant"
                >
                  <div className="flex justify-between items-start">
                    <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-white shadow-md">
                      <Phone size={20} />
                    </div>
                    <span className="text-[10px] uppercase tracking-widest text-on-surface-variant font-bold opacity-60">Hotline</span>
                  </div>
                  <div className="mt-8">
                    <h3 className="font-serif text-2xl text-on-surface">+1 (555) SOJOURN</h3>
                    <p className="text-xs text-on-surface-variant mt-1 uppercase tracking-widest">Available 24/7 for you</p>
                  </div>
                </motion.div>

                <motion.div 
                  variants={itemVariants}
                  className="bg-accent-tan/10 rounded-[32px] p-8 flex flex-col justify-between border border-accent-tan/20"
                >
                  <div className="flex justify-between items-start">
                    <div className="w-12 h-12 rounded-2xl bg-accent-tan flex items-center justify-center text-white shadow-md">
                      <MapPin size={20} />
                    </div>
                    <span className="text-[10px] uppercase tracking-widest text-accent-tan font-bold opacity-80">Studio</span>
                  </div>
                  <div className="mt-8">
                    <h3 className="font-serif text-2xl text-on-surface">Silicon Valley, CA</h3>
                    <p className="text-xs text-on-surface-variant mt-1 uppercase tracking-widest">123 Business Way</p>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Sidebar Column */}
            <div className="lg:col-span-4 flex flex-col gap-8">
              {/* Image Card */}
              <motion.div 
                variants={itemVariants}
                className="relative flex-1 min-h-[300px] bg-primary rounded-[40px] overflow-hidden group shadow-2xl"
              >
                <img 
                  alt="Professional office space" 
                  className="absolute inset-0 w-full h-full object-cover grayscale opacity-90 transition-transform duration-1000 group-hover:scale-110" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDUPd89CnGDKbZ6TZ0ZBjGyJbWwfRqrBd5LuGbD-h42e11Gxl8rsNK3_wscbg3Pa7470wSYZV1NqcU1UmwF3-j0Iue4qSgMvkl-xzyoAkCLNqTpiSDkfq9jOzw7qdn97JAPLv6O-MPKTRw2wxc8q95_WNqpStJsSW1ROCNh6XHyDUGncnX_I5kWzH3kJf-qbXoaFl6TS0zXJomdiDlfSlVWi0ZXW3Up958643xb1gLm8xfAKocR7uiJ4e6deoFp3sXWFHubN50FZHk"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent"></div>
                <div className="absolute bottom-8 left-8 text-white">
                  <span className="text-[10px] font-bold tracking-[0.2em] uppercase bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full">Global Studio</span>
                  <h4 className="text-3xl font-serif mt-4 leading-tight">Connect with<br />Global Experts.</h4>
                </div>
              </motion.div>

              {/* Operating Hours */}
              <motion.div 
                variants={itemVariants}
                className="bg-primary rounded-[40px] p-8 text-white flex flex-col gap-6 shadow-xl"
              >
                <div className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-60">Availability</div>
                <div className="space-y-4">
                  <div className="bg-white/10 p-5 rounded-2xl border border-white/10 flex justify-between items-center group hover:bg-white/20 transition-all cursor-default">
                    <div>
                      <label className="block text-[10px] uppercase mb-1 opacity-50 font-bold tracking-widest">Mon - Fri</label>
                      <div className="font-serif text-lg">9:00 AM - 6:00 PM</div>
                    </div>
                    <Clock size={20} className="opacity-30 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="bg-white/10 p-5 rounded-2xl border border-white/10 flex justify-between items-center group hover:bg-white/20 transition-all cursor-default">
                    <div>
                      <label className="block text-[10px] uppercase mb-1 opacity-50 font-bold tracking-widest">Saturday</label>
                      <div className="font-serif text-lg">10:00 AM - 2:00 PM</div>
                    </div>
                    <Clock size={20} className="opacity-30 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="bg-white/5 p-5 rounded-2xl border border-white/5 flex justify-between items-center italic opacity-60">
                    <div className="font-serif text-lg">Sunday</div>
                    <div className="text-xs uppercase tracking-widest">Closed</div>
                  </div>
                </div>
                <div className="pt-2 text-[10px] text-center italic opacity-60 uppercase tracking-[0.15em]">
                  Consultations by appointment only during off-hours.
                </div>
              </motion.div>
            </div>
          </div>
        </motion.section>
      </main>
      <Footer />
    </div>
  );
}

