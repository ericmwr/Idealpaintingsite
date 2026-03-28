import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export default function ProjectsPage() {
  const projects = [
    {
      id: 'proj_001',
      name: 'Kitchen & Dining Room Repaint',
      address: '123 Oak Street, Traverse City, MI 49684',
      status: 'in_progress',
      statusColor: 'bg-orange text-white',
      progress: 60,
      startDate: '2026-03-15',
      endDate: '2026-03-28',
    },
    {
      id: 'proj_002',
      name: 'Exterior House Paint',
      address: '123 Oak Street, Traverse City, MI 49684',
      status: 'scheduled',
      statusColor: 'bg-sage text-navy',
      progress: 0,
      startDate: '2026-04-01',
      endDate: '2026-04-15',
    },
    {
      id: 'proj_003',
      name: 'Master Bedroom Update',
      address: '123 Oak Street, Traverse City, MI 49684',
      status: 'draft',
      statusColor: 'bg-grey-300 text-navy',
      progress: 0,
      startDate: null,
      endDate: null,
    },
  ];

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      'in_progress': 'In Progress',
      'scheduled': 'Scheduled',
      'draft': 'Draft',
      'complete': 'Complete',
      'archived': 'Archived',
    };
    return labels[status] || status;
  };

  return (
    <div className="min-h-screen bg-grey-50 p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-navy mb-2">Your Projects</h1>
          <p className="text-grey-600">
            Track the progress of all your painting projects in one place.
          </p>
        </div>

        {/* Projects List */}
        <div className="space-y-4">
          {projects.map((project) => (
            <Link key={project.id} href={`/portal/projects/${project.id}`}>
              <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-6 cursor-pointer">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h2 className="text-xl font-bold text-navy mb-1">{project.name}</h2>
                    <p className="text-sm text-grey-600">{project.address}</p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-semibold ${project.statusColor}`}>
                    {getStatusLabel(project.status)}
                  </div>
                </div>

                {/* Progress Bar */}
                {project.progress > 0 && (
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-medium text-grey-700">Progress</p>
                      <p className="text-sm font-bold text-navy">{project.progress}%</p>
                    </div>
                    <div className="w-full bg-grey-200 rounded-full h-2">
                      <div
                        className="bg-orange rounded-full h-2 transition-all"
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>
                )}

                {/* Timeline */}
                <div className="flex items-center justify-between text-sm text-grey-600">
                  <div className="flex gap-6">
                    {project.startDate && (
                      <div>
                        <p className="font-semibold text-navy">Start Date</p>
                        <p>{new Date(project.startDate).toLocaleDateString()}</p>
                      </div>
                    )}
                    {project.endDate && (
                      <div>
                        <p className="font-semibold text-navy">End Date</p>
                        <p>{new Date(project.endDate).toLocaleDateString()}</p>
                      </div>
                    )}
                  </div>
                  <ChevronRight className="text-navy" size={20} />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Empty State */}
        {projects.length === 0 && (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <p className="text-grey-600 mb-4">No projects yet</p>
            <p className="text-sm text-grey-500">
              Your painting projects will appear here once scheduled.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
