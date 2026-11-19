/**
 * PLACEHOLDER PRODUCT DATA
 * Fictional companies and people used in the dashboard mockups.
 * Replace mockups with real screenshots when available (see README → "Replacing placeholders").
 */

export type Status = 'Applied' | 'Assessment' | 'Interview' | 'Offer' | 'Rejected';

export interface ApplicationRow {
  id: string;
  company: string;
  role: string;
  platform: string;
  status: Status;
  date: string;
  initials: string;
  tint: string;
}

export const APPLICATIONS: ApplicationRow[] = [
  { id: 'a1', company: 'Northwind Labs', role: 'Frontend Engineer', platform: 'LinkedIn', status: 'Interview', date: '12 Nov', initials: 'NL', tint: '#DBEAFE' },
  { id: 'a2', company: 'Halden Systems', role: 'Full-Stack Developer', platform: 'Greenhouse', status: 'Assessment', date: '11 Nov', initials: 'HS', tint: '#FEF3C7' },
  { id: 'a3', company: 'Brightwave Analytics', role: 'Data Analyst', platform: 'Naukri', status: 'Applied', date: '10 Nov', initials: 'BA', tint: '#E0E7FF' },
  { id: 'a4', company: 'Kestrel Health', role: 'Software Engineer I', platform: 'Workday', status: 'Applied', date: '9 Nov', initials: 'KH', tint: '#DCFCE7' },
  { id: 'a5', company: 'Meridian Pay', role: 'React Developer', platform: 'Company site', status: 'Offer', date: '6 Nov', initials: 'MP', tint: '#FCE7F3' },
  { id: 'a6', company: 'Orbital Freight', role: 'Backend Developer', platform: 'Lever', status: 'Rejected', date: '4 Nov', initials: 'OF', tint: '#F1F5F9' },
  { id: 'a7', company: 'Fernhill Studio', role: 'UI Engineer', platform: 'Indeed', status: 'Applied', date: '3 Nov', initials: 'FS', tint: '#FFEDD5' },
];

export const DASHBOARD_STATS = [
  { label: 'Applications', value: 48, note: '+7 this week' },
  { label: 'In progress', value: 31, note: 'Awaiting reply' },
  { label: 'Interviews', value: 6, note: '2 upcoming' },
  { label: 'Offers', value: 1, note: 'Meridian Pay' },
] as const;

export const ACTIVITY = [
  { id: 'e1', text: 'Interview invite from Northwind Labs', time: '2h', status: 'Interview' as Status },
  { id: 'e2', text: 'Assessment link from Halden Systems', time: '5h', status: 'Assessment' as Status },
  { id: 'e3', text: 'Application received by Kestrel Health', time: '1d', status: 'Applied' as Status },
  { id: 'e4', text: 'Update from Orbital Freight', time: '3d', status: 'Rejected' as Status },
];

/** Weekly applications for the analytics miniature. */
export const WEEKLY = [4, 7, 5, 9, 6, 11, 8];
