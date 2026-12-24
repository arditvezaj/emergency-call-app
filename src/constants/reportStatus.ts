import type { ReportStatus } from "./types";

export const STATUS_COLORS: Record<
  ReportStatus,
  { text: string; background: string }
> = {
  Active: { text: "#FF9500", background: "#FFF4E6" },
  "In Progress": { text: "#007AFF", background: "#E8F1FF" },
  Resolved: { text: "#34C759", background: "#E8F5E9" },
  Cancelled: { text: "#8E8E93", background: "#F2F2F7" },
};

export const isOpen = (status?: ReportStatus) =>
  status === "Active" || status === "In Progress";
