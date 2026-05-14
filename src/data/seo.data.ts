export type Locale = 'tr_TR' | 'en_US';

export interface SeoOrganization {
  name: string;
  logo: string;
  description?: string;
  sameAs?: string[];
  contact?: {
    email?: string;
    telephone?: string;
    address?: string;
  };
}

export interface SeoData {
  siteName: string;
  title: string;
  titleTemplate: string;
  description: string;
  keywords: string[];
  siteUrl: string;
  locale: Locale;
  author: string;
  themeColor: string;
  twitter?: {
    handle?: string;
    card?: 'summary' | 'summary_large_image';
  };
  organization?: SeoOrganization;
  routes?: string[];
}

export const seoData: SeoData = {
  siteName: 'Tempo Studio',
  title: 'Tempo Studio — Ritmini Bul, Kendini Bırak',
  titleTemplate: '%s · Tempo Studio',
  description:
    'Kadıköy Moda\'da dans ve aerobik fitness stüdyosu. Zumba, Barre, Hip-hop, K-pop, Latin dansları ve daha fazlası. İlk dersin bizden — gel, dans et, ter at.',
  keywords: [
    'dans stüdyosu kadıköy',
    'zumba kadıköy',
    'dance fitness istanbul',
    'barre dersi',
    'hip-hop dans',
    'k-pop dans dersi',
    'salsa bachata',
    'aerobik moda',
  ],
  siteUrl: 'https://tempostudio.tapy.dev',
  locale: 'tr_TR',
  author: 'Tempo Studio',
  themeColor: '#FF1B8D',
  twitter: {
    card: 'summary_large_image',
    handle: 'tempostudio',
  },
  organization: {
    name: 'Tempo Studio',
    logo: '/icon',
    description: 'Kadıköy Moda\'da dans ve aerobik fitness stüdyosu.',
    sameAs: [
      'https://instagram.com/tempostudio',
      'https://tiktok.com/@tempostudio',
    ],
    contact: {
      email: 'merhaba@tempostudio.com',
      telephone: '+90 555 456 78 90',
      address: 'Caferağa Mahallesi, Moda Caddesi No:78, Kadıköy / İstanbul',
    },
  },
  routes: ['/', '/hakkimizda', '/iletisim'],
};
