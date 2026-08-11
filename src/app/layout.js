import { Theme } from "@radix-ui/themes";
import Header from "@/components/Header/Header";
import ShopContext from "@/context/ShopContext";
import "./globals.css";
import SwapTop from "@/components/SwapTop/SwapTop";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ShopContext>
          <Header />
          <Theme>{children}</Theme>
        </ShopContext>
        <SwapTop />
      </body>
    </html>
  );
}
