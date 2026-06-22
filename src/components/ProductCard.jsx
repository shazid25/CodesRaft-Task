import { motion } from "framer-motion";
import { ShoppingBag, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

const ProductCard = ({ product, index = 0 }) => {
  const { addToCart } = useAppContext();

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative bg-surface rounded-sm overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
    >
      <Link to={`/product/${product._id}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-cream">
          <img
            src={product.image[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />

          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />

          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.isNewArrival && (
              <span className="bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1">
                New
              </span>
            )}
            {product.price > product.offerPrice && (
              <span className="bg-accent text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1">
                -{Math.round(((product.price - product.offerPrice) / product.price) * 100)}%
              </span>
            )}
            {product.isBestSeller && (
              <span className="bg-success text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1">
                Best Seller
              </span>
            )}
          </div>
        </div>
      </Link>

      <div className="p-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent mb-1">
          {product.category}
        </p>
        <Link to={`/product/${product._id}`}>
          <h3 className="font-heading text-lg font-semibold text-primary leading-tight mb-2 group-hover:text-accent transition-colors duration-300">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={12}
              className={
                i < Math.floor(product.rating)
                  ? "fill-accent text-accent"
                  : "fill-border text-border"
              }
            />
          ))}
          <span className="text-xs text-muted ml-1">({product.reviewCount})</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-heading text-xl font-bold text-primary">
              ${product.offerPrice}
            </span>
            {product.price > product.offerPrice && (
              <span className="text-sm text-muted line-through">
                ${product.price}
              </span>
            )}
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.preventDefault();
              addToCart(product._id);
            }}
            className="w-10 h-10 bg-primary hover:bg-accent text-white rounded-full flex items-center justify-center transition-colors duration-300"
          >
            <ShoppingBag size={16} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;