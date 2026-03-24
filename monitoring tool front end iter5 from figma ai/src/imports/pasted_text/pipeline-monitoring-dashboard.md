Design a modern Data Pipeline Monitoring Dashboard UI inspired by DevOps and pipeline tools (like Airflow or HCP UI).

Top-Level Layout:

Two primary tabs at the top:

Adhoc Jobs

Scheduled Jobs

When switching between these tabs:

Jobs should already be preloaded and visible

No empty state or delay

Job Status Filter Navbar:

Below the main tab, add a horizontal filter bar (segmented control) with:

All Jobs (default selected)

Running Jobs

Completed Jobs

Failed Jobs

Behavior:

Clicking a filter does NOT navigate away

It filters the visible job list in real-time

Jobs are always shown in descending order (latest first)

Job List:

Display jobs as cards or rows

Each job includes:

Job ID / Name

Timestamp

Status indicator (color-coded)

Overall progress bar

Expandable Job Details:

Each job card can expand to show:

Mode-based sections (for "Full Monitoring"):

SOR → DP

RDS → RDS

RDS → Redshift

Redshift → Redshift

DP → L1

Each section should include:

Individual progress bar

Status:

Completed (green)

Running (animated)

Pending (grey)

Logs Section:

Expandable within each section

Show:

Timestamp

Message

Severity (info / warning / error)

Example:

“RDS-RDS mismatch due to row count difference”

Observations & Resolution:

Each job should have a visible panel:

Observations

Suggested fixes

UX Requirements:

Filter selection should be clearly highlighted

Smooth transitions when filtering

No page reloads

Maintain scroll position where possible

Visual Design:

Clean, modern DevOps dashboard style

Use subtle shadows, rounded cards

Dark mode friendly

Minimal but information-dense