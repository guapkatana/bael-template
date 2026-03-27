"use client";

import * as React from "react";
import { Bot, Sparkles, X, Minimize2, Maximize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

// ─── Types ──────────────────────────────────────────────────────────────────

export type AIChatStatus = "idle" | "thinking" | "streaming" | "error";

// ─── Sub-components ─────────────────────────────────────────────────────────

/** AI chat title — model name + status badge */
export function AIChatTitle({
  modelName = "AI Assistant",
  status = "idle",
  className,
}: {
  modelName?: string;
  status?: AIChatStatus;
  className?: string;
}) {
  const statusLabel: Record<AIChatStatus, string> = {
    idle: "Ready",
    thinking: "Thinking…",
    streaming: "Responding…",
    error: "Error",
  };

  const statusVariant: Record<
    AIChatStatus,
    "default" | "secondary" | "destructive" | "outline"
  > = {
    idle: "secondary",
    thinking: "default",
    streaming: "default",
    error: "destructive",
  };

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Bot className="h-4 w-4 text-primary" />
      <span className="text-sm font-semibold">{modelName}</span>
      <Badge
        variant={statusVariant[status]}
        className={cn("text-[10px] h-4 px-1.5", {
          "animate-pulse": status === "thinking" || status === "streaming",
        })}
      >
        {statusLabel[status]}
      </Badge>
    </div>
  );
}

/** Context indicator — shows which record the AI is scoped to */
export function AIChatContextIndicator({
  context,
  className,
}: {
  context?: string;
  className?: string;
}) {
  if (!context) return null;
  return (
    <div
      className={cn(
        "flex items-center gap-1.5 rounded-md border bg-muted/50 px-2 py-0.5 text-xs text-muted-foreground",
        className
      )}
    >
      <Sparkles className="h-3 w-3 shrink-0" />
      <span className="truncate max-w-[200px]">{context}</span>
    </div>
  );
}

/** Window controls — minimize / maximize / close */
export function AIChatWindowControls({
  minimized = false,
  onMinimize,
  onMaximize,
  onClose,
  className,
}: {
  minimized?: boolean;
  onMinimize?: () => void;
  onMaximize?: () => void;
  onClose?: () => void;
  className?: string;
}) {
  return (
    <TooltipProvider>
      <div className={cn("flex items-center gap-0.5", className)}>
        <Tooltip>
          <TooltipTrigger asChild>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7"
              onClick={minimized ? onMaximize : onMinimize}
              aria-label={minimized ? "Expand chat" : "Minimise chat"}
            >
              {minimized ? (
                <Maximize2 className="h-3.5 w-3.5" />
              ) : (
                <Minimize2 className="h-3.5 w-3.5" />
              )}
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom">
            {minimized ? "Expand" : "Minimise"}
          </TooltipContent>
        </Tooltip>

        {onClose && (
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 hover:text-destructive"
                onClick={onClose}
                aria-label="Close chat"
              >
                <X className="h-3.5 w-3.5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom">Close</TooltipContent>
          </Tooltip>
        )}
      </div>
    </TooltipProvider>
  );
}

// ─── Composed AIChatHeader ───────────────────────────────────────────────────

export interface AIChatHeaderProps {
  modelName?: string;
  status?: AIChatStatus;
  context?: string;
  minimized?: boolean;
  onMinimize?: () => void;
  onMaximize?: () => void;
  onClose?: () => void;
  className?: string;
}

/**
 * AIChatHeader
 *
 * Header for the AI chat panel. Shows the model name, current status,
 * optional scoped context, and window controls (minimize / close).
 */
export function AIChatHeader({
  modelName = "AI Assistant",
  status = "idle",
  context,
  minimized = false,
  onMinimize,
  onMaximize,
  onClose,
  className,
}: AIChatHeaderProps) {
  return (
    <div
      className={cn(
        "flex h-12 w-full items-center gap-3 border-b bg-background px-3",
        className
      )}
    >
      <AIChatTitle modelName={modelName} status={status} />

      {context && (
        <AIChatContextIndicator context={context} className="hidden sm:flex" />
      )}

      <div className="flex-1" />

      <AIChatWindowControls
        minimized={minimized}
        onMinimize={onMinimize}
        onMaximize={onMaximize}
        onClose={onClose}
      />
    </div>
  );
}

export default AIChatHeader;
