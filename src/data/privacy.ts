/**
 * Privacy & data handling copy.
 * No certifications or guarantees are claimed. Items marked `needsReview` must be
 * confirmed against the live app and the privacy policy before launch.
 */

export interface PrivacyPoint {
  id: string;
  title: string;
  body: string;
  needsReview?: boolean;
}

export const PRIVACY_POINTS: PrivacyPoint[] = [
  {
    id: 'permissions',
    title: 'Gmail permissions',
    body: 'You grant access through Google’s consent screen, which lists exactly what EyeOJob can see before you agree. EyeOJob uses that access to read emails so it can find the ones about your applications — it is not used to send email on your behalf.',
    needsReview: true,
  },
  {
    id: 'processing',
    title: 'How emails are processed',
    body: 'Each email is first classified as job-related or not. Only job-related emails go on to extraction. Known application platforms are read by rule-based parsers; other job emails are read with AI-assisted extraction, which means the relevant email text is sent to an AI model for that step.',
    needsReview: true,
  },
  {
    id: 'stored',
    title: 'What gets stored',
    body: 'The application record: company, role, platform, status and the dates that matter. That record is what you see in your dashboard.',
    needsReview: true,
  },
  {
    id: 'retention',
    title: 'Data retention',
    body: 'Your application records stay in your account so your history is there when you come back. They are kept until you delete them or delete your account.',
    needsReview: true,
  },
  {
    id: 'disconnect',
    title: 'Disconnecting Gmail',
    body: 'Disconnect from your EyeOJob settings, or revoke access from your Google Account at any time. EyeOJob stops reading new email as soon as access is removed; your existing records remain until you delete them.',
    needsReview: true,
  },
  {
    id: 'deletion',
    title: 'Deleting your account',
    body: 'Deleting your account removes your EyeOJob profile and the application records linked to it.',
    needsReview: true,
  },
];
