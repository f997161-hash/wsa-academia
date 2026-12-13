import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-playfair",
});

const montserrat = Montserrat({
    subsets: ["latin"],
    variable: "--font-montserrat",
});

export const metadata: Metadata = {
    title: {
        default: "Wines & Spirits Academia",
        template: "%s | Wines & Spirits Academia",
    },

    description:
        "Première académie de sommellerie à vocation sous-régionale en Afrique Centrale. Formations professionnelles en sommellerie, caviste conseil, vins, spiritueux et service premium.",

    keywords: [
        "WSA",
        "Wines and Spirits Academia",
        "Wine Academy",
        "Sommelier",
        "Sommellerie",
        "Formation vin",
        "Spiritueux",
        "Caviste",
        "Mixologie",
        "Yaoundé",
        "Cameroun",
        "Afrique Centrale",
        "Académie du vin",
    ],

    authors: [
        {
            name: "Wines & Spirits Academia",
        },
    ],

    creator: "Wines & Spirits Academia",

    publisher: "Wines & Spirits Academia",

    metadataBase: new URL("https://wsa-cameroun.com"),

    openGraph: {
        title: "Wines & Spirits Academia",
        description:
            "Découvrez l'excellence des métiers du vin, des spiritueux et du service professionnel.",

        url: "https://wsa-cameroun.com",

        siteName: "Wines & Spirits Academia",

        locale: "fr_FR",

        type: "website",

        images: [
            {
                url: "/images/logo-wsa.jpg",
                width: 1200,
                height: 630,
                alt: "Wines & Spirits Academia",
            },
        ],
    },

    twitter: {
        card: "summary_large_image",
        title: "Wines & Spirits Academia",
        description:
            "Académie de Sommellerie, Vins & Spiritueux au Cameroun.",

        images: ["/images/logo-wsa.jpg"],
    },

    robots: {
        index: true,
        follow: true,
    },

    icons: {
        icon: "/images/logo-wsa.jpg",
        shortcut: "/images/logo-wsa.jpg",
        apple: "/images/logo-wsa.jpg",
    },
};

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="fr">
        <body
            className={`
                    ${playfair.variable}
                    ${montserrat.variable}
                    antialiased
                    bg-black
                    text-white
                `}
        >
        {children}
        </body>
        </html>
    );
}