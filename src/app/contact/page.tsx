'use client';

import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, Sparkles } from 'lucide-react';
import { useForm } from 'react-hook-form';

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    setSubmitMessage(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        setSubmitMessage({ type: 'success', text: 'Thank you! We\'ll get back to you soon.' });
        reset();
      } else {
        setSubmitMessage({ type: 'error', text: 'Something went wrong. Please try again.' });
      }
    } catch (error) {
      setSubmitMessage({ type: 'error', text: 'Failed to send message. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-brand-surface min-h-[100dvh] pt-[72px] md:pt-[96px] text-brand-neutral">
      {/* Hero Section */}
      <section className="relative py-24 bg-brand-primary-90/40 border-b border-brand-primary-90 overflow-hidden">
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="max-w-3xl">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-secondary mb-3 block font-sans">Connect With Us</span>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight font-serif text-brand-neutral mb-6 leading-none">
              Contact <span className="text-brand-secondary">Our Shop.</span>
            </h1>
            <p className="text-base md:text-lg text-brand-neutral/70 max-w-2xl leading-relaxed font-sans">
              Have a question about our cuts, custom portions, or delivery areas? Drop us a line or visit us in Tarneit.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24 bg-brand-surface">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto items-stretch">
            
            {/* Left: Contact Info & Map */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
              <div className="bg-brand-primary-90/30 p-8 rounded-md border border-brand-primary-90 shadow-sm">
                <h3 className="font-serif text-2xl text-brand-neutral font-bold mb-8 border-b border-brand-primary/10 pb-4">
                  Shop Details
                </h3>
                
                <div className="space-y-6">
                  {/* Address */}
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 rounded bg-brand-primary-90 border border-brand-primary/20 flex items-center justify-center text-brand-primary flex-shrink-0">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <h4 className="text-brand-neutral font-bold text-sm tracking-wide font-sans">Our Address</h4>
                      <p className="text-brand-neutral/75 text-sm mt-1 leading-relaxed font-sans">
                        123 Tarneit Road, Tarneit VIC 3029
                      </p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 rounded bg-brand-primary-90 border border-brand-primary/20 flex items-center justify-center text-brand-primary flex-shrink-0">
                      <Phone size={18} />
                    </div>
                    <div>
                      <h4 className="text-brand-neutral font-bold text-sm tracking-wide font-sans">Call Us</h4>
                      <a href="tel:0383948888" className="text-brand-neutral/80 hover:text-brand-primary text-sm mt-1 block transition-colors font-semibold font-sans">
                        (03) 8394 8888
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 rounded bg-brand-primary-90 border border-brand-primary/20 flex items-center justify-center text-brand-primary flex-shrink-0">
                      <Mail size={18} />
                    </div>
                    <div>
                      <h4 className="text-brand-neutral font-bold text-sm tracking-wide font-sans">Email Inquiry</h4>
                      <a href="mailto:info@tarneitfreshmeats.com.au" className="text-brand-neutral/80 hover:text-brand-primary text-sm mt-1 block transition-colors font-semibold font-sans">
                        info@tarneitfreshmeats.com.au
                      </a>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 rounded bg-brand-primary-90 border border-brand-primary/20 flex items-center justify-center text-brand-primary flex-shrink-0">
                      <Clock size={18} />
                    </div>
                    <div>
                      <h4 className="text-brand-neutral font-bold text-sm tracking-wide font-sans">Trading Hours</h4>
                      <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-brand-neutral/70 mt-2 font-sans">
                        <span className="font-semibold text-brand-neutral/95">Mon - Fri:</span>
                        <span>8:00 AM - 7:00 PM</span>
                        <span className="font-semibold text-brand-neutral/95">Saturday:</span>
                        <span>8:00 AM - 6:00 PM</span>
                        <span className="font-semibold text-brand-neutral/95">Sunday:</span>
                        <span>9:00 AM - 5:00 PM</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map container with filter mapping to dark mode */}
              <div className="rounded-md overflow-hidden border border-brand-primary-90 shadow-sm h-[240px] bg-brand-primary-90/10 relative group">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3150.8713120987713!2d144.67125177608588!3d-37.83989843553243!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad68ee1fc775e79%3A0x590e94c8cb7b831e!2sTarneit%20Fresh%20Meats!5e0!3m2!1sen!2sin!4v1782924376753!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'grayscale(0.1) contrast(1.1)' }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  title="Tarneit Fresh Meats Location Map"
                  className="absolute inset-0 w-full h-full"
                />
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="lg:col-span-7 bg-brand-surface p-8 md:p-10 rounded-md border border-brand-primary-90 shadow-sm relative">
              <div className="inline-flex items-center space-x-2 text-brand-secondary mb-6 font-sans">
                <Sparkles size={16} />
                <span className="text-xs font-bold uppercase tracking-widest">Message Form</span>
              </div>
              <h2 className="font-serif text-2xl md:text-3xl text-brand-neutral font-bold mb-6">Send Us a Message</h2>
              
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-brand-neutral/60 font-sans">
                    Name *
                  </label>
                  <input
                    {...register('name', { required: 'Name is required' })}
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 bg-white border border-brand-primary-90 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary focus:outline-none rounded-sm text-brand-neutral text-sm transition-all placeholder-brand-neutral/30 font-sans"
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <p className="text-xs text-brand-error font-semibold mt-1 font-sans">{errors.name.message}</p>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-brand-neutral/60 font-sans">
                    Email Address *
                  </label>
                  <input
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address',
                      },
                    })}
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 bg-white border border-brand-primary-90 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary focus:outline-none rounded-sm text-brand-neutral text-sm transition-all placeholder-brand-neutral/30 font-sans"
                    placeholder="your.email@example.com"
                  />
                  {errors.email && (
                    <p className="text-xs text-brand-error font-semibold mt-1 font-sans">{errors.email.message}</p>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="phone" className="text-xs font-bold uppercase tracking-wider text-brand-neutral/60 font-sans">
                    Phone Number
                  </label>
                  <input
                    {...register('phone')}
                    type="tel"
                    id="phone"
                    className="w-full px-4 py-3 bg-white border border-brand-primary-90 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary focus:outline-none rounded-sm text-brand-neutral text-sm transition-all placeholder-brand-neutral/30 font-sans"
                    placeholder="e.g. 0412 345 678"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-brand-neutral/60 font-sans">
                    Message *
                  </label>
                  <textarea
                    {...register('message', { required: 'Message is required' })}
                    id="message"
                    rows={5}
                    className="w-full px-4 py-3 bg-white border border-brand-primary-90 focus:border-brand-primary focus:ring-1 focus:ring-brand-primary focus:outline-none rounded-sm text-brand-neutral text-sm transition-all placeholder-brand-neutral/30 resize-none font-sans"
                    placeholder="Detail your request, cut requirements or notes here..."
                  />
                  {errors.message && (
                    <p className="text-xs text-brand-error font-semibold mt-1 font-sans">{errors.message.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-brand-primary hover:bg-brand-primary-60 text-white font-bold text-xs uppercase tracking-wider rounded-sm shadow-sm transition-all duration-300 flex items-center justify-center space-x-2 disabled:bg-brand-primary-90 disabled:cursor-not-allowed hover:scale-[1.01]"
                >
                  {isSubmitting ? (
                    <span>Sending Message...</span>
                  ) : (
                    <>
                      <Send size={14} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                {submitMessage && (
                  <div
                    className={`p-4 rounded-sm mt-4 border text-sm font-semibold text-center font-sans ${
                      submitMessage.type === 'success'
                        ? 'bg-brand-tertiary/10 border-brand-tertiary/30 text-brand-tertiary'
                        : 'bg-brand-error/10 border-brand-error/30 text-brand-error'
                    }`}
                  >
                    {submitMessage.text}
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
