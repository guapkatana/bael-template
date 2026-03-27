"use client";

import * as React from "react";
import {
  TrendingUp,
  TrendingDown,
  Minus,
  SlidersHorizontal,
  Circle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

// ─── Types ──────────────────────────────────────────────────────────────────

export type TrendDirection = "up" | "down" | "flat";
export type LiveStatus = "connected" | "disconnected" | "connecting";

export interface FilterOption {
  id: string;
  label: string;
  enabled: boolean;
}

// ─── Sub-components ─────────────────────────────────────────────────────────

/** Dashboard heading — H1, sits in the page scroll flow (not fixed) */
export function DashboardHeading({
  title,
  description,
  className,
}: {
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn("space-y-0.5", className)}>
      <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
      {description && (
        <p className="text-sm text-muted-foreground">{description}</p>
      )}
    </div>
  );
}

/** Trend badge — directional indicator for open-task count movement */
function TrendBadge({
  direction,
  delta,
}: {
  direction: TrendDirection;
  delta?: number;
}) {
  const Icon =
    direction === "up"
      ? TrendingUp
      : direction === "down"
      ? TrendingDown
      : Minus;

  const variantClass =
    direction === "up"
      ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
      : direction === "down"
      ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
      : "bg-muted text-muted-foreground";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
        variantClass
      )}
    >
      <Icon className="h-3 w-3" />
      {delta !== undefined && (
        <span>
          {direction === "up" ? "+" : direction === "down" ? "-" : ""}
          {Math.abs(delta)}
        </span>
      )}
    </span>
  );
}

/** Live status dot */
function LiveStatusDot({ status }: { status: LiveStatus }) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <span
            className={cn("inline-flex items-center gap-1 text-xs font-medium", {
              "text-green-600 dark:text-green-400": status === "connected",
              "text-muted-foreground": status === "disconnected",
              "text-yellow-600 dark:text-yellow-400": status === "connecting",
            })}
          >
            <Circle
              className={cn("h-2 w-2 fill-current", {
                "animate-pulse": status === "connected" || status === "connecting",
              })}
            />
            <span className="hidden sm:inline">
              {status === "connected"
                ? "Live"
                : status === "connecting"
                ? "Connecting…"
                : "Offline"}
            </span>
          </span>
        </TooltipTrigger>
        <TooltipContent side="bottom">
          {status === "connected"
            ? "Real-time updates active"
            : status === "connecting"
            ? "Establishing connection…"
            : "Real-time updates paused"}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

/** Filter toolbar */
function FilterToolbar({
  filters,
  onToggle,
}: {
  filters: FilterOption[];
  onToggle?: (id: string, enabled: boolean) => void;
}) {
  const activeCount = filters.filter((f) => f.enabled).length;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="sm" className="h-7 gap-1.5 text-xs">
          <SlidersHorizontal className="h-3.5 w-3.5" />
          Filters
          {activeCount > 0 && (
            <Badge variant="secondary" className="ml-1 h-4 px-1 text-[10px]">
              {activeCount}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuLabel>Filter by</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {filters.map((f) => (
          <DropdownMenuCheckboxItem
            key={f.id}
            checked={f.enabled}
            onCheckedChange={(checked) => onToggle?.(f.id, checked)}
          >
            {f.label}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

// ─── PulseStrip ─────────────────────────────────────────────────────────────

export interface PulseStripProps {
  /** Total number of open tasks (the hero number) */
  openTaskCount: number;
  /** Whether the count is trending up, down, or flat vs. previous period */
  trend?: TrendDirection;
  /** Absolute change from previous period */
  trendDelta?: number;
  /** SSE / websocket live status */
  liveStatus?: LiveStatus;
  /** Filter options shown in the filter toolbar */
  filters?: FilterOption[];
  onFilterToggle?: (id: string, enabled: boolean) => void;
  className?: string;
}

/**
 * PulseStrip
 *
 * New sticky top bar that replaces the loose page title.
 * Shows: total open tasks (hero number) + directional trend badge +
 * live status dot + filter toolbar.
 */
export function PulseStrip({
  openTaskCount,
  trend = "flat",
  trendDelta,
  liveStatus = "disconnected",
  filters = [],
  onFilterToggle,
  className,
}: PulseStripProps) {
  return (
    <div
      className={cn(
        "sticky top-0 z-20 flex h-12 w-full items-center gap-3 border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/60",
        className
      )}
    >
      {/* Hero number */}
      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-bold tabular-nums leading-none">
          {openTaskCount.toLocaleString()}
        </span>
        <span className="text-xs text-muted-foreground">open tasks</span>
        <TrendBadge direction={trend} delta={trendDelta} />
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Right: live dot + filters */}
      <div className="flex items-center gap-3">
        <LiveStatusDot status={liveStatus} />
        {filters.length > 0 && (
          <FilterToolbar filters={filters} onToggle={onFilterToggle} />
        )}
      </div>
    </div>
  );
}

// ─── Composed DashboardHeader ────────────────────────────────────────────────

export interface DashboardHeaderProps {
  title: string;
  description?: string;
  pulseStrip?: PulseStripProps;
  className?: string;
}

/**
 * DashboardHeader
 *
 * Inline (not fixed) page header area containing:
 * - DashboardHeading (H1)
 * - PulseStrip (sticky sub-bar with task count, trend, live dot, filters)
 */
export function DashboardHeader({
  title,
  description,
  pulseStrip,
  className,
}: DashboardHeaderProps) {
  return (
    <div className={cn("w-full", className)}>
      {pulseStrip && <PulseStrip {...pulseStrip} />}
      <div className="px-4 py-6">
        <DashboardHeading title={title} description={description} />
      </div>
    </div>
  );
}

export default DashboardHeader;
