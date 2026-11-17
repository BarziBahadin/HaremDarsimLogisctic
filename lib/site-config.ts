import type { Locale } from "./locales";
export type CompanyIdentity = {
  displayName: string;
  legalName: string | null;
  logo: { src: string; alt: string; width: number; height: number } | null;
  email: string | null;
  phones: { iraq: string | null; turkiye: string | null };
  whatsapp: string | null;
  address: string | null;
  establishedYear: number;
  registrationLocation: string;
  taxId: string;
};
export type WorkPhoto = {
  id: string;
  title: string;
  category: string;
  src: string | null;
  illustrative?: boolean;
  position?: string;
  width?: number;
  height?: number;
  alt: string;
  caption: string;
  translations: Record<
    "ar" | "tr",
    { title: string; category: string; alt: string; caption: string }
  >;
};
export type LocalizedPhoto = Omit<WorkPhoto, "translations">;

// Only add confirmed company details. Null contacts never become active links.
export const company: CompanyIdentity = {
  displayName: "Harem Darsim Logistics",
  legalName: "HAREM DARSIM LOJİSTİK VE OTOMOTİV TİCARET LİMİTED ŞİRKET",
  logo: {
    src: "/assets/brand/harem-darsim-logo.jpg",
    alt: "Harem Darsim",
    width: 1254,
    height: 1254,
  },
  email: "haremdarsim6@gmail.com",
  phones: {
    iraq: "+964 771 0297793",
    turkiye: "+90 542 409 33 72",
  },
  whatsapp: null,
  address: "YENİ MAH. CEMALPAŞA CAD. ERKAYALI APRT.\nNO:80 İÇ KAPI NO:10\nAKDENİZ / MERSİN 33060, TÜRKİYE",
  establishedYear: 2022,
  registrationLocation: "Mersin, Türkiye",
  taxId: "4571509065",
};

