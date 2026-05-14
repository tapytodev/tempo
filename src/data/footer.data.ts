export const footerData = {
  brand: "Tempo Studio",
  tagline: "Ritmini bul, kendini bırak. Kadıköy / Moda.",
  columns: [
    {
      title: "Stüdyo",
      links: [
        { label: "Anasayfa", href: "/" },
        { label: "Hakkımızda", href: "/hakkimizda" },
        { label: "İletişim", href: "/iletisim" },
      ],
    },
    {
      title: "İletişim",
      links: [
        { label: "0555 456 78 90", href: "tel:+905554567890" },
        { label: "merhaba@tempostudio.com", href: "mailto:merhaba@tempostudio.com" },
        { label: "Moda Caddesi No:78", href: "/iletisim" },
      ],
    },
  ],
  social: [
    { label: "Instagram", href: "https://instagram.com/tempostudio", handle: "@tempostudio" },
    { label: "TikTok", href: "https://tiktok.com/@tempostudio", handle: "@tempostudio" },
    { label: "WhatsApp", href: "https://wa.me/905554567890", handle: "0555 456 78 90" },
  ],
} as const;
