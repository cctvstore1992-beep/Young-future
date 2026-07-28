import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-2">Contact Us</h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">Get in Touch Today</h3>
          <p className="text-lg text-slate-600">
            Need a repair, installation, or AMC service? Reach out to us for a free quote or to book a technician. We're here to help!
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 bg-slate-50 rounded-3xl overflow-hidden border border-slate-100 shadow-sm">
          {/* Contact Information */}
          <div className="lg:col-span-2 bg-slate-900 text-white p-10 lg:p-12">
            <h4 className="text-2xl font-bold mb-8">Contact Information</h4>
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-full shrink-0">
                  <MapPin className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <h5 className="font-semibold text-lg mb-1">Our Location</h5>
                  <p className="text-slate-300 leading-relaxed">
                    H-301 Main Road Saboli Mandoli<br />
                    Near Saraswati School, Delhi-110093
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-full shrink-0">
                  <Phone className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <h5 className="font-semibold text-lg mb-1">Call Us</h5>
                  <a href="tel:+919717558878" className="text-slate-300 hover:text-white transition-colors block">
                    +91 97175 58878
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-full shrink-0">
                  <Mail className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <h5 className="font-semibold text-lg mb-1">Email Us</h5>
                  <a href="mailto:cctvstore1992@gmail.com" className="text-slate-300 hover:text-white transition-colors">
                    cctvstore1992@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-white/10 p-3 rounded-full shrink-0">
                  <Clock className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <h5 className="font-semibold text-lg mb-1">Working Hours</h5>
                  <p className="text-slate-300">
                    Mon - Sat: 9:00 AM - 8:00 PM<br />
                    Sunday: Closed
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-3 p-10 lg:p-12">
            <h4 className="text-2xl font-bold text-slate-900 mb-8">Send us a Message</h4>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-slate-700">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-medium text-slate-700">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white"
                    placeholder="+91 97175 58878"
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label htmlFor="service" className="text-sm font-medium text-slate-700">Service Required</label>
                <select 
                  id="service" 
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white text-slate-700"
                >
                  <option value="">Select a service...</option>
                  <option value="ro-install">RO Installation</option>
                  <option value="ro-repair">RO Repair / AMC</option>
                  <option value="cctv">CCTV Installation / Repair</option>
                  <option value="electrical">Electrical Work</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-slate-700">Your Message</label>
                <textarea 
                  id="message" 
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all bg-white resize-none"
                  placeholder="How can we help you today?"
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold text-lg transition-all shadow-sm"
              >
                Send Request
                <Send className="h-5 w-5" />
              </button>
              <p className="text-center text-sm text-slate-500">
                We will get back to you within 2-4 working hours.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
