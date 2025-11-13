import React from 'react';

const ContactInfo = ({ user }) => {
  return (
    <div className="space-y-8">
      <div className="bg-slate-900/50 backdrop-blur border border-white/10 rounded-2xl p-8">
        <h3 className="text-2xl font-semibold mb-6 text-cyan-400">Get in Touch</h3>
        <div className="space-y-4">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-cyan-500/10 rounded-lg flex items-center justify-center">
              <i className="fas fa-envelope text-cyan-400"></i>
            </div>
            <div>
              <p className="font-medium text-slate-100">Email</p>
              <a href={`mailto:${user.email}`} className="text-slate-300 hover:text-cyan-400 transition-colors">{user.email}</a>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-cyan-500/10 rounded-lg flex items-center justify-center">
              <i className="fas fa-phone text-cyan-400"></i>
            </div>
            <div>
              <p className="font-medium text-slate-100">WhatsApp</p>
              <a href="https://wa.me/628981548999" className="text-slate-300 hover:text-cyan-400 transition-colors">+62 898-1548-999</a>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-cyan-500/10 rounded-lg flex items-center justify-center">
              <i className="fas fa-map-marker-alt text-cyan-400"></i>
            </div>
            <div>
              <p className="font-medium text-slate-100">Location</p>
              <p className="text-slate-300">Manado, Indonesia</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-slate-900/50 backdrop-blur border border-white/10 rounded-2xl p-8">
        <h3 className="text-2xl font-semibold mb-6 text-cyan-400">Follow Me</h3>
        <div className="grid grid-cols-2 gap-4">  
          <a href={user.github} target="_blank" rel="noopener noreferrer"
            className="flex items-center space-x-3 p-4 bg-slate-800/50 rounded-lg hover:bg-slate-800/70 transition-all duration-300 group">
            <i className="fab fa-github text-2xl text-slate-300 group-hover:text-cyan-400 transition-colors"></i>
            <div className="min-w-0">
              <p className="font-medium text-slate-100">GitHub</p>
              <p className="text-xs text-slate-400 break-words">@adrielwalintukan</p>
            </div>
          </a>
          <a href={user.linkedin} target="_blank" rel="noopener noreferrer"
            className="flex items-center space-x-3 p-4 bg-slate-800/50 rounded-lg hover:bg-slate-800/70 transition-all duration-300 group">
            <i className="fab fa-linkedin text-2xl text-slate-300 group-hover:text-cyan-400 transition-colors"></i>
            <div className="min-w-0">
              <p className="font-medium text-slate-100">LinkedIn</p>
              <p className="text-xs text-slate-400 break-words">Adriel Walintukan</p>
            </div>
          </a>
          <a href="https://instagram.com/walintukann.adriel" target="_blank" rel="noopener noreferrer"
            className="flex items-center space-x-3 p-4 bg-slate-800/50 rounded-lg hover:bg-slate-800/70 transition-all duration-300 group">
            <i className="fab fa-instagram text-2xl text-slate-300 group-hover:text-cyan-400 transition-colors"></i>
            <div className="min-w-0">
              <p className="font-medium text-slate-100">Instagram</p>
              <p className="text-xs text-slate-400 break-words">@walintukann.adriel</p>
            </div>
          </a>
          <a href="https://wa.me/628981548999" target="_blank" rel="noopener noreferrer"
            className="flex items-center space-x-3 p-4 bg-slate-800/50 rounded-lg hover:bg-slate-800/70 transition-all duration-300 group">
            <i className="fab fa-whatsapp text-2xl text-slate-300 group-hover:text-cyan-400 transition-colors"></i>
            <div className="min-w-0">
              <p className="font-medium text-slate-100">WhatsApp</p>
              <p className="text-xs text-slate-400">Chat Now</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;
