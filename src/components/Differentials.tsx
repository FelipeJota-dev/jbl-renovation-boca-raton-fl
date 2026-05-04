import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

const points = [
  "11+ Years Experience in the US",
  "High-End Finishing",
  "Reliable & On-Time Delivery",
  "Detail-Oriented Craftsmanship",
  "Fair Pricing for Premium Quality"
];

export default function Differentials() {
  return (
    <section className="py-24 bg-jbl-bg">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-bold text-jbl-white mb-12"
        >
          Why Choose JBL Renovation?
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left justify-center">
          {points.map((point, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-4 bg-white/5 p-4 rounded-xl border border-white/5"
            >
              <div className="flex-shrink-0">
                <CheckCircle2 className="w-6 h-6 text-jbl-cta" />
              </div>
              <span className="text-jbl-white font-medium text-lg">{point}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
