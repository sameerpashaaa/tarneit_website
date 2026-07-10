import ScrollytellingSection from '@/components/home/ScrollytellingSection';
import ProductCategories from '@/components/home/ProductCategories';
import FeaturesSection from '@/components/home/FeaturesSection';
import PopularProducts from '@/components/home/PopularProducts';
import Testimonials from '@/components/home/Testimonials';
import StoreDetailsSection from '@/components/home/StoreDetailsSection';
import NewsletterSection from '@/components/home/NewsletterSection';
import { db } from '@/db';
import { products } from '@/db/schema';
import { eq } from 'drizzle-orm';

export const dynamic = "force-dynamic";

export default async function HomePage() {
  // Fetch featured products
  let featuredProducts = [];
  try {
    featuredProducts = await db
      .select()
      .from(products)
      .where(eq(products.featured, true))
      .limit(8);
  } catch (err) {
    console.warn("⚠️ Database connection failed on homepage. Loading fallback premium mock products instead.");
    featuredProducts = [
      { id: 1, name: 'Premium Beef Scotch Fillet', price: '32.99', unit: 'kg', image: '/images/products/beef-scotch-fillet.jpg', inStock: true },
      { id: 2, name: 'Tender Lamb Chops', price: '22.99', unit: 'kg', image: '/images/products/lamb-chops.jpg', inStock: true },
      { id: 3, name: 'Whole Free-Range Chicken', price: '8.99', unit: 'kg', image: '/images/products/whole-chicken.jpg', inStock: true },
      { id: 4, name: 'Marinated Beef Kebabs', price: '19.99', unit: 'kg', image: '/images/products/beef-kebabs.jpg', inStock: true },
      { id: 5, name: 'Beef T-Bone Steak', price: '28.99', unit: 'kg', image: '/images/products/beef-tbone-steak.jpg', inStock: true },
      { id: 6, name: 'Lamb Leg (Whole)', price: '19.99', unit: 'kg', image: '/images/products/lamb-leg.jpg', inStock: true },
      { id: 7, name: 'Chicken Breast Fillets', price: '14.99', unit: 'kg', image: '/images/products/chicken-breast.jpg', inStock: true },
      { id: 8, name: 'Premium Beef Mince', price: '15.99', unit: 'kg', image: '/images/products/beef-mince.jpg', inStock: true },
    ];
  }

  return (
    <>
      <ScrollytellingSection />
      <div className="relative z-20 bg-brand-surface">
        <ProductCategories />
        <FeaturesSection />
        <PopularProducts products={featuredProducts} />
        <Testimonials />
        <StoreDetailsSection />
        <NewsletterSection />
      </div>
    </>
  );
}
