import { motion } from "framer-motion";
import { useAppContext } from "../context/AppContext";
import ProductCard from "./ProductCard";

const BestSellers = () => {
  const { products } = useAppContext();
  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 4);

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
          Most Loved
        </span>
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mt-3">
          Best Sellers
        </h2>
        <div className="w-16 h-0.5 bg-accent mx-auto mt-4" />
        <p className="text-muted mt-4 max-w-lg mx-auto leading-relaxed">
          Our most popular pieces chosen by thousands of happy customers
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {bestSellers.map((product, i) => (
          <ProductCard key={product._id} product={product} index={i} />
        ))}
      </div>
    </section>
  );
};

export default BestSellers;
