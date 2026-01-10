import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import "./globals.css";
import { BookingProvider } from "@/context/booking.context";

const raleway = Raleway({ subsets: ["latin"] });

export const metadata: Metadata = {
    metadataBase: new URL("https://xaidenlabs.com"),
    title: "Alfred | Product-Led Software Engineer",
    description: "Founder of Xaiden Labs. I architect scalable software solutions that reduce costs, optimize operational efficiency, and drive real business growth.",
    icons: {
        icon: "/assets/favicon.png",
    },
    openGraph: {
        title: "Alfred | Product-Led Software Engineer",
        description: "Founder of Xaiden Labs. I architect scalable software solutions that reduce costs, optimize operational efficiency, and drive real business growth.",
        url: "https://xaidenlabs.com", // Your real URL
        siteName: "Alfred | Product-Led Software Engineer",
        images: [
            {
                url: "/assets/favicon.png",
                width: 1200,
                height: 630,
                alt: "Alfred Preview",
            },
        ],
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "Alfred | Product-Led Software Engineer",
        description: "Founder of Xaiden Labs. I architect scalable software solutions that reduce costs, optimize operational efficiency, and drive real business growth.",
        images: ["/assets/me.jpeg"],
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
                <BookingProvider>
                    {children}
                </BookingProvider>
            </body>
        </html>
    );
}
