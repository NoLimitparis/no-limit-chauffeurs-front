import { NextIntlClientProvider } from "next-intl";

import "@/app/styles/globals.css";
import Navbar from "./components/layout/Navbar";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <NextIntlClientProvider>
          <header>
            <Navbar />
          </header>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
