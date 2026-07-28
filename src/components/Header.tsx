import { Phone, Menu, X, Shield, Droplets, Zap } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 w-full bg-white shadow-sm z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center gap-2">
            <div className="flex bg-blue-600 p-2 rounded-lg text-white">
              <Droplets className="h-5 w-5" />
              <Shield className="h-5 w-5 -ml-2 text-blue-200" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-gray-900 block leading-none">
                Young Future
              </span>
              <span className="text-sm font-semibold text-blue-600 tracking-wider uppercase">
                Services
              </span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Home</a>
            <a href="#services" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Services</a>
            <a href="#why-us" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Why Choose Us</a>
            <a href="#contact" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Contact</a>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a href="tel:+919717558878" className="flex items-center gap-2 text-gray-700 font-semibold hover:text-blue-600 transition-colors">
              <div className="bg-blue-100 p-2 rounded-full">
                <Phone className="h-4 w-4 text-blue-600" />
              </div>
              <span>Call Us Now</span>
            </a>
            <a href="#contact" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full font-medium transition-all shadow-sm hover:shadow">
              Get a Quote
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-100 shadow-lg">
          <div className="px-4 pt-2 pb-6 space-y-2">
            <a onClick={() => setIsMenuOpen(false)} href="#home" className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50">Home</a>
            <a onClick={() => setIsMenuOpen(false)} href="#services" className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50">Services</a>
            <a onClick={() => setIsMenuOpen(false)} href="#why-us" className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50">Why Choose Us</a>
            <a onClick={() => setIsMenuOpen(false)} href="#contact" className="block px-3 py-3 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50">Contact</a>
            <div className="mt-4 pt-4 border-t border-gray-100">
              <a href="tel:+919717558878" className="flex items-center justify-center gap-2 w-full bg-blue-50 text-blue-700 px-4 py-3 rounded-md font-medium mb-3">
                <Phone className="h-5 w-5" /> Call Us Now
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
