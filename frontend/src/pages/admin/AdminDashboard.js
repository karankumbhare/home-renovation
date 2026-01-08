import { useEffect, useState } from 'react';
import { LayoutDashboard, Briefcase, MessageSquare, BarChart3, Mail } from 'lucide-react';
import api from '@/lib/api';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    services: 0,
    testimonials: 0,
    counters: 0,
    messages: 0,
    unreadMessages: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [servicesRes, testimonialsRes, countersRes, messagesRes] = await Promise.all([
          api.get('/services'),
          api.get('/testimonials'),
          api.get('/counters'),
          api.get('/contact-messages'),
        ]);

        setStats({
          services: servicesRes.data.length,
          testimonials: testimonialsRes.data.length,
          counters: countersRes.data.length,
          messages: messagesRes.data.length,
          unreadMessages: messagesRes.data.filter(m => !m.read).length,
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    { icon: Briefcase, label: 'Services', value: stats.services, color: 'text-blue-600', bg: 'bg-blue-50' },
    { icon: MessageSquare, label: 'Testimonials', value: stats.testimonials, color: 'text-green-600', bg: 'bg-green-50' },
    { icon: BarChart3, label: 'Counters', value: stats.counters, color: 'text-purple-600', bg: 'bg-purple-50' },
    { icon: Mail, label: 'Messages', value: stats.messages, color: 'text-orange-600', bg: 'bg-orange-50', badge: stats.unreadMessages },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900" data-testid="dashboard-title">Dashboard</h1>
        <p className="text-slate-600 mt-2">Welcome to Renovate CMS</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => (
          <div key={stat.label} data-testid={`stat-card-${stat.label.toLowerCase()}`} className="bg-white p-6 rounded-lg border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
                {stat.badge > 0 && (
                  <span className="inline-block mt-2 px-2 py-1 text-xs font-medium bg-red-100 text-red-600 rounded">
                    {stat.badge} unread
                  </span>
                )}
              </div>
              <div className={`w-12 h-12 ${stat.bg} ${stat.color} flex items-center justify-center rounded-lg`}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-white p-8 rounded-lg border border-slate-200 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href="/admin/hero"
            className="p-4 border-2 border-slate-200 hover:border-safety-orange transition-colors text-center"
            data-testid="quick-action-hero"
          >
            <LayoutDashboard className="w-8 h-8 mx-auto mb-2 text-safety-orange" />
            <span className="font-medium text-slate-900">Manage Hero Banner</span>
          </a>
          <a
            href="/admin/services"
            className="p-4 border-2 border-slate-200 hover:border-safety-orange transition-colors text-center"
            data-testid="quick-action-services"
          >
            <Briefcase className="w-8 h-8 mx-auto mb-2 text-safety-orange" />
            <span className="font-medium text-slate-900">Manage Services</span>
          </a>
          <a
            href="/admin/contact"
            className="p-4 border-2 border-slate-200 hover:border-safety-orange transition-colors text-center"
            data-testid="quick-action-messages"
          >
            <Mail className="w-8 h-8 mx-auto mb-2 text-safety-orange" />
            <span className="font-medium text-slate-900">View Messages</span>
          </a>
        </div>
      </div>
    </div>
  );
}
