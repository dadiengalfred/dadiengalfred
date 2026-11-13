import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import ViewTracker from "@/components/ViewTracker";
import { Suspense } from "react";
import "./globals.css";
import { BookingProvider } from "@/context/booking.context";

const raleway = Raleway({ subsets: ["latin"] });

export const metadata: Metadata = {
    metadataBase: new URL("https://dadiengalfred.com"),
    title: {
        default: "Alfred | Product-Led Software Engineer",
        template: "%s | Xaiden Labs"
    },
    description: "Founder of Xaiden Labs. I architect scalable software solutions that reduce costs, optimize operational efficiency, and drive real business growth.",
    keywords: ["Software Engineer", "Full Stack Developer", "SaaS Architect", "Web3 Developer", "Next.js Expert", "React Developer", "Xaiden Labs", "Dadieng Alfred Gabriel"],
    authors: [{ name: "Dadieng Alfred Gabriel", url: "https://dadiengalfred.com" }],
    creator: "Dadieng Alfred Gabriel",
    publisher: "Xaiden Labs",
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
    alternates: {
        canonical: "https://dadiengalfred.com",
    },
    openGraph: {
        title: "Alfred | Product-Led Software Engineer",
        description: "Founder of Xaiden Labs. I architect scalable software solutions that reduce costs, optimize operational efficiency, and drive real business growth.",
        url: "https://dadiengalfred.com",
        siteName: "Xaiden Labs",
        locale: "en_US",
        type: "website",
        images: [
            {
                url: "/assets/favicon.png", // Consider using a larger OG image if available, e.g. /assets/og-image.jpg
                width: 1200,
                height: 630,
                alt: "Alfred - Xaiden Labs",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Alfred | Product-Led Software Engineer",
        description: "Architecting scalable software solutions for business growth.",
        creator: "@xaidenlabs", // Update if you have a specific handle
        images: ["/assets/me.jpeg"],
    },
    verification: {
        google: "google-site-verification-code-goes-here", // User needs to update this
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <head>
                <script
                    dangerouslySetInnerHTML={{
                        __html: `
              (function() {
                const theme = localStorage.getItem('theme') || 
                  (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
                if (theme === 'dark') {
                  document.documentElement.classList.add('dark');
                }
              })();
            `,
                    }}
                />
            </head>
            <body className={`${raleway.className} bg-slate-100 dark:bg-gray-900`}>
                <Suspense fallback={null}>
                    <ViewTracker />
                </Suspense>
                <BookingProvider>
                    {children}
                </BookingProvider>
            </body>
        </html>
    );
}
