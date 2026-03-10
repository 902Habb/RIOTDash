import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RIOT | Cancer Research Events - Atlantic Canada",
  description:
    "Research Involvement & Outreach Team — Making cancer research accessible for undergraduates across Atlantic Canada. In partnership with the Canadian Cancer Society.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-riot-black text-white antialiased">{children}</body>
    </html>
  );
}
