"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

// ─── Types ──────────────────────────────────────────────────────────────────

export type SettingsTab = "clients" | "workflows" | "webhooks" | "task-routing" | "users";

export const SETTINGS_TABS: { id: SettingsTab; label: string; href: string }[] = [
  { id: "clients",      label: "Clients",      href: "/settings/clients" },
  { id: "workflows",    label: "Workflows",    href: "/settings/workflows" },
  { id: "webhooks",     label: "Webhooks",     href: "/settings/webhooks" },
  { id: "task-routing", label: "Task Routing", href: "/settings/task-routing" },
  { id: "users",        label: "Users",        href: "/settings/users" },
];

// ─── Sub-components ─────────────────────────────────────────────────────────

/** Individual settings nav tab with active-underline indicator */
export function SettingsTab({
  id,
  label,
  href,
  active = false,
  onClick,
  className,
}: {
  id: SettingsTab;
  label: string;
  href: string;
  active?: boolean;
  onClick?: (id: SettingsTab, href: string) => void;
  className?: string;
}) {
  return (
    <a
      href={href}
      aria-current={active ? "page" : undefined}
      onClick={(e) => {
        if (onClick) {
          e.preventDefault();
          onClick(id, href);
        }
      }}
      className={cn(
        "relative inline-flex h-full items-center whitespace-nowrap px-4 text-sm font-medium transition-colors",
        "hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        active
          ? "text-foreground after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:rounded-t-full after:bg-primary"
          : "text-muted-foreground",
        className
      )}
    >
      {label}
    </a>
  );
}

// ─── Composed SettingsNavbar ─────────────────────────────────────────────────

export interface SettingsNavbarProps {
  /** Which tab is currently active */
  activeTab?: SettingsTab;
  /** Override navigation (e.g. for Next.js router.push) */
  onTabChange?: (id: SettingsTab, href: string) => void;
  className?: string;
}

/**
 * SettingsNavbar
 *
 * Fixed horizontal nav bar for the /settings section.
 * Active state is indicated by an underline beneath the tab.
 *
 * Tabs: Clients · Workflows · Webhooks · Task Routing · Users
 */
export function SettingsNavbar({
  activeTab,
  onTabChange,
  className,
}: SettingsNavbarProps) {
  return (
    <nav
      aria-label="Settings navigation"
      className={cn(
        "sticky top-0 z-30 flex h-12 w-full items-stretch border-b bg-background/95 px-2 backdrop-blur supports-[backdrop-filter]:bg-background/60",
        className
      )}
    >
      {SETTINGS_TABS.map((tab) => (
        <SettingsTab
          key={tab.id}
          id={tab.id}
          label={tab.label}
          href={tab.href}
          active={activeTab === tab.id}
          onClick={onTabChange}
        />
      ))}
    </nav>
  );
}

export default SettingsNavbar;
