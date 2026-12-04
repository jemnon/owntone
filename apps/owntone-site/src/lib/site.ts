export const SITE = {
  name: "Owntone",
  url: "https://owntone.app",
  email: "hum@owntone.app",
  legalEntity: "Owntone, LLC",
  address: "1751 Colorado Blvd #352, Eagle Rock, CA 90041",
  social: [
    { label: "Instagram", href: "https://www.instagram.com/owntoneapp" },
    { label: "TikTok", href: "https://www.tiktok.com/@owntoneapp" },
  ],
} as const;

export const COPYRIGHT = `© ${new Date().getFullYear()} ${SITE.legalEntity}`;
