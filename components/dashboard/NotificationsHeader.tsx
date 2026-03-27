"use client";

import * as React from "react";
import { Bell, BellOff, CheckCheck, Filter, Search, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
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

export type NotificationCategory =
  | "task_assigned"
  | "comment"
  | "status_change"
  | "due_date"
  | "mention";

const CATEGORY_LABELS: Record<NotificationCategory, string> = {
  task_assigned: "Task Assigned",
  comment: "Comment",
  status_change: "Status Change",
  due_date: "Due Date",
  mention: "Mention",
};

// ─── Sub-components ─────────────────────────────────────────────────────────

/** Notifications title with unread count badge */
export function NotificationsTitle({
  unreadCount = 0,
  className,
}: {
  unreadCount?: number;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Bell className="h-4 w-4 text-primary" />
      <h2 className="text-sm font-semibold">Notifications</h2>
      {unreadCount > 0 && (
        <Badge variant="default" className="h-4 min-w-[1rem] px-1 text-[10px]">
          {unreadCount > 99 ? "99+" : unreadCount}
        </Badge>
      )}
    </div>
  );
}

/** Mark-all-read button */
export function MarkAllReadButton({
  disabled = false,
  onClick,
  className,
}: {
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="sm"
            className={cn("h-7 gap-1.5 text-xs text-muted-foreground hover:text-foreground", className)}
            disabled={disabled}
            onClick={onClick}
          >
            <CheckCheck className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Mark all read</span>
          </Button>
        </TooltipTrigger>
        <TooltipContent side="bottom">Mark all as read</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

/** Notification type filter */
export function NotificationTypeFilter({
  enabledCategories,
  onToggle,
  className,
}: {
  enabledCategories?: NotificationCategory[];
  onToggle?: (category: NotificationCategory, enabled: boolean) => void;
  className?: string;
}) {
  const activeCount = enabledCategories?.length ?? 0;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className={cn("h-7 gap-1.5 text-xs", className)}
        >
          <Filter className="h-3.5 w-3.5" />
          Filter
          {activeCount > 0 && (
            <Badge variant="secondary" className="ml-0.5 h-4 px-1 text-[10px]">
              {activeCount}
            </Badge>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuLabel>Filter by type</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {(Object.keys(CATEGORY_LABELS) as NotificationCategory[]).map((cat) => (
          <DropdownMenuCheckboxItem
            key={cat}
            checked={enabledCategories?.includes(cat) ?? false}
            onCheckedChange={(checked) => onToggle?.(cat, checked)}
          >
            {CATEGORY_LABELS[cat]}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Inline search for notifications */
export function NotificationSearch({
  value = "",
  onChange,
  className,
}: {
  value?: string;
  onChange?: (v: string) => void;
  className?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      <Search className="absolute left-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
      <Input
        className="h-7 w-36 pl-7 pr-2 text-xs sm:w-48"
        placeholder="Search…"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        aria-label="Search notifications"
      />
    </div>
  );
}

/** Notification settings button */
export function NotificationSettingsButton({
  onClick,
  className,
}: {
  onClick?: () => void;
  className?: string;
}) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className={cn("h-7 w-7", className)}
            onClick={onClick}
            aria-label="Notification settings"
          >
            <Settings className="h-3.5 w-3.5" />
          </Button>
        </TooltipTrigger>
        <TooltipContent side="bottom">Notification settings</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

// ─── Composed NotificationsHeader ────────────────────────────────────────────

export interface NotificationsHeaderProps {
  unreadCount?: number;
  searchValue?: string;
  enabledCategories?: NotificationCategory[];
  onSearch?: (v: string) => void;
  onMarkAllRead?: () => void;
  onCategoryToggle?: (category: NotificationCategory, enabled: boolean) => void;
  onSettingsClick?: () => void;
  className?: string;
}

/**
 * NotificationsHeader
 *
 * Inline header for the Notifications panel/page. Contains:
 * - Title with unread badge
 * - Search input
 * - Type filter dropdown
 * - Mark-all-read button
 * - Settings button
 */
export function NotificationsHeader({
  unreadCount = 0,
  searchValue = "",
  enabledCategories = [],
  onSearch,
  onMarkAllRead,
  onCategoryToggle,
  onSettingsClick,
  className,
}: NotificationsHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-x-2 gap-y-2 border-b bg-background px-4 py-2.5",
        className
      )}
    >
      {/* Left: title */}
      <NotificationsTitle unreadCount={unreadCount} />

      <div className="flex-1" />

      {/* Right: controls */}
      <div className="flex items-center gap-1.5">
        <NotificationSearch value={searchValue} onChange={onSearch} />
        <NotificationTypeFilter
          enabledCategories={enabledCategories}
          onToggle={onCategoryToggle}
        />
        <MarkAllReadButton disabled={unreadCount === 0} onClick={onMarkAllRead} />
        <NotificationSettingsButton onClick={onSettingsClick} />
      </div>
    </div>
  );
}

export default NotificationsHeader;
