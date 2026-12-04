import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Chennai Institute of Technology | Student Result Portal",
  description:
    "Chennai Institute of Technology Controller of Examination & Semester End Examination Results Portal powered by bloom.ai",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased bg-[#f8fafc] text-slate-900">
        {children}
      </body>
    </html>
  );
}
