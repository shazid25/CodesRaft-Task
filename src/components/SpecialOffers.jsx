import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

const SpecialOffers = () => {
  const { products, addToCart } = useAppContext();
  const offerProduct = products.find((p) => p._id === "prod_sf_001");

  if (!offerProduct) return null;

  const discount = Math.round(
    ((offerProduct.price - offerProduct.offerPrice) / offerProduct.price) * 100
  );

  return (
    <section className="py-24 bg-primary overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -top-8 -left-8 w-32 h-32 border border-accent/20 rounded-full" />
            <div className="absolute -bottom-8 -right-8 w-48 h-48 border border-accent/10 rounded-full" />
            <div className="relative rounded-sm overflow-hidden aspect-square">
              <img
                src={offerProduct.image[0]}
                alt={offerProduct.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-6 right-6 w-20 h-20 bg-accent rounded-full flex flex-col items-center justify-center">
                <span className="text-white text-xl font-bold leading-none">{discount}%</span>
                <span className="text-white/80 text-[10px] uppercase tracking-wider">Off</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-white"
          >
            <span className="text-accent text-sm font-semibold uppercase tracking-[0.3em]">
              Limited Time Offer
            </span>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mt-4 leading-tight">
              {offerProduct.name}
            </h2>
            <p className="text-white/60 text-lg mt-6 leading-relaxed max-w-md">
              {offerProduct.description[0]}
            </p>

            <div className="flex items-center gap-4 mt-8">
              <span className="font-heading text-5xl font-bold text-accent">
                ${offerProduct.offerPrice}
              </span>
              <span className="text-2xl text-white/30 line-through">
                ${offerProduct.price}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8">
              {offerProduct.features.map((feat) => (
                <div key={feat} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-accent rounded-full" />
                  <span className="text-white/70 text-sm">{feat}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mt-10">
              <button
                onClick={() => addToCart(offerProduct._id)}
                className="group inline-flex items-center justify-center gap-3 bg-accent hover:bg-accent-dark text-white px-8 py-4 text-sm font-semibold uppercase tracking-widest transition-all duration-300 rounded-sm"
              >
                Add to Cart
              </button>
              <Link
                to={`/product/${offerProduct._id}`}
                className="group inline-flex items-center justify-center gap-3 border border-white/30 hover:border-white text-white px-8 py-4 text-sm font-semibold uppercase tracking-widest transition-all duration-300 rounded-sm hover:bg-white/10"
              >
                View Details
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default SpecialOffers;
