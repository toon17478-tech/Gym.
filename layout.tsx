import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Titan Fitness | Premium Gym & Fitness Center",
  description:
    "Transform your body and life at Titan Fitness. Premium gym equipment, expert trainers, and personalized fitness programs. Join 500+ members today.",
  keywords:
    "gym, fitness, personal training, crossfit, weight loss, strength training, titan fitness",
  openGraph: {
    title: "Titan Fitness | Premium Gym & Fitness Center",
    description:
      "Transform your body and life at Titan Fitness. Premium gym equipment, expert trainers, and personalized fitness programs.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
