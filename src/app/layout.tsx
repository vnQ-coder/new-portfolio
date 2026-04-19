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
            dangerouslySetInnerHTML={{ __html: `
              (function(w, d, s, o, f, js, fjs) {
                w['AriaWidget'] = o;
                w[o] = w[o] || function() {
                  (w[o].q = w[o].q || []).push(arguments);
                };
                js = d.createElement(s);
                fjs = d.getElementsByTagName(s)[0];
                js.id = o;
                js.src = f;
                js.async = 1;
                fjs.parentNode.insertBefore(js, fjs);
              }(window, document, 'script', 'aria', 'https://widget.aria.so/widget.js'));

              AriaWidget('init', {
                key: 'aria_jyfuP7zFIe9p0gvDivsSxzWb-W-uPCotDRZWIGAmuig',
              });
            `}}
          />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
