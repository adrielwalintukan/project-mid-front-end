import React, { useState } from 'react';
import GalleryModal from './GalleryModal';

const About = ({ images, user }) => {
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);

  const openGallery = () => {
    setIsGalleryOpen(true);
  };

  const closeGallery = () => {
    setIsGalleryOpen(false);
  };

  return (
    <>
      <section id="about" className="max-w-5xl mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold mb-6 text-center">About Me</h2>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-lg text-gray-300 leading-relaxed mb-4">
            Hello, I'm <span className="font-semibold text-blue-400">{user.nama}</span>, 
            {user.bio}
          </p>

          {/* Career Goals */}
          <div className="mb-6">
            <h3 className="text-2xl font-semibold mb-3">Career Goals</h3>
            <p className="text-gray-400">
              To become a professional capable of integrating AI into various applications, 
              creating modern digital solutions, and helping others solve problems 
              with technology.
            </p>
          </div>

          {/* Hobbies */}
          <div>
            <h3 className="text-2xl font-semibold mb-3">Hobbies</h3>
            <p className="text-gray-400">
              Sports 🏸, Gaming 🎮, Singing 🎤, Trying New Things 🚀, Mountain Hiking 🏔️
            </p>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-8">
            <div className="p-4 rounded-lg border border-white/10">
              <div className="text-3xl font-extrabold text-cyan-400">3+</div>
              <div className="text-sm text-slate-400">Projects Completed</div>
            </div>
            <div className="p-4 rounded-lg border border-white/10">
              <div className="text-3xl font-extrabold text-cyan-400">2</div>
              <div className="text-sm text-slate-400">Focus Areas (Web & AI)</div>
            </div>
            <div className="p-4 rounded-lg border border-white/10">
              <div className="text-3xl font-extrabold text-cyan-400">∞</div>
              <div className="text-sm text-slate-400">Curiosity 😄</div>
            </div>
          </div>

          {/* Photo Gallery Button */}
          <div className="mt-12">
            <button 
              id="galleryBtn" 
              onClick={openGallery}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-900 font-semibold transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-cyan-500/25"
            >
              <i className="fas fa-images mr-2"></i>
              View Adriel Photo Gallery
            </button>
          </div>
        </div>
      </section>
      <GalleryModal isOpen={isGalleryOpen} onClose={closeGallery} images={images} />
    </>
  );
};

export default About;