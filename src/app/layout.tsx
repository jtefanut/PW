import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import ClientLayout from "@/app/client-layout";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { UploadProvider } from "@/contexts/UploadContext";
import { LocaleProvider } from "@/contexts/LocaleContext";
import Chatbot from "@/components/Chatbot";
import "@/app/globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plus-jakarta",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "Eloquence Security",
  description: "Enterprise Cybersecurity Management Platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${jetbrains.variable}`}>
      <head>
        {/* Google Analytics - opțional; înlocuiți GA_MEASUREMENT_ID cu ID-ul real */}
        {process.env.NEXT_PUBLIC_GA_ID && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
            />
            <script
              id="gtag-init"
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', {
                    page_path: window.location.pathname,
                    anonymize_ip: true
                  });
                `,
              }}
            />
          </>
        )}
      </head>
      <body className="bg-bg text-text-primary antialiased">
        <ThemeProvider>
          <LocaleProvider>
            <UploadProvider>
              <ClientLayout>{children}</ClientLayout>
              <Chatbot />
            </UploadProvider>
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
