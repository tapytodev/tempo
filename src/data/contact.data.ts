export const contactData = {
  hero: {
    eyebrow: "İLETİŞİM",
    title: "Gel, dans et, ter at.",
    description:
      "İlk dersini ayırtmak için en hızlı yol WhatsApp. Direkt yaz, Selin ya da Pınar 15 dakika içinde döner.",
  },
  whatsapp: {
    label: "İlk dersini ayırtmak için yaz",
    sublabel: "0555 456 78 90 · ortalama 15 dk içinde cevap",
    href: "https://wa.me/905554567890?text=Merhaba%20Tempo%20Studio%2C%20ilk%20dersimi%20ayırtmak%20istiyorum.",
  },
  details: [
    {
      label: "Telefon",
      value: "0555 456 78 90",
      href: "tel:+905554567890",
    },
    {
      label: "E-posta",
      value: "merhaba@tempostudio.com",
      href: "mailto:merhaba@tempostudio.com",
    },
    {
      label: "Adres",
      value: "Caferağa Mah. Moda Cad. No:78, Kadıköy / İstanbul",
      href: "https://www.google.com/maps?q=Moda+Caddesi+78+Kadıköy",
    },
  ],
  hours: {
    title: "Çalışma saatleri",
    items: [
      { day: "Pazartesi – Cuma", hours: "09:00 – 22:00" },
      { day: "Cumartesi", hours: "10:00 – 20:00" },
      { day: "Pazar", hours: "11:00 – 17:00" },
    ],
  },
  schedule: {
    title: "Haftalık ders programı",
    description:
      "Programlar mevsimsel değişebilir. Güncel saatleri WhatsApp'tan teyit etmen önerilir.",
    days: [
      {
        day: "Pazartesi",
        slots: [
          { time: "10:00", name: "Barre" },
          { time: "18:30", name: "Zumba" },
          { time: "20:00", name: "Hip-Hop" },
        ],
      },
      {
        day: "Salı",
        slots: [
          { time: "11:00", name: "Dance Fitness" },
          { time: "19:00", name: "Salsa & Bachata" },
          { time: "20:30", name: "K-Pop" },
        ],
      },
      {
        day: "Çarşamba",
        slots: [
          { time: "10:00", name: "Barre" },
          { time: "18:30", name: "Aerobik & Step" },
          { time: "20:00", name: "Zumba" },
        ],
      },
      {
        day: "Perşembe",
        slots: [
          { time: "11:00", name: "Dance Fitness" },
          { time: "18:30", name: "Hip-Hop" },
          { time: "20:00", name: "Salsa & Bachata" },
        ],
      },
      {
        day: "Cuma",
        slots: [
          { time: "18:30", name: "Zumba Party" },
          { time: "20:00", name: "K-Pop Showcase" },
        ],
      },
      {
        day: "Cumartesi",
        slots: [
          { time: "11:00", name: "Çocuk & Genç (6-15)" },
          { time: "14:00", name: "Dance Fitness" },
          { time: "17:00", name: "Latin Sosyal" },
        ],
      },
      {
        day: "Pazar",
        slots: [
          { time: "12:00", name: "Barre" },
          { time: "15:00", name: "Açık Dans" },
        ],
      },
    ],
  },
  social: [
    { label: "Instagram", handle: "@tempostudio", href: "https://instagram.com/tempostudio" },
    { label: "TikTok", handle: "@tempostudio", href: "https://tiktok.com/@tempostudio" },
  ],
  map: {
    embedSrc:
      "https://www.google.com/maps?q=Moda+Caddesi+78+Kadıköy+İstanbul&output=embed",
  },
} as const;
