import Footer from "@/components/footer/Footer";
import "./globals.css";
import localFont from "next/font/local";
import Header from "@/components/header/Header";
import TokensMarquee from "@/components/header/TokensMarquee";
import PreloaderProvider from "./PreloaderProvider";

const neueMachinaFont = localFont({
  src: [
    {
      path: "./fonts/neue-machina/NeueMachina-Regular.otf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/neue-machina/NeueMachina-Light.otf",
      weight: "100 300",
      style: "italic",
    },
    {
      path: "./fonts/neue-machina/NeueMachina-Ultrabold.otf",
      weight: "700 900",
      style: "normal",
    },
  ],
  variable: "--font-neue-machina",
});

const apfelFont = localFont({
  src: [
    {
      path: "./fonts/apfel-grotezk/ApfelGrotezk-Regular.woff",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/apfel-grotezk/ApfelGrotezk-Fett.woff",
      weight: "700",
      style: "bold",
    },
  ],
  variable: "--font-apfel",
  weight: "100 900",
});

export const metadata = {
  title: "Live Data & Neo Oracles for TradFi & DeFi",
  description:
    "Find out how Crypto Data Live is redefining how data moves between traditional and decentralized finance thanks to their neo oracles, AI agents and live data flows.",
};

export default async function RootLayout({ children, params }) {
  const lang = (await params).lang;
  return (
    <html lang="en">
      <body
        className={`${neueMachinaFont.variable} ${apfelFont.variable} font-apfel`}
      >
        <PreloaderProvider>
          <TokensMarquee />
          <Header />
          {children}
          <Footer lang={lang} />
        </PreloaderProvider>
      </body>
    </html>
  );
}
