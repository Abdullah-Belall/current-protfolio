import "./globals.css";
import openSans from "./utils/fonts/open-sans";
import monoton from "./utils/fonts/monoton";
import caprasimo from "./utils/fonts/caprasimo";

export const metadata = {
  metadataBase: new URL("https://abdullah-belal-portfolio.vercel.app"),
  title: "Abdullah Belal - Full Stack Developer",
  description:
    "Full stack Developer (React.js | Node.js) with 2+ years of experience in building scalable web applications, developing APIs, and optimizing performance. Proficient in React.js, Node.js, and database management. Skilled in delivering high-quality code and ensuring seamless frontend-backend integration.",
  openGraph: {
    title: "Abdullah Belal - Full Stack Developer",
    description:
      "Full stack Developer (React.js | Node.js) with 2+ years of experience in building scalable web applications, developing APIs, and optimizing performance. Proficient in React.js, Node.js, and database management. Skilled in delivering high-quality code and ensuring seamless frontend-backend integration.",
    url: "https://abdullah-belal-portfolio.vercel.app",
    siteName: "Abdullah Belal Portfolio",
    images: [
      {
        url: "/logo.ico",
        width: 1200,
        height: 630,
        alt: "Cover Image",
      },
    ],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${openSans.variable} ${caprasimo.variable} ${monoton.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
