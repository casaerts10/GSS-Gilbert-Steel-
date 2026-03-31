/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Settings, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  Menu, 
  X, 
  Phone, 
  Mail, 
  MapPin, 
  Award, 
  HardHat, 
  Factory, 
  Zap,
  ChevronRight,
  Star
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-orange-600 p-1.5 rounded">
            <Settings className="text-white w-6 h-6" />
          </div>
          <span className={`text-2xl font-black tracking-tighter ${isScrolled ? 'text-slate-900' : 'text-white'}`}>
            GSS<span className="text-orange-600">.</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {['Services', 'Industries', 'Projects', 'About'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className={`text-sm font-bold uppercase tracking-widest hover:text-orange-600 transition-colors ${isScrolled ? 'text-slate-700' : 'text-white'}`}
            >
              {item}
            </a>
          ))}
          <button className="bg-orange-600 hover:bg-orange-700 text-white px-6 py-2.5 rounded-sm font-bold text-sm uppercase tracking-widest transition-all shadow-lg shadow-orange-600/20">
            Request Quote
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X className={isScrolled ? 'text-slate-900' : 'text-white'} /> : <Menu className={isScrolled ? 'text-slate-900' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-xl p-6 md:hidden flex flex-col gap-4"
          >
            {['Services', 'Industries', 'Projects', 'About'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">
                {item}
              </a>
            ))}
            <button className="bg-orange-600 text-white py-4 rounded font-bold uppercase tracking-widest">
              Request Quote
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => (
  <section className="relative h-screen flex items-center overflow-hidden bg-slate-900">
    {/* Background Image with Overlay */}
    <div className="absolute inset-0 z-0">
      <img 
        src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=2070" 
        alt="Steel Fabrication Facility" 
        className="w-full h-full object-cover opacity-40 grayscale"
        referrerPolicy="no-referrer"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-transparent" />
    </div>

    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl"
      >
        <div className="inline-flex items-center gap-2 bg-orange-600/10 border border-orange-600/20 px-3 py-1 rounded-full mb-6">
          <span className="w-2 h-2 bg-orange-600 rounded-full animate-pulse" />
          <span className="text-orange-500 text-xs font-bold uppercase tracking-[0.2em]">AISC Certified Fabrication</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.1] mb-6 tracking-tighter">
          PRECISION STEEL <br />
          <span className="text-orange-600">SOLUTIONS</span> FOR <br />
          COMPLEX INFRASTRUCTURE.
        </h1>
        <p className="text-xl text-slate-300 mb-10 max-w-xl leading-relaxed">
          GSS delivers high-tolerance structural steel, custom fabrication, and industrial manufacturing for projects that demand absolute reliability.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="bg-orange-600 hover:bg-orange-700 text-white px-10 py-5 rounded-sm font-black text-lg uppercase tracking-widest transition-all flex items-center justify-center gap-3 group">
            Request a Quote
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="border-2 border-white/20 hover:border-white text-white px-10 py-5 rounded-sm font-black text-lg uppercase tracking-widest transition-all flex items-center justify-center gap-3">
            View Projects
          </button>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/10 pt-10">
          {[
            { label: 'Projects Completed', val: '1,200+' },
            { label: 'Steel Fabricated', val: '50k Tons' },
            { label: 'Safety Rating', val: '100%' },
            { label: 'Years Experience', val: '25+' }
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl font-black text-white">{stat.val}</div>
              <div className="text-xs text-slate-400 uppercase tracking-widest font-bold">{stat.label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  </section>
);

const TrustBar = () => (
  <div className="bg-white border-b border-slate-100 py-10">
    <div className="max-w-7xl mx-auto px-4 overflow-hidden">
      <p className="text-center text-xs font-bold text-slate-400 uppercase tracking-[0.3em] mb-8">Trusted by Industry Leaders</p>
      <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all">
        {/* Placeholder Logos */}
        <div className="text-2xl font-black text-slate-900 tracking-tighter">BECHTEL</div>
        <div className="text-2xl font-black text-slate-900 tracking-tighter">AECOM</div>
        <div className="text-2xl font-black text-slate-900 tracking-tighter">FLUOR</div>
        <div className="text-2xl font-black text-slate-900 tracking-tighter">SKANSKA</div>
        <div className="text-2xl font-black text-slate-900 tracking-tighter">TURNER</div>
      </div>
    </div>
  </div>
);

const Services = () => {
  const services = [
    {
      title: 'Structural Fabrication',
      desc: 'Heavy-duty structural steel for commercial, industrial, and infrastructure projects.',
      icon: <Factory className="w-8 h-8" />,
      features: ['Beams & Columns', 'Trusses', 'Plate Girders']
    },
    {
      title: 'Custom Machining',
      desc: 'High-precision CNC machining for specialized industrial components and parts.',
      icon: <Settings className="w-8 h-8" />,
      features: ['CNC Milling', 'Turning', 'Tolerance to 0.01mm']
    },
    {
      title: 'Industrial Assembly',
      desc: 'Full-scale assembly and modular construction for rapid site deployment.',
      icon: <HardHat className="w-8 h-8" />,
      features: ['Modular Units', 'Skid Systems', 'Pre-assembly']
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-xs font-black text-orange-600 uppercase tracking-[0.3em] mb-4">Our Capabilities</h2>
            <h3 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
              INDUSTRIAL STRENGTH <br />
              MEETS MODERN PRECISION.
            </h3>
          </div>
          <p className="text-slate-600 max-w-sm">
            We provide end-to-end steel solutions from engineering design to final on-site installation.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, idx) => (
            <motion.div 
              key={s.title}
              whileHover={{ y: -10 }}
              className="bg-white p-10 border border-slate-200 shadow-sm hover:shadow-xl transition-all group"
            >
              <div className="text-orange-600 mb-8 bg-orange-50 w-16 h-16 flex items-center justify-center rounded-sm group-hover:bg-orange-600 group-hover:text-white transition-colors">
                {s.icon}
              </div>
              <h4 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">{s.title}</h4>
              <p className="text-slate-600 mb-8 leading-relaxed">{s.desc}</p>
              <ul className="space-y-3">
                {s.features.map(f => (
                  <li key={f} className="flex items-center gap-3 text-sm font-bold text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-orange-600" />
                    {f}
                  </li>
                ))}
              </ul>
              <button className="mt-10 flex items-center gap-2 text-orange-600 font-black text-sm uppercase tracking-widest group-hover:gap-4 transition-all">
                Learn More <ChevronRight className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => (
  <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
    <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
      <img src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=2070" alt="Steel detail" className="w-full h-full object-cover" />
    </div>
    
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="grid md:grid-cols-2 gap-20 items-center">
        <div>
          <h2 className="text-xs font-black text-orange-500 uppercase tracking-[0.3em] mb-4">The GSS Advantage</h2>
          <h3 className="text-4xl md:text-6xl font-black mb-10 tracking-tighter leading-[1.1]">
            WHY TOP ENGINEERS <br />
            CHOOSE GSS.
          </h3>
          
          <div className="space-y-10">
            {[
              { 
                title: 'Unmatched Precision', 
                desc: 'We utilize state-of-the-art CNC technology to ensure every cut and weld meets sub-millimeter tolerances.',
                icon: <Zap className="w-6 h-6" />
              },
              { 
                title: 'Reliable Timelines', 
                desc: 'Our 24/7 production facility and optimized logistics mean your project stays on schedule, no matter the scale.',
                icon: <Clock className="w-6 h-6" />
              },
              { 
                title: 'Certified Quality', 
                desc: 'AISC and ISO 9001 certifications aren\'t just badges—they are the foundation of our rigorous QA/QC process.',
                icon: <Shield className="w-6 h-6" />
              }
            ].map((item) => (
              <div key={item.title} className="flex gap-6">
                <div className="flex-shrink-0 w-12 h-12 bg-orange-600 flex items-center justify-center rounded-sm">
                  {item.icon}
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-2 uppercase tracking-tight">{item.title}</h4>
                  <p className="text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 p-12 rounded-sm backdrop-blur-sm">
          <div className="flex items-center gap-4 mb-8">
            <div className="flex text-orange-500">
              {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 fill-current" />)}
            </div>
            <span className="font-bold text-sm uppercase tracking-widest">Verified Review</span>
          </div>
          <blockquote className="text-2xl font-medium italic leading-relaxed mb-8">
            "GSS delivered 400 tons of structural steel for our refinery expansion three days ahead of schedule. Their precision eliminated all on-site rework."
          </blockquote>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center font-bold text-orange-500">JD</div>
            <div>
              <div className="font-bold uppercase tracking-widest text-sm">John Davidson</div>
              <div className="text-xs text-slate-500 font-bold uppercase tracking-widest">Senior Project Manager, Bechtel</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Projects = () => {
  const projects = [
    {
      title: 'Metro Bridge Expansion',
      location: 'Chicago, IL',
      category: 'Infrastructure',
      image: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&q=80&w=2070'
    },
    {
      title: 'Industrial Refinery Skid',
      location: 'Houston, TX',
      category: 'Oil & Gas',
      image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=2070'
    },
    {
      title: 'Tech Campus Structural',
      location: 'Silicon Valley, CA',
      category: 'Commercial',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=2070'
    }
  ];

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-xs font-black text-orange-600 uppercase tracking-[0.3em] mb-4">Featured Projects</h2>
          <h3 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight">BUILT TO LAST.</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((p) => (
            <div key={p.title} className="group cursor-pointer overflow-hidden relative">
              <div className="aspect-[4/5] overflow-hidden">
                <img 
                  src={p.image} 
                  alt={p.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale hover:grayscale-0"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-0 left-0 p-8">
                <div className="text-orange-500 text-xs font-bold uppercase tracking-widest mb-2">{p.category}</div>
                <h4 className="text-2xl font-black text-white mb-1 tracking-tight">{p.title}</h4>
                <div className="text-slate-400 text-sm font-bold uppercase tracking-widest">{p.location}</div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <button className="text-slate-900 font-black text-sm uppercase tracking-[0.3em] border-b-2 border-orange-600 pb-2 hover:text-orange-600 transition-colors">
            View All Case Studies
          </button>
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => (
  <section className="py-24 bg-slate-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white shadow-2xl flex flex-col md:flex-row overflow-hidden border border-slate-200">
        <div className="md:w-1/2 bg-slate-900 p-12 md:p-20 text-white">
          <h2 className="text-3xl md:text-5xl font-black mb-8 tracking-tighter">READY TO START <br />YOUR PROJECT?</h2>
          <p className="text-slate-400 mb-12 text-lg leading-relaxed">
            Get a detailed quote within 24 hours. Our engineering team is ready to review your specs and provide a competitive bid.
          </p>
          
          <div className="space-y-8">
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 bg-orange-600 flex items-center justify-center rounded-sm">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Call Us Directly</div>
                <div className="text-xl font-bold">+1 (800) STEEL-GSS</div>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 bg-orange-600 flex items-center justify-center rounded-sm">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Email Procurement</div>
                <div className="text-xl font-bold">quotes@gilbertsteel.com</div>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="w-12 h-12 bg-orange-600 flex items-center justify-center rounded-sm">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Headquarters</div>
                <div className="text-xl font-bold">1200 Industrial Way, Gary, IN</div>
              </div>
            </div>
          </div>
        </div>

        <div className="md:w-1/2 p-12 md:p-20">
          <form className="space-y-6">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-500">Full Name</label>
                <input type="text" className="w-full bg-slate-50 border border-slate-200 p-4 focus:outline-none focus:border-orange-600 transition-colors" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-500">Company</label>
                <input type="text" className="w-full bg-slate-50 border border-slate-200 p-4 focus:outline-none focus:border-orange-600 transition-colors" placeholder="Acme Corp" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-500">Email Address</label>
              <input type="email" className="w-full bg-slate-50 border border-slate-200 p-4 focus:outline-none focus:border-orange-600 transition-colors" placeholder="john@company.com" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-500">Project Type</label>
              <select className="w-full bg-slate-50 border border-slate-200 p-4 focus:outline-none focus:border-orange-600 transition-colors appearance-none">
                <option>Structural Fabrication</option>
                <option>Custom Machining</option>
                <option>Industrial Assembly</option>
                <option>Other</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-slate-500">Project Details</label>
              <textarea rows={4} className="w-full bg-slate-50 border border-slate-200 p-4 focus:outline-none focus:border-orange-600 transition-colors" placeholder="Describe your requirements..."></textarea>
            </div>
            <button className="w-full bg-orange-600 hover:bg-orange-700 text-white py-5 font-black uppercase tracking-[0.2em] transition-all shadow-xl shadow-orange-600/20">
              Submit Request
            </button>
            <p className="text-center text-xs text-slate-400 font-bold uppercase tracking-widest">
              By submitting, you agree to our privacy policy.
            </p>
          </form>
        </div>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-slate-950 text-white pt-24 pb-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-4 gap-16 mb-20">
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-8">
            <div className="bg-orange-600 p-1.5 rounded">
              <Settings className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-white">
              GSS<span className="text-orange-600">.</span>
            </span>
          </div>
          <p className="text-slate-500 leading-relaxed mb-8">
            Setting the standard in industrial steel fabrication since 1998. Precision engineered, built for the future.
          </p>
          <div className="flex gap-4">
            {/* Social Icons Placeholder */}
            <div className="w-10 h-10 bg-slate-900 flex items-center justify-center rounded-sm hover:bg-orange-600 transition-colors cursor-pointer">
              <Award className="w-5 h-5" />
            </div>
            <div className="w-10 h-10 bg-slate-900 flex items-center justify-center rounded-sm hover:bg-orange-600 transition-colors cursor-pointer">
              <Shield className="w-5 h-5" />
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-sm font-black uppercase tracking-[0.3em] mb-8 text-orange-600">Services</h4>
          <ul className="space-y-4 text-slate-400 font-bold text-sm uppercase tracking-widest">
            <li><a href="#" className="hover:text-white transition-colors">Structural Steel</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Custom Machining</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Industrial Assembly</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Plate Fabrication</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-black uppercase tracking-[0.3em] mb-8 text-orange-600">Company</h4>
          <ul className="space-y-4 text-slate-400 font-bold text-sm uppercase tracking-widest">
            <li><a href="#" className="hover:text-white transition-colors">About GSS</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Our Projects</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Certifications</a></li>
            <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-black uppercase tracking-[0.3em] mb-8 text-orange-600">Newsletter</h4>
          <p className="text-slate-500 text-sm mb-6">Get industrial insights and project updates.</p>
          <div className="flex">
            <input type="email" placeholder="Email" className="bg-slate-900 border-none p-3 w-full focus:outline-none" />
            <button className="bg-orange-600 px-4"><ArrowRight className="w-5 h-5" /></button>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-slate-600 text-xs font-bold uppercase tracking-widest">
          © 2026 Gilbert Steel Solutions. All Rights Reserved.
        </div>
        <div className="flex gap-8 text-slate-600 text-xs font-bold uppercase tracking-widest">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
);

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans selection:bg-orange-600 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <WhyChooseUs />
        <Projects />
        <ContactSection />
      </main>
      <Footer />
      
      {/* Sticky CTA for Mobile */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-100 z-40">
        <button className="w-full bg-orange-600 text-white py-4 rounded font-black uppercase tracking-widest shadow-xl shadow-orange-600/20">
          Request Quote
        </button>
      </div>
    </div>
  );
}
