import { motion } from "motion/react";

export default function About() {
  return (
    <section className="py-24 bg-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Image */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl overflow-hidden aspect-[3/4] shadow-2xl border border-white/5"
        >
          <img 
            src="https://i.imgur.com/FxtDEFb.png" 
            alt="Luiz Carlos Lessa - Owner of JBL Renovation" 
            className="w-full h-full object-cover object-top"
          />
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <h2 className="text-sm font-bold tracking-widest text-jbl-cta uppercase">
            About JBL Renovation
          </h2>
          <h3 className="text-3xl md:text-4xl font-bold text-jbl-white leading-tight">
            Crafting Premium Living Spaces in South Florida
          </h3>
          
          <div className="space-y-4 text-jbl-text text-lg leading-relaxed">
            <p>
              With over <strong>11+ years of experience in the US</strong>, JBL Renovation is dedicated to transforming houses into luxury homes. We specialize in high-end renovations, paying meticulous attention to every texture, measurement, and finish.
            </p>
            <p>
              Led by a reliable, detail-oriented, and professional team, we guarantee that your project is completed on time and exceeds expectations. From flawless flooring to custom kitchens, quality is standard in everything we build.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/10 mt-8">
            <div>
              <p className="text-4xl font-bold text-jbl-white mb-2">11<span className="text-jbl-cta">+</span></p>
              <p className="text-sm text-jbl-text">Years Experience</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-jbl-white mb-2">100<span className="text-jbl-cta">%</span></p>
              <p className="text-sm text-jbl-text">Satisfaction Guaranteed</p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
