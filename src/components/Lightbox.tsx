import { useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface LightboxProps {
  images: string[];
  index: number;
  title: string;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}

export default function Lightbox({ images, index, title, onClose, onIndexChange }: LightboxProps) {
  const goPrev = useCallback(() => {
    onIndexChange((index - 1 + images.length) % images.length);
  }, [index, images.length, onIndexChange]);

  const goNext = useCallback(() => {
    onIndexChange((index + 1) % images.length);
  }, [index, images.length, onIndexChange]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [goPrev, goNext, onClose]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="lightbox-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-4 py-8"
        style={{ background: 'rgba(12, 12, 12, 0.95)' }}
        onClick={onClose}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрыть"
          className="absolute top-5 right-5 sm:top-8 sm:right-8 rounded-full p-2 transition-colors duration-200 hover:bg-white/10"
          style={{ color: '#D7E2EA' }}
        >
          <X size={28} />
        </button>

        <div
          className="absolute top-5 left-5 sm:top-8 sm:left-8 uppercase tracking-widest text-xs sm:text-sm"
          style={{ color: '#D7E2EA', opacity: 0.7 }}
        >
          {title} — {index + 1} / {images.length}
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            goPrev();
          }}
          aria-label="Предыдущее фото"
          className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 rounded-full p-2 sm:p-3 transition-colors duration-200 hover:bg-white/10"
          style={{ color: '#D7E2EA' }}
        >
          <ChevronLeft size={32} />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            goNext();
          }}
          aria-label="Следующее фото"
          className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 rounded-full p-2 sm:p-3 transition-colors duration-200 hover:bg-white/10"
          style={{ color: '#D7E2EA' }}
        >
          <ChevronRight size={32} />
        </button>

        <motion.img
          key={images[index]}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.25 }}
          src={images[index]}
          alt={`${title} — фото ${index + 1}`}
          className="max-h-[80vh] max-w-full rounded-2xl object-contain"
          onClick={(e) => e.stopPropagation()}
        />
      </motion.div>
    </AnimatePresence>
  );
}
