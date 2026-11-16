import type { Locale } from "./locales";
export type CompanyIdentity = {
  displayName: string;
  legalName: string | null;
  logo: { src: string; alt: string; width: number; height: number } | null;
  email: string | null;
  phones: { iraq: string | null; turkiye: string | null };
  whatsapp: string | null;
  address: string | null;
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
  displayName: "Harem Dersim Logistics",
  legalName: null,
  logo: {
    src: "/assets/brand/harem-darsim-logo.jpg",
    alt: "Harem Darsim",
    width: 1254,
    height: 1254,
  },
  email: "info@haremdersim.com",
  phones: {
    iraq: "+964 771 0297793",
    turkiye: "+90 542 409 33 72",
  },
  whatsapp: null,
  address: null,
};

// Keep photo paths, factual captions and translations together.
// Illustrative photos are reference imagery, not verified company projects or assets.
export const photos: WorkPhoto[] = [
  {
    id: "freight",
    src: "/assets/photos/container-truck.jpg",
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
    src: "/assets/photos/port-overview.jpg",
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
    src: "/assets/photos/container-handling.jpg",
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
    src: "/assets/photos/container-vessel.jpg",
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
    src: "/assets/photos/container-terminal.jpg",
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
