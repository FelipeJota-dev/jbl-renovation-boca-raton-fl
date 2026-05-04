import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Eye } from "lucide-react";

export default function RealTimeProof() {
  const [viewers, setViewers] = useState(7);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show after a few seconds
    const initialShow = setTimeout(() => {
      setIsVisible(true);
    }, 5000);

    // Fluctuate viewers slightly to look real
    const interval = setInterval(() => {
      setViewers(prev => {
        const change = Math.random() > 0.5 ? 1 : -1;
        const newCount = prev + change;
        return newCount > 3 && newCount < 18 ? newCount : prev; // Keep between 4 and 17
      });
    }, 15000);

    return () => {
      clearTimeout(initialShow);
      clearInterval(interval);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 50, opacity: 0 }}
          className="fixed bottom-6 left-6 z-40 bg-jbl-bg/90 backdrop-blur-md border border-white/10 rounded-lg py-2 px-4 shadow-xl flex items-center gap-3"
        >
          <div className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-jbl-cta opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-jbl-cta"></span>
          </div>
          <span className="text-white text-sm font-medium flex items-center gap-1.5">
            <Eye className="w-4 h-4 text-jbl-text" />
            {viewers} people viewing this site now
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
