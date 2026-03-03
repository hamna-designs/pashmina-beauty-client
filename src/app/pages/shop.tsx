import { useState } from 'react';
import { Link } from 'react-router';
import { Search, ChevronDown, ShoppingBag } from 'lucide-react';
import { GoldParticles } from '../components/gold-particles';
import { ImageWithFallback } from '../components/image/ImageWithFallback';
import { products } from '../data/products';
import { useCart } from '../context/cart-context';

const categories = ['All', 'Serum', 'Moisturizer', 'Cleanser', 'Mask', 'Toner', 'Eye Care'];
const concerns = ['Anti-Aging', 'Hydration', 'Brightening', 'Acne', 'Sensitivity', 'Dark Circles', 'Fine Lines', 'Puffiness'];
const ingredientFreeOptions = ['Paraben', 'Sulfate', 'Fragrance', 'Alcohol', 'Silicone', 'Phthalate'];

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>([]);
  const [selectedIngredientFree, setSelectedIngredientFree] = useState<string[]>([]);
  const [showConcerns, setShowConcerns] = useState(false);
  const [showIngredients, setShowIngredients] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { addToCart } = useCart();

  const filteredProducts = products.filter((product) => {
    const categoryMatch = selectedCategory === 'All' || product.category === selectedCategory;
    const concernsMatch = selectedConcerns.length === 0 || 
      selectedConcerns.some(concern => product.concerns.includes(concern));
    const ingredientMatch = selectedIngredientFree.length === 0 || 
      selectedIngredientFree.every(ingredient => product.ingredientFree.includes(ingredient));
    const searchMatch = searchQuery === '' || 
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    return categoryMatch && concernsMatch && ingredientMatch && searchMatch;
  });

  const toggleConcern = (concern: string) => {
    setSelectedConcerns(prev => 
      prev.includes(concern) 
        ? prev.filter(c => c !== concern)
        : [...prev, concern]
    );
  };

  const toggleIngredient = (ingredient: string) => {
    setSelectedIngredientFree(prev => 
      prev.includes(ingredient) 
        ? prev.filter(i => i !== ingredient)
        : [...prev, ingredient]
    );
  };

  return (
    <div className="relative min-h-screen bg-background">
      <GoldParticles />
      <div className="pt-20 sm:pt-24 pb-12 sm:pb-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
          <div className="mb-8 sm:mb-12 pt-4 sm:pt-8">
            <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-foreground mb-2 sm:mb-3">
              Shop Collection
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground max-w-xl">
              Indulge in our exclusive range of premium beauty products
            </p>
          </div>

          <div className="mb-8 sm:mb-12 max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 sm:left-5 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 sm:pl-14 pr-4 sm:pr-6 py-3 sm:py-4 rounded-[3px] border-2 border-border bg-card text-foreground placeholder:text-muted-foreground focus:border-accent focus:outline-none transition-all duration-300 text-xs sm:text-sm"
              />
            </div>
          </div>

          <div className="mb-10 sm:mb-16 space-y-4 sm:space-y-6">
            {/* Category Filter */}
            <div>
              <h3 className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4 text-center">
                Category
              </h3>
              <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 sm:px-6 py-1.5 sm:py-2 text-[9px] sm:text-[10px] uppercase tracking-[0.18em] sm:tracking-[0.2em] transition-all duration-300 rounded-[3px] ${
                      selectedCategory === category
                        ? 'bg-foreground text-primary-foreground hover:bg-foreground/90 shadow-lg shadow-foreground/10'
                        : 'border border-foreground/20 text-foreground hover:border-foreground/50'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-3 sm:gap-4">
                <div className="bg-card border-2 border-border rounded-[3px] overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-accent/40">
                  <button
                    onClick={() => setShowConcerns(!showConcerns)}
                    className="flex items-center justify-between w-full p-4 sm:p-5 hover:bg-secondary/30 transition-colors"
                  >
                    <div className="text-left">
                      <h3 className="text-[9px] sm:text-[10px] uppercase tracking-[0.25em] sm:tracking-[0.3em] text-foreground">
                        Skin Concerns
                      </h3>
                      <p className="text-[9px] sm:text-[10px] text-muted-foreground mt-1">
                        {selectedConcerns.length > 0 
                          ? `${selectedConcerns.length} selected` 
                          : 'Select your concerns'}
                      </p>
                    </div>
                    <ChevronDown className={`w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent transition-transform duration-300 ${showConcerns ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {showConcerns && (
                    <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-2 border-t border-border/50 animate-fade-in-up">
                      {selectedConcerns.length > 0 && (
                        <button
                          onClick={() => setSelectedConcerns([])}
                          className="mb-3 text-[10px] text-accent hover:text-accent/80 transition-colors flex items-center gap-1"
                        >
                          <span className="text-sm">×</span> Clear selection
                        </button>
                      )}
                      <div className="flex flex-wrap gap-2">
                        {concerns.map((concern) => (
                          <button
                            key={concern}
                            onClick={() => toggleConcern(concern)}
                            className={`px-3 py-2 text-[10px] tracking-wide transition-all duration-300 rounded-[3px] border-2 ${
                              selectedConcerns.includes(concern)
                                ? 'bg-blush text-foreground border-accent shadow-lg shadow-accent/20'
                                : 'bg-white text-muted-foreground border-border hover:border-accent/60 hover:bg-blush/20'
                            }`}
                          >
                            {concern}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="bg-card border-2 border-border rounded-[3px] overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-accent/40">
                  <button
                    onClick={() => setShowIngredients(!showIngredients)}
                    className="flex items-center justify-between w-full p-4 sm:p-5 hover:bg-secondary/30 transition-colors"
                  >
                    <div className="text-left">
                      <h3 className="text-[9px] sm:text-[10px] uppercase tracking-[0.25em] sm:tracking-[0.3em] text-foreground">
                        Free From
                      </h3>
                      <p className="text-[9px] sm:text-[10px] text-muted-foreground mt-1">
                        {selectedIngredientFree.length > 0 
                            ? `${selectedIngredientFree.length} selected` 
                            : 'Select ingredients to avoid'}
                      </p>
                    </div>
                    <ChevronDown className={`w-3.5 h-3.5 sm:w-4 sm:h-4 text-accent transition-transform duration-300 ${showIngredients ? 'rotate-180' : ''}`} />
                  </button>
                  
                  {showIngredients && (
                    <div className="px-4 sm:px-5 pb-4 sm:pb-5 pt-2 border-t border-border/50 animate-fade-in-up">
                      {selectedIngredientFree.length > 0 && (
                        <button
                          onClick={() => setSelectedIngredientFree([])}
                          className="mb-3 text-[10px] text-accent hover:text-accent/80 transition-colors flex items-center gap-1"
                        >
                          <span className="text-sm">×</span> Clear selection
                        </button>
                      )}
                      <div className="flex flex-wrap gap-2">
                        {ingredientFreeOptions.map((ingredient) => (
                          <button
                            key={ingredient}
                            onClick={() => toggleIngredient(ingredient)}
                            className={`px-3 py-2 text-[10px] tracking-wide transition-all duration-300 rounded-[3px] border-2 ${
                              selectedIngredientFree.includes(ingredient)
                                ? 'bg-blush text-foreground border-accent shadow-lg shadow-accent/20'
                                : 'bg-white text-muted-foreground border-border hover:border-accent/60 hover:bg-blush/20'
                            }`}
                          >
                            {ingredient}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Responsive: 2 per row, more rounded. Desktop: 3 per row, subtle radius */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
            {filteredProducts.map((product) => (
              <div key={product.id} className="group relative">
                <Link
                  to={`/shop/${product.id}`}
                  className="block"
                >
                  <div className="bg-card border border-border overflow-hidden rounded-2xl lg:rounded-[3px] transition-all duration-500 hover:shadow-xl hover:shadow-accent/10 hover:border-accent">
                    <div className="aspect-square relative overflow-hidden bg-secondary/20">
                      <ImageWithFallback
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-all duration-500" />
                    </div>
                    
                    <div className="p-4 sm:p-6">
                      <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.18em] sm:tracking-[0.2em] text-muted-foreground mb-1.5 sm:mb-2">
                        {product.category}
                      </p>
                      <h3 className="font-serif text-lg sm:text-xl text-foreground mb-1.5 sm:mb-2 group-hover:text-accent transition-colors" style={{ fontWeight: 400 }}>
                        {product.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4 line-clamp-2">
                        {product.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <p className="text-base sm:text-lg text-accent">
                          ${product.price}
                        </p>
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            addToCart(product, 1);
                          }}
                          className="text-foreground/40 hover:text-accent transition-all duration-300 opacity-0 group-hover:opacity-100 hover:scale-110"
                          aria-label="Quick add to cart"
                        >
                          <ShoppingBag className="w-5 h-5" strokeWidth={1.5} />
                        </button>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-sm tracking-wider">
                No products found matching your filters
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}