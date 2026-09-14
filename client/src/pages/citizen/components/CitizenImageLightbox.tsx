import React from 'react';
import { X } from 'lucide-react';

interface CitizenImageLightboxProps {
  imageUrl: string | null;
  onClose: () => void;
}

export const CitizenImageLightbox: React.FC<CitizenImageLightboxProps> = ({
  imageUrl,
  onClose,
}) => {
  if (!imageUrl) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 cursor-zoom-out animate-in fade-in duration-150"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-w-3xl max-h-[85vh] bg-white rounded-2xl overflow-hidden shadow-2xl p-2"
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 bg-black/70 hover:bg-black text-white p-1.5 rounded-full z-10 cursor-pointer transition-colors"
          title="Close Preview"
        >
          <X className="w-5 h-5" />
        </button>
        <img
          src={imageUrl}
          alt="Full Preview"
          className="max-h-[80vh] w-auto object-contain rounded-xl mx-auto"
        />
      </div>
    </div>
  );
};
