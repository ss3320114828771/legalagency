import React from 'react';

export default function ServicesPage() {
  const services = [
    {
      title: "Corporate Law",
      description: "Strategic legal counsel for mergers, acquisitions, and day-to-day business operations.",
      icon: "⚖️",
      gradient: "from-blue-500 to-cyan-500",
      price: "Starting from $250/hr"
    },
    {
      title: "Criminal Defense",
      description: "Aggressive representation to protect your liberties and ensure a fair trial process.",
      icon: "🛡️",
      gradient: "from-rose-500 to-orange-500",
      price: "Consultation Required"
    },
    {
      title: "Family Litigation",
      description: "Compassionate guidance through divorce, custody disputes, and estate planning.",
      icon: "🏠",
      gradient: "from-purple-500 to-indigo-500",
      price: "Flat Fee Options"
    },
    {
      title: "IP & Patents",
      description: "Protecting your innovations and creative assets in a competitive global market.",
      icon: "💡",
      gradient: "from-emerald-500 to-teal-500",
      price: "Registration from $800"
    },
    {
      title: "Real Estate",
      description: "Securing your property investments through rigorous title checks and contract review.",
      icon: "🏢",
      gradient: "from-amber-500 to-yellow-500",
      price: "Closing services available"
    },
    {
      title: "Cyber Law",
      description: "Navigating digital privacy, data protection, and internet-based legal challenges.",
      icon: "🌐",
      gradient: "from-fuchsia-500 to-pink-500",
      price: "Enterprise scale"
    }
  ];

  return (
    <main className="min-h-screen bg-slate-900 text-white selection:bg-amber-500">
      {/* Dynamic Header */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto text-center relative z-10">
          <span className="text-amber-500 font-bold tracking-[0.3em] uppercase text-sm">Professional Practice</span>
          <h1 className="text-5xl md:text-7xl font-black mt-4 mb-6 italic">
            OUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-rose-400">SERVICES</span>
          </h1>
          <p className="max-w-3xl mx-auto text-slate-400 text-lg leading-relaxed">
            The legal system serves as the ultimate equalizer. Our services are designed to bridge the gap 
            between complex statutes and your peace of mind, providing elite advocacy across all sectors.
          </p>
        </div>
      </section>

      {/* Services Grid - Advanced Cards */}
      <section className="container mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group relative p-[1px] rounded-3xl overflow-hidden transition-all duration-500 hover:scale-[1.02]"
            >
              {/* Animated Gradient Border */}
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-20 group-hover:opacity-100 transition-opacity`}></div>
              
              <div className="relative bg-slate-900 p-8 rounded-[23px] h-full flex flex-col justify-between">
                <div>
                  <div className={`w-14 h-14 mb-6 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center text-3xl shadow-lg shadow-black/50`}>
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-white transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>
                
                <div className="pt-6 border-t border-slate-800 flex justify-between items-center">
                  <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">{service.price}</span>
                  <button className="text-amber-500 font-bold text-sm hover:underline">Details →</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Image Showcase using ne.jpeg */}
      <section className="container mx-auto px-6 mb-24">
        <div className="relative rounded-[3rem] overflow-hidden h-[400px] group">
          <img 
            src="/ne.jpeg" 
            alt="Advanced Legal Analysis" 
            className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent flex items-end p-12">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Precision in Every Document</h2>
              <p className="text-slate-200">
                Using advanced legal-tech tools, we ensure that every filing is error-free and strategically positioned to win.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Suggestion CTA */}
      <section className="bg-gradient-to-b from-slate-900 to-black py-20">
        <div className="container mx-auto px-6 text-center">
          <div className="inline-block p-[2px] rounded-full bg-gradient-to-r from-cyan-500 via-purple-500 to-rose-500 mb-8">
            <div className="bg-slate-900 px-8 py-2 rounded-full text-sm font-bold">
              Not sure what you need?
            </div>
          </div>
          <h2 className="text-4xl font-bold mb-8">Let Us Suggest a Strategy</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-white text-black px-8 py-4 rounded-xl font-bold hover:bg-amber-400 transition-all">Book Case Review</button>
            <button className="bg-slate-800 border border-slate-700 text-white px-8 py-4 rounded-xl font-bold hover:bg-slate-700 transition-all">Download Fee Schedule</button>
          </div>
        </div>
      </section>
    </main>
  );
}