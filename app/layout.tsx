import "@fontsource-variable/sora/index.css";
import "@fontsource-variable/manrope/index.css";
import "@fontsource-variable/jetbrains-mono/index.css";
import "./globals.css";
export { siteMetadata as metadata } from "@/data/seo";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{document.documentElement.classList.toggle("dark",(localStorage.getItem("theme")|| (matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"))==="dark")}catch{}`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
