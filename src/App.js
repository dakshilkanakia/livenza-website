import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, MapPin, ChevronDown, Wifi, Home, Lock, Blinds, Smartphone, Clock, Shield, Lightbulb, Tv, Fan, DoorClosed, Power, AirVent } from 'lucide-react';
import emailjs from '@emailjs/browser';
import livenzaLogo from './images/Livenza Logo.PNG';
import demoRoom from './images/demo.png';
import demoRoomCurtainsClosed from './images/demo_curtain_closed.png';
import doorLockImage from './images/door_lock_2.jpeg';
import doorLockImage3 from './images/door_lock_3.jpeg';
import switchImage1 from './images/switch_1.png';
import switchImage2 from './images/switch_2.jpg';
import switchImage3 from './images/switch_3.png';
import switchImage4 from './images/switch_4.webp';
import switchImage5 from './images/switch_5.webp';


function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollY, setScrollY] = useState(0);
  
  // Interactive Demo state
  const [demoControls, setDemoControls] = useState({
    tableLamp: false,
    floorLamp: false,
    ac: false,
    curtains: false,
    door: true, // locked by default
  });
  
  // Form state
  const [formData, setFormData] = useState({
    from_name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [formStatus, setFormStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      setScrollY(window.scrollY);
      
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

  // Toggle demo controls
  const toggleControl = (controlName) => {
    setDemoControls(prev => ({
      ...prev,
      [controlName]: !prev[controlName]
    }));
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus({ type: 'sending', message: 'Sending...' });

    // Replace these with your actual EmailJS credentials
    const SERVICE_ID = 'service_pgj1aml';
    const TEMPLATE_ID = 'template_sa48x9l';
    const PUBLIC_KEY = 'q9-hbzFfG_zAO0X6y';

    emailjs.send(SERVICE_ID, TEMPLATE_ID, formData, PUBLIC_KEY)
      .then((response) => {
        console.log('SUCCESS!', response.status, response.text);
        setFormStatus({ 
          type: 'success', 
          message: 'Message sent successfully! We\'ll contact you soon.' 
        });
        // Reset form
        setFormData({
          from_name: '',
          phone: '',
          email: '',
          message: ''
        });
        // Clear success message after 5 seconds
        setTimeout(() => {
          setFormStatus({ type: '', message: '' });
        }, 5000);
      })
      .catch((error) => {
        console.error('FAILED...', error);
        setFormStatus({ 
          type: 'error', 
          message: 'Failed to send message. Please try again or call us directly.' 
        });
        // Clear error message after 5 seconds
        setTimeout(() => {
          setFormStatus({ type: '', message: '' });
        }, 5000);
      });
  };

  const products = {
    switches: [
      { name: "Touch Panel Switch", description: "Elegant glass touch controls with voice integration" },
      { name: "Scene Control Panel", description: "Control multiple devices with single touch" },
      { name: "Dimmer Switch", description: "Smooth lighting control with app support" },
      { name: "Smart Switch", description: "Elegant design with smart features" },
      { name: "Thermostat Control", description: "Intelligent temperature management" },
    ],
    locks: [
  { name: "Fingerprint Door Lock", description: "Biometric security with keypad backup" },
  // { name: "Smart Deadbolt", description: "Keyless entry with mobile access" },
  { name: "Video Door Lock", description: "Built-in camera for visitor verification" },
  // { name: "Handle Lock Set", description: "Elegant design with smart features" },
  // { name: "Cylinder Lock", description: "Retrofit solution for existing doors" },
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
            <div className="flex items-center cursor-pointer" onClick={() => scrollToSection('home')}>
              <img
                src={livenzaLogo}
                alt="Livenza Logo"
                className="w-12 h-12 object-contain rounded-lg shadow-md mr-3 bg-white/5 p-1"
              />
              <div>
                <div className="text-lg font-bold text-white">LIVENZA</div>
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
        {/* Background Image with Parallax */}
        <div className="absolute inset-0" style={{ transform: `translateY(${scrollY * 0.5}px)` }}>
          <img 
            src="https://images.unsplash.com/photo-1600210492493-0946911123ea?w=1920&q=80" 
            alt="Smart Home Interior"
            className="w-full h-full object-cover scale-110"
          />
          {/* Dark overlay for contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-gray-900/85 via-gray-900/80 to-gray-900/95"></div>
          
          {/* Animated glowing lights effect */}
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-teal-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-blue-500/15 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
          
          {/* Tech grid overlay */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'linear-gradient(rgba(27, 154, 170, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(27, 154, 170, 0.3) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }}></div>
          
          {/* Floating particles */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="particle particle-1"></div>
            <div className="particle particle-2"></div>
            <div className="particle particle-3"></div>
            <div className="particle particle-4"></div>
            <div className="particle particle-5"></div>
            <div className="particle particle-6"></div>
          </div>
        </div>

        {/* Hero Content */}
          <div className="relative z-10 text-center px-4 max-w-5xl mx-auto pt-20">
            <div className="animate-fade-in-up">
              <div className="inline-block mb-6">
                <img
            src={livenzaLogo}
            alt="Livenza Logo"
            className="w-32 h-32 object-contain rounded-2xl shadow-2xl shadow-teal-500/50 mx-auto transform hover:scale-105 transition-transform duration-300 bg-white/5 p-2"
                />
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
            {/* <ChevronDown className="w-8 h-8 text-teal-400" /> */}
          </div>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-gray-900 to-gray-800 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent">
              Experience Smart Living
            </h2>
            <p className="text-gray-400 text-lg">
              Try our interactive demo - Control your home with a tap
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Bedroom Visual */}
            <div className="lg:col-span-2 relative">
              <div className="relative rounded-2xl overflow-hidden border-2 border-gray-700 shadow-2xl">
                {/* Base room image - swaps based on curtains state */}
<img 
  src={demoControls.curtains ? demoRoomCurtainsClosed : demoRoom}
  alt="Smart Bedroom"
  className="w-full h-auto transition-opacity duration-700 ease-in-out"
  key={demoControls.curtains ? 'closed' : 'open'}
/>

                {/* TABLE LAMP Glow Effect - DIMMED, realistic downward lighting */}
{demoControls.tableLamp && (
  <>
    {/* Core - very dim (inside lampshade) */}
    <div className="absolute top-[50%] left-[55%] w-12 h-12 bg-amber-300/15 rounded-full blur-md pointer-events-none"></div>
    
    {/* Inner glow - dimmed, starts below lamp */}
    <div className="absolute top-[51%] left-[54%] w-28 h-40 bg-amber-400/35 rounded-full blur-lg pointer-events-none" style={{ transform: 'scaleY(1.4)' }}>
      <div className="animate-pulse" style={{ animationDuration: '3s' }}></div>
    </div>
    
    {/* Mid glow - subtle downward spread */}
    <div className="absolute top-[52%] left-[52%] w-40 h-56 bg-yellow-300/25 rounded-full blur-xl pointer-events-none" style={{ transform: 'scaleY(1.6) translateY(10%)' }}>
      <div className="animate-pulse" style={{ animationDuration: '4s', animationDelay: '0.5s' }}></div>
    </div>
    
    {/* Outer ambient - soft downward cone */}
    <div className="absolute top-[54%] left-[50%] w-56 h-72 bg-yellow-200/15 rounded-full blur-2xl pointer-events-none" style={{ transform: 'scaleY(1.8) translateY(15%)' }}>
      <div className="animate-pulse" style={{ animationDuration: '5s', animationDelay: '1s' }}></div>
    </div>
    
    {/* Very soft floor glow */}
    <div className="absolute top-[56%] left-[48%] w-64 h-80 bg-amber-100/8 rounded-full blur-3xl pointer-events-none" style={{ transform: 'scaleY(2) translateY(20%)' }}></div>
  </>
)}

{/* FLOOR LAMP Glow Effect - DIMMED, realistic downward cone */}
{demoControls.floorLamp && (
  <>
    {/* Core - very dim (inside lampshade) */}
    <div className="absolute top-[33%] left-[90%] w-14 h-14 bg-amber-300/15 rounded-full blur-md pointer-events-none"></div>
    
    {/* Inner glow - dimmed, starts below lamp */}
    <div className="absolute top-[28%] left-[75%] w-36 h-48 bg-amber-400/30 rounded-full blur-lg pointer-events-none" style={{ transform: 'scaleY(1.5) scaleX(1.2)' }}>
      <div className="animate-pulse" style={{ animationDuration: '3.5s' }}></div>
    </div>
    
    {/* Mid glow - subtle downward spread */}
    <div className="absolute top-[30%] left-[72%] w-56 h-72 bg-yellow-300/22 rounded-full blur-xl pointer-events-none" style={{ transform: 'scaleY(1.7) scaleX(1.3) translateY(10%)' }}>
      <div className="animate-pulse" style={{ animationDuration: '4.5s', animationDelay: '0.7s' }}></div>
    </div>
    
    {/* Outer ambient - soft downward cone */}
    <div className="absolute top-[33%] left-[68%] w-80 h-96 bg-yellow-200/15 rounded-full blur-2xl pointer-events-none" style={{ transform: 'scaleY(2) scaleX(1.4) translateY(15%)' }}>
      <div className="animate-pulse" style={{ animationDuration: '5.5s', animationDelay: '1.2s' }}></div>
    </div>
    
    {/* Very soft floor glow */}
    <div className="absolute top-[37%] left-[64%] w-96 h-[30rem] bg-amber-100/6 rounded-full blur-3xl pointer-events-none" style={{ transform: 'scaleY(2.2) scaleX(1.5) translateY(20%)' }}></div>
  </>
)}


{/* AC UNIT Indicator - Top right corner where AC is visible */}
{demoControls.ac && (
  <div className="absolute top-[23%] right-[11%] pointer-events-none">
    <div className="relative flex flex-col items-center" style={{ transform: 'rotate(-11deg)' }}>
      {/* Cool air effect - brighter */}
      <div className="w-20 h-2 bg-blue-300/60 blur-sm animate-pulse"></div>
      <div className="w-24 h-2 bg-blue-200/50 blur-md mt-1"></div>
      <div className="w-28 h-2 bg-blue-100/40 blur-lg mt-1"></div>
      
      {/* Additional airflow streams - brighter */}
      <div className="w-32 h-2 bg-blue-100/30 blur-lg mt-1"></div>
      <div className="w-36 h-2 bg-blue-50/25 blur-xl mt-1"></div>
      <div className="w-40 h-2 bg-blue-50/18 blur-xl mt-1"></div>
      <div className="w-44 h-2 bg-blue-50/12 blur-2xl mt-1"></div>
      
      {/* Running indicator */}
      <div className="absolute -top-4 -right-2 w-3 h-3 bg-green-400 rounded-full animate-pulse shadow-lg shadow-green-400/50"></div>
    </div>
  </div>
)}

                {/* DOOR LOCK INDICATOR - Bottom left */}
                <div className="absolute bottom-4 left-4 bg-gray-900/80 backdrop-blur-sm px-4 py-2 rounded-lg border-2 transition-all duration-300"
                  style={{
                    borderColor: demoControls.door ? '#10b981' : '#ef4444'
                  }}
                >
                  <div className="flex items-center gap-2">
                    <Lock className={`w-5 h-5 ${demoControls.door ? 'text-green-400' : 'text-red-400'}`} />
                    <span className={`text-sm font-medium ${demoControls.door ? 'text-green-400' : 'text-red-400'}`}>
                      {demoControls.door ? 'SECURED' : 'UNLOCKED'}
                    </span>
                  </div>
                </div>

                {/* Status Badge */}
                <div className="absolute top-4 right-4 bg-gray-900/80 backdrop-blur-sm px-4 py-2 rounded-lg border border-teal-500/50">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-teal-400 rounded-full animate-pulse"></div>
                    <span className="text-teal-400 text-sm font-medium">Live Demo</span>
                  </div>
                </div>
              </div>

              {/* Helper text */}
              <p className="text-center text-gray-500 text-sm mt-4">
                👆 Click the controls to see your bedroom transform
              </p>
            </div>

            {/* Control Panel */}
            <div className="lg:col-span-1">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border border-gray-700 sticky top-24">
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                  <Power className="w-5 h-5 text-teal-400" />
                  Smart Controls
                </h3>

                <div className="grid grid-cols-2 gap-4">                 
                  {/* Table Lamp */}
                  <button
                    onClick={() => toggleControl('tableLamp')}
                    className={`p-4 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 ${
                      demoControls.tableLamp
                        ? 'bg-teal-500/20 border-teal-500 shadow-lg shadow-teal-500/50'
                        : 'bg-gray-800 border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    <Lightbulb className={`w-8 h-8 mx-auto mb-2 ${
                      demoControls.tableLamp ? 'text-amber-400' : 'text-gray-400'
                    }`} />
                    <p className="text-sm text-white font-medium">Table Lamp</p>
                    <p className="text-xs text-gray-400 mt-1">
                      {demoControls.tableLamp ? 'ON' : 'OFF'}
                    </p>
                  </button>

                  {/* Floor Lamp */}
                  <button
                    onClick={() => toggleControl('floorLamp')}
                    className={`p-4 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 ${
                      demoControls.floorLamp
                        ? 'bg-teal-500/20 border-teal-500 shadow-lg shadow-teal-500/50'
                        : 'bg-gray-800 border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    <Lightbulb className={`w-8 h-8 mx-auto mb-2 ${
                      demoControls.floorLamp ? 'text-amber-400' : 'text-gray-400'
                    }`} />
                    <p className="text-sm text-white font-medium">Floor Lamp</p>
                    <p className="text-xs text-gray-400 mt-1">
                      {demoControls.floorLamp ? 'ON' : 'OFF'}
                    </p>
                  </button>

                  {/* Curtains */}
<button
  onClick={() => toggleControl('curtains')}
  className={`p-4 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 ${
    demoControls.curtains
      ? 'bg-gray-800 border-gray-700 hover:border-gray-600'
      : 'bg-teal-500/20 border-teal-500 shadow-lg shadow-teal-500/50'
  }`}
>
  <Blinds className={`w-8 h-8 mx-auto mb-2 ${
    demoControls.curtains ? 'text-gray-400' : 'text-teal-400'
  }`} />
  <p className="text-sm text-white font-medium">Curtains</p>
  <p className="text-xs text-gray-400 mt-1">
    {demoControls.curtains ? 'CLOSED' : 'OPEN'}
  </p>
</button>

                  {/* AC Unit */}
                  <button
                    onClick={() => toggleControl('ac')}
                    className={`p-4 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 ${
                      demoControls.ac
                        ? 'bg-teal-500/20 border-teal-500 shadow-lg shadow-teal-500/50'
                        : 'bg-gray-800 border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    <AirVent className={`w-8 h-8 mx-auto mb-2 ${
                      demoControls.ac ? 'text-blue-400' : 'text-gray-400'
                    }`} />
                    <p className="text-sm text-white font-medium">Air Conditioner</p>
                    <p className="text-xs text-gray-400 mt-1">
                      {demoControls.ac ? 'ON' : 'OFF'}
                    </p>
                  </button>

                  {/* Door Lock */}
                  <button
                    onClick={() => toggleControl('door')}
                    className={`p-4 rounded-xl border-2 transition-all duration-300 transform hover:scale-105 ${
                      demoControls.door
                        ? 'bg-teal-500/20 border-teal-500 shadow-lg shadow-teal-500/50'
                        : 'bg-gray-800 border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    <DoorClosed className={`w-8 h-8 mx-auto mb-2 ${
                      demoControls.door ? 'text-green-400' : 'text-red-400'
                    }`} />
                    <p className="text-sm text-white font-medium">Door Lock</p>
                    <p className="text-xs text-gray-400 mt-1">
                      {demoControls.door ? 'LOCKED' : 'UNLOCKED'}
                    </p>
                  </button>
                </div>

                {/* Reset Button */}
                <button
                  onClick={() => setDemoControls({
                    tableLamp: false,
                    floorLamp: false,
                    curtains: false,
                    ac: false,
                    door: true,
                  })}
                  className="w-full mt-6 px-4 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors duration-300 text-sm font-medium"
                >
                  Reset All
                </button>

                {/* Try it prompt */}
                <div className="mt-6 p-4 bg-teal-500/10 border border-teal-500/30 rounded-lg">
                  <p className="text-teal-300 text-xs text-center">
                    💡 Tip: Turn on all lights and watch the bedroom glow!
                  </p>
                </div>
                  {/* ...existing code... */}
                </div>
              </div>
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
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
    {products.switches.map((product, index) => {
      const switchImages = [switchImage1, switchImage2, switchImage4, switchImage3, switchImage5];
      
      return (
        <div
          key={index}
          className="group bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-8 border border-gray-700 hover:border-teal-500 transform hover:-translate-y-2 transition-all duration-300 hover:shadow-xl hover:shadow-teal-500/20 cursor-pointer"
        >
          <div className="w-full h-96 bg-gradient-to-br from-gray-700 to-gray-800 rounded-lg mb-6 flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-300">
            <img 
              src={switchImages[index]} 
              alt={product.name}
              className="w-full h-full object-cover"
            />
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
      );
    })}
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
  {products.locks.map((product, index) => (
    <div
      key={index}
      className="group bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-8 border border-gray-700 hover:border-teal-500 transform hover:-translate-y-2 transition-all duration-300 hover:shadow-xl hover:shadow-teal-500/20 cursor-pointer"
    >
      <div className="w-full h-110 bg-gradient-to-br from-gray-700 to-gray-800 rounded-lg mb-6 flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform duration-300">
  {index === 0 ? (
    <img 
      src={doorLockImage} 
      alt={product.name}
      className="w-full h-full object-cover"
    />
  ) : index === 1 ? (
    <img 
      src={doorLockImage3} 
      alt={product.name}
      className="w-full h-full object-cover"
    />
  ) : (
    <Lock className="w-32 h-32 text-teal-400/40" />
  )}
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
          {/* <div>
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
          </div> */}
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
              
              {/* Status Messages */}
              {formStatus.message && (
                <div className={`mb-6 p-4 rounded-lg ${
                  formStatus.type === 'success' ? 'bg-green-500/20 border border-green-500 text-green-300' :
                  formStatus.type === 'error' ? 'bg-red-500/20 border border-red-500 text-red-300' :
                  'bg-teal-500/20 border border-teal-500 text-teal-300'
                }`}>
                  {formStatus.message}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-gray-400 text-sm mb-2">Name *</label>
                  <input
                    type="text"
                    name="from_name"
                    value={formData.from_name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:border-teal-500 focus:outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 text-sm mb-2">Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:border-teal-500 focus:outline-none transition-colors"
                    placeholder="Your phone number"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 text-sm mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:border-teal-500 focus:outline-none transition-colors"
                    placeholder="Your email"
                  />
                </div>

                <div>
                  <label className="block text-gray-400 text-sm mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="4"
                    className="w-full px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg text-white focus:border-teal-500 focus:outline-none transition-colors resize-none"
                    placeholder="Tell us about your requirements..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={formStatus.type === 'sending'}
                  className={`w-full px-8 py-4 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 text-white font-semibold rounded-lg shadow-lg shadow-teal-500/50 transform hover:scale-105 transition-all duration-300 ${
                    formStatus.type === 'sending' ? 'opacity-70 cursor-not-allowed' : ''
                  }`}
                >
                  {formStatus.type === 'sending' ? 'Sending...' : 'Send Message'}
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
            <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-teal-600 rounded-lg flex items-center justify-center shadow-lg shadow-teal-500/50">
              <Home className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="text-lg font-bold text-white">LIVENZA</div>
              <div className="text-xs text-teal-400 tracking-wider">AUTOMATION</div>
            </div>
          </div>
          <p className="text-gray-400 text-sm">
            © 2025 Livenza Automation. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;