"use client";

import { useEffect, useState } from "react";
import { DateHelper } from "@/shared/helpers/date";
import styles from "./SubscriptionAlert.module.css";

type Subscription = {
  plan: string;
  expiresAt: string; // abunəliyin bitmə tarixi, məs: "2026-12-15"
};

// Render üçün hazır hesablanmış data
type AlertState = {
  plan: string;
  daysLeft: number;
};

export default function SubscriptionAlert() {
  const [alert, setAlert] = useState<AlertState | null>(null);

  useEffect(() => {
    async function loadSubscription() {
      // ─────────────────────────────────────────────────────
      // Real layihədə istifadəçinin abunəlik məlumatını
      // endpoint-dən alırıq (bu endpoint hələ yazılmayıb):
      //
      // const res = await fetch("/api/user/subscription");
      // if (!res.ok) return;
      // const data: Subscription = await res.json();
      // showAlert(data);
      // ─────────────────────────────────────────────────────

      // Hələlik endpoint yoxdur, ona görə saxta (mock) data:
      const data: Subscription = { plan: "Pro", expiresAt: "2026-12-15" };
      showAlert(data);
    }

    // Tarix hesablamasını (Date.now) render-də yox, burada edirik.
    // Render "təmiz" olmalıdır – hər dəfə eyni nəticə verməlidir.
    function showAlert({ plan, expiresAt }: Subscription) {
      // Bitməyə 7 gündən çox varsa, alert göstərmirik
      if (!DateHelper.isWithinDays(expiresAt, 7)) return;

      setAlert({ plan, daysLeft: DateHelper.daysUntil(expiresAt) });
    }

    loadSubscription();
  }, []);

  // Data hələ gəlməyibsə, heç nə göstərmirik
  if (!alert) return null;

  const { plan, daysLeft } = alert;
  const isExpired = daysLeft <= 0;

  return (
    <div
      role="alert"
      className={`${styles.alert} ${isExpired ? styles.expired : styles.warning}`}
    >
      {isExpired
        ? `${plan} abunəliyinizin müddəti bitib. Davam etmək üçün yeniləyin.`
        : `${plan} abunəliyinizin bitməsinə ${daysLeft} gün qalıb.`}
      <a href="#" className={styles.action}>
        Yenilə
      </a>
    </div>
  );
}
