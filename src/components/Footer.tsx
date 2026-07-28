import { Shield, Droplets } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="flex bg-blue-600 p-2 rounded-lg text-white">
                <Droplets className="h-5 w-5" />
                <Shield className="h-5 w-5 -ml-2 text-blue-200" />
              </div>
              <div>
                <span className="text-xl font-bold tracking-tight text-white block leading-none">
                  Young Future
                </span>
                <span className="text-sm font-semibold text-blue-500 tracking-wider uppercase">
                  Services
                </span>
              </div>
            </div>
            <p className="max-w-md text-slate-400 leading-relaxed">
              Your trusted partner for RO Water Purifier, CCTV Security Systems, and Electrical Services. Providing reliable solutions for homes, offices, and commercial properties.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="hover:text-blue-400 transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Our Services</a></li>
              <li><a href="#why-us" className="hover:text-blue-400 transition-colors">Why Choose Us</a></li>
              <li><a href="#contact" className="hover:text-blue-400 transition-colors">Contact Us</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6">Services</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="hover:text-blue-400 transition-colors">RO Water Purifiers</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">CCTV Security</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Electrical Works</a></li>
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Annual Maintenance</a></li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
          <p>&copy; {new Date().getFullYear()} Young Future Services. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
