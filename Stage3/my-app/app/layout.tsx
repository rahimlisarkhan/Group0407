import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@/shared/styles/globals.css";
import SubscriptionAlert from "@/shared/components/SubscriptionAlert";
import { defaultMetadata } from "@/shared/config/seo";
import Header from "@/shared/components/Header";
import BasketHydration from "@/shared/components/BasketHydration";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="az"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        {/* Bütün səhifələrdə görünür */}
        <SubscriptionAlert />
        <Header />
        {children}
        {/* Səbəti localStorage-dan oxuyur */}
        <BasketHydration />
      </body>
    </html>
  );
}
