import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useAppContext } from "../context/AppContext";
import ProductCard from "./ProductCard";

const FeaturedProducts = () => {
  const { products } = useAppContext();
  const featured = products.filter((p) => p.isNewArrival || p.isBestSeller).slice(0, 8);

  return (
    <section className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-16"
        >
          <div>
            <span className="text-accent text-sm font-semibold uppercase tracking-[0.3em]">
              Handpicked
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mt-3">
              Featured Collection
            </h2>
            <div className="w-16 h-0.5 bg-accent mt-4" />
          </div>
          <Link
            to="/products"
            className="group inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-accent hover:text-accent-dark transition-colors duration-300 mt-6 md:mt-0"
          >
            View All
            <ArrowRight
              size={16}
              className="group-hover:translate-x-1 transition-transform duration-300"
            />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product, i) => (
            <ProductCard key={product._id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
