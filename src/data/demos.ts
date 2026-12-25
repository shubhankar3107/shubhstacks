export type FunnelStage = 'TOFU' | 'MOFU' | 'BOFU';

export interface StoryboardBeat {
  time: string;
  detail: string;
}

export interface DemoItem {
  id: string;
  slug: string;
  indexLabel: string;
  product: string;
  category: string;
  funnelStage: FunnelStage;
  angleTag: string;
  formatTag: string;
  durationSec: number;
  title: string;
  summary: string;
  hookLine: string;
  storyboardSteps: StoryboardBeat[];
  videoSrc: string;
  posterSrc: string;
  hasVideoAsset: boolean;
}

export const demos: DemoItem[] = [
  {
    id: 'make-demo',
    slug: 'make-lead-sync',
    indexLabel: 'SPEC CONCEPT 01',
    product: 'Make.com',
    category: 'Automation SaaS',
    funnelStage: 'TOFU',
    angleTag: 'Pain-Point Hook',
    formatTag: 'Split-Screen UI',
    durationSec: 35,
    title: 'Stop Copy-Pasting Leads Out of 4 Tools',
    summary:
      'Outcome-led split-screen contrasting manual spreadsheet admin against a live webhook-to-Slack automation firing in under 4 seconds.',
    hookLine:
      '“If your team is still copying inbound leads from emails into spreadsheets manually, watch these next 20 seconds.”',
    storyboardSteps: [
      {
        time: '0–3s',
        detail: 'Manual copy-paste timer red flash snapping cleanly to a green Make.com run.',
      },
      {
        time: '3–18s',
        detail: 'Live webhook intake → AI lead intent score → formatted Slack alert.',
      },
      {
        time: '18–35s',
        detail: 'Instant notification payoff and direct, low-friction SaaS CTA.',
      },
    ],
    videoSrc: '/videos/make-demo.mp4',
    posterSrc: '/videos/make-poster.jpg',
    hasVideoAsset: false,
  },
  {
    id: 'notion-demo',
    slug: 'notion-workspace',
    indexLabel: 'SPEC CONCEPT 02',
    product: 'Notion',
    category: 'Workspace SaaS',
    funnelStage: 'MOFU',
    angleTag: 'Onboarding “Aha!” Tour',
    formatTag: 'Native UI Walkthrough',
    durationSec: 40,
    title: '25 Browser Tabs → 1 Connected Workspace',
    summary:
      'Solves the top B2B adoption objection (“setup takes too long”) with a calm, 10-minute client-hub walkthrough.',
    hookLine:
      '“You don’t have a focus problem—you have a context-switching problem across 25 tabs.”',
    storyboardSteps: [
      {
        time: '0–4s',
        detail: 'Cluttered tab bar snapping shut into one clean Notion hub.',
      },
      {
        time: '4–24s',
        detail: 'Linked Docs + Action Tracker + Client Brief view shown live.',
      },
      {
        time: '24–40s',
        detail: '45 minutes of call prep collapsed into 30 seconds.',
      },
    ],
    videoSrc: '/videos/notion-demo.mp4',
    posterSrc: '/videos/notion-poster.jpg',
    hasVideoAsset: false,
  },
  {
    id: 'cursor-demo',
    slug: 'cursor-edge-case',
    indexLabel: 'SPEC CONCEPT 03',
    product: 'Cursor',
    category: 'AI / Dev Tool',
    funnelStage: 'BOFU',
    angleTag: 'Objection Buster',
    formatTag: 'Live Edge-Case Test',
    durationSec: 45,
    title: 'Stress-Testing AI Coding on a Real Feature',
    summary:
      'Skips toy “hello world” demos and shows real edge-case debugging live—built to earn trust from technical buyers and developers.',
    hookLine:
      '“Most AI coding demos only show toy apps. Here’s what happens when you throw a real edge case at it.”',
    storyboardSteps: [
      {
        time: '0–4s',
        detail: 'Real failing test / messy state on screen with zero stock footage.',
      },
      {
        time: '4–28s',
        detail: 'Targeted context + live diff review + passing test run.',
      },
      {
        time: '28–45s',
        detail: 'Honest technical takeaway + sharp developer CTA.',
      },
    ],
    videoSrc: '/videos/cursor-demo.mp4',
    posterSrc: '/videos/cursor-poster.jpg',
    hasVideoAsset: false,
  },
];
