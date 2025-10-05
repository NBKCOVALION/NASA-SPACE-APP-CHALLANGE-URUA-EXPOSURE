import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, QrCode, Camera, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

const RecycleSubmit = () => {
  const [submitted, setSubmitted] = useState(false);

  const recyclableTypes = [
    "Plastic Bottles",
    "Paper",
    "Glass",
    "Metal/Tin",
    "Cardboard",
    "E-Waste",
    "Organic",
    "Textiles",
    "Batteries",
    "Hazardous Materials"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success("Recycling event submitted! Verification in progress...");
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-slide-up">
      <div className="gradient-primary rounded-2xl p-8 text-primary-foreground shadow-green">
        <h2 className="text-3xl font-bold mb-2">Submit Recycling Event</h2>
        <p className="opacity-90">Record your recycling activity and earn ICBRC rewards instantly</p>
      </div>

      <Card className="border-primary/20 shadow-elevated">
        <CardHeader>
          <CardTitle>Recycling Submission Form</CardTitle>
          <CardDescription>
            Provide details about your recycling activity for blockchain verification
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Center Code */}
              <div className="space-y-2">
                <Label htmlFor="centerCode">Buy-Back Center Code</Label>
                <div className="flex gap-2">
                  <Input 
                    id="centerCode" 
                    placeholder="Enter center code or scan QR" 
                    className="flex-1"
                  />
                  <Button type="button" variant="outline" size="icon">
                    <QrCode className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Weight */}
              <div className="space-y-2">
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input 
                  id="weight" 
                  type="number" 
                  step="0.1"
                  placeholder="0.0" 
                  required
                />
              </div>

              {/* Material Type */}
              <div className="space-y-2">
                <Label htmlFor="material">Material Type</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select recyclable type" />
                  </SelectTrigger>
                  <SelectContent>
                    {recyclableTypes.map((type) => (
                      <SelectItem key={type} value={type.toLowerCase().replace(/\s+/g, '-')}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Location Type */}
              <div className="space-y-2">
                <Label htmlFor="locationType">Collection Point</Label>
                <Select required>
                  <SelectTrigger>
                    <SelectValue placeholder="Select collection point" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="household">Household</SelectItem>
                    <SelectItem value="buyback">Buy-Back Center</SelectItem>
                    <SelectItem value="school">School</SelectItem>
                    <SelectItem value="community">Community Center</SelectItem>
                    <SelectItem value="vendor">Vendor/Service Provider</SelectItem>
                    <SelectItem value="municipality">Municipality</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Photo Upload */}
            <div className="space-y-2">
              <Label>Proof of Recycling</Label>
              <div className="border-2 border-dashed border-primary/20 rounded-xl p-8 text-center hover:border-primary/40 transition-colors">
                <Camera className="w-12 h-12 mx-auto mb-4 text-primary" />
                <p className="text-sm text-muted-foreground mb-2">
                  Upload photo verification
                </p>
                <Button type="button" variant="outline" size="sm">
                  <Upload className="w-4 h-4 mr-2" />
                  Choose File
                </Button>
              </div>
            </div>

            {/* Submit Button */}
            <Button 
              type="submit" 
              className="w-full gradient-primary shadow-green text-lg py-6"
              disabled={submitted}
            >
              {submitted ? (
                <>
                  <CheckCircle2 className="w-5 h-5 mr-2 animate-pulse" />
                  Submitted Successfully!
                </>
              ) : (
                <>
                  Submit for Verification
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Expected Rewards */}
      <Card className="border-accent/20 shadow-gold gradient-gold">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-80 mb-1">Expected Reward</p>
              <p className="text-3xl font-bold">~24 ICBRC</p>
              <p className="text-xs opacity-70">Based on average weight and material type</p>
            </div>
            <div className="text-right">
              <p className="text-sm opacity-80 mb-1">Verification Time</p>
              <p className="text-2xl font-bold">~15 min</p>
              <p className="text-xs opacity-70">Blockchain + AI verification</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RecycleSubmit;
