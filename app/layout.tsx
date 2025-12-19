import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "NOVA - Launching Soon | The Future of Fashion",
  description:
    "Experience the future of fashion with NOVA. Bold designs, cutting-edge style, and premium quality. Join us for the launch of a new era in contemporary clothing.",
  keywords: [
    "fashion",
    "clothing",
    "streetwear",
    "premium fashion",
    "contemporary style",
    "nova",
    "fashion brand",
    "launching soon",
  ],
  authors: [{ name: "NOVA" }],
  creator: "NOVA",
  publisher: "NOVA",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://example.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title: "NOVA - Launching Soon | The Future of Fashion",
    description: "Experience the future of fashion with NOVA. Bold designs, cutting-edge style, and premium quality.",
    siteName: "NOVA",
  },
  twitter: {
    card: "summary_large_image",
    title: "NOVA - Launching Soon | The Future of Fashion",
    description: "Experience the future of fashion with NOVA. Bold designs, cutting-edge style, and premium quality.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#000000",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
