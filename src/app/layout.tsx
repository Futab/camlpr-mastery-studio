import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ProgressProvider } from "@/components/ProgressProvider";
import { AudioPlayerProvider } from "@/components/AudioPlayerProvider";
import { AppShell } from "@/components/AppShell";

export const metadata: Metadata = {
  title: "CAMLPR Mastery Studio — Core Lab & Clinical Microbiology",
  description:
    "Warm visual-analogy lessons, synced two-host podcasts, interactive decision trees, and authentic 2026 CAMLPR exam preparation.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "CAMLPR Studio",
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF7F2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen font-sans antialiased">
        <ProgressProvider>
          <AudioPlayerProvider>
            <AppShell>{children}</AppShell>
          </AudioPlayerProvider>
        </ProgressProvider>
      </body>
    </html>
  );
}
