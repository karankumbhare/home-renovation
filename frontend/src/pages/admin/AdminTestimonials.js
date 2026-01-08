import { useEffect, useState } from 'react';
import { Plus, Edit, Trash2, Star } from 'lucide-react';
import { toast } from 'sonner';
import api from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

export default function AdminTestimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState(null);
  const [formData, setFormData] = useState({
    client_name: '',
    review: '',
    rating: 5,
    image: '',
    project_type: '',
  });

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const res = await api.get('/testimonials');
      setTestimonials(res.data);
    } catch (error) {
      toast.error('Failed to fetch testimonials');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingTestimonial) {
        await api.put(`/testimonials/${editingTestimonial.id}`, formData);
        toast.success('Testimonial updated successfully');
      } else {
        await api.post('/testimonials', formData);
        toast.success('Testimonial created successfully');
      }

      fetchTestimonials();
      resetForm();
    } catch (error) {
      toast.error('Failed to save testimonial');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this testimonial?')) return;

    try {
      await api.delete(`/testimonials/${id}`);
      toast.success('Testimonial deleted successfully');
      fetchTestimonials();
    } catch (error) {
      toast.error('Failed to delete testimonial');
    }
  };

  const handleEdit = (testimonial) => {
    setEditingTestimonial(testimonial);
    setFormData({
      client_name: testimonial.client_name,
      review: testimonial.review,
      rating: testimonial.rating,
      image: testimonial.image,
      project_type: testimonial.project_type || '',
    });
    setDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      client_name: '',
      review: '',
      rating: 5,
      image: '',
      project_type: '',
    });
    setEditingTestimonial(null);
    setDialogOpen(false);
  };

  const handleChange = (e) => {
    const value = e.target.name === 'rating' ? parseInt(e.target.value) : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900" data-testid="testimonials-title">Testimonials</h1>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="create-testimonial-button" onClick={() => resetForm()} className="bg-safety-orange hover:bg-orange-600">
              <Plus className="w-4 h-4 mr-2" />
              Add Testimonial
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{editingTestimonial ? 'Edit Testimonial' : 'Create Testimonial'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4" data-testid="testimonial-form">
              <div>
                <label className="block text-sm font-medium mb-2">Client Name *</label>
                <Input
                  name="client_name"
                  value={formData.client_name}
                  onChange={handleChange}
                  required
                  data-testid="testimonial-name-input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Review *</label>
                <Textarea
                  name="review"
                  value={formData.review}
                  onChange={handleChange}
                  required
                  rows={4}
                  data-testid="testimonial-review-input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Rating *</label>
                <Input
                  name="rating"
                  type="number"
                  min="1"
                  max="5"
                  value={formData.rating}
                  onChange={handleChange}
                  required
                  data-testid="testimonial-rating-input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Client Image URL *</label>
                <Input
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  required
                  placeholder="https://..."
                  data-testid="testimonial-image-input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Project Type</label>
                <Input
                  name="project_type"
                  value={formData.project_type}
                  onChange={handleChange}
                  placeholder="Kitchen Remodel"
                  data-testid="testimonial-project-input"
                />
              </div>
              <div className="flex gap-2 pt-4">
                <Button type="submit" data-testid="testimonial-submit-button" className="bg-safety-orange hover:bg-orange-600">
                  {editingTestimonial ? 'Update' : 'Create'}
                </Button>
                <Button type="button" variant="outline" onClick={resetForm} data-testid="testimonial-cancel-button">
                  Cancel
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {testimonials.map((testimonial) => (
          <div key={testimonial.id} data-testid={`testimonial-card-${testimonial.id}`} className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
            <div className="flex gap-1 mb-3">
              {[...Array(testimonial.rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-safety-orange text-safety-orange" />
              ))}
            </div>
            <p className="text-slate-600 mb-4 italic">"{testimonial.review}"</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.image}
                  alt={testimonial.client_name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-slate-900">{testimonial.client_name}</div>
                  {testimonial.project_type && (
                    <div className="text-sm text-slate-500">{testimonial.project_type}</div>
                  )}
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleEdit(testimonial)}
                  data-testid={`edit-testimonial-${testimonial.id}`}
                >
                  <Edit className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => handleDelete(testimonial.id)}
                  data-testid={`delete-testimonial-${testimonial.id}`}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
