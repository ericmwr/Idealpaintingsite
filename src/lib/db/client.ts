/**
 * Database client for Ideal Painting portal.
 * 
 * Production: Connects to Turso (libSQL) cloud database
 * Development: Can use local SQLite file
 * 
 * The PaintFactor schema lives in the same database.
 * Portal extension tables are added alongside it.
 */

export interface PortalClient {
  id: string;
  auth_id: string | null;
  name: string;
  email: string;
  phone: string | null;
  address: string | null;
  created_at: string;
}

export interface PortalProject {
  id: string;
  client_id: string;
  name: string;
  address: string | null;
  status: 'draft' | 'scheduled' | 'in_progress' | 'complete' | 'archived';
  start_date: string | null;
  end_date: string | null;
  spec_family_ids: string | null; // JSON array
  quality_tier: string | null;
  notes: string | null;
  created_at: string;
  updated_at: string;
}

export interface PortalColorSelection {
  id: number;
  project_id: string;
  surface_area: string;
  color_name: string;
  color_code: string | null;
  sheen: string | null;
  status: 'proposed' | 'approved' | 'applied';
}

export interface PortalPhoto {
  id: number;
  project_id: string;
  uploaded_by: 'client' | 'painter';
  phase: 'before' | 'during' | 'after' | null;
  url: string;
  caption: string | null;
  uploaded_at: string;
}

export interface PortalMessage {
  id: number;
  project_id: string;
  sender_type: 'client' | 'painter';
  sender_id: string;
  message: string;
  attachments: string | null; // JSON array of URLs
  read_at: string | null;
  created_at: string;
}

export interface PortalScheduleEvent {
  id: number;
  project_id: string;
  event_type: 'milestone' | 'update' | 'delay' | 'complete';
  title: string;
  description: string | null;
  scheduled_date: string | null;
  completed_date: string | null;
  notify_client: boolean;
}

export interface PortalInvoice {
  id: number;
  project_id: string;
  stripe_invoice_id: string | null;
  amount_cents: number;
  status: 'draft' | 'sent' | 'paid' | 'overdue';
  due_date: string | null;
  paid_at: string | null;
  created_at: string;
}

/**
 * Database connection placeholder.
 * Will be replaced with actual Turso client when configured:
 * 
 * import { createClient } from '@libsql/client';
 * const db = createClient({
 *   url: process.env.TURSO_DATABASE_URL!,
 *   authToken: process.env.TURSO_AUTH_TOKEN!,
 * });
 */
export function getDb() {
  console.warn('Database not yet configured. Connect Turso to enable portal features.');
  return null;
}
