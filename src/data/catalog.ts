export type MenuCategory = 'coffee' | 'bakery' | 'breakfast' | 'roastery';
export type Language = 'en' | 'ar';
export type ThemeMode = 'ajda-light' | 'ajda-dark';

export interface MenuItem {
  id: string;
  cat: MenuCategory;
  price: number;
  tagEn: string;
  tagAr: string;
  nameEn: string;
  nameAr: string;
  descEn: string;
  descAr: string;
}

export interface BagEntry {
  id: string;
  qty: number;
}

export interface StoreMeta {
  name: string;
  nameAr: string;
  addressEn: string;
  addressAr: string;
  hoursEn: string;
  hoursAr: string;
  phoneDisplay: string;
  phoneRaw: string;
  whatsappBase: string;
  talabatUrl: string;
  rating: string;
  reviewCount: string;
  avgDeliveryMin: number;
  currencyEn: string;
  currencyAr: string;
  comboIds: string[];
  images: {
    heroSignature: string;
    storefrontNight: string;
    craftedTray: string;
    berryToast: string;
    roasteryBeans: string;
  };
}

export const STORE_META: StoreMeta = {
  name: 'AJDA Coffee & Bakery',
  nameAr: 'أجدا · قهوة ومخبز',
  addressEn: 'Petra Street, 300m past Thaqafa Circle, Irbid, Jordan',
  addressAr: 'شارع البتراء، بعد دوار الثقافة بـ ٣٠٠ م، إربد، الأردن',
  hoursEn: 'Open 24 Hours, Every Day',
  hoursAr: 'مفتوح ٢٤ ساعة يومياً',
  phoneDisplay: '07 9267 0595',
  phoneRaw: '962792670595',
  whatsappBase: 'https://wa.me/962792670595',
  talabatUrl: 'https://www.talabat.com/jordan/ajda-coffee-bakery',
  rating: '4.9',
  reviewCount: '6,481',
  avgDeliveryMin: 25,
  currencyEn: 'JOD',
  currencyAr: 'د.أ',
  comboIds: ['spanish-latte', 'melting-cake'],
  images: {
    heroSignature:
      'https://lh3.googleusercontent.com/aida/ALJJyrAoe4cWcADt77KffTV3jTfebfwW_guzbfQWAKgVHlcBCYTQqS9eD5oW0vJ5IqqVU2_q0nHNZXKDqwUzEvkbIcqW8sk-7SJkyW3ZcQkvDn_LrXfDSWApWFlk_nedMgGZgs0ctnkrwmnAjPz__i1COaPlXfyvGbiL4t6r3mZpAxfvhNN5i3oO5dG8SnI_Wim3FBeyamnQYAETAI1WiiP8GvDvYH68bD8dAidlcte_R0fWML_aDiNuWq2-j-tN',
    storefrontNight:
      'https://lh3.googleusercontent.com/aida/ALJJyrB0B5aXsh3ZiLcryARgujj8X3q01SCUex_Zknm4vH3Pfs7yvlTnwKyHrgHh7dbOeUrP18KG3uu4QRIWKhM_OjBRg4hWWl38DyPo1xrwcPKAGv9_MApBfULYBZBrb6IyGBmprKF4HwrT7UA4uSNm-kh3jf2nyS3Eq_0ukfHXB4t6SF1GVsYhnhXE7c_vmw8UUlVoBJiqv_9mhSGDroReDpbr76ujbBG9SPvlhjz8X60xa7BZQzGQ3AClS_Q',
    craftedTray:
      'https://lh3.googleusercontent.com/aida/ALJJyrAeb2QqZvOkCyPR3Ggr3FpbTeeqNgx38jlDz_rd2rHzdHHrrL0YyNmchQtqEagguTNDOUQyV47Fz0NZRP1DpnInkwcut8jGb2oMTWNDn8IcHtZ9aZKhzqperaltC71O5R0Ff_vl_aiN9k2bsmbMl0-GMXcnO5VJX7wUvVX0sV2pKUHa0fdSbr8gGnueBnibF0S0lgaOfeli4nsvBRMMouGRCv12eTtVtpBpv-brm5gcSHobKKBGzWYuKaQ',
    berryToast:
      'https://lh3.googleusercontent.com/aida/ALJJyrAonXyRQH4013wxnaKfuIHbcHVUNpV5wds3xCbPGvoM1dvYp45zQqFqQ0MNoWJP6J8fZKxYmWDBGE1LfW771Y6Nu-ZnZg40f1oJsracAl0irn6eY5qUIjxXWhiDvh_01njZHPFWdP2uTAuEjbgV9oJuzasbJ6DBSUUZdT935D93DLlZe1XHuIzZVZJCTS1zn7pF2I8a0Nk0Od2KfTHiNE7-TgRx0LthZxMSvpzvzqzqqSWP4qZ8jASgr50',
    roasteryBeans:
      'https://lh3.googleusercontent.com/aida/ALJJyrDA0bRpZIxALmTmX04wvpsVLugGTfRvr53n1NPpDJswYfLC7elvKldJCejyMCku3Pc68gvepyMB5XVrt_PW3CHsxzX2crCq-0xGNNytScQcJlL2Q_pY0kLXS0a1H3xbhF1TASDIWn8XqcoN8bfLFaoaKtchwhTh8qAiuOtmewi4ZoxN-MHOiz8_BJgSgKbF7TEH-hmydRhwH6aXM6088v4-b_C7Z2v4bIawiFVf0VUfk53q0xPoTVOcHfuS',
  },
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'spanish-latte',
    cat: 'coffee',
    price: 3.75,
    tagEn: 'Best Seller',
    tagAr: 'الأكثر طلباً',
    nameEn: 'Iced Spanish Latte',
    nameAr: 'سبانش لاتيه مثلج',
    descEn: 'Double espresso, chilled milk, and caramelized condensed milk.',
    descAr: 'إسبريسو مزدوج مع حليب بارد وحليب مكثف محلى.',
  },
  {
    id: 'v60',
    cat: 'coffee',
    price: 3.0,
    tagEn: 'Precision Brew',
    tagAr: 'تقطير يدوي',
    nameEn: 'V60 Pour-Over',
    nameAr: 'قهوة مقطرة V60',
    descEn: 'Weighed, timed, and hand-poured from AJDA Roastery single origins.',
    descAr: 'محضرة بدقة من محاصيل محمصة أجدا المختصة.',
  },
  {
    id: 'toffee-crunch',
    cat: 'coffee',
    price: 4.5,
    tagEn: 'Signature',
    tagAr: 'سيجنتشر',
    nameEn: 'Toffee Crunch Latte',
    nameAr: 'توفي كرانش لاتيه',
    descEn: 'Velvety espresso with butter-toffee syrup and crisp caramel crunch.',
    descAr: 'إسبريسو ناعم مع شراب التوفي وقطع الكراميل المقرمشة.',
  },
  {
    id: 'hot-choc',
    cat: 'coffee',
    price: 3.0,
    tagEn: '24/7 Favorite',
    tagAr: 'مفضل ٢٤/٧',
    nameEn: 'Classic Hot Chocolate',
    nameAr: 'هوت شوكليت كلاسيك',
    descEn: 'Rich Belgian cocoa steamed to a velvety finish in our signature cup.',
    descAr: 'كاكاو فاخر مع حليب مبخر في كوب أجدا.',
  },
  {
    id: 'iced-matcha',
    cat: 'coffee',
    price: 4.0,
    tagEn: 'Fresh',
    tagAr: 'منعش',
    nameEn: 'Iced Coconut Matcha',
    nameAr: 'ماتشا مثلجة بجوز الهند',
    descEn: 'Japanese ceremonial matcha layered over chilled coconut cream.',
    descAr: 'ماتشا يابانية فاخرة مع رغوة جوز الهند الباردة.',
  },
  {
    id: 'rose-latte',
    cat: 'coffee',
    price: 3.5,
    tagEn: 'Floral',
    tagAr: 'نكهة الورد',
    nameEn: 'Iced Rose Latte',
    nameAr: 'روز لاتيه مثلج',
    descEn: 'Smooth espresso balanced with delicate Damask rose essence.',
    descAr: 'إسبريسو متوازن مع لمسة عطرية من الورد الدمشقي.',
  },
  {
    id: 'melting-cake',
    cat: 'bakery',
    price: 5.5,
    tagEn: '#1 Dessert',
    tagAr: 'الحلوى #١',
    nameEn: 'Chocolate Melting Cake',
    nameAr: 'كيكة الشوكولاتة الذائبة',
    descEn: 'Warm sponge with a molten center drenched in hot milk-chocolate sauce.',
    descAr: 'كيكة دافئة بقلب ذائب مغطاة بصلصة الشوكولاتة الساخنة.',
  },
  {
    id: 'cheese-borek',
    cat: 'bakery',
    price: 3.5,
    tagEn: 'Baked Warm',
    tagAr: 'تخبز طازجة',
    nameEn: 'Crispy Cheese Börek',
    nameAr: 'بوريك الجبنة المقرمش',
    descEn: 'Golden flaky pastry layers filled with melted white cheese and herbs.',
    descAr: 'رقائق ذهبية مقرمشة محشوة بالجبنة الذائبة والأعشاب.',
  },
  {
    id: 'crunchy-cookies',
    cat: 'bakery',
    price: 6.0,
    tagEn: 'Share Box',
    tagAr: 'بوكس مشاركة',
    nameEn: 'Crunchy Cookies Box',
    nameAr: 'بوكس كوكيز مقرمش',
    descEn: 'Crisp rice flakes, milk chocolate drizzle, and soft-center cookie bites.',
    descAr: 'رقائق مقرمشة مع شوكولاتة الحليب وقطع الكوكيز.',
  },
  {
    id: 'berry-toast',
    cat: 'breakfast',
    price: 5.5,
    tagEn: 'Morning Hit',
    tagAr: 'فطور مميز',
    nameEn: 'Berry Brioche French Toast',
    nameAr: 'فرنش توست بالتوت',
    descEn: 'Thick toasted brioche topped with whipped cream, berries, and mint.',
    descAr: 'بريوش محمص مع كريمة مخفوقة وتوت طازج ونعناع.',
  },
  {
    id: 'granola-bowl',
    cat: 'breakfast',
    price: 4.5,
    tagEn: 'Healthy',
    tagAr: 'صحي',
    nameEn: 'Berry & Chia Granola Bowl',
    nameAr: 'وعاء جرانولا بالتوت',
    descEn: 'Crunchy house granola, sliced banana, strawberries, blueberries, and chia.',
    descAr: 'جرانولا محمصة مع الموز والفراولة والتوت وبذور الشيا.',
  },
  {
    id: 'tuna-brioche',
    cat: 'breakfast',
    price: 4.0,
    tagEn: 'Savory',
    tagAr: 'مالح',
    nameEn: 'Tuna Brioche Sandwich',
    nameAr: 'ساندويتش تونة بريوش',
    descEn: 'Toasted soft brioche filled with creamy herb-seasoned tuna.',
    descAr: 'خبز بريوش طري محمص محشو بخلطة التونة والأعشاب.',
  },
  {
    id: 'roast-house',
    cat: 'roastery',
    price: 8.5,
    tagEn: '250g Bag',
    tagAr: '٢٥٠ غرام',
    nameEn: 'AJDA House Espresso Blend',
    nameAr: 'خلطة أجدا للإسبريسو',
    descEn: 'Roasted in Irbid. Notes of dark chocolate, roasted hazelnut, and caramel.',
    descAr: 'محمصة في إربد بنكهات الشوكولاتة الداكنة والبندق.',
  },
  {
    id: 'roast-ethiopia',
    cat: 'roastery',
    price: 10.0,
    tagEn: '250g Bag',
    tagAr: '٢٥٠ غرام',
    nameEn: 'Ethiopia Guji Filter Roast',
    nameAr: 'قهوة إثيوبيا جوجي فلتر',
    descEn: 'Bright floral & stone-fruit profile roasted specifically for V60 and Chemex.',
    descAr: 'تحميص خفيف بنكهات الفواكه والزهور لقهوة V60.',
  },
];

export const INITIAL_BAG: BagEntry[] = [
  { id: 'spanish-latte', qty: 1 },
  { id: 'melting-cake', qty: 1 },
];

export const CATEGORY_IDS: MenuCategory[] = ['coffee', 'bakery', 'breakfast', 'roastery'];
