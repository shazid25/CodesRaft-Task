import { useState, useMemo, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, ChevronDown, Grid3X3, LayoutGrid } from "lucide-react";
import { useAppContext } from "../context/AppContext";
import { categories } from "../data/products";
import ProductCard from "../components/ProductCard";

const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
  { value: "newest", label: "Newest" },
];

const Products = () => {
  const { category } = useParams();
  const { products } = useAppContext();
  const [activeCategory, setActiveCategory] = useState(category || "All");
  const [sortBy, setSortBy] = useState("featured");
  const [showSort, setShowSort] = useState(false);

  useEffect(() => {
    setActiveCategory(category || "All");
  }, [category]);

  const filteredProducts = useMemo(() => {
    let filtered = activeCategory === "All"
      ? [...products]
      : products.filter((p) => p.category === activeCategory);

    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => a.offerPrice - b.offerPrice);
        break;
      case "price-high":
        filtered.sort((a, b) => b.offerPrice - a.offerPrice);
        break;
      case "rating":
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        filtered.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
        break;
      default:
        filtered.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
    }

    return filtered;
  }, [products, activeCategory, sortBy]);

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="flex items-center gap-2 text-sm text-muted mb-4">
            <Link to="/" className="hover:text-accent transition-colors">Home</Link>
            <span>/</span>
            <span className="text-primary">Shop</span>
            {activeCategory !== "All" && (
              <>
                <span>/</span>
                <span className="text-primary">{activeCategory}</span>
              </>
            )}
          </div>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary">
            {activeCategory === "All" ? "All Products" : activeCategory}
          </h1>
          <p className="text-muted mt-2">
            {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-6 mb-10">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setActiveCategory("All")}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-widest rounded-sm transition-all duration-300 ${
                activeCategory === "All"
                  ? "bg-primary text-white"
                  : "bg-surface border border-border text-muted hover:border-primary hover:text-primary"
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat.path}
                onClick={() => setActiveCategory(cat.path)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-widest rounded-sm transition-all duration-300 ${
                  activeCategory === cat.path
                    ? "bg-primary text-white"
                    : "bg-surface border border-border text-muted hover:border-primary hover:text-primary"
                }`}
              >
                {cat.text}
              </button>
            ))}
          </div>

          <div className="relative ml-auto">
            <button
              onClick={() => setShowSort(!showSort)}
              className="flex items-center gap-2 px-4 py-2 bg-surface border border-border rounded-sm text-xs font-semibold uppercase tracking-widest text-muted hover:border-primary transition-colors duration-300"
            >
              <SlidersHorizontal size={14} />
              {sortOptions.find((s) => s.value === sortBy)?.label}
              <ChevronDown size={14} className={`transition-transform duration-300 ${showSort ? "rotate-180" : ""}`} />
            </button>

            <AnimatePresence>
              {showSort && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute right-0 top-full mt-2 bg-surface border border-border rounded-sm shadow-lg z-20 min-w-[200px]"
                >
                  {sortOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => {
                        setSortBy(option.value);
                        setShowSort(false);
                      }}
                      className={`block w-full text-left px-4 py-3 text-sm transition-colors duration-200 ${
                        sortBy === option.value
                          ? "bg-accent/10 text-accent font-medium"
                          : "text-muted hover:bg-cream"
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, i) => (
                <ProductCard key={product._id} product={product} index={i} />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24"
          >
            <p className="font-heading text-2xl text-primary mb-2">No products found</p>
            <p className="text-muted">Try a different category or check back later.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Products;