const pexels = (id, w = 700, h = 875) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}&fit=crop`;

export const IMAGES = {
  hero: pexels(18035545, 820, 1025),
  menTux: pexels(37263542),
  menSlim: pexels(27691960),
  menParty: pexels(935966),
  womenTux: pexels(14535981),
  womenSuit: pexels(6140122),
  womenGown: pexels(33666325),
  womenGown2: pexels(9942927),
  boyTux: pexels(36909815),
  girlDress: pexels(33438712),
  kidsPair: pexels(19418969),
  atelier: pexels(6766382, 800, 1000),
  mannequin: pexels(6765655),
};

export const BRAND = {
  name: "دوخت‌آوا",
  latin: "DOKHTAVA",
  tagline: "آوای دوخت، زیبایی ماندگار",
  since: "۱۳۸۵",
  initial: "د",
};

export const NAV = [
  { label: "صفحه اصلی", href: "#home" },
  { label: "درباره ما", href: "#about" },
  { label: "محصولات", href: "#collections" },
  { label: "خدمات ما", href: "#services" },
  { label: "تماس با ما", href: "#contact" },
];

export const CONTACT = {
  phoneDisplay: "+93 78 123 4567",
  phoneHref: "+93781234567",
  whatsapp:
    "https://wa.me/93781234567?text=%D8%B3%D9%84%D8%A7%D9%85%D8%8C%20%D8%AF%D8%B1%20%D9%85%D9%88%D8%B1%D8%AF%20%D8%B3%D9%81%D8%A7%D8%B1%D8%B4%20%D8%AA%DA%A9%D8%B3%20%D8%B3%D8%A4%D8%A7%D9%84%20%D8%AF%D8%A7%D8%B4%D8%AA%D9%85.",
  email: "info@dokhtava.af",
  address: "کابل، شهرنو، سرک ۱۵، مقابل پارک شهرنو",
  city: "کابل، افغانستان",
  hours: "شنبه تا پنجشنبه، ۹:۰۰ صبح تا ۷:۰۰ شام",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Dokhtava+Kabul+Afghanistan",
  socials: [
    { label: "اینستاگرام", href: "https://instagram.com", icon: "instagram" },
    { label: "فیسبوک", href: "https://facebook.com", icon: "facebook" },
    { label: "تلگرام", href: "https://telegram.org", icon: "telegram" },
    { label: "واتس‌اپ", href: "https://wa.me/93781234567", icon: "whatsapp" },
  ],
};

export const STATS = [
  { value: "۱۸+", label: "سال تجربه" },
  { value: "۵٬۰۰۰+", label: "مشتری راضی" },
  { value: "۲٬۵۰۰+", label: "تکس دوخته‌شده" },
  { value: "۹۸٪", label: "رضایت مشتریان" },
];

export const CATEGORIES = [
  { id: "all", label: "همه محصولات" },
  { id: "men", label: "تکس مردانه" },
  { id: "women", label: "تکس زنانه" },
  { id: "kids", label: "تکس کودکان" },
  { id: "party", label: "لباس مجلسی و پارتی" },
];

export const PRODUCTS = [
  {
    id: "men-classic",
    name: "تکس مردانه «کلاسیک»",
    category: "men",
    price: 8500,
    oldPrice: 9900,
    tag: "پرفروش",
    rating: 4.9,
    reviews: 64,
    image: IMAGES.menTux,
    position: "center",
    sizes: ["S", "M", "L", "XL", "XXL"],
    desc: "تکس کلاسیک مردانه با پارچه‌ی مشکی مات، یقه‌ی ساتن و پاپیون هماهنگ؛ انتخابی بی‌نقص برای عروسی و مراسم رسمی.",
  },
  {
    id: "men-slim",
    name: "تکس اسلیم «شب»",
    category: "men",
    price: 7900,
    oldPrice: 8900,
    tag: "مجموعه جدید",
    rating: 4.8,
    reviews: 41,
    image: IMAGES.menSlim,
    position: "center",
    sizes: ["S", "M", "L", "XL"],
    desc: "تکس اسلیم‌فیت با دوخت دقیق و پارچه‌ی سبک؛ برای کسانی که ظاهری مدرن و شیک برای مهمانی می‌خواهند.",
  },
  {
    id: "women-tux",
    name: "تکس زنانه «پرل»",
    category: "women",
    price: 7200,
    oldPrice: 8400,
    tag: "پرفروش",
    rating: 4.9,
    reviews: 38,
    image: IMAGES.womenTux,
    position: "center",
    sizes: ["XS", "S", "M", "L", "XL"],
    desc: "تکس زنانه با کت و شلوار هماهنگ و پاپیون؛ ترکیبی جسورانه از ظرافت و قدرت برای مهمانی‌های خاص.",
  },
  {
    id: "women-suit",
    name: "کت‌وشلوار زنانه «مینیمال»",
    category: "women",
    price: 6400,
    oldPrice: null,
    tag: "دوخت سفارشی",
    rating: 4.7,
    reviews: 29,
    image: IMAGES.womenSuit,
    position: "center",
    sizes: ["S", "M", "L", "XL"],
    desc: "کت‌وشلوار زنانه با برش مدرن و پارچه‌ی باکیفیت؛ مناسب محیط کار، مراسم و استایل روزمره‌ی رسمی.",
  },
  {
    id: "boy-tux",
    name: "تکس پسرانه «شهزاده»",
    category: "kids",
    price: 3200,
    oldPrice: 3800,
    tag: "پرفروش",
    rating: 4.9,
    reviews: 22,
    image: IMAGES.boyTux,
    position: "center",
    sizes: ["۲ سال", "۴ سال", "۶ سال", "۸ سال", "۱۰ سال", "۱۲ سال"],
    desc: "تکس پسرانه با پاپیون و دوخت راحت؛ کوچک‌ترین مهمان‌ها هم می‌توانند شیک و رسمی باشند.",
  },
  {
    id: "girl-dress",
    name: "لباس مجلسی دخترانه «پرنسس»",
    category: "kids",
    price: 2800,
    oldPrice: 3300,
    tag: "تخفیف",
    rating: 4.8,
    reviews: 19,
    image: IMAGES.girlDress,
    position: "center",
    sizes: ["۲ سال", "۴ سال", "۶ سال", "۸ سال", "۱۰ سال"],
    desc: "لباس مجلسی دخترانه با پارچه‌ی نرم و تور ظریف؛ برای جشن‌ها، تولد و مهمانی‌های خانوادگی.",
  },
  {
    id: "kids-pair",
    name: "ست خواهر و برادری «جشن»",
    category: "kids",
    price: 5900,
    oldPrice: 6900,
    tag: "ست ویژه",
    rating: 4.9,
    reviews: 15,
    image: IMAGES.kidsPair,
    position: "center",
    sizes: ["۲-۴ سال", "۴-۶ سال", "۶-۸ سال", "۸-۱۰ سال"],
    desc: "ست هماهنگ پسرانه و دخترانه برای عروسی و مجالس خانوادگی؛ هماهنگی کامل برای لحظه‌های به‌یادماندنی.",
  },
  {
    id: "women-gown",
    name: "لباس شب زنانه «شقایق»",
    category: "party",
    price: 9200,
    oldPrice: 11000,
    tag: "پرفروش",
    rating: 4.9,
    reviews: 47,
    image: IMAGES.womenGown,
    position: "center",
    sizes: ["XS", "S", "M", "L", "XL"],
    desc: "لباس شب بلند و مجلسی با پارچه‌ی درخشان و برش زیبا؛ درخشش شما در هر مهمانی و مراسم.",
  },
  {
    id: "men-party",
    name: "کت مجلسی مردانه «شب طلایی»",
    category: "party",
    price: 6900,
    oldPrice: null,
    tag: "مجموعه جدید",
    rating: 4.8,
    reviews: 33,
    image: IMAGES.menParty,
    position: "center",
    sizes: ["S", "M", "L", "XL", "XXL"],
    desc: "کت و شلوار مجلسی مردانه با رنگ‌بندی خاص و دوخت مدرن؛ برای مهمانی‌های شبانه و مراسم خاص.",
  },
];

export const SERVICES = [
  {
    icon: "scissors",
    title: "دوخت تکس اختصاصی",
    desc: "تکس مردانه، زنانه و کودکانه با اندازه‌های دقیق و پارچه‌ی انتخابی شما.",
  },
  {
    icon: "building",
    title: "تکس سازمانی و یونیفورم",
    desc: "دوخت یکدست کت‌وشلوار و یونیفورم برای شرکت‌ها، مکاتب و مراسم.",
  },
  {
    icon: "sparkles",
    title: "مشاوره استایل رسمی",
    desc: "کمک در انتخاب مدل، رنگ، پارچه و اکسسوری متناسب با اندام و مناسبت شما.",
  },
  {
    icon: "needle",
    title: "پاپیون و اکسسوری",
    desc: "پاپیون، کراوات و جلیقه‌ی هماهنگ با تکس شما؛ با پارچه و دوخت یکسان.",
  },
  {
    icon: "ruler",
    title: "اصلاح و پرو",
    desc: "تغییر سایز، پرو رایگان و تنظیم نهایی برای تن‌خور بی‌نقص.",
  },
  {
    icon: "truck",
    title: "ارسال به ولایات",
    desc: "تحویل مطمئن سفارش‌ها به کابل و تمام ولایات افغانستان در کوتاه‌ترین زمان.",
  },
];

export const STEPS = [
  {
    title: "انتخاب مدل و پارچه",
    desc: "از میان تکس‌ها، لباس‌های شب و پارچه‌های متنوع، بهترین گزینه را با مشورت ما انتخاب کنید.",
  },
  {
    title: "اندازه‌گیری دقیق",
    desc: "اندازه‌های شما با دقت ثبت می‌شود تا تکس، دقیقاً متناسب با اندام‌تان دوخته شود.",
  },
  {
    title: "دوخت و پرداخت نهایی",
    desc: "خیاطان مجرب ما تکس را می‌دوزند و جزئیات نهایی را با دقت پرداخت می‌کنند.",
  },
  {
    title: "پرو و تحویل",
    desc: "پرو نهایی انجام و در صورت نیاز اصلاح می‌شود؛ سپس آماده‌ی درخشیدن شماست.",
  },
];

export const TESTIMONIALS = [
  {
    name: "فرزانه احمدی",
    role: "تکس زنانه — کابل",
    initials: "ف‌ا",
    quote:
      `تکس زنانه‌ی مراسمم را از ${BRAND.name} سفارش دادم و فراتر از انتظارم بود. دوخت دقیق، پارچه‌ی عالی و برخورد بسیار صمیمی؛ آن شب واقعاً خاص بود.`,
  },
  {
    name: "احمد رشاد",
    role: "سفارش سازمانی — هرات",
    initials: "ا‌ر",
    quote:
      "برای تیم‌مان ۶۰ دست کت‌وشلوار سفارش دادیم. کیفیت پارچه و یکدستی دوخت عالی بود و در زمان مقرر تحویل داده شد. همکاری حرفه‌ای و قابل اعتماد.",
  },
  {
    name: "شمیله نوری",
    role: "ست کودکانه — کابل",
    initials: "ش‌ن",
    quote:
      "برای پسرم تکس و برای دخترم لباس مجلسی گرفتم. هر دو عالی بودند و بچه‌ها خیلی راحت بودند. حتماً برای مراسم بعدی هم همین‌جا می‌آیم.",
  },
  {
    name: "محمد یوسف",
    role: "تکس مردانه — مزار شریف",
    initials: "م‌ی",
    quote:
      "تکسم را به مزار شریف فرستادند و سالم و به‌موقع رسید. پارچه‌اش خیلی باکیفیت بود و دوختش هم بی‌نظیر. قطعاً دوباره سفارش می‌دهم.",
  },
];

export const FEATURES = [
  "پارچه‌های وارداتی و باکیفیت",
  "دوخت اسلیم، کلاسیک و سفارشی",
  "پاپیون و اکسسوری هماهنگ",
  "پرو و اصلاح رایگان",
];
