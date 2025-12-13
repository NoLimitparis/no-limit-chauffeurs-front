import "@/app/styles/globals.css";
import { NextIntlClientProvider } from "next-intl";
import { MobileMenuContextProvider } from "./contexts/MobileMenuContext";

export default function RootLayout({ children }) {
  return (
    <html>
      <NextIntlClientProvider>
        <MobileMenuContextProvider>
          <body>{children}</body>
        </MobileMenuContextProvider>
      </NextIntlClientProvider>
    </html>
  );
}
