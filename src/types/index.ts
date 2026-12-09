import type { ComponentType, SVGProps } from "react";

export type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

export interface SiteConfig {
  name: string;
  brandText: string;
  tagline: string;
  monogramCaption: string;
  foundedYear: string;
  city: string;
  country: string;
  locale: string;
  description: string;
  copyright: string;
  /** Set to "/images/logo.svg" once a real logo is supplied; `null` renders the monogram. */
  logoPath: string | null;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface PostalAddress {
  street: string;
  locality: string;
  district?: string;
  region: string;
  postalCode?: string;
}

export interface ContactInfo {
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  addresses: readonly PostalAddress[];
  officeHours: string;
  whatsappNumber: string;
  whatsappHref: string;
  socialLinks: readonly SocialLink[];
}

export interface ServiceItem {
  title: string;
  description: string;
  /** Other names people search by. Used only for matching, never displayed. */
  keywords?: readonly string[];
}

export interface Service {
  slug: string;
  name: string;
  icon: IconComponent;
  summary: string;
  intro: string;
  /** Other names for the whole service; they match its items too. Never displayed. */
  keywords?: readonly string[];
  items: readonly ServiceItem[];
}

export interface Person {
  id: string;
  name: string;
  qualification: string;
  role: string;
  /** Path under /public, e.g. "/images/partner-1.jpg". */
  image?: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export interface Industry {
  label: string;
  icon: IconComponent;
}

export interface LinkItem {
  label: string;
  href: string;
}

export interface NavItem extends LinkItem {
  children?: readonly LinkItem[];
}

export interface ImageAsset {
  src: string;
  alt: string;
}

export interface FeatureItem {
  icon: IconComponent;
  title: string;
  description: string;
}

export interface BannerContent {
  eyebrow: string;
  title: string;
  lead?: string;
}

export interface HeadingContent {
  eyebrow: string;
  title: string;
}

export interface CtaContent {
  eyebrow: string;
  title: string;
  text: string;
  buttonLabel: string;
  href: string;
}

export interface PageSeo {
  title: string;
  description: string;
}

export interface SeoConfig {
  baseUrl: string;
  defaultTitle: string;
  titleTemplate: string;
  description: string;
  keywords: readonly string[];
  openGraph: {
    type: "website";
    locale: string;
    siteName: string;
    images: { url: string; width: number; height: number; alt: string }[];
  };
}

export interface FormFieldCopy {
  label: string;
  placeholder: string;
}

export interface SelectOption {
  value: string;
  label: string;
}
