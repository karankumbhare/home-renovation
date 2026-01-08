import { useEffect, useState } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import api from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

export default function AdminServices() {
  const [services, setServices] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [formData, setFormData] = useState({
    number: '',
    title: '',
    description: '',
    image: '',
    icon: '',
  });

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const res = await api.get('/services');
      setServices(res.data);
    } catch (error) {
      toast.error('Failed to fetch services');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingService) {
        await api.put(`/services/${editingService.id}`, formData);
        toast.success('Service updated successfully');
      } else {
        await api.post('/services', formData);
        toast.success('Service created successfully');
      }

      fetchServices();
      resetForm();
    } catch (error) {
      toast.error('Failed to save service');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this service?')) return;

    try {
      await api.delete(`/services/${id}`);
      toast.success('Service deleted successfully');
      fetchServices();
    } catch (error) {
      toast.error('Failed to delete service');
    }
  };

  const handleEdit = (service) => {
    setEditingService(service);
    setFormData({
      number: service.number,
      title: service.title,
      description: service.description,
      image: service.image,
      icon: service.icon || '',
    });
    setDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      number: '',
      title: '',
      description: '',
      image: '',
      icon: '',
    });
    setEditingService(null);
    setDialogOpen(false);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900" data-testid="services-title">Services</h1>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="create-service-button" onClick={() => resetForm()} className="bg-safety-orange hover:bg-orange-600">
              <Plus className="w-4 h-4 mr-2" />
              Add Service
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingService ? 'Edit Service' : 'Create Service'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4" data-testid="service-form">
              <div>
                <label className="block text-sm font-medium mb-2">Number *</label>
                <Input
                  name="number"
                  value={formData.number}
                  onChange={handleChange}
                  required
                  placeholder="01"
                  data-testid="service-number-input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Title *</label>
                <Input
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  data-testid="service-title-input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Description *</label>
                <Textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows={4}
                  data-testid="service-description-input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Image URL *</label>
                <Input
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  required
                  placeholder="https://..."
                  data-testid="service-image-input"
                />
              </div>
              <div className="flex gap-2 pt-4">
                <Button type="submit" data-testid="service-submit-button" className="bg-safety-orange hover:bg-orange-600">
                  {editingService ? 'Update' : 'Create'}
                </Button>
                <Button type="button" variant="outline" onClick={resetForm} data-testid="service-cancel-button">
                  Cancel
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {services.map((service) => (
          <div key={service.id} data-testid={`service-card-${service.id}`} className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
            <div className="flex gap-4">
              <div className="text-4xl font-bold text-safety-orange">{service.number}</div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-bold text-slate-900">{service.title}</h3>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEdit(service)}
                      data-testid={`edit-service-${service.id}`}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(service.id)}
                      data-testid={`delete-service-${service.id}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <p className="text-slate-600 text-sm mb-3">{service.description}</p>
                <img src={service.image} alt={service.title} className="w-full h-32 object-cover rounded" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
