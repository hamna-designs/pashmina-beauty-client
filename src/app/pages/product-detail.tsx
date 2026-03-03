import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router';
import { Minus, Plus, ShoppingBag, ArrowLeft, Star } from 'lucide-react';
import { GoldParticles } from '../components/gold-particles';
import { ImageWithFallback } from '../components/image/ImageWithFallback';
import { products } from '../data/products';
import { useCart } from '../context/cart-context';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  
  const product = products.find((p) => p.id === id);
  
  if (!product) {
    return (
      <div className="relative min-h-screen bg-background">
        <GoldParticles />
        <div className="pt-20 sm:pt-24 pb-12 sm:pb-20">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 text-center">
            <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl text-foreground mb-4">Product Not Found</h1>
            <Link to="/shop" className="text-accent hover:underline">
              Return to Shop
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Get related products (same category, different product)
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const decreaseQuantity = () => setQuantity(Math.max(1, quantity - 1));
  const increaseQuantity = () => setQuantity(quantity + 1);

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, false);
    navigate('/checkout');
  };

  return (
    <div className="relative min-h-screen bg-background">
      <GoldParticles />
      <div className="pt-20 sm:pt-24 pb-12 sm:pb-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
          <div className="mb-6 sm:mb-8 text-[10px] sm:text-xs uppercase tracking-wider text-muted-foreground">
            <Link to="/" className="hover:text-foreground transition-colors">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/shop" className="hover:text-foreground transition-colors">Shop</Link>
            <span className="mx-2">/</span>
            <span className="text-foreground truncate max-w-[120px] sm:max-w-none inline-block align-bottom">{product.name}</span>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 mb-12 sm:mb-20">
            <div className="aspect-square border border-border rounded-xl sm:rounded-2xl lg:rounded-3xl relative overflow-hidden group bg-secondary/20 shadow-lg transition-all duration-500 hover:border-accent hover:shadow-xl hover:shadow-accent/10">
              <ImageWithFallback
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>

            {/* Product Info */}
            <div className="flex flex-col">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                {product.category}
              </p>
              <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-4" style={{ fontWeight: 400 }}>
                {product.name}
              </h1>
              <p className="text-3xl text-accent mb-6">
                ${product.price}
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                {product.description}
              </p>

              {/* Concerns Addressed */}
              {product.concerns.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-xs uppercase tracking-[0.2em] text-foreground mb-3">Concerns Addressed</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.concerns.map((concern) => (
                      <span
                        key={concern}
                        className="px-3 py-1.5 text-xs bg-secondary text-foreground border border-border rounded-full"
                      >
                        {concern}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Ingredient Free */}
              {product.ingredientFree.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-xs uppercase tracking-[0.2em] text-foreground mb-3">Free From</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.ingredientFree.map((ingredient) => (
                      <span
                        key={ingredient}
                        className="px-3 py-1.5 text-xs bg-foreground/5 text-foreground border border-foreground/20 rounded-full"
                      >
                        {ingredient}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity Selector */}
              <div className="mb-6">
                <h3 className="text-xs uppercase tracking-[0.2em] text-foreground mb-3">Quantity</h3>
                <div className="flex items-center gap-4">
                  <button
                    onClick={decreaseQuantity}
                    className="w-10 h-10 rounded-full border-2 border-border hover:border-accent hover:bg-accent/10 hover:text-accent transition-all duration-300 flex items-center justify-center"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-lg w-12 text-center font-serif">{quantity}</span>
                  <button
                    onClick={increaseQuantity}
                    className="w-10 h-10 rounded-full border-2 border-border hover:border-accent hover:bg-accent/10 hover:text-accent transition-all duration-300 flex items-center justify-center"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex gap-4 mb-8">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-4 rounded-full border-2 border-foreground text-foreground text-xs uppercase tracking-[0.2em] hover:bg-foreground hover:text-primary-foreground transition-all duration-300"
                >
                  Add to Cart
                </button>
                <button
                  onClick={handleBuyNow}
                  className="flex-1 py-4 rounded-full bg-foreground text-primary-foreground text-xs uppercase tracking-[0.2em] hover:bg-foreground/90 hover:shadow-xl hover:shadow-foreground/10 transition-all duration-300"
                >
                  Buy Now
                </button>
              </div>

              {/* Key Ingredients */}
              <div className="border-t border-border pt-6">
                <h3 className="text-xs uppercase tracking-[0.2em] text-foreground mb-4">Key Ingredients</h3>
                <ul className="space-y-2">
                  {product.keyIngredients.map((ingredient, index) => (
                    <li key={index} className="text-sm text-muted-foreground flex items-start">
                      <span className="text-accent mr-2">•</span>
                      {ingredient}
                    </li>
                  ))}
                </ul>
              </div>

              {/* How to Use */}
              <div className="border-t border-border pt-6 mt-6">
                <h3 className="text-xs uppercase tracking-[0.2em] text-foreground mb-4">How to Use</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {product.howToUse}
                </p>
              </div>
            </div>
          </div>

          {/* Reviews Section */}
          <div className="border-t border-border pt-12 mb-20">
            <h2 className="font-serif text-3xl text-foreground mb-8" style={{ fontWeight: 400 }}>
              Customer Reviews
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {[1, 2].map((review) => (
                <div key={review} className="border border-border p-6 bg-card">
                  <div className="flex items-center gap-1 mb-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-4 h-4 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                    "This product has transformed my routine. The quality is exceptional and the results are visible after just a few uses. Highly recommend!"
                  </p>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">
                    — Verified Customer
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="border-t border-border pt-12">
              <h2 className="font-serif text-3xl text-foreground mb-8 text-center" style={{ fontWeight: 400 }}>
                You May Also Like
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {relatedProducts.map((relatedProduct) => (
                  <Link
                    key={relatedProduct.id}
                    to={`/shop/${relatedProduct.id}`}
                    className="group"
                  >
                    <div className="bg-card border border-border overflow-hidden rounded-2xl transition-all duration-500 hover:shadow-xl hover:shadow-accent/10 hover:border-accent">
                      <div className="aspect-square relative overflow-hidden bg-secondary/20">
                        <ImageWithFallback
                          src={relatedProduct.image}
                          alt={relatedProduct.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-all duration-500" />
                      </div>
                      <div className="p-6">
                        <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2">
                          {relatedProduct.category}
                        </p>
                        <h3 className="font-serif text-xl text-foreground mb-2 group-hover:text-accent transition-colors" style={{ fontWeight: 400 }}>
                          {relatedProduct.name}
                        </h3>
                        <p className="text-lg text-accent">
                          ${relatedProduct.price}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      </div>
  );
}