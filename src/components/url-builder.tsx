import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Copy, ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { useToast } from "@/hooks/use-toast";

const templates = [
  { id: "email", name: "Email", source: "newsletter", medium: "email" },
  { id: "paid-social", name: "Paid Social", source: "facebook", medium: "paid-social" },
  { id: "organic-social", name: "Organic Social", source: "twitter", medium: "social" },
  { id: "google-ads", name: "Google Ads", source: "google", medium: "cpc" },
  { id: "display", name: "Display", source: "banner", medium: "display" },
  { id: "affiliate", name: "Affiliate", source: "partner", medium: "affiliate" },
];

const URLBuilder = () => {
  const [baseUrl, setBaseUrl] = useState("https://utmage.app");
  const [template, setTemplate] = useState("");
  const [source, setSource] = useState("");
  const [medium, setMedium] = useState("");
  const [campaign, setCampaign] = useState("");
  const [content, setContent] = useState("");
  const [term, setTerm] = useState("");
  const [generatedUrl, setGeneratedUrl] = useState("");
  const [qaResults, setQaResults] = useState<Array<{type: 'success' | 'warning' | 'error', message: string}>>([]);
  const { toast } = useToast();

  // Auto-generate URL and QA when inputs change
  useEffect(() => {
    if (!baseUrl || !source || !medium || !campaign) {
      setGeneratedUrl("");
      setQaResults([]);
      return;
    }

    const params = new URLSearchParams();
    
    // Clean and validate parameters
    const cleanSource = source.toLowerCase().replace(/\s+/g, '_');
    const cleanMedium = medium.toLowerCase().replace(/\s+/g, '_');
    const cleanCampaign = campaign.toLowerCase().replace(/\s+/g, '_');
    
    params.set('utm_source', cleanSource);
    params.set('utm_medium', cleanMedium);
    params.set('utm_campaign', cleanCampaign);
    
    if (content) {
      params.set('utm_content', content.toLowerCase().replace(/\s+/g, '_'));
    }
    if (term) {
      params.set('utm_term', term.toLowerCase().replace(/\s+/g, '_'));
    }

    const url = `${baseUrl}?${params.toString()}`;
    setGeneratedUrl(url);

    // Generate QA results
    const qa: Array<{type: 'success' | 'warning' | 'error', message: string}> = [];
    
    qa.push({ type: 'success', message: 'All required params present' });
    
    if (source !== cleanSource || medium !== cleanMedium || campaign !== cleanCampaign) {
      qa.push({ type: 'warning', message: 'Uppercase/spaces detected → normalized' });
    }
    
    qa.push({ type: 'success', message: 'Separator policy: underscore' });
    
    if (template) {
      qa.push({ type: 'success', message: `Channel preset: ${templates.find(t => t.id === template)?.name}` });
    }

    setQaResults(qa);
  }, [baseUrl, source, medium, campaign, content, term, template]);

  const handleTemplateChange = (templateId: string) => {
    setTemplate(templateId);
    const selectedTemplate = templates.find(t => t.id === templateId);
    if (selectedTemplate) {
      setSource(selectedTemplate.source);
      setMedium(selectedTemplate.medium);
    }
  };

  const copyUrl = async () => {
    if (!generatedUrl) return;
    
    try {
      await navigator.clipboard.writeText(generatedUrl);
      toast({
        title: "URL copied!",
        description: "Campaign URL has been copied to your clipboard.",
      });
    } catch (err) {
      toast({
        title: "Copy failed",
        description: "Please copy the URL manually.",
        variant: "destructive",
      });
    }
  };

  return (
    <Card className="w-full max-w-2xl shadow-1">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>URL Builder</span>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <ExternalLink className="h-4 w-4 mr-2" />
              GA4 Report
            </Button>
            <Button variant="outline" size="sm">
              <ExternalLink className="h-4 w-4 mr-2" />
              Looker Studio
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Template Selector */}
        <div className="space-y-2">
          <Label htmlFor="template">Template</Label>
          <Select value={template} onValueChange={handleTemplateChange}>
            <SelectTrigger>
              <SelectValue placeholder="Choose a channel template" />
            </SelectTrigger>
            <SelectContent>
              {templates.map((t) => (
                <SelectItem key={t.id} value={t.id}>
                  {t.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Base URL */}
        <div className="space-y-2">
          <Label htmlFor="baseUrl">Base URL *</Label>
          <Input
            id="baseUrl"
            value={baseUrl}
            onChange={(e) => setBaseUrl(e.target.value)}
            placeholder="https://utmage.app"
          />
        </div>

        {/* UTM Parameters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="source">Source *</Label>
            <Input
              id="source"
              value={source}
              onChange={(e) => setSource(e.target.value)}
              placeholder="facebook"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="medium">Medium *</Label>
            <Input
              id="medium"
              value={medium}
              onChange={(e) => setMedium(e.target.value)}
              placeholder="paid-social"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="campaign">Campaign *</Label>
            <Input
              id="campaign"
              value={campaign}
              onChange={(e) => setCampaign(e.target.value)}
              placeholder="summer_sale_2024"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="content">Content</Label>
            <Input
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="hero_banner"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="term">Term</Label>
            <Input
              id="term"
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder="url_builder"
            />
          </div>
        </div>

        {/* Generated URL */}
        {generatedUrl && (
          <div className="space-y-2">
            <Label>Generated URL</Label>
            <div className="flex gap-2">
              <div className="flex-1 p-3 bg-canvas rounded font-mono text-sm break-all">
                {generatedUrl}
              </div>
              <Button variant="outline" size="sm" onClick={copyUrl}>
                <Copy className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        {/* QA Results */}
        {qaResults.length > 0 && (
          <div className="space-y-2">
            <Label>Auto QA Results</Label>
            <div className="space-y-2">
              {qaResults.map((result, index) => (
                <Badge 
                  key={index} 
                  variant={result.type === 'success' ? 'default' : result.type === 'warning' ? 'secondary' : 'destructive'}
                  className="w-full justify-start text-xs py-2"
                >
                  {result.type === 'success' && '✅'} 
                  {result.type === 'warning' && '⚠️'} 
                  {result.type === 'error' && '❌'}
                  <span className="ml-2">{result.message}</span>
                </Badge>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default URLBuilder;