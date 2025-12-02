import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-canvas flex items-center justify-center px-6 py-16">
      <div className="w-full max-w-xl space-y-8 text-center">
        <div className="inline-flex items-center rounded-full border border-border bg-background px-4 py-1 text-xs font-semibold tracking-wide text-muted-foreground">
          404 · Page not found
        </div>

        <Card className="shadow-2">
          <CardHeader>
            <CardTitle className="text-3xl">We lost that page</CardTitle>
            <CardDescription>
              The URL you entered doesn&apos;t exist or has been moved.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-left">
            <p className="text-muted-foreground">
              Double-check the link or head back to the main site. If you think this is a mistake,
              please let us know so we can fix it.
            </p>
            <div className="rounded-lg border border-dashed border-border bg-canvas px-4 py-3 text-sm">
              <span className="text-muted-foreground">Attempted route:</span>
              <code className="ml-2 rounded bg-background px-2 py-1 text-primary">
                {location.pathname}
              </code>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link to="/">
            <Button size="lg" className="w-full sm:w-auto">
              Back to homepage
            </Button>
          </Link>
          <Link to="/docs">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              Browse docs
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
