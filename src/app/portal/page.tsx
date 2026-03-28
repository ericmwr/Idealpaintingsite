import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function DashboardPage() {
  const stats = [
    {
      label: 'Active Projects',
      value: '2',
      href: '/portal/projects',
      color: 'bg-sage',
      icon: '📋',
    },
    {
      label: 'Upcoming Schedule',
      value: '3 Events',
      href: '/portal/projects',
      color: 'bg-orange',
      icon: '📅',
    },
    {
      label: 'Unread Messages',
      value: '1',
      href: '/portal/messages',
      color: 'bg-navy',
      icon: '💬',
    },
    {
      label: 'Outstanding Invoices',
      value: '$0',
      href: '/portal/invoices',
      color: 'bg-grey',
      icon: '📄',
    },
  ];

  return (
    <div className="min-h-screen bg-grey-50 p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Welcome Section */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-navy mb-2">Welcome Back</h1>
          <p className="text-grey-600">
            Here's an overview of your painting projects and communications.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat) => (
            <Link key={stat.label} href={stat.href}>
              <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-6 cursor-pointer h-full">
                <div className={`${stat.color} text-white rounded-lg w-12 h-12 flex items-center justify-center text-2xl mb-4`}>
                  {stat.icon}
                </div>
                <p className="text-grey-600 text-sm font-medium mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-navy">{stat.value}</p>
              </div>
            </Link>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-bold text-navy mb-4">Recent Projects</h2>
            <ul className="space-y-3">
              <li className="flex items-center justify-between pb-3 border-b border-grey-200">
                <div>
                  <p className="font-semibold text-navy">Kitchen & Dining Room</p>
                  <p className="text-sm text-grey-600">In Progress</p>
                </div>
                <span className="text-orange font-semibold">60%</span>
              </li>
              <li className="flex items-center justify-between pb-3 border-b border-grey-200">
                <div>
                  <p className="font-semibold text-navy">Exterior House Paint</p>
                  <p className="text-sm text-grey-600">Scheduled</p>
                </div>
                <span className="text-sage font-semibold">0%</span>
              </li>
              <li className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-navy">Master Bedroom Update</p>
                  <p className="text-sm text-grey-600">Draft</p>
                </div>
                <span className="text-grey font-semibold">0%</span>
              </li>
            </ul>
            <Link href="/portal/projects" className="flex items-center gap-2 text-navy font-semibold mt-6 hover:gap-3 transition-all">
              View All Projects <ArrowRight size={18} />
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-xl font-bold text-navy mb-4">Communication</h2>
            <div className="space-y-4">
              <p className="text-grey-600">
                Stay updated on your project progress through our secure messaging system.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2 text-sm">
                  <span className="text-sage">✓</span> Real-time project updates
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <span className="text-sage">✓</span> Share photos and feedback
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <span className="text-sage">✓</span> Schedule consultations
                </li>
              </ul>
              <Link href="/portal/messages" className="flex items-center gap-2 text-navy font-semibold mt-6 hover:gap-3 transition-all">
                View Messages <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="mt-12 bg-navy text-white rounded-lg p-6 text-center">
          <h3 className="text-xl font-bold mb-2">Questions?</h3>
          <p className="mb-4">We're here to help. Call us or visit our website.</p>
          <a href="tel:9896575446" className="text-orange font-bold text-lg hover:underline">
            (989) 657-5446
          </a>
        </div>
      </div>
    </div>
  );
}
