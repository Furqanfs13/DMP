Design a modern, clean, and professional Data Pipeline Monitoring Dashboard UI inspired by DevOps tools like Airflow and HCP pipeline UI.

Top-Level Navigation:

Minimal top navigation bar with only two tabs:

Dashboard

Metrics

Remove unnecessary items like Settings or extra menus

Default landing page: Dashboard

🧩 DASHBOARD TAB
Primary Layout:

Two main tabs at the top:

Adhoc Jobs

Scheduled Jobs

Switching between tabs:

Jobs should already be preloaded and instantly visible

No loading delay or empty state

Job Status Filter (Segmented Control):

Below the tab, add a horizontal filter bar:

All Jobs (default)

Running Jobs

Completed Jobs

Failed Jobs

Behavior:

Filters jobs in-place (no page navigation)

Jobs displayed in descending order (latest first)

Selected filter clearly highlighted

Job List UI:

Display jobs as modern cards or structured rows

Each job includes:

Job ID / Name

Timestamp (latest run)

Status indicator (color-coded):

Green = Completed

Yellow/Blue = Running

Red = Failed

Overall progress bar

Expandable Job Details:

Each job expands into detailed sections based on mode = Full Monitoring:

Sections:

SOR → DP

RDS → RDS

RDS → Redshift

Redshift → Redshift

DP → L1

Each section should include:

Individual progress bar

Status:

Completed (green, filled)

Running (animated progress)

Pending (greyed out)

Visual clarity:

Clear indication of:

completed steps

currently running step

upcoming steps

Observations & Resolution Panel:

Inside each job:

Dedicated section:

Observations (issues detected)

Suggested Resolutions

Examples:

“Table out of sync due to row count mismatch”

“Recommended: Re-run ingestion pipeline”

📊 METRICS TAB
Purpose:

Provide a high-level health view of the entire data ecosystem

Key Metrics Section:

Display summary cards:

Total Tables Monitored

Tables In Sync (%)

Tables Out of Sync

Active Jobs

Failed Jobs

Schema-Level Health:

Show per-schema health:

Example:

Schema A → 90% in sync

Schema B → 75% in sync

Use:

Progress bars OR donut charts

Table-Level Health:

Tabular or grouped view:

Table Name

Status:

In Sync (green)

Out of Sync (red)

Last checked timestamp

GitHub-Style Activity Heatmap:

Add a calendar heatmap visualization (like GitHub contributions graph)

Each square represents a day

Behavior:

Green = job executed successfully

Darker green = higher activity

Grey = no activity

Purpose:

Show historical job execution patterns

Quick visual monitoring of pipeline activity over time

🎨 UX & Visual Design

Clean, minimal DevOps-style UI

Dark mode friendly

Use:

subtle shadows

rounded cards

consistent spacing

Smooth animations:

expand/collapse job details

filter transitions

High readability:

prioritize clarity over decoration

🧠 Key Design Intent

This dashboard represents a data health monitoring system, not just job tracking.

Focus on:

System health visibility

Real-time monitoring feel

Clear indication of failures and progress

Actionable insights via observations and resolutions