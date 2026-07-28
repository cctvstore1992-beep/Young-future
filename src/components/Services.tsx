import { Droplets, Cctv, Zap, Check } from 'lucide-react';

const services = [
  {
    title: 'RO Water Purifiers',
    icon: Droplets,
    image: '/src/assets/images/service_ro_1785261944809.jpg',
    description: 'Complete water purification solutions ensuring safe and healthy drinking water for your family and employees.',
    color: 'bg-blue-50 text-blue-600',
    features: [
      'Sales, Installation & Repair',
      'RO AMC & Filter Replacement',
      'Domestic Water Purifiers',
      'Commercial RO Plants',
    ]
  },
  {
    title: 'CCTV Security Systems',
    icon: Cctv,
    image: '/src/assets/images/service_cctv_1785261960372.jpg',
    description: 'Advanced surveillance systems to keep your property, loved ones, and business assets secure 24/7.',
    color: 'bg-indigo-50 text-indigo-600',
    features: [
      'Camera Installation & Maintenance',
      'DVR/NVR System Setup',
      'Remote Mobile Monitoring',
      'Wiring & Troubleshooting',
    ]
  },
  {
    title: 'Electrical Services',
    icon: Zap,
    image: '/src/assets/images/service_electrical_1785261973873.jpg',
    description: 'Safe, reliable, and professional electrical solutions for residential and commercial properties.',
    color: 'bg-amber-50 text-amber-600',
    features: [
      'Home & Office Wiring',
      'Switches, Lights & Fans Fitting',
      'MCB & Panel Installation',
      'General Repair & Maintenance',
    ]
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-2">Our Services</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">Comprehensive Solutions for Your Home & Business</h3>
          <p className="text-lg text-slate-600">
            From crystal clear drinking water to smart security monitoring and safe electrical setups, we provide end-to-end solutions customized to your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div key={index} className="bg-slate-50 rounded-3xl overflow-hidden border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
                <div className="relative h-48 sm:h-56">
                  <img src={service.image} alt={service.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
                  <div className={`absolute bottom-4 left-6 inline-flex p-3 rounded-2xl bg-white shadow-sm text-slate-800`}>
                    <Icon className="h-6 w-6" />
                  </div>
                </div>
                <div className="p-8 flex-1 flex flex-col">
                  <h4 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h4>
                  <p className="text-slate-600 mb-8 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-4 mt-auto">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <div className="mt-1 bg-green-100 p-0.5 rounded-full text-green-600 flex-shrink-0">
                          <Check className="h-3 w-3" strokeWidth={3} />
                        </div>
                        <span className="text-slate-700 font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
