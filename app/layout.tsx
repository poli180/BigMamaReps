import type { Metadata } from "next";
import "./globals.css";
import "./admin/admin.css";
import "./upgrade.css";
import "./interactions.css";
export const metadata: Metadata = {
  title: {
    default: "VELOR — Zeitkultur",
    template: "%s | VELOR",
  },
  description:
    "Eine Studie über Zeit, Form und die Kunst des Wesentlichen. Entdecken Sie die Uhrenwelt von VELOR.",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
