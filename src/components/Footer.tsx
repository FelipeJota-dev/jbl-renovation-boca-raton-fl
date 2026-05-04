import { Phone, MessageCircle, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="pt-24 pb-12 bg-jbl-bg border-t border-white/10 relative overflow-hidden">
      <div className="absolute inset-0 bg-jbl-cta/5 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-jbl-white mb-6">
          Ready to transform your home?
        </h2>
        <p className="text-xl text-jbl-text mb-12">
          Get your free estimate today.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a
            href="https://wa.me/19547733006"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-jbl-cta hover:bg-jbl-cta-hover text-white font-semibold py-4 px-8 rounded-full transition-all hover:scale-105"
          >
            <MessageCircle className="w-6 h-6" />
            WhatsApp Us
          </a>
          <a
            href="tel:+19547733006"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-jbl-white border border-white/10 font-semibold py-4 px-8 rounded-full transition-all"
          >
            <Phone className="w-6 h-6" />
            +1 954-773-3006
          </a>
        </div>

        <div className="border-t border-white/10 pt-12 flex flex-col items-center">
          <img 
            src="https://i.imgur.com/zOvi8Yl.png" 
            alt="JBL Renovation" 
            className="h-16 w-auto mb-6 opacity-80"
          />
          <div className="flex gap-4 mb-8">
            <a href="https://www.instagram.com/jblrenovation/" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-colors text-white">
              <Instagram className="w-5 h-5" />
            </a>
          </div>
          <p className="text-jbl-text text-sm">
            © {new Date().getFullYear()} JBL Renovation. All rights reserved.<br/>
            Boca Raton, FL
          </p>
        </div>
      </div>
    </footer>
  );
}
