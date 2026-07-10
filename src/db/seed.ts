import { db } from './index';
import { categories, products } from './schema';

async function seed() {
  console.log('🌱 Seeding database...');

  try {
    // Insert categories
    const categoryData = [
      { name: 'Beef', slug: 'beef', description: 'Premium quality beef cuts' },
      { name: 'Lamb', slug: 'lamb', description: 'Fresh lamb from local farms' },
      { name: 'Chicken', slug: 'chicken', description: 'Free-range chicken products' },
      { name: 'Goat', slug: 'goat', description: 'Tender goat meat' },
      { name: 'Specialty', slug: 'specialty', description: 'Marinated and specialty products' },
    ];

    console.log('Inserting categories...');
    const insertedCategories = await db.insert(categories).values(categoryData).returning();
    console.log(`✓ Inserted ${insertedCategories.length} categories`);

    // Create a map of category slugs to IDs
    const categoryMap = insertedCategories.reduce((acc, cat) => {
      acc[cat.slug] = cat.id;
      return acc;
    }, {} as Record<string, number>);

    // Insert products
    const productData = [
      // Beef
      {
        name: 'Premium Beef Mince',
        slug: 'premium-beef-mince',
        categoryId: categoryMap['beef'],
        price: '15.99',
        unit: 'kg',
        description: 'Lean premium quality beef mince, perfect for burgers and meatballs',
        image: '/images/products/beef-mince.jpg',
        inStock: true,
        featured: true,
      },
      {
        name: 'Beef Rump Steak',
        slug: 'beef-rump-steak',
        categoryId: categoryMap['beef'],
        price: '24.99',
        unit: 'kg',
        description: 'Tender rump steak, ideal for grilling',
        image: '/images/products/beef-rump-steak.jpg',
        inStock: true,
        featured: true,
      },
      {
        name: 'Beef T-Bone Steak',
        slug: 'beef-tbone-steak',
        categoryId: categoryMap['beef'],
        price: '28.99',
        unit: 'kg',
        description: 'Classic T-bone steak with rich flavor',
        image: '/images/products/beef-tbone-steak.jpg',
        inStock: true,
        featured: true,
      },
      {
        name: 'Beef Diced',
        slug: 'beef-diced',
        categoryId: categoryMap['beef'],
        price: '18.99',
        unit: 'kg',
        description: 'Diced beef perfect for curries and stews',
        image: '/images/products/beef-diced.jpg',
        inStock: true,
        featured: false,
      },
      {
        name: 'Beef Scotch Fillet',
        slug: 'beef-scotch-fillet',
        categoryId: categoryMap['beef'],
        price: '32.99',
        unit: 'kg',
        description: 'Premium scotch fillet steak',
        image: '/images/products/beef-scotch-fillet.jpg',
        inStock: true,
        featured: true,
      },

      // Lamb
      {
        name: 'Lamb Leg',
        slug: 'lamb-leg',
        categoryId: categoryMap['lamb'],
        price: '19.99',
        unit: 'kg',
        description: 'Whole lamb leg, perfect for roasting',
        image: '/images/products/lamb-leg.jpg',
        inStock: true,
        featured: true,
      },
      {
        name: 'Lamb Chops',
        slug: 'lamb-chops',
        categoryId: categoryMap['lamb'],
        price: '22.99',
        unit: 'kg',
        description: 'Tender lamb chops for grilling',
        image: '/images/products/lamb-chops.jpg',
        inStock: true,
        featured: true,
      },
      {
        name: 'Lamb Mince',
        slug: 'lamb-mince',
        categoryId: categoryMap['lamb'],
        price: '16.99',
        unit: 'kg',
        description: 'Fresh lamb mince',
        image: '/images/products/lamb-mince.jpg',
        inStock: true,
        featured: false,
      },
      {
        name: 'Lamb Shoulder',
        slug: 'lamb-shoulder',
        categoryId: categoryMap['lamb'],
        price: '17.99',
        unit: 'kg',
        description: 'Lamb shoulder, great for slow cooking',
        image: '/images/products/lamb-shoulder.jpg',
        inStock: true,
        featured: false,
      },

      // Chicken
      {
        name: 'Whole Chicken',
        slug: 'whole-chicken',
        categoryId: categoryMap['chicken'],
        price: '8.99',
        unit: 'kg',
        description: 'Fresh whole chicken',
        image: '/images/products/whole-chicken.jpg',
        inStock: true,
        featured: true,
      },
      {
        name: 'Chicken Breast Fillets',
        slug: 'chicken-breast-fillets',
        categoryId: categoryMap['chicken'],
        price: '14.99',
        unit: 'kg',
        description: 'Skinless chicken breast fillets',
        image: '/images/products/chicken-breast.jpg',
        inStock: true,
        featured: true,
      },
      {
        name: 'Chicken Thigh Fillets',
        slug: 'chicken-thigh-fillets',
        categoryId: categoryMap['chicken'],
        price: '12.99',
        unit: 'kg',
        description: 'Juicy chicken thigh fillets',
        image: '/images/products/chicken-thigh.jpg',
        inStock: true,
        featured: false,
      },
      {
        name: 'Chicken Wings',
        slug: 'chicken-wings',
        categoryId: categoryMap['chicken'],
        price: '9.99',
        unit: 'kg',
        description: 'Fresh chicken wings',
        image: '/images/products/chicken-wings.jpg',
        inStock: true,
        featured: false,
      },
      {
        name: 'Chicken Drumsticks',
        slug: 'chicken-drumsticks',
        categoryId: categoryMap['chicken'],
        price: '10.99',
        unit: 'kg',
        description: 'Chicken drumsticks',
        image: '/images/products/chicken-drumsticks.jpg',
        inStock: true,
        featured: false,
      },

      // Goat
      {
        name: 'Goat Curry Cut',
        slug: 'goat-curry-cut',
        categoryId: categoryMap['goat'],
        price: '16.99',
        unit: 'kg',
        description: 'Goat meat cut for curry',
        image: '/images/products/goat-curry-cut.jpg',
        inStock: true,
        featured: false,
      },
      {
        name: 'Goat Leg',
        slug: 'goat-leg',
        categoryId: categoryMap['goat'],
        price: '18.99',
        unit: 'kg',
        description: 'Tender goat leg',
        image: '/images/products/goat-leg.jpg',
        inStock: true,
        featured: false,
      },

      // Specialty
      {
        name: 'Beef Kebabs (Marinated)',
        slug: 'beef-kebabs-marinated',
        categoryId: categoryMap['specialty'],
        price: '19.99',
        unit: 'kg',
        description: 'Pre-marinated beef kebabs ready for BBQ',
        image: '/images/products/beef-kebabs.jpg',
        inStock: true,
        featured: true,
      },
      {
        name: 'Chicken Kebabs (Marinated)',
        slug: 'chicken-kebabs-marinated',
        categoryId: categoryMap['specialty'],
        price: '16.99',
        unit: 'kg',
        description: 'Pre-marinated chicken kebabs',
        image: '/images/products/chicken-kebabs.jpg',
        inStock: true,
        featured: false,
      },
      {
        name: 'Beef Sausages',
        slug: 'beef-sausages',
        categoryId: categoryMap['specialty'],
        price: '14.99',
        unit: 'kg',
        description: 'Halal beef sausages',
        image: '/images/products/beef-sausages.jpg',
        inStock: true,
        featured: false,
      },
      {
        name: 'Lamb Kofta',
        slug: 'lamb-kofta',
        categoryId: categoryMap['specialty'],
        price: '17.99',
        unit: 'kg',
        description: 'Spiced lamb kofta skewers',
        image: '/images/products/lamb-kofta.jpg',
        inStock: true,
        featured: false,
      },
    ];

    console.log('Inserting products...');
    const insertedProducts = await db.insert(products).values(productData).returning();
    console.log(`✓ Inserted ${insertedProducts.length} products`);

    console.log('✅ Database seeded successfully!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
}

seed()
  .then(() => process.exit(0))
  .catch(() => process.exit(1));
