import React from 'react';

const GalleryModal = ({ isOpen, onClose, images, initialIndex = 0 }) => {
  const [currentIndex, setCurrentIndex] = React.useState(initialIndex);

  if (!isOpen) return null;

  const nextImage = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  const handleThumbnailClick = (index) => {
    setCurrentIndex(index);
  };

  return (
    <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="relative max-w-4xl max-h-full bg-slate-900 rounded-lg p-4" onClick={(e) => e.stopPropagation()}>
        <button className="absolute -top-2 -right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center" onClick={onClose}>×</button>
        <img src={images[currentIndex]} className="max-w-full max-h-[70vh] object-contain rounded-lg" alt="Gallery" />
        <div className="flex justify-between items-center mt-4">
          <button onClick={prevImage} className="px-4 py-2 bg-cyan-500 text-white rounded-lg">Prev</button>
          <span>{currentIndex + 1} / {images.length}</span>
          <button onClick={nextImage} className="px-4 py-2 bg-cyan-500 text-white rounded-lg">Next</button>
        </div>
        <div className="flex justify-center mt-4 space-x-2">
          {images.map((img, index) => (
            <img 
              key={index}
              src={img} 
              alt={`Thumbnail ${index + 1}`}
              className={`w-16 h-16 object-cover rounded-md cursor-pointer border-2 ${currentIndex === index ? 'border-cyan-500' : 'border-transparent'}`}
              onClick={() => handleThumbnailClick(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default GalleryModal;
