import { CheckCircle, Leaf, Clock, Award } from 'lucide-react';

const features = [
  {
    icon: CheckCircle,
    title: '100% Halal Certified',
    description: 'All our meats are sourced from certified halal suppliers and processed strictly according to Islamic guidelines.',
  },
  {
    icon: Leaf,
    title: 'Locally Sourced',
    description: 'We partner with local Australian farms to bring you pasture-raised, naturally grown meats with complete traceability.',
  },
  {
    icon: Clock,
    title: 'Fresh Daily',
    description: 'New stock delivered and expertly prepared every single day ensures you always receive the freshest cuts.',
  },
  {
    icon: Award,
    title: 'Expert Butchers',
    description: 'Our highly skilled artisanal butchers provide custom portioning, trimming, and expert cooking advice.',
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-24 bg-brand-primary-90/20 relative overflow-hidden" id="quality-promise">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-secondary font-sans">Our Quality Promise</span>
          <h2 className="font-serif text-4xl md:text-5xl text-brand-neutral font-bold tracking-tight mt-3">
            Why Choose Tarneit Fresh Meats?
          </h2>
          <p className="text-brand-neutral/70 text-sm md:text-base mt-4 max-w-2xl mx-auto">
            We are dedicated to preserving the fine art of traditional butchery while guaranteeing the highest standards of halal excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-brand-surface p-8 rounded-md border border-brand-primary-90 shadow-sm transition-all duration-300 group hover:shadow-md"
              >
                <div className="w-12 h-12 bg-brand-primary-90 border border-brand-primary/20 rounded-sm flex items-center justify-center mb-6 group-hover:scale-105 transition-transform duration-300 text-brand-primary">
                  <Icon size={24} />
                </div>
                
                <h3 className="font-serif text-xl font-bold text-brand-neutral mb-3">
                  {feature.title}
                </h3>
                
                <p className="text-brand-neutral/75 text-sm leading-relaxed font-sans">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
