import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { NavBar } from "@/src/components/organisms/navBar.component";

const montserrat = Montserrat({
  variable: "--montserrat",
  subsets: ["latin"]
})

export const metadata: Metadata = {
  title: "Kanban",
  description: "Kanban demo",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl">
      <body
        className={`${montserrat.variable} antialiased`}
      >
        <NavBar/>
        {children}
      </body>
    </html>
  );
}
