import { motion } from "motion/react";
import { MessageCircle, Phone } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative pt-20 pb-32 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-jbl-cta/20 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        {/* Text Column */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col gap-8 z-10"
        >
          <div className="space-y-4">
            <span className="inline-block py-1 px-3 rounded-full bg-jbl-cta/10 text-jbl-cta text-sm tracking-wide font-medium border border-jbl-cta/20">
              Premium Remodeling Services
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-jbl-white leading-tight">
              High-End Home Renovations in <span className="text-jbl-cta">Boca Raton, FL</span>
            </h2>
            <p className="text-lg md:text-xl text-jbl-text max-w-xl leading-relaxed">
              Flooring, Kitchens, Closets & Custom Remodeling — Built with Precision and Quality
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="https://wa.me/19547733006"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-jbl-cta hover:bg-jbl-cta-hover text-white text-lg font-semibold py-4 px-8 rounded-full transition-all hover:shadow-[0_0_20px_rgba(0,183,235,0.4)]"
            >
              <MessageCircle className="w-5 h-5" />
              Get Free Estimate
            </a>
            <a
              href="tel:+19547733006"
              className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-jbl-white text-lg font-semibold py-4 px-8 rounded-full border border-white/10 transition-all"
            >
              <Phone className="w-5 h-5" />
              Call Now
            </a>
          </div>
          
          <div className="flex items-center gap-4 mt-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-jbl-bg bg-jbl-text/20 overflow-hidden">
                  <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="avatar" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <p className="text-sm text-jbl-text/80">Trusted by Boca Raton homeowners</p>
          </div>
        </motion.div>

        {/* Image Column */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative z-10 flex justify-end"
        >
          <div className="relative rounded-2xl overflow-hidden filter drop-shadow-2xl">
            <img 
              src="https://i.imgur.com/HVPdzjX.png" 
              alt="High-End Home Renovation" 
              className="w-full max-h-[600px] object-contain transform hover:scale-105 transition-transform duration-700"
            />
          </div>
          
          {/* Floating badge */}
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="absolute -bottom-6 -left-6 bg-jbl-bg border border-white/10 rounded-xl p-4 shadow-xl flex items-center gap-4 backdrop-blur-md"
          >
            <div className="bg-jbl-cta/20 p-3 rounded-full">
              <span className="text-jbl-cta font-bold text-xl">5.0</span>
            </div>
            <div>
              <p className="text-jbl-white font-medium text-sm">Top Rated</p>
              <p className="text-jbl-text text-xs">In South Florida</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
