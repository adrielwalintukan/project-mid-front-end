import React from 'react';

const SocialLinks = ({ user }) => {
  return (
    <div className="mt-8">
      <div className="flex justify-center items-center gap-4 md:gap-6">
        <a href="https://wa.me/628981548999" target="_blank" rel="noopener noreferrer"
          className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-slate-800/20 hover:bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 hover:text-cyan-300 transition-all duration-300 hover:scale-110">
          <i className="fab fa-whatsapp text-lg md:text-xl"></i>
        </a>
        <a href="https://instagram.com/walintukann.adriel" target="_blank" rel="noopener noreferrer"
          className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-slate-800/20 hover:bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 hover:text-cyan-300 transition-all duration-300 hover:scale-110">
          <i className="fab fa-instagram text-lg md:text-xl"></i>
        </a>
        <a href={user.github} target="_blank" rel="noopener noreferrer"
          className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-slate-800/20 hover:bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 hover:text-cyan-300 transition-all duration-300 hover:scale-110">
          <i className="fab fa-github text-lg md:text-xl"></i>
        </a>
        <a href={user.linkedin} target="_blank" rel="noopener noreferrer"
          className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-slate-800/20 hover:bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 hover:text-cyan-300 transition-all duration-300 hover:scale-110">
          <i className="fab fa-linkedin-in text-lg md:text-xl"></i>
        </a>
        <a href={`mailto:${user.email}`} 
          className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-slate-800/20 hover:bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 hover:text-cyan-300 transition-all duration-300 hover:scale-110">
          <i className="fas fa-envelope text-lg md:text-xl"></i>
        </a>
      </div>
    </div>
  );
};

export default SocialLinks;
