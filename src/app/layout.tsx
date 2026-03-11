import type { Metadata } from "next";
import { Lato } from "next/font/google";
import "./globals.css";

const latoFont = Lato({
  variable: "--font-geist-sans", // keeping the same variable name to avoid changing globals.css further
  subsets: ["latin"],
  weight: ["100", "300", "400", "700", "900"],
});

import { ThemeProvider } from "@/components/ThemeProvider";
import { Preloader } from "@/components/Preloader";

export const metadata: Metadata = {
  title: "Ismail Nasiru Oladapo | Developer Portfolio",
  description: "Full-Stack Web & Mobile Application Developer Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${latoFont.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {/* Preloader wrapping the content */}
          <Preloader>
            {children}
          </Preloader>
        </ThemeProvider>
      </body>

    </html>
  );
}
