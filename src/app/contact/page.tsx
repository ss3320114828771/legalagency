import React from 'react';

export default function ContactPage() {
  const socialPlatforms = [
    { name: 'WhatsApp', color: 'bg-green-600', hover: 'hover:bg-green-500', url: '#' },
    { name: 'YouTube', color: 'bg-red-600', hover: 'hover:bg-red-500', url: '#' },
    { name: 'Facebook', color: 'bg-blue-700', hover: 'hover:bg-blue-600', url: '#' },
    { name: 'Twitter', color: 'bg-sky-500', hover: 'hover:bg-sky-400', url: '#' },
    { name: 'GitHub', color: 'bg-slate-800', hover: 'hover:bg-slate-700', url: '#' },
  ];

  return (
    <main className="min-h-screen bg-slate-900 text-white selection:bg-amber-500">
      {/* Header Section */}
      <section className="pt-20 pb-12 px-6 text-center animate-gradient bg-gradient-to-r from-slate-900 via-blue-900/20 to-slate-900">
        <h1 className="text-5xl md:text-6xl font-black mb-4 tracking-tighter">
          GET IN <span className="text-cyan-400">TOUCH</span>
        </h1>
        <p className="text-slate-400 max-w-xl mx-auto">
          Our legal experts are standing by. Reach out through any of our channels for immediate professional assistance.
        </p>
      </section>

      <div className="container mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Form - Glassmorphism Card */}
          <div className="glass-card p-8 md:p-12 border border-slate-700 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 blur-3xl rounded-full -mr-16 -mt-16"></div>
            
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
              <span className="w-8 h-1 bg-cyan-400 inline-block"></span>
              Send a Secure Message
            </h2>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-widest text-slate-400 font-semibold">Full Name</label>
                  <input type="text" placeholder="John Doe" className="bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-widest text-slate-400 font-semibold">Email Address</label>
                  <input type="email" placeholder="john@example.com" className="bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition" />
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest text-slate-400 font-semibold">Legal Practice Area</label>
                <select className="bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition appearance-none">
                  <option>Corporate Law</option>
                  <option>Criminal Defense</option>
                  <option>Family Law</option>
                  <option>Intellectual Property</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest text-slate-400 font-semibold">Your Message</label>
                <textarea rows={4} placeholder="Briefly describe your situation..." className="bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition"></textarea>
              </div>

              <button className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-cyan-900/20 transform transition active:scale-95">
                Dispatch Request
              </button>
            </form>
          </div>

          {/* Socials & Directions */}
          <div className="flex flex-col justify-between space-y-12">
            
            {/* Directions Section */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Find Our Chambers</h2>
              <div className="rounded-2xl overflow-hidden border border-slate-700 h-64 relative group">
                <div className="absolute inset-0 bg-slate-800 flex items-center justify-center italic text-slate-500">
                  {/* Map Placeholder */}
                  [ Interactive Map Interface Loaded Here ]
                </div>
                {/* Overlay with info */}
                <div className="absolute bottom-4 left-4 right-4 glass-card p-4 translate-y-2 group-hover:translate-y-0 transition duration-300">
                  <p className="text-sm font-bold">123 Justice Plaza, Legal District</p>
                  <p className="text-xs text-slate-400">bhawana , Near bypass</p>
                </div>
              </div>
            </div>

            {/* Advanced Multicolored Boxed Social Buttons */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Connect Globally</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {socialPlatforms.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    className={`${social.color} ${social.hover} p-4 rounded-xl text-center font-bold text-sm transition-all transform hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]`}
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Contact Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-800/30 border border-slate-800 rounded-xl">
                <p className="text-cyan-400 text-xs font-bold uppercase">Emergency Hotline</p>
                <p className="text-lg">+1 (555) 900-1234</p>
              </div>
              <div className="p-4 bg-slate-800/30 border border-slate-800 rounded-xl">
                <p className="text-purple-400 text-xs font-bold uppercase">Direct Email</p>
                <p className="text-lg">office@legalelite.com</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
}