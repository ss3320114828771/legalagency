import React from 'react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-900 text-white selection:bg-amber-500 overflow-x-hidden">
      
      {/* 1. TOP CENTER BISMILLAH */}
      <div className="w-full bg-slate-950 py-4 flex justify-center items-center">
        <h2 className="text-3xl md:text-4xl font-serif text-amber-500 drop-shadow-[0_0_15px_rgba(245,158,11,0.5)]">
          بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
        </h2>
      </div>

      {/* 2. HERO SECTION - ADVANCED GRADIENT MOTION */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-6 overflow-hidden">
        {/* Animated Poly-featured Background */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-slate-900"></div>
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/20 rounded-full blur-[120px] animate-pulse delay-700"></div>
          <div className="absolute top-[20%] right-[10%] w-[30%] h-[40%] bg-rose-600/10 rounded-full blur-[120px] animate-bounce duration-[10s]"></div>
        </div>

        <div className="container mx-auto relative z-10 text-center">
          <div className="inline-block px-4 py-1 mb-6 rounded-full border border-amber-500/30 bg-amber-500/10 text-amber-400 text-xs font-bold uppercase tracking-[0.2em] animate-fade-in">
            Established 2026 • Premier Legal Agency
          </div>
          
          <h1 className="text-5xl md:text-8xl font-black mb-8 leading-tight tracking-tighter">
            JUSTICE FOR A <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-400">
              MODERN WORLD
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-slate-400 text-lg md:text-xl mb-12 leading-relaxed">
            The legal system is the foundation of a civilized society. Without the rule of law, 
            progress is impossible. We bridge the gap between complex litigation and human-centric solutions.
          </p>

          {/* Multicolored Boxed Separated Buttons */}
          <div className="flex flex-wrap justify-center gap-6">
            <button className="px-10 py-4 rounded-2xl bg-blue-600 border-b-4 border-blue-800 hover:border-blue-500 hover:-translate-y-1 transition-all font-bold text-white uppercase tracking-wider shadow-xl">
              Our Expertise
            </button>
            <button className="px-10 py-4 rounded-2xl bg-emerald-600 border-b-4 border-emerald-800 hover:border-emerald-500 hover:-translate-y-1 transition-all font-bold text-white uppercase tracking-wider shadow-xl">
              Meet Attorneys
            </button>
            <button className="px-10 py-4 rounded-2xl bg-rose-600 border-b-4 border-rose-800 hover:border-rose-500 hover:-translate-y-1 transition-all font-bold text-white uppercase tracking-wider shadow-xl">
              Free Advice
            </button>
          </div>
        </div>
      </section>

      {/* 3. CORE PHILOSOPHY - IMPORTANCE OF LEGAL SYSTEM */}
      <section className="py-24 bg-slate-950 relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative group">
              <div className="absolute -inset-4 bg-gradient-to-r from-amber-500 to-purple-600 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
              <img 
                src="/n1.jpeg" 
                alt="Law Representation" 
                className="relative rounded-2xl w-full h-[500px] object-cover border border-slate-800 shadow-2xl"
              />
            </div>
            
            <div className="space-y-8">
              <h3 className="text-3xl md:text-5xl font-bold">The Guardian of <span className="text-amber-500">Social Order</span></h3>
              <p className="text-slate-400 text-lg leading-relaxed">
                Laws are the invisible threads that hold a society together. In an ever-evolving world, the legal system provides a predictable framework for commerce, protects the vulnerable from exploitation, and ensures that disagreements are settled through reason rather than force.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
                  <h4 className="text-amber-500 font-bold mb-2 uppercase text-xs tracking-widest">Protection</h4>
                  <p className="text-sm text-slate-500">Defending individual liberties against institutional overreach.</p>
                </div>
                <div className="p-6 bg-slate-900 border border-slate-800 rounded-2xl">
                  <h4 className="text-cyan-400 font-bold mb-2 uppercase text-xs tracking-widest">Progress</h4>
                  <p className="text-sm text-slate-500">Enabling innovation through intellectual property and contracts.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. POLY-FEATURED GRID SHOWCASE */}
      <section className="py-24 container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4 italic">ADVANCED PRACTICE</h2>
          <div className="h-1 w-24 bg-amber-500 mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="relative h-96 rounded-3xl overflow-hidden group">
            <img src="/n2.jpeg" className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-110" alt="Consultation" />
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent flex items-end p-8">
              <h3 className="text-2xl font-bold uppercase tracking-tighter">Strategic Consultation</h3>
            </div>
          </div>
          <div className="relative h-96 rounded-3xl overflow-hidden group">
            <img src="/ne.jpeg" className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-110" alt="Court" />
            <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent flex items-end p-8">
              <h3 className="text-2xl font-bold uppercase tracking-tighter">Courtroom Excellence</h3>
            </div>
          </div>
        </div>
      </section>

      {/* 5. QUICK SOCIAL CONNECT BOX */}
      <section className="py-20 bg-gradient-to-tr from-slate-950 to-blue-900/20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-10">Connect Across All Platforms</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {['WhatsApp', 'YouTube', 'Facebook', 'GitHub', 'Twitter'].map((platform) => (
              <Link 
                key={platform}
                href="#" 
                className="px-6 py-3 bg-white/5 backdrop-blur-md border border-white/10 rounded-xl hover:bg-white/20 transition-all font-bold text-sm tracking-widest"
              >
                {platform}
              </Link>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}