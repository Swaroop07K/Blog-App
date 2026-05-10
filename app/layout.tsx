import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import { type Viewport } from "next";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-sans",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

export const viewport: Viewport = {
  themeColor: "#FDFCFB",
  width: "device-width",
  initialScale: 1,
};

export const metadata = {
  title: {
    default: "ARCHIVE | CloudBlog Press",
    template: "%s | ARCHIVE",
  },
  description: "A secure and high-performance blog platform for technical writing.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`h-full ${inter.variable} ${playfair.variable}`}>
      <body className="flex flex-col min-h-full bg-[#FDFCFB] text-[#1A1A1A] font-sans selection:bg-[#E5E2DE]">
        <div className="flex-grow flex flex-col border-4 border-[#1A1A1A] m-2 sm:m-4 min-h-[calc(100vh-1rem)] sm:min-h-[calc(100vh-2rem)]">
          <Navbar />
          <main className="flex-grow flex flex-col">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
