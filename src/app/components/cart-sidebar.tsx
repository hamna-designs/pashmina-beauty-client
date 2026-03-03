import { useCart } from '../context/cart-context';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router';
import { ImageWithFallback } from './image/ImageWithFallback';

export function CartSidebar() {
  const { items, isCartOpen, setIsCartOpen, updateQuantity, removeFromCart, getSubtotal, getTotalItems } = useCart();

  const subtotal = getSubtotal();
  const shipping = subtotal > 0 ? (subtotal > 100 ? 0 : 12) : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <>
      {/* Overlay */}
      {isCartOpen && (
        <div
          className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-40 transition-opacity duration-300"
          onClick={() => setIsCartOpen(false)}
        />
      )}

      {/* Cart Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-[100vw] sm:max-w-[420px] md:w-[400px] lg:w-[420px] bg-background shadow-2xl z-50 transform transition-transform duration-500 ease-out ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 sm:p-6 border-b border-border">
            <div>
              <h2 className="font-serif text-xl sm:text-2xl text-foreground">Shopping Cart</h2>
              <p className="text-[10px] sm:text-xs text-muted-foreground mt-1 tracking-wide">
                {getTotalItems()} {getTotalItems() === 1 ? 'item' : 'items'}
              </p>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-[3px] border border-border hover:border-accent hover:bg-accent/10 transition-all duration-300 flex items-center justify-center touch-manipulation"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5 text-foreground" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-3 sm:py-4">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <p className="text-muted-foreground text-sm mb-6">Your cart is empty</p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="px-8 py-3 border border-foreground/20 text-foreground text-xs tracking-[0.2em] uppercase rounded-[3px] hover:border-foreground/50 transition-all duration-300"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              <div className="space-y-3 sm:space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 sm:gap-4 p-3 sm:p-4 bg-card border border-border rounded-[3px] hover:border-accent/30 transition-all duration-300"
                  >
                    <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-[3px] overflow-hidden flex-shrink-0 bg-secondary/20">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 flex flex-col">
                      <div className="flex justify-between items-start mb-1.5 sm:mb-2">
                        <div className="min-w-0 flex-1">
                          <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.18em] sm:tracking-[0.2em] text-muted-foreground mb-0.5 sm:mb-1">
                            {item.category}
                          </p>
                          <h3 className="font-serif text-sm sm:text-base text-foreground truncate">{item.name}</h3>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-muted-foreground hover:text-accent transition-colors p-1 flex-shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-auto">
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-7 h-7 rounded-[3px] border border-border hover:border-accent hover:bg-accent/10 transition-all duration-300 flex items-center justify-center touch-manipulation"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs sm:text-sm w-7 sm:w-8 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-7 h-7 rounded-[3px] border border-border hover:border-accent hover:bg-accent/10 transition-all duration-300 flex items-center justify-center touch-manipulation"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <p className="text-accent font-serif text-base sm:text-lg">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {items.length > 0 && (
            <div className="border-t border-border p-4 sm:p-6 bg-secondary/30">
              <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
                <div className="flex justify-between text-xs sm:text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-foreground">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs sm:text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-foreground">
                    {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between text-xs sm:text-sm">
                  <span className="text-muted-foreground">Tax</span>
                  <span className="text-foreground">${tax.toFixed(2)}</span>
                </div>
                <div className="pt-2 sm:pt-3 border-t border-border flex justify-between">
                  <span className="font-serif text-base sm:text-lg text-foreground">Total</span>
                  <span className="font-serif text-xl sm:text-2xl text-accent">${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <Link
                  to="/checkout"
                  onClick={() => setIsCartOpen(false)}
                  className="block w-full py-3 sm:py-4 rounded-[3px] bg-foreground text-primary-foreground text-[10px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.2em] hover:bg-foreground/90 transition-all duration-300 hover:shadow-lg hover:shadow-foreground/10 text-center"
                >
                  Proceed to Checkout
                </Link>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="w-full py-3 sm:py-4 rounded-[3px] border border-foreground/20 text-foreground text-[10px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.2em] hover:border-foreground/50 transition-all duration-300"
                >
                  Continue Shopping
                </button>
              </div>

              {subtotal < 100 && subtotal > 0 && (
                <p className="text-center text-[10px] sm:text-xs text-muted-foreground mt-3 sm:mt-4">
                  Add ${(100 - subtotal).toFixed(2)} more for free shipping
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
