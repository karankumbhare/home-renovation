import { useState } from 'react';
import { toast } from 'sonner';
import api from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function AdminPages() {
  const [selectedPage, setSelectedPage] = useState('about');
  const [aboutData, setAboutData] = useState({
    title: 'About Us',
    banner_image: '',
    section1_title: '',
    section1_text: '',
    section1_text2: '',
    section1_image: '',
    section2_title: '',
    section2_text: '',
    section2_text2: '',
    section2_image: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/pages/${selectedPage}`, { content: aboutData });
      toast.success('Page content updated successfully');
    } catch (error) {
      toast.error('Failed to update page content');
    }
  };

  const handleChange = (e) => {
    setAboutData({ ...aboutData, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-slate-900 mb-8" data-testid="pages-title">Page Content Management</h1>

      <Tabs value={selectedPage} onValueChange={setSelectedPage}>
        <TabsList>
          <TabsTrigger value="about" data-testid="tab-about">About Page</TabsTrigger>
        </TabsList>

        <TabsContent value="about">
          <div className="bg-white p-8 rounded-lg border border-slate-200 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-6" data-testid="about-page-form">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Banner Section</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Page Title</label>
                    <Input
                      name="title"
                      value={aboutData.title}
                      onChange={handleChange}
                      data-testid="about-title-input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Banner Image URL</label>
                    <Input
                      name="banner_image"
                      value={aboutData.banner_image}
                      onChange={handleChange}
                      placeholder="https://..."
                      data-testid="about-banner-input"
                    />
                  </div>
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Section 1 (Our Story)</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Section Title</label>
                    <Input
                      name="section1_title"
                      value={aboutData.section1_title}
                      onChange={handleChange}
                      placeholder="Our Story"
                      data-testid="about-section1-title-input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Paragraph 1</label>
                    <Textarea
                      name="section1_text"
                      value={aboutData.section1_text}
                      onChange={handleChange}
                      rows={3}
                      data-testid="about-section1-text-input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Paragraph 2</label>
                    <Textarea
                      name="section1_text2"
                      value={aboutData.section1_text2}
                      onChange={handleChange}
                      rows={3}
                      data-testid="about-section1-text2-input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Section Image URL</label>
                    <Input
                      name="section1_image"
                      value={aboutData.section1_image}
                      onChange={handleChange}
                      placeholder="https://..."
                      data-testid="about-section1-image-input"
                    />
                  </div>
                </div>
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">Section 2 (Expert Team)</h3>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Section Title</label>
                    <Input
                      name="section2_title"
                      value={aboutData.section2_title}
                      onChange={handleChange}
                      placeholder="Expert Team"
                      data-testid="about-section2-title-input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Paragraph 1</label>
                    <Textarea
                      name="section2_text"
                      value={aboutData.section2_text}
                      onChange={handleChange}
                      rows={3}
                      data-testid="about-section2-text-input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Paragraph 2</label>
                    <Textarea
                      name="section2_text2"
                      value={aboutData.section2_text2}
                      onChange={handleChange}
                      rows={3}
                      data-testid="about-section2-text2-input"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Section Image URL</label>
                    <Input
                      name="section2_image"
                      value={aboutData.section2_image}
                      onChange={handleChange}
                      placeholder="https://..."
                      data-testid="about-section2-image-input"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <Button type="submit" data-testid="pages-submit-button" className="bg-safety-orange hover:bg-orange-600">
                  Save Changes
                </Button>
              </div>
            </form>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
