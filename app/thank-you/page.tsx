import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { ThankYouClient } from "@/components/sections/ThankYouClient";

export const metadata: Metadata = {
  title: "Thank you | Dr. Sergei Kalsow",
  // Generic, health-context-free page; keep it out of the index.
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <>
      <Header />
      <ThankYouClient />
      <Footer />
    </>
  );
}
