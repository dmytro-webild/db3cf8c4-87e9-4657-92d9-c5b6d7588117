import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Manrope } from "next/font/google";
import { DM_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Mary Mac\'s Tea Room | Exquisite Teas & Pastries',
  description: 'Experience the charm of Mary Mac\'s Tea Room. Indulge in our finest loose-leaf teas, delectable pastries, and savory delights in a serene and elegant setting. Book your table today!',
  keywords: ["tea room, afternoon tea, pastries, high tea, loose leaf tea, cafe, desserts, London tea room, Mary Mac's"],
  openGraph: {
    "title": "Mary Mac's Tea Room | Exquisite Teas & Pastries",
    "description": "Experience the charm of Mary Mac's Tea Room. Indulge in our finest loose-leaf teas, delectable pastries, and savory delights in a serene and elegant setting. Book your table today!",
    "url": "https://marymacstearoom.com",
    "siteName": "Mary Mac's Tea Room",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/breakfast-composition_23-2148104748.jpg",
        "alt": "Elegant tea room interior with classic decor"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Mary Mac's Tea Room | Exquisite Teas & Pastries",
    "description": "Experience the charm of Mary Mac's Tea Room. Indulge in our finest loose-leaf teas, delectable pastries, and savory delights in a serene and elegant setting. Book your table today!",
    "images": [
      "http://img.b2bpic.net/free-photo/breakfast-composition_23-2148104748.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});
const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${manrope.variable} ${dmSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
