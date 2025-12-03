import { NextIntlClientProvider } from "next-intl";


import "@/app/styles/globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <NextIntlClientProvider>
          {children}
          </NextIntlClientProvider>
      </body>
    </html>
  );
}