// Keep photo paths, factual captions and translations together.
// Illustrative photos are reference imagery, not verified company projects or assets.
export const photos: WorkPhoto[] = [
  {
    id: "freight",
    src: "/assets/photos/reference/container-truck.jpg",
    illustrative: true,
    position: "50% 60%",
    title: "Container transport",
    category: "Freight & logistics",
    alt: "Red tractor unit with a container trailer beside stacked shipping containers.",
    caption: "A container truck in a container yard. Illustrative image.",
    translations: {
      ar: {
        title: "نقل الحاويات",
        category: "الشحن والخدمات اللوجستية",
        alt: "شاحنة حمراء بمقطورة حاوية بجوار حاويات شحن مكدّسة.",
        caption: "شاحنة حاويات في ساحة حاويات. صورة توضيحية.",
      },
      tr: {
        title: "Konteyner taşımacılığı",
        category: "Yük ve lojistik",
        alt: "İstiflenmiş yük konteynerlerinin yanında konteyner dorseli kırmızı bir çekici.",
        caption: "Konteyner sahasında bir konteyner kamyonu. Temsili fotoğraf.",
      },
    },
    width: 736,
    height: 895,
  },
  {
    id: "vehicles",
    src: "/assets/photos/reference/port-overview.jpg",
    illustrative: true,
    position: "50% 50%",
    title: "Port logistics",
    category: "Ports & shipments",
    alt: "Aerial view of cargo cranes, container ships and terminal infrastructure.",
    caption:
      "An aerial view of a port and container terminal. Illustrative image.",
    translations: {
      ar: {
        title: "الخدمات اللوجستية في الموانئ",
        category: "الموانئ والشحنات",
        alt: "منظر جوي لرافعات شحن وسفن حاويات ومرافق ميناء.",
        caption: "منظر جوي لميناء ومحطة حاويات. صورة توضيحية.",
      },
      tr: {
        title: "Liman lojistiği",
        category: "Limanlar ve sevkiyatlar",
        alt: "Yük vinçleri, konteyner gemileri ve terminal altyapısının havadan görünümü.",
        caption:
          "Bir liman ve konteyner terminalinin havadan görünümü. Temsili fotoğraf.",
      },
    },
    width: 736,
    height: 736,
  },
  {
    id: "site",
    src: "/assets/photos/reference/container-handling.jpg",
    illustrative: true,
    position: "50% 45%",
    title: "Container handling",
    category: "Cargo handling",
    alt: "A crane lifting an orange shipping container above a container yard.",
    caption:
      "A shipping container being lifted by a cargo crane. Illustrative image.",
    translations: {
      ar: {
        title: "مناولة الحاويات",
        category: "مناولة البضائع",
        alt: "رافعة ترفع حاوية شحن برتقالية فوق ساحة حاويات.",
        caption: "رفع حاوية شحن باستخدام رافعة بضائع. صورة توضيحية.",
      },
      tr: {
        title: "Konteyner elleçleme",
        category: "Yük elleçleme",
        alt: "Konteyner sahasında turuncu bir yük konteynerini kaldıran vinç.",
        caption:
          "Bir yük vincinin kaldırdığı sevkiyat konteyneri. Temsili fotoğraf.",
      },
    },
    width: 735,
    height: 976,
  },
  {
    id: "shipment",
    src: "/assets/photos/reference/container-vessel.jpg",
    illustrative: true,
    position: "50% 63%",
    title: "Ocean freight",
    category: "Cargo & shipments",
    alt: "A container ship carrying stacked containers at sea, leaving a wake.",
    caption: "A container vessel underway at sea. Illustrative image.",
    translations: {
      ar: {
        title: "الشحن البحري",
        category: "البضائع والشحنات",
        alt: "سفينة حاويات محمّلة تبحر وتترك خلفها أثراً في الماء.",
        caption: "سفينة حاويات أثناء الإبحار. صورة توضيحية.",
      },
      tr: {
        title: "Deniz taşımacılığı",
        category: "Yükler ve sevkiyatlar",
        alt: "Denizde ilerleyen ve arkasında iz bırakan yüklü bir konteyner gemisi.",
        caption: "Seyir halindeki bir konteyner gemisi. Temsili fotoğraf.",
      },
    },
    width: 736,
    height: 1051,
  },
  {
    id: "terminal",
    src: "/assets/photos/reference/container-terminal.jpg",
    illustrative: true,
    position: "50% 65%",
    title: "Container terminal",
    category: "Port operations",
    alt: "Red cargo cranes beside rows of shipping containers at a waterfront terminal.",
    caption:
      "Cargo cranes and stacked containers at a port terminal. Illustrative image.",
    translations: {
      ar: {
        title: "محطة الحاويات",
        category: "عمليات الموانئ",
        alt: "رافعات شحن حمراء بجوار صفوف من الحاويات في محطة ميناء.",
        caption: "رافعات بضائع وحاويات مكدّسة في محطة ميناء. صورة توضيحية.",
      },
      tr: {
        title: "Konteyner terminali",
        category: "Liman operasyonları",
        alt: "Kıyı terminalinde yük konteynerlerinin yanında kırmızı yük vinçleri.",
        caption:
          "Liman terminalindeki yük vinçleri ve istiflenmiş konteynerler. Temsili fotoğraf.",
      },
    },
    width: 736,
    height: 1104,
  },
  {
    id: "bitumen",
    title: "Bitumen loading",
    category: "Commodity supply",
    src: null,
    alt: "",
    caption: "Space for an approved photo of bitumen loading.",
    translations: {
      ar: {
        title: "تحميل البيتومين",
        category: "توريد السلع",
        caption: "مساحة لصورة معتمدة لتحميل البيتومين.",
        alt: "",
      },
      tr: {
        title: "Bitüm yükleme",
        category: "Emtia tedariki",
        caption: "Onaylanmış bir bitüm yükleme fotoğrafı için ayrılan alan.",
        alt: "",
      },
    },
  },
  {
    id: "cargo",
    title: "Cargo preparation",
    category: "Sulfur & diesel",
    src: null,
    alt: "",
    caption: "Space for an approved photo of cargo preparation.",
    translations: {
      ar: {
        title: "تجهيز البضائع",
        category: "الكبريت والديزل",
        caption: "مساحة لصورة معتمدة لتجهيز البضائع.",
        alt: "",
      },
      tr: {
        title: "Yük hazırlığı",
        category: "Kükürt ve motorin",
        caption: "Onaylanmış bir yük hazırlığı fotoğrafı için ayrılan alan.",
        alt: "",
      },
    },
  },
];

