import React, { useState, useEffect } from 'react';

import SocialLinks from './SocialLinks';

const Hero = ({ user }) => {
  const [typedText, setTypedText] = useState('');
  const phrases = ["Web Developer.", "AI Enthusiast.", "Love creating useful things."];
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const typeLoop = () => {
      const currentPhrase = phrases[phraseIndex];
      
      if (isDeleting) {
        setTypedText(currentPhrase.slice(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      } else {
        setTypedText(currentPhrase.slice(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      }

      if (!isDeleting && charIndex === currentPhrase.length) {
        setTimeout(() => setIsDeleting(true), 1200);
      } else if (isDeleting && charIndex === 1) {
        setIsDeleting(false);
        setPhraseIndex((prevIndex) => (prevIndex + 1) % phrases.length);
        setCharIndex(0);
      }
    };

    const typingTimeout = setTimeout(typeLoop, isDeleting ? 40 : 70);
    return () => clearTimeout(typingTimeout);
  }, [charIndex, isDeleting, phraseIndex, phrases]);

  return (
    <header id="home" className="max-w-5xl mx-auto px-4 pt-28 pb-20 text-center">
      {/* Photo */}
      <div className="relative mx-auto mb-8">
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 blur-2xl opacity-50 animate-pulse"></div>
        <img 
          src={user.foto} 
          className="relative mx-auto w-48 h-48 md:w-64 md:h-64 rounded-full object-cover border-4 border-cyan-500/50 shadow-2xl shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all duration-300 hover:scale-105" 
          alt="Profile Photo" 
        />
      </div>
      {/* Introduction */}
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight">
        Hello, I'm <span className="text-cyan-400">{user.nama}</span>
      </h1>
      <div className="mt-4 h-8 md:h-10 flex items-center justify-center">
        <p className="text-slate-300 text-lg md:text-xl max-w-2xl mx-auto">
          <span id="typing" className="font-medium">{typedText}</span>
        </p>
      </div>

      {/* Quote */}
      <div className="mt-6 italic text-gray-400 border-l-4 border-blue-400 pl-4">
        "Use your time as best as possible, yesterday won't come back and tomorrow is not today."
      </div> 
      
      <SocialLinks user={user} />

      <div className="mt-10 flex items-center justify-center gap-4">
        <a href={user.cv} download className="px-6 py-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-900 font-semibold transition-all hover:scale-105">Download CV</a>
        <a href="#about" className="px-6 py-3 rounded-lg border border-white/20 hover:border-cyan-400/60 transition-all hover:scale-105">About Me</a>
      </div>
    </header>
  );
};

export default Hero;