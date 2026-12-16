import type { StaticImageData } from "next/image";
import processImage1 from "@/sources/services/srevices (1).webp";
import processImage2 from "@/sources/services/srevices (2).webp";
import processImage3 from "@/sources/services/srevices (3).webp";

export const PROCESS_SECTION_LABEL = "پ-۳۰۰ · مسیر اجرای پروژه";

export type ProcessStage = {
  badge: string;
  meta: string;
  headline: string;
  title: string;
  description: string;
  image: StaticImageData;
  imageAlt: string;
};

export const PROCESS_STAGES: ProcessStage[] = [
  {
    badge: "۱:۵۰۰",
    meta: "مرحله ۱ · هفته‌های ۱ تا ۴",
    headline: "اول از زمین شروع می‌کنیم",
    title: "بازدید و نیازسنجی",
    description:
      "همراه شما زمین را می‌پیماییم، نور و همسایگی را می‌سنجیم و قبل از هر ترسیمی بودجه را مشخص می‌کنیم.",
    image: processImage1,
    imageAlt: "طراحی اولیه ساختمان روی میز کار",
  },
  {
    badge: "۱:۱۰۰",
    meta: "مرحله ۲ · هفته‌های ۵ تا ۱۲",
    headline: "نقشه‌های قابل لمس",
    title: "نقشه‌های قابل لمس",
    description:
      "سه چیدمان در مقیاس ۱:۱۰۰، مدل کارتی و یک هزینه ثابت برای ادامه کار.",
    image: processImage2,
    imageAlt: "نقشه‌های ساختمانی و مدل مقیاس کوچک",
  },
  {
    badge: "۱:۲۰",
    meta: "مرحله ۳ · هفته‌های ۱۳ تا ۲۶",
    headline: "جزئیات هر اتصال",
    title: "جزئیات هر اتصال",
    description:
      "مجوزها، سپس جزئیات در مقیاس ۱:۲۰ تا پیمانکار همان چیزی را قیمت دهد که ترسیم شده، نه حدس خودش.",
    image: processImage3,
    imageAlt: "جزئیات سازه و مصالح ساخت",
  },
] as const;