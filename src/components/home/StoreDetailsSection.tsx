import { MapPin, Phone, Clock, Compass, Calendar } from 'lucide-react';

export default function StoreDetailsSection() {
  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3150.8713120987713!2d144.67125177608588!3d-37.83989843553243!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad68ee1fc775e79%3A0x590e94c8cb7b831e!2sTarneit%20Fresh%20Meats!5e0!3m2!1sen!2sin!4v1782924376753!5m2!1sen!2sin";

  return (
    <section className="py-16 md:py-24 bg-brand-surface border-t border-brand-primary-90 relative overflow-hidden" id="visit-us">
      <div className="container mx-auto px-4 sm:px-6 md:px-12">
        <div className="text-center md:text-left mb-12 md:mb-16">
          <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-brand-secondary font-sans">Location & Hours</span>
          <h2 className="font-serif text-3xl md:text-5xl text-brand-neutral font-bold tracking-tight mt-2 md:mt-3">
            Visit Our Artisan Shop.
          </h2>
          <p className="text-brand-neutral/70 text-sm md:text-base mt-3 md:mt-4 max-w-2xl font-sans mx-auto md:mx-0">
            Experience the freshness first-hand. Stop by to speak with our master butchers for custom cuts, recipes, and seasonal specials.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-stretch">
          {/* Left: Google Maps Frame */}
          <div className="lg:col-span-7 h-[250px] md:h-[350px] lg:h-[500px] rounded-md overflow-hidden border border-brand-primary-90 shadow-sm bg-brand-primary-90/10 relative group">
            <iframe
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(0.1) contrast(1.1)' }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Tarneit Fresh Meats Google Map"
              className="absolute inset-0 w-full h-full"
            />
          </div>

          {/* Right: Hours & Details */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-brand-primary-90/20 p-6 md:p-10 rounded-md border border-brand-primary-90 shadow-sm">
            <div>
              <h3 className="font-serif text-xl md:text-2xl text-brand-neutral font-bold mb-6 md:mb-8 border-b border-brand-primary/10 pb-4">
                Shop Information
              </h3>

              <div className="space-y-6">
                {/* Address */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded bg-brand-primary-90 border border-brand-primary/20 flex items-center justify-center text-brand-primary flex-shrink-0">
                    <MapPin size={20} />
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
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="text-brand-neutral font-bold text-sm tracking-wide font-sans">Call Us Directly</h4>
                    <a 
                      href="tel:0383948888" 
                      className="text-brand-neutral/80 hover:text-brand-primary text-sm mt-1 block transition-colors font-semibold font-sans"
                    >
                      (03) 8394 8888
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded bg-brand-primary-90 border border-brand-primary/20 flex items-center justify-center text-brand-primary flex-shrink-0">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h4 className="text-brand-neutral font-bold text-sm tracking-wide font-sans">Trading Hours</h4>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-brand-neutral/75 mt-2 max-w-xs font-sans">
                      <span className="font-semibold text-brand-neutral/95">Monday - Friday:</span>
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

            <div className="mt-10 pt-6 border-t border-brand-primary/10">
              <a
                href="https://maps.google.com/?q=Tarneit+Fresh+Meats+123+Tarneit+Road+Tarneit+VIC+3029"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 bg-transparent border-2 border-brand-primary hover:bg-brand-primary hover:text-white text-brand-primary rounded-sm font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-all duration-300 hover:scale-[1.01]"
                style={{ minHeight: '44px' }}
              >
                <Compass size={18} />
                <span>Get Directions via Google Maps</span>
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
