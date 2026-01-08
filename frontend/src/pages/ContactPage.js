import { useState, useEffect } from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { toast } from 'sonner';
import api from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export default function ContactPage() {
  const [contactInfo, setContactInfo] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchContactInfo = async () => {
      try {
        const res = await api.get('/contact-info');
        setContactInfo(res.data);
      } catch (error) {
        console.error('Error fetching contact info:', error);
      }
    };

    fetchContactInfo();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await api.post('/contact-messages', formData);
      toast.success('Message sent successfully! We\'ll get back to you soon.');
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-paper-white">
      <section
        className="relative h-[400px] flex items-center justify-center bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.7), rgba(15, 23, 42, 0.7)), url(https://images.unsplash.com/photo-1577561776790-1a20c419b1a2?crop=entropy&cs=srgb&fm=jpg&q=85)`
        }}
        data-testid="contact-banner"
      >
        <div className="text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white tracking-tight" data-testid="contact-title">
            Contact Us
          </h1>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-5">
              <h2 className="text-4xl font-bold text-blueprint-navy mb-6" data-testid="contact-info-heading">
                Get In Touch
              </h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Have a project in mind? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4" data-testid="contact-phone">
                  <div className="w-12 h-12 bg-safety-orange/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-safety-orange" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-blueprint-navy mb-1">Phone</h3>
                    <p className="text-slate-600">{contactInfo?.phone || '(555) 123-4567'}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4" data-testid="contact-email">
                  <div className="w-12 h-12 bg-safety-orange/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-safety-orange" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-blueprint-navy mb-1">Email</h3>
                    <p className="text-slate-600">{contactInfo?.email || 'info@renovate.com'}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4" data-testid="contact-address">
                  <div className="w-12 h-12 bg-safety-orange/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-safety-orange" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-blueprint-navy mb-1">Address</h3>
                    <p className="text-slate-600">{contactInfo?.address || '123 Main St, City, State 12345'}</p>
                  </div>
                </div>
              </div>

              {contactInfo && (
                <div className="mt-8" data-testid="contact-map">
                  <iframe
                    title="Location Map"
                    width="100%"
                    height="300"
                    frameBorder="0"
                    style={{ border: 0 }}
                    src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${contactInfo.map_latitude},${contactInfo.map_longitude}&zoom=14`}
                    allowFullScreen
                  />
                </div>
              )}
            </div>

            <div className="md:col-span-7">
              <form onSubmit={handleSubmit} className="bg-white p-8 border border-stone-200" data-testid="contact-form">
                <h3 className="text-2xl font-bold text-blueprint-navy mb-6">Send Us a Message</h3>
                
                <div className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                      Name *
                    </label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      data-testid="contact-form-name"
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                      Email *
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      data-testid="contact-form-email"
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">
                      Phone
                    </label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      data-testid="contact-form-phone"
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      rows={6}
                      value={formData.message}
                      onChange={handleChange}
                      data-testid="contact-form-message"
                      className="w-full"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={submitting}
                    data-testid="contact-form-submit"
                    className="w-full bg-safety-orange hover:bg-orange-600 text-white font-medium py-6 text-lg"
                  >
                    {submitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
