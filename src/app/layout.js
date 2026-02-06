import "@/app/styles/globals.css";
import { NextIntlClientProvider } from "next-intl";
import { MobileMenuContextProvider } from "./contexts/MobileMenuContext";
import { getLocale } from "next-intl/server";
import { GoogleAnalytics } from "@next/third-parties/google";
import { cookies } from "next/headers";
import Script from "next/script";

export default async function RootLayout({ children }) {
  const locale = await getLocale();
  const cookieStore = await cookies();
  const consent = cookieStore.get("cookie-consent")?.value;

  return (
    <NextIntlClientProvider>
      <html lang={locale}>
        <body>
          <MobileMenuContextProvider>
            {consent === "true" && (
              <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
            )}
            {children}
          </MobileMenuContextProvider>
        </body>
      </html>
    </NextIntlClientProvider>
  );
}
