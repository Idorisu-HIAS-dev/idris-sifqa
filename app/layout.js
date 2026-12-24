import "./globals.css";
import "./effects.css";
import Effects from "@/components/Effects";
import Preloader from "@/components/Preloader";
import Shell from "@/components/Shell";

export const metadata = {
  description: "Portofolio Haidar Idris, designer dan web builder.",
};
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;800&family=Cairo:wght@500;800&family=Chakra+Petch:wght@300;500&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,400&display=swap" />
      </head>
      <body>
        <Preloader />
        <Effects />
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
