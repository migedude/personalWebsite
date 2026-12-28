import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
const navigation = [
  ["Work", "/#work"],
  ["Projects", "/#projects"],
  ["About", "/#about"],
  ["Resume", "/MiguelContrerasResume.pdf"],
];
export const metadata: Metadata = {
  title: "Miguel Contreras · UC Berkeley",
  description:
    "Miguel Contreras’s software engineering projects, education research and coursework at UC Berkeley.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${GeistSans.variable} ${GeistMono.variable}`}>
        <header id="top">
          <nav aria-label="Main">
            {navigation.map(([label, href]) => (
              <a key={href} href={href}>
                {label}
              </a>
            ))}
          </nav>
        </header>
        <main>{children}</main>
        <footer>
          <a href="mailto:miguel.contreras@berkeley.edu">
            miguel.contreras@berkeley.edu
          </a>
          <a href="#top">Back to top</a>
        </footer>
      </body>
    </html>
  );
}
