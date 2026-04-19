import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Rohail Butt | SaaS & Cloud Fullstack Developer",
  description:
    "Building scalable SaaS platforms using Next.js, NestJS, and AWS. Expert in full-stack development, cloud infrastructure, and modern web technologies.",
  keywords: [
    "Fullstack Developer",
    "SaaS Developer",
    "Cloud Engineer",
    "Next.js",
    "NestJS",
    "AWS",
    "React",
    "TypeScript",
  ],
  authors: [{ name: "Rohail Butt" }],
  creator: "Rohail Butt",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://your-portfolio.com",
    title: "Rohail Butt | SaaS & Cloud Fullstack Developer",
    description:
      "Building scalable SaaS platforms using Next.js, NestJS, and AWS",
    siteName: "Rohail Butt Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rohail Butt | SaaS & Cloud Fullstack Developer",
    description:
      "Building scalable SaaS platforms using Next.js, NestJS, and AWS",
    creator: "@yourhandle",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <script
            dangerouslySetInnerHTML={{ __html: `<script
  src="https://aria-production-b9d7.up.railway.app/api/widget/widget.js"
  data-workspace="rohail-butt-portfolio"
  data-key="aria_umKO7aR2pMtbHO55kKKKG9WkJHAXLhugBx5j3tpWXxQ"
  async
></script>`}}
          />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
