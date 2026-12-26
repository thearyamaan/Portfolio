import "./globals.css";
import "./figures.css";
import "./cinema.css";
import "./panels.css";
import "./paper.css";
import { Cormorant_Garamond, Inter } from "next/font/google";

// Cormorant Garamond sets headings, quotes and big numbers. Inter sets everything else.
const display = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-display", display: "swap" });
const italic = Cormorant_Garamond({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-italic", display: "swap" });
const body = Inter({ subsets: ["latin"], weight: ["300", "400", "500", "600"], variable: "--font-body", display: "swap" });

// Change this to your own domain once you have one: it turns the share image and icons
// into absolute URLs.
const SITE = "https://portfolio-rouge-delta-27.vercel.app";

const description =
  "Researcher, forecaster, writer. I study how AI models fail, score my election forecasts in public, and research how deepfakes should be governed. Computer science at MIT Bengaluru.";

export const metadata = {
  metadataBase: new URL(SITE),
  title: "Aryamaan Upadhyay",
  description,
  authors: [{ name: "Aryamaan Upadhyay" }],
  openGraph: { type: "profile", siteName: "Aryamaan Upadhyay", title: "Aryamaan Upadhyay", description, url: SITE, locale: "en_IN" },
  twitter: { card: "summary_large_image", title: "Aryamaan Upadhyay", description },
};

export const viewport = { themeColor: "#000000" };

// Runs before the first paint: a page left in paper mode opens that way, and a ?for= link is kept
// for the rest of the visit.
const first = `(function(){try{if(localStorage.getItem("paper")==="on")document.documentElement.classList.add("paper");var f=(location.search.match(/[?&]for=(\\w+)/)||[])[1];if(f)sessionStorage.setItem("for",f)}catch(e){}})()`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${italic.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: first }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
