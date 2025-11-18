const footerData = {
  branding: {
    logoImage: {
      src: '/logo-white.png',
      alt: 'Company Logo',
      width: 150,
      height: 40,
    },
    description: {
      desktop: 'Boost your campaign performance with over 25% by fixing your campaign data',
      mobile: 'The art of Campaign Optimisation',
    },
  },
  sections: [
    {
      label: 'Navigation',
      desktopLinks: [
        { name: 'Introduction', href: '/introduction' },
        { name: 'Campaign Optimization Engine', href: '/campaign-optimisation-engine' },
        { name: 'Implement in three steps', href: '/implement-in-three-steps' },
        { name: 'CampaignMeisters building blocks', href: '/campaignmeisters-building-blocks' },
      ],
      mobileLinks: [
        { name: 'The art of optimizing', href: '/campaign-optimisation-engine' },
        { name: ' Boost your campaigns', href: '/implement-in-three-steps' },
        { name: 'Start optimizing now', href: '/campaignmeisters-building-blocks' },
      ],
      links: [],
    },
    {
      label: 'Legal',
      desktopLinks: [],
      mobileLinks: [],
      links: [
        { name: 'Privacy Policy', href: '/privacy-policy' },
        { name: 'Cookie Policy', href: '/cookie-policy' },
        { name: 'Terms & Conditions', href: '/terms-and-conditions' },
      ],
    },
  ],
  copyright: {
    desktop: {
      text: '© 2022, CampaignMeister is a product of',
      highlighted: 'Human Data Associates',
    },
    mobile: {
      text: ' CampaignMeister is a product of',
      highlighted: 'Human Data Associates',
      end: '© 2022',
    },
  },
};

export default footerData;
