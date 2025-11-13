import React from 'react';
import CertificateCard from './CertificateCard';
import { Fade } from 'react-awesome-reveal';

const CertificateList = ({ certificates, onCardClick }) => {
  if (!certificates || certificates.length === 0) {
    return null;
  }

  return (
    <section id="certificates" className="bg-gray-900 py-20">
      <div className="container mx-auto px-4">
        <Fade triggerOnce>
          <h2 className="text-4xl font-bold text-center mb-12 text-cyan-400">Certificates</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {certificates.map((cert, index) => (
              <Fade key={cert.id} delay={index * 100} triggerOnce>
                <CertificateCard 
                  certificate={cert} 
                  onCardClick={onCardClick}
                />
              </Fade>
            ))}
          </div>
        </Fade>
      </div>
    </section>
  );
};

export default CertificateList;