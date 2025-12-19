import React, { useState, useEffect } from 'react';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Story', href: '#story' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Highlight', href: '#highlight' },
  { name: 'Timeline', href: '#timeline' },
  { name: 'Me', href: '#me' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
  }, [isOpen]);

  return (
    <>
      <nav className={`fixed top-0 inset-x-0 z-100 transition-all duration-700 ${scrolled || isOpen ? 'bg-black/90 py-5 border-b border-white/10' : 'bg-transparent py-10 border-transparent'
        }`}>
        <div className="max-w-450 mx-auto px-6 md:px-16 flex items-center justify-between">

          {/* LOGO */}
          <a href="/" className="relative z-110 group h-8 overflow-hidden">
            <div className="group-hover:-translate-y-full transition-transform duration-500 ease-expo">
              <span className="text-2xl md:text-3xl font-[1000] uppercase tracking-tighter text-white block">
                CHAE<span className="text-emerald-500 italic">WON</span>
              </span>
              <span className="text-2xl md:text-3xl font-[1000] uppercase tracking-tighter text-emerald-500 block italic">
                KIM<span className="text-white italic">_0801</span>
              </span>
            </div>
          </a>

          {/* THE UNIVERSAL TOGGLE */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="relative z-110 flex flex-col gap-2 p-3 group"
            aria-label="Menu Toggle"
          >
            <div className={`h-0.5 bg-white transition-all duration-500 ease-expo ${isOpen ? 'w-10 rotate-45 translate-y-1.25 bg-emerald-500' : 'w-10'
              }`}></div>
            <div className={`h-0.5 bg-white transition-all duration-300 ${isOpen ? 'opacity-0 scale-x-0' : 'w-6 self-end group-hover:w-10'
              }`}></div>
            <div className={`h-0.5 bg-white transition-all duration-500 ease-expo ${isOpen ? 'w-10 -rotate-45 -translate-y-1.25 bg-emerald-500' : 'w-8 self-end group-hover:w-10'
              }`}></div>
          </button>
        </div>
      </nav>

      {/* THE BRUTAL OVERLAY MENU */}
      <div className={`fixed inset-0 z-105 bg-[#030303] transition-all duration-1000 ease-[cubic-bezier(0.85,0,0.15,1)] ${isOpen ? 'translate-y-0' : '-translate-y-full'
        }`}>

        <div className="absolute bottom-10 right-10 pointer-events-none hidden md:block">
          <span className="text-[10vw] font-black text-white/2 uppercase italic leading-none">ARCHIVE</span>
        </div>

        <div className="h-full flex flex-col justify-center px-6 md:px-32 lg:px-64">
          <nav className="w-full">
            <ul className="flex flex-col">
              {navLinks.map((link, i) => (
                <li key={link.name} className="border-b border-white/5 last:border-none">
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`relative flex items-center h-[12vh] md:h-[15vh] group transition-all duration-1000 ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
                      }`}
                    style={{ transitionDelay: `${i * 100}ms` }}
                  >
                    {/* WRAPPER UTAMA: Harus punya tinggi yang pas dan overflow hidden ketat */}
                    <div className="relative overflow-hidden flex flex-col h-15 md:h-[8vw] lg:h-[7vw]">

                      {/* ORIGINAL TEXT */}
                      <span className="flex items-center text-4xl md:text-[5vw] font-[1000] uppercase tracking-tighter text-white transition-transform duration-700 ease-expo group-hover:-translate-y-full min-h-full">
                        {link.name}
                      </span>

                      {/* HOVER TEXT: Benar-benar nempel di bawah teks original */}
                      <span className="absolute top-full left-0 flex items-center text-4xl md:text-[5vw] font-[1000] uppercase tracking-tighter text-emerald-500 transition-transform duration-700 ease-expo group-hover:-translate-y-full min-h-full">
                        {link.name}
                      </span>
                    </div>

                    {/* INDEX NUMBER */}
                    <span className="absolute right-0 font-mono text-white/10 text-xl md:text-3xl group-hover:text-emerald-500 transition-colors">
                      0{i + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Socials at Bottom */}
          <div className={`mt-0 flex gap-8 border-t border-white/5 pt-8 transition-all duration-1000 delay-600 ${isOpen ? 'opacity-100' : 'opacity-0'
            }`}>
            {['Instagram', 'Twitter', 'Spotify'].map((social) => (
              <a key={social} href="#" className="text-[10px] font-mono tracking-[0.5em] text-white/30 hover:text-emerald-500 uppercase transition-colors">
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .ease-expo { transition-timing-function: cubic-bezier(0.85, 0, 0.15, 1); }
      `}} />
    </>
  );
}