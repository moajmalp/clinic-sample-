"use client";

import React from 'react';
import Image from 'next/image';
import { X, ZoomIn } from 'lucide-react';

interface LightboxModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageSrc: string;
  title: string;
  description: string;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  isOpen,
  onClose,
  imageSrc,
  title,
  description
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-800">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-slate-800/80 hover:bg-slate-700 text-white rounded-full transition"
          aria-label="Close image lightbox"
        >
          <X className="w-6 h-6" />
        </button>

        <div className="relative aspect-[16/9] w-full bg-slate-950">
          <Image
            src={imageSrc}
            alt={title}
            fill
            className="object-contain"
          />
        </div>

        <div className="p-6 text-white space-y-2">
          <h3 className="text-xl font-bold text-teal-300">{title}</h3>
          <p className="text-slate-300 text-sm">{description}</p>
        </div>
      </div>
    </div>
  );
};
