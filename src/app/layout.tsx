import type { Metadata } from "next";
import { VT323, Press_Start_2P } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import { GoogleAnalytics } from "@next/third-parties/google";

const vt323 = VT323({
    weight: "400",
    subsets: ["latin"],
    variable: "--font-vt323",
});

const pressStart2P = Press_Start_2P({
    weight: "400",
    subsets: ["latin"],
    variable: "--font-press-start",
});

export const metadata: Metadata = {
    title: "Rahif Mansoor | Portfolio",
    description: "Cybersecurity Analyst & Full Stack Developer",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${vt323.variable} ${pressStart2P.variable} font-pixel bg-retro-bg h-screen w-screen overflow-hidden`}>
                {children}
                <Analytics />
            </body>
            <GoogleAnalytics gaId="G-XXXXXXXXXX" />
        </html>
    );
}

