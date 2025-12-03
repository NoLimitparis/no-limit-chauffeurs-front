import "@/app/styles/globals.css";
import { NextIntlClientProvider } from "next-intl";

export default function RootLayout({ children }) {
  return (
    <html>
      <NextIntlClientProvider>
        <body>{children}</body>
      </NextIntlClientProvider>
    </html>
  );
}
