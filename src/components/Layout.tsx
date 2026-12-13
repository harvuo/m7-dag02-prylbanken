// Steg 6 · Layout = sidans ram.
// UPPGIFT: Returnera ett fragment med <Header />, <main id="start"> som innehåller children, och <Footer />.
import type { ReactNode } from "react";
import Footer from "./Footer";
import Header from "./Header";

type LayoutProps = {
  children: ReactNode;
};

export default function Layout({ children }: LayoutProps) {
  void children;
  return (
    <>
      <Header />
      <main id="start">{children}</main>
      <Footer />
    </>
  );
}
