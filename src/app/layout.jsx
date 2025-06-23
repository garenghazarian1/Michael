import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import IntlProvider from "../components/IntlProvider";
import BackgroundMusic from "@/components/BackgroundMusic/BackgroundMusic";

console.log("✅ RootLayout is rendering...");

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// ✅ Updated Metadata
export const metadata = {
  title: "Michael's Baptism",
  description: "A joyful invitation to celebrate Michael’s baptism with us!",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <BackgroundMusic />
        <IntlProvider>{children}</IntlProvider>
      </body>
    </html>
  );
}
