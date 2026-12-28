import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Jovic BATA-NGUIMBI | Product Manager & Software Engineer",
  description: "Portfolio de Jovic BATA-NGUIMBI, Product Manager junior et développeur logiciel. Découvrez son parcours et ses produits.",
  keywords: ["portfolio", "Product Manager", "Product Owner", "développeur", "agile"],
  authors: [{ name: "Jovic BATA-NGUIMBI" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Jovic BATA-NGUIMBI | Product Manager & Software Engineer",
    description: "Parcours, produits et projets de Jovic BATA-NGUIMBI.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body
        className={`${inter.variable} ${poppins.variable} font-sans antialiased bg-gray-900`}
      >
        <div className="min-h-screen flex">
          {/* Sidebar */}
          <Sidebar />
          
          {/* Main Content */}
          <div className="flex-1 lg:pl-64">
            {/* Page Content */}
            <main className="min-h-screen">
              {children}
            </main>
          </div>
        </div>
      </body>
    </html>
  );
}
