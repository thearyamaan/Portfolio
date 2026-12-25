import "./globals.css";
import { JetBrains_Mono, Source_Serif_4 } from "next/font/google";
import localFont from "next/font/local";

// Fraunces (SIL Open Font License), cut down to the soft, wonky letters and the weights the
// headings use, which makes the file less than half the size. Weights outside 380 to 500 need a new cut.
const display = localFont({ src: "./fonts/fraunces.woff2", weight: "380 500", variable: "--font-display", display: "swap" });
const body = Source_Serif_4({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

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

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F4F1EA" },
    { media: "(prefers-color-scheme: dark)", color: "#111210" },
  ],
};

// Runs before the first paint, so the page never flashes the wrong theme.
const restore = `(function(){try{var c=document.documentElement.classList,t=localStorage.getItem("theme");if(t?t==="dark":matchMedia("(prefers-color-scheme: dark)").matches)c.add("dark");if(localStorage.getItem("paper")==="on")c.add("paper")}catch(e){}})()`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: restore }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
