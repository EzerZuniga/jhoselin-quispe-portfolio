export type SocialIcon = "linkedin" | "instagram" | "facebook" | "tiktok" | "email";

export interface SocialLink {
  label: string;
  href: string;
  icon: SocialIcon;
  external: boolean;
}

export const contactEmail = "jhoselin.quispe@continental.edu.pe";

export const socialLinks: SocialLink[] = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/jhoselin-quispe",
    icon: "linkedin",
    external: true,
  },
  {
    label: "Instagram",
    href: "https://instagram.com",
    icon: "instagram",
    external: true,
  },
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: "facebook",
    external: true,
  },
  {
    label: "TikTok",
    href: "https://tiktok.com",
    icon: "tiktok",
    external: true,
  },
  {
    label: "Email",
    href: `mailto:${contactEmail}`,
    icon: "email",
    external: false,
  },
];

export const publicSocialLinks = socialLinks.filter((link) => link.external);
