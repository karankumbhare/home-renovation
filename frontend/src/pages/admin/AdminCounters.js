import { useEffect, useState } from 'react';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import api from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

export default function AdminCounters() {
  const [counters, setCounters] = useState([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCounter, setEditingCounter] = useState(null);
  const [formData, setFormData] = useState({
    label: '',
    value: '',
    icon: '',
  });

  useEffect(() => {
    fetchCounters();
  }, []);

  const fetchCounters = async () => {
    try {
      const res = await api.get('/counters');
      setCounters(res.data);
    } catch (error) {
      toast.error('Failed to fetch counters');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingCounter) {
        await api.put(`/counters/${editingCounter.id}`, formData);
        toast.success('Counter updated successfully');
      } else {
        await api.post('/counters', formData);
        toast.success('Counter created successfully');
      }

      fetchCounters();
      resetForm();
    } catch (error) {
      toast.error('Failed to save counter');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this counter?')) return;

    try {
      await api.delete(`/counters/${id}`);
      toast.success('Counter deleted successfully');
      fetchCounters();
    } catch (error) {
      toast.error('Failed to delete counter');
    }
  };

  const handleEdit = (counter) => {
    setEditingCounter(counter);
    setFormData({
      label: counter.label,
      value: counter.value,
      icon: counter.icon || '',
    });
    setDialogOpen(true);
  };

  const resetForm = () => {
    setFormData({
      label: '',
      value: '',
      icon: '',
    });
    setEditingCounter(null);
    setDialogOpen(false);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900" data-testid="counters-title">Counters</h1>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="create-counter-button" onClick={() => resetForm()} className="bg-safety-orange hover:bg-orange-600">
              <Plus className="w-4 h-4 mr-2" />
              Add Counter
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>{editingCounter ? 'Edit Counter' : 'Create Counter'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4" data-testid="counter-form">
              <div>
                <label className="block text-sm font-medium mb-2">Label *</label>
                <Input
                  name="label"
                  value={formData.label}
                  onChange={handleChange}
                  required
                  placeholder="Years Experience"
                  data-testid="counter-label-input"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Value *</label>
                <Input
                  name="value"
                  value={formData.value}
                  onChange={handleChange}
                  required
                  placeholder="15+"
                  data-testid="counter-value-input"
                />
              </div>
              <div className="flex gap-2 pt-4">
                <Button type="submit" data-testid="counter-submit-button" className="bg-safety-orange hover:bg-orange-600">
                  {editingCounter ? 'Update' : 'Create'}
                </Button>
                <Button type="button" variant="outline" onClick={resetForm} data-testid="counter-cancel-button">
                  Cancel
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {counters.map((counter) => (
          <div key={counter.id} data-testid={`counter-card-${counter.id}`} className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
            <div className="text-center">
              <div className="text-4xl font-bold text-safety-orange mb-2">{counter.value}</div>
              <div className="text-slate-600 font-medium mb-4">{counter.label}</div>
              <div className="flex gap-2 justify-center">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleEdit(counter)}
                  data-testid={`edit-counter-${counter.id}`}
                >
                  <Edit className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => handleDelete(counter.id)}
                  data-testid={`delete-counter-${counter.id}`}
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
