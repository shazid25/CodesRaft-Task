import { motion } from "framer-motion";
import { Truck, Shield, RotateCcw, Headphones } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "Complimentary delivery on all orders over $500. White-glove service available.",
  },
  {
    icon: Shield,
    title: "Premium Quality",
    description: "Every piece is crafted from the finest materials with a 10-year warranty.",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "Not satisfied? Return within 30 days for a full refund, no questions asked.",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Our design consultants are always ready to help you find the perfect piece.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-accent text-sm font-semibold uppercase tracking-[0.3em]">
            Why ARTISAN
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mt-3">
            The ARTISAN Promise
          </h2>
          <div className="w-16 h-0.5 bg-accent mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group text-center p-8 rounded-sm bg-cream hover:bg-primary transition-colors duration-500 cursor-default"
            >
              <div className="w-14 h-14 mx-auto mb-6 bg-accent/10 group-hover:bg-accent rounded-full flex items-center justify-center transition-colors duration-500">
                <feat.icon
                  size={24}
                  className="text-accent group-hover:text-white transition-colors duration-500"
                />
              </div>
              <h3 className="font-heading text-xl font-semibold text-primary group-hover:text-white transition-colors duration-500 mb-3">
                {feat.title}
              </h3>
              <p className="text-muted group-hover:text-white/60 text-sm leading-relaxed transition-colors duration-500">
                {feat.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
