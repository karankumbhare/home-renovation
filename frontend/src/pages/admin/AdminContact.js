import { useEffect, useState } from 'react';
import { Mail, Phone, MapPin, Eye } from 'lucide-react';
import { toast } from 'sonner';
import api from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function AdminContact() {
  const [messages, setMessages] = useState([]);
  const [contactInfo, setContactInfo] = useState({
    phone: '',
    email: '',
    address: '',
    map_latitude: 40.7128,
    map_longitude: -74.0060,
    facebook: '',
    twitter: '',
    instagram: '',
    linkedin: '',
  });

  useEffect(() => {
    fetchMessages();
    fetchContactInfo();
  }, []);

  const fetchMessages = async () => {
    try {
      const res = await api.get('/contact-messages');
      setMessages(res.data);
    } catch (error) {
      toast.error('Failed to fetch messages');
    }
  };

  const fetchContactInfo = async () => {
    try {
      const res = await api.get('/contact-info');
      setContactInfo(res.data);
    } catch (error) {
      console.error('Error fetching contact info:', error);
    }
  };

  const handleMarkRead = async (id) => {
    try {
      await api.put(`/contact-messages/${id}/read`);
      toast.success('Message marked as read');
      fetchMessages();
    } catch (error) {
      toast.error('Failed to mark message as read');
    }
  };

  const handleSubmitContactInfo = async (e) => {
    e.preventDefault();

    try {
      await api.put('/contact-info', contactInfo);
      toast.success('Contact information updated successfully');
    } catch (error) {
      toast.error('Failed to update contact information');
    }
  };

  const handleChange = (e) => {
    const value = e.target.type === 'number' ? parseFloat(e.target.value) : e.target.value;
    setContactInfo({ ...contactInfo, [e.target.name]: value });
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-8" data-testid="contact-title">Contact Management</h1>

      <Tabs defaultValue="messages">
        <TabsList>
          <TabsTrigger value="messages" data-testid="tab-messages">
            Messages
            {messages.filter(m => !m.read).length > 0 && (
              <span className="ml-2 px-2 py-0.5 text-xs bg-red-500 text-white rounded-full">
                {messages.filter(m => !m.read).length}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="info" data-testid="tab-info">Contact Info</TabsTrigger>
        </TabsList>

        <TabsContent value="messages">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                data-testid={`message-card-${message.id}`}
                className={`bg-white p-6 rounded-lg border shadow-sm ${
                  message.read ? 'border-slate-200' : 'border-safety-orange'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
                      <Mail className="w-6 h-6 text-slate-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">{message.name}</h3>
                      <p className="text-sm text-slate-600">{message.email}</p>
                      {message.phone && <p className="text-sm text-slate-600">{message.phone}</p>}
                    </div>
                  </div>
                  {!message.read && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleMarkRead(message.id)}
                      data-testid={`mark-read-${message.id}`}
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Mark as Read
                    </Button>
                  )}
                </div>
                <p className="text-slate-700 leading-relaxed mb-2">{message.message}</p>
                <p className="text-xs text-slate-500">
                  {new Date(message.created_at).toLocaleString()}
                </p>
              </div>
            ))}
            {messages.length === 0 && (
              <div className="bg-white p-12 rounded-lg border border-slate-200 text-center" data-testid="no-messages">
                <p className="text-slate-500">No messages yet</p>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="info">
          <div className="bg-white p-8 rounded-lg border border-slate-200 shadow-sm">
            <form onSubmit={handleSubmitContactInfo} className="space-y-6" data-testid="contact-info-form">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    <Phone className="w-4 h-4 inline mr-2" />
                    Phone *
                  </label>
                  <Input
                    name="phone"
                    value={contactInfo.phone}
                    onChange={handleChange}
                    required
                    data-testid="contact-phone-input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    <Mail className="w-4 h-4 inline mr-2" />
                    Email *
                  </label>
                  <Input
                    name="email"
                    type="email"
                    value={contactInfo.email}
                    onChange={handleChange}
                    required
                    data-testid="contact-email-input"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  <MapPin className="w-4 h-4 inline mr-2" />
                  Address *
                </label>
                <Input
                  name="address"
                  value={contactInfo.address}
                  onChange={handleChange}
                  required
                  data-testid="contact-address-input"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Map Latitude *</label>
                  <Input
                    name="map_latitude"
                    type="number"
                    step="any"
                    value={contactInfo.map_latitude}
                    onChange={handleChange}
                    required
                    data-testid="contact-latitude-input"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Map Longitude *</label>
                  <Input
                    name="map_longitude"
                    type="number"
                    step="any"
                    value={contactInfo.map_longitude}
                    onChange={handleChange}
                    required
                    data-testid="contact-longitude-input"
                  />
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Social Media Links</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Facebook</label>
                    <Input
                      name="facebook"
                      value={contactInfo.facebook}
                      onChange={handleChange}
                      placeholder="https://facebook.com/..."
                      data-testid="contact-facebook-input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Twitter</label>
                    <Input
                      name="twitter"
                      value={contactInfo.twitter}
                      onChange={handleChange}
                      placeholder="https://twitter.com/..."
                      data-testid="contact-twitter-input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Instagram</label>
                    <Input
                      name="instagram"
                      value={contactInfo.instagram}
                      onChange={handleChange}
                      placeholder="https://instagram.com/..."
                      data-testid="contact-instagram-input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">LinkedIn</label>
                    <Input
                      name="linkedin"
                      value={contactInfo.linkedin}
                      onChange={handleChange}
                      placeholder="https://linkedin.com/..."
                      data-testid="contact-linkedin-input"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <Button type="submit" data-testid="contact-info-submit-button" className="bg-safety-orange hover:bg-orange-600">
                  Save Contact Information
                </Button>
              </div>
            </form>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
