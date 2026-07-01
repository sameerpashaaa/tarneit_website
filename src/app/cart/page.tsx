'use client';

import { useCart } from '@/context/CartContext';
import { Trash2, Plus, Minus, ShoppingBag, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';

interface CheckoutFormData {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  orderType: 'pickup' | 'delivery';
  deliveryAddress?: string;
  notes?: string;
}

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, totalPrice } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    defaultValues: {
      orderType: 'pickup',
    },
  });

  const orderType = watch('orderType');

  const onSubmit = async (data: CheckoutFormData) => {
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...data,
          items,
          totalAmount: totalPrice,
        }),
      });

      if (response.ok) {
        const result = await response.json();
        clearCart();
        alert(`Order #${result.orderId} placed successfully! We'll contact you soon.`);
        router.push('/');
      } else {
        alert('Failed to place order. Please try again.');
      }
    } catch (error) {
      alert('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="bg-brand-surface min-h-[80dvh] pt-[90px] md:pt-[110px] pb-16 md:pb-24 text-brand-neutral">
        <div className="container mx-auto px-6 md:px-12">
          <div className="max-w-md mx-auto text-center bg-brand-primary-90/30 p-10 rounded-md border border-brand-primary-90 shadow-sm">
            <div className="w-20 h-20 bg-brand-primary-90 border border-brand-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag size={36} className="text-brand-primary" />
            </div>
            <h1 className="font-serif text-3xl font-bold text-brand-neutral mb-4">Your Cart is Empty</h1>
            <p className="text-sm text-brand-neutral/70 mb-8 font-sans">
              Looks like you haven&apos;t added any premium cuts to your cart yet.
            </p>
            <Link
              href="/products"
              className="inline-flex w-full py-4 bg-brand-primary hover:bg-brand-primary-60 text-white font-bold text-xs uppercase tracking-wider rounded-sm transition-all duration-300 shadow-sm items-center justify-center hover:scale-[1.01]"
            >
              Browse Products
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-brand-surface min-h-[100dvh] pt-[90px] md:pt-[110px] pb-16 md:pb-24 text-brand-neutral">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-10 border-b border-brand-primary-90 pb-6">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-secondary mb-2 block font-sans">Checkout Process</span>
          <h1 className="text-4xl font-serif font-bold text-brand-neutral tracking-tight">Shopping Cart</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-brand-surface p-4 md:p-6 rounded-md border border-brand-primary-90 shadow-sm flex flex-col sm:flex-row items-center gap-6"
              >
                {/* Image or custom SVG */}
                <div className="w-20 h-20 bg-brand-primary-90/20 border border-brand-primary-90 rounded-sm flex items-center justify-center flex-shrink-0 overflow-hidden">
                  {item.image ? (
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="text-brand-primary">
                      <svg className="w-10 h-10 stroke-[1.5]" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 2C6.5 2 2 6.5 2 12c0 4.5 3 7.5 7 9 2 .7 4 .2 5.5-1 2-1.5 5-2 6-4.5.8-2 .5-4.5-.5-6.5-1.5-3-4.5-7-8-7z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16 11c-1 0-2 .5-2 1.5s1 1.5 2 1.5 2-.5 2-1.5-1-1.5-2-1.5z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M18 12.5h2M14 12.5H8.5c-2.5 0-4.5-1.5-4.5-3.5" />
                      </svg>
                    </div>
                  )}
                </div>

                {/* Name & price */}
                <div className="flex-1 text-center sm:text-left">
                  <h3 className="text-lg font-serif font-bold text-brand-neutral hover:text-brand-primary transition-colors">{item.name}</h3>
                  <p className="text-sm text-brand-neutral/60 mt-1 font-sans">
                    ${item.price.toFixed(2)} / {item.unit}
                  </p>
                </div>

                {/* Quantity adjuster */}
                <div className="flex items-center space-x-3 bg-brand-primary-90/30 border border-brand-primary-90 px-3 py-1.5 rounded-sm">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 0.5)}
                    className="w-7 h-7 flex items-center justify-center text-brand-neutral/70 hover:text-brand-primary bg-white hover:bg-brand-primary-90 rounded-sm border border-brand-primary-90/50 transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="w-16 text-center font-bold text-sm text-brand-neutral font-sans">
                    {item.quantity} {item.unit}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 0.5)}
                    className="w-7 h-7 flex items-center justify-center text-brand-neutral/70 hover:text-brand-primary bg-white hover:bg-brand-primary-90 rounded-sm border border-brand-primary-90/50 transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                {/* Total price */}
                <div className="text-center sm:text-right min-w-[80px]">
                  <p className="text-lg font-serif font-bold text-brand-primary">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>

                {/* Delete button */}
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-brand-neutral/40 hover:text-brand-error p-2 transition-colors duration-300"
                  aria-label="Remove item"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}

            <div className="flex justify-between items-center pt-2">
              <button
                onClick={clearCart}
                className="text-xs font-bold uppercase tracking-wider text-brand-error hover:text-brand-error/80 transition-colors font-sans"
              >
                Clear All Items
              </button>
              <Link href="/products" className="text-xs font-bold uppercase tracking-wider text-brand-primary hover:underline font-sans">
                ← Continue Shopping
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-brand-primary-90/20 p-6 md:p-8 rounded-md border border-brand-primary-90 shadow-sm sticky top-32">
              <h2 className="font-serif text-2xl text-brand-neutral font-bold mb-6 border-b border-brand-primary/10 pb-4">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-sm text-brand-neutral/70 font-sans">
                  <span>Subtotal:</span>
                  <span className="font-bold text-brand-neutral">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="border-t border-brand-primary/10 pt-4">
                  <div className="flex justify-between text-xl font-serif font-bold text-brand-neutral">
                    <span>Total Amount:</span>
                    <span className="text-brand-primary">${totalPrice.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {!showCheckout ? (
                <button
                  onClick={() => setShowCheckout(true)}
                  className="w-full py-4 bg-brand-primary hover:bg-brand-primary-60 text-white font-bold text-xs uppercase tracking-wider rounded-sm shadow-sm hover:scale-[1.01] transition-all duration-300 flex items-center justify-center"
                  style={{ minHeight: '44px' }}
                >
                  Proceed to Checkout
                </button>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 border-t border-brand-primary/10 pt-6 mt-6">
                  <div className="inline-flex items-center space-x-2 text-brand-secondary mb-2 font-sans">
                    <Sparkles size={14} />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Customer Details</span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-brand-neutral/60 font-sans">
                      Name *
                    </label>
                    <input
                      {...register('customerName', { required: 'Name is required' })}
                      type="text"
                      className="w-full px-3.5 py-2.5 bg-white border border-brand-primary-90 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary focus:outline-none rounded-sm text-brand-neutral text-xs transition-all font-sans"
                      placeholder="Your Full Name"
                    />
                    {errors.customerName && (
                      <p className="text-[10px] text-brand-error font-semibold mt-0.5 font-sans">{errors.customerName.message}</p>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-brand-neutral/60 font-sans">
                      Email *
                    </label>
                    <input
                      {...register('customerEmail', {
                        required: 'Email is required',
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: 'Invalid email',
                        },
                      })}
                      type="email"
                      className="w-full px-3.5 py-2.5 bg-white border border-brand-primary-90 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary focus:outline-none rounded-sm text-brand-neutral text-xs transition-all font-sans"
                      placeholder="email@example.com"
                    />
                    {errors.customerEmail && (
                      <p className="text-[10px] text-brand-error font-semibold mt-0.5 font-sans">{errors.customerEmail.message}</p>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-brand-neutral/60 font-sans">
                      Phone *
                    </label>
                    <input
                      {...register('customerPhone', { required: 'Phone is required' })}
                      type="tel"
                      className="w-full px-3.5 py-2.5 bg-white border border-brand-primary-90 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary focus:outline-none rounded-sm text-brand-neutral text-xs transition-all font-sans"
                      placeholder="e.g. 0412 345 678"
                    />
                    {errors.customerPhone && (
                      <p className="text-[10px] text-brand-error font-semibold mt-0.5 font-sans">{errors.customerPhone.message}</p>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-brand-neutral/60 font-sans">
                      Order Type *
                    </label>
                    <div className="flex gap-4 mt-1 font-sans">
                      <label className="flex items-center text-xs cursor-pointer select-none">
                        <input
                          {...register('orderType')}
                          type="radio"
                          value="pickup"
                          className="mr-2 accent-brand-primary"
                        />
                        <span>Store Pickup</span>
                      </label>
                      <label className="flex items-center text-xs cursor-pointer select-none">
                        <input
                          {...register('orderType')}
                          type="radio"
                          value="delivery"
                          className="mr-2 accent-brand-primary"
                        />
                        <span>Delivery</span>
                      </label>
                    </div>
                  </div>

                  {orderType === 'delivery' && (
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-bold uppercase tracking-wider text-brand-neutral/60 font-sans">
                        Delivery Address *
                      </label>
                      <textarea
                        {...register('deliveryAddress', {
                          required: orderType === 'delivery' ? 'Address is required for delivery' : false,
                        })}
                        rows={2}
                        className="w-full px-3.5 py-2.5 bg-white border border-brand-primary-90 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary focus:outline-none rounded-sm text-brand-neutral text-xs transition-all resize-none font-sans"
                        placeholder="Enter full street address for delivery"
                      />
                      {errors.deliveryAddress && (
                        <p className="text-[10px] text-brand-error font-semibold mt-0.5 font-sans">{errors.deliveryAddress.message}</p>
                      )}
                    </div>
                  )}

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold uppercase tracking-wider text-brand-neutral/60 font-sans">
                      Special Cut Instructions
                    </label>
                    <textarea
                      {...register('notes')}
                      rows={2}
                      className="w-full px-3.5 py-2.5 bg-white border border-brand-primary-90 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary focus:outline-none rounded-sm text-brand-neutral text-xs transition-all resize-none font-sans"
                      placeholder="e.g. fat trimmed, thick slice steaks..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-brand-primary hover:bg-brand-primary-60 text-white font-bold text-xs uppercase tracking-wider rounded-sm transition-all duration-300 hover:scale-[1.01] disabled:bg-brand-primary-90 disabled:cursor-not-allowed shadow-sm mt-2 flex items-center justify-center"
                    style={{ minHeight: '40px' }}
                  >
                    {isSubmitting ? 'Placing Order...' : 'Place Order'}
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowCheckout(false)}
                    className="w-full text-center py-2 text-xs font-bold uppercase tracking-wider text-brand-neutral/50 hover:text-brand-neutral transition-colors mt-2 font-sans"
                  >
                    Cancel Checkout
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
