// Shared row types for V2 member accounts (mirrors the migration).
export type Plan = "free" | "founding";

export type Profile = {
  id: string;
  email: string;
  business_name: string | null;
  plan: Plan;
  kit_subscriber_id: string | null;
  email_alerts: boolean;
  created_at: string;
  updated_at: string;
};

export type SavedSearch = {
  id: string;
  user_id: string;
  name: string;
  trades: string[];
  regions: string[];
  alert_enabled: boolean;
  alert_days: number;
  // Phase 2 alert kinds — default true in the DB (migration 0002).
  // Older rows fetched before the migration lack them; treat undefined
  // as true wherever these are read (see AccountDashboard).
  alert_new_matches?: boolean;
  alert_amendments?: boolean;
  created_at: string;
};

export const MAX_SAVED_SEARCHES = 5;
