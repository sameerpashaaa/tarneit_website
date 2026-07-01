import Link from 'next/link';
import ProductCard from '@/components/products/ProductCard';

interface Product {
  id: number;
  name: string;
  price: string;
  unit: string;
  image: string | null;
  inStock: boolean;
}

interface PopularProductsProps {
  products: Product[];
}

export default function PopularProducts({ products }: PopularProductsProps) {
  return (
    <section className="py-16 md:py-24 bg-brand-surface relative overflow-hidden" id="featured-products">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        <div className="text-center mb-12 md:mb-16">
          <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-brand-secondary font-sans">Customer Favorites</span>
          <h2 className="font-serif text-3xl md:text-5xl text-brand-neutral font-bold tracking-tight mt-2 md:mt-3">
            Best Sellers & Fresh Cuts.
          </h2>
          <p className="text-brand-neutral/70 text-sm md:text-base mt-3 md:mt-4 max-w-2xl mx-auto font-sans">
            Taste the craftsmanship. Explore our most popular selection of premium meats, prepared fresh by our local butchers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 mb-12 md:mb-16">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              price={parseFloat(product.price)}
              unit={product.unit}
              image={product.image || undefined}
              inStock={product.inStock}
            />
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/products"
            className="inline-flex px-8 py-4 text-xs font-bold uppercase tracking-wider text-white rounded-sm bg-brand-primary hover:bg-brand-primary-60 shadow-md transition-all duration-300 hover:scale-[1.01] items-center justify-center"
            style={{ minWidth: '180px', minHeight: '44px' }}
          >
            Explore All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
