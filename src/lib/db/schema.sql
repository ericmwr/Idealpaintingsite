-- Portal Extension Tables for Ideal Painting Client Portal
-- These tables extend the PaintFactor database schema

CREATE TABLE IF NOT EXISTS portal_clients (
    id TEXT PRIMARY KEY,
    auth_id TEXT UNIQUE,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    address TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS portal_projects (
    id TEXT PRIMARY KEY,
    client_id TEXT NOT NULL,
    name TEXT NOT NULL,
    address TEXT,
    status TEXT NOT NULL DEFAULT 'draft',
    start_date TEXT,
    end_date TEXT,
    spec_family_ids TEXT,
    quality_tier TEXT,
    notes TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (client_id) REFERENCES portal_clients(id)
);

CREATE TABLE IF NOT EXISTS portal_color_selections (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    project_id TEXT NOT NULL,
    surface_area TEXT NOT NULL,
    color_name TEXT NOT NULL,
    color_code TEXT,
    sheen TEXT,
    status TEXT DEFAULT 'proposed',
    FOREIGN KEY (project_id) REFERENCES portal_projects(id)
);

CREATE TABLE IF NOT EXISTS portal_photos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    project_id TEXT NOT NULL,
    uploaded_by TEXT NOT NULL,
    phase TEXT,
    url TEXT NOT NULL,
    caption TEXT,
    uploaded_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (project_id) REFERENCES portal_projects(id)
);

CREATE TABLE IF NOT EXISTS portal_messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    project_id TEXT NOT NULL,
    sender_type TEXT NOT NULL,
    sender_id TEXT NOT NULL,
    message TEXT NOT NULL,
    attachments TEXT,
    read_at TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (project_id) REFERENCES portal_projects(id)
);

CREATE TABLE IF NOT EXISTS portal_schedule_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    project_id TEXT NOT NULL,
    event_type TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    scheduled_date TEXT,
    completed_date TEXT,
    notify_client INTEGER DEFAULT 1,
    FOREIGN KEY (project_id) REFERENCES portal_projects(id)
);

CREATE TABLE IF NOT EXISTS portal_invoices (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    project_id TEXT NOT NULL,
    stripe_invoice_id TEXT,
    amount_cents INTEGER NOT NULL,
    status TEXT NOT NULL DEFAULT 'draft',
    due_date TEXT,
    paid_at TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now')),
    FOREIGN KEY (project_id) REFERENCES portal_projects(id)
);
