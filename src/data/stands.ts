/**
 * Data stand & menu Food Terrace Mastrip.
 * CATATAN: nama stand, menu, dan harga di bawah adalah data contoh.
 * Ganti sesuai data tenant asli. Struktur datanya sudah siap dipakai seluruh website.
 */

export type MenuType = "makanan" | "minuman";

export type MenuItem = {
  id: string;
  name: string;
  desc: string;
  price: number;
  type: MenuType;
  emoji: string;
  popular?: boolean;
  spicy?: boolean;
  soldOut?: boolean;
};

export type StandCategory =
  | "Nusantara"
  | "Seafood"
  | "Mie & Bakso"
  | "Ayam & Bebek"
  | "Minuman"
  | "Kopi"
  | "Jajanan"
  | "Dessert";

export type Stand = {
  slug: string;
  code: string; // nomor kios di denah, mis. "A1"
  name: string;
  tagline: string;
  description: string;
  categories: StandCategory[];
  emoji: string;
  /** Kelas gradient Tailwind untuk kartu & header stand */
  gradient: string;
  accent: string;
  rating: number;
  reviews: number;
  prepTime: string;
  menu: MenuItem[];
};

const m = (
  stand: string,
  idx: number,
  item: Omit<MenuItem, "id">,
): MenuItem => ({ id: `${stand}-${idx}`, ...item });

