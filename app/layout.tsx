import "./globals.css";
import "@coinbase/onchainkit/styles.css";
import type { Metadata, Viewport } from "next";
import { Providers } from "./providers";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  const URL = process.env.NEXT_PUBLIC_URL || "https://localhost:3000";
  return {
    title: "InfluencerMatch AI",
    description: "Connect with verified micro-influencers, effortlessly.",
    other: {
      "fc:frame": JSON.stringify({
        version: "next",
        imageUrl: `${URL}/hero-image.png`,
        button: {
          title: "Launch InfluencerMatch AI",
          action: {
            type: "launch_frame",
            name: "InfluencerMatch AI",
            url: URL,
            splashImageUrl: `${URL}/splash.png`,
            splashBackgroundColor: "#f1f5f9",
          },
        },
      }),
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
