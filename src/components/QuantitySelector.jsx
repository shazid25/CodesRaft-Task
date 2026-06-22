const QuantitySelector = ({ quantity, onIncrease, onDecrease, size = "md" }) => {
  const sizeClasses = size === "sm" ? "w-7 h-7 text-sm" : "w-9 h-9 text-base";
  const countClasses = size === "sm" ? "w-8 text-sm" : "w-10 text-base";

  return (
    <div className="flex items-center border border-border rounded-lg overflow-hidden">
      <button
        onClick={onDecrease}
        className={`${sizeClasses} flex items-center justify-center hover:bg-primary hover:text-white transition-colors duration-200 text-muted`}
      >
        −
      </button>
      <span className={`${countClasses} text-center font-medium select-none`}>
        {quantity}
      </span>
      <button
        onClick={onIncrease}
        className={`${sizeClasses} flex items-center justify-center hover:bg-primary hover:text-white transition-colors duration-200 text-muted`}
      >
        +
      </button>
    </div>
  );
};

export default QuantitySelector;
