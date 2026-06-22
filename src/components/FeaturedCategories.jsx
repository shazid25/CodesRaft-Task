import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { categories } from "../data/products";

const FeaturedCategories = () => {
  return (
    <section className="py-24 px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <span className="text-accent text-sm font-semibold uppercase tracking-[0.3em]">
          Browse By
        </span>
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mt-3">
          Our Categories
        </h2>
        <div className="w-16 h-0.5 bg-accent mx-auto mt-4" />
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.path}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <Link
              to={`/products/${cat.path}`}
              className="group block relative rounded-sm overflow-hidden aspect-[3/4]"
            >
              <img
                src={cat.image}
                alt={cat.text}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="font-heading text-xl font-bold text-white mb-0.5">
                  {cat.text}
                </h3>
                <p className="text-white/60 text-xs">{cat.description}</p>
                <div className="flex items-center gap-1 mt-2 text-accent text-xs font-medium opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  Explore <ArrowRight size={12} />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedCategories;
