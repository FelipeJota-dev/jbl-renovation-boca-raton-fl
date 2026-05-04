import { motion } from "motion/react";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Michael R.",
    text: "Professional, reliable, and high-quality work. Highly recommended!",
  },
  {
    name: "Sarah T.",
    text: "Outstanding work from start to finish. Everything looks seamless and professional.",
  },
  {
    name: "David C.",
    text: "Very reliable business, best in South Florida!",
  },
  {
    name: "Jennifer L.",
    text: "We've worked with them for over 5 years — always excellent.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-white/5 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-widest text-jbl-cta uppercase mb-3"
          >
            Social Proof
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-jbl-white"
          >
            What Our Clients Say
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 rounded-2xl bg-jbl-bg border border-white/5 shadow-xl relative"
            >
              {/* Quote Mark */}
              <div className="absolute top-6 right-8 text-6xl text-white/5 font-serif leading-none">"</div>
              
              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-jbl-text text-lg italic mb-6 relative z-10 leading-relaxed">
                "{review.text}"
              </p>
              <h4 className="font-semibold text-jbl-white">— {review.name}</h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
