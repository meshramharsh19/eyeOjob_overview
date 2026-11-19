/**
 * PLACEHOLDER EMAIL CONTENT — realistic but fictional.
 * Used by the hero notifications, the problem scene and the email-intelligence demo.
 */

export const HERO_NOTIFICATIONS = [
  { id: 'n1', from: 'Northwind Labs', subject: 'Interview: Frontend Engineer', meta: 'via LinkedIn', status: 'Interview' as const },
  { id: 'n2', from: 'Halden Systems', subject: 'Your online assessment is ready', meta: 'via Greenhouse', status: 'Assessment' as const },
  { id: 'n3', from: 'Kestrel Health', subject: 'We received your application', meta: 'via Workday', status: 'Applied' as const },
];

/** The scattered fragments in the "problem" scene. */
export const CHAOS_EMAILS = [
  { id: 'c1', from: 'no-reply@greenhouse.io', subject: 'Thanks for applying to Halden Systems' },
  { id: 'c2', from: 'jobs-noreply@linkedin.com', subject: 'Your application was sent to Northwind Labs' },
  { id: 'c3', from: 'talent@meridianpay.com', subject: 'Next steps for React Developer' },
  { id: 'c4', from: 'myworkday.com', subject: 'Kestrel Health — application received' },
];

export const CHAOS_SHEET_ROWS = [
  ['Brightwave', 'Data analyst?', 'naukri', '??'],
  ['Northwind', 'FE eng', 'linkedin', 'waiting'],
  ['Orbital', 'Backend', '', 'no reply'],
];

export const CHAOS_PINGS = ['3 new emails', 'Assessment due Fri', 'Did I apply here?', 'Reminder: follow up'];

/** The email that gets dissected in Section 06. */
export const DEMO_EMAIL = {
  fromName: 'Halden Systems Recruiting',
  fromAddress: 'no-reply@us.greenhouse-mail.io',
  to: 'riya.k@gmail.com',
  date: 'Tue, 11 Nov, 10:42',
  subject: 'Your online assessment for Full-Stack Developer',
  closing: 'Please complete it within 5 days. You’ll find the link in your candidate portal.',
};

export const DEMO_RECORD = {
  classification: 'Job application email',
  company: 'Halden Systems',
  role: 'Full-Stack Developer',
  platform: 'Greenhouse',
  status: 'Assessment' as const,
  received: '11 Nov',
};
