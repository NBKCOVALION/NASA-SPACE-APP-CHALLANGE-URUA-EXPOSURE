import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Satellite, Database, Activity, Eye, BarChart3, ExternalLink, Shield, TrendingUp, Users } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const DataSources = () => {
  const garbologyLoop = [
    { name: "Detection", icon: Eye, description: "AI-powered waste identification from satellite imagery", color: "text-green-600" },
    { name: "Verification", icon: Shield, description: "Blockchain-secured validation and data integrity", color: "text-blue-600" },
    { name: "Incentivization", icon: TrendingUp, description: "Token rewards distribution via smart contracts", color: "text-amber-600" },
    { name: "Governance", icon: Users, description: "DAO-driven decision making and policy implementation", color: "text-purple-600" },
    { name: "Analytics", icon: BarChart3, description: "Real-time intelligence and predictive modeling", color: "text-red-600" }
  ];

  const dataSources = [
    {
      name: "Lancet 8",
      description: "Multispectral imaging for waste detection and classification",
      status: "active",
      coverage: 92,
      icon: Satellite,
      color: "text-primary",
      bgColor: "bg-primary/20"
    },
    {
      name: "MODIS",
      description: "Moderate Resolution Imaging Spectroradiometer for environmental monitoring",
      status: "active",
      coverage: 88,
      icon: Eye,
      color: "text-accent",
      bgColor: "bg-accent/20"
    },
    {
      name: "VIIRS",
      description: "Visible Infrared Imaging Radiometer Suite for nighttime waste tracking",
      status: "active",
      coverage: 85,
      icon: Activity,
      color: "text-blue-500",
      bgColor: "bg-blue-500/20"
    },
    {
      name: "High Resolution Imagery",
      description: "Sub-meter resolution satellite imagery for detailed waste site analysis",
      status: "active",
      coverage: 95,
      icon: Database,
      color: "text-purple-500",
      bgColor: "bg-purple-500/20"
    },
    {
      name: "Earth Engine Catalogue",
      description: "Google Earth Engine datasets for historical waste management trends",
      status: "active",
      coverage: 90,
      icon: BarChart3,
      color: "text-green-500",
      bgColor: "bg-green-500/20"
    }
  ];

  const garbologyMetrics = [
    { phase: "Detection", score: 94, description: "AI-powered waste identification" },
    { phase: "Verification", score: 89, description: "Blockchain-secured validation" },
    { phase: "Incentivization", score: 92, description: "Token reward distribution" },
    { phase: "Governance", score: 87, description: "DAO decision-making" },
    { phase: "Analytics", score: 96, description: "Real-time intelligence" }
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-slide-up">
      {/* Header */}
      <div className="gradient-hero rounded-2xl p-8 text-primary-foreground shadow-elevated">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-4 bg-white/20 rounded-xl">
            <Database className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-3xl font-bold">Data Intelligence Platform</h2>
            <p className="opacity-90">
              Space-based sensing meets blockchain economics for comprehensive waste management
            </p>
          </div>
        </div>
      </div>

      {/* API Integration Placeholder */}
      <Card className="p-4 border-amber-500/50 bg-amber-500/10">
        <div className="flex items-start gap-3">
          <Database className="h-5 w-5 text-amber-600 mt-0.5" />
          <div>
            <h3 className="font-semibold text-amber-600 mb-1">Data API Integration Ready</h3>
            <p className="text-sm text-muted-foreground mb-2">
              Real-time satellite data feeds ready for connection. Configure API keys in backend settings.
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="text-xs">Google Earth Engine → Placeholder</Badge>
              <Badge variant="outline" className="text-xs">MODIS API → Placeholder</Badge>
              <Badge variant="outline" className="text-xs">VIIRS API → Placeholder</Badge>
              <Badge variant="outline" className="text-xs">Landsat 8 → Placeholder</Badge>
            </div>
          </div>
        </div>
      </Card>

      {/* Garbology Intelligence Loop */}
      <Card className="border-primary/20 shadow-green">
        <CardHeader>
          <CardTitle className="text-2xl">Garbology Intelligence Loop</CardTitle>
          <CardDescription className="text-base">
            Cyber-physical data ecosystem: Detection → Verification → Incentivization → Governance → Analytics
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {garbologyLoop.map((stage, index) => (
              <Card key={index} className="p-4 border-border/30 bg-background/50 hover:shadow-lg transition-shadow">
                <div className={`p-2 rounded-lg ${stage.color} bg-opacity-10 mb-3 w-fit`}>
                  <stage.icon className={`h-5 w-5 ${stage.color}`} />
                </div>
                <h4 className="font-semibold mb-1 text-foreground">{stage.name}</h4>
                <p className="text-xs text-muted-foreground mb-2">{stage.description}</p>
                <Badge variant="outline" className="text-xs mt-2">Active</Badge>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Data Sources Grid */}
      <div className="space-y-4">
        <h3 className="text-2xl font-bold flex items-center gap-2">
          <Satellite className="w-6 h-6 text-primary" />
          Core Data Sources
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {dataSources.map((source, index) => (
            <Card key={index} className="border-primary/20 shadow-elevated hover:shadow-green transition-all hover:scale-105">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-xl ${source.bgColor}`}>
                      <source.icon className={`w-6 h-6 ${source.color}`} />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{source.name}</CardTitle>
                      <Badge variant="outline" className="mt-1">
                        {source.status}
                      </Badge>
                    </div>
                  </div>
                  <Button size="sm" variant="ghost">
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground">{source.description}</p>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Coverage</span>
                    <span className="font-bold text-primary">{source.coverage}%</span>
                  </div>
                  <Progress value={source.coverage} className="h-2" />
                </div>

                <Button variant="outline" className="w-full">
                  View Data Stream
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Real-time Analytics */}
      <Card className="border-accent/20 shadow-gold">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-accent" />
            Real-Time Analytics Dashboard
          </CardTitle>
          <CardDescription>
            Live data visualization and environmental impact tracking
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-primary/10">
              <p className="text-sm text-muted-foreground mb-2">Data Points Processed</p>
              <p className="text-3xl font-bold text-primary">2.4M</p>
              <p className="text-xs text-muted-foreground mt-1">Last 24 hours</p>
            </div>
            
            <div className="p-6 rounded-xl bg-accent/10">
              <p className="text-sm text-muted-foreground mb-2">Satellite Passes</p>
              <p className="text-3xl font-bold text-accent">847</p>
              <p className="text-xs text-muted-foreground mt-1">This week</p>
            </div>
            
            <div className="p-6 rounded-xl bg-blue-500/10">
              <p className="text-sm text-muted-foreground mb-2">AI Predictions</p>
              <p className="text-3xl font-bold text-blue-500">94.2%</p>
              <p className="text-xs text-muted-foreground mt-1">Accuracy rate</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Urban Health & Governance Insights */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="border-primary/20 shadow-elevated">
          <CardHeader>
            <CardTitle>Urban Health Insights</CardTitle>
            <CardDescription>Data-driven environmental impact tracking</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 rounded-lg bg-green-500/10 border border-green-500/20">
              <h4 className="font-semibold text-sm text-green-600 mb-1">Healthier Cities</h4>
              <p className="text-xs text-muted-foreground">Waste reduction correlates with improved air quality and reduced disease vectors</p>
            </div>
            <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
              <h4 className="font-semibold text-sm text-blue-600 mb-1">Data Transparency</h4>
              <p className="text-xs text-muted-foreground">Blockchain-verified metrics accessible to all stakeholders in real-time</p>
            </div>
            <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/20">
              <h4 className="font-semibold text-sm text-purple-600 mb-1">Empowered Communities</h4>
              <p className="text-xs text-muted-foreground">Local insights drive community-led environmental initiatives</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-accent/20 shadow-gold">
          <CardHeader>
            <CardTitle>Smart Governance & Impact</CardTitle>
            <CardDescription>Digital nervous system for healthy cities</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
              <h4 className="font-semibold text-sm text-amber-600 mb-1">Smart Governance</h4>
              <p className="text-xs text-muted-foreground">Data-driven policy making with measurable outcomes and accountability</p>
            </div>
            <div className="p-3 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
              <h4 className="font-semibold text-sm text-indigo-600 mb-1">Sustainability Tracking</h4>
              <p className="text-xs text-muted-foreground">Real-time SDG alignment monitoring and environmental impact metrics</p>
            </div>
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20">
              <h4 className="font-semibold text-sm text-red-600 mb-1">Digital Nervous System</h4>
              <p className="text-xs text-muted-foreground">City-wide waste intelligence network enabling predictive management</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DataSources;
