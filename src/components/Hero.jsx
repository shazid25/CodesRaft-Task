import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-primary">
      <div className="absolute inset-0 opacity-40">
        <img
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=80"
          alt="Modern living room"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full py-32">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-8"
          >
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
            <span className="text-white/80 text-sm font-medium tracking-wide">
              New Collection 2026
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-[1.05] mb-6"
          >
            Craft Your
            <br />
            <span className="text-gradient">Perfect</span>
            <br />
            Space
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-white/70 text-lg md:text-xl leading-relaxed mb-10 max-w-lg"
          >
            Discover handcrafted furniture designed with timeless elegance.
            Each piece tells a story of quality materials and meticulous artisanship.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              to="/products"
              className="group inline-flex items-center justify-center gap-3 bg-accent hover:bg-accent-dark text-white px-8 py-4 text-sm font-semibold uppercase tracking-widest transition-all duration-300 rounded-sm"
            >
              Explore Collection
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform duration-300"
              />
            </Link>
            <Link
              to="/products/Sofas"
              className="group inline-flex items-center justify-center gap-3 border border-white/30 hover:border-white text-white px-8 py-4 text-sm font-semibold uppercase tracking-widest transition-all duration-300 rounded-sm hover:bg-white/10"
            >
              View Sofas
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="flex items-center gap-12 mt-16 pt-8 border-t border-white/10"
          >
            <div>
              <div className="font-heading text-3xl font-bold text-white">200+</div>
              <div className="text-white/50 text-sm mt-1">Curated Pieces</div>
            </div>
            <div>
              <div className="font-heading text-3xl font-bold text-white">15k+</div>
              <div className="text-white/50 text-sm mt-1">Happy Homes</div>
            </div>
            <div>
              <div className="font-heading text-3xl font-bold text-white">4.9</div>
              <div className="text-white/50 text-sm mt-1">Avg. Rating</div>
            </div>
          </motion.div>
        </div>
      </div>

      
    </section>
  );
};

export default Hero;
