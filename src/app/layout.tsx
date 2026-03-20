import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SupportStation - Soporte técnico práctico",
  description: "Soluciones prácticas y tutoriales actualizados para software y hardware.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const currentYear = new Date().getFullYear();

  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <footer className="mt-auto border-t border-emerald-100 bg-[#dff8f2]/60">
          <div className="mx-auto w-full max-w-6xl px-4 py-7 text-center text-sm text-slate-600 sm:px-6">
            <p className="font-semibold text-slate-800">SupportStation</p>
            <p className="mt-1">Soporte técnico práctico para software y hardware.</p>
            <p className="mt-2 text-xs text-slate-500">
              © {currentYear} SupportStation. Todos los derechos reservados.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
