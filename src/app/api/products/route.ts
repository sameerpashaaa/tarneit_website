import { NextResponse } from 'next/server';
import { db } from '@/db';
import { products, categories } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const categorySlug = searchParams.get('category');
    const featured = searchParams.get('featured');

    let allProducts: any[] = [];

    if (categorySlug) {
      const category = await db
        .select()
        .from(categories)
        .where(eq(categories.slug, categorySlug))
        .limit(1);

      if (category.length > 0) {
        allProducts = await db.select().from(products).where(eq(products.categoryId, category[0].id));
      } else {
        allProducts = [];
      }
    } else if (featured === 'true') {
      allProducts = await db.select().from(products).where(eq(products.featured, true));
    } else {
      allProducts = await db.select().from(products);
    }

    return NextResponse.json(allProducts);
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, categoryId, price, unit, description, image, inStock, featured } = body;
    
    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '') + '-' + Math.floor(Math.random() * 1000);

    const newProduct = await db
      .insert(products)
      .values({
        name,
        slug,
        categoryId: categoryId ? parseInt(categoryId) : null,
        price: price.toString(),
        unit: unit || 'kg',
        description: description || null,
        image: image || null,
        inStock: inStock !== undefined ? inStock : true,
        featured: featured !== undefined ? featured : false,
      })
      .returning();

    return NextResponse.json(newProduct[0]);
  } catch (error) {
    console.error('Error creating product:', error);
    return NextResponse.json(
      { error: 'Failed to create product' },
      { status: 500 }
    );
  }
}
