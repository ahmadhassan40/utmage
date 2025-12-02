import { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import URLBuilder from "@/components/url-builder";
import { Link as LinkIcon, Clock, ExternalLink, Settings, Upload, FileText } from "lucide-react";

const recentLinks = [
  {
    id: 1,
    url: "https://utmage.app?utm_source=newsletter&utm_medium=email&utm_campaign=summer_sale",
    campaign: "summer_sale",
    source: "newsletter", 
    medium: "email",
    created: "2 hours ago",
    clicks: 143
  },
  {
    id: 2,
    url: "https://utmage.app?utm_source=facebook&utm_medium=paid-social&utm_campaign=product_launch",
    campaign: "product_launch",
    source: "facebook",
    medium: "paid-social", 
    created: "5 hours ago",
    clicks: 89
  },
  {
    id: 3,
    url: "https://utmage.app?utm_source=google&utm_medium=cpc&utm_campaign=brand_awareness",
    campaign: "brand_awareness",
    source: "google",
    medium: "cpc",
    created: "1 day ago", 
    clicks: 256
  }
];

const Dashboard = () => {
  const [selectedWorkspace, setSelectedWorkspace] = useState("personal");

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-background/95 backdrop-blur">
        <div className="container max-w-[var(--max-width)] px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <RouterLink to="/" className="flex items-center space-x-2">
                <div className="flex h-8 w-8 items-center justify-center rounded bg-primary text-primary-foreground font-bold text-sm">
                  U
                </div>
                <span className="font-bold text-lg">UTMage</span>
              </RouterLink>
              
              <Select value={selectedWorkspace} onValueChange={setSelectedWorkspace}>
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="personal">Personal Workspace</SelectItem>
                  <SelectItem value="team">Marketing Team</SelectItem>
                  <SelectItem value="agency">Agency Workspace</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
              <Button variant="outline" size="sm">
                Upgrade
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container max-w-[var(--max-width)] px-6 py-8">
        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="xl:col-span-1 space-y-6">
            <div className="space-y-3">
              <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                Tools
              </h3>
              <div className="space-y-1">
                <Button variant="ghost" size="sm" className="w-full justify-start font-normal">
                  <LinkIcon className="h-4 w-4 mr-3" />
                  Builder
                </Button>
                <RouterLink to="/bulk">
                  <Button variant="ghost" size="sm" className="w-full justify-start font-normal">
                    <Upload className="h-4 w-4 mr-3" />
                    Bulk Builder
                  </Button>
                </RouterLink>
                <Button variant="ghost" size="sm" className="w-full justify-start font-normal">
                  <Settings className="h-4 w-4 mr-3" />
                  Policies
                </Button>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                Templates
              </h3>
              <div className="space-y-1 text-sm">
                <div className="p-2 text-muted-foreground">📧 Email Marketing</div>
                <div className="p-2 text-muted-foreground">📱 Paid Social</div>
                <div className="p-2 text-muted-foreground">🔍 Google Ads</div>
                <div className="p-2 text-muted-foreground">🎯 Display Ads</div>
                <div className="p-2 text-muted-foreground">🤝 Affiliate</div>
                <div className="p-2 text-muted-foreground">🔗 Partnerships</div>
              </div>
            </div>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Usage This Month</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>Links generated</span>
                    <span className="font-medium">23/50</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: '46%' }}></div>
                  </div>
                </div>
                <Button size="sm" variant="outline" className="w-full">
                  Upgrade Plan
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="xl:col-span-2 space-y-8">
            {/* URL Builder */}
            <URLBuilder />

            {/* Recent Links */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Recent Links
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Campaign</TableHead>
                      <TableHead>Source</TableHead>
                      <TableHead>Medium</TableHead>
                      <TableHead>Created</TableHead>
                      <TableHead>Clicks</TableHead>
                      <TableHead></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {recentLinks.map((link) => (
                      <TableRow key={link.id}>
                        <TableCell className="font-medium">
                          <code className="text-xs bg-canvas px-2 py-1 rounded">
                            {link.campaign}
                          </code>
                        </TableCell>
                        <TableCell>{link.source}</TableCell>
                        <TableCell>{link.medium}</TableCell>
                        <TableCell className="text-muted-foreground">{link.created}</TableCell>
                        <TableCell className="font-medium">{link.clicks}</TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm">
                            <ExternalLink className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>

          {/* Report Links Panel */}
          <div className="xl:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Report Links</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Quick access to your analytics reports
                </p>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    GA4 Overview
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Campaign Performance
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Looker Studio
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Total Links</span>
                    <Badge variant="secondary">127</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Active Campaigns</span>
                    <Badge variant="secondary">8</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">This Month</span>
                    <Badge>23</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Need Help?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Learn how to get the most out of UTMage
                </p>
                <div className="space-y-2">
                  <RouterLink to="/docs">
                    <Button variant="ghost" size="sm" className="w-full justify-start">
                      <FileText className="h-4 w-4 mr-2" />
                      Documentation
                    </Button>
                  </RouterLink>
                  <Button variant="ghost" size="sm" className="w-full justify-start">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Video Tutorials
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
