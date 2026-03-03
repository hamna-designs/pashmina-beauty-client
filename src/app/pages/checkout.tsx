import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useCart } from '../context/cart-context';
import { GoldParticles } from '../components/gold-particles';
import { ImageWithFallback } from '../components/image/ImageWithFallback';

export default function CheckoutPage() {
  const { items, getSubtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = getSubtotal();
  const shipping = subtotal > 100 ? 0 : 12;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderPlaced(true);
    setTimeout(() => {
      clearCart();
      navigate('/');
    }, 3000);
  };

  if (items.length === 0 && !orderPlaced) {
    return (
      <div className="relative min-h-screen bg-background">
        <GoldParticles />
        <div className="pt-24 sm:pt-32 pb-12 sm:pb-20 min-h-screen flex items-center justify-center px-4">
          <div className="text-center">
            <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl text-foreground mb-3 sm:mb-4">Your cart is empty</h1>
            <p className="text-sm sm:text-base text-muted-foreground mb-6 sm:mb-8">Add some products to continue</p>
            <Link
              to="/shop"
              className="inline-block px-6 sm:px-8 py-2.5 sm:py-3 bg-foreground text-primary-foreground text-[10px] sm:text-xs tracking-[0.2em] uppercase rounded-full hover:bg-foreground/90 transition-all duration-300"
            >
              Shop Collection
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="relative min-h-screen bg-background">
        <GoldParticles />
        <div className="pt-24 sm:pt-32 pb-12 sm:pb-20 min-h-screen flex items-center justify-center px-4">
          <div className="text-center animate-fade-in-up">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-blush mx-auto mb-4 sm:mb-6 flex items-center justify-center">
              <svg className="w-8 h-8 sm:w-10 sm:h-10 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl text-foreground mb-3 sm:mb-4">Order Placed Successfully!</h1>
            <p className="text-sm text-muted-foreground mb-2">Thank you for your purchase</p>
            <p className="text-xs sm:text-sm text-muted-foreground">Redirecting to homepage...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-background">
      <GoldParticles />
      <div className="pt-20 sm:pt-24 pb-12 sm:pb-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
          {/* Header */}
          <div className="mb-12 pt-8">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-foreground mb-3">
              Checkout
            </h1>
            <p className="text-sm text-muted-foreground">
              Complete your purchase
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Left Column - Forms */}
              <div className="lg:col-span-2 space-y-8">
                {/* Shipping Information */}
                <div className="bg-card border-2 border-border rounded-3xl p-8">
                  <h2 className="font-serif text-2xl text-foreground mb-6">Shipping Information</h2>
                  
                  <div className="space-y-5">
                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                          First Name
                        </label>
                        <input
                          type="text"
                          required
                          className="w-full px-4 py-3 rounded-full border-2 border-border bg-background text-foreground focus:border-accent focus:outline-none transition-colors text-sm"
                          placeholder="Jane"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                          Last Name
                        </label>
                        <input
                          type="text"
                          required
                          className="w-full px-4 py-3 rounded-full border-2 border-border bg-background text-foreground focus:border-accent focus:outline-none transition-colors text-sm"
                          placeholder="Doe"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        className="w-full px-4 py-3 rounded-full border-2 border-border bg-background text-foreground focus:border-accent focus:outline-none transition-colors text-sm"
                        placeholder="jane@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        className="w-full px-4 py-3 rounded-full border-2 border-border bg-background text-foreground focus:border-accent focus:outline-none transition-colors text-sm"
                        placeholder="(555) 123-4567"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                        Street Address
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 rounded-full border-2 border-border bg-background text-foreground focus:border-accent focus:outline-none transition-colors text-sm"
                        placeholder="123 Main Street"
                      />
                    </div>

                    <div className="grid md:grid-cols-3 gap-5">
                      <div>
                        <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                          City
                        </label>
                        <input
                          type="text"
                          required
                          className="w-full px-4 py-3 rounded-full border-2 border-border bg-background text-foreground focus:border-accent focus:outline-none transition-colors text-sm"
                          placeholder="New York"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                          State
                        </label>
                        <input
                          type="text"
                          required
                          className="w-full px-4 py-3 rounded-full border-2 border-border bg-background text-foreground focus:border-accent focus:outline-none transition-colors text-sm"
                          placeholder="NY"
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                          ZIP Code
                        </label>
                        <input
                          type="text"
                          required
                          className="w-full px-4 py-3 rounded-full border-2 border-border bg-background text-foreground focus:border-accent focus:outline-none transition-colors text-sm"
                          placeholder="10001"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Payment Information */}
                <div className="bg-card border-2 border-border rounded-3xl p-8">
                  <h2 className="font-serif text-2xl text-foreground mb-6">Payment Information</h2>
                  
                  <div className="space-y-5">
                    <div>
                      <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                        Card Number
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 rounded-full border-2 border-border bg-background text-foreground focus:border-accent focus:outline-none transition-colors text-sm"
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                        Cardholder Name
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 rounded-full border-2 border-border bg-background text-foreground focus:border-accent focus:outline-none transition-colors text-sm"
                        placeholder="Jane Doe"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                          Expiry Date
                        </label>
                        <input
                          type="text"
                          required
                          className="w-full px-4 py-3 rounded-full border-2 border-border bg-background text-foreground focus:border-accent focus:outline-none transition-colors text-sm"
                          placeholder="MM/YY"
                          maxLength={5}
                        />
                      </div>
                      <div>
                        <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                          CVV
                        </label>
                        <input
                          type="text"
                          required
                          className="w-full px-4 py-3 rounded-full border-2 border-border bg-background text-foreground focus:border-accent focus:outline-none transition-colors text-sm"
                          placeholder="123"
                          maxLength={3}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Order Summary */}
              <div className="lg:col-span-1">
                <div className="bg-card border-2 border-border rounded-3xl p-8 sticky top-24">
                  <h2 className="font-serif text-2xl text-foreground mb-6">Order Summary</h2>
                  
                  {/* Products */}
                  <div className="space-y-4 mb-6 max-h-64 overflow-y-auto">
                    {items.map((item) => (
                      <div key={item.id} className="flex gap-3">
                        <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-secondary/20">
                          <ImageWithFallback
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-sm text-foreground font-serif">{item.name}</h3>
                          <p className="text-xs text-muted-foreground mt-1">Qty: {item.quantity}</p>
                          <p className="text-sm text-accent mt-1">${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Totals */}
                  <div className="border-t border-border pt-6 space-y-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span className="text-foreground">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Shipping</span>
                      <span className="text-foreground">
                        {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Tax</span>
                      <span className="text-foreground">${tax.toFixed(2)}</span>
                    </div>
                    <div className="pt-3 border-t border-border flex justify-between">
                      <span className="font-serif text-lg text-foreground">Total</span>
                      <span className="font-serif text-2xl text-accent">${total.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full mt-8 py-4 rounded-full bg-foreground text-primary-foreground text-xs uppercase tracking-[0.2em] hover:bg-foreground/90 transition-all duration-300 hover:shadow-lg hover:shadow-foreground/10"
                  >
                    Place Order
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>

      </div>
  );
}