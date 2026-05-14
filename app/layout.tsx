import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "AwardSpring",
  description: "Student Scholarship Portal",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <Sidebar />
        <div className="md:ml-[200px] flex flex-col min-h-screen">
          <main className="flex-1 p-6 md:p-8">
            <div className="max-w-[860px]">{children}</div>
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
