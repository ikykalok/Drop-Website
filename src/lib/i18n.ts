export interface LocaleOption {
  code: string;
  label: string;
  nativeName: string;
  rtl?: boolean;
}

export const LOCALES: LocaleOption[] = [
  { code: "en", label: "EN", nativeName: "English" },
  { code: "zh", label: "ZH", nativeName: "简体中文" },
  { code: "ja", label: "JA", nativeName: "日本語" },
  { code: "es", label: "ES", nativeName: "Español" },
  { code: "fr", label: "FR", nativeName: "Français" },
  { code: "de", label: "DE", nativeName: "Deutsch" },
  { code: "hi", label: "HI", nativeName: "हिन्दी" },
  { code: "pt", label: "PT", nativeName: "Português" },
  { code: "ru", label: "RU", nativeName: "Русский" },
  { code: "te", label: "TE", nativeName: "తెలుగు" },
  { code: "ta", label: "TA", nativeName: "தமிழ்" },
  { code: "pl", label: "PL", nativeName: "Polski" },
  { code: "nl", label: "NL", nativeName: "Nederlands" },
  { code: "kn", label: "KN", nativeName: "ಕನ್ನಡ" },
  { code: "vi", label: "VI", nativeName: "Tiếng Việt" },
  { code: "id", label: "ID", nativeName: "Bahasa Indonesia" },
  { code: "ur", label: "UR", nativeName: "اردو", rtl: true },
  { code: "bho", label: "BHO", nativeName: "भोजपुरी" },
  { code: "mai", label: "MAI", nativeName: "मैथिली" },
  { code: "ko", label: "KO", nativeName: "한국어" },
  { code: "bn", label: "BN", nativeName: "বাংলা" },
  { code: "tr", label: "TR", nativeName: "Türkçe" },
  { code: "el", label: "EL", nativeName: "Ελληνικά" },
  { code: "ar", label: "AR", nativeName: "العربية", rtl: true },
];

export interface UIStrings {
  home: string;
  recent: string;
  favorites: string;
  tools: string;
  searchEverything: string;
  searchPlaceholder: string;
  dashboard: string;
  localBadge: string;
  heroEyebrow: string;
  heroTitle1: string;
  heroTitle2: string;
  heroHighlight: string;
  heroLead: string;
  heroSub: string;
  buyMeCoffee: string;
  contact: string;
  privacy: string;
  settings: string;
  dropAnything: string;
  dropSubtitle: string;
  chooseFile: string;
  paste: string;
  nothingLeaves: string;
  quickActions: string;
  recentFiles: string;
  yourTools: string;
  mostUsed: string;
  browseTools: string;
  privacyHeading1: string;
  privacyHeading2: string;
  privacyHighlight: string;
  howItWorks: string;
  runsInBrowser: string;
  browse: string;
  search: string;
}

const EN_STRINGS: UIStrings = {
  home: "Home",
  recent: "Recent",
  favorites: "Favorites",
  tools: "Tools",
  searchEverything: "Search everything",
  searchPlaceholder: "Search tools, categories, recent files…",
  dashboard: "Dashboard",
  localBadge: "Local",
  heroEyebrow: "DROP · runs 100% locally in your browser",
  heroTitle1: "Everything",
  heroTitle2: "you need.",
  heroHighlight: "Right in your",
  heroLead:
    "Images. PDFs. Data. Code. Files. All processed directly inside your browser, your files never leave this device.",
  heroSub:
    "548 free tools to edit photos, compress images, merge and sign PDFs, clean up data, format code and convert files. No sign-up, no install.",
  buyMeCoffee: "Buy me a coffee",
  contact: "Contact",
  privacy: "Privacy",
  settings: "Settings",
  dropAnything: "Drop anything",
  dropSubtitle: "We’ll figure out what it is.",
  chooseFile: "Choose file",
  paste: "Paste",
  nothingLeaves: "Nothing leaves this device",
  quickActions: "Quick actions",
  recentFiles: "Recent files",
  yourTools: "Your tools",
  mostUsed: "Most used",
  browseTools: "Browse 548 tools",
  privacyHeading1: "Your files are",
  privacyHeading2: "processed",
  privacyHighlight: "locally.",
  howItWorks: "How it works",
  runsInBrowser: "Runs in this browser · nothing uploaded",
  browse: "Browse",
  search: "Search",
};

