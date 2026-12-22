export interface SponsorCard { badge: string; headline: string; body: string; cta: string; href: string; external?: boolean; }
export const SPONSOR_CARDS: SponsorCard[] = [
  { badge: 'Sponsor', headline: 'Promote your dev tool here.', body: 'Static slot across every utility page.', cta: 'Book slot', href: '/sponsor' },
  { badge: 'Tip Jar', headline: 'Saved debugging time?', body: 'Buy Toxic a GBP 5 beer on Ko-fi.', cta: 'Open Ko-fi', href: 'https://ko-fi.com', external: true }
];