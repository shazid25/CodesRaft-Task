import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { customerReviews } from "../data/reviews";

const CustomerReviews = () => {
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
          Testimonials
        </span>
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary mt-3">
          What Our Customers Say
        </h2>
        <div className="w-16 h-0.5 bg-accent mx-auto mt-4" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {customerReviews.slice(0, 3).map((review, i) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="bg-surface p-8 rounded-sm relative group hover:shadow-lg transition-shadow duration-500"
          >
            <Quote
              size={40}
              className="text-accent/10 absolute top-6 right-6"
            />
            <div className="flex items-center gap-1 mb-4">
              {[...Array(5)].map((_, j) => (
                <Star
                  key={j}
                  size={14}
                  className={
                    j < review.rating
                      ? "fill-accent text-accent"
                      : "fill-border text-border"
                  }
                />
              ))}
            </div>
            <h4 className="font-heading text-lg font-semibold text-primary mb-3">
              {review.title}
            </h4>
            <p className="text-muted text-sm leading-relaxed mb-6">
              "{review.text}"
            </p>
            <div className="flex items-center gap-3 pt-4 border-t border-border">
              <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
                <span className="text-accent text-sm font-bold">
                  {review.avatar}
                </span>
              </div>
              <div>
                <p className="font-semibold text-sm text-primary">
                  {review.name}
                </p>
                <p className="text-xs text-muted">
                  Purchased: {review.product}
                </p>
              </div>
              {review.verified && (
                <span className="ml-auto text-[10px] font-bold uppercase tracking-wider text-success bg-success/10 px-2 py-1 rounded-full">
                  Verified
                </span>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default CustomerReviews;
