"use client";

import * as React from "react";
import { BarChart2, CalendarRange } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

// ─── Types ──────────────────────────────────────────────────────────────────

export type AnalyticsPeriod = "7d" | "30d" | "90d" | "custom";

export interface AnalyticsMetric {
  label: string;
  value: number | string;
  delta?: number;
  unit?: string;
}

// ─── Sub-components ─────────────────────────────────────────────────────────

/** Analytics title with icon */
export function TaskAnalyticsTitle({
  title = "Task Analytics",
  className,
}: {
  title?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <BarChart2 className="h-4 w-4 text-primary" />
      <h2 className="text-sm font-semibold">{title}</h2>
    </div>
  );
}

/** Period selector — date range picker for analytics */
export function AnalyticsPeriodSelector({
  value = "30d",
  onChange,
  className,
}: {
  value?: AnalyticsPeriod;
  onChange?: (period: AnalyticsPeriod) => void;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <CalendarRange className="h-3.5 w-3.5 text-muted-foreground" />
      <Select
        value={value}
        onValueChange={(v) => onChange?.(v as AnalyticsPeriod)}
      >
        <SelectTrigger className="h-7 w-[90px] text-xs border-0 bg-muted/50 focus:ring-0">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="7d">Last 7 days</SelectItem>
          <SelectItem value="30d">Last 30 days</SelectItem>
          <SelectItem value="90d">Last 90 days</SelectItem>
          <SelectItem value="custom">Custom range</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}

/** Inline metric chip shown in the header */
function MetricChip({ metric }: { metric: AnalyticsMetric }) {
  const isPositive = metric.delta !== undefined && metric.delta > 0;
  const isNegative = metric.delta !== undefined && metric.delta < 0;

  return (
    <div className="flex items-baseline gap-1">
      <span className="text-xs text-muted-foreground">{metric.label}</span>
      <span className="text-sm font-semibold tabular-nums">
        {metric.value}
        {metric.unit && (
          <span className="text-xs font-normal text-muted-foreground">
            {metric.unit}
          </span>
        )}
      </span>
      {metric.delta !== undefined && (
        <Badge
          variant="outline"
          className={cn("text-[10px] h-4 px-1 border-0", {
            "text-green-600 bg-green-50 dark:bg-green-900/20": isPositive,
            "text-red-600 bg-red-50 dark:bg-red-900/20": isNegative,
            "text-muted-foreground bg-muted": !isPositive && !isNegative,
          })}
        >
          {isPositive ? "+" : ""}
          {metric.delta}%
        </Badge>
      )}
    </div>
  );
}

// ─── Composed TaskAnalyticsHeader ────────────────────────────────────────────

export interface TaskAnalyticsHeaderProps {
  title?: string;
  period?: AnalyticsPeriod;
  metrics?: AnalyticsMetric[];
  onPeriodChange?: (period: AnalyticsPeriod) => void;
  onExport?: () => void;
  className?: string;
}

/**
 * TaskAnalyticsHeader
 *
 * Inline header for the Task Analytics section. Shows the section title,
 * summary metrics, and a period selector. Sits in the normal page scroll flow.
 */
export function TaskAnalyticsHeader({
  title = "Task Analytics",
  period = "30d",
  metrics = [],
  onPeriodChange,
  onExport,
  className,
}: TaskAnalyticsHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-x-4 gap-y-2 border-b bg-background px-4 py-3",
        className
      )}
    >
      {/* Title */}
      <TaskAnalyticsTitle title={title} />

      {/* Inline metrics */}
      {metrics.length > 0 && (
        <div className="hidden sm:flex items-center gap-4 divide-x">
          {metrics.map((m) => (
            <div key={m.label} className="pl-4 first:pl-0">
              <MetricChip metric={m} />
            </div>
          ))}
        </div>
      )}

      <div className="flex-1" />

      {/* Controls */}
      <div className="flex items-center gap-2">
        <AnalyticsPeriodSelector value={period} onChange={onPeriodChange} />
        {onExport && (
          <Button variant="outline" size="sm" className="h-7 text-xs" onClick={onExport}>
            Export
          </Button>
        )}
      </div>
    </div>
  );
}

export default TaskAnalyticsHeader;
