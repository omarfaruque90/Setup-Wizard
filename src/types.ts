export type Screen = 'dashboard' | 'setup' | 'contacts' | 'pipeline';

export interface Contact {
  id: string;
  name: string;
  email: string;
  company: string;
  status: 'Qualified' | 'In-Progress' | 'New';
  initials: string;
  avatar?: string;
}

export interface Deal {
  id: string;
  title: string;
  company: string;
  value: number;
  stage: 'Leads' | 'Qualified' | 'Proposal' | 'Closed Won';
  priority: 'High Priority' | 'Warm' | 'New Lead' | 'Sent - Follow-up' | 'Finalized';
  probability: number;
  assigneeAvatar?: string;
}

export interface Activity {
  id: string;
  time: string;
  content: string;
  type: 'proposal' | 'meeting' | 'email';
}
