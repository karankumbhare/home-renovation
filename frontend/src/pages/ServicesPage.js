import { useEffect, useState } from 'react';
import api from '@/lib/api';

export default function ServicesPage() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await api.get('/services');
        setServices(res.data);
      } catch (error) {
        console.error('Error fetching services:', error);
      }
    };

    fetchServices();
  }, []);

  return (
    <div className="bg-paper-white">
      <section
        className="relative h-[400px] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.7), rgba(15, 23, 42, 0.7)), url(https://images.unsplash.com/photo-1764526612515-6b4ab2868a6e?crop=entropy&cs=srgb&fm=jpg&q=85)`
        }}
        data-testid="services-banner"
      >
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight" data-testid="services-title">
            Our Services
          </h1>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
              We offer comprehensive renovation services to transform every corner of your home. From concept to completion, our expert team ensures quality results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {services.length > 0 ? (
              services.map((service) => (
                <div
                  key={service.id}
                  data-testid={`service-detail-${service.number}`}
                  className="group"
                >
                  <div className="relative overflow-hidden mb-6">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-6 left-6 bg-safety-orange text-white px-6 py-3 text-4xl font-bold">
                      {service.number}
                    </div>
                  </div>
                  <h3 className="text-3xl font-bold text-blueprint-navy mb-4">{service.title}</h3>
                  <p className="text-lg text-slate-600 leading-relaxed">{service.description}</p>
                </div>
              ))
            ) : (
              <div className="col-span-2 text-center py-12" data-testid="no-services-message">
                <p className="text-slate-500">No services available at the moment. Please check back later.</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