export function localizePhoto(photo: WorkPhoto, locale: Locale): LocalizedPhoto {
  const { translations, ...localized } = photo;
  return locale === "en" ? localized : { ...localized, ...translations[locale] };
}

export const showcasePhotos: WorkPhoto[] = [
  {
    id: "showcase-port",
    src: "/assets/photos/showcase/container-port.jpg",
    width: 5464,
    height: 3640,
    illustrative: true,
    title: "Ports & containers",
    category: "Port logistics",
    alt: "Rows of shipping containers and cargo cranes at a waterfront terminal.",
    caption: "Container terminal and port infrastructure. Illustrative photograph.",
    translations: {
      ar: {
        title: "الموانئ والحاويات",
        category: "الخدمات اللوجستية في الموانئ",
        alt: "صفوف من حاويات الشحن ورافعات البضائع في محطة ميناء.",
        caption: "محطة حاويات ومرافق ميناء. صورة توضيحية.",
      },
      tr: {
        title: "Limanlar ve konteynerler",
        category: "Liman lojistiği",
        alt: "Kıyı terminalinde yük konteynerleri ve vinç sıraları.",
        caption: "Konteyner terminali ve liman altyapısı. Temsili fotoğraf.",
      },
    },
  },
  {
    id: "showcase-road",
    src: "/assets/photos/showcase/road-freight.jpg",
    width: 6000,
    height: 4000,
    illustrative: true,
    position: "40% 50%",
    title: "Road freight",
    category: "Truck transport",
    alt: "A white tractor unit hauling a shipping container on a paved road.",
    caption: "Container transport by road. Illustrative photograph.",
    translations: {
      ar: {
        title: "النقل البري",
        category: "النقل بالشاحنات",
        alt: "شاحنة بيضاء تسحب حاوية شحن على طريق معبّد.",
        caption: "نقل حاوية بالشاحنة. صورة توضيحية.",
      },
      tr: {
        title: "Karayolu taşımacılığı",
        category: "Kamyon taşımacılığı",
        alt: "Asfalt yolda yük konteyneri taşıyan beyaz bir çekici.",
        caption: "Karayoluyla konteyner taşımacılığı. Temsili fotoğraf.",
      },
    },
  },
  {
    id: "showcase-cranes",
    src: "/assets/photos/showcase/port-cranes.jpg",
    width: 5173,
    height: 5173,
    illustrative: true,
    position: "50% 38%",
    title: "Port infrastructure",
    category: "Cargo handling",
    alt: "Black-and-white photograph of a row of large waterfront cargo cranes.",
    caption: "Cargo cranes at a port terminal. Illustrative photograph.",
    translations: {
      ar: {
        title: "مرافق الموانئ",
        category: "مناولة البضائع",
        alt: "صورة بالأبيض والأسود لصف من رافعات البضائع الكبيرة في ميناء.",
        caption: "رافعات بضائع في محطة ميناء. صورة توضيحية.",
      },
      tr: {
        title: "Liman altyapısı",
        category: "Yük elleçleme",
        alt: "Kıyıdaki büyük yük vinçlerinin siyah beyaz fotoğrafı.",
        caption: "Liman terminalindeki yük vinçleri. Temsili fotoğraf.",
      },
    },
  },
  {
    id: "showcase-trucks",
    src: "/assets/photos/showcase/trucks.jpg",
    width: 4000,
    height: 6000,
    illustrative: true,
    position: "50% 38%",
    title: "Truck transport",
    category: "Road logistics",
    alt: "Black-and-white photograph of trucks parked side by side.",
    caption: "A row of parked trucks. Illustrative photograph.",
    translations: {
      ar: {
        title: "النقل بالشاحنات",
        category: "الخدمات اللوجستية البرية",
        alt: "صورة بالأبيض والأسود لشاحنات متوقفة بجانب بعضها.",
        caption: "صف من الشاحنات المتوقفة. صورة توضيحية.",
      },
      tr: {
        title: "Kamyon taşımacılığı",
        category: "Karayolu lojistiği",
        alt: "Yan yana park etmiş kamyonların siyah beyaz fotoğrafı.",
        caption: "Park etmiş kamyon sırası. Temsili fotoğraf.",
      },
    },
  },
];
