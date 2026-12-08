"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./ProductGallery.module.css";

type Props = {
  images: string[];
  title: string;
};

export default function ProductGallery({ images, title }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className={styles.gallery}>
      <div className={styles.main}>
        <Image
          src={images[activeIndex]}
          alt={title}
          fill
          priority
          sizes="(max-width: 860px) 100vw, 50vw"
          className={styles.image}
        />
      </div>

      {images.length > 1 && (
        <div className={styles.thumbs}>
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              className={`${styles.thumb} ${index === activeIndex ? styles.active : ""}`}
              onClick={() => setActiveIndex(index)}
              aria-label={`${title} - şəkil ${index + 1}`}
            >
              <Image src={src} alt="" fill sizes="72px" className={styles.image} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
