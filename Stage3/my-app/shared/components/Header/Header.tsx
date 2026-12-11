import Image from "next/image";
import Link from "next/link";
import BasketBadge from "@/shared/components/BasketBadge";
import styles from "./Header.module.css";

const links = [
  { href: "/", label: "Ana səhifə" },
  { href: "/products", label: "Məhsullar" },
];

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand}>
          <Image src="/logo.png" alt="Logo" width={32} height={32} priority />
          <span>Mağaza</span>
        </Link>

        <nav className={styles.nav}>
          {links.map((link) => (
            <Link key={link.href} href={link.href} className={styles.link}>
              {link.label}
            </Link>
          ))}
          {/* Client component – Zustand store-dan say götürür */}
          <BasketBadge className={styles.link} />
        </nav>
      </div>
    </header>
  );
}
