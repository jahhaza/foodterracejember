/**
 * Foto dummy dari Pexels (bebas dipakai, lisensi Pexels: https://www.pexels.com/license/).
 * Ganti dengan foto asli Food Terrace lewat panel admin (/admin) atau ubah di sini.
 */
export const px = (id: number, w = 900) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const IMG = {
  // Suasana & venue
  terraceLights: 17813247,
  terraceWicker: 18823964,
  terraceWicker2: 18823968,
  outdoorTables: 36890763,
  foodCourt: 3570077,
  nightStreet: 36473271,
  nightMarket: 30393392,
  nightMarket2: 32223212,
  stallCook: 1359304,
  cafeNight: 30769678,
  dinnerParty: 20281151,
  patioRed: 802577,
  // Makanan
  bakso: 15946048,
  sateSkewer: 37095165,
  sateIcedTea: 37076559,
  nasiGorengSate: 30604609,
  indoSpread: 11873900,
  nasiPadang: 37081081,
  geprek1: 37320398,
  geprek2: 37320399,
  nasiSayur: 37320410,
  geprekMie: 28041439,
  mieAyam: 7926171,
  noodleSoup: 30392957,
  noodleBowl: 5338137,
  mieGoreng: 13425808,
  shrimpSpicy: 17198860,
  shrimpRice: 11513596,
  seafoodChili: 1998920,
  shrimpIce: 16741151,
  seafoodGrill: 1998921,
  greenRiceShrimp: 15059054,
  curryPan: 14537690,
  fishGrill: 28446446,
  fishHerb: 37534677,
  fishMackerel: 8956671,
  tofuBamboo: 3967347,
  tofuSambal: 33356138,
  streetTegal: 31694686,
  snackMarket: 10811250,
  fries: 4109234,
  toastCheese: 4559174,
  pancakeStack: 5377561,
  pancakeSugar: 14335957,
  // Minuman & dessert
  icedLatte: 11136849,
  coffeeGlass: 10738363,
  coffeeWine: 20220698,
  latteCream: 7487389,
  icedCoffee2: 11999308,
  matcha: 32695045,
  matchaTable: 36517077,
  mangoShake: 8813997,
  lemonJar: 14930475,
  mangoSmoothie: 31012761,
  iceCreamChoco: 2846337,
  dessertBowl: 19396429,
  mangoIce: 18237485,
} as const;

export const img = (key: keyof typeof IMG, w?: number) => px(IMG[key], w);
