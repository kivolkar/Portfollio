import { Activity, Database, Server, Clock } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
          <p className="text-gray-500 mt-1">Welcome back. Here's what's happening with your portfolio today.</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm transition-colors">
          View Live Site
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Views', value: '8,432', icon: Activity, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: 'Active Projects', value: '12', icon: Database, color: 'text-indigo-600', bg: 'bg-indigo-50' },
          { label: 'Uptime', value: '99.9%', icon: Server, color: 'text-emerald-600', bg: 'bg-emerald-50' },
          { label: 'New Messages', value: '3', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
        ].map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500 mb-1">{stat.label}</p>
              <h3 className="text-3xl font-bold text-gray-900">{stat.value}</h3>
            </div>
            <div className={`p-4 rounded-full ${stat.bg} ${stat.color}`}>
              <stat.icon size={24} />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 shadow-sm min-h-[400px] p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Traffic Analytics Placeholder</h3>
          <div className="w-full h-64 bg-gray-50 border border-dashed border-gray-300 rounded-lg flex items-center justify-center text-gray-400">
            Chart Implementation Coming Phase 11
          </div>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <button className="w-full text-left px-4 py-3 border border-gray-200 rounded-lg hover:border-indigo-600 hover:bg-indigo-50 transition-colors">
              <div className="font-semibold text-gray-900">Add New Project</div>
              <div className="text-sm text-gray-500">Publish a new case study</div>
            </button>
            <button className="w-full text-left px-4 py-3 border border-gray-200 rounded-lg hover:border-indigo-600 hover:bg-indigo-50 transition-colors">
              <div className="font-semibold text-gray-900">Update Profile</div>
              <div className="text-sm text-gray-500">Modify your bio and status</div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
