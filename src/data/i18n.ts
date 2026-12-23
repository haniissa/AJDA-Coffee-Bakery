import type { Language, MenuCategory } from './catalog.ts';

export interface CopyDictionary {
  brandName: string;
  navStory: string;
  navMenu: string;
  navRoastery: string;
  navVisit: string;
  bagBtn: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  ctaTalabat: string;
  ctaBuildOrder: string;
  heroCardTag: string;
  heroCardTitle: string;
  heroCardTitleShort: string;
  heroSideTag: string;
  heroSideTitle: string;
  heroSideBody: string;
  statHours: string;
  statDelivery: string;
  storyEyebrow: string;
  storyTitle: string;
  storyCopy: string;
  storyCard1Title: string;
  storyCard1Body: string;
  storyCard2Title: string;
  storyCard2Body: string;
  storyCard3Title: string;
  storyCard3Body: string;
  menuEyebrow: string;
  menuTitle: string;
  tabs: Record<MenuCategory, string>;
  tabsShort: Record<MenuCategory, string>;
  roasteryEyebrow: string;
  roasteryTitle: string;
  roasteryBody: string;
  roasteryBtn: string;
  footerBrand: string;
  footerAddress: string;
  footerHoursTitle: string;
  footerHours: string;
  footerNote: string;
  sendWhatsapp: string;
  sendWhatsappShort: string;
  drawerTitle: string;
  drawerTotal: string;
  drawerEmpty: string;
  drawerNoteLabel: string;
  drawerNotePlaceholder: string;
  drawerClear: string;
  drawerClose: string;
  drawerRemove: string;
  addBtn: string;
  addBtnShort: string;
  currency: string;
  itemWord: string;
  itemsWord: string;
  addedToast: string;
  comboAddedToast: string;
  clearedToast: string;
  switchLangLabel: string;
  switchThemeLight: string;
  switchThemeDark: string;
  deliverySummaryNote: string;
  estimatedEtaLabel: string;
  estimatedEtaValue: string;
  openBagLabel: string;
}

