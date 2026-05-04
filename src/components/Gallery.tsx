import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight, Instagram } from "lucide-react";

const images = [
  "https://i.imgur.com/gu96xfw.png",
  "https://i.imgur.com/I8FLwYy.png",
  "https://i.imgur.com/x9wMmjD.png",
  "https://i.imgur.com/S0c0VJB.png",
  "https://i.imgur.com/EL1tprd.png",
  "https://i.imgur.com/okiU1t5.png",
  "https://i.imgur.com/YpaT3Gn.png",
  "https://i.imgur.com/QL7P2c4.png",
  "https://i.imgur.com/Rnrgk2L.png",
  "https://i.imgur.com/wCRBbf4.png",
  "https://i.imgur.com/Plrpk4U.png",
  "https://i.imgur.com/nXOx7v1.png",
];

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const nextImage = () => {
    setSelectedImage((prev) => (prev !== null ? (prev + 1) % images.length : null));
  };

  const prevImage = () => {
    setSelectedImage((prev) => (prev !== null ? (prev === 0 ? images.length - 1 : prev - 1) : null));
  };

  return (
    <section className="py-24 bg-jbl-bg relative">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-widest text-jbl-cta uppercase mb-3"
          >
            Our Work
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-jbl-white"
          >
            Recent High-End Projects
          </motion.h3>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {images.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
              className="relative aspect-square overflow-hidden rounded-2xl cursor-pointer group"
              onClick={() => setSelectedImage(index)}
            >
              <div className="absolute inset-0 bg-jbl-bg/20 group-hover:bg-transparent transition-colors z-10" />
              <img
                src={src}
                alt={`JBL Renovation Project ${index + 1}`}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>

        {/* CTA After Gallery */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 flex justify-center"
        >
          <a
            href="https://www.instagram.com/jblrenovation/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-white/5 hover:bg-white/10 text-jbl-white border border-white/10 rounded-full px-8 py-4 font-semibold transition-all hover:scale-105"
          >
            <Instagram className="w-5 h-5 text-pink-500" />
            View More Projects on Instagram
          </a>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-jbl-bg/95 backdrop-blur-sm p-4"
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 p-2 bg-white/10 rounded-full hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <button
              onClick={(e) => { e.stopPropagation(); prevImage(); }}
              className="absolute left-4 md:left-12 p-3 bg-white/10 rounded-full hover:bg-white/20 text-white transition-colors"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <motion.img
              key={selectedImage}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={images[selectedImage]}
              alt={`Project ${selectedImage + 1}`}
              className="max-h-[90vh] max-w-full md:max-w-[80vw] object-contain rounded-xl shadow-2xl"
            />

            <button
              onClick={(e) => { e.stopPropagation(); nextImage(); }}
              className="absolute right-4 md:right-12 p-3 bg-white/10 rounded-full hover:bg-white/20 text-white transition-colors"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
