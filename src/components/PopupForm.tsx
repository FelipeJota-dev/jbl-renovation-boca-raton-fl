import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, MessageCircle } from "lucide-react";

export default function PopupForm() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Show after 2 minutes (120000 ms)
    const initialTimer = setTimeout(() => {
      setIsOpen(true);
    }, 120000);

    // Repeat every 2 minutes if closed
    const repeatTimer = setInterval(() => {
      setIsOpen(true);
    }, 120000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(repeatTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-jbl-bg/80 backdrop-blur-sm p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="bg-jbl-bg border border-white/10 p-8 rounded-2xl max-w-md w-full shadow-2xl relative text-center"
          >
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-2 text-jbl-text hover:text-white bg-white/5 hover:bg-white/10 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <img 
              src="https://i.imgur.com/zOvi8Yl.png" 
              alt="JBL Renovation" 
              className="h-12 w-auto mx-auto mb-6"
            />
            
            <h3 className="text-2xl font-bold text-white mb-2">Get Your Free Estimate Today</h3>
            <p className="text-jbl-text mb-8">
              Ready to transform your home? Contact us now on WhatsApp to discuss your high-end renovation project.
            </p>

            <a
              href="https://wa.me/19547733006"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-4 rounded-xl transition-colors"
            >
              <MessageCircle className="w-6 h-6" />
              Chat on WhatsApp
            </a>
            
            <button 
              onClick={() => setIsOpen(false)}
              className="mt-4 text-sm text-jbl-text hover:text-white transition-colors"
            >
              Not right now
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
