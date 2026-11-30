import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import ClientLayout from "@/app/client-layout";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { UploadProvider } from "@/contexts/UploadContext";
import { LocaleProvider } from "@/contexts/LocaleContext";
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
      <body className="bg-bg text-text-primary antialiased">
        <ThemeProvider>
          <LocaleProvider>
            <UploadProvider>
              <ClientLayout>{children}</ClientLayout>
            </UploadProvider>
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
