import { HeaderSectionProps } from '@/sections/Header/Header';
const headerData: HeaderSectionProps = {
  logoImage: {
    src: '/cm-logo.png',
    alt: 'CampaignMeister Logo',
    width: 220,
    height: 28,
  },

  navLinks: [
    { name: 'Art of optimizing', href: '/campaign-optimisation-engine' },
    { name: 'Three steps', href: '/implement-in-three-steps' },
    { name: 'Start optimizing now', href: '/campaignmeisters-building-blocks' },
  ],

  button: {
    name: 'Login',
    href: '/login',
    variant: 'contained',
    color: 'secondary',
  },
};
export default headerData;
