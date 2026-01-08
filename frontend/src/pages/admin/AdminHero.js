import { useEffect, useState } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import api from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';

export default function AdminHero() {
  const [banners, setBanners] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    subtitle: '',
    cta_text: '',
    cta_link: '',
    background_image: '',
    active: true,
  });

  useEffect(() => {
    fetchBanners();
  }, []);

  const fetchBanners = async () => {
    try {
      const res = await api.get('/hero');
      setBanners(res.data);
    } catch (error) {
      toast.error('Failed to fetch banners');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingBanner) {
        await api.put(`/hero/${editingBanner.id}`, formData);
        toast.success('Banner updated successfully');
      } else {
        await api.post('/hero', formData);
        toast.success('Banner created successfully');
      }

      fetchBanners();
      resetForm();
    } catch (error) {
      toast.error('Failed to save banner');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this banner?')) return;

    try {
      await api.delete(`/hero/${id}`);
      toast.success('Banner deleted successfully');
      fetchBanners();
    } catch (error) {
      toast.error('Failed to delete banner');
    }
  };

  const handleEdit = (banner) => {
    setEditingBanner(banner);
    setFormData({
      title: banner.title,
      subtitle: banner.subtitle,
      cta_text: banner.cta_text,
      cta_link: banner.cta_link,
      background_image: banner.background_image,
      active: banner.active,
    });
    setDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      subtitle: '',
      cta_text: '',
      cta_link: '',
      background_image: '',
      active: true,
    });
    setEditingBanner(null);
    setDialogOpen(false);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900" data-testid="hero-banners-title">Hero Banners</h1>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="create-hero-button" onClick={() => resetForm()} className="bg-safety-orange hover:bg-orange-600">
              <Plus className="w-4 h-4 mr-2" />
              Add Banner
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingBanner ? 'Edit Banner' : 'Create Banner'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4" data-testid="hero-form">
              <div>
                <label className="block text-sm font-medium mb-2">Title *</label>
                <Input
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  data-testid="hero-title-input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Subtitle *</label>
                <Textarea
                  name="subtitle"
                  value={formData.subtitle}
                  onChange={handleChange}
                  required
                  rows={3}
                  data-testid="hero-subtitle-input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">CTA Button Text *</label>
                <Input
                  name="cta_text"
                  value={formData.cta_text}
                  onChange={handleChange}
                  required
                  data-testid="hero-cta-text-input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">CTA Link *</label>
                <Input
                  name="cta_link"
                  value={formData.cta_link}
                  onChange={handleChange}
                  required
                  placeholder="/contact"
                  data-testid="hero-cta-link-input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Background Image URL *</label>
                <Input
                  name="background_image"
                  value={formData.background_image}
                  onChange={handleChange}
                  required
                  placeholder="https://..."
                  data-testid="hero-image-input"
                />
              </div>
              <div className="flex items-center gap-2">
                <Switch
                  checked={formData.active}
                  onCheckedChange={(checked) => setFormData({ ...formData, active: checked })}
                  data-testid="hero-active-switch"
                />
                <label className="text-sm font-medium">Active</label>
              </div>
              <div className="flex gap-2 pt-4">
                <Button type="submit" data-testid="hero-submit-button" className="bg-safety-orange hover:bg-orange-600">
                  {editingBanner ? 'Update' : 'Create'}
                </Button>
                <Button type="button" variant="outline" onClick={resetForm} data-testid="hero-cancel-button">
                  Cancel
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {banners.map((banner) => (
          <div key={banner.id} data-testid={`hero-card-${banner.id}`} className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
            <div className="flex gap-6">
              <img
                src={banner.background_image}
                alt={banner.title}
                className="w-48 h-32 object-cover"
              />
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{banner.title}</h3>
                    {banner.active && (
                      <span className="inline-block mt-1 px-2 py-1 text-xs font-medium bg-green-100 text-green-600 rounded">
                        Active
                      </span>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEdit(banner)}
                      data-testid={`edit-hero-${banner.id}`}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(banner.id)}
                      data-testid={`delete-hero-${banner.id}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <p className="text-slate-600 mb-2">{banner.subtitle}</p>
                <p className="text-sm text-slate-500">CTA: {banner.cta_text} → {banner.cta_link}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
