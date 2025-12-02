import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, AlertTriangle, XCircle, Clock } from "lucide-react";

type ServiceStatus = "operational" | "degraded" | "outage" | "maintenance";

const serviceStatusStyles: Record<ServiceStatus, { label: string; textClass: string; badgeClass: string }> = {
  operational: {
    label: "Operational",
    textClass: "text-success",
    badgeClass: "bg-success/10 text-success"
  },
  degraded: {
    label: "Degraded",
    textClass: "text-warning",
    badgeClass: "bg-warning/10 text-warning"
  },
  outage: {
    label: "Outage",
    textClass: "text-destructive",
    badgeClass: "bg-destructive/10 text-destructive"
  },
  maintenance: {
    label: "Maintenance",
    textClass: "text-muted-foreground",
    badgeClass: "bg-muted text-foreground"
  }
};

const getServiceStatusMeta = (status: string) =>
  serviceStatusStyles[status as ServiceStatus] ?? {
    label: status,
    textClass: "text-muted-foreground",
    badgeClass: "bg-secondary text-secondary-foreground"
  };

const Status = () => {
  const services: Array<{ name: string; status: ServiceStatus; uptime: string }> = [
    { name: "API", status: "operational", uptime: "99.98%" },
    { name: "Web App", status: "operational", uptime: "99.97%" },
    { name: "Link Generation", status: "operational", uptime: "99.99%" },
    { name: "Bulk Processing", status: "operational", uptime: "99.95%" },
    { name: "Report Links", status: "operational", uptime: "99.93%" },
    { name: "Authentication", status: "operational", uptime: "99.98%" },
  ];

  const incidents = [
    {
      id: 1,
      date: "Dec 15, 2024",
      title: "Intermittent API Timeouts",
      status: "resolved",
      severity: "minor", 
      description: "Some users experienced slow API responses between 14:30-15:15 UTC. Issue was resolved by scaling our backend infrastructure.",
      duration: "45 minutes"
    },
    {
      id: 2, 
      date: "Dec 8, 2024",
      title: "Bulk Upload Processing Delays",
      status: "resolved",
      severity: "minor",
      description: "Large CSV uploads took longer than usual to process due to increased demand. Additional processing capacity was added.",
      duration: "2 hours"
    },
    {
      id: 3,
      date: "Nov 28, 2024", 
      title: "Scheduled Maintenance",
      status: "completed",
      severity: "maintenance",
      description: "Planned database maintenance and performance optimizations. All services were restored ahead of schedule.",
      duration: "1 hour"
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "operational":
        return <CheckCircle className="h-4 w-4 text-success" />;
      case "degraded":
        return <AlertTriangle className="h-4 w-4 text-warning" />;
      case "outage":
        return <XCircle className="h-4 w-4 text-destructive" />;
      default:
        return <Clock className="h-4 w-4 text-muted-foreground" />;
    }
  };

  const getStatusBadge = (status: string, severity?: string) => {
    if (severity === "maintenance") {
      return <Badge variant="secondary">Maintenance</Badge>;
    }
    
    switch (status) {
      case "operational":
      case "resolved":
      case "completed":
        return <Badge className="bg-success text-white">Resolved</Badge>;
      case "degraded":
        return <Badge variant="secondary">Degraded</Badge>;
      case "outage":
        return <Badge variant="destructive">Outage</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="mt-[10px] pt-10 pb-12 md:pt-16 md:pb-16 bg-canvas">
        <div className="container max-w-[var(--max-width)] px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <div className="flex items-center justify-center gap-3">
              <CheckCircle className="h-8 w-8 text-success" />
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
                All Systems Operational
              </h1>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Real-time status and performance metrics for all UTMage services.
            </p>
          </div>
        </div>
      </section>

      <div className="container max-w-[var(--max-width)] px-6 py-12 space-y-12">
        {/* Current Status */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold">Service Status</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((service) => {
              const meta = getServiceStatusMeta(service.status);
              return (
                <Card key={service.name}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">{service.name}</CardTitle>
                      {getStatusIcon(service.status)}
                    </div>
                    <Badge className={`w-fit text-xs font-semibold ${meta.badgeClass}`}>
                      {meta.label}
                    </Badge>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Uptime (30d)</span>
                      <span className="font-medium">{service.uptime}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Status</span>
                      <span className={`font-medium capitalize ${meta.textClass}`}>
                        {meta.label}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>

        {/* Overall Metrics */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold">Performance Metrics</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Overall Uptime</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-success">99.98%</div>
                <p className="text-xs text-muted-foreground">Last 30 days</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Avg Response Time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">127ms</div>
                <p className="text-xs text-muted-foreground">API endpoints</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Links Generated</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2.3M+</div>
                <p className="text-xs text-muted-foreground">This month</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>Active Users</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">15.7K</div>
                <p className="text-xs text-muted-foreground">Last 7 days</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Recent Incidents */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold">Incident History</h2>
          
          <div className="space-y-4">
            {incidents.map((incident) => (
              <Card key={incident.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <CardTitle className="text-lg">{incident.title}</CardTitle>
                        {getStatusBadge(incident.status, incident.severity)}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{incident.date}</span>
                        <span>Duration: {incident.duration}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{incident.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {incidents.length === 0 && (
            <Card>
              <CardContent className="flex items-center justify-center py-8">
                <div className="text-center space-y-2">
                  <CheckCircle className="h-12 w-12 text-success mx-auto" />
                  <h3 className="font-semibold">No Recent Incidents</h3>
                  <p className="text-muted-foreground">All systems have been running smoothly.</p>
                </div>
              </CardContent>
            </Card>
          )}
        </section>

        {/* Subscribe to Updates */}
        <section className="pt-8 border-t border-border">
          <Card>
            <CardHeader>
              <CardTitle>Stay Updated</CardTitle>
              <CardDescription>
                Get notified about service updates and planned maintenance.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-sm space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <span>Real-time incident notifications</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <span>Planned maintenance alerts</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-success" />
                  <span>Service status updates</span>
                </div>
              </div>
              
              <div className="pt-2">
                <p className="text-sm text-muted-foreground">
                  Follow us on{" "}
                  <a href="https://twitter.com/utmage" className="text-primary hover:underline">
                    Twitter
                  </a>{" "}
                  or subscribe to our{" "}
                  <a href="https://status.utmage.app/rss" className="text-primary hover:underline">
                    RSS feed
                  </a>{" "}
                  for updates.
                </p>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
};

export default Status;
