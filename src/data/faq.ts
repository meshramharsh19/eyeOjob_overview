/**
 * FAQ content.
 *
 * `needsReview: true` marks answers that depend on product facts the marketing
 * team must confirm against the live application before launch (pricing, data
 * handling, manual entry). Search for "needsReview" before going live.
 */

export interface FaqItem {
  id: string;
  question: string;
  answer: string[];
  needsReview?: boolean;
}

export const FAQ: FaqItem[] = [
  {
    id: 'what',
    question: 'What is EyeOJob?',
    answer: [
      'EyeOJob is a job application tracker. You connect your Gmail, and EyeOJob finds the emails that belong to your job search — confirmations, assessments, interview invites, rejections — and turns them into application records in one dashboard.',
      'Instead of searching your inbox or keeping a spreadsheet up to date, you see every application, where it came from and where it stands.',
    ],
  },
  {
    id: 'how',
    question: 'How does email tracking work?',
    answer: [
      'Every new email first goes through classification, which decides whether it is about a job application at all. Only job-related emails continue.',
      'For those, EyeOJob reads the company, the role, the platform it came through and the stage it signals. Emails from known applicant tracking systems are read by dedicated parsers built for their formats; when an email does not match a known format, AI-assisted extraction fills in the fields. The result becomes, or updates, an application record in your dashboard.',
    ],
  },
  {
    id: 'gmail',
    question: 'Do I need Gmail?',
    answer: [
      'Automatic tracking works with Gmail today, because EyeOJob reads job emails through a Gmail connection. If your job emails go to a different provider, forwarding them to a Gmail account you connect is the simplest way to include them.',
    ],
  },
  {
    id: 'status',
    question: 'Does EyeOJob automatically update application statuses?',
    answer: [
      'When a processed email clearly signals a stage — an application confirmation, an assessment invite, an interview request or a rejection — EyeOJob records that status on the matching application.',
      'Not every company sends an email at every step, and some messages are ambiguous, so you can always review a status and change it yourself.',
    ],
    needsReview: true,
  },
  {
    id: 'manual',
    question: 'Can I manually add applications?',
    answer: [
      'Yes. Applications that never produced an email — a referral, a walk-in, a form with no confirmation — can be added to your dashboard by hand, so your tracker stays complete.',
    ],
    needsReview: true,
  },
  {
    id: 'secure',
    question: 'Is my email data secure?',
    answer: [
      'You connect Gmail through Google’s own sign-in screen, so EyeOJob never sees your Google password. Emails that are not about job applications are not turned into records.',
      'From job-related emails, EyeOJob stores the extracted application details — company, role, platform, status and dates. The Privacy section below explains what is processed and how to disconnect or delete your data.',
    ],
    needsReview: true,
  },
  {
    id: 'disconnect',
    question: 'Can I disconnect Gmail?',
    answer: [
      'Yes. You can disconnect Gmail from your EyeOJob settings, and you can also remove EyeOJob’s access at any time from your Google Account under Security → Third-party connections. After disconnecting, EyeOJob stops reading new emails.',
    ],
    needsReview: true,
  },
  {
    id: 'free',
    question: 'Is EyeOJob free?',
    answer: [
      'You can create an account and start tracking without entering payment details. If paid plans are ever introduced, they will be announced on this site before they apply to you.',
    ],
    needsReview: true,
  },
];
