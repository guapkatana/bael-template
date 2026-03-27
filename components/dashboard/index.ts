// WorkflowNavbar — fixed top bar scoped to a workflow page
export {
  WorkflowNavbar,
  WorkflowName,
  ConnectionDot,
  ViewArchiveToggle,
  WorkflowNotificationGroup,
  NotificationBell,
  ListKanbanToggle,
} from "./WorkflowNavbar";
export type {
  WorkflowNavbarProps,
  NotificationType,
} from "./WorkflowNavbar";

// SettingsNavbar — fixed horizontal nav for /settings/*
export {
  SettingsNavbar,
  SettingsTab,
  SETTINGS_TABS,
} from "./SettingsNavbar";
export type { SettingsNavbarProps, SettingsTab as SettingsTabId } from "./SettingsNavbar";

// DashboardHeader — inline page header + PulseStrip sticky bar
export {
  DashboardHeader,
  DashboardHeading,
  PulseStrip,
} from "./DashboardHeader";
export type {
  DashboardHeaderProps,
  PulseStripProps,
  TrendDirection,
  LiveStatus,
  FilterOption,
} from "./DashboardHeader";

// AIChatHeader — header for the AI chat panel
export {
  AIChatHeader,
  AIChatTitle,
  AIChatContextIndicator,
  AIChatWindowControls,
} from "./AIChatHeader";
export type { AIChatHeaderProps, AIChatStatus } from "./AIChatHeader";

// TaskAnalyticsHeader — inline header for Task Analytics section
export {
  TaskAnalyticsHeader,
  TaskAnalyticsTitle,
  AnalyticsPeriodSelector,
} from "./TaskAnalyticsHeader";
export type {
  TaskAnalyticsHeaderProps,
  AnalyticsPeriod,
  AnalyticsMetric,
} from "./TaskAnalyticsHeader";

// NotificationsHeader — inline header for Notifications panel/page
export {
  NotificationsHeader,
  NotificationsTitle,
  MarkAllReadButton,
  NotificationTypeFilter,
  NotificationSearch,
  NotificationSettingsButton,
} from "./NotificationsHeader";
export type {
  NotificationsHeaderProps,
  NotificationCategory,
} from "./NotificationsHeader";
