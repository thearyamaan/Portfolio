import "./globals.css";
import "./figures.css";
import "./stream.css";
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
  "Election forecasts you can steer, wrong maths steps you can label, and expert votes you can re-count. Research by Aryamaan Upadhyay, computer science student at Manipal Institute of Technology Bengaluru.";

export const metadata = {
  metadataBase: new URL(SITE),
  title: "Aryamaan Upadhyay",
  description,
  authors: [{ name: "Aryamaan Upadhyay" }],
  openGraph: { type: "profile", siteName: "Aryamaan Upadhyay", title: "Aryamaan Upadhyay", description, url: SITE, locale: "en_IN" },
  twitter: { card: "summary_large_image", title: "Aryamaan Upadhyay", description },
};

export const viewport = { themeColor: "#000000" };

// Runs before the first paint. A page left in paper mode opens that way, and the profile gate shows
// once per visit: not with a ?for= link, not when the address points at a title, not in paper mode.
const first = `(function(){try{var c=document.documentElement.classList;if(localStorage.getItem("paper")==="on"){c.add("paper");return}var f=(location.search.match(/[?&]for=(\\w+)/)||[])[1];if(f)sessionStorage.setItem("for",f);if(!sessionStorage.getItem("for")&&location.hash.length<2)c.add("gate");if(/^(research|ai|consulting)$/.test(sessionStorage.getItem("for")))c.add("wait")}catch(e){}})()`;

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
