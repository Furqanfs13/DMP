import React from 'react';
import { Job } from '../data';
import { Clock, ArrowRight } from 'lucide-react';
import { cn } from '../utils';
import { useNavigate } from 'react-router';

export function JobCard({ job }: { job: Job }) {
  const navigate = useNavigate();

  const statusBg = {
    Completed: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-500/20',
    Running: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20',
    Failed: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20',
    Pending: 'bg-slate-50 text-slate-700 border-slate-200 dark:bg-slate-500/10 dark:text-slate-400 dark:border-slate-500/20',
  }[job.status];

  return (
    <div className="bg-white dark:bg-[#151b28] border border-slate-200 dark:border-slate-800 rounded-xl shadow-sm overflow-hidden transition-all hover:shadow-md">
      <div className="p-4 sm:p-5 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center select-none">
        <div className="flex gap-4 items-center w-full sm:w-auto">
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">{job.name}</h3>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
              <span className="font-mono">ID: {job.id}</span>
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {job.timestamp}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between w-full sm:w-auto gap-4">
          <div className={cn("px-3 py-1 rounded-full text-[10px] tracking-wide uppercase font-bold border flex items-center gap-1.5", statusBg)}>
            {job.status === 'Running' && <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />}
            {job.status}
          </div>
          <button 
            onClick={() => navigate(`/pipeline/${job.id}`)}
            className="flex items-center gap-1.5 px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-sm font-medium rounded-lg transition-colors text-slate-700 dark:text-slate-200"
          >
            View Details
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
