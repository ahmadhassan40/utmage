import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Link } from "react-router-dom";
import { 
  Zap, 
  Shield, 
  BarChart3, 
  Users, 
  FileText, 
  QrCode,
  ArrowRight,
  Code,
  Database
} from "lucide-react";

const Product = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="mt-[10px] pt-10 pb-12 md:pt-16 md:pb-16">
        <div className="container max-w-[var(--max-width)] px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Professional campaign URL management
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Every feature you need to create, validate, and track campaign links that drive results. 
              From simple builders to enterprise governance.
            </p>
          </div>
        </div>
      </section>

      {/* Templates by Channel */}
      <section className="py-12 md:py-16 bg-canvas">
        <div className="container max-w-[var(--max-width)] px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Zap className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Templates by Channel</h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Pre-built templates for every marketing channel. Each template includes 
                best-practice naming conventions and required parameters for that channel.
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div className="text-sm font-medium p-3 bg-background rounded border">📧 Email Marketing</div>
                <div className="text-sm font-medium p-3 bg-background rounded border">📱 Paid Social</div>
                <div className="text-sm font-medium p-3 bg-background rounded border">🔍 Google Ads</div>
                <div className="text-sm font-medium p-3 bg-background rounded border">🎯 Display Ads</div>
                <div className="text-sm font-medium p-3 bg-background rounded border">🤝 Affiliate</div>
                <div className="text-sm font-medium p-3 bg-background rounded border">🔗 Partnerships</div>
              </div>
            </div>
            <div className="flex justify-center">
              <Card className="w-full max-w-md shadow-1">
                <CardHeader>
                  <CardTitle className="text-base">Email Template Example</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Source:</span>
                    <code className="text-primary">newsletter</code>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Medium:</span>
                    <code className="text-primary">email</code>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Campaign:</span>
                    <code className="text-primary">[your_campaign]</code>
                  </div>
                  <Separator />
                  <div className="text-xs text-muted-foreground">
                    Auto-fills source and medium, requires campaign name
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Validation Policies */}
      <section className="py-12 md:py-16">
        <div className="container max-w-[var(--max-width)] px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 flex justify-center">
              <Card className="w-full max-w-md shadow-1">
                <CardHeader>
                  <CardTitle className="text-base">Policy Example (JSON)</CardTitle>
                </CardHeader>
                <CardContent className="text-xs">
                  <pre className="text-muted-foreground overflow-x-auto">
{`{
  "required": ["source", "medium", "campaign"],
  "casing": "lowercase",
  "separator": "underscore",
  "allowed_sources": [
    "google", "facebook", "newsletter", 
    "affiliate", "partner"
  ],
  "forbidden_chars": [" ", "&", "?"]
}`}
                  </pre>
                </CardContent>
              </Card>
            </div>
            <div className="order-1 lg:order-2 space-y-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Validation Policies</h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Define your naming standards once, enforce them everywhere. 
                Set required fields, allowed values, casing rules, and character restrictions.
              </p>
              <div className="space-y-3">
                <Badge className="bg-success text-white">✅ Required field validation</Badge>
                <Badge variant="secondary">⚙️ Custom casing rules</Badge>
                <Badge variant="secondary">🔒 Allowed value lists</Badge>
                <Badge variant="secondary">🚫 Forbidden character blocking</Badge>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bulk Builder */}
      <section className="py-12 md:py-16 bg-canvas">
        <div className="container max-w-[var(--max-width)] px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <FileText className="h-6 w-6 text-primary" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold">Bulk Builder</h2>
              </div>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Upload a CSV with your campaigns and generate hundreds of validated URLs at once. 
                Perfect for launch days, seasonal campaigns, or agency workflows.
              </p>
              <div className="space-y-2 text-sm">
                <div>📁 <strong>CSV Import:</strong> campaign_name, source, medium, content, term</div>
                <div>✅ <strong>Bulk Validation:</strong> All policies applied to every row</div>
                <div>📊 <strong>QA Report:</strong> See issues before you export</div>
                <div>💾 <strong>CSV Export:</strong> Get your validated URLs ready to use</div>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="space-y-4 w-full max-w-md">
                <Card className="shadow-1">
                  <CardHeader>
                    <CardTitle className="text-base">CSV Format</CardTitle>
                  </CardHeader>
                  <CardContent className="text-xs font-mono">
                    <div className="space-y-1">
                      <div className="font-semibold">campaign,source,medium,content</div>
                      <div>summer_sale,facebook,paid-social,carousel</div>
                      <div>summer_sale,google,cpc,headline_a</div>
                      <div>summer_sale,newsletter,email,top_banner</div>
                    </div>
                  </CardContent>
                </Card>
                <Button className="w-full" variant="outline">
                  <FileText className="h-4 w-4 mr-2" />
                  Upload CSV
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Features */}
      <section className="py-12 md:py-16">
        <div className="container max-w-[var(--max-width)] px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">More powerful features</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need for professional campaign management, from links to reports.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Short Links & QR */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <QrCode className="h-6 w-6 text-primary" />
                  <CardTitle>Short Links & QR</CardTitle>
                </div>
                <CardDescription>
                  Generate branded short links and QR codes for your campaign URLs. 
                  Perfect for print, social, and mobile.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Report Links */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <BarChart3 className="h-6 w-6 text-primary" />
                  <CardTitle>Report Links</CardTitle>
                </div>
                <CardDescription>
                  One-click access to pre-filtered GA4 explorations and Looker Studio reports. 
                  See your campaign data instantly.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Team Collaboration */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Users className="h-6 w-6 text-primary" />
                  <CardTitle>Teams & Roles</CardTitle>
                </div>
                <CardDescription>
                  Workspaces for different teams, role-based permissions, and audit logs. 
                  Enterprise-grade collaboration.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* API Access */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Code className="h-6 w-6 text-primary" />
                  <CardTitle>API Access</CardTitle>
                </div>
                <CardDescription>
                  REST API for programmatic link generation. Integrate UTMage into your 
                  existing workflows and tools.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* Data Export */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Database className="h-6 w-6 text-primary" />
                  <CardTitle>Data Export</CardTitle>
                </div>
                <CardDescription>
                  Export your link history, QA reports, and usage analytics. 
                  Your data, your way, anytime.
                </CardDescription>
              </CardHeader>
            </Card>

            {/* SSO & Security */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Shield className="h-6 w-6 text-primary" />
                  <CardTitle>SSO & Security</CardTitle>
                </div>
                <CardDescription>
                  Single sign-on, two-factor authentication, and enterprise security features. 
                  Protect your campaign data.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-canvas">
        <div className="container max-w-[var(--max-width)] px-6">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold">
              Ready to clean up your campaign links?
            </h2>
            <p className="text-lg text-muted-foreground">
              Start with our free plan and scale as you grow. No credit card required.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/auth/signup">
                <Button variant="hero" size="lg">
                  Start free
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/pricing">
                <Button variant="outline" size="lg">
                  View pricing
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Product;
