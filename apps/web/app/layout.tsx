import type { Metadata } from "next";
import { Fraunces, Inter, Space_Mono } from "next/font/google";
import { THEME_BOOT_SCRIPT } from "@pinguin/shared/themes";
import "../styles/globals.css";
import { Providers } from "./providers";
import { ToasterProvider } from "@/components/ToasterProvider";

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  axes: ["opsz", "SOFT", "WONK"],
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "700"],
  variable: "--font-space-mono",
});

export const metadata: Metadata = {
  title: "pinguin boat — the bot you forget about",
  description:
    "Nineteen modules, one dashboard, no commands to memorize. Moderation, music, levels, tickets and giveaways, configured from the web.",
  icons: {
    icon: "/logo.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${spaceMono.variable}`}
      data-theme="light"
      suppressHydrationWarning
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
        <a className="skip-link" href="#main">
          skip to content
        </a>
        <Providers>
          {children}
          <ToasterProvider />
        </Providers>
      </body>
    </html>
  );
}
