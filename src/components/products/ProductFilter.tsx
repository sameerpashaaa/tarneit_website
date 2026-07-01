'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Sparkles } from 'lucide-react';

interface Category {
  id: number;
  name: string;
  slug: string;
}

interface ProductFilterProps {
  categories: Category[];
}

export default function ProductFilter({ categories }: ProductFilterProps) {
  const searchParams = useSearchParams();
  const currentCategory = searchParams.get('category');

  return (
    <div className="bg-brand-surface p-6 rounded-md border border-brand-primary-90 shadow-sm">
      <div className="flex items-center space-x-2 text-brand-secondary mb-4 border-b border-brand-primary-90 pb-3">
        <Sparkles size={14} />
        <h2 className="font-serif text-lg font-bold text-brand-neutral tracking-wide">Categories</h2>
      </div>
      <ul className="space-y-1">
        <li>
          <Link
            href="/products"
            className={`block py-2.5 px-4 rounded-sm text-sm font-semibold tracking-wide transition-all duration-200 ${
              !currentCategory
                ? 'bg-brand-primary text-white shadow-sm'
                : 'text-brand-neutral/70 hover:bg-brand-primary-90 hover:text-brand-primary'
            }`}
          >
            All Products
          </Link>
        </li>
        {categories.map((category) => (
          <li key={category.id}>
            <Link
              href={`/products?category=${category.slug}`}
              className={`block py-2.5 px-4 rounded-sm text-sm font-semibold tracking-wide transition-all duration-200 ${
                currentCategory === category.slug
                  ? 'bg-brand-primary text-white shadow-sm'
                  : 'text-brand-neutral/70 hover:bg-brand-primary-90 hover:text-brand-primary'
              }`}
            >
              {category.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