export const stands: Stand[] = [
  {
    slug: "seafood-bahari",
    code: "A1",
    name: "Seafood Bahari",
    tagline: "Hasil laut segar, bumbu pesisir selatan",
    description:
      "Kerang, cumi, udang, dan ikan bakar dengan pilihan saus padang, asam manis, atau bumbu bakar khas pesisir Puger.",
    categories: ["Seafood", "Nusantara"],
    emoji: "🦐",
    gradient: "from-sky-500 via-cyan-500 to-teal-400",
    accent: "#0891b2",
    rating: 4.8,
    reviews: 412,
    prepTime: "15–20 mnt",
    menu: [
      m("seafood-bahari", 1, { name: "Udang Saus Padang", desc: "Udang segar, saus padang pedas manis", price: 38000, type: "makanan", emoji: "🦐", popular: true, spicy: true }),
      m("seafood-bahari", 2, { name: "Cumi Goreng Tepung", desc: "Cumi krispi, saus tartar & sambal", price: 32000, type: "makanan", emoji: "🦑" }),
      m("seafood-bahari", 3, { name: "Kerang Hijau Rebus", desc: "Setengah kilo, sambal kecap", price: 25000, type: "makanan", emoji: "🐚" }),
      m("seafood-bahari", 4, { name: "Ikan Kakap Bakar", desc: "Kakap utuh, bumbu bakar kecap", price: 55000, type: "makanan", emoji: "🐟", popular: true }),
      m("seafood-bahari", 5, { name: "Kepiting Asam Manis", desc: "1 ekor kepiting, saus asam manis", price: 65000, type: "makanan", emoji: "🦀" }),
      m("seafood-bahari", 6, { name: "Nasi Putih", desc: "Nasi pulen hangat", price: 5000, type: "makanan", emoji: "🍚" }),
      m("seafood-bahari", 7, { name: "Es Jeruk Peras", desc: "Jeruk peras segar", price: 8000, type: "minuman", emoji: "🍊" }),
    ],
  },
  {
    slug: "dapur-tape-jember",
    code: "A2",
    name: "Dapur Tape Jember",
    tagline: "Olahan tape & suwar-suwir khas Jember",
    description:
      "Jajanan legendaris khas Jember: prol tape, suwar-suwir, pia tape, sampai es tape yang menyegarkan.",
    categories: ["Jajanan", "Dessert"],
    emoji: "🍠",
    gradient: "from-amber-400 via-orange-400 to-rose-400",
    accent: "#ea580c",
    rating: 4.7,
    reviews: 289,
    prepTime: "5–10 mnt",
    menu: [
      m("dapur-tape-jember", 1, { name: "Prol Tape Keju", desc: "Prol tape lembut, topping keju", price: 15000, type: "makanan", emoji: "🧀", popular: true }),
      m("dapur-tape-jember", 2, { name: "Pia Tape (isi 5)", desc: "Pia renyah isi tape manis", price: 12000, type: "makanan", emoji: "🥮" }),
      m("dapur-tape-jember", 3, { name: "Suwar-Suwir Mix", desc: "Aneka rasa, 250 gram", price: 18000, type: "makanan", emoji: "🍬" }),
      m("dapur-tape-jember", 4, { name: "Tape Goreng Crispy", desc: "Tape goreng, gula aren", price: 10000, type: "makanan", emoji: "🍠" }),
      m("dapur-tape-jember", 5, { name: "Es Tape Ketan Hitam", desc: "Tape ketan, santan, es serut", price: 12000, type: "minuman", emoji: "🍧", popular: true }),
      m("dapur-tape-jember", 6, { name: "Es Dawet Tape", desc: "Dawet hijau, tape, gula merah", price: 10000, type: "minuman", emoji: "🥤" }),
    ],
  },
  {
    slug: "bakso-mas-tripp",
    code: "A3",
    name: "Bakso Mas Tripp",
    tagline: "Bakso urat jumbo & mie ayam kampung",
    description:
      "Bakso urat sapi buatan sendiri, kuah kaldu bening yang gurih, dan mie ayam dengan topping ayam kecap melimpah.",
    categories: ["Mie & Bakso"],
    emoji: "🍜",
    gradient: "from-red-500 via-orange-500 to-amber-400",
    accent: "#dc2626",
    rating: 4.9,
    reviews: 640,
    prepTime: "8–12 mnt",
    menu: [
      m("bakso-mas-tripp", 1, { name: "Bakso Urat Jumbo", desc: "1 bakso jumbo + 4 bakso kecil", price: 22000, type: "makanan", emoji: "🍲", popular: true }),
      m("bakso-mas-tripp", 2, { name: "Bakso Mercon", desc: "Isi cabai rawit, super pedas", price: 24000, type: "makanan", emoji: "🌶️", spicy: true, popular: true }),
      m("bakso-mas-tripp", 3, { name: "Mie Ayam Komplit", desc: "Mie, ayam kecap, pangsit, bakso", price: 20000, type: "makanan", emoji: "🍜" }),
      m("bakso-mas-tripp", 4, { name: "Mie Ayam Ceker", desc: "Mie ayam + ceker empuk", price: 18000, type: "makanan", emoji: "🍗" }),
      m("bakso-mas-tripp", 5, { name: "Bakso Goreng (5 pcs)", desc: "Renyah luar, lembut dalam", price: 15000, type: "makanan", emoji: "🧆" }),
      m("bakso-mas-tripp", 6, { name: "Es Teh Manis", desc: "Teh tubruk, gula asli", price: 5000, type: "minuman", emoji: "🧋" }),
      m("bakso-mas-tripp", 7, { name: "Es Jeruk", desc: "Jeruk peras segar", price: 7000, type: "minuman", emoji: "🍊" }),
    ],
  },
  {
    slug: "ayam-geprek-sambel-ijo",
    code: "A4",
    name: "Geprek Sambel Ijo",
    tagline: "Ayam geprek level 1–10, nasi bebas nambah",
    description:
      "Ayam crispy digeprek dengan sambal bawang atau sambal ijo. Pilih level pedasmu dari 1 sampai 10.",
    categories: ["Ayam & Bebek"],
    emoji: "🍗",
    gradient: "from-lime-500 via-green-500 to-emerald-500",
    accent: "#16a34a",
    rating: 4.6,
    reviews: 518,
    prepTime: "10–15 mnt",
    menu: [
      m("ayam-geprek-sambel-ijo", 1, { name: "Geprek Sambel Ijo", desc: "Ayam crispy + nasi + sambal ijo", price: 18000, type: "makanan", emoji: "🍗", popular: true, spicy: true }),
      m("ayam-geprek-sambel-ijo", 2, { name: "Geprek Keju Mozarella", desc: "Geprek + lelehan mozarella", price: 25000, type: "makanan", emoji: "🧀", spicy: true }),
      m("ayam-geprek-sambel-ijo", 3, { name: "Bebek Goreng Madura", desc: "Bebek empuk, sambal pencit", price: 32000, type: "makanan", emoji: "🦆", popular: true }),
      m("ayam-geprek-sambel-ijo", 4, { name: "Ayam Bakar Madu", desc: "Paha ayam bakar madu + lalapan", price: 22000, type: "makanan", emoji: "🍯" }),
      m("ayam-geprek-sambel-ijo", 5, { name: "Tahu Tempe Penyet", desc: "Tahu, tempe, sambal terasi", price: 12000, type: "makanan", emoji: "🟫" }),
      m("ayam-geprek-sambel-ijo", 6, { name: "Es Teh Jumbo", desc: "Ukuran 1 liter", price: 7000, type: "minuman", emoji: "🧊" }),
    ],
  },
  {
    slug: "kopi-teras",
    code: "A5",
    name: "Kopi Teras",
    tagline: "Kopi robusta & arabika dari lereng Argopuro",
    description:
      "Kedai kopi dengan biji lokal Jember dan Bondowoso. Dari espresso sampai es kopi susu gula aren kekinian.",
    categories: ["Kopi", "Minuman"],
    emoji: "☕",
    gradient: "from-stone-700 via-amber-800 to-orange-700",
    accent: "#92400e",
    rating: 4.8,
    reviews: 377,
    prepTime: "5–8 mnt",
    menu: [
      m("kopi-teras", 1, { name: "Es Kopi Susu Aren", desc: "Espresso, susu segar, gula aren", price: 18000, type: "minuman", emoji: "🥛", popular: true }),
      m("kopi-teras", 2, { name: "Kopi Tubruk Jember", desc: "Robusta lokal, disajikan panas", price: 10000, type: "minuman", emoji: "☕" }),
      m("kopi-teras", 3, { name: "V60 Arabika Argopuro", desc: "Manual brew, fruity & clean", price: 22000, type: "minuman", emoji: "🫖" }),
      m("kopi-teras", 4, { name: "Caramel Latte", desc: "Latte dengan saus karamel", price: 23000, type: "minuman", emoji: "🍮" }),
      m("kopi-teras", 5, { name: "Matcha Latte", desc: "Matcha premium, susu segar", price: 22000, type: "minuman", emoji: "🍵", popular: true }),
      m("kopi-teras", 6, { name: "Roti Bakar Cokelat Keju", desc: "Roti tebal, meses & keju", price: 16000, type: "makanan", emoji: "🍞" }),
      m("kopi-teras", 7, { name: "Kentang Goreng", desc: "French fries, saus sambal & mayo", price: 15000, type: "makanan", emoji: "🍟" }),
    ],
  },
  {
    slug: "nasi-pecel-mbok-sri",
    code: "B1",
    name: "Pecel & Rawon Mbok Sri",
    tagline: "Masakan rumahan Jawa Timuran",
    description:
      "Nasi pecel sayur lengkap dengan rempeyek, rawon daging kuah hitam pekat, dan soto ayam kampung.",
    categories: ["Nusantara"],
    emoji: "🍛",
    gradient: "from-yellow-500 via-amber-500 to-orange-500",
    accent: "#d97706",
    rating: 4.7,
    reviews: 455,
    prepTime: "5–10 mnt",
    menu: [
      m("nasi-pecel-mbok-sri", 1, { name: "Nasi Pecel Komplit", desc: "Sayur, sambal kacang, rempeyek, telur", price: 15000, type: "makanan", emoji: "🥗", popular: true }),
      m("nasi-pecel-mbok-sri", 2, { name: "Rawon Daging", desc: "Kuah kluwek, daging sapi, telur asin", price: 25000, type: "makanan", emoji: "🍲", popular: true }),
      m("nasi-pecel-mbok-sri", 3, { name: "Soto Ayam Kampung", desc: "Kuah kuning, koya gurih", price: 18000, type: "makanan", emoji: "🍜" }),
      m("nasi-pecel-mbok-sri", 4, { name: "Nasi Campur Jawa", desc: "Nasi, sayur, empal, perkedel", price: 22000, type: "makanan", emoji: "🍛" }),
      m("nasi-pecel-mbok-sri", 5, { name: "Rujak Cingur", desc: "Petis, cingur, sayur & buah", price: 20000, type: "makanan", emoji: "🥒", spicy: true }),
      m("nasi-pecel-mbok-sri", 6, { name: "Wedang Jahe", desc: "Jahe bakar, gula aren", price: 8000, type: "minuman", emoji: "🫚" }),
    ],
  },
  {
    slug: "sate-cak-man",
    code: "B2",
    name: "Sate Cak Man",
    tagline: "Sate ayam & kambing Madura, bara arang",
    description:
      "Sate dibakar di atas arang batok kelapa, bumbu kacang kental, lontong, dan gule kambing hangat.",
    categories: ["Nusantara", "Ayam & Bebek"],
    emoji: "🍢",
    gradient: "from-orange-600 via-red-600 to-rose-700",
    accent: "#b91c1c",
    rating: 4.8,
    reviews: 503,
    prepTime: "12–18 mnt",
    menu: [
      m("sate-cak-man", 1, { name: "Sate Ayam (10 tusuk)", desc: "Bumbu kacang + lontong", price: 25000, type: "makanan", emoji: "🍢", popular: true }),
      m("sate-cak-man", 2, { name: "Sate Kambing (10 tusuk)", desc: "Bumbu kecap, irisan bawang & cabai", price: 40000, type: "makanan", emoji: "🐐" }),
      m("sate-cak-man", 3, { name: "Gule Kambing", desc: "Kuah santan rempah", price: 30000, type: "makanan", emoji: "🍲" }),
      m("sate-cak-man", 4, { name: "Tongseng Kambing", desc: "Manis pedas, kol segar", price: 32000, type: "makanan", emoji: "🥘", spicy: true }),
      m("sate-cak-man", 5, { name: "Lontong", desc: "Per porsi", price: 4000, type: "makanan", emoji: "🍙" }),
      m("sate-cak-man", 6, { name: "Es Teh Manis", desc: "Segar dan manis pas", price: 5000, type: "minuman", emoji: "🧋" }),
    ],
  },
  {
    slug: "segar-sari-juice",
    code: "B3",
    name: "Segar Sari Juice",
    tagline: "Jus buah segar & es campur",
    description:
      "Jus buah tanpa pengawet, smoothie, es campur, dan es teler. Penyegar wajib setelah makan pedas.",
    categories: ["Minuman", "Dessert"],
    emoji: "🥭",
    gradient: "from-pink-500 via-fuchsia-500 to-orange-400",
    accent: "#db2777",
    rating: 4.6,
    reviews: 268,
    prepTime: "5 mnt",
    menu: [
      m("segar-sari-juice", 1, { name: "Jus Alpukat", desc: "Alpukat mentega, susu cokelat", price: 15000, type: "minuman", emoji: "🥑", popular: true }),
      m("segar-sari-juice", 2, { name: "Jus Mangga", desc: "Mangga manalagi", price: 13000, type: "minuman", emoji: "🥭" }),
      m("segar-sari-juice", 3, { name: "Jus Buah Naga", desc: "Buah naga merah, tanpa gula", price: 13000, type: "minuman", emoji: "🐉" }),
      m("segar-sari-juice", 4, { name: "Es Teler Sultan", desc: "Alpukat, nangka, kelapa muda, susu", price: 18000, type: "minuman", emoji: "🍨", popular: true }),
      m("segar-sari-juice", 5, { name: "Es Campur", desc: "Cincau, kolang-kaling, sirup", price: 13000, type: "minuman", emoji: "🍧" }),
      m("segar-sari-juice", 6, { name: "Salad Buah", desc: "Buah segar, yogurt & keju", price: 17000, type: "makanan", emoji: "🍓" }),
    ],
  },
  {
    slug: "pentol-corner",
    code: "B4",
    name: "Pentol Corner",
    tagline: "Pentol, cilok, & seblak level dewa",
    description:
      "Surganya jajanan anak muda Jember: pentol bakar, cilok kuah, seblak, dan cireng isi.",
    categories: ["Jajanan"],
    emoji: "🧆",
    gradient: "from-violet-500 via-purple-500 to-pink-500",
    accent: "#7c3aed",
    rating: 4.5,
    reviews: 341,
    prepTime: "5–10 mnt",
    menu: [
      m("pentol-corner", 1, { name: "Pentol Bakar (10 tusuk)", desc: "Bumbu kecap pedas manis", price: 12000, type: "makanan", emoji: "🍡", popular: true }),
      m("pentol-corner", 2, { name: "Seblak Komplit", desc: "Kerupuk, makaroni, sosis, telur", price: 17000, type: "makanan", emoji: "🌶️", spicy: true, popular: true }),
      m("pentol-corner", 3, { name: "Cilok Kuah Kacang", desc: "Cilok kenyal, kuah kacang", price: 10000, type: "makanan", emoji: "🥣" }),
      m("pentol-corner", 4, { name: "Cireng Isi Ayam", desc: "Isi 5, saus rujak", price: 10000, type: "makanan", emoji: "🥟" }),
      m("pentol-corner", 5, { name: "Tahu Walik", desc: "Tahu isi aci, crispy", price: 10000, type: "makanan", emoji: "🧈" }),
      m("pentol-corner", 6, { name: "Es Milo Dino", desc: "Milo dingin + taburan milo", price: 12000, type: "minuman", emoji: "🍫" }),
    ],
  },
  {
    slug: "sweet-terrace",
    code: "B5",
    name: "Sweet Terrace",
    tagline: "Martabak, pancong, & dessert kekinian",
    description:
      "Martabak manis tebal dengan topping melimpah, kue pancong lumer, dan es krim goreng.",
    categories: ["Dessert", "Jajanan"],
    emoji: "🧇",
    gradient: "from-rose-400 via-pink-400 to-amber-300",
    accent: "#e11d48",
    rating: 4.7,
    reviews: 296,
    prepTime: "10–15 mnt",
    menu: [
      m("sweet-terrace", 1, { name: "Martabak Cokelat Keju", desc: "Martabak manis full topping", price: 35000, type: "makanan", emoji: "🥞", popular: true }),
      m("sweet-terrace", 2, { name: "Martabak Telur Spesial", desc: "3 telur bebek, daging cincang", price: 38000, type: "makanan", emoji: "🥚" }),
      m("sweet-terrace", 3, { name: "Kue Pancong Lumer", desc: "Isi 6, topping cokelat/matcha", price: 15000, type: "makanan", emoji: "🧇", popular: true }),
      m("sweet-terrace", 4, { name: "Es Krim Goreng", desc: "Vanila, saus cokelat", price: 14000, type: "makanan", emoji: "🍦" }),
      m("sweet-terrace", 5, { name: "Thai Tea", desc: "Thai tea original, boba", price: 13000, type: "minuman", emoji: "🧋" }),
    ],
  },
];

