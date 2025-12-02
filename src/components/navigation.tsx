import { Link, useLocation } from "react-router-dom";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

const Navigation = () => {
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-[var(--max-width)] items-center justify-between px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <div className="flex h-8 w-8 items-center justify-center rounded bg-primary text-primary-foreground font-bold text-sm">
            U
          </div>
          <span className="font-bold text-lg">UTMage</span>
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link 
            to="/product" 
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              isActive("/product") ? "text-foreground" : "text-muted-foreground"
            )}
          >
            Product
          </Link>
          <Link 
            to="/pricing" 
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              isActive("/pricing") ? "text-foreground" : "text-muted-foreground"
            )}
          >
            Pricing
          </Link>
          <Link 
            to="/docs" 
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              isActive("/docs") ? "text-foreground" : "text-muted-foreground"
            )}
          >
            Docs
          </Link>
          <Link 
            to="/status" 
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              isActive("/status") ? "text-foreground" : "text-muted-foreground"
            )}
          >
            Status
          </Link>
        </nav>

        {/* CTA Buttons */}
        <div className="flex items-center space-x-3">
          <Link to="/dashboard">
            <Button variant="ghost" size="sm">
              Try live demo
            </Button>
          </Link>
          <Link to="/auth/signup">
            <Button size="sm">
              Start free
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navigation;