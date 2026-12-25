export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const faqs: FaqItem[] = [
  {
    id: 'script-needed',
    question: 'Do I need to write the script or ship anything?',
    answer:
      'No. Send your product URL and target buyer—I explore the app, write the hooks, capture the screen walkthrough, and handle full editing.',
  },
  {
    id: 'revisions-rights',
    question: 'How do revisions and paid ad usage rights work?',
    answer:
      'Every video includes 1 revision round covering pacing, on-screen text, or captions. Organic usage is included by default; paid ad rights or whitelisting can be added cleanly in your quote.',
  },
  {
    id: 'why-not-standard-ugc',
    question: 'Why not just hire a standard UGC creator or use AI avatars?',
    answer:
      'B2B and technical buyers spot fake enthusiasm and AI avatars instantly. I work with APIs, webhooks, and no-code tools daily—so demos look and sound like a real power user.',
  },
  {
    id: 'turnaround',
    question: 'How fast can we launch?',
    answer:
      'Demo videos deliver in 48–72 hours after hook approval. Automation build sprints typically scope and ship in 3–7 business days depending on integrations.',
  },
];
