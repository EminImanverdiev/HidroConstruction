import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Film } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface VideoModalProps {
  open: boolean;
  onClose: () => void;
  videoUrl?: string;
  posterImage: string;
  title: string;
}

export const VideoModal: React.FC<VideoModalProps> = ({
  open,
  onClose,
  videoUrl,
  posterImage,
  title,
}) => {
  const { lang } = useLanguage();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKey);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const emptyHint = {
    az: 'Öz videonuzu public/videos/ qovluğuna yükləyib src/data/company.ts faylında göstərdikdə burada birbaşa oynadılacaq.',
    en: 'Drop your compressed MP4/WebM file into public/videos/ and link it in src/data/company.ts to play it here.',
    ru: 'Поместите видео MP4/WebM в папку public/videos/ и укажите путь в src/data/company.ts для воспроизведения здесь.',
  }[lang];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl rounded-2xl overflow-hidden bg-[#11141B] border border-[#E7B73B]/25 shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-[#090B0F]">
              <div className="flex items-center gap-2.5">
                <Film className="w-4 h-4 text-[#E7B73B]" />
                <span className="text-sm font-semibold text-white">{title}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close video modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-video bg-black">
              {videoUrl ? (
                <video
                  src={videoUrl}
                  poster={posterImage}
                  controls
                  autoPlay
                  playsInline
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="relative w-full h-full">
                  <img
                    src={posterImage}
                    alt={title}
                    className="w-full h-full object-cover opacity-55"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090B0F] via-[#090B0F]/50 to-transparent flex flex-col items-center justify-center text-center p-8">
                    <div className="w-16 h-16 rounded-full bg-[#E7B73B]/20 border border-[#E7B73B]/45 flex items-center justify-center mb-4">
                      <Film className="w-7 h-7 text-[#E7B73B]" />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-2">{title}</h4>
                    <p className="text-sm text-slate-300 max-w-lg leading-relaxed">{emptyHint}</p>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
