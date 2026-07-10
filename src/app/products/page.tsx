import ProductGridClient from '@/components/products/ProductGridClient';
import { db } from '@/db';
import { products, categories } from '@/db/schema';

export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  let allCategories = [];
  let allProducts = [];

  try {
    allCategories = await db.select().from(categories);
    allProducts = await db.select().from(products);
  } catch (err) {
    console.warn("⚠️ Database connection failed on products page. Loading fallback mock data.");
    
    allCategories = [
      { id: 1, name: 'Premium Beef', slug: 'beef', description: null, createdAt: new Date() },
      { id: 2, name: 'Tender Lamb', slug: 'lamb', description: null, createdAt: new Date() },
      { id: 3, name: 'Free-Range Chicken', slug: 'chicken', description: null, createdAt: new Date() },
      { id: 4, name: 'Tender Goat', slug: 'goat', description: null, createdAt: new Date() },
      { id: 5, name: 'Specialty & Marinated', slug: 'specialty', description: null, createdAt: new Date() },
    ];

    allProducts = [
      { id: 1, categoryId: 1, name: 'Premium Beef Mince', slug: 'premium-beef-mince', price: '15.99', unit: 'kg', image: '/images/products/beef-mince.jpg', inStock: true, featured: true, createdAt: new Date(), description: 'Lean premium quality beef mince, perfect for burgers and meatballs' },
      { id: 2, categoryId: 1, name: 'Beef Rump Steak', slug: 'beef-rump-steak', price: '24.99', unit: 'kg', image: '/images/products/beef-rump-steak.jpg', inStock: true, featured: true, createdAt: new Date(), description: 'Tender rump steak, ideal for grilling' },
      { id: 3, categoryId: 1, name: 'Beef T-Bone Steak', slug: 'beef-tbone-steak', price: '28.99', unit: 'kg', image: '/images/products/beef-tbone-steak.jpg', inStock: true, featured: true, createdAt: new Date(), description: 'Classic T-bone steak with rich flavor' },
      { id: 4, categoryId: 1, name: 'Beef Scotch Fillet', slug: 'beef-scotch-fillet', price: '32.99', unit: 'kg', image: '/images/products/beef-scotch-fillet.jpg', inStock: true, featured: true, createdAt: new Date(), description: 'Premium scotch fillet steak' },
      { id: 5, categoryId: 2, name: 'Lamb Leg', slug: 'lamb-leg', price: '19.99', unit: 'kg', image: '/images/products/lamb-leg.jpg', inStock: true, featured: true, createdAt: new Date(), description: 'Whole lamb leg, perfect for roasting' },
      { id: 6, categoryId: 2, name: 'Lamb Chops', slug: 'lamb-chops', price: '22.99', unit: 'kg', image: '/images/products/lamb-chops.jpg', inStock: true, featured: true, createdAt: new Date(), description: 'Tender lamb chops for grilling' },
      { id: 7, categoryId: 3, name: 'Whole Chicken', slug: 'whole-chicken', price: '8.99', unit: 'kg', image: '/images/products/whole-chicken.jpg', inStock: true, featured: true, createdAt: new Date(), description: 'Fresh whole chicken' },
      { id: 8, categoryId: 3, name: 'Chicken Breast Fillets', slug: 'chicken-breast-fillets', price: '14.99', unit: 'kg', image: '/images/products/chicken-breast.jpg', inStock: true, featured: true, createdAt: new Date(), description: 'Skinless chicken breast fillets' },
      { id: 9, categoryId: 4, name: 'Goat Curry Cut', slug: 'goat-curry-cut', price: '16.99', unit: 'kg', image: '/images/products/goat-curry-cut.jpg', inStock: false, featured: false, createdAt: new Date(), description: 'Goat meat cut for curry' },
      { id: 10, categoryId: 5, name: 'Beef Kebabs (Marinated)', slug: 'beef-kebabs-marinated', price: '19.99', unit: 'kg', image: '/images/products/beef-kebabs.jpg', inStock: true, featured: true, createdAt: new Date(), description: 'Pre-marinated beef kebabs ready for BBQ' },
    ];
  }

  return (
    <div className="bg-brand-surface min-h-[100dvh] pt-[90px] md:pt-[110px] pb-16 md:pb-24 text-brand-neutral">
      <div className="container mx-auto px-6 md:px-12">
        <ProductGridClient
          initialProducts={allProducts}
          categories={allCategories}
        />
      </div>
    </div>
  );
}
