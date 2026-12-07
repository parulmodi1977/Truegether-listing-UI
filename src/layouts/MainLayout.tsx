import type { ReactNode } from "react";
import Header from "@/components/Header/Header.tsx";
import MobileHeader from "@/components/Header/MobileHeader";
import Footer from "@/components/Footer/Footer.tsx";

interface MainLayoutProps {
  children: ReactNode;
  onNavigate?: (page: string) => void;
}

function MainLayout({ children, onNavigate }: MainLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <MobileHeader onNavigate={onNavigate} />
      <Header onNavigate={onNavigate} />
      <main className="flex-1">{children}</main>
      <Footer onNavigate={onNavigate} />
    </div>
  );
}

export default MainLayout;
