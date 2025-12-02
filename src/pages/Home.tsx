import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import URLBuilder from "@/components/url-builder";
import { ArrowRight, CheckCircle, Zap, Shield, BarChart3, Users, Building } from "lucide-react";

const Home = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden mt-[10px] pt-2 pb-20 md:pt- md:pb-32">
        <div className="container max-w-[var(--max-width)] px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Hero Content */}
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
                  Clean campaign links.{" "}
                  <span className="text-primary">Clear reports.</span>
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed">
                  Build UTM-tagged links in seconds, auto-QA your parameters, and jump straight to the right reports.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/auth/signup">
                  <Button variant="hero" size="lg" className="w-full sm:w-auto">
                    Start free
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/dashboard">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    Try live demo
                  </Button>
                </Link>
              </div>

              {/* Trust Strip */}
              <div className="pt-8 border-t border-border">
                <p className="text-sm text-muted-foreground mb-4">Trusted by growing teams</p>
                <div className="flex items-center gap-8 opacity-60">
                  <div className="text-sm font-medium">IndieApps</div>
                  <div className="text-sm font-medium">GrowthKit</div>
                  <div className="text-sm font-medium">LaunchPad</div>
                </div>
              </div>
            </div>

            {/* Hero Visual - Live Builder */}
            <div className="flex justify-center lg:justify-end">
              <URLBuilder />
            </div>
          </div>
        </div>
      </section>

      {/* Why UTMage Section */}
      <section className="py-16 md:py-24 bg-canvas">
        <div className="container max-w-[var(--max-width)] px-6">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold">Why UTMage?</h2>
            
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                UTMage standardizes your campaign tags so analytics stays clean and comparable. 
                No more inconsistent naming that makes reports impossible to read.
              </p>
              <p>
                Auto QA enforces your naming rules—no more typos, rogue casing, or missing parameters. 
                Every link follows your standards from day one.
              </p>
              <p>
                With one click, open the exact GA4 or Looker Studio view for the link you just built. 
                Skip the report hunting and see your data instantly.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto text-left">
              <div className="flex items-center gap-3 text-sm">
                <CheckCircle className="h-5 w-5 text-success shrink-0" />
                Templates per channel (Meta, Google Ads, Email, Affiliates)
              </div>
              <div className="flex items-center gap-3 text-sm">
                <CheckCircle className="h-5 w-5 text-success shrink-0" />
                Custom rules: allowed values, casing, separators
              </div>
              <div className="flex items-center gap-3 text-sm">
                <CheckCircle className="h-5 w-5 text-success shrink-0" />
                Bulk builder & CSV import
              </div>
              <div className="flex items-center gap-3 text-sm">
                <CheckCircle className="h-5 w-5 text-success shrink-0" />
                Short links & QR codes (demo)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24">
        <div className="container max-w-[var(--max-width)] px-6">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">Built for modern marketing teams</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to create, validate, and track campaign links that actually work.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Feature 1 */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Zap className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Visual Builder</h3>
              </div>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Pick a template, fill the blanks, and get a validated URL. UTMage converts spaces, 
                fixes casing, and prevents duplicates automatically.
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary">Source</Badge>
                <Badge variant="secondary">Medium</Badge>
                <Badge variant="secondary">Campaign</Badge>
                <Badge variant="secondary">Content</Badge>
                <Badge variant="secondary">Term</Badge>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Shield className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Auto QA & Governance</h3>
              </div>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Define policies once. UTMage checks required fields, separators (hyphen/underscore), 
                forbidden characters, and channel-specific presets.
              </p>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Badge className="bg-success text-white">✅ All required params present</Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary">⚠️ Uppercase detected → normalized</Badge>
                </div>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <BarChart3 className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Report Links</h3>
              </div>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Open the right report with one click—pre-filtered GA4 explorations or Looker Studio views. 
                No more hunting through dashboards.
              </p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm">GA4 Report</Button>
                <Button variant="outline" size="sm">Looker Studio</Button>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Users className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-xl font-semibold">Bulk & Collaboration</h3>
              </div>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Generate dozens of links from a sheet, apply rules in batch, export to CSV, 
                and share with your team. Scale without losing control.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-16 md:py-24 bg-canvas">
        <div className="container max-w-[var(--max-width)] px-6">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-3xl md:text-4xl font-bold">Built for every role</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Building className="h-6 w-6 text-primary" />
                  <CardTitle>Performance Marketer</CardTitle>
                </div>
                <CardDescription className="text-base">
                  "Standardize tags across teams and agencies. Finally, reports that make sense."
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Users className="h-6 w-6 text-primary" />
                  <CardTitle>Content Team</CardTitle>
                </div>
                <CardDescription className="text-base">
                  "Build links for newsletters without touching a spreadsheet. Templates save hours."
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <Zap className="h-6 w-6 text-primary" />
                  <CardTitle>Founders</CardTitle>
                </div>
                <CardDescription className="text-base">
                  "Ship campaigns faster; your reports stay clean. Focus on growth, not cleanup."
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 md:py-24">
        <div className="container max-w-[var(--max-width)] px-6">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold">
              Stop guessing. Start tagging right.
            </h2>
            <p className="text-xl text-muted-foreground">
              Clean links today, cleaner reports tomorrow.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/auth/signup">
                <Button variant="hero" size="lg" className="w-full sm:w-auto">
                  Start free
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  Try live demo
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
