import { Figtree } from "next/font/google";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata = {
  title: "Viktor. | Creative Portfolio",
  description: "I craft bold brands and modern websites with purpose. Creative portfolio of Viktor.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${figtree.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-black text-white selection:bg-[#F598F2] selection:text-black">
        {children}
      </body>
    </html>
  );
}
