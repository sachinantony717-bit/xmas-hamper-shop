import { Outfit, Great_Vibes } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/CartContext";
import Footer from "@/components/Footer";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-body", display: 'swap' });
const greatVibes = Great_Vibes({ weight: "400", subsets: ["latin"], variable: "--font-heading", display: 'swap' });

export const metadata = {
    title: "Santa's Gift Hampers | Premium Christmas Gifts",
    description: "Curated Christmas gift hampers for your loved ones.",
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body className={`${outfit.variable} ${greatVibes.variable}`}>
                <CartProvider>
                    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ flex: 1 }}>{children}</div>
                        <Footer />
                    </div>
                </CartProvider>
            </body>
        </html>
    );
}
