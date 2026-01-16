import type { Metadata } from "next";
import {Inter } from "next/font/google";
import Header from "@/components/header";
import "./globals.css";

const inter = Inter({subsets : ["Latin"]})

export const metadata: Metadata = {
  title: "BillSense",
  description: "One stop Finance Platform",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen {inter.className} ">
        

        <footer className="bg-blue-50 py-12">
            <div className="container mx-auto px-4 text-center text-gray-600">
              <p>Made with ❤️ by Aliya Neda</p>
            </div>
        </footer>
      </body>
    </html>
  );
}
