"use client";

import * as React from "react";
import { Bell, BellOff, Settings, LayoutKanban, List, Archive } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

// ─── Sub-components ────────────────────────────────────────────────────────

/** Workflow name — left side, large text */
export function WorkflowName({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  return (
    <h1 className={cn("text-xl font-semibold tracking-tight truncate", className)}>
      {name}
    </h1>
  );
}

/** Connection dot — pulsing green when SSE connected */
export function ConnectionDot({
  connected = false,
  className,
}: {
  connected?: boolean;
  className?: string;
}) {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <span
            aria-label={connected ? "Live updates on" : "Live updates off"}
            className={cn(
              "inline-block h-2.5 w-2.5 rounded-full border",
              connected
                ? "bg-green-500 border-green-400 animate-pulse"
                : "bg-muted-foreground/40 border-border",
              className
            )}
          />
        </TooltipTrigger>
        <TooltipContent side="bottom">
          {connected ? "Live Updates On" : "Live Updates Off"}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

/** View / Archive toggle — switches between ?view=kanban and ?view=archive */
export function ViewArchiveToggle({
  view = "kanban",
  onViewChange,
  className,
}: {
  view?: "kanban" | "archive";
  onViewChange?: (v: "kanban" | "archive") => void;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-1 rounded-md border bg-background p-0.5", className)}>
      <Button
        variant={view === "kanban" ? "secondary" : "ghost"}
        size="sm"
        className="h-7 px-3 text-xs font-medium"
        onClick={() => onViewChange?.("kanban")}
        aria-pressed={view === "kanban"}
      >
        Kanban
      </Button>
      <Button
        variant={view === "archive" ? "secondary" : "ghost"}
        size="sm"
        className="h-7 px-3 text-xs font-medium"
        onClick={() => onViewChange?.("archive")}
        aria-pressed={view === "archive"}
      >
        <Archive className="mr-1 h-3.5 w-3.5" />
        Archive
      </Button>
    </div>
  );
}

/** Workflow notification group — bell icon + settings dropdown */
export type NotificationType = "task_assigned" | "comment" | "status_change" | "due_date";

const NOTIFICATION_LABELS: Record<NotificationType, string> = {
  task_assigned: "Task Assigned",
  comment: "Comment",
  status_change: "Status Change",
  due_date: "Due Date",
};

export function WorkflowNotificationGroup({
  enabledTypes = [],
  onToggle,
  className,
}: {
  enabledTypes?: NotificationType[];
  onToggle?: (type: NotificationType, enabled: boolean) => void;
  className?: string;
}) {
  const hasAny = enabledTypes.length > 0;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className={cn("h-8 w-8 relative", className)}
          aria-label="Workflow notification settings"
        >
          {hasAny ? (
            <Bell className="h-4 w-4" />
          ) : (
            <BellOff className="h-4 w-4 text-muted-foreground" />
          )}
          {hasAny && (
            <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-primary" />
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuLabel className="flex items-center gap-1.5">
          <Settings className="h-3.5 w-3.5" />
          Notification Types
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {(Object.keys(NOTIFICATION_LABELS) as NotificationType[]).map((type) => (
          <DropdownMenuCheckboxItem
            key={type}
            checked={enabledTypes.includes(type)}
            onCheckedChange={(checked) => onToggle?.(type, checked)}
          >
            {NOTIFICATION_LABELS[type]}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Notification bell (base) — page-level notification access */
export function NotificationBell({
  count = 0,
  onClick,
  className,
}: {
  count?: number;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <Button
      variant="ghost"
      size="icon"
      className={cn("h-8 w-8 relative", className)}
      onClick={onClick}
      aria-label={count > 0 ? `${count} notifications` : "Notifications"}
    >
      <Bell className="h-4 w-4" />
      {count > 0 && (
        <Badge
          variant="destructive"
          className="absolute -top-1 -right-1 h-4 min-w-[1rem] px-0.5 text-[10px] flex items-center justify-center"
        >
          {count > 99 ? "99+" : count}
        </Badge>
      )}
    </Button>
  );
}

/** List / Kanban toggle — toggle between Kanban columns and flat List view */
export function ListKanbanToggle({
  view = "kanban",
  onViewChange,
  className,
}: {
  view?: "kanban" | "list";
  onViewChange?: (v: "kanban" | "list") => void;
  className?: string;
}) {
  return (
    <TooltipProvider>
      <div className={cn("flex items-center gap-0.5 rounded-md border bg-background p-0.5", className)}>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant={view === "kanban" ? "secondary" : "ghost"}
              size="icon"
              className="h-7 w-7"
              onClick={() => onViewChange?.("kanban")}
              aria-pressed={view === "kanban"}
              aria-label="Kanban view"
            >
              <LayoutKanban className="h-3.5 w-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">Kanban view</TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant={view === "list" ? "secondary" : "ghost"}
              size="icon"
              className="h-7 w-7"
              onClick={() => onViewChange?.("list")}
              aria-pressed={view === "list"}
              aria-label="List view"
            >
              <List className="h-3.5 w-3.5" />
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">List view</TooltipContent>
        </Tooltip>
      </div>
    </TooltipProvider>
  );
}

// ─── Composed WorkflowNavbar ────────────────────────────────────────────────

export interface WorkflowNavbarProps {
  workflowName: string;
  sseConnected?: boolean;
  view?: "kanban" | "archive";
  listKanbanView?: "kanban" | "list";
  notificationCount?: number;
  enabledNotificationTypes?: NotificationType[];
  onViewChange?: (v: "kanban" | "archive") => void;
  onListKanbanViewChange?: (v: "kanban" | "list") => void;
  onNotificationBellClick?: () => void;
  onNotificationToggle?: (type: NotificationType, enabled: boolean) => void;
  className?: string;
}

/**
 * WorkflowNavbar
 *
 * Fixed top bar scoped to a workflow page. Sits directly below the sidebar.
 * Contains: workflow name, SSE connection dot, view/archive toggle,
 * notification group, notification bell, and list/kanban toggle.
 */
export function WorkflowNavbar({
  workflowName,
  sseConnected = false,
  view = "kanban",
  listKanbanView = "kanban",
  notificationCount = 0,
  enabledNotificationTypes = [],
  onViewChange,
  onListKanbanViewChange,
  onNotificationBellClick,
  onNotificationToggle,
  className,
}: WorkflowNavbarProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-30 flex h-14 w-full items-center gap-3 border-b bg-background/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/60",
        className
      )}
    >
      {/* Left: name + connection dot */}
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <WorkflowName name={workflowName} />
        <ConnectionDot connected={sseConnected} />
      </div>

      {/* Right: controls */}
      <div className="flex shrink-0 items-center gap-2">
        <ListKanbanToggle view={listKanbanView} onViewChange={onListKanbanViewChange} />
        <ViewArchiveToggle view={view} onViewChange={onViewChange} />
        <WorkflowNotificationGroup
          enabledTypes={enabledNotificationTypes}
          onToggle={onNotificationToggle}
        />
        <NotificationBell count={notificationCount} onClick={onNotificationBellClick} />
      </div>
    </header>
  );
}

export default WorkflowNavbar;
