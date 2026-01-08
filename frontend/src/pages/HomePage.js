import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Hammer, PaintBucket, Home, Star } from 'lucide-react';
import api from '@/lib/api';

export default function HomePage() {
  const [hero, setHero] = useState(null);
  const [services, setServices] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [counters, setCounters] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [heroRes, servicesRes, testimonialsRes, countersRes] = await Promise.all([
          api.get('/hero'),
          api.get('/services'),
          api.get('/testimonials'),
          api.get('/counters'),
        ]);
        
        const activeHero = heroRes.data.find(h => h.active);
        setHero(activeHero || heroRes.data[0]);
        setServices(servicesRes.data.slice(0, 3));
        setTestimonials(testimonialsRes.data.slice(0, 2));
        setCounters(countersRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="bg-paper-white">
      <section className="relative min-h-screen flex items-center overflow-hidden" data-testid="hero-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-6 space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[0.9] text-blueprint-navy" data-testid="hero-title">
                {hero?.title || 'RENOVATE / ELEVATE'}
              </h1>
              <p className="text-lg md:text-xl leading-relaxed text-slate-600 max-w-lg" data-testid="hero-subtitle">
                {hero?.subtitle || 'Transform your space with expert craftsmanship and innovative design solutions'}
              </p>
            </div>
            <Link
              to={hero?.cta_link || '/contact'}
              data-testid="hero-cta-button"
              className="inline-flex items-center gap-2 px-8 py-4 bg-safety-orange text-white font-medium hover:bg-orange-600 transition-colors"
            >
              {hero?.cta_text || 'Start Your Project'}
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
          <div className="md:col-span-6">
            <div className="relative">
              <img
                src={hero?.background_image || 'https://images.unsplash.com/photo-1758548157747-285c7012db5b?crop=entropy&cs=srgb&fm=jpg&q=85'}
                alt="Modern renovation"
                className="w-full h-[600px] object-cover shadow-[8px_8px_0px_0px_rgba(15,23,42,1)]"
                data-testid="hero-image"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32" data-testid="services-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-blueprint-navy mb-4" data-testid="services-heading">
              Our Services
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Comprehensive renovation solutions tailored to your needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.length > 0 ? (
              services.map((service) => (
                <div
                  key={service.id}
                  data-testid={`service-card-${service.number}`}
                  className="group p-8 border border-stone-200 hover:border-safety-orange transition-all duration-300 bg-white"
                >
                  <div className="text-6xl font-bold text-stone-200 group-hover:text-safety-orange transition-colors mb-4">
                    {service.number}
                  </div>
                  <h3 className="text-2xl font-semibold text-blueprint-navy mb-3">{service.title}</h3>
                  <p className="text-slate-600 leading-relaxed mb-4">{service.description}</p>
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-48 object-cover mt-4"
                  />
                </div>
              ))
            ) : (
              <>
                <ServicePodPlaceholder number="01" title="Planning & Design" icon={<Home className="w-12 h-12" />} />
                <ServicePodPlaceholder number="02" title="Kitchen Remodeling" icon={<Hammer className="w-12 h-12" />} />
                <ServicePodPlaceholder number="03" title="Interior Painting" icon={<PaintBucket className="w-12 h-12" />} />
              </>
            )}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              data-testid="view-all-services-button"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-blueprint-navy text-blueprint-navy font-medium hover:bg-blueprint-navy hover:text-white transition-colors"
            >
              View All Services
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {counters.length > 0 && (
        <section className="py-20 bg-blueprint-navy" data-testid="counters-section">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {counters.map((counter) => (
                <div key={counter.id} className="text-center" data-testid={`counter-${counter.label.toLowerCase().replace(/\s+/g, '-')}`}>
                  <div className="text-5xl md:text-6xl font-bold text-safety-orange mb-2">
                    {counter.value}
                  </div>
                  <div className="text-slate-300 uppercase text-sm tracking-wider">
                    {counter.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {testimonials.length > 0 && (
        <section className="py-20 md:py-32" data-testid="testimonials-section">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-blueprint-navy mb-4">
                What Clients Say
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  data-testid={`testimonial-card-${testimonial.client_name.toLowerCase().replace(/\s+/g, '-')}`}
                  className="bg-white p-8 shadow-sm border-l-4 border-safety-orange"
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-safety-orange text-safety-orange" />
                    ))}
                  </div>
                  <p className="text-slate-600 leading-relaxed mb-6 italic">"{testimonial.review}"</p>
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.client_name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-semibold text-blueprint-navy">{testimonial.client_name}</div>
                      {testimonial.project_type && (
                        <div className="text-sm text-slate-500">{testimonial.project_type}</div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-20 bg-stone-100" data-testid="cta-section">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-blueprint-navy mb-6">
            Ready to Transform Your Space?
          </h2>
          <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed">
            Let's discuss your renovation project and bring your vision to life
          </p>
          <Link
            to="/contact"
            data-testid="cta-contact-button"
            className="inline-flex items-center gap-2 px-8 py-4 bg-safety-orange text-white font-medium text-lg hover:bg-orange-600 transition-colors"
          >
            Get in Touch
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}

function ServicePodPlaceholder({ number, title, icon }) {
  return (
    <div className="group p-8 border border-stone-200 hover:border-safety-orange transition-all duration-300 bg-white">
      <div className="text-6xl font-bold text-stone-200 group-hover:text-safety-orange transition-colors mb-4">
        {number}
      </div>
      <div className="text-safety-orange mb-4">{icon}</div>
      <h3 className="text-2xl font-semibold text-blueprint-navy mb-3">{title}</h3>
      <p className="text-slate-600 leading-relaxed">
        Professional {title.toLowerCase()} services with attention to detail and quality craftsmanship.
      </p>
    </div>
  );
}
