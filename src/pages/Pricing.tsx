import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Link } from "react-router-dom";
import { Check, ArrowRight } from "lucide-react";

const Pricing = () => {
  const [isYearly, setIsYearly] = useState(false);

  const plans = [
    {
      name: "Free",
      price: { monthly: 0, yearly: 0 },
      description: "Perfect for getting started",
      features: [
        "1 workspace",
        "50 links/month",
        "Basic QA validation",
        "3 channel templates",
        "CSV export",
        "Community support"
      ],
      limitations: [
        "No custom policies",
        "No bulk builder",
        "No report links"
      ],
      cta: "Start for free",
      variant: "outline" as const
    },
    {
      name: "Starter",
      price: { monthly: 29, yearly: 290 },
      description: "For growing marketing teams",
      features: [
        "3 workspaces",
        "1,000 links/month", 
        "Custom validation policies",
        "All channel templates",
        "Bulk builder & CSV import",
        "Short links & QR codes",
        "Report links (GA4/Looker)",
        "Email support"
      ],
      limitations: [],
      cta: "Upgrade to Starter",
      variant: "default" as const,
      popular: true
    },
    {
      name: "Pro", 
      price: { monthly: 99, yearly: 990 },
      description: "For enterprise marketing operations",
      features: [
        "10 workspaces",
        "10,000 links/month",
        "Advanced team roles",
        "SSO & 2FA",
        "Audit logs",
        "API access",
        "Custom integrations",
        "Priority support",
        "Dedicated success manager"
      ],
      limitations: [],
      cta: "Scale with Pro",
      variant: "outline" as const
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="mt-[10px] pt-10 pb-12 md:pt-16 md:pb-16">
        <div className="container max-w-[var(--max-width)] px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Simple, transparent pricing
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Start free and scale as your team grows. No hidden fees, no surprises.
            </p>

            {/* Billing Toggle */}
            <div className="flex items-center justify-center gap-4 pt-4">
              <Label htmlFor="billing-toggle" className="text-sm">Monthly</Label>
              <Switch 
                id="billing-toggle"
                checked={isYearly}
                onCheckedChange={setIsYearly}
              />
              <Label htmlFor="billing-toggle" className="text-sm">
                Yearly
                <Badge variant="secondary" className="ml-2 text-xs">Save 17%</Badge>
              </Label>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-16 md:pb-24">
        <div className="container max-w-[var(--max-width)] px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <Card key={plan.name} className={`relative ${plan.popular ? 'shadow-2 border-primary' : 'shadow-1'}`}>
                {plan.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground">
                    Most Popular
                  </Badge>
                )}
                
                <CardHeader className="text-center pb-4">
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                  <CardDescription>{plan.description}</CardDescription>
                  <div className="pt-4">
                    <div className="text-4xl font-bold">
                      ${isYearly ? plan.price.yearly : plan.price.monthly}
                      {plan.price.monthly > 0 && (
                        <span className="text-base font-normal text-muted-foreground">
                          /{isYearly ? 'year' : 'month'}
                        </span>
                      )}
                    </div>
                    {isYearly && plan.price.monthly > 0 && (
                      <div className="text-sm text-muted-foreground">
                        ${Math.round(plan.price.yearly / 12)}/month billed annually
                      </div>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="space-y-6">
                  <Link to={plan.name === 'Free' ? '/dashboard' : '/auth/signup'}>
                    <Button 
                      variant={plan.variant} 
                      size="lg" 
                      className="w-full"
                    >
                      {plan.cta}
                      <ArrowRight className="h-4 w-4 ml-2" />
                    </Button>
                  </Link>

                  <Separator />

                  <div className="space-y-3">
                    <h4 className="font-semibold text-sm">Included:</h4>
                    {plan.features.map((feature, index) => (
                      <div key={index} className="flex items-start gap-3 text-sm">
                        <Check className="h-4 w-4 text-success shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>

                  {plan.limitations.length > 0 && (
                    <div className="space-y-3 pt-2">
                      <h4 className="font-semibold text-sm text-muted-foreground">Not included:</h4>
                      {plan.limitations.map((limitation, index) => (
                        <div key={index} className="flex items-start gap-3 text-sm text-muted-foreground">
                          <span className="text-muted-foreground">×</span>
                          <span>{limitation}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing FAQ */}
      <section className="py-16 md:py-24 bg-canvas">
        <div className="container max-w-[var(--max-width)] px-6">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-12">
              Pricing FAQ
            </h2>
            
            <div className="space-y-8">
              <div className="space-y-3">
                <h3 className="text-lg font-semibold">What counts as a link?</h3>
                <p className="text-muted-foreground">
                  Each unique campaign URL you generate counts as one link, regardless of how many times 
                  it's used or clicked. Bulk uploads count each row as one link.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-semibold">Are bulk builds billed individually?</h3>
                <p className="text-muted-foreground">
                  Yes, each URL in a bulk upload counts toward your monthly limit. A CSV with 100 campaigns 
                  uses 100 links from your quota.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-semibold">Can I change plans anytime?</h3>
                <p className="text-muted-foreground">
                  Absolutely. Upgrade or downgrade your plan at any time. Changes take effect immediately, 
                  with prorated billing for upgrades.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-semibold">What happens if I exceed my link limit?</h3>
                <p className="text-muted-foreground">
                  We'll notify you when you're approaching your limit. You can upgrade your plan or 
                  wait until next month's reset. No links are deleted.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-semibold">Do you offer refunds?</h3>
                <p className="text-muted-foreground">
                  Yes, we offer a 30-day money-back guarantee for all paid plans. No questions asked.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-lg font-semibold">Is there a setup fee?</h3>
                <p className="text-muted-foreground">
                  No setup fees, ever. You only pay the monthly or yearly subscription fee. 
                  Get started in minutes, not days.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="container max-w-[var(--max-width)] px-6">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold">
              Ready to get started?
            </h2>
            <p className="text-lg text-muted-foreground">
              Join thousands of marketers who trust UTMage for their campaign tracking.
            </p>
            <Link to="/auth/signup">
              <Button variant="hero" size="lg">
                Start free today
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;
