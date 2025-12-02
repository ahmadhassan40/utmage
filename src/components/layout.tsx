import { ReactNode } from "react";
import { useLocation } from "react-router-dom";
import Navigation from "./navigation";

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();
  
  // Hide navigation on auth and dashboard pages
  const hideNavigation = location.pathname.startsWith('/auth') || 
                         location.pathname.startsWith('/dashboard') || 
                         location.pathname.startsWith('/bulk');

  return (
    <div className="min-h-screen bg-background">
      {!hideNavigation && <Navigation />}
      <main>
        {children}
      </main>
    </div>
  );
};

export default Layout;