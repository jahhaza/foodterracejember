export type MenuType = "makanan" | "minuman";

export type MenuItem = {
  id: string;
  name: string;
  desc: string;
  /** Deskripsi lengkap yang tampil saat produk diklik */
  longDesc?: string;
  price: number;
  type: MenuType;
  emoji: string;
  /** URL gambar atau data URL hasil upload dari panel admin */
  image?: string;
  popular?: boolean;
  spicy?: boolean;
  soldOut?: boolean;
};

export type Stand = {
  slug: string;
  code: string;
  name: string;
  tagline: string;
  description: string;
  categories: string[];
  emoji: string;
  gradient: string;
  cover?: string;
  rating: number;
  reviews: number;
  prepTime: string;
  menu: MenuItem[];
};

export type DaySchedule = {
  day: string; // "Senin" ...
  open: string; // "10:00"
  close: string; // "22:00"
  closed?: boolean;
};

export type Zone = { id: string; name: string; eta: string; fee: number };

export type SiteSettings = {
  name: string;
  alias: string;
  tagline: string;
  description: string;
  address: string;
  mapsQuery: string;
  whatsapp: string;
  whatsappDisplay: string;
  instagram: string;
  email: string;
  schedule: DaySchedule[]; // index 0 = Minggu ... 6 = Sabtu
  zones: Zone[];
  freeDeliveryMin: number;
  serviceFee: number;
  adminPin: string;
};

export type Promo = {
  id: string;
  badge: string;
  title: string;
  desc: string;
  image: string;
  code?: string;
  period: string;
  active: boolean;
};
