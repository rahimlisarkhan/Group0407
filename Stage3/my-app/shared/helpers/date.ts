// Tarixlə bağlı bütün hesablamalar bir yerdə.
// İstifadə: DateHelper.daysUntil("2026-12-15")

type DateInput = string | number | Date;

export class DateHelper {
  static readonly DAY_MS = 1000 * 60 * 60 * 24;

  // Verilən tarixə qədər neçə gün qalıb (keçibsə mənfi və ya 0)
  static daysUntil(date: DateInput): number {
    return Math.ceil((new Date(date).getTime() - Date.now()) / DateHelper.DAY_MS);
  }

  // Tarix artıq keçibmi
  static isExpired(date: DateInput): boolean {
    return DateHelper.daysUntil(date) <= 0;
  }

  // Tarixə N gün və ya daha az qalıbmı (məs: abunəlik xəbərdarlığı üçün)
  static isWithinDays(date: DateInput, days: number): boolean {
    return DateHelper.daysUntil(date) <= days;
  }

  // Tarixi lokal formatda göstərir, məs: "11.12.2026"
  static format(date: DateInput, locale = "az-AZ"): string {
    return new Date(date).toLocaleDateString(locale);
  }
}
