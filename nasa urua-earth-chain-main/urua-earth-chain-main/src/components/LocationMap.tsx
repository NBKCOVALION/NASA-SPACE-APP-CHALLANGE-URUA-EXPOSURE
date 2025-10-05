import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Navigation, Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";

const LocationMap = () => {
  const nearbyLocations = [
    { name: "Green Valley Buy-Back Center", distance: "0.8 km", type: "Buy-Back Center", rating: 4.8, rewards: "+5% bonus" },
    { name: "Eco Community Hub", distance: "1.2 km", type: "Community Center", rating: 4.6, rewards: "Standard" },
    { name: "Municipal Recycling Depot", distance: "2.4 km", type: "Municipality", rating: 4.9, rewards: "Official" },
    { name: "School Collection Point", distance: "3.1 km", type: "School", rating: 4.7, rewards: "+10% student bonus" }
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-6 animate-slide-up">
      {/* Header */}
      <div className="gradient-gold rounded-2xl p-8 text-accent-foreground shadow-gold">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-4 bg-accent-foreground/20 rounded-xl">
            <MapPin className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-3xl font-bold">Location & Collection Points</h2>
            <p className="opacity-80">
              Find nearby recycling centers powered by Google Maps
            </p>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <Card className="border-primary/20 shadow-elevated">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input 
                placeholder="Search for collection points, centers, or municipalities..." 
                className="pl-10"
              />
            </div>
            <Button variant="outline" className="md:w-auto">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
            <Button className="gradient-primary shadow-green md:w-auto">
              <Navigation className="w-4 h-4 mr-2" />
              Use My Location
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Google Maps API Placeholder */}
      <Card className="p-4 border-blue-500/50 bg-blue-500/10 mb-6">
        <div className="flex items-start gap-3">
          <MapPin className="h-5 w-5 text-blue-600 mt-0.5" />
          <div>
            <h3 className="font-semibold text-blue-600 mb-1">Google Maps API Integration Placeholder</h3>
            <p className="text-sm text-muted-foreground mb-2">
              Interactive mapping ready for Google Maps API connection. Configure API key in backend settings.
            </p>
            <Badge variant="outline" className="text-xs">Google Maps JavaScript API → Ready</Badge>
          </div>
        </div>
      </Card>

      {/* Map Container */}
      <Card className="border-primary/20 shadow-elevated overflow-hidden">
        <div className="relative h-[500px] bg-gradient-to-br from-muted/50 to-muted rounded-xl">
          {/* Map Placeholder */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-4">
              <div className="w-20 h-20 mx-auto rounded-full gradient-primary flex items-center justify-center shadow-green animate-pulse">
                <MapPin className="w-10 h-10 text-primary-foreground" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Interactive Location Map</h3>
                <p className="text-muted-foreground max-w-md px-4">
                  Live map showing all collection points, buy-back centers, schools, communities, 
                  vendors, and municipal facilities in your area
                </p>
              </div>
            </div>
          </div>

          {/* Map Overlay Stats */}
          <div className="absolute top-4 left-4 right-4 flex gap-3 flex-wrap">
            <Badge className="bg-primary text-primary-foreground shadow-green">
              <MapPin className="w-3 h-3 mr-1" />
              127 Locations
            </Badge>
            <Badge className="bg-accent text-accent-foreground shadow-gold">
              24 Municipalities
            </Badge>
            <Badge className="bg-secondary text-secondary-foreground shadow-elevated">
              89 Active Routes
            </Badge>
          </div>
        </div>
      </Card>

      {/* Nearby Locations */}
      <Card className="border-primary/20 shadow-elevated">
        <CardHeader>
          <CardTitle>Nearby Collection Points</CardTitle>
          <CardDescription>Closest recycling facilities based on your location</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {nearbyLocations.map((location, index) => (
              <div key={index} className="flex items-center justify-between p-4 rounded-xl border hover:bg-muted/50 transition-colors">
                <div className="flex items-start gap-4 flex-1">
                  <div className="p-3 bg-primary/10 rounded-xl">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-lg mb-1">{location.name}</h4>
                    <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Navigation className="w-4 h-4" />
                        {location.distance}
                      </span>
                      <Badge variant="outline">{location.type}</Badge>
                      <span>⭐ {location.rating}</span>
                      <Badge className="bg-primary/20 text-primary">{location.rewards}</Badge>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    Route
                  </Button>
                  <Button size="sm" className="gradient-primary shadow-green">
                    Select
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Coverage Map */}
      <Card className="border-accent/20 shadow-gold">
        <CardHeader>
          <CardTitle>Service Coverage</CardTitle>
          <CardDescription>Platform availability across regions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl bg-primary/10 text-center">
              <p className="text-4xl font-bold text-primary mb-2">42</p>
              <p className="text-sm text-muted-foreground">Cities Covered</p>
            </div>
            <div className="p-6 rounded-xl bg-accent/10 text-center">
              <p className="text-4xl font-bold text-accent mb-2">2.4M</p>
              <p className="text-sm text-muted-foreground">Population Served</p>
            </div>
            <div className="p-6 rounded-xl bg-blue-500/10 text-center">
              <p className="text-4xl font-bold text-blue-500 mb-2">98%</p>
              <p className="text-sm text-muted-foreground">Urban Coverage</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default LocationMap;
