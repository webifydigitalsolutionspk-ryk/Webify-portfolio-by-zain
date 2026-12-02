/**
 * Centralized brand, contact, and social configuration for WEBIFY Digital Solutions.
 * Update your WhatsApp number and social profile URLs here anytime.
 */
export interface SocialLink {
  id: 'linkedin' | 'github' | 'instagram' | 'facebook';
  label: string;
  url: string;
}

export const siteConfig = {
  brandName: 'WEBIFY',
  businessName: 'WEBIFY Digital Solutions',
  tagline: 'Websites That Turn Visitors Into Customers.',
  location: 'Rahim Yar Khan, Pakistan',
  email: 'webifydigitalsolutions.pk@gmail.com',

  // Active WhatsApp Business number (international format)
  whatsappDisplay: '+92 303 3566121',
  whatsappDigits: '923033566121',
  whatsappDefaultMessage:
    'Hello WEBIFY Digital Solutions! I would like to discuss a website or digital project.',

  // Assets stored in /public/assets/aistudio
  logoPath: '/assets/aistudio/file_00000000bfa082119b2229db0f82ba0e_85e8d097.png',
  founderPhotoPath: '/assets/aistudio/file_00000000b4e881faa523633428eb95e0_5f4552f2.png',

  // Editable social media profile links
  socialLinks: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com',
    },
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      url: 'https://www.instagram.com',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      url: 'https://www.facebook.com',
    },
  ] as SocialLink[],
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(customMessage || siteConfig.whatsappDefaultMessage);
  return `https://wa.me/${siteConfig.whatsappDigits}?text=${text}`;
}
