'use client';

import { useState, useTransition } from 'react';
import { Search, Plus, ShoppingCart, ArrowUpRight, X, AlertCircle } from 'lucide-react';
import { useCart } from '@/context/CartContext';

interface Product {
  id: number;
  categoryId: number | null;
  name: string;
  price: string;
  unit: string;
  image: string | null;
  inStock: boolean;
  featured: boolean;
  description: string | null;
  stock?: number;
  sold?: number;
}

interface Category {
  id: number;
  name: string;
  slug: string;
}

interface ProductGridClientProps {
  initialProducts: Product[];
  categories: Category[];
}

export default function ProductGridClient({
  initialProducts,
  categories,
}: ProductGridClientProps) {
  const [productList, setProductList] = useState<Product[]>(() => 
    initialProducts.map(p => ({
      ...p,
      // Dynamic stock/sold generation to simulate real butcher stats
      stock: p.stock ?? ((p.id * 17 + 85) % 300) + 20,
      sold: p.sold ?? ((p.id * 11 + 35) % 150) + 10,
    }))
  );
  
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [isPending, startTransition] = useTransition();

  // Add Product Form State
  const [newName, setNewName] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newCategoryId, setNewCategoryId] = useState('');
  const [newUnit, setNewUnit] = useState('kg');
  const [newDescription, setNewDescription] = useState('');
  const [newImage, setNewImage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const { addItem } = useCart();
  const [addedIds, setAddedIds] = useState<Record<number, boolean>>({});

  const handleAddToCart = (product: Product) => {
    if (!product.inStock) return;
    addItem({
      id: product.id,
      name: product.name,
      price: parseFloat(product.price),
      unit: product.unit,
      image: product.image || undefined,
    });
    
    setAddedIds(prev => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds(prev => ({ ...prev, [product.id]: false }));
    }, 2000);
  };

  const handleAddProductSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!newName || !newPrice) {
      setErrorMsg('Product name and price are required.');
      return;
    }

    const priceNum = parseFloat(newPrice);
    if (isNaN(priceNum) || priceNum <= 0) {
      setErrorMsg('Please enter a valid price.');
      return;
    }

    const payload = {
      name: newName,
      categoryId: newCategoryId ? parseInt(newCategoryId) : null,
      price: priceNum.toFixed(2),
      unit: newUnit,
      description: newDescription || null,
      image: newImage || null,
      inStock: true,
      featured: false,
    };

    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        const addedProduct = await response.json();
        // Insert into list
        setProductList(prev => [
          {
            ...addedProduct,
            stock: 120, // default stock for new products
            sold: 0,
          },
          ...prev,
        ]);
        resetForm();
        setShowAddModal(false);
      } else {
        // Fallback to client-side state only if DB/API fails
        setProductList(prev => [
          {
            id: prev.length + 1000,
            ...payload,
            stock: 120,
            sold: 0,
          },
          ...prev,
        ]);
        resetForm();
        setShowAddModal(false);
      }
    } catch (err) {
      // Offline fallback
      setProductList(prev => [
        {
          id: prev.length + 1000,
          ...payload,
          stock: 120,
          sold: 0,
        },
        ...prev,
      ]);
      resetForm();
      setShowAddModal(false);
    }
  };

  const resetForm = () => {
    setNewName('');
    setNewPrice('');
    setNewCategoryId('');
    setNewUnit('kg');
    setNewDescription('');
    setNewImage('');
    setErrorMsg('');
  };

  // Filter logic
  const filteredProducts = productList.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeCategory === 'all') return matchesSearch;
    
    // Find category ID matching current category slug
    const cat = categories.find(c => c.slug === activeCategory);
    return matchesSearch && product.categoryId === cat?.id;
  });

  return (
    <div className="w-full">
      {/* Search and Header Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 pb-6 border-b border-brand-primary-90">
        <div>
          <h1 className="text-3xl font-serif font-bold text-brand-neutral tracking-tight">Products</h1>
          <p className="text-xs text-brand-neutral/60 mt-1 font-sans">
            Hand-cut artisanal fresh selections
          </p>
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          {/* Search Input Container */}
          <div className="relative flex-grow md:w-80">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-brand-neutral/40">
              <Search size={16} />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search product..."
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-brand-primary-90 focus:border-brand-primary focus:outline-none rounded-sm text-sm text-brand-neutral placeholder-brand-neutral/35 font-sans"
            />
          </div>

          {/* Add New Product Trigger Button */}
          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-brand-primary hover:bg-brand-primary-60 text-white font-bold text-xs uppercase tracking-wider rounded-sm transition-all duration-300 shadow-sm flex-shrink-0"
            style={{ height: '42px' }}
          >
            <Plus size={14} className="stroke-[3]" />
            <span>Add New Product</span>
          </button>
        </div>
      </div>

      {/* Categories Tabs Row (Pills style from layout image) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
        <button
          onClick={() => setActiveCategory('all')}
          className={`py-2 px-5 text-xs font-bold uppercase tracking-wider rounded-full transition-all duration-200 whitespace-nowrap ${
            activeCategory === 'all'
              ? 'bg-brand-primary text-white shadow-sm'
              : 'text-brand-neutral/70 hover:bg-brand-primary-90/50 hover:text-brand-primary'
          }`}
        >
          All Products
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.slug)}
            className={`py-2 px-5 text-xs font-bold uppercase tracking-wider rounded-full transition-all duration-200 whitespace-nowrap ${
              activeCategory === category.slug
                ? 'bg-brand-primary text-white shadow-sm'
                : 'text-brand-neutral/70 hover:bg-brand-primary-90/50 hover:text-brand-primary'
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Grid of Product Cards */}
      {filteredProducts.length === 0 ? (
        <div className="text-center py-20 bg-brand-primary-90/25 border border-brand-primary-90 rounded-md">
          <p className="text-brand-neutral/65 text-sm font-sans">No products found matching your criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => handleAddToCart(product)}
              className="group bg-brand-surface rounded-md border border-brand-primary-90 shadow-sm flex flex-col justify-between h-full hover:scale-[1.01] hover:shadow-md transition-all duration-300 relative cursor-pointer"
            >
              {/* Image box with grey surface */}
              <div className="relative aspect-square w-full bg-brand-primary-90/20 flex items-center justify-center overflow-hidden border-b border-brand-primary-90 p-4">
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="text-brand-primary transition-transform duration-500 group-hover:scale-105">
                    <svg className="w-14 h-14 stroke-[1.25]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 2C6.5 2 2 6.5 2 12c0 4.5 3 7.5 7 9 2 .7 4 .2 5.5-1 2-1.5 5-2 6-4.5.8-2 .5-4.5-.5-6.5-1.5-3-4.5-7-8-7z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16 11c-1 0-2 .5-2 1.5s1 1.5 2 1.5 2-.5 2-1.5-1-1.5-2-1.5z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M18 12.5h2M14 12.5H8.5c-2.5 0-4.5-1.5-4.5-3.5" />
                    </svg>
                  </div>
                )}

                {/* Arrow Circle Indicator on image hover */}
                <div className="absolute bottom-3 right-3 bg-white border border-brand-primary-90/50 p-2 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-brand-neutral hover:text-brand-primary z-10">
                  <ArrowUpRight size={14} className="stroke-[2.5]" />
                </div>

                {/* Halal Certified Flag */}
                <div className="absolute top-3 left-3 bg-[#2C5F2D] border border-white/20 rounded-sm px-2 py-0.5 shadow-sm">
                  <span className="text-[8px] font-bold text-white uppercase tracking-wider font-sans">Halal</span>
                </div>

                {!product.inStock && (
                  <div className="absolute inset-0 bg-black/45 flex items-center justify-center backdrop-blur-xs">
                    <span className="border border-brand-error text-brand-error bg-white/95 px-3 py-1 rounded-sm font-bold text-xs uppercase tracking-widest">
                      Sold Out
                    </span>
                  </div>
                )}
              </div>

              {/* Product Info below image */}
              <div className="p-4 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="font-serif text-sm font-bold text-brand-neutral leading-tight line-clamp-1 mb-1 group-hover:text-brand-primary transition-colors">
                    {product.name}
                  </h3>
                  <span className="text-xs text-brand-neutral/50 font-sans leading-none block">
                    Grade Premium A
                  </span>
                </div>

                <div className="mt-3">
                  <div className="flex items-baseline justify-between mb-3">
                    <div>
                      <span className="text-base font-serif font-bold text-brand-primary">
                        ${parseFloat(product.price).toFixed(2)}
                      </span>
                      <span className="text-[10px] text-brand-neutral/55 ml-0.5">/ {product.unit}</span>
                    </div>
                  </div>

                  {/* Stock & Sold row metadata block */}
                  <div className="flex justify-between items-center text-[10px] text-brand-neutral/50 font-bold uppercase tracking-wider border-t border-brand-primary-90/30 pt-2.5 font-sans">
                    <span className="flex items-center gap-1">
                      Stock: <span className="text-brand-neutral">{product.stock}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      Sold: <span className="text-brand-primary">{product.sold}</span>
                    </span>
                  </div>

                  {/* Add to Cart feedback toast inside card */}
                  {addedIds[product.id] && (
                    <div className="absolute bottom-4 left-4 right-4 bg-brand-secondary text-white py-1.5 rounded-sm text-center text-[10px] font-bold uppercase tracking-wider z-20 animate-in fade-in slide-in-from-bottom-2 duration-200">
                      ✓ Added to Cart
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Product Modal Drawer */}
      {showAddModal && (
        <div className="fixed inset-0 bg-brand-neutral/65 backdrop-blur-xs flex items-center justify-center z-[100] p-4">
          <div className="bg-brand-surface rounded-md border border-brand-primary-90 shadow-xl max-w-lg w-full p-8 relative animate-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-brand-primary-90">
              <h3 className="font-serif text-xl font-bold text-brand-neutral">Add New Product</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-brand-neutral/50 hover:text-brand-neutral p-1 rounded transition-colors"
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>

            {/* Error Message */}
            {errorMsg && (
              <div className="flex items-center gap-2 p-3.5 bg-brand-error/10 border border-brand-error/20 text-brand-error text-xs rounded-sm mb-5 font-sans">
                <AlertCircle size={16} />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleAddProductSubmit} className="space-y-4 font-sans">
              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-brand-neutral/65">
                  Product Name *
                </label>
                <input
                  type="text"
                  required
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="e.g. Premium Beef T-Bone"
                  className="w-full px-3 py-2 bg-white border border-brand-primary-90 focus:border-brand-primary focus:outline-none rounded-sm text-sm text-brand-neutral placeholder-brand-neutral/30"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-brand-neutral/65">
                    Category
                  </label>
                  <select
                    value={newCategoryId}
                    onChange={(e) => setNewCategoryId(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-brand-primary-90 focus:border-brand-primary focus:outline-none rounded-sm text-sm text-brand-neutral"
                  >
                    <option value="">Select Category</option>
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id.toString()}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-brand-neutral/65">
                    Selling Unit
                  </label>
                  <input
                    type="text"
                    value={newUnit}
                    onChange={(e) => setNewUnit(e.target.value)}
                    placeholder="e.g. kg, pack"
                    className="w-full px-3 py-2 bg-white border border-brand-primary-90 focus:border-brand-primary focus:outline-none rounded-sm text-sm text-brand-neutral"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-brand-neutral/65">
                    Price ($) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    placeholder="24.99"
                    className="w-full px-3 py-2 bg-white border border-brand-primary-90 focus:border-brand-primary focus:outline-none rounded-sm text-sm text-brand-neutral placeholder-brand-neutral/30"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-brand-neutral/65">
                    Image URL
                  </label>
                  <input
                    type="text"
                    value={newImage}
                    onChange={(e) => setNewImage(e.target.value)}
                    placeholder="https://..."
                    className="w-full px-3 py-2 bg-white border border-brand-primary-90 focus:border-brand-primary focus:outline-none rounded-sm text-sm text-brand-neutral placeholder-brand-neutral/30"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-brand-neutral/65">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Details about grading, farm source, cut type..."
                  className="w-full px-3 py-2 bg-white border border-brand-primary-90 focus:border-brand-primary focus:outline-none rounded-sm text-sm text-brand-neutral placeholder-brand-neutral/30 resize-none"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-brand-primary-90 mt-6">
                <button
                  type="button"
                  onClick={() => { resetForm(); setShowAddModal(false); }}
                  className="px-5 py-2.5 bg-transparent border border-brand-primary text-brand-primary hover:bg-brand-primary-90 text-xs font-bold uppercase tracking-wider rounded-sm transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-brand-primary hover:bg-brand-primary-60 text-white text-xs font-bold uppercase tracking-wider rounded-sm shadow-sm transition-all"
                >
                  Create Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
