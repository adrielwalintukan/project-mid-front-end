import React from 'react';

const CertificateModal = ({ isOpen, onClose, certificate }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="relative max-w-4xl max-h-full bg-slate-900 rounded-lg p-4" onClick={(e) => e.stopPropagation()}>
        <button className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center" onClick={onClose}>×</button>
        <h3 className="text-xl font-bold mb-4 text-cyan-400">{certificate.title}</h3>
        <img src={certificate.image} className="max-w-full max-h-[70vh] object-contain rounded-lg" alt={certificate.title} />
      </div>
    </div>
  );
};

export default CertificateModal;
