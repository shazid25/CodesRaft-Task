import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CreditCard, Banknote, Smartphone, Check, ArrowLeft } from "lucide-react";
import { useAppContext } from "../context/AppContext";
import OrderSummary from "../components/OrderSummary";
import toast from "react-hot-toast";

const paymentMethods = [
  { id: "card", label: "Credit / Debit Card", icon: CreditCard },
  { id: "bKash", label: "bKash", icon: Smartphone },
  { id: "cod", label: "Cash on Delivery", icon: Banknote },
];

const Checkout = () => {
  const { cartItems, products, totalCartAmount, clearCart, navigate } = useAppContext();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState("card");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
  });

  const cartEntries = Object.entries(cartItems).filter(([_, qty]) => qty > 0);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    const required = ["firstName", "lastName", "email", "street", "city", "state", "zipcode", "country"];
    const missing = required.filter((f) => !formData[f].trim());

    if (missing.length > 0) {
      toast.error("Please fill in all required fields");
      return;
    }

    setOrderPlaced(true);
    clearCart();

    setTimeout(() => {
      navigate("/");
    }, 4000);
  };

  if (orderPlaced) {
    return (
      <div className="pt-28 pb-24">
        <div className="max-w-xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center py-20"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-24 h-24 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-8"
            >
              <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center">
                <Check size={32} className="text-white" />
              </div>
            </motion.div>
            <h2 className="font-heading text-3xl font-bold text-primary mb-3">
              Order Placed Successfully!
            </h2>
            <p className="text-muted max-w-md mx-auto mb-2">
              Thank you for your order. We'll send you a confirmation email
              with your order details shortly.
            </p>
            <p className="text-sm text-muted mb-8">Redirecting to homepage...</p>
            <Link
              to="/"
              className="inline-flex items-center gap-3 bg-primary hover:bg-secondary text-white px-8 py-4 text-sm font-semibold uppercase tracking-widest transition-all duration-300 rounded-sm"
            >
              Back to Home
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  if (cartEntries.length === 0) {
    return (
      <div className="pt-28 pb-24">
        <div className="max-w-xl mx-auto px-6 lg:px-8 text-center py-20">
          <h2 className="font-heading text-3xl font-bold text-primary mb-3">
            Your cart is empty
          </h2>
          <p className="text-muted mb-8">Add some items before checking out.</p>
          <Link
            to="/products"
            className="inline-flex items-center gap-3 bg-primary hover:bg-secondary text-white px-8 py-4 text-sm font-semibold uppercase tracking-widest rounded-sm transition-all duration-300"
          >
            Shop Now
          </Link>
        </div>
      </div>
    );
  }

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
            <Link to="/cart" className="hover:text-accent transition-colors">Cart</Link>
            <span>/</span>
            <span className="text-primary">Checkout</span>
          </div>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary">
            Checkout
          </h1>
        </motion.div>

        <form onSubmit={handlePlaceOrder}>
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-surface rounded-sm p-6 lg:p-8 border border-border"
              >
                <h2 className="font-heading text-xl font-bold text-primary mb-6">
                  Customer Information
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-cream border border-border rounded-sm text-sm focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-cream border border-border rounded-sm text-sm focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-cream border border-border rounded-sm text-sm focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-cream border border-border rounded-sm text-sm focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-surface rounded-sm p-6 lg:p-8 border border-border"
              >
                <h2 className="font-heading text-xl font-bold text-primary mb-6">
                  Shipping Address
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                      Street Address *
                    </label>
                    <input
                      type="text"
                      name="street"
                      value={formData.street}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-cream border border-border rounded-sm text-sm focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                        City *
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-cream border border-border rounded-sm text-sm focus:outline-none focus:border-accent transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                        State *
                      </label>
                      <input
                        type="text"
                        name="state"
                        value={formData.state}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-cream border border-border rounded-sm text-sm focus:outline-none focus:border-accent transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                        ZIP Code *
                      </label>
                      <input
                        type="text"
                        name="zipcode"
                        value={formData.zipcode}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-cream border border-border rounded-sm text-sm focus:outline-none focus:border-accent transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                      Country *
                    </label>
                    <input
                      type="text"
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-cream border border-border rounded-sm text-sm focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-surface rounded-sm p-6 lg:p-8 border border-border"
              >
                <h2 className="font-heading text-xl font-bold text-primary mb-6">
                  Payment Method
                </h2>
                <div className="space-y-3">
                  {paymentMethods.map((method) => (
                    <label
                      key={method.id}
                      className={`flex items-center gap-4 p-4 rounded-sm border cursor-pointer transition-all duration-300 ${selectedPayment === method.id
                          ? "border-accent bg-accent/5"
                          : "border-border hover:border-muted"
                        }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={method.id}
                        checked={selectedPayment === method.id}
                        onChange={() => setSelectedPayment(method.id)}
                        className="sr-only"
                      />
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${selectedPayment === method.id
                            ? "border-accent"
                            : "border-border"
                          }`}
                      >
                        {selectedPayment === method.id && (
                          <div className="w-2.5 h-2.5 bg-accent rounded-full" />
                        )}
                      </div>
                      <method.icon
                        size={20}
                        className={
                          selectedPayment === method.id
                            ? "text-accent"
                            : "text-muted"
                        }
                      />
                      <span
                        className={`font-medium text-sm ${selectedPayment === method.id
                            ? "text-primary"
                            : "text-muted"
                          }`}
                      >
                        {method.label}
                      </span>
                    </label>
                  ))}
                </div>
              </motion.div>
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
                  type="submit"
                  className="w-full flex items-center justify-center gap-3 bg-accent hover:bg-accent-dark text-white py-4 text-sm font-semibold uppercase tracking-widest transition-all duration-300 rounded-sm"
                >
                  Place Order
                </motion.button>
              </OrderSummary>

              <div className="mt-4">
                <Link
                  to="/cart"
                  className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent transition-colors"
                >
                  <ArrowLeft size={14} />
                  Back to Cart
                </Link>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
