import type { Metadata } from "next";

// Saytın ümumi SEO ayarları – bir yerdə saxlanılır.
// NEXT_PUBLIC_SITE_URL .env faylından oxunur.
export const siteConfig = {
  name: "Mağaza",
  description:
    "Smartfonlardan kosmetikaya, mebeldən ərzağa qədər yüzlərlə məhsul. Sürətli çatdırılma, sərfəli qiymətlər.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "az_AZ",
  logo: "/logo.png",
  keywords: ["onlayn mağaza", "məhsullar", "smartfon", "kosmetika", "mebel"],
};

// Bütün səhifələrin Open Graph bazası.
// DİQQƏT: Next.js metadata-nı "dayaz" birləşdirir – səhifə öz openGraph-ını
// yazanda layout-dakı openGraph TAM əvəz olunur. Ona görə səhifələrdə
// həmişə { ...baseOpenGraph, ... } yazırıq ki, logo və siteName itməsin.
export const baseOpenGraph = {
  type: "website" as const,
  locale: siteConfig.locale,
  siteName: siteConfig.name,
  images: [{ url: siteConfig.logo, width: 512, height: 512, alt: siteConfig.name }],
};

// Root layout-da istifadə olunan default metadata.
// Səhifələr öz `metadata`-sı ilə bunun üzərinə yazır.
export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`, // məs: "Products | Mağaza"
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  applicationName: siteConfig.name,
  icons: {
    icon: "/favicon.ico",
    apple: siteConfig.logo,
  },
  openGraph: {
    ...baseOpenGraph,
    url: "/",
    title: siteConfig.name,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary",
    title: siteConfig.name,
    description: siteConfig.description,
    images: [siteConfig.logo],
  },
  robots: {
    index: true,
    follow: true,
  },
  // canonical burada YOX, hər səhifənin öz metadata-sında yazılır.
  // Əks halda bütün səhifələr "/" ünvanını canonical kimi göstərər.
};
