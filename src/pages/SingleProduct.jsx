import { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, ShoppingBag, Check, ChevronRight, Minus, Plus } from "lucide-react";
import { useAppContext } from "../context/AppContext";
import ImageGallery from "../components/ImageGallery";
import ProductCard from "../components/ProductCard";

const SingleProduct = () => {
  const { id } = useParams();
  const { products, addToCart } = useAppContext();
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);

  const product = products.find((p) => p._id === id);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter((p) => p.category === product.category && p._id !== product._id)
      .slice(0, 4);
  }, [product, products]);

  if (!product) {
    return (
      <div className="pt-28 pb-24 max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-24"
        >
          <p className="font-heading text-3xl text-primary mb-4">Product not found</p>
          <Link
            to="/products"
            className="text-accent hover:text-accent-dark transition-colors font-medium"
          >
            ← Back to Shop
          </Link>
        </motion.div>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product._id);
    }
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const discount = Math.round(
    ((product.price - product.offerPrice) / product.price) * 100
  );

  return (
    <div className="pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 text-sm text-muted mb-8"
        >
          <Link to="/" className="hover:text-accent transition-colors">Home</Link>
          <ChevronRight size={14} />
          <Link to="/products" className="hover:text-accent transition-colors">Shop</Link>
          <ChevronRight size={14} />
          <Link to={`/products/${product.category}`} className="hover:text-accent transition-colors">
            {product.category}
          </Link>
          <ChevronRight size={14} />
          <span className="text-primary">{product.name}</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <ImageGallery images={product.image} productName={product.name} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-4">
              {product.isNewArrival && (
                <span className="bg-primary text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1">
                  New Arrival
                </span>
              )}
              {product.isBestSeller && (
                <span className="bg-success text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1">
                  Best Seller
                </span>
              )}
            </div>

            <p className="text-accent text-sm font-semibold uppercase tracking-[0.3em] mb-2">
              {product.category}
            </p>
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-primary leading-tight">
              {product.name}
            </h1>

            <div className="flex items-center gap-3 mt-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={
                      i < Math.floor(product.rating)
                        ? "fill-accent text-accent"
                        : "fill-border text-border"
                    }
                  />
                ))}
              </div>
              <span className="text-sm text-muted">
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>

            <div className="flex items-baseline gap-3 mt-6">
              <span className="font-heading text-4xl font-bold text-primary">
                ${product.offerPrice}
              </span>
              {product.price > product.offerPrice && (
                <>
                  <span className="text-xl text-muted line-through">
                    ${product.price}
                  </span>
                  <span className="bg-accent/10 text-accent text-sm font-bold px-2 py-0.5 rounded">
                    Save {discount}%
                  </span>
                </>
              )}
            </div>

            <div className="mt-8 border-t border-border pt-8">
              {product.description.map((desc, i) => (
                <p key={i} className="text-muted leading-relaxed mb-3">
                  {desc}
                </p>
              ))}
            </div>

            {product.features && (
              <div className="mt-6">
                <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-primary mb-3">
                  Features
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {product.features.map((feat) => (
                    <div key={feat} className="flex items-center gap-2">
                      <Check size={14} className="text-accent flex-shrink-0" />
                      <span className="text-sm text-muted">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {product.colors && (
              <div className="mt-6">
                <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-primary mb-3">
                  Color: {product.colors[selectedColor]}
                </h3>
                <div className="flex gap-2">
                  {product.colors.map((color, i) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(i)}
                      className={`px-4 py-2 text-xs font-medium rounded-sm border transition-all duration-300 ${
                        selectedColor === i
                          ? "border-accent bg-accent/10 text-accent"
                          : "border-border text-muted hover:border-primary"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.dimensions && (
              <div className="mt-6">
                <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-primary mb-2">
                  Dimensions
                </h3>
                <p className="text-sm text-muted">{product.dimensions}</p>
              </div>
            )}

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <div className="flex items-center border border-border rounded-sm overflow-hidden">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 flex items-center justify-center hover:bg-cream transition-colors"
                >
                  <Minus size={16} className="text-muted" />
                </button>
                <span className="w-12 h-12 flex items-center justify-center font-medium border-x border-border">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-12 flex items-center justify-center hover:bg-cream transition-colors"
                >
                  <Plus size={16} className="text-muted" />
                </button>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
                className={`flex-1 flex items-center justify-center gap-3 py-4 text-sm font-semibold uppercase tracking-widest transition-all duration-300 rounded-sm ${
                  addedToCart
                    ? "bg-success text-white"
                    : "bg-primary hover:bg-secondary text-white"
                }`}
              >
                {addedToCart ? (
                  <>
                    <Check size={18} />
                    Added to Cart!
                  </>
                ) : (
                  <>
                    <ShoppingBag size={18} />
                    Add to Cart
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>
        </div>

        {relatedProducts.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-24"
          >
            <h2 className="font-heading text-3xl font-bold text-primary mb-8">
              You Might Also Like
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p, i) => (
                <ProductCard key={p._id} product={p} index={i} />
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default SingleProduct;