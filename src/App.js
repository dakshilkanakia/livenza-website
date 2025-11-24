import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, MapPin, ChevronDown, Wifi, Home, Lock, Blinds, Smartphone, Clock, Shield } from 'lucide-react';
import livenzaLogo from './images/Livenza Logo.PNG';


function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'products', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const products = {
    switches: [
      { name: "Touch Panel Switch", description: "Elegant glass touch controls with voice integration" },
      { name: "Scene Control Panel", description: "Control multiple devices with single touch" },
      { name: "Dimmer Switch", description: "Smooth lighting control with app support" },
      { name: "Smart Socket", description: "Remote controlled power outlets" },
      { name: "Thermostat Control", description: "Intelligent temperature management" },
    ],
    locks: [
      { name: "Fingerprint Door Lock", description: "Biometric security with keypad backup" },
      { name: "Smart Deadbolt", description: "Keyless entry with mobile access" },
      { name: "Video Door Lock", description: "Built-in camera for visitor verification" },
      { name: "Handle Lock Set", description: "Elegant design with smart features" },
      { name: "Cylinder Lock", description: "Retrofit solution for existing doors" },
    ],
    curtains: [
      { name: "Smart Curtain Motor", description: "Quiet automation for any curtain" },
      { name: "Roller Blind Motor", description: "Precision control for roller blinds" },
      { name: "Remote Control System", description: "Wireless control with scheduling" },
      { name: "Voice Controlled Drapes", description: "Alexa & Google Assistant compatible" },
    ]
  };

  const features = [
    { icon: <Smartphone className="w-8 h-8" />, title: "App Control", description: "Control everything from your smartphone" },
    { icon: <Wifi className="w-8 h-8" />, title: "Voice Integration", description: "Works with Alexa & Google Assistant" },
    { icon: <Clock className="w-8 h-8" />, title: "Scheduling", description: "Automate your home routines" },
    { icon: <Shield className="w-8 h-8" />, title: "Secure", description: "Bank-grade encryption" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-gray-900/95 backdrop-blur-md shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => scrollToSection('home')}>
              <div className="w-12 h-12 flex items-center justify-center">
  <img src={livenzaLogo} alt="Livenza Logo" className="w-12 h-12 object-contain" />
</div>
              <div>
                <div className="text-xl font-bold text-white">LIVENZA</div>
                <div className="text-xs text-teal-400 tracking-wider">AUTOMATION</div>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'products', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize font-medium transition-all duration-300 hover:text-teal-400 ${
                    activeSection === item ? 'text-teal-400' : 'text-gray-300'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-3 bg-gray-800/95 backdrop-blur-md rounded-lg mt-2 mb-4">
              {['home', 'about', 'products', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left px-4 py-2 capitalize hover:bg-teal-500/20 hover:text-teal-400 transition-colors"
                >
                  {item}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute w-96 h-96 bg-teal-500/20 rounded-full blur-3xl animate-pulse top-20 left-10"></div>
          <div className="absolute w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse bottom-20 right-10 animation-delay-2000"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/50 to-gray-900"></div>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-20">
          <div className="animate-fade-in-up">
            <div className="inline-block mb-6">
              <div className="w-32 h-32 flex items-center justify-center mx-auto transform hover:scale-105 transition-transform duration-300">
  <img src={livenzaLogo} alt="Livenza Automation" className="w-32 h-32 object-contain drop-shadow-2xl" />
</div>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-teal-400 via-teal-300 to-blue-400 bg-clip-text text-transparent animate-gradient">
              LIVENZA AUTOMATION
            </h1>
            
            <p className="text-xl sm:text-2xl text-gray-300 mb-4 font-light">
              Smart Home Automation
            </p>
            
            <p className="text-lg text-gray-400 mb-8 max-w-2xl mx-auto">
              Lighting, Curtains, Home Appliances<br/>
              Voice & App Control (Alexa, Google Assistant)
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button 
                onClick={() => scrollToSection('products')}
                className="px-8 py-4 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-semibold rounded-lg shadow-lg shadow-teal-500/50 transform hover:scale-105 transition-all duration-300"
              >
                Explore Products
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="px-8 py-4 bg-transparent border-2 border-teal-400 text-teal-400 hover:bg-teal-400 hover:text-white font-semibold rounded-lg transform hover:scale-105 transition-all duration-300"
              >
                Get a Demo
              </button>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
            <ChevronDown className="w-8 h-8 text-teal-400" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent">
              Why Choose Livenza?
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Transform your home into a smart, connected space with our cutting-edge automation solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl border border-gray-700 hover:border-teal-500 transform hover:-translate-y-2 transition-all duration-300 hover:shadow-xl hover:shadow-teal-500/20"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-teal-500/50">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2 text-white">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 px-4 bg-gradient-to-b from-gray-900 to-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent">
              Our Products
            </h2>
            <p className="text-gray-400 text-lg">
              Premium smart home solutions for modern living
            </p>
          </div>

          {/* Smart Switches */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center shadow-lg shadow-teal-500/50">
                <Wifi className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-white">Smart Switches</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.switches.map((product, index) => (
                <div
                  key={index}
                  className="group bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700 hover:border-teal-500 transform hover:-translate-y-2 transition-all duration-300 hover:shadow-xl hover:shadow-teal-500/20 cursor-pointer"
                >
                  <div className="w-full h-48 bg-gradient-to-br from-gray-700 to-gray-800 rounded-lg mb-4 flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-300">
                    <Wifi className="w-20 h-20 text-teal-400/40" />
                  </div>
                  <h4 className="text-xl font-semibold mb-2 text-white group-hover:text-teal-400 transition-colors">
                    {product.name}
                  </h4>
                  <p className="text-gray-400 text-sm mb-4">{product.description}</p>
                  <button 
                    onClick={() => scrollToSection('contact')}
                    className="text-teal-400 font-medium hover:text-teal-300 transition-colors"
                  >
                    Contact for Price →
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Smart Door Locks */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center shadow-lg shadow-teal-500/50">
                <Lock className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-white">Smart Door Locks</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.locks.map((product, index) => (
                <div
                  key={index}
                  className="group bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700 hover:border-teal-500 transform hover:-translate-y-2 transition-all duration-300 hover:shadow-xl hover:shadow-teal-500/20 cursor-pointer"
                >
                  <div className="w-full h-48 bg-gradient-to-br from-gray-700 to-gray-800 rounded-lg mb-4 flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-300">
                    <Lock className="w-20 h-20 text-teal-400/40" />
                  </div>
                  <h4 className="text-xl font-semibold mb-2 text-white group-hover:text-teal-400 transition-colors">
                    {product.name}
                  </h4>
                  <p className="text-gray-400 text-sm mb-4">{product.description}</p>
                  <button 
                    onClick={() => scrollToSection('contact')}
                    className="text-teal-400 font-medium hover:text-teal-300 transition-colors"
                  >
                    Contact for Price →
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Smart Curtains */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center shadow-lg shadow-teal-500/50">
                <Blinds className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-3xl font-bold text-white">Smart Curtains</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.curtains.map((product, index) => (
                <div
                  key={index}
                  className="group bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-6 border border-gray-700 hover:border-teal-500 transform hover:-translate-y-2 transition-all duration-300 hover:shadow-xl hover:shadow-teal-500/20 cursor-pointer"
                >
                  <div className="w-full h-48 bg-gradient-to-br from-gray-700 to-gray-800 rounded-lg mb-4 flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-300">
                    <Blinds className="w-20 h-20 text-teal-400/40" />
                  </div>
                  <h4 className="text-xl font-semibold mb-2 text-white group-hover:text-teal-400 transition-colors">
                    {product.name}
                  </h4>
                  <p className="text-gray-400 text-sm mb-4">{product.description}</p>
                  <button 
                    onClick={() => scrollToSection('contact')}
                    className="text-teal-400 font-medium hover:text-teal-300 transition-colors"
                  >
                    Contact for Price →
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gradient-to-b from-gray-800 to-gray-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent">
              Get In Touch
            </h2>
            <p className="text-gray-400 text-lg">
              Ready to transform your home? Contact us for a demo and installation
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl border border-gray-700 hover:border-teal-500 transition-all duration-300">
                <h3 className="text-2xl font-bold mb-6 text-white">Contact Information</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg shadow-teal-500/50">
                      <Phone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm mb-1">Call Us</p>
                      <p className="text-white font-semibold">Ritesh Kanakia: +91 81693 36355</p>
                      <p className="text-white font-semibold">Hiloni Shah: +91 90290 32789</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg shadow-teal-500/50">
                      <Mail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm mb-1">Email</p>
                      <p className="text-white font-semibold">ritesh@vijtech.com</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg shadow-teal-500/50">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm mb-1">Location</p>
                      <p className="text-white font-semibold">
                        Prestige Industrial Estate,<br/>
                        Marve Road, Malad (W),<br/>
                        Mumbai - 400 064
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-8 border-t border-gray-700">
                  <p className="text-gray-400 text-sm mb-3">Follow Us</p>
                  <div className="flex gap-4">
                    <a 
                      href="https://www.instagram.com/livenza_automation" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-teal-400 hover:text-teal-300 transition-colors font-medium"
                    >
                      @livenza_automation
                    </a>
                  </div>
                  <div className="mt-3">
                    <a 
                      href="https://www.vijtech.com" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-teal-400 hover:text-teal-300 transition-colors font-medium"
                    >
                      www.vijtech.com
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 rounded-xl border border-gray-700">
              <h3 className="text-2xl font-bold mb-6 text-white">Request a Demo</h3>
              <form className="space-y-6">
                <div>
                  <label className="block text-gray-400 text-sm mb-2">Name *</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:border-teal-500 focus:outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 text-sm mb-2">Phone *</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:border-teal-500 focus:outline-none transition-colors"
                    placeholder="Your phone number"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 text-sm mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:border-teal-500 focus:outline-none transition-colors"
                    placeholder="Your email"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 text-sm mb-2">Message</label>
                  <textarea
                    rows="4"
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:border-teal-500 focus:outline-none transition-colors resize-none"
                    placeholder="Tell us about your requirements..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full px-8 py-4 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-semibold rounded-lg shadow-lg shadow-teal-500/50 transform hover:scale-105 transition-all duration-300"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 py-8 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="w-10 h-10 flex items-center justify-center">
  <img src={livenzaLogo} alt="Livenza Logo" className="w-10 h-10 object-contain" />
</div>
            <div>
              <div className="text-lg font-bold text-white">LIVENZA</div>
              <div className="text-xs text-teal-400 tracking-wider">AUTOMATION</div>
            </div>
          </div>
          <p className="text-gray-400 text-sm">
            © 2024 Livenza Automation. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
