import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { AppThemeProvider } from "@/components/providers/theme-provider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Timely | Plan every sprint. Track every second.",
  description:
    "Timely unifies issue tracking, sprint cycles, server-authoritative ticket timers, automated work verification, sales CRM & invoicing, real-time team chat, and server monitoring—on web and native desktop.",
  icons: {
    icon: [
      { url: "/favicons/favicon.ico", type: "image/x-icon", sizes: "16x16 32x32 48x48" },
      { url: "/favicons/favicon.svg", type: "image/svg+xml", sizes: "any" },
      { url: "/favicons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicons/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    ],
  },
  openGraph: {
    title: "Timely | Plan every sprint. Track every second.",
    description:
      "Unified project management, verified time tracking, sales billing, team chat, and server operations—for web, macOS, Windows, and Linux.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#151414" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="h-screen w-full overflow-hidden bg-custom-background-100 text-custom-text-100 antialiased">
        <AppThemeProvider>{children}</AppThemeProvider>
      </body>
    </html>
  );
}
