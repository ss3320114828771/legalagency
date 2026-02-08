import React from 'react';
import Link from 'next/link';

export default function Footer() {
  const socials = [
    { name: 'WhatsApp', color: 'hover:text-green-500', url: '#' },
    { name: 'YouTube', color: 'hover:text-red-500', url: '#' },
    { name: 'Facebook', color: 'hover:text-blue-500', url: '#' },
    { name: 'GitHub', color: 'hover:text-white', url: '#' },
    { name: 'Twitter', color: 'hover:text-sky-400', url: '#' },
  ];

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Our Services', path: '/services' },
    { name: 'Legal Info', path: '/info' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <footer className="relative bg-slate-950 border-t border-slate-800 pt-20 pb-10 overflow-hidden">
      {/* Background poly-colored glow */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600/10 blur-[150px] -z-10"></div>
      
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand & Philosophy */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-amber-500 rounded flex items-center justify-center">
                <span className="text-slate-900 font-black">L</span>
              </div>
              <span className="text-xl font-black text-white uppercase tracking-tighter">
                Legal<span className="text-amber-500">Elite</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              The legal system is the fundamental cornerstone of modern civilization. It ensures that justice is not merely an ideal, but a practical reality for every citizen. We are dedicated to upholding these principles through elite advocacy.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Navigation</h4>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.path} className="text-slate-500 hover:text-amber-400 transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Social Connectivity */}
          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Connect With Us</h4>
            <div className="flex flex-col space-y-3">
              {socials.map((social) => (
                <a 
                  key={social.name} 
                  href={social.url} 
                  className={`text-slate-500 ${social.color} transition-colors text-sm flex items-center gap-2`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-700"></span>
                  {social.name}
                </a>
              ))}
            </div>
          </div>

          {/* Column 4: Newsletter / Multicolored Box */}
          <div className="glass-card p-6 border border-white/5 bg-slate-900/50">
            <h4 className="text-white font-bold mb-4 text-sm">Stay Informed</h4>
            <p className="text-slate-500 text-xs mb-4 leading-relaxed">
              Get the latest legal updates and case study suggestions.
            </p>
            <div className="flex flex-col gap-2">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-xs focus:ring-1 focus:ring-amber-500 outline-none"
              />
              <button className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold text-xs py-2 rounded-lg hover:brightness-110 transition">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Rule */}
        <hr className="border-slate-800 mb-10" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-slate-600 text-xs">
            © 2026 Legal Elite Agency. Designed for excellence.
          </div>
          
          {/* Multicolored Button Footer Link */}
          <div className="flex gap-4">
            <button className="px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-md text-[10px] uppercase font-bold text-slate-400 hover:border-amber-500/50 transition">
              Privacy Policy
            </button>
            <button className="px-4 py-2 bg-slate-800/50 border border-slate-700 rounded-md text-[10px] uppercase font-bold text-slate-400 hover:border-purple-500/50 transition">
              Terms of Use
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}