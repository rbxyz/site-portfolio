import "@/styles/globals.css";
import { Anton, Geist, Geist_Mono, Space_Grotesk, Space_Mono } from "next/font/google";
import { ThemeProvider } from "@/app/_components/theme-provider";
import { Analytics } from "@vercel/analytics/next";
import { Providers } from "@/app/providers";
import { Toaster } from "sonner";

// Variable names match tailwind.config.ts (font-sans / font-mono).
const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

// Fontes do hero da home.
const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-grotesk",
  display: "swap",
});
const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-mono-sp",
  display: "swap",
});

export const metadata = {
  title: "Ruan Bueno · Desenvolvedor full-stack",
  description:
    "Desenvolvo os sistemas internos de uma distribuidora: compras, armazém, logística, marketplace e atendimento.",
  icons: {
    icon: "/logo.png",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0f0f0f",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${anton.variable} ${spaceGrotesk.variable} ${spaceMono.variable} font-sans`}
      >
        <Providers>
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            {children}
          </ThemeProvider>
        </Providers>
        <Analytics />
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
