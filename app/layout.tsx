import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/sidebar";
import { DataProvider } from "@/lib/data-context";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FinanceApp - Sistem Keuangan & Akuntansi",
  description: "Sistem manajemen keuangan dan akuntansi lengkap",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={inter.className}>
        <DataProvider>
          <div className="flex min-h-screen bg-slate-100">
            <Sidebar />
            <main className="flex-1 p-8">
              {children}
            </main>
          </div>
        </DataProvider>
      </body>
    </html>
  );
}
