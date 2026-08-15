import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "../../public/fonts/geist-sans.woff",
  variable: "--font-geist-sans",
  display: "swap",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://agentstack.dheerajbuilds.com"),
  title: "AI Engineering Tools: 200+ Agents, Models & Frameworks",
  description:
    "Explore 200+ curated AI engineering tools for agents, models, memory, evaluation, local inference, observability, voice, data, and developer workflows.",
  applicationName: "AI Engineering Tools",
  authors: [{ name: "Dheeraj", url: "https://x.com/AppajiDheeraj" }],
  creator: "Dheeraj",
  alternates: { canonical: "/" },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png", sizes: "64x64" }],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
    other: [{ rel: "mask-icon", url: "/safari-pinned-tab.svg", color: "#3b5bff" }],
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "AI Engineering Tools",
    title: "AI Engineering Tools: 200+ Agents, Models & Frameworks",
    description:
      "A curated directory of 200+ tools for building, shipping, and operating modern AI products.",
    images: [{
      url: "/social-card.png",
      width: 1200,
      height: 630,
      alt: "AgentStack — AI Engineering Tools",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Engineering Tools: 200+ Agents, Models & Frameworks",
    description:
      "A curated directory of 200+ tools for building, shipping, and operating modern AI products.",
    creator: "@AppajiDheeraj",
    images: ["/social-card.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={geistSans.variable}>
      <body>{children}</body>
    </html>
  );
}
