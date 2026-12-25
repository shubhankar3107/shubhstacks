export const siteConfig = {
  brand: 'shubh_stacks',
  name: 'Shubhankar Singh',
  role: 'Technical SaaS Creator & Automation Builder',
  location: 'Global',
  availability: 'Booking Q1 creator & automation slots · 48–72 hr demo turnaround',
  email: 'bytebyshubh@gmail.com',
  siteUrl: 'https://shubhstacks.vercel.app',

  socials: {
    youtube: 'https://youtube.com/@shubh_stacks',
    instagram: 'https://www.instagram.com/shubh_stacks',
    linkedin: '', // placeholder — paste URL when ready (e.g. 'https://linkedin.com/in/your-handle')
    facebook: '', // placeholder — paste URL when ready (e.g. 'https://facebook.com/your-page')
  },

  integrations: {
    calLink: 'shubhankar-singh-vscnn6/15min',
    web3formsKey: '57d51cc6-2cc7-422b-bb41-1c997317cb69',
  },

  nav: [
    { label: 'Home', href: '/' },
    { label: 'Demos', href: '/demos' },
    { label: 'Builds', href: '/builds' },
    { label: 'Contact', href: '/contact' },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
