import { ArrowRight, ShieldCheck, Wrench, BadgeCheck } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-900 relative">
      {/* Abstract Background */}
      <div className="absolute inset-0 z-0 opacity-40">
        <div className="absolute inset-0 bg-[url('/src/assets/images/hero_background_1785261921444.jpg')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 to-slate-900/95" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 font-medium text-sm mb-8 backdrop-blur-sm">
            <BadgeCheck className="h-4 w-4" />
            <span>Trusted Local Service Provider</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight mb-6">
            Clean Water, <span className="text-blue-400">Smart Security</span> & Safe Electricals.
          </h1>
          
          <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed">
            Your trusted partner for RO Water Purifiers, CCTV Security Systems, and complete Electrical Services for homes and businesses. Quality workmanship guaranteed.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#services" className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all shadow-lg shadow-blue-900/50">
              Explore Services
              <ArrowRight className="h-5 w-5" />
            </a>
            <a href="#contact" className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm border border-white/20 px-8 py-4 rounded-full font-semibold text-lg transition-all">
              Request a Free Quote
            </a>
          </div>

          <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-10 border-t border-white/10">
            <div className="flex items-center gap-3 text-slate-300">
              <Wrench className="h-6 w-6 text-blue-400" />
              <span className="font-medium">Expert Technicians</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <ShieldCheck className="h-6 w-6 text-blue-400" />
              <span className="font-medium">Genuine Products</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <BadgeCheck className="h-6 w-6 text-blue-400" />
              <span className="font-medium">Guaranteed Satisfaction</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
