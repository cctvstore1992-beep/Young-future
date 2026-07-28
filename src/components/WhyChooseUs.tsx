import { Wrench, Clock, Banknote, ShieldCheck, ThumbsUp, HeartHandshake } from 'lucide-react';

const reasons = [
  {
    icon: Wrench,
    title: 'Experienced Technicians',
    description: 'Our team comprises highly trained and certified professionals who know their job inside out.',
  },
  {
    icon: Clock,
    title: 'Fast & Reliable Service',
    description: 'We value your time. Expect prompt responses, timely arrivals, and quick resolutions.',
  },
  {
    icon: Banknote,
    title: 'Affordable Pricing',
    description: 'Premium service does not have to break the bank. We offer transparent and competitive rates.',
  },
  {
    icon: ShieldCheck,
    title: 'Genuine Spare Parts',
    description: 'We use only authentic, high-quality spare parts to ensure the longevity of your equipment.',
  },
  {
    icon: ThumbsUp,
    title: 'Satisfaction Guaranteed',
    description: 'Your satisfaction is our priority. We do not consider a job done until you are completely happy.',
  },
  {
    icon: HeartHandshake,
    title: 'Trusted Local Partner',
    description: 'Serving the community with dedication, honesty, and a commitment to safety and quality.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          <div>
            <h2 className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-2">Why Choose Us?</h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
              The Standard of Excellence in Setup & Maintenance.
            </h3>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Choosing Young Future Services means choosing peace of mind. We take pride in delivering top-tier workmanship across RO, CCTV, and Electrical services. We build long-term relationships with our clients through trust and reliability.
            </p>
            <div className="flex gap-4">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex-1 text-center">
                <div className="text-4xl font-black text-blue-600 mb-2">5+</div>
                <div className="text-slate-600 font-medium">Years Experience</div>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex-1 text-center">
                <div className="text-4xl font-black text-blue-600 mb-2">1k+</div>
                <div className="text-slate-600 font-medium">Happy Clients</div>
              </div>
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-xl border border-white">
            <img src="/src/assets/images/why_us_technician_1785261992748.jpg" alt="Professional Technician" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <div key={idx} className="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-blue-50 w-14 h-14 rounded-xl flex items-center justify-center text-blue-600 mb-6">
                  <Icon className="h-7 w-7" />
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">{reason.title}</h4>
                <p className="text-slate-600 text-sm leading-relaxed">{reason.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
