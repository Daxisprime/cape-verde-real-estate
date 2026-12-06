import type { Metadata } from "next";
import PrintKitClient from "./PrintKitClient";

export const metadata: Metadata = {
  title: "Brand & Print Kit | Zapp × pro.cv",
  robots: { index: false, follow: false },
};

export default function PrintKitPage() {
  return <PrintKitClient />;
}
