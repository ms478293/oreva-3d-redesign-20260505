import { motion } from 'framer-motion';
import { FolderKanban, Clock } from 'lucide-react';
import PortalLayout from '@/components/portal/layout';

const projects = [
  { id: 'PRJ-001', name: 'Zepto Summer Campaign', status: 'In Progress', progress: 75, creators: 5, deliverables: '12/16', due: '2024-06-15' },
  { id: 'PRJ-002', name: 'Boat Earbuds Launch', status: 'In Progress', progress: 45, creators: 3, deliverables: '4/10', due: '2024-06-20' },
  { id: 'PRJ-003', name: 'Mamaearth UGC Scale', status: 'In Review', progress: 90, creators: 8, deliverables: '18/20', due: '2024-05-30' },
  { id: 'PRJ-004', name: 'Sleepy Owl Subscription Drive', status: 'Planning', progress: 30, creators: 4, deliverables: '2/8', due: '2024-07-01' },
  { id: 'PRJ-005', name: 'Wakefit Mattress Reviews', status: 'In Progress', progress: 60, creators: 6, deliverables: '9/15', due: '2024-06-10' },
];

export default function ClientProjects() {
  return (
    <PortalLayout portal="client">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold">Projects</h1>
          <p className="text-oreva-ink/60">Track all your active campaigns and deliverables</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div key={project.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="p-6 rounded-2xl bg-white border border-oreva-ink/5 card-hover">
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-xl bg-oreva-violet/10 flex items-center justify-center">
                  <FolderKanban className="w-5 h-5 text-oreva-violet" />
                </div>
                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${project.status === 'In Progress' ? 'bg-oreva-violet/10 text-oreva-violet' : project.status === 'In Review' ? 'bg-amber-50 text-amber-700' : 'bg-oreva-ink/5 text-oreva-ink/60'}`}>
                  {project.status}
                </span>
              </div>
              <h3 className="font-semibold mb-1">{project.name}</h3>
              <p className="text-xs text-oreva-ink/40 mb-4">{project.id}</p>
              <div className="mb-4">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-oreva-ink/50">Progress</span>
                  <span className="font-medium">{project.progress}%</span>
                </div>
                <div className="h-2 bg-oreva-surface rounded-full overflow-hidden">
                  <div className="h-full bg-oreva-violet rounded-full transition-all" style={{ width: `${project.progress}%` }} />
                </div>
              </div>
              <div className="flex items-center justify-between text-sm text-oreva-ink/60">
                <span>{project.creators} creators</span>
                <span>{project.deliverables} deliverables</span>
              </div>
              <div className="mt-3 text-xs text-oreva-ink/40 flex items-center gap-1">
                <Clock className="w-3 h-3" /> Due {project.due}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </PortalLayout>
  );
}