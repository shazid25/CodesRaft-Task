import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, ArrowRight, Trash2 } from "lucide-react";
import { useAppContext } from "../context/AppContext";
import CartItem from "../components/CartItem";
import OrderSummary from "../components/OrderSummary";

const Cart = () => {
  const { cartItems, products, totalCartAmount, clearCart, navigate } = useAppContext();
  const cartEntries = Object.entries(cartItems).filter(([_, qty]) => qty > 0);

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <div className="flex items-center gap-2 text-sm text-muted mb-4">
            <Link to="/" className="hover:text-accent transition-colors">Home</Link>
            <span>/</span>
            <span className="text-primary">Cart</span>
          </div>
          <div className="flex items-center justify-between">
            <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary">
              Shopping Cart
            </h1>
            {cartEntries.length > 0 && (
              <button
                onClick={clearCart}
                className="flex items-center gap-2 text-sm text-muted hover:text-error transition-colors duration-300"
              >
                <Trash2 size={16} />
                Clear All
              </button>
            )}
          </div>
        </motion.div>

        {cartEntries.length > 0 ? (
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <AnimatePresence>
                {cartEntries.map(([id, qty]) => (
                  <CartItem key={id} productId={id} quantity={qty} />
                ))}
              </AnimatePresence>

              <div className="mt-8">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-dark transition-colors uppercase tracking-widest"
                >
                  ← Continue Shopping
                </Link>
              </div>
            </div>

            <div>
              <OrderSummary
                cartItems={cartItems}
                products={products}
                totalCartAmount={totalCartAmount}
              >
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => navigate("/checkout")}
                  className="w-full flex items-center justify-center gap-3 bg-primary hover:bg-secondary text-white py-4 text-sm font-semibold uppercase tracking-widest transition-all duration-300 rounded-sm"
                >
                  Proceed to Checkout
                  <ArrowRight size={16} />
                </motion.button>
              </OrderSummary>
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <div className="w-24 h-24 bg-cream rounded-full flex items-center justify-center mx-auto mb-8">
              <ShoppingBag size={40} className="text-accent/40" />
            </div>
            <h2 className="font-heading text-3xl font-bold text-primary mb-3">
              Your cart is empty
            </h2>
            <p className="text-muted max-w-md mx-auto mb-8">
              Looks like you haven't added any items yet. Start exploring our
              curated collection and find something you love.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-3 bg-primary hover:bg-secondary text-white px-8 py-4 text-sm font-semibold uppercase tracking-widest transition-all duration-300 rounded-sm"
            >
              Start Shopping
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Cart;
