"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'unset';
  }, [isMenuOpen]);

  const navItems = [
    { name: 'Products', href: '/products' },
    { name: 'Services', href: '/services' },
    { name: 'About', href: '/about' },
    { name: 'Quality', href: '/quality' }
  ];

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 w-full bg-white transition-all duration-300 ${
        isScrolled ? 'shadow-lg shadow-slate-200/50' : 'shadow-sm'
      }`}>
        {/* UPDATED: Gradient changed from blue-to-blue to blue-to-green */}
        <div className={`w-full bg-gradient-to-r from-[#004a80] to-[#16a34a] transition-all duration-300 ${
          isScrolled ? 'h-1' : 'h-1.5'
        }`}></div>
        
        <div className="max-w-[1600px] mx-auto px-4 md:px-8 lg:px-12">
          <div className={`flex items-center justify-between transition-all duration-300 ${
            isScrolled ? 'h-16' : 'h-20'
          }`}>
            
            <Link href="/" className="flex items-center gap-3 group">
              <div className={`relative transition-all duration-300 ${
                isScrolled ? 'w-8 h-8' : 'w-10 h-10'
              }`}>
                <Image src="/DhinakarPharma1.png" alt="DhinakarPharma Logo" fill className="object-contain" />
              </div>
              
              <div className="flex flex-col border-l border-gray-200 pl-3">
                <span className={`font-light tracking-wider text-slate-800 uppercase transition-all duration-300 ${
                  isScrolled ? 'text-base md:text-lg' : 'text-lg md:text-xl'
                }`}>
                  Dhinakar<span className="font-bold text-[#004a80]">Pharma</span>
                </span>
                <span className="text-[9px] md:text-[10px] font-medium tracking-[0.3em] text-green-600 uppercase">
                  Healthcare Excellence
                </span>
              </div>
            </Link>

            <div className="flex items-center gap-6 lg:gap-8">
              <nav className="hidden lg:flex items-center gap-8">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="relative text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-[#004a80] transition-colors group"
                  >
                    {item.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#004a80] group-hover:w-full transition-all duration-300"></span>
                  </Link>
                ))}
              </nav>

              <Link 
                href="/contact" 
                className="hidden md:flex items-center gap-2 px-5 py-2 border-2 border-[#004a80] text-[#004a80] text-[11px] font-bold uppercase tracking-widest hover:bg-[#004a80] hover:text-white transition-all duration-300 rounded-sm"
              >
                <span>Get In Touch</span>
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>

              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden p-2 text-slate-800 hover:text-[#004a80] transition-colors"
                aria-label="Toggle menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                    d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 8h16M4 16h16"} />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="h-20"></div>

      {/* Mobile Menu */}
      <div className={`lg:hidden fixed inset-0 z-[60] bg-white transition-all duration-300 ${
        isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
      }`}>
        <div className="relative h-full flex flex-col">
          {/* UPDATED: Mobile top line gradient also changed to blue-to-green */}
          <div className="h-1.5 w-full bg-gradient-to-r from-[#004a80] to-[#16a34a]"></div>
          
          <div className="flex items-center justify-between px-6 py-5">
            <div className="flex items-center gap-3">
              <Image src="/DhinakarPharma1.png" alt="DhinakarPharma Logo" width={32} height={32} className="object-contain" />
              <span className="text-lg font-light tracking-wider text-slate-800">
                Dhinakar<span className="font-bold text-[#004a80]">Pharma</span>
              </span>
            </div>
            <button 
              onClick={() => setIsMenuOpen(false)} 
              className="p-2 text-slate-800 hover:text-[#004a80] transition-colors"
              aria-label="Close menu"
            >
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <nav className="flex-1 flex flex-col items-center justify-center space-y-8 px-6">
            {navItems.map((item, i) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-2xl font-light tracking-widest uppercase text-slate-700 hover:text-[#004a80] transition-all duration-300 ${
                  isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
                }`}
                style={{ transitionDelay: `${i * 50}ms` }}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Link
              href="/contact"
              className={`px-10 py-4 bg-gradient-to-r from-[#004a80] to-[#16a34a] text-white uppercase tracking-widest font-semibold rounded-sm shadow-lg transition-all duration-300 ${
                isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}
              style={{ transitionDelay: '200ms' }}
              onClick={() => setIsMenuOpen(false)}
            >
              Contact Us
            </Link>
          </nav>

          <div className="p-6 border-t border-gray-200 text-center">
            <p className="text-xs tracking-widest text-green-600 uppercase font-medium">
              Healthcare Excellence
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;