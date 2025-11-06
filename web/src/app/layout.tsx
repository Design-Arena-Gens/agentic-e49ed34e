import "../styles/globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "??????",
  description: "Landing page in Arabic",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className="bg-white text-gray-900 antialiased">{children}</body>
    </html>
  );
}
