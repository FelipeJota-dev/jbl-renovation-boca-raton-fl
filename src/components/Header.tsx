import { motion } from "motion/react";
import { Phone, MessageCircle } from "lucide-react";

export default function Header() {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="sticky top-0 z-50 w-full bg-jbl-bg/90 backdrop-blur-md border-b border-white/5 py-4"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="h-full flex items-center">
          <img 
            src="https://i.imgur.com/zOvi8Yl.png" 
            alt="JBL Renovation Logo" 
            className="h-12 w-auto object-contain"
          />
        </a>

        {/* CTA Buttons */}
        <div className="flex items-center gap-4">
          <a
            href="tel:+19547733006"
            className="hidden md:flex items-center gap-2 text-jbl-text hover:text-jbl-white transition-colors text-sm font-medium"
          >
            <Phone className="w-4 h-4 text-jbl-cta" />
            +1 954-773-3006
          </a>
          <a
            href="https://wa.me/19547733006"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-jbl-cta hover:bg-jbl-cta-hover text-white font-medium py-2.5 px-5 rounded-full transition-all hover:scale-105"
          >
            <MessageCircle className="w-5 h-5" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>
        </div>
      </div>
    </motion.header>
  );
}
