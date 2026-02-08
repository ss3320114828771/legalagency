import React from 'react';

export default function InfoPage() {
  const legalInsights = [
    {
      title: "Constitutional Rights",
      desc: "Understanding the fundamental protections afforded to every citizen under the supreme law.",
      color: "from-blue-600 to-indigo-900",
      tag: "Civil Rights"
    },
    {
      title: "Corporate Governance",
      desc: "Navigating the regulatory landscape for startups and established enterprises.",
      color: "from-emerald-600 to-teal-900",
      tag: "Business"
    },
    {
      title: "Civil Litigation",
      desc: "The process of resolving non-criminal disputes through legal negotiation and trial.",
      color: "from-amber-600 to-orange-900",
      tag: "Litigation"
    }
  ];

  return (
    <main className="min-h-screen bg-slate-900 text-white selection:bg-amber-500">
      {/* Header with Motion Gradient */}
      <section className="relative py-24 px-6 bg-slate-950 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 -left-20 w-96 h-96 bg-blue-500 rounded-full blur-[150px]"></div>
          <div className="absolute bottom-0 -right-20 w-96 h-96 bg-purple-500 rounded-full blur-[150px]"></div>
        </div>

        <div className="container mx-auto relative z-10 text-center">
          <h1 className="text-4xl md:text-7xl font-black mb-6 tracking-tight bg-gradient-to-r from-white via-slate-400 to-slate-600 bg-clip-text text-transparent uppercase">
            Legal Intelligence
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg md:text-xl">
            Empowering society through knowledge. Explore our comprehensive guides on the mechanics of justice.
          </p>
        </div>
      </section>

      {/* The Importance of Legal Knowledge Section */}
      <section className="container mx-auto px-6 py-16">
        <div className="glass-card p-8 md:p-16 border border-white/10 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold mb-6 text-amber-400">Why Legal Literacy Matters</h2>
            <p className="text-slate-300 mb-4 leading-relaxed">
              Knowledge of the legal system is the first line of defense for any individual. In a modern society, laws act as the "social contract" that allows millions of strangers to coexist, trade, and thrive.
            </p>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-slate-400">
                <span className="w-2 h-2 bg-cyan-500 rounded-full"></span>
                Prevents exploitation and ensures fair treatment.
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
                Facilitates stable economic transactions.
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <span className="w-2 h-2 bg-rose-500 rounded-full"></span>
                Provides a blueprint for conflict resolution.
              </li>
            </ul>
          </div>
          <div className="md:w-1/2">
            <img 
              src="/ne.jpeg" 
              alt="Legal Library" 
              className="rounded-3xl shadow-2xl border border-slate-700 transform -rotate-2 hover:rotate-0 transition duration-500"
            />
          </div>
        </div>
      </section>

      {/* Poly-featured Knowledge Cards */}
      <section className="container mx-auto px-6 py-20">
        <h2 className="text-2xl font-bold mb-12 flex items-center gap-4">
          <span className="h-px flex-1 bg-slate-800"></span>
          CORE AREAS OF INFO
          <span className="h-px flex-1 bg-slate-800"></span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {legalInsights.map((item, idx) => (
            <div 
              key={idx} 
              className={`group relative p-8 rounded-3xl bg-gradient-to-br ${item.color} hover:scale-105 transition-all duration-500 shadow-xl overflow-hidden`}
            >
              <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-40 transition-opacity">
                <span className="text-6xl font-black">{idx + 1}</span>
              </div>
              <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4 inline-block">
                {item.tag}
              </span>
              <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
              <p className="text-white/80 text-sm leading-relaxed mb-6">
                {item.desc}
              </p>
              <button className="text-sm font-bold underline underline-offset-4 hover:text-white transition">
                Read Detailed Guide
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Suggested Services / FAQ Section */}
      <section className="container mx-auto px-6 py-20 bg-slate-900">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold">Frequently Asked Info</h2>
        </div>
        
        <div className="max-w-3xl mx-auto space-y-4">
          {[
            { q: "How do I choose the right attorney?", a: "Look for specialization in your specific case type and check their disciplinary history with the state bar." },
            { q: "What is the statute of limitations?", a: "This is the maximum time period after an event within which legal proceedings may be initiated." },
            { q: "How are legal fees calculated?", a: "Typically through hourly rates, flat fees, or contingency based on the case outcome." }
          ].map((faq, i) => (
            <details key={i} className="group glass-card border-none bg-slate-800/40 p-6 rounded-2xl cursor-pointer">
              <summary className="font-bold text-lg list-none flex justify-between items-center group-open:text-amber-400 transition">
                {faq.q}
                <span className="group-open:rotate-180 transition-transform">↓</span>
              </summary>
              <p className="mt-4 text-slate-400 leading-relaxed">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}