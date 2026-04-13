# Midnight Executive CRM

A high-fidelity, cinematic Customer Relationship Management (CRM) system designed for executive-level operations. Built with React, Tailwind CSS, and Supabase.

## Features

- **Cinematic UI/UX:** A premium, dark-themed interface with high-fidelity animations and glassmorphism effects.
- **Dynamic Theme System:** Customize your business name, logo, and primary brand color directly from the Setup Wizard.
- **Supabase Integration:** Real-time data synchronization for contacts and deals.
- **Setup Wizard:** A functional multi-step activation process for database, admin, and branding configuration.
- **Contact Intelligence:** Comprehensive lead management with real-time status tracking.
- **Global Sales Pipeline:** Interactive Kanban board for deal management with weighted value calculations.

## Getting Started

### Prerequisites

- Node.js (v18+)
- A Supabase Project

### Environment Variables

Create a `.env` file in the root directory and add the following variables:

```env
VITE_SUPABASE_URL=your-project-url.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### Database Setup

Run the following SQL in your Supabase SQL Editor to initialize the database schema and sample data:

```sql
-- Create the CONTACTS table
CREATE TABLE IF NOT EXISTS contacts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    company TEXT NOT NULL,
    status TEXT DEFAULT 'New',
    avatar TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create the DEALS table
CREATE TABLE IF NOT EXISTS deals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    company TEXT NOT NULL,
    value NUMERIC NOT NULL,
    stage TEXT NOT NULL,
    priority TEXT NOT NULL,
    probability INTEGER NOT NULL,
    assignee_avatar TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create the SETTINGS table
CREATE TABLE IF NOT EXISTS settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    business_name TEXT NOT NULL,
    logo_url TEXT,
    primary_color TEXT NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable RLS
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE deals ENABLE ROW LEVEL SECURITY;
ALTER TABLE settings ENABLE ROW LEVEL SECURITY;

-- Policies (Demo Access)
CREATE POLICY "Public Access" ON contacts FOR ALL USING (true);
CREATE POLICY "Public Access" ON deals FOR ALL USING (true);
CREATE POLICY "Public Access" ON settings FOR ALL USING (true);

-- Sample Data
INSERT INTO contacts (name, email, company, status, avatar)
VALUES 
('Julianne Sterling', 'j.sterling@quantum-edge.com', 'Quantum Edge Systems', 'Qualified', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100&h=100'),
('Marcus Aris', 'marcus.a@titan-industries.io', 'Titan Industries', 'In-Progress', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100&h=100');

INSERT INTO deals (title, company, value, stage, priority, probability, assignee_avatar)
VALUES 
('Quantum Analytics Expansion', 'Quantum Core Inc.', 240000, 'Leads', 'New Lead', 75, 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100&h=100'),
('SecureCloud Migration', 'Nexus Systems', 410000, 'Leads', 'Warm', 45, 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100&h=100');

INSERT INTO settings (business_name, logo_url, primary_color)
VALUES ('Midnight Executive', 'https://cdn-icons-png.flaticon.com/512/2592/2592201.png', '#4edea3');
```

## Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

## Deployment

To deploy the application to Cloud Run or other hosting services, ensure the environment variables are correctly configured in your deployment environment.
