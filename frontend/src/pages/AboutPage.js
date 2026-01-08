import { useEffect, useState } from 'react';
import api from '@/lib/api';

export default function AboutPage() {
  const [pageContent, setPageContent] = useState(null);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const res = await api.get('/pages/about');
        setPageContent(res.data);
      } catch (error) {
        console.error('Error fetching about page:', error);
      }
    };

    fetchContent();
  }, []);

  const content = pageContent?.content || {};

  return (
    <div className="bg-paper-white">
      <section
        className="relative h-[400px] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.7), rgba(15, 23, 42, 0.7)), url(${content.banner_image || 'https://images.pexels.com/photos/7937659/pexels-photo-7937659.jpeg'})`
        }}
        data-testid="about-banner"
      >
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight" data-testid="about-title">
            {content.title || 'About Us'}
          </h1>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-6">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-blueprint-navy mb-6" data-testid="company-story-heading">
                {content.section1_title || 'Our Story'}
              </h2>
              <div className="space-y-4 text-lg text-slate-600 leading-relaxed" data-testid="company-story-content">
                <p>
                  {content.section1_text || 'For over 15 years, we have been transforming houses into dream homes. Our journey began with a simple mission: to deliver exceptional renovation services that combine quality craftsmanship with innovative design.'}
                </p>
                <p>
                  {content.section1_text2 || 'Today, we are proud to be one of the most trusted names in home renovation, with hundreds of successful projects and satisfied clients across the region.'}
                </p>
              </div>
            </div>
            <div className="md:col-span-6">
              <img
                src={content.section1_image || 'https://images.unsplash.com/photo-1758548157499-c61b0730dc42?crop=entropy&cs=srgb&fm=jpg&q=85'}
                alt="Our craftsmanship"
                className="w-full h-[500px] object-cover shadow-[8px_8px_0px_0px_rgba(15,23,42,1)]"
                data-testid="company-story-image"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-stone-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-6 order-2 md:order-1">
              <img
                src={content.section2_image || 'https://images.pexels.com/photos/7937659/pexels-photo-7937659.jpeg'}
                alt="Our team"
                className="w-full h-[500px] object-cover shadow-[8px_8px_0px_0px_rgba(15,23,42,1)]"
                data-testid="team-image"
              />
            </div>
            <div className="md:col-span-6 order-1 md:order-2">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-blueprint-navy mb-6" data-testid="team-heading">
                {content.section2_title || 'Expert Team'}
              </h2>
              <div className="space-y-4 text-lg text-slate-600 leading-relaxed" data-testid="team-content">
                <p>
                  {content.section2_text || 'Our team consists of skilled professionals who are passionate about their craft. From architects and designers to experienced contractors, every member brings unique expertise to your project.'}
                </p>
                <p>
                  {content.section2_text2 || 'We believe in continuous learning and staying updated with the latest trends and technologies in home renovation to deliver the best results for our clients.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-blueprint-navy mb-12" data-testid="values-heading">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8" data-testid="value-quality">
              <div className="text-5xl font-bold text-safety-orange mb-4">01</div>
              <h3 className="text-xl font-semibold text-blueprint-navy mb-3">Quality</h3>
              <p className="text-slate-600">We never compromise on the quality of materials and workmanship</p>
            </div>
            <div className="p-8" data-testid="value-integrity">
              <div className="text-5xl font-bold text-safety-orange mb-4">02</div>
              <h3 className="text-xl font-semibold text-blueprint-navy mb-3">Integrity</h3>
              <p className="text-slate-600">Honest communication and transparent pricing in every project</p>
            </div>
            <div className="p-8" data-testid="value-innovation">
              <div className="text-5xl font-bold text-safety-orange mb-4">03</div>
              <h3 className="text-xl font-semibold text-blueprint-navy mb-3">Innovation</h3>
              <p className="text-slate-600">Bringing creative solutions and modern design to every space</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
