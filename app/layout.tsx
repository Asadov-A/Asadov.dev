import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://asadovdev.uz"),
  title: {
    default: "Asadbek Asadov | AsadovDev.uz",
    template: "%s | AsadovDev.uz",
  },
  description: "Asadbek Asadov (AsadovDev) is a full-stack developer from Uzbekistan building fast web applications with Next.js, React, TypeScript, Node.js, and NestJS.",
  keywords: ["Асадов", "Асадбек", "Asadov", "Asadbek", "Asadovdev", "Asadbekdev", "Asadov dev", "Asadov developer", "ischi24 founder", "full-stack developer Uzbekistan", "Next.js developer", "React developer"],
  alternates: { canonical: "https://asadovdev.uz" },
  category: "technology",
  authors: [{ name: "Asadbek Asadov" }],
  creator: "Asadbek Asadov",
  publisher: "Asadbek Asadov",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  openGraph: {
    title: "Asadbek Asadov | Full-Stack Developer",
    description: "Full-stack developer from Uzbekistan building fast, purposeful web applications.",
    type: "website",
    locale: "en_US",
    url: "https://asadovdev.uz",
    siteName: "AsadovDev.uz",
  },
  twitter: {
    card: "summary_large_image",
    title: "Asadbek Asadov | Full-Stack Developer",
    description: "Full-stack developer from Uzbekistan building fast, purposeful web applications.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Asadbek Asadov",
              alternateName: ["Асадбек Асадов", "AsadovDev", "Asadbekdev"],
              url: "https://asadovdev.uz",
              jobTitle: "Full-Stack Developer",
              description: "Full-stack developer from Uzbekistan specializing in Next.js, React, TypeScript, Node.js, and NestJS.",
              sameAs: [
                "https://github.com/Asadov-A",
                "https://www.linkedin.com/in/asadbek-asadov-a99a1a396/",
                "https://x.com/Asadbek1234500",
              ],
              knowsAbout: ["Next.js", "React", "TypeScript", "Node.js", "NestJS", "Unity"],
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}

