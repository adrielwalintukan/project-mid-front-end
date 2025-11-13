import React, { useState } from 'react';
import CertificateModal from './CertificateModal';

const Certificates = ({ certificates }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCert, setSelectedCert] = useState(null);

  const nextCert = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % certificates.length);
  };

  const prevCert = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + certificates.length) % certificates.length);
  };

  const goToCert = (index) => {
    setCurrentIndex(index);
  };

  const openModal = (cert) => {
    setSelectedCert(cert);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedCert(null);
  };

  return (
    <>
      <section id="certificates" className="max-w-5xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold mb-6">Certificates</h2>
        <div className="relative">
          <div className="relative overflow-hidden rounded-xl border border-white/10 bg-slate-900/50 backdrop-blur">
            <div id="certificateSlider" className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
              {certificates.map((cert, index) => (
                <div key={index} className="w-full flex-shrink-0">
                  <div className="p-6 border border-white/10 rounded-xl bg-slate-800/50 backdrop-blur shadow-lg hover:shadow-xl transition-all duration-300">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-lg md:text-xl bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">{cert.title}</h3>
                      <a href={cert.url} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors" title="Open in new tab">
                        <i className="fas fa-external-link-alt"></i>
                      </a>
                    </div>
                    <div className="flex items-center">
                      <img 
                        src={cert.image} 
                        alt={`${cert.title} Certificate`} 
                        className="w-32 h-auto rounded-lg object-contain border border-white/20 cursor-pointer"
                        onClick={() => openModal(cert)}
                      />
                      <div className="ml-4">
                        <p className="text-sm text-slate-400 mb-2">Certificate of Completion • {cert.date}</p>
                        <p className="text-sm text-slate-300 leading-relaxed">{cert.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <button id="prevCert" onClick={prevCert} className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-800/80 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 transition-all duration-300 hover:scale-110">
              <i className="fas fa-chevron-left"></i>
            </button>
            <button id="nextCert" onClick={nextCert} className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-800/80 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 transition-all duration-300 hover:scale-110">
              <i className="fas fa-chevron-right"></i>
            </button>
            
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {certificates.map((_, index) => (
                <button 
                  key={index}
                  onClick={() => goToCert(index)}
                  className={`cert-dot w-2 h-2 rounded-full transition-all duration-300 ${currentIndex === index ? 'bg-cyan-500' : 'bg-slate-600 hover:bg-cyan-500/50'}`} 
                  data-index={index}
                ></button>
              ))}
            </div>
          </div>
        </div>
      </section>
      {selectedCert && (
        <CertificateModal 
          isOpen={isModalOpen} 
          onClose={closeModal} 
          certificate={selectedCert} 
        />
      )}
    </>
  );
};

export default Certificates;
