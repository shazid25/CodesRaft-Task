import { motion } from "framer-motion";
import { X } from "lucide-react";
import { Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import QuantitySelector from "./QuantitySelector";

const CartItem = ({ productId, quantity }) => {
  const { products, updateCartItem, deleteFromCart } = useAppContext();
  const product = products.find((p) => p._id === productId);

  if (!product) return null;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex gap-4 sm:gap-6 py-6 border-b border-border"
    >
      <Link
        to={`/product/${product._id}`}
        className="w-24 h-24 sm:w-32 sm:h-32 bg-cream rounded-sm overflow-hidden flex-shrink-0"
      >
        <img
          src={product.image[0]}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
        />
      </Link>

      <div className="flex-1 flex flex-col justify-between min-w-0">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-accent mb-1">
              {product.category}
            </p>
            <Link
              to={`/product/${product._id}`}
              className="font-heading text-base sm:text-lg font-semibold text-primary hover:text-accent transition-colors duration-300 truncate block"
            >
              {product.name}
            </Link>
          </div>
          <button
            onClick={() => deleteFromCart(productId)}
            className="p-1 hover:bg-error/10 rounded-full transition-colors duration-200 flex-shrink-0"
          >
            <X size={18} className="text-muted hover:text-error transition-colors" />
          </button>
        </div>

        <div className="flex items-center justify-between mt-3">
          <QuantitySelector
            quantity={quantity}
            onIncrease={() => updateCartItem(productId, quantity + 1)}
            onDecrease={() =>
              quantity > 1
                ? updateCartItem(productId, quantity - 1)
                : deleteFromCart(productId)
            }
            size="sm"
          />
          <div className="text-right">
            <p className="font-heading text-lg font-bold text-primary">
              ${(product.offerPrice * quantity).toFixed(2)}
            </p>
            {quantity > 1 && (
              <p className="text-xs text-muted">${product.offerPrice} each</p>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CartItem;
