import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Youseph Enouri | Mechanical Engineering Co-op Student";
const description =
  "My mechanical engineering co-op portfolio spans vibration mitigation, heavy equipment manufacturing, product development, and biomedical innovation.";

const themeScript = `
  (function () {
    try {
      var stored = localStorage.getItem("theme");
      var theme = stored || "dark";
      document.documentElement.classList.toggle("dark", theme === "dark");
    } catch (error) {
      document.documentElement.classList.add("dark");
    }
  })();
`;

export const metadata: Metadata = {
  metadataBase: new URL("https://youseph-enouri.vercel.app"),
  title,
  description,
  applicationName: "Youseph Enouri Portfolio",
  authors: [{ name: "Youseph Enouri" }],
  keywords: [
    "Youseph Enouri",
    "Mechanical Engineering",
    "Co-op Student",
    "University of Guelph",
    "SolidWorks",
    "Vibration Mitigation",
    "Manufacturing Engineering",
    "Biomedical Innovation"
  ],
  openGraph: {
    title,
    description,
    type: "website",
    url: "https://youseph-enouri.vercel.app",
    images: [
      {
        url: "/assets/headshot/youseph-enouri.png",
        width: 800,
        height: 800,
        alt: "Youseph Enouri"
      }
    ]
  },
  robots: {
    index: true,
    follow: true
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#090a0c"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <div className="site-shell">{children}</div>
      </body>
    </html>
  );
}