export const allCategories: StandCategory[] = [
  "Nusantara",
  "Seafood",
  "Mie & Bakso",
  "Ayam & Bebek",
  "Jajanan",
  "Dessert",
  "Minuman",
  "Kopi",
];

export const categoryEmoji: Record<StandCategory, string> = {
  Nusantara: "🍛",
  Seafood: "🦐",
  "Mie & Bakso": "🍜",
  "Ayam & Bebek": "🍗",
  Jajanan: "🧆",
  Dessert: "🍰",
  Minuman: "🥤",
  Kopi: "☕",
};

export function getStand(slug: string) {
  return stands.find((s) => s.slug === slug);
}

const itemIndex = new Map<string, { item: MenuItem; stand: Stand }>();
for (const stand of stands) {
  for (const item of stand.menu) itemIndex.set(item.id, { item, stand });
}

export function findItem(id: string) {
  return itemIndex.get(id);
}

export function popularItems(limit = 8) {
  return stands
    .flatMap((stand) =>
      stand.menu.filter((i) => i.popular).map((item) => ({ item, stand })),
    )
    .slice(0, limit);
}

export const totalMenuCount = stands.reduce((n, s) => n + s.menu.length, 0);

export function priceRange(stand: Stand) {
  const prices = stand.menu.map((i) => i.price);
  return { min: Math.min(...prices), max: Math.max(...prices) };
}
