import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (isOpen && !event.target.closest('nav')) {
        setIsOpen(false);
      }
    };

    document.addEventListener('click', handleOutsideClick);

    return () => {
      document.removeEventListener('click', handleOutsideClick);
    };
  }, [isOpen]);

  return (
    <nav className="fixed top-0 inset-x-0 backdrop-blur bg-slate-950/50 border-b border-white/10 z-50">
      <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
        <img src="/assets/logo-me.png" alt="Logo" className="h-10 w-auto" />

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 text-sm">
          <a href="#home" className="hover:text-cyan-300">Home</a>
          <a href="#about" className="hover:text-cyan-300">About Me</a>
          <a href="#projects" className="hover:text-cyan-300">Projects</a>
          <a href="#skills" className="hover:text-cyan-300">Skills</a>
          <a href="#certificates" className="hover:text-cyan-300">Certificates</a>
          <a href="#contact" className="hover:text-cyan-300">Contact</a>
        </div>
        <a href="#contact" className="hidden md:inline-block px-3 py-1.5 rounded-md bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-semibold">Hire Me</a>

        {/* Mobile Menu Button */}
        <button id="mobile-menu-button" className="md:hidden text-white focus:outline-none" onClick={toggleMenu}>
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <div id="mobile-menu" className={`md:hidden ${isOpen ? '' : 'hidden'} absolute top-14 left-0 right-0 bg-slate-950/95 backdrop-blur border-b border-white/10`}>
        <div className="px-4 py-4 space-y-2">
          <a href="#about" className="block py-2 text-white hover:text-cyan-300" onClick={() => setIsOpen(false)}>About Me</a>
          <a href="#projects" className="block py-2 text-white hover:text-cyan-300" onClick={() => setIsOpen(false)}>Projects</a>
          <a href="#skills" className="block py-2 text-white hover:text-cyan-300" onClick={() => setIsOpen(false)}>Skills</a>
          <a href="#certificates" className="block py-2 text-white hover:text-cyan-300" onClick={() => setIsOpen(false)}>Certificates</a>
          <a href="#contact" className="block py-2 text-white hover:text-cyan-300" onClick={() => setIsOpen(false)}>Contact</a>
          <a href="#contact" className="block py-2 px-3 rounded-md bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-semibold" onClick={() => setIsOpen(false)}>Hire Me</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;