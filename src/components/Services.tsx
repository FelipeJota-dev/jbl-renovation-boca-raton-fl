import { motion } from "motion/react";
import { Grid, Archive, ChefHat, Sofa, Zap, Hammer } from "lucide-react";

const services = [
  {
    title: "Flooring Installation",
    description: "Flawless luxury vinyl, hardwood, and tile installations that foundation your home's elegance.",
    icon: Grid,
  },
  {
    title: "Custom Closets",
    description: "Tailor-made organizational spaces combining functionality with premium aesthetic finishes.",
    icon: Archive,
  },
  {
    title: "Kitchen Remodeling",
    description: "Modern, high-end kitchens designed to be the breathtaking heart of your home.",
    icon: ChefHat, // Using ChefHat metaphorically for kitchen/culinary space
  },
  {
    title: "Living Room Renovations",
    description: "Luxurious open-concept transformations to elevate your everyday living experience.",
    icon: Sofa,
  },
  {
    title: "Electrical & Carpentry",
    description: "Precise custom woodworking and safe, modern lighting solutions.",
    icon: Zap,
  },
  {
    title: "Custom Home Renovations",
    description: "End-to-end bespoke remodeling tailored exactly to your unique vision.",
    icon: Hammer,
  },
];

export default function Services() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-jbl-cta/5 via-jbl-bg to-jbl-bg pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-bold tracking-widest text-jbl-cta uppercase mb-3"
          >
            Our Expertise
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold text-jbl-white"
          >
            Premium Remodeling Services
          </motion.h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-jbl-cta/30 hover:bg-white/[0.04] transition-all"
              >
                <div className="h-12 w-12 rounded-xl bg-jbl-bg border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:border-jbl-cta/50 transition-all duration-300">
                  <Icon className="w-6 h-6 text-jbl-cta" />
                </div>
                <h4 className="text-xl font-semibold text-jbl-white mb-3">{service.title}</h4>
                <p className="text-jbl-text leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
