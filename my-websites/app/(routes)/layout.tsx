import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import React from "react";

interface RoutLayoutProps {
  children: React.ReactNode;
}

const RoutLayout = ({ children }: RoutLayoutProps) => {
  return (
    <div className="flex flex-col">
      <Header />
      <div className="min-h-screen">{children}</div>
      <Footer />
    </div>
  );
};

export default RoutLayout;
