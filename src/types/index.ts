export type AmenityIconKey =
  | 'bedrooms' | 'bathrooms' | 'smartHome' | 'entertainment'
  | 'kitchenDining' | 'housekeeping' | 'locationAccess' | 'addOnServices';
export interface NavItem { label: string; href: string; image: string; alt: string; }
export interface FeatureCard { id: string; image: string; srcSet?: string; alt: string; caption: string; }
export interface AmenityHighlight { id: string; image: string; alt: string; title: string; }
export interface AmenityCategory { id: string; title: string; icon: AmenityIconKey; leftItems: string[]; rightItems: string[]; }
export interface GalleryPhoto { id: string; src: string; srcSet?: string; alt: string; }
export interface GuestReview { id: string; quote: string; name: string; date: string; avatar: string; }
export interface FaqItem { id: string; question: string; answer: string; }
export interface ColorSwatch { step: string; hex: string; }
