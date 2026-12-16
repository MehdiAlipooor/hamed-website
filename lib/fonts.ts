import localFont from "next/font/local";

/** Body, UI, paragraphs — Dana Pro (FaNum) */
export const fontDana = localFont({
  src: [
    {
      path: "../public/fonts/danaPro/DanaFaNum-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/danaPro/DanaFaNum-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/danaPro/DanaFaNum-DemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/danaPro/DanaFaNum-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-dana",
  display: "swap",
});

/** Headlines, hero, display — Modam (FaNum) */
export const fontModam = localFont({
  src: [
    {
      path: "../public/fonts/modam/ModamFaNumWeb-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/modam/ModamFaNumWeb-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/modam/ModamFaNumWeb-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../public/fonts/modam/ModamFaNumWeb-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/modam/ModamFaNumWeb-ExtraBold.woff2",
      weight: "800",
      style: "normal",
    },
  ],
  variable: "--font-modam",
  display: "swap",
});