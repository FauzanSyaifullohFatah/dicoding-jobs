import { Inter } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ReactQueryProvider from "@/providers/ReactQueryProvider";

import "./globals.css";
import ".././styles/pages/dashboard.css";
import ".././styles/pages/vacancies.css";
import ".././styles/components/navbar.css";
import ".././styles/components/header.css";
import ".././styles/components/job-card.css";
import ".././styles/components/vacancy-list.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700"],
});

export const metadata = {
  title: {
    default: "Dicoding Jobs",
    template: "%s - Dicoding Jobs",
  },
  description: "Temukan lowongan pekerjaan terbaik di Dicoding Jobs",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={inter.className}>
        <ReactQueryProvider>
          <Navbar />
          {children}
          <Footer />
        </ReactQueryProvider>
      </body>
    </html>
  )
}