import React, { useState } from 'react';
import { MOCK_JOBS, Job } from '../data';
import { JobCard } from '../components/JobCard';
import { motion, AnimatePresence } from 'motion/react';
import { Activity } from 'lucide-react';

export default function Dashboard() {
  const [jobs] = useState<Job[]>(MOCK_JOBS);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Top-Level Heading */}
      <div className="mb-8 border-b border-slate-200 dark:border-slate-800 pb-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Data pipelines
        </h1>
      </div>

      {/* Job List */}
      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {jobs.length > 0 ? (
            jobs.map((job) => (
              <motion.div
                key={job.id}
                layout
                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.2 } }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              >
                <JobCard job={job} />
              </motion.div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-16 text-center text-slate-500 dark:text-slate-400 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl bg-white/50 dark:bg-slate-900/10"
            >
              <Activity className="w-12 h-12 mx-auto mb-4 text-slate-300 dark:text-slate-700" />
              <p className="text-lg font-medium">No pipelines found</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
