export const metadata = {
  title: "טל & עופר — אישורי הגעה",
  description: "אישור הגעה לחתונה",
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="he" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
