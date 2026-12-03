export const SITE = {
  name: "Owntone",
  url: "https://owntone.app",
  email: "hum@owntone.app",
  legalEntity: "Owntone, LLC",
  address: "1751 Colorado Blvd #352, Eagle Rock, CA 90041",
  // TODO: replace with the real Owntone profiles.
  social: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "TikTok", href: "https://www.tiktok.com/" },
  ],
} as const;

export const COPYRIGHT = `© ${new Date().getFullYear()} ${SITE.legalEntity}`;
