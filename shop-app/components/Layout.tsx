import Navbar from "./Navbar";
import Footer from "./Footer";

interface LayoutProps {
  children: React.ReactNode;
  hideNav?: boolean;
}

export default function Layout({ children, hideNav = false }: LayoutProps) {
  return (
    <div className="flex flex-col min-h-screen">
      {!hideNav && <Navbar />}
      <main className={`flex-1 ${!hideNav ? "pt-16" : ""}`}>{children}</main>
      {!hideNav && <Footer />}
    </div>
  );
}
