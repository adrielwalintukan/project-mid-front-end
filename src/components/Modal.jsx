import React, { useEffect } from 'react';

const Modal = ({ certificate, onClose }) => {
  // Effect to handle 'Escape' key press for closing the modal
  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);

    return () => {
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  if (!certificate) {
    return null;
  }

  return (
    <div 
      className="fixed inset-0 bg-black/80 backdrop-blur-sm flex justify-center items-center z-50 transition-opacity duration-300"
      onClick={onClose}
    >
      <div 
        className="relative max-w-4xl w-full p-4 text-center animate-fade-in-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gray-800 p-6 rounded-lg shadow-2xl border border-gray-700">
          <img 
            src={certificate.image} 
            alt={certificate.title} 
            className="w-full h-auto max-h-[75vh] object-contain mx-auto rounded" 
          />
          <h3 className="text-white text-2xl font-bold mt-4">{certificate.title}</h3>
        </div>
        <button 
          onClick={onClose}
          className="absolute -top-2 -right-2 m-4 text-white bg-gray-700 rounded-full w-10 h-10 flex items-center justify-center text-2xl leading-none font-bold hover:bg-cyan-500 transition-colors duration-300"
          aria-label="Close"
        >
          &times;
        </button>
      </div>
    </div>
  );
};

// Simple animation in index.css if you don't have it
/*
@keyframes fade-in-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.animate-fade-in-up {
  animation: fade-in-up 0.3s ease-out forwards;
}
*/

export default Modal;