const PARTIAL_TRANSLATIONS: Record<string, Partial<UIStrings>> = {
  zh: {
    home: "首页",
    recent: "最近",
    favorites: "收藏",
    tools: "工具",
    searchEverything: "搜索全部",
    searchPlaceholder: "搜索工具、分类、最近文件…",
    dashboard: "控制台",
    localBadge: "本地运行",
    heroTitle1: "你需要的",
    heroTitle2: "一切工具。",
    heroHighlight: "就在你的",
    dropAnything: "拖放任意文件",
    dropSubtitle: "我们会自动识别文件类型。",
    chooseFile: "选择文件",
    paste: "粘贴",
    nothingLeaves: "文件不会离开你的设备",
    quickActions: "快捷操作",
    recentFiles: "最近文件",
    yourTools: "我的工具",
    mostUsed: "最常使用",
    browseTools: "浏览 548 个工具",
    contact: "联系",
    privacy: "隐私",
    settings: "设置",
    buyMeCoffee: "请我喝咖啡",
  },
  ja: {
    home: "ホーム",
    recent: "最近",
    favorites: "お気に入り",
    tools: "ツール",
    searchEverything: "すべて検索",
    searchPlaceholder: "ツール、カテゴリ、最近のファイルを検索…",
    dashboard: "ダッシュボード",
    localBadge: "ローカル",
    dropAnything: "ファイルをドロップ",
    dropSubtitle: "種類を自動で判別します。",
    chooseFile: "ファイルを選択",
    paste: "貼り付け",
    nothingLeaves: "端末から外部へ送信されません",
    quickActions: "クイックアクション",
    recentFiles: "最近のファイル",
    yourTools: "あなたのツール",
    mostUsed: "よく使われるツール",
    browseTools: "548個のツールを見る",
    contact: "お問い合わせ",
    privacy: "プライバシー",
    settings: "設定",
  },
  es: {
    home: "Inicio",
    recent: "Recientes",
    favorites: "Favoritos",
    tools: "Herramientas",
    searchEverything: "Buscar todo",
    searchPlaceholder: "Buscar herramientas, categorías, archivos recientes…",
    dashboard: "Panel",
    localBadge: "Local",
    dropAnything: "Suelta cualquier archivo",
    dropSubtitle: "Detectaremos qué tipo es.",
    chooseFile: "Elegir archivo",
    paste: "Pegar",
    nothingLeaves: "Nada sale de este dispositivo",
    quickActions: "Acciones rápidas",
    recentFiles: "Archivos recientes",
    yourTools: "Tus herramientas",
    mostUsed: "Más usadas",
    browseTools: "Explorar 548 herramientas",
    contact: "Contacto",
    privacy: "Privacidad",
    settings: "Ajustes",
  },
  fr: {
    home: "Accueil",
    recent: "Récents",
    favorites: "Favoris",
    tools: "Outils",
    searchEverything: "Tout rechercher",
    searchPlaceholder: "Rechercher outils, catégories, fichiers récents…",
    dashboard: "Tableau de bord",
    localBadge: "Local",
    dropAnything: "Déposez n’importe quoi",
    dropSubtitle: "Nous identifierons le format.",
    chooseFile: "Choisir un fichier",
    paste: "Coller",
    nothingLeaves: "Rien ne quitte cet appareil",
    quickActions: "Actions rapides",
    recentFiles: "Fichiers récents",
    yourTools: "Vos outils",
    mostUsed: "Les plus utilisés",
    browseTools: "Parcourir 548 outils",
    contact: "Contact",
    privacy: "Confidentialité",
    settings: "Paramètres",
  },
  de: {
    home: "Start",
    recent: "Zuletzt",
    favorites: "Favoriten",
    tools: "Werkzeuge",
    searchEverything: "Alles durchsuchen",
    searchPlaceholder: "Tools, Kategorien, aktuelle Dateien suchen…",
    dashboard: "Übersicht",
    localBadge: "Lokal",
    dropAnything: "Beliebige Datei ablegen",
    dropSubtitle: "Wir erkennen das Format automatisch.",
    chooseFile: "Datei wählen",
    paste: "Einfügen",
    nothingLeaves: "Nichts verlässt dieses Gerät",
    quickActions: "Schnellaktionen",
    recentFiles: "Letzte Dateien",
    yourTools: "Deine Tools",
    mostUsed: "Meistgenutzt",
    browseTools: "548 Tools durchsuchen",
    contact: "Kontakt",
    privacy: "Datenschutz",
    settings: "Einstellungen",
  },
  hi: {
    home: "होम",
    recent: "हालिया",
    favorites: "पसंदीदा",
    tools: "टूल्स",
    searchEverything: "सब कुछ खोजें",
    searchPlaceholder: "टूल्स, श्रेणियाँ, हालिया फ़ाइलें खोजें…",
    dashboard: "डैशबोर्ड",
    localBadge: "लोकल",
    dropAnything: "कोई भी फ़ाइल छोड़ें",
    dropSubtitle: "हम खुद पहचान लेंगे कि यह क्या है।",
    chooseFile: "फ़ाइल चुनें",
    paste: "पेस्ट करें",
    nothingLeaves: "कुछ भी इस डिवाइस से बाहर नहीं जाता",
    quickActions: "त्वरित क्रियाएँ",
    recentFiles: "हाल की फ़ाइलें",
    yourTools: "आपके टूल्स",
    mostUsed: "सबसे ज़्यादा इस्तेमाल किए गए",
    browseTools: "548 टूल्स ब्राउज़ करें",
    contact: "संपर्क",
    privacy: "गोपनीयता",
    settings: "सेटिंग्स",
  },
  ar: {
    home: "الرئيسية",
    recent: "الأخيرة",
    favorites: "المفضلة",
    tools: "الأدوات",
    searchEverything: "ابحث في كل شيء",
    searchPlaceholder: "ابحث عن الأدوات والفئات والملفات الأخيرة…",
    dashboard: "لوحة التحكم",
    localBadge: "محلي",
    dropAnything: "أفلت أي ملف",
    dropSubtitle: "سنتعرف على نوعه تلقائياً.",
    chooseFile: "اختر ملفاً",
    paste: "لصق",
    nothingLeaves: "لا شيء يغادر هذا الجهاز",
    quickActions: "إجراءات سريعة",
    recentFiles: "الملفات الأخيرة",
    yourTools: "أدواتك",
    mostUsed: "الأكثر استخداماً",
    browseTools: "تصفح 548 أداة",
    contact: "اتصل بنا",
    privacy: "الخصوصية",
    settings: "الإعدادات",
  },
};

export function getStrings(locale: string): UIStrings {
  const overrides = PARTIAL_TRANSLATIONS[locale];
  if (!overrides) return EN_STRINGS;
  return { ...EN_STRINGS, ...overrides };
}

export function getLocaleOption(code: string): LocaleOption {
  return LOCALES.find((l) => l.code === code) ?? LOCALES[0];
}
