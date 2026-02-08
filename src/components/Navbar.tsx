"use client";

import React, { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Info', href: '/info' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className="sticky top-0 z-[100] bg-slate-950/80 backdrop-blur-xl border-b border-white/10">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-tr from-amber-500 to-yellow-300 rounded-lg flex items-center justify-center shadow-lg shadow-amber-500/20 group-hover:rotate-12 transition-transform">
              <span className="text-slate-900 font-black text-xl">L</span>
            </div>
            <span className="text-2xl font-black tracking-tighter text-white uppercase">
              Legal<span className="text-amber-500">Elite</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <div className="flex space-x-6 text-sm font-bold uppercase tracking-widest text-slate-300">
              {navLinks.map((link) => (
                <Link 
                  key={link.name} 
                  href={link.href} 
                  className="hover:text-amber-400 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Multicolored Boxed Buttons */}
            <div className="flex items-center gap-3">
              <button className="px-5 py-2.5 rounded-xl bg-blue-600 border border-blue-400 text-xs font-black uppercase hover:bg-blue-500 transition-all shadow-lg shadow-blue-900/40">
                Portal
              </button>
              <button className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-rose-600 text-xs font-black uppercase hover:scale-105 transition-all shadow-lg shadow-purple-900/40">
                Consult Now
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white p-2"
          >
            <div className="w-6 h-0.5 bg-white mb-1.5 transition-all"></div>
            <div className="w-6 h-0.5 bg-white mb-1.5 transition-all"></div>
            <div className="w-6 h-0.5 bg-white transition-all"></div>
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isOpen && (
          <div className="lg:hidden mt-4 pb-6 space-y-4 animate-in fade-in slide-in-from-top-4 duration-300">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="block text-lg font-bold text-slate-300 hover:text-amber-500 transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <button className="p-4 rounded-2xl bg-slate-800 border border-slate-700 font-bold text-sm">
                Login
              </button>
              <button className="p-4 rounded-2xl bg-amber-500 text-slate-900 font-bold text-sm">
                Call Us
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}