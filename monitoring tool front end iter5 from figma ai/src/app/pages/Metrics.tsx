import React, { useState, useMemo } from 'react';
import { MOCK_METRICS, MOCK_HEATMAP, MOCK_DERIVED_FIELDS } from '../data';
import { cn } from '../utils';
import { Database, TableProperties, AlertCircle, CheckCircle2, Search, Filter, RefreshCcw, X, ArrowUpDown, ChevronUp, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const COMPARISONS = ['All Comparisons', 'SOR → DP', 'RDS → RDS', 'RDS → Redshift', 'Redshift → Redshift', 'DP → L1'];
const PIPELINES = ['ZETL Data replication pipeline', 'UAC pipeline', 'Derived fields Pipeline', 'L1 refresh pipeline'];

function StatCard({ title, value, subtitle, icon: Icon, trend }: any) {
  return (
    <div className="bg-white dark:bg-slate-950 p-6 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</h3>
        <div className="p-2 bg-slate-50 dark:bg-slate-900 rounded-lg">
          <Icon className="w-5 h-5 text-slate-700 dark:text-slate-300" />
        </div>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold text-slate-900 dark:text-white">{value}</span>
        {trend && (
          <span className={cn("text-sm font-medium", trend.isPositive ? "text-emerald-500" : "text-rose-500")}>
            {trend.value}
          </span>
        )}
      </div>
      {subtitle && <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">{subtitle}</p>}
    </div>
  );
}

function SortableHeader({ label, sortKey, currentSort, onSort }: any) {
  return (
    <th 
      className="px-6 py-4 font-medium cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors select-none group"
      onClick={() => onSort(sortKey)}
    >
      <div className="flex items-center gap-2">
        {label}
        <div className="text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
          {currentSort?.key === sortKey ? (
            currentSort.direction === 'asc' ? <ChevronUp className="w-4 h-4 opacity-100" /> : <ChevronDown className="w-4 h-4 opacity-100" />
          ) : (
            <ArrowUpDown className="w-3.5 h-3.5" />
          )}
        </div>
      </div>
    </th>
  );
}

export default function Metrics() {
  const { summary, schemas, tables } = MOCK_METRICS;
  const derivedFields = MOCK_DERIVED_FIELDS;

  const [pipelineFilter, setPipelineFilter] = useState(PIPELINES[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [comparisonFilter, setComparisonFilter] = useState('All Comparisons');

  const [isRefreshModalOpen, setIsRefreshModalOpen] = useState(false);
  const [refreshMode, setRefreshMode] = useState(COMPARISONS[1]);

  const [sortConfig, setSortConfig] = useState<{ key: string, direction: 'asc' | 'desc' } | null>(null);

  const isDerived = pipelineFilter === 'Derived fields Pipeline';

  const handleSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const filteredSchemas = useMemo(() => {
    if (comparisonFilter === 'All Comparisons') return schemas;
    return schemas.filter(s => s.comparison === comparisonFilter);
  }, [schemas, comparisonFilter]);

  const sortedData = useMemo(() => {
    if (isDerived) {
      let data = [...derivedFields];
      if (searchQuery) {
        const lowerQ = searchQuery.toLowerCase();
        data = data.filter(d => 
          d.schema_name.toLowerCase().includes(lowerQ) || 
          d.table_name.toLowerCase().includes(lowerQ) ||
          d.derived_field.toLowerCase().includes(lowerQ)
        );
      }
      if (sortConfig) {
        data.sort((a: any, b: any) => {
          if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
          if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
          return 0;
        });
      }
      return data;
    } else {
      let data = [...tables];
      if (comparisonFilter !== 'All Comparisons') {
        data = data.filter(t => t.comparison === comparisonFilter);
      }
      if (searchQuery) {
        const lowerQ = searchQuery.toLowerCase();
        data = data.filter(t => t.name.toLowerCase().includes(lowerQ) || t.schema.toLowerCase().includes(lowerQ));
      }
      if (sortConfig) {
        data.sort((a: any, b: any) => {
          if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
          if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
          return 0;
        });
      }
      return data;
    }
  }, [tables, derivedFields, searchQuery, comparisonFilter, sortConfig, isDerived]);

  const entityName = isDerived ? 'Derived fields' : 'Tables';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          System Health Metrics
        </h1>
        <div className="flex items-center gap-2">
          <select 
            value={pipelineFilter}
            onChange={(e) => {
              setPipelineFilter(e.target.value);
              setSortConfig(null);
              setSearchQuery('');
            }}
            className="h-10 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#151b28] px-4 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 dark:text-slate-300 shadow-sm cursor-pointer"
          >
            {PIPELINES.map(p => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Key Metrics Section - 3 Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard 
          title={`Total ${entityName} Monitored`} 
          value={isDerived ? derivedFields.length : summary.totalTables} 
          icon={Database} 
        />
        <StatCard 
          title={`${entityName} In Sync`} 
          value={isDerived ? "66.6%" : `${summary.tablesInSyncPct}%`} 
          icon={CheckCircle2} 
          trend={{ value: '↑ 2%', isPositive: true }}
        />
        <StatCard 
          title={`${entityName} Out of Sync`} 
          value={isDerived ? derivedFields.filter(f => f.status === 'Out of Sync').length : summary.tablesOutOfSync} 
          icon={AlertCircle} 
          trend={{ value: '↓ 4', isPositive: true }}
        />
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Sync Status & Health Details</h2>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-slate-400" />
            <select 
              value={comparisonFilter}
              onChange={(e) => setComparisonFilter(e.target.value)}
              className="h-9 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#151b28] px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 dark:text-slate-300 shadow-sm cursor-pointer"
            >
              {COMPARISONS.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <button
            onClick={() => setIsRefreshModalOpen(true)}
            className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-sm font-medium rounded-lg transition-colors border border-slate-200 dark:border-slate-700 shadow-sm"
          >
            <RefreshCcw className="w-4 h-4" />
            Refresh Metrics
          </button>
        </div>
      </div>

      <div className={cn("grid grid-cols-1 gap-8", isDerived ? "lg:grid-cols-1" : "lg:grid-cols-3")}>
        
        {/* Schema-Level Health (Hidden for Derived Fields) */}
        {!isDerived && (
          <div className="lg:col-span-1 bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm p-6 flex flex-col">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-6">Schema Health</h2>
            <div className="flex flex-col gap-6 flex-1">
              <AnimatePresence>
                {filteredSchemas.length > 0 ? (
                  filteredSchemas.map((schema) => (
                    <motion.div 
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      key={schema.name} 
                      className="flex flex-col gap-2"
                    >
                      <div className="flex items-start justify-between text-sm">
                        <div className="flex flex-col gap-1">
                          <span className="font-medium text-slate-700 dark:text-slate-300">{schema.name}</span>
                          <span className="text-[10px] w-max px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700">
                            {schema.comparison}
                          </span>
                        </div>
                        <span className={cn(
                          "font-medium mt-1",
                          schema.inSyncPct >= 95 ? "text-emerald-500" :
                          schema.inSyncPct >= 80 ? "text-amber-500" : "text-rose-500"
                        )}>
                          {schema.inSyncPct}%
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${schema.inSyncPct}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className={cn(
                            "h-full rounded-full",
                            schema.inSyncPct >= 95 ? "bg-emerald-500" :
                            schema.inSyncPct >= 80 ? "bg-amber-500" : "bg-rose-500"
                          )}
                        />
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <motion.div 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    className="text-center py-8 text-sm text-slate-500 dark:text-slate-400"
                  >
                    No schemas matching this comparison.
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* Table/Derived Fields Level Health */}
        <div className={cn("bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col", isDerived ? "lg:col-span-1" : "lg:col-span-2")}>
          <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              {isDerived ? 'Derived Fields Status' : 'Table Sync Status'}
            </h2>
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder={`Search ${entityName.toLowerCase()}...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-shadow text-slate-900 dark:text-white placeholder:text-slate-400"
              />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/50 uppercase border-b border-slate-200 dark:border-slate-800">
                {isDerived ? (
                  <tr>
                    <SortableHeader label="Schema Name" sortKey="schema_name" currentSort={sortConfig} onSort={handleSort} />
                    <SortableHeader label="Table Name" sortKey="table_name" currentSort={sortConfig} onSort={handleSort} />
                    <SortableHeader label="Derived Field" sortKey="derived_field" currentSort={sortConfig} onSort={handleSort} />
                    <SortableHeader label="Jurisdiction" sortKey="jurisdiction" currentSort={sortConfig} onSort={handleSort} />
                    <SortableHeader label="Expected Count" sortKey="expected_count" currentSort={sortConfig} onSort={handleSort} />
                    <SortableHeader label="Actual Count" sortKey="actual_count" currentSort={sortConfig} onSort={handleSort} />
                    <SortableHeader label="Error %" sortKey="error_pct" currentSort={sortConfig} onSort={handleSort} />
                    <SortableHeader label="Status" sortKey="status" currentSort={sortConfig} onSort={handleSort} />
                  </tr>
                ) : (
                  <tr>
                    <SortableHeader label="Table Name" sortKey="name" currentSort={sortConfig} onSort={handleSort} />
                    <SortableHeader label="Schema" sortKey="schema" currentSort={sortConfig} onSort={handleSort} />
                    <SortableHeader label="Comparison" sortKey="comparison" currentSort={sortConfig} onSort={handleSort} />
                    <SortableHeader label="Status" sortKey="status" currentSort={sortConfig} onSort={handleSort} />
                    <SortableHeader label="Last Checked" sortKey="lastChecked" currentSort={sortConfig} onSort={handleSort} />
                  </tr>
                )}
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {sortedData.length > 0 ? (
                  sortedData.map((item: any, idx: number) => (
                    <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/50 transition-colors">
                      {isDerived ? (
                        <>
                          <td className="px-6 py-4 font-mono text-xs text-slate-500 dark:text-slate-400">{item.schema_name}</td>
                          <td className="px-6 py-4 font-medium text-slate-900 dark:text-slate-100">{item.table_name}</td>
                          <td className="px-6 py-4 text-blue-600 dark:text-blue-400 font-medium">{item.derived_field}</td>
                          <td className="px-6 py-4 text-slate-600 dark:text-slate-300">{item.jurisdiction}</td>
                          <td className="px-6 py-4 font-mono text-slate-600 dark:text-slate-300">{item.expected_count.toLocaleString()}</td>
                          <td className="px-6 py-4 font-mono text-slate-600 dark:text-slate-300">{item.actual_count.toLocaleString()}</td>
                          <td className={cn("px-6 py-4 font-medium", item.error_pct > 0 ? "text-rose-500" : "text-emerald-500")}>{item.error_pct}%</td>
                          <td className="px-6 py-4">
                            <span className={cn(
                              "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium",
                              item.status === 'In Sync' ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400" : "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400"
                            )}>
                              {item.status === 'In Sync' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
                              {item.status}
                            </span>
                          </td>
                        </>
                      ) : (
                        <>
                          <td className="px-6 py-4 font-medium text-slate-900 dark:text-slate-100">
                            <div className="flex items-center gap-2">
                              <TableProperties className="w-4 h-4 text-slate-400 flex-shrink-0" />
                              {item.name}
                            </div>
                          </td>
                          <td className="px-6 py-4 text-slate-500 dark:text-slate-400">
                            <span className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-slate-800 text-xs font-mono">
                              {item.schema}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-slate-500 dark:text-slate-400">
                            <span className="text-xs font-medium text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 whitespace-nowrap">
                              {item.comparison}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <span className={cn(
                              "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium",
                              item.status === 'In Sync' ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400" : "bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400"
                            )}>
                              {item.status === 'In Sync' ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
                              {item.status}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-slate-500 dark:text-slate-400 whitespace-nowrap">
                            {item.lastChecked}
                          </td>
                        </>
                      )}
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={isDerived ? 8 : 5} className="px-6 py-8 text-center text-slate-500 dark:text-slate-400">
                      No {entityName.toLowerCase()} found matching your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isRefreshModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              onClick={() => setIsRefreshModalOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-[#0f141e] p-6"
            >
              <div className="flex flex-col space-y-1.5 text-center sm:text-left mb-6">
                <h2 className="text-lg font-semibold leading-none tracking-tight text-slate-900 dark:text-slate-50">Refresh Metrics</h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Trigger an on-demand metrics refresh calculation.
                </p>
              </div>
              <form onSubmit={(e) => { e.preventDefault(); setIsRefreshModalOpen(false); }} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-900 dark:text-slate-300">Metrics For</label>
                  <select 
                    value={refreshMode}
                    onChange={e => setRefreshMode(e.target.value)}
                    className="flex h-10 w-full rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#151b28] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 dark:text-slate-50"
                  >
                    {COMPARISONS.filter(c => c !== 'All Comparisons').map(c => (
                      <option key={c} value={c} className="bg-white dark:bg-[#151b28] text-slate-900 dark:text-slate-50">{c}</option>
                    ))}
                  </select>
                </div>
                <div className="flex justify-end gap-3 mt-8">
                  <button 
                    type="button" 
                    onClick={() => setIsRefreshModalOpen(false)}
                    className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                  >
                    Cancel
                  </button>
                  <button type="submit" className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors shadow-sm shadow-blue-500/20">
                    <RefreshCcw className="w-4 h-4" />
                    Start Refresh
                  </button>
                </div>
              </form>
              <button 
                onClick={() => setIsRefreshModalOpen(false)}
                className="absolute right-4 top-4 rounded-md opacity-70 transition-opacity hover:opacity-100 hover:bg-slate-100 dark:hover:bg-slate-800 p-1 text-slate-500 dark:text-slate-400"
              >
                <X className="h-4 w-4" />
                <span className="sr-only">Close</span>
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
