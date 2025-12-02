import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Book, Code, Zap, BarChart3, Shield, Users } from "lucide-react";

const Docs = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="mt-[10px] pt-10 pb-12 md:pt-16 md:pb-16 bg-canvas">
        <div className="container max-w-[var(--max-width)] px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Documentation
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Everything you need to master UTMage and build perfect campaign links.
            </p>
          </div>
        </div>
      </section>

      <div className="container max-w-[var(--max-width)] px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="space-y-3">
              <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                Getting Started
              </h3>
              <div className="space-y-1">
                <Button variant="ghost" size="sm" className="w-full justify-start font-normal">
                  Quick Start
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start font-normal">
                  Your First Link
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start font-normal">
                  Understanding UTM
                </Button>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                Features
              </h3>
              <div className="space-y-1">
                <Button variant="ghost" size="sm" className="w-full justify-start font-normal">
                  Templates
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start font-normal">
                  Validation Policies
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start font-normal">
                  Bulk Builder
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start font-normal">
                  Short Links & QR
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start font-normal">
                  Report Links
                </Button>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                API
              </h3>
              <div className="space-y-1">
                <Button variant="ghost" size="sm" className="w-full justify-start font-normal">
                  Authentication
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start font-normal">
                  Generate Links
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start font-normal">
                  Bulk Operations
                </Button>
                <Button variant="ghost" size="sm" className="w-full justify-start font-normal">
                  Webhooks
                </Button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-12">
            {/* Quick Start */}
            <section className="space-y-6">
              <div className="flex items-center gap-3">
                <Book className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-bold">Getting Started</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Quick Start Guide</CardTitle>
                    <CardDescription>
                      Create your first campaign link in under 2 minutes.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ol className="list-decimal list-inside space-y-2 text-sm">
                      <li>Choose a channel template</li>
                      <li>Enter your base URL</li>
                      <li>Fill in campaign details</li>
                      <li>Copy your validated URL</li>
                    </ol>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Understanding UTM</CardTitle>
                    <CardDescription>
                      Learn the five UTM parameters and how to use them effectively.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-2 text-sm">
                      <div><Badge variant="secondary">utm_source</Badge> - Where traffic comes from</div>
                      <div><Badge variant="secondary">utm_medium</Badge> - How they found you</div>
                      <div><Badge variant="secondary">utm_campaign</Badge> - Campaign identifier</div>
                      <div><Badge variant="secondary">utm_content</Badge> - Specific content/ad</div>
                      <div><Badge variant="secondary">utm_term</Badge> - Paid search keywords</div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Templates */}
            <section className="space-y-6">
              <div className="flex items-center gap-3">
                <Zap className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-bold">Channel Templates</h2>
              </div>
              
              <p className="text-muted-foreground leading-relaxed">
                UTMage includes pre-built templates for every major marketing channel. 
                Each template follows industry best practices and ensures consistent naming.
              </p>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Email Template Example</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="bg-canvas p-4 rounded font-mono text-sm">
                      <div className="text-muted-foreground mb-2">// Template Definition</div>
                      <div>source: "newsletter"</div>
                      <div>medium: "email"</div>
                      <div>campaign: [user_input_required]</div>
                      <div>content: [optional]</div>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      This template auto-fills source and medium, requiring only your campaign name.
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Policies */}
            <section className="space-y-6">
              <div className="flex items-center gap-3">
                <Shield className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-bold">Validation Policies</h2>
              </div>
              
              <p className="text-muted-foreground leading-relaxed">
                Create rules that enforce your naming standards across all campaign links.
              </p>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Policy Schema (JSON)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="bg-canvas p-4 rounded font-mono text-sm overflow-x-auto">
                    <pre>{`{
  "required_params": ["source", "medium", "campaign"],
  "casing_rule": "lowercase",
  "separator": "underscore",
  "allowed_sources": [
    "google", "facebook", "newsletter", 
    "affiliate", "partner", "organic"
  ],
  "forbidden_chars": [" ", "&", "?", "#"],
  "max_length": {
    "campaign": 50,
    "content": 30
  }
}`}</pre>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Bulk Builder */}
            <section className="space-y-6">
              <div className="flex items-center gap-3">
                <Users className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-bold">Bulk Builder</h2>
              </div>
              
              <p className="text-muted-foreground leading-relaxed">
                Generate hundreds of campaign links from a CSV file. Perfect for large campaigns.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">CSV Format</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-canvas p-4 rounded font-mono text-xs">
                      <div className="font-semibold mb-2">base_url,campaign,source,medium,content,term</div>
                      <div>https://utmage.app,summer_sale,facebook,paid-social,carousel,</div>
                      <div>https://utmage.app,summer_sale,google,cpc,headline_a,url_builder</div>
                      <div>https://utmage.app,summer_sale,newsletter,email,top_banner,</div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Processing Steps</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ol className="list-decimal list-inside space-y-2 text-sm">
                      <li>Upload your CSV file</li>
                      <li>Preview and validate all rows</li>
                      <li>Review QA results per link</li>
                      <li>Export validated URLs</li>
                    </ol>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* API */}
            <section className="space-y-6">
              <div className="flex items-center gap-3">
                <Code className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-bold">API Reference</h2>
              </div>
              
              <p className="text-muted-foreground leading-relaxed">
                Integrate UTMage into your existing tools and workflows with our REST API.
              </p>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Generate Link Endpoint</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="bg-canvas p-4 rounded">
                      <div className="font-mono text-sm">
                        <span className="text-primary font-semibold">POST</span> /api/v1/links
                      </div>
                    </div>
                    <div className="bg-canvas p-4 rounded font-mono text-xs overflow-x-auto">
                      <div className="text-muted-foreground mb-2">// Request Body</div>
                      <pre>{`{
  "base_url": "https://utmage.app",
  "utm_source": "facebook",
  "utm_medium": "paid-social", 
  "utm_campaign": "summer_sale",
  "utm_content": "carousel_ad",
  "validate": true
}`}</pre>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* CTA */}
            <section className="pt-8 border-t border-border">
              <div className="text-center space-y-4">
                <h3 className="text-xl font-semibold">Ready to get started?</h3>
                <p className="text-muted-foreground">
                  Try UTMage free and see how easy campaign link management can be.
                </p>
                <Link to="/auth/signup">
                  <Button size="lg">
                    Start Building Links
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Docs;
