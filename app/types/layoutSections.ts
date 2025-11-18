export interface NavLinks {
  name: string;
  href: string;
}
export interface ButtonData {
  name: string;
  href: string;
  variant: 'contained' | 'outlined' | 'text' | 'link';
  color: 'primary' | 'secondary' | 'tertiary' | 'linkM';
}
export interface HeaderData {
  logoImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  navLinks: NavLinks[];
  button: ButtonData;
}

export interface FooterData {
  branding: {
    logoImage: {
      src: string;
      alt: string;
      width: number;
      height: number;
    };
    description: {
      desktop: string;
      mobile: string;
    };
  };
  sections: {
    label: string;
    desktopLinks: { name: string; href: string }[];
    mobileLinks: { name: string; href: string }[];
    links: { name: string; href: string }[];
  }[];
  copyright: {
    desktop: { text: string; highlighted: string };
    mobile: { text: string; highlighted: string; end: string };
  };
}
