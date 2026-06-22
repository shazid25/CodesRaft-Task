import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Check } from "lucide-react";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubscribed(true);
      setEmail("");
      setTimeout(() => setIsSubscribed(false), 4000);
    }
  };

  return (
    <section className="py-24 bg-cream relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />

      <div className="max-w-3xl mx-auto px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="text-accent text-sm font-semibold uppercase tracking-[0.3em]">
            Stay Updated
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mt-3">
            Join the ARTISAN Circle
          </h2>
          <p className="text-muted mt-4 max-w-lg mx-auto leading-relaxed">
            Subscribe for exclusive access to new collections, design tips,
            and members-only offers. No spam, just beautiful things.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-10 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto"
          >
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-6 py-4 bg-surface border border-border rounded-sm text-sm focus:outline-none focus:border-accent transition-colors duration-300 placeholder:text-muted/50"
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className={`px-8 py-4 rounded-sm text-sm font-semibold uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 ${
                isSubscribed
                  ? "bg-success text-white"
                  : "bg-primary hover:bg-secondary text-white"
              }`}
            >
              {isSubscribed ? (
                <>
                  <Check size={16} />
                  Subscribed!
                </>
              ) : (
                <>
                  Subscribe
                  <Send size={14} />
                </>
              )}
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Newsletter;
