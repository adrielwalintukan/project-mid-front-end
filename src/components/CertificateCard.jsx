import React from 'react';

const CertificateCard = ({ certificate, onCardClick }) => {
  return (
    <div 
      className="bg-gray-800 rounded-lg shadow-lg overflow-hidden cursor-pointer group transform hover:-translate-y-2 transition-all duration-300 ease-in-out border-2 border-transparent hover:border-cyan-500"
      onClick={() => onCardClick(certificate)}
    >
      <div className="overflow-hidden">
        <img 
          src={certificate.image} 
          alt={certificate.title} 
          className="w-full h-48 object-cover bg-gray-700 transition-transform duration-300 ease-in-out group-hover:scale-110"
        />
      </div>
      <div className="p-6 text-center">
        <h3 className="text-lg font-semibold text-white h-16 flex items-center justify-center">{certificate.title}</h3>
      </div>
    </div>
  );
};

export default CertificateCard;