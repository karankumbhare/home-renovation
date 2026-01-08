import { Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Image, Briefcase, MessageSquare, BarChart3, FileText, Mail, LogOut } from 'lucide-react';
import { NavLink } from 'react-router-dom';

export default function AdminLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/admin/login');
  };

  const menuItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/admin/dashboard' },
    { icon: Image, label: 'Hero Banners', path: '/admin/hero' },
    { icon: Briefcase, label: 'Services', path: '/admin/services' },
    { icon: MessageSquare, label: 'Testimonials', path: '/admin/testimonials' },
    { icon: BarChart3, label: 'Counters', path: '/admin/counters' },
    { icon: FileText, label: 'Pages', path: '/admin/pages' },
    { icon: Mail, label: 'Contact', path: '/admin/contact' },
  ];

  return (
    <div className="flex h-screen bg-slate-100">
      <aside className="w-64 h-screen fixed left-0 top-0 bg-slate-900 text-slate-300">
        <div className="p-6 border-b border-slate-700">
          <h1 className="text-xl font-bold text-white">Renovate CMS</h1>
        </div>
        <nav className="p-4 space-y-1">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              data-testid={`admin-nav-${item.label.toLowerCase().replace(' ', '-')}`}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-white/5 text-safety-orange'
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </NavLink>
          ))}
          <button
            onClick={handleLogout}
            data-testid="admin-logout-button"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-400 hover:bg-white/5 hover:text-white transition-colors w-full"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium">Logout</span>
          </button>
        </nav>
      </aside>
      <div className="flex-1 overflow-y-auto ml-64">
        <div className="p-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
