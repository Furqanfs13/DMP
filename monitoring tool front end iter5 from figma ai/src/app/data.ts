export type JobStatus = 'Running' | 'Completed' | 'Failed' | 'Pending';

export interface Log {
  id: string;
  timestamp: string;
  message: string;
  severity: 'info' | 'warning' | 'error';
}

export interface Stage {
  id: string;
  name: string;
  status: JobStatus;
  progress: number;
  logs: Log[];
}

export interface Job {
  id: string;
  name: string;
  type: 'Adhoc' | 'Scheduled';
  status: JobStatus;
  progress: number;
  timestamp: string;
  stages: Stage[];
  observations?: string;
  resolution?: string;
}

export const MOCK_JOBS: Job[] = [
  {
    id: "PIPE-UAC-001",
    name: "UAC pipeline",
    type: "Scheduled",
    status: "Completed",
    progress: 100,
    timestamp: "2026-03-18 08:30:00 UTC",
    observations: "No issues detected.",
    stages: [
      { id: "s1", name: "SOR → DP", status: "Completed", progress: 100, logs: [] },
      { id: "s2", name: "RDS → RDS", status: "Completed", progress: 100, logs: [] }
    ]
  },
  {
    id: "PIPE-DER-002",
    name: "Derived fields pipeline",
    type: "Scheduled",
    status: "Running",
    progress: 45,
    timestamp: "2026-03-18 08:45:00 UTC",
    observations: "Processing large data chunk for jurisdiction X.",
    stages: [
      { id: "s1", name: "Extraction", status: "Completed", progress: 100, logs: [] },
      { id: "s2", name: "Transformation", status: "Running", progress: 45, logs: [] },
      { id: "s3", name: "Load", status: "Pending", progress: 0, logs: [] }
    ]
  },
  {
    id: "PIPE-L1-003",
    name: "L1 refresh pipeline",
    type: "Scheduled",
    status: "Pending",
    progress: 0,
    timestamp: "2026-03-18 09:00:00 UTC",
    stages: [
      { id: "s1", name: "DP → L1", status: "Pending", progress: 0, logs: [] }
    ]
  },
  {
    id: "PIPE-ZETL-004",
    name: "ZETL Data replication pipeline",
    type: "Scheduled",
    status: "Failed",
    progress: 80,
    timestamp: "2026-03-18 07:15:00 UTC",
    observations: "Data mismatch identified at RDS → RDS replication phase. Row counts diverge by 4,320 records.",
    resolution: "Investigate source table schema changes. Retry job from checkpoint after schema update is applied.",
    stages: [
      { id: "s1", name: "SOR → DP", status: "Completed", progress: 100, logs: [] },
      { id: "s2", name: "RDS → RDS", status: "Failed", progress: 80, logs: [{ id: "l1", timestamp: "07:16:00", message: "Mismatch", severity: "error" }] }
    ]
  }
];

export interface SchemaHealth {
  name: string;
  inSyncPct: number;
  comparison: string;
}

export interface TableHealth {
  name: string;
  schema: string;
  status: 'In Sync' | 'Out of Sync';
  lastChecked: string;
  comparison: string;
}

export interface ActivityDay {
  date: string;
  count: number;
}

export interface DerivedField {
  schema_name: string;
  table_name: string;
  derived_field: string;
  jurisdiction: string;
  expected_count: number;
  actual_count: number;
  error_pct: number;
  status: 'In Sync' | 'Out of Sync';
}

export const MOCK_DERIVED_FIELDS: DerivedField[] = [
  { schema_name: 'public', table_name: 'users', derived_field: 'is_active_user', jurisdiction: 'US', expected_count: 10500, actual_count: 10500, error_pct: 0.0, status: 'In Sync' },
  { schema_name: 'analytics', table_name: 'daily_sales', derived_field: 'net_revenue_usd', jurisdiction: 'EU', expected_count: 50000, actual_count: 49800, error_pct: 0.4, status: 'Out of Sync' },
  { schema_name: 'legacy', table_name: 'orders', derived_field: 'discount_applied', jurisdiction: 'APAC', expected_count: 1200, actual_count: 1200, error_pct: 0.0, status: 'In Sync' },
];

export const MOCK_METRICS = {
  summary: {
    totalTables: 245,
    tablesInSyncPct: 94.2,
    tablesOutOfSync: 14,
    activeJobs: 3,
    failedJobs: 1,
  },
  schemas: [
    { name: 'public', inSyncPct: 98, comparison: 'SOR → DP' },
    { name: 'analytics', inSyncPct: 85, comparison: 'RDS → Redshift' },
    { name: 'staging', inSyncPct: 100, comparison: 'RDS → RDS' },
    { name: 'legacy', inSyncPct: 72, comparison: 'Redshift → Redshift' },
    { name: 'presentation', inSyncPct: 95, comparison: 'DP → L1' },
  ] as SchemaHealth[],
  tables: [
    { name: 'users', schema: 'public', status: 'In Sync', lastChecked: '10 mins ago', comparison: 'SOR → DP' },
    { name: 'orders', schema: 'public', status: 'In Sync', lastChecked: '12 mins ago', comparison: 'SOR → DP' },
    { name: 'daily_revenue', schema: 'analytics', status: 'Out of Sync', lastChecked: '2 mins ago', comparison: 'RDS → Redshift' },
    { name: 'product_catalog', schema: 'legacy', status: 'Out of Sync', lastChecked: '1 hour ago', comparison: 'Redshift → Redshift' },
    { name: 'stg_events', schema: 'staging', status: 'In Sync', lastChecked: 'Just now', comparison: 'RDS → RDS' },
    { name: 'dim_customers', schema: 'presentation', status: 'In Sync', lastChecked: '5 mins ago', comparison: 'DP → L1' },
  ] as TableHealth[],
};

export const generateHeatmapData = (): ActivityDay[] => {
  const data: ActivityDay[] = [];
  const today = new Date('2026-03-18');
  for (let i = 89; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const count = Math.random() > 0.3 ? Math.floor(Math.random() * 10) + 1 : 0;
    data.push({
      date: d.toISOString().split('T')[0],
      count,
    });
  }
  return data;
};

export const MOCK_HEATMAP = generateHeatmapData();
