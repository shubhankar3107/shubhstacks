export interface PackageItem {
  slug: string;
  name: string;
  tagline: string;
  featured: boolean;
  badge?: string;
  deliverables: string[];
  turnaround: string;
  ctaLabel: string;
}

export const packages: PackageItem[] = [
  {
    slug: 'single-demo',
    name: 'Single SaaS Demo Video',
    tagline: 'Test a fresh angle or refresh landing-page / social creative.',
    featured: false,
    deliverables: [
      '30–45s script & hook strategy included',
      'Facecam + crisp live UI screen recording',
      'Captioned + clean uncaptioned 1080p exports',
      '1 revision round included',
    ],
    turnaround: '48–72 hr turnaround',
    ctaLabel: 'Request Quote',
  },
  {
    slug: 'three-hook-pack',
    name: 'Modular Paid-Ad Test Pack',
    tagline: 'Built for A/B testing inside Meta, Shorts & LinkedIn Ads Manager.',
    featured: true,
    badge: 'RECOMMENDED FOR ADS',
    deliverables: [
      '3 distinct 0–3s scroll-stopping hooks',
      '1 tight core product demo body + raw B-roll',
      'Modular cuts for fast performance iteration',
      'Optional paid ad & whitelisting usage rights',
    ],
    turnaround: '72 hr turnaround',
    ctaLabel: 'Request Quote',
  },
  {
    slug: 'automation-sprint',
    name: 'Automation Build Sprint',
    tagline: 'Fix the manual bottlenecks sitting behind your signups.',
    featured: false,
    deliverables: [
      'Lead triage, CRM sync, or AI ops pipeline',
      'Built in n8n, Make.com, or Python',
      'Deterministic guards & setup walkthrough docs',
      'Optional ongoing maintenance support',
    ],
    turnaround: '3–7 business days',
    ctaLabel: 'Scope a Build',
  },
];

export const packageOptions = [
  { value: 'free-hook', label: 'Free 20s Hook Idea (Async — No Call Needed)' },
  { value: 'single-demo', label: 'Single SaaS Demo Video' },
  { value: 'three-hook-pack', label: 'Modular Paid-Ad Test Pack' },
  { value: 'automation-sprint', label: 'Automation Build Sprint' },
  { value: 'video-automation-combo', label: 'Video + Automation Combo' },
];
