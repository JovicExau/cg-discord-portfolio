import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/layout/Sidebar";
export const metadata: Metadata = { title: { default: "Jovic BATA-NGUIMBI | Product Manager junior", template: "%s | Jovic BATA-NGUIMBI" }, description: "Portfolio de Jovic BATA-NGUIMBI, Product Manager junior et développeur logiciel." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
 return <html lang="fr"><body><Sidebar/><main>{children}</main><footer className="site-footer"><span>© {new Date().getFullYear()} Jovic BATA-NGUIMBI</span><span>Portfolio · Brazzaville</span></footer></body></html>;
}