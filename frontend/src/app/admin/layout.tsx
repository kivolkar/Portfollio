"use client";

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { LayoutDashboard, Briefcase, Code, Inbox, Settings, LogOut, PanelLeftClose, PanelLeft, Database } from 'lucide-react';
import { useState } from 'react';
import { logoutAction } from '@/app/actions/auth';

const navigation = [
  { name: 'Overview', href: '/admin', icon: LayoutDashboard },
  { name: 'Experience', href: '/admin/experience', icon: Briefcase },
  { name: 'Projects', href: '/admin/projects', icon: Code },
  { name: 'Skills', href: '/admin/skills', icon: Database },
  { name: 'Messages', href: '/admin/messages', icon: Inbox },
  { name: 'Profile Settings', href: '/admin/profile', icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // If we are on the login page, don't show the sidebar!
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex text-gray-900">
      
      {/* Sidebar */}
      <aside className={`bg-white border-r border-gray-200 transition-all duration-300 flex flex-col ${sidebarOpen ? 'w-64' : 'w-20'}`}>
        <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200">
          {sidebarOpen && <span className="font-bold text-xl tracking-tight text-indigo-950">Portfollio OS</span>}
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 text-gray-500 hover:bg-gray-100 rounded-md transition-colors"
          >
            {sidebarOpen ? <PanelLeftClose size={20} /> : <PanelLeft size={20} />}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-3 flex flex-col gap-1">
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                  isActive 
                    ? 'bg-indigo-50 text-indigo-600 font-semibold' 
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 font-medium'
                }`}
              >
                <item.icon size={20} className={isActive ? 'text-indigo-600' : 'text-gray-400'} />
                {sidebarOpen && <span>{item.name}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-gray-200">
          <form action={logoutAction}>
            <button className={`w-full flex items-center justify-center gap-2 p-2 text-red-600 hover:bg-red-50 rounded-lg font-medium transition-colors ${sidebarOpen ? '' : 'px-0'}`}>
              <LogOut size={20} />
              {sidebarOpen && <span>Sign Out</span>}
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 bg-white border-b border-gray-200 flex items-center px-8 shadow-sm z-10">
          <div className="text-sm font-medium text-gray-500 flex items-center gap-2">
            <span>Admin Control Panel</span>
            <span className="text-gray-300">/</span>
            <span className="text-indigo-600 capitalize">{pathname.split('/').pop() || 'Overview'}</span>
          </div>
        </header>
        
        <div className="flex-1 overflow-auto bg-gray-50/50 p-8">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </div>
      </main>

    </div>
  );
}
