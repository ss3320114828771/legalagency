import React from 'react';

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-900 text-white selection:bg-amber-500">
      {/* Dynamic Header Section */}
      <section className="relative py-20 px-6 overflow-hidden bg-gradient-to-tr from-slate-950 via-blue-900 to-slate-950">
        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter uppercase italic">
            Behind the <span className="text-amber-400">Gavel</span>
          </h1>
          <div className="h-1 w-32 bg-gradient-to-r from-amber-400 to-rose-500 mx-auto rounded-full"></div>
        </div>
        {/* Abstract Background Element */}
        <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
          <div className="absolute top-10 left-10 w-64 h-64 bg-purple-600 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-64 h-64 bg-blue-600 rounded-full blur-[120px] animate-pulse"></div>
        </div>
      </section>

      {/* Philosophy Section - Importance of Legal System */}
      <section className="container mx-auto py-16 px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-amber-400">The Pillar of Civilization</h2>
            <p className="text-slate-300 leading-relaxed text-lg">
              The legal system is more than just a set of rules; it is the **essential architecture of a functioning society**. Without a robust legal framework, social order would give way to chaos, and the protection of individual rights would be subject to the whims of the powerful.
            </p>
            <p className="text-slate-400 leading-relaxed">
              In our agency, we view the law as a living instrument of justice. It ensures equality, facilitates commerce, and provides a peaceful mechanism for resolving conflicts. Our mission is to navigate this complex system to ensure your voice is heard and your rights are shielded.
            </p>
            <div className="flex gap-4 pt-4">
              <div className="p-4 glass-card border-l-4 border-amber-500">
                <span className="block text-2xl font-bold text-white">15+</span>
                <span className="text-sm text-slate-400">Years Excellence</span>
              </div>
              <div className="p-4 glass-card border-l-4 border-cyan-500">
                <span className="block text-2xl font-bold text-white">98%</span>
                <span className="text-sm text-slate-400">Success Rate</span>
              </div>
            </div>
          </div>

          {/* Visual Element using n2.jpeg */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-amber-500 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <img 
              src="/n2.jpeg" 
              alt="Legal Strategy Session" 
              className="relative rounded-2xl border border-slate-700 w-full object-cover shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Core Values - Multicolored Boxed Section */}
      <section className="bg-slate-950/50 py-20 px-6">
        <div className="container mx-auto">
          <h2 className="text-center text-3xl font-bold mb-16">Our Core Principles</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Box 1 - Integrity */}
            <div className="p-8 rounded-3xl bg-gradient-to-br from-blue-600/20 to-transparent border border-blue-500/30 hover:scale-105 transition-transform">
              <div className="w-12 h-12 bg-blue-600 rounded-xl mb-6 flex items-center justify-center font-bold">01</div>
              <h3 className="text-xl font-bold mb-4">Unwavering Integrity</h3>
              <p className="text-slate-400 text-sm">We uphold the highest ethical standards, ensuring every case is handled with absolute transparency.</p>
            </div>

            {/* Box 2 - Innovation */}
            <div className="p-8 rounded-3xl bg-gradient-to-br from-purple-600/20 to-transparent border border-purple-500/30 hover:scale-105 transition-transform">
              <div className="w-12 h-12 bg-purple-600 rounded-xl mb-6 flex items-center justify-center font-bold">02</div>
              <h3 className="text-xl font-bold mb-4">Modern Advocacy</h3>
              <p className="text-slate-400 text-sm">Utilizing advanced technology and data-driven strategies to give our clients a modern edge in court.</p>
            </div>

            {/* Box 3 - Results */}
            <div className="p-8 rounded-3xl bg-gradient-to-br from-rose-600/20 to-transparent border border-rose-500/30 hover:scale-105 transition-transform">
              <div className="w-12 h-12 bg-rose-600 rounded-xl mb-6 flex items-center justify-center font-bold">03</div>
              <h3 className="text-xl font-bold mb-4">Client Focus</h3>
              <p className="text-slate-400 text-sm">Your peace of mind is our priority. We treat every legal challenge as if it were our own.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-20 text-center">
        <div className="glass-card mx-6 md:mx-auto max-w-4xl p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 text-slate-800/10 text-9xl font-black select-none">LAW</div>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Protect Your Future?</h2>
          <p className="text-slate-400 mb-8 max-w-xl mx-auto">Contact our lead attorneys today for a strategic breakdown of your legal situation.</p>
          <button className="bg-white text-slate-900 px-10 py-4 rounded-full font-bold hover:bg-amber-400 transition-colors uppercase tracking-widest text-sm">
            Get Started Now
          </button>
        </div>
      </section>
    </main>
  );
}