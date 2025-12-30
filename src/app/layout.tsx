import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/components/auth/AuthProvider";

export const metadata: Metadata = {
  title: "GiftScout - Scout out the perfect gift",
  description: "AI-powered gift finder that helps you discover thoughtful, personalized gifts for everyone you love.",
  keywords: ["gift finder", "gift ideas", "AI gifts", "personalized gifts", "gift recommendations"],
  openGraph: {
    title: "GiftScout - Scout out the perfect gift",
    description: "AI-powered gift finder that helps you discover thoughtful, personalized gifts.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}
