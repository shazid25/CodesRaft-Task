import { Truck, Shield } from "lucide-react";

const OrderSummary = ({ cartItems, products, totalCartAmount, children }) => {
  const shipping = totalCartAmount >= 500 ? 0 : 49;
  const tax = Math.round(totalCartAmount * 0.08 * 100) / 100;
  const grandTotal = Math.round((totalCartAmount + shipping + tax) * 100) / 100;

  const itemCount = Object.values(cartItems).reduce((sum, qty) => sum + qty, 0);

  return (
    <div className="bg-surface rounded-sm p-6 lg:p-8 border border-border sticky top-24">
      <h3 className="font-heading text-xl font-bold text-primary mb-6">
        Order Summary
      </h3>

      <div className="space-y-3 mb-6 pb-6 border-b border-border">
        {Object.entries(cartItems).map(([id, qty]) => {
          const product = products.find((p) => p._id === id);
          if (!product) return null;
          return (
            <div key={id} className="flex justify-between text-sm">
              <span className="text-muted truncate mr-4">
                {product.name} × {qty}
              </span>
              <span className="text-primary font-medium flex-shrink-0">
                ${(product.offerPrice * qty).toFixed(2)}
              </span>
            </div>
          );
        })}
      </div>

      <div className="space-y-3 mb-6 pb-6 border-b border-border">
        <div className="flex justify-between text-sm">
          <span className="text-muted">Subtotal ({itemCount} items)</span>
          <span className="text-primary font-medium">${totalCartAmount.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted">Shipping</span>
          <span className={`font-medium ${shipping === 0 ? "text-success" : "text-primary"}`}>
            {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted">Tax (8%)</span>
          <span className="text-primary font-medium">${tax.toFixed(2)}</span>
        </div>
      </div>

      <div className="flex justify-between mb-6">
        <span className="font-heading text-lg font-bold text-primary">Total</span>
        <span className="font-heading text-2xl font-bold text-primary">
          ${grandTotal.toFixed(2)}
        </span>
      </div>

      {children}

      {shipping > 0 && (
        <div className="mt-4 flex items-center gap-2 text-xs text-muted bg-cream p-3 rounded-sm">
          <Truck size={14} className="text-accent flex-shrink-0" />
          <span>Add ${(500 - totalCartAmount).toFixed(2)} more for free shipping</span>
        </div>
      )}

      <div className="mt-4 flex items-center gap-2 text-xs text-muted">
        <Shield size={14} className="text-success flex-shrink-0" />
        <span>Secure checkout with 256-bit encryption</span>
      </div>
    </div>
  );
};

export default OrderSummary;
