export interface StackBucket {
  label: string;
  items: string[];
}

export const stackBuckets: StackBucket[] = [
  {
    label: 'AUTOMATION & APIS',
    items: ['n8n', 'Make.com', 'Webhooks & REST APIs'],
  },
  {
    label: 'CODE & SCRIPTING',
    items: ['Python', 'JavaScript', 'Node.js'],
  },
  {
    label: 'AI & OPS DATABASES',
    items: ['LLM APIs (OpenAI / Gemini / Claude)', 'Notion', 'Airtable'],
  },
];

export const tickerItems: string[] = [
  'Make.com · 35s TOFU Pain-Point Hook',
  'Notion · 40s MOFU Onboarding Tour',
  'Cursor · 45s BOFU Objection Buster',
  'n8n · Deterministic Lead Triage Router',
];