export const I18N: Record<Language, CopyDictionary> = {
  en: {
    brandName: 'AJDA Coffee & Bakery',
    navStory: 'Our Story',
    navMenu: 'Order Menu',
    navRoastery: 'Roastery',
    navVisit: 'Visit 24/7',
    bagBtn: 'Order Bag',
    heroEyebrow: 'Open 24/7 · Petra Street, Irbid',
    heroTitle: "Irbid's 24/7 Coffee & Bakery, Delivered Warm.",
    heroSubtitle:
      'Specialty V60 pours, iced Spanish lattes, and molten chocolate cakes baked fresh around the clock. Order in seconds via Talabat or WhatsApp.',
    ctaTalabat: 'Order on Talabat',
    ctaBuildOrder: 'Build Order',
    heroCardTag: 'Most Ordered Combo',
    heroCardTitle: 'Iced Spanish Latte + Melting Cake',
    heroCardTitleShort: 'Spanish Latte + Melting Cake',
    heroSideTag: 'Irbid · Petra Street',
    heroSideTitle: 'Never Closes. 24/7.',
    heroSideBody: 'Average 25-minute delivery across Irbid, day or 3:00 AM.',
    statHours: 'Open Always',
    statDelivery: 'Avg. Delivery',
    storyEyebrow: 'Est. 2022 · Petra Street',
    storyTitle: "Irbid's Living Room, Day & Night",
    storyCopy:
      'The same faces kept walking back in — that gave us "The Returning Visitor". Whether it\'s 8:00 AM breakfast or 3:00 AM study coffee, our kitchen is open.',
    storyCard1Title: 'Open 24 Hours, Every Day',
    storyCard1Body:
      'Late-night cravings, early commutes, and live music evenings on our Petra Street terrace.',
    storyCard2Title: 'Crafted to Order',
    storyCard2Body:
      'Every V60 is weighed and timed; every Chocolate Melting Cake leaves warm with rich cocoa sauce.',
    storyCard3Title: 'Bakery & Breakfast Plates',
    storyCard3Body:
      'Flaky Cheese Börek, berry brioche French toast, and crisp granola bowls packed fresh for delivery.',
    menuEyebrow: 'Fast Delivery · Irbid',
    menuTitle: 'Build Your Order',
    tabs: {
      coffee: 'Coffee & Iced',
      bakery: 'Bakery & Cakes',
      breakfast: 'Breakfast',
      roastery: 'Roastery',
    },
    tabsShort: {
      coffee: 'Coffee',
      bakery: 'Bakery',
      breakfast: 'Breakfast',
      roastery: 'Roastery',
    },
    roasteryEyebrow: 'AJDA Roastery · Freshly Roasted',
    roasteryTitle: 'Bring AJDA Home: Whole Beans & Gift Boxes',
    roasteryBody:
      'Small-batch espresso and filter roasts from our own Irbid roastery. Ground to your brewer—V60, espresso, or Turkish—and delivered to your door.',
    roasteryBtn: 'Add House Blend · 8.50 JOD',
    footerBrand: 'AJDA Coffee & Bakery',
    footerAddress: 'Petra Street, 300m past Thaqafa Circle, Irbid, Jordan',
    footerHoursTitle: 'Hours & Phone',
    footerHours: 'Open 24 Hours, Every Day · 07 9267 0595',
    footerNote: 'The Returning Visitor · Est. 2022 in Irbid',
    sendWhatsapp: 'Send WhatsApp Order',
    sendWhatsappShort: 'WhatsApp',
    drawerTitle: 'Your AJDA Bag',
    drawerTotal: 'Total',
    drawerEmpty: 'Your order bag is empty. Add coffee, cakes, or freshly roasted beans.',
    drawerNoteLabel: 'Delivery area or note (optional)',
    drawerNotePlaceholder: 'e.g. University Street, ring doorbell, less ice',
    drawerClear: 'Clear bag',
    drawerClose: 'Close order bag',
    drawerRemove: 'Remove item',
    addBtn: 'Add to Bag',
    addBtnShort: 'Add',
    currency: 'JOD',
    itemWord: 'item',
    itemsWord: 'items',
    addedToast: 'Added to your bag',
    comboAddedToast: 'Added signature combo to your bag',
    clearedToast: 'Order bag cleared',
    switchLangLabel: 'العربية',
    switchThemeLight: 'Light',
    switchThemeDark: 'Dark',
    deliverySummaryNote: 'Pay cash or card on delivery across Irbid.',
    estimatedEtaLabel: 'Estimated delivery',
    estimatedEtaValue: '25 min',
    openBagLabel: 'Open bag',
  },
  ar: {
    brandName: 'أجدا · قهوة ومخبز',
    navStory: 'قصتنا',
    navMenu: 'القائمة',
    navRoastery: 'المحمصة',
    navVisit: 'زيارتنا ٢٤/٧',
    bagBtn: 'سلة الطلب',
    heroEyebrow: 'مفتوح ٢٤/٧ · شارع البتراء، إربد',
    heroTitle: 'قهوة ومخبوزات أجدا على مدار الساعة، تصلك دافئة.',
    heroSubtitle:
      'قهوة V60 مختصة، سبانش لاتيه مثلج، وكيكة الشوكولاتة الذائبة طازجة طوال اليوم والليل. اطلب الآن عبر طلبات أو واتساب.',
    ctaTalabat: 'اطلب عبر طلبات',
    ctaBuildOrder: 'جهّز طلبك',
    heroCardTag: 'الأكثر طلباً',
    heroCardTitle: 'سبانش لاتيه + كيكة الشوكولاتة الذائبة',
    heroCardTitleShort: 'سبانش لاتيه + كيكة الشوكولاتة',
    heroSideTag: 'إربد · شارع البتراء',
    heroSideTitle: 'مفتوح دائماً ٢٤/٧',
    heroSideBody: 'متوسط التوصيل ٢٥ دقيقة في إربد نهاراً أو ٣ فجراً.',
    statHours: 'مفتوح دائماً',
    statDelivery: 'متوسط التوصيل',
    storyEyebrow: 'تأسس ٢٠٢٢ · شارع البتراء',
    storyTitle: 'غرفة معيشة إربد، ليلاً ونهاراً',
    storyCopy:
      'نفس الوجوه تعود إلينا كل يوم — ومن هنا جاء اسمنا "الزائر العائد". فطور الصباح أو قهوة الثالثة فجراً، بابنا لا يُغلق.',
    storyCard1Title: 'مفتوح ٢٤ ساعة يومياً',
    storyCard1Body:
      'طلبات منتصف الليل، قهوة الصباح الباكر، وأمسيات الموسيقى الحية في شارع البتراء.',
    storyCard2Title: 'محضرة حسب الطلب',
    storyCard2Body:
      'كل كوب V60 يُوزن ويُقطر بدقة، وكيكة الشوكولاتة تصلك دافئة بصلصة الكاكاو الغنية.',
    storyCard3Title: 'مخبوزات وأطباق فطور',
    storyCard3Body:
      'بوريك الجبنة المقرمش، فرنش توست بالتوت، وأطباق الجرانولا الطازجة للتوصيل.',
    menuEyebrow: 'توصيل سريع · إربد',
    menuTitle: 'اختر طلبك',
    tabs: {
      coffee: 'قهوة ومشروبات',
      bakery: 'مخبوزات وحلويات',
      breakfast: 'الفطور',
      roastery: 'المحمصة',
    },
    tabsShort: {
      coffee: 'قهوة',
      bakery: 'مخبوزات',
      breakfast: 'فطور',
      roastery: 'محمصة',
    },
    roasteryEyebrow: 'محمصة أجدا · تحميص طازج',
    roasteryTitle: 'قهوة أجدا في منزلك: حبوب كاملة وبوكسات هدايا',
    roasteryBody:
      'تحميص خاص للإسبريسو والفلتر من محمصتنا في إربد. نطحنها حسب طريقتك المفضلة وتصلك لباب بيتك.',
    roasteryBtn: 'أضف خلطة أجدا · 8.50 د.أ',
    footerBrand: 'أجدا · قهوة ومخبز',
    footerAddress: 'شارع البتراء، بعد دوار الثقافة بـ ٣٠٠ م، إربد، الأردن',
    footerHoursTitle: 'ساعات العمل والهاتف',
    footerHours: 'مفتوح ٢٤ ساعة يومياً · 07 9267 0595',
    footerNote: 'الزائر العائد · تأسس ٢٠٢٢ في إربد',
    sendWhatsapp: 'أرسل الطلب عبر واتساب',
    sendWhatsappShort: 'واتساب',
    drawerTitle: 'سلة طلبات أجدا',
    drawerTotal: 'المجموع',
    drawerEmpty: 'سلتك فارغة حالياً. أضف القهوة أو الحلويات أو حبوب القهوة المحمصة.',
    drawerNoteLabel: 'منطقة التوصيل أو ملاحظة (اختياري)',
    drawerNotePlaceholder: 'مثال: شارع الجامعة، ثلج أقل، الاتصال عند الوصول',
    drawerClear: 'تفريغ السلة',
    drawerClose: 'إغلاق سلة الطلب',
    drawerRemove: 'حذف الصنف',
    addBtn: 'أضف للسلة',
    addBtnShort: 'أضف',
    currency: 'د.أ',
    itemWord: 'صنف',
    itemsWord: 'أصناف',
    addedToast: 'تمت الإضافة إلى السلة',
    comboAddedToast: 'تمت إضافة العرض الأكثر طلباً للسلة',
    clearedToast: 'تم تفريغ السلة',
    switchLangLabel: 'English',
    switchThemeLight: 'فاتح',
    switchThemeDark: 'داكن',
    deliverySummaryNote: 'الدفع نقداً أو بالبطاقة عند الاستلام داخل إربد.',
    estimatedEtaLabel: 'وقت التوصيل المتوقع',
    estimatedEtaValue: '٢٥ دقيقة',
    openBagLabel: 'عرض السلة',
  },
};
