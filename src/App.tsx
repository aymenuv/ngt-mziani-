import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Network, 
  Zap, 
  Flame, 
  CheckCircle2, 
  Phone, 
  Mail, 
  MapPin, 
  Menu, 
  X, 
  ArrowRight,
  Cctv,
  Lock,
  Wifi,
  Server,
  Cpu,
  Sun,
  Clock,
  Award,
  Wrench
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ContainerScroll } from './components/ui/container-scroll-animation';
import { AuroraBackground } from './components/ui/aurora-background';
import { LampContainer } from './components/ui/lamp';

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Services', href: '#services' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed w-full z-[100] transition-all duration-300 ${scrolled ? 'bg-slate-950/95 backdrop-blur-md py-3 shadow-lg' : 'bg-slate-950/20 backdrop-blur-sm py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <div className="flex flex-col">
              <span className="text-2xl font-bold tracking-tighter text-white">
                NGT <span className="text-blue-500">MEZIANI</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-medium leading-none">
                New Génération Technologie
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-blue-400 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a
              href="#contact"
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-full text-sm font-semibold transition-all shadow-lg shadow-blue-900/20"
            >
              Request a Quote
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-900 border-b border-slate-800"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-4 text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4">
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center bg-blue-600 text-white px-5 py-3 rounded-lg text-base font-semibold"
                >
                  Request a Quote
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const ServiceCard = ({ icon: Icon, title, items, colorClass }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-slate-900/50 border border-slate-800 p-8 rounded-2xl hover:border-blue-500/50 transition-all group"
  >
    <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-colors ${colorClass}`}>
      <Icon size={28} className="text-white" />
    </div>
    <h3 className="text-xl font-bold text-white mb-4">{title}</h3>
    <ul className="space-y-3">
      {items.map((item, idx) => (
        <li key={idx} className="flex items-start text-slate-400 text-sm">
          <CheckCircle2 size={16} className="text-blue-500 mr-2 mt-0.5 flex-shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  </motion.div>
);

const Feature = ({ icon: Icon, title, desc }) => (
  <div className="flex items-start space-x-4">
    <div className="bg-blue-600/10 p-3 rounded-lg">
      <Icon size={24} className="text-blue-500" />
    </div>
    <div>
      <h4 className="text-lg font-bold text-white mb-1">{title}</h4>
      <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  return (
    <div className="dark min-h-screen bg-slate-950 text-slate-200 selection:bg-blue-500 selection:text-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <AuroraBackground className="h-auto py-20 lg:py-32">
          <LampContainer className="min-h-screen pt-32 bg-transparent">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-50">
              <div className="flex flex-col items-center text-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="max-w-4xl"
                >
                  <div className="inline-flex items-center space-x-2 bg-blue-600/10 border border-blue-500/20 px-3 py-1 rounded-full mb-6">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                    </span>
                    <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">Premium Security Integrator</span>
                  </div>
                  <h1 className="text-5xl lg:text-8xl font-extrabold text-white leading-tight mb-6">
                    Fuel your performance <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">
                      every day
                    </span>
                  </h1>
                  <p className="text-lg text-slate-400 mb-10 leading-relaxed">
                    NGT Meziani provides complete security and IT infrastructure solutions for businesses and institutions across Algeria. We study, design, install, and maintain your peace of mind.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 mb-12">
                    <a href="#contact" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-bold text-center transition-all flex items-center justify-center group">
                      Request a Quote
                      <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </a>
                    <a href="#services" className="bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white px-8 py-4 rounded-xl font-bold text-center transition-all">
                      Our Services
                    </a>
                  </div>
                </motion.div>
              </div>

              <div className="w-full">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="relative w-full"
                >
                  <ContainerScroll
                    titleComponent={
                      <div className="mb-10">
                        <h2 className="text-2xl md:text-5xl font-bold text-white mb-4">
                          The Future of <span className="text-blue-500">Smart Infrastructure</span>
                        </h2>
                        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                          Experience the next generation of integrated security and network management.
                        </p>
                      </div>
                    }
                  >
                    <img
                      src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1400"
                      alt="Cybersecurity and Tech Infrastructure"
                      className="mx-auto rounded-2xl object-cover h-full w-full object-center"
                      draggable={false}
                      referrerPolicy="no-referrer"
                    />
                  </ContainerScroll>
                </motion.div>
              </div>
            </div>
          </LampContainer>
        </AuroraBackground>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-slate-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-blue-500 uppercase tracking-[0.3em] mb-4">What We Do</h2>
            <h3 className="text-3xl lg:text-5xl font-bold text-white mb-6">Complete Tech Solutions</h3>
            <p className="text-slate-400 max-w-2xl mx-auto">
              From initial study to long-term maintenance, we provide end-to-end integration for your security and infrastructure needs.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <ServiceCard 
              icon={Lock}
              title="Security Systems"
              colorClass="bg-blue-600"
              items={["Video Surveillance (CCTV)", "Access Control Systems", "Intrusion Detection", "Biometric Solutions"]}
            />
            <ServiceCard 
              icon={Network}
              title="IT & Network"
              colorClass="bg-indigo-600"
              items={["Network Infrastructure", "WiFi & Wireless Systems", "IP Telephony (VoIP)", "Server Management"]}
            />
            <ServiceCard 
              icon={Flame}
              title="Safety Systems"
              colorClass="bg-red-600"
              items={["Fire Detection", "Emergency Alarms", "Safety Audits", "Automatic Extinguishing"]}
            />
            <ServiceCard 
              icon={Cpu}
              title="Smart Tech"
              colorClass="bg-emerald-600"
              items={["Building Automation", "Cybersecurity Solutions", "Solar Energy Systems", "Smart Infrastructure"]}
            />
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="why-us" className="py-24 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-sm font-bold text-blue-500 uppercase tracking-[0.3em] mb-4">Why Choose Us</h2>
              <h3 className="text-3xl lg:text-5xl font-bold text-white mb-8">Premium Integration & Professional Expertise</h3>
              <p className="text-slate-400 mb-12 leading-relaxed">
                We don't just sell hardware. We provide a full-service experience that ensures your systems are perfectly adapted to your specific environment and business needs.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-8">
                <Feature 
                  icon={Clock}
                  title="20+ Years Experience"
                  desc="Founded around 2000, we have deep roots in the Algerian tech market."
                />
                <Feature 
                  icon={Award}
                  title="Certified Equipment"
                  desc="We only use high-quality, certified hardware from global leaders."
                />
                <Feature 
                  icon={Wrench}
                  title="Full Lifecycle"
                  desc="Study, planning, installation, and dedicated maintenance support."
                />
                <Feature 
                  icon={Zap}
                  title="Custom Solutions"
                  desc="Tailored systems for schools, factories, offices, and shops."
                />
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-8 lg:p-12 rounded-3xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10">
                <Shield size={200} className="text-blue-500" />
              </div>
              <h4 className="text-2xl font-bold text-white mb-6 relative z-10">Our Advantage</h4>
              <div className="space-y-6 relative z-10">
                <div className="bg-slate-950/50 p-6 rounded-2xl border border-slate-800">
                  <h5 className="text-blue-400 font-bold mb-2">After-Sales Service (SAV)</h5>
                  <p className="text-sm text-slate-400">Our biggest strength. We provide ongoing maintenance, technical support, and staff training after every installation.</p>
                </div>
                <div className="bg-slate-950/50 p-6 rounded-2xl border border-slate-800">
                  <h5 className="text-blue-400 font-bold mb-2">Technical Team</h5>
                  <p className="text-sm text-slate-400">Qualified engineers and technicians capable of handling the most complex integration projects.</p>
                </div>
                <div className="bg-slate-950/50 p-6 rounded-2xl border border-slate-800">
                  <h5 className="text-blue-400 font-bold mb-2">B2B Focus</h5>
                  <p className="text-sm text-slate-400">Specialized solutions for government projects, large institutions, and private enterprises.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-blue-900/20 to-indigo-900/20 border border-blue-500/20 rounded-[3rem] p-8 lg:p-20 text-center">
            <h2 className="text-3xl lg:text-5xl font-bold text-white mb-8">About NGT Meziani</h2>
            <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed mb-12">
              NGT Meziani is a leading Algerian company specializing in advanced security systems and IT infrastructure solutions. With over 20 years of experience, we provide complete services including design, installation, and maintenance of surveillance systems, access control, fire detection, and network solutions.
            </p>
            <div className="flex flex-wrap justify-center gap-8">
              <div className="flex items-center space-x-2">
                <MapPin className="text-blue-500" />
                <span className="text-white font-medium">Algiers & Biskra, Algeria</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="text-blue-500" />
                <span className="text-white font-medium">Founded ~2000</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="text-blue-500" />
                <span className="text-white font-medium">EURL Private Company</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-sm font-bold text-blue-500 uppercase tracking-[0.3em] mb-4">Contact Us</h2>
              <h3 className="text-3xl lg:text-5xl font-bold text-white mb-8">Ready to Secure Your Future?</h3>
              <p className="text-slate-400 mb-12">
                Get in touch with our experts for a professional study of your project. We provide customized quotes adapted to your specific requirements.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-600/20 p-4 rounded-full">
                    <Phone className="text-blue-500" />
                  </div>
                  <div>
                    <div className="text-slate-400 text-sm">Call Us</div>
                    <div className="text-white font-bold text-lg">+213 (0) 21 XX XX XX</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-600/20 p-4 rounded-full">
                    <Mail className="text-blue-500" />
                  </div>
                  <div>
                    <div className="text-slate-400 text-sm">Email Us</div>
                    <div className="text-white font-bold text-lg">contact@ngtmeziani.dz</div>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-600/20 p-4 rounded-full">
                    <MapPin className="text-blue-500" />
                  </div>
                  <div>
                    <div className="text-slate-400 text-sm">Visit Us</div>
                    <div className="text-white font-bold text-lg">Algiers & Biskra, Algeria</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 border border-slate-800 p-8 rounded-3xl">
              <form className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">Full Name</label>
                    <input type="text" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:border-blue-500 outline-none transition-colors" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-400">Company</label>
                    <input type="text" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:border-blue-500 outline-none transition-colors" placeholder="Your Business" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">Email Address</label>
                  <input type="email" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:border-blue-500 outline-none transition-colors" placeholder="john@company.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">Service Required</label>
                  <select className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:border-blue-500 outline-none transition-colors appearance-none">
                    <option>Security Systems (CCTV, Access Control)</option>
                    <option>IT & Network Infrastructure</option>
                    <option>Fire Detection & Safety</option>
                    <option>Smart Building / Automation</option>
                    <option>Maintenance / SAV</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">Message</label>
                  <textarea rows={4} className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-white focus:border-blue-500 outline-none transition-colors" placeholder="Tell us about your project..."></textarea>
                </div>
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg shadow-blue-900/20">
                  Send Request
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <div className="flex flex-col mb-6">
                <span className="text-2xl font-bold tracking-tighter text-white">
                  NGT <span className="text-blue-500">MEZIANI</span>
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-slate-400 font-medium leading-none">
                  New Génération Technologie
                </span>
              </div>
              <p className="text-slate-400 max-w-md mb-8">
                Leading integrator of security and IT solutions in Algeria. We provide innovative technology to secure businesses, institutions, and infrastructure.
              </p>
              <div className="flex space-x-4">
                {/* Social icons could go here */}
              </div>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6">Quick Links</h4>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-blue-500 transition-colors">Home</a></li>
                <li><a href="#services" className="hover:text-blue-500 transition-colors">Services</a></li>
                <li><a href="#why-us" className="hover:text-blue-500 transition-colors">Why Choose Us</a></li>
                <li><a href="#about" className="hover:text-blue-500 transition-colors">About Us</a></li>
                <li><a href="#contact" className="hover:text-blue-500 transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Services</h4>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><a href="#services" className="hover:text-blue-500 transition-colors">Video Surveillance</a></li>
                <li><a href="#services" className="hover:text-blue-500 transition-colors">Access Control</a></li>
                <li><a href="#services" className="hover:text-blue-500 transition-colors">IT Infrastructure</a></li>
                <li><a href="#services" className="hover:text-blue-500 transition-colors">Fire Detection</a></li>
                <li><a href="#services" className="hover:text-blue-500 transition-colors">Cybersecurity</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-900 pt-10 flex flex-col md:flex-row justify-between items-center text-slate-500 text-xs">
            <p>© {new Date().getFullYear()} NGT Meziani (New Génération Technologie). All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-slate-300">Privacy Policy</a>
              <a href="#" className="hover:text-slate-300">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
