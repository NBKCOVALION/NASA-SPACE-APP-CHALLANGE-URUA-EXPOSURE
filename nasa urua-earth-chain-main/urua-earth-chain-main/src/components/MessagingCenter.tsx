import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { MessageSquare, Phone, Mail, Send, Smartphone } from "lucide-react";
import { toast } from "sonner";

const MessagingCenter = () => {
  const handleSendMessage = (channel: string) => {
    toast.success(`Message sent via ${channel}!`);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6 animate-slide-up">
      {/* Header */}
      <div className="gradient-primary rounded-2xl p-8 text-primary-foreground shadow-green">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-4 bg-white/20 rounded-xl">
            <MessageSquare className="w-8 h-8" />
          </div>
          <div>
            <h2 className="text-3xl font-bold">Messaging Center</h2>
            <p className="opacity-90">
              Multi-channel communication powered by Twilio
            </p>
          </div>
        </div>
      </div>

      {/* Twilio API Placeholder */}
      <Card className="p-4 border-green-500/50 bg-green-500/10 mb-6">
        <div className="flex items-start gap-3">
          <MessageSquare className="h-5 w-5 text-green-600 mt-0.5" />
          <div>
            <h3 className="font-semibold text-green-600 mb-1">Twilio Multi-Channel Integration Placeholder</h3>
            <p className="text-sm text-muted-foreground mb-2">
              WhatsApp, SMS, IVR, and push notifications ready for Twilio API connection.
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className="text-xs">Twilio WhatsApp API → Ready</Badge>
              <Badge variant="outline" className="text-xs">Twilio SMS → Ready</Badge>
              <Badge variant="outline" className="text-xs">Twilio Voice/IVR → Ready</Badge>
            </div>
          </div>
        </div>
      </Card>

      {/* Communication Channels */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { name: "WhatsApp", icon: MessageSquare, color: "text-green-500", bgColor: "bg-green-500/20", status: "Ready", description: "Twilio Business API" },
          { name: "SMS", icon: Smartphone, color: "text-blue-500", bgColor: "bg-blue-500/20", status: "Ready", description: "Twilio Messaging" },
          { name: "PWA Push", icon: Send, color: "text-purple-500", bgColor: "bg-purple-500/20", status: "Ready", description: "Web Push Notifications" },
          { name: "IVR", icon: Phone, color: "text-accent", bgColor: "bg-accent/20", status: "Ready", description: "Twilio Voice" }
        ].map((channel, index) => (
          <Card key={index} className="border-primary/20 shadow-elevated hover:scale-105 transition-transform">
            <CardContent className="p-6 text-center">
              <div className={`w-16 h-16 mx-auto mb-4 rounded-xl ${channel.bgColor} flex items-center justify-center`}>
                <channel.icon className={`w-8 h-8 ${channel.color}`} />
              </div>
              <h3 className="font-bold text-lg mb-2">{channel.name}</h3>
              <p className="text-xs text-muted-foreground mb-2">{channel.description}</p>
              <Badge variant="outline" className="mb-4">
                {channel.status}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Message Composer */}
      <Card className="border-primary/20 shadow-elevated">
        <CardHeader>
          <CardTitle>Send Notification</CardTitle>
          <CardDescription>
            Broadcast messages to stakeholders via Twilio integration
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Recipient</label>
            <Input placeholder="Enter phone number or select group" />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Message</label>
            <Textarea 
              placeholder="I'm collecting plastic bottles on Monday. Can you categorize them for me?"
              className="min-h-[120px]"
            />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <Button 
              variant="outline" 
              className="w-full"
              onClick={() => handleSendMessage("WhatsApp")}
            >
              <MessageSquare className="w-4 h-4 mr-2" />
              WhatsApp
            </Button>
            <Button 
              variant="outline" 
              className="w-full"
              onClick={() => handleSendMessage("SMS")}
            >
              <Smartphone className="w-4 h-4 mr-2" />
              SMS
            </Button>
            <Button 
              variant="outline" 
              className="w-full"
              onClick={() => handleSendMessage("Push")}
            >
              <Send className="w-4 h-4 mr-2" />
              Push
            </Button>
            <Button 
              variant="outline" 
              className="w-full"
              onClick={() => handleSendMessage("IVR")}
            >
              <Phone className="w-4 h-4 mr-2" />
              IVR
            </Button>
          </div>

          <Button className="w-full gradient-primary shadow-green text-lg py-6">
            <Send className="w-5 h-5 mr-2" />
            Send Message
          </Button>
        </CardContent>
      </Card>

      {/* Collections Table */}
      <Card className="border-primary/20 shadow-elevated">
        <CardHeader>
          <CardTitle>Scheduled Collections</CardTitle>
          <CardDescription>View collection requests and expected payouts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Waste Type</th>
                  <th className="text-left py-3 px-4">Weight</th>
                  <th className="text-left py-3 px-4">Expected Payout</th>
                  <th className="text-left py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { type: "Plastic bottles", weight: "100 kg", payout: "200 ICBRC", status: "scheduled" },
                  { type: "Paper", weight: "50 kg", payout: "50 ICBRC", status: "pending" },
                  { type: "Glass", weight: "80 kg", payout: "56 ICBRC", status: "confirmed" },
                  { type: "Tin", weight: "30 kg", payout: "6 ICBRC", status: "scheduled" }
                ].map((collection, index) => (
                  <tr key={index} className="border-b hover:bg-muted/50">
                    <td className="py-4 px-4 font-medium">{collection.type}</td>
                    <td className="py-4 px-4">{collection.weight}</td>
                    <td className="py-4 px-4 text-primary font-semibold">{collection.payout}</td>
                    <td className="py-4 px-4">
                      <Badge variant={collection.status === "confirmed" ? "default" : "outline"}>
                        {collection.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Claim Queue */}
      <Card className="border-accent/20 shadow-gold">
        <CardHeader>
          <CardTitle>Claim Queue</CardTitle>
          <CardDescription>Verify and claim your recycling rewards</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { material: "Plastic bottles", price: "2.0 ICBRC", status: "ready" },
              { material: "Paper", price: "1.0 ICBRC", status: "ready" },
              { material: "Glass", price: "0.7 ICBRC", status: "verifying" },
              { material: "Tin", price: "0.2 ICBRC", status: "ready" }
            ].map((claim, index) => (
              <div key={index} className="flex items-center justify-between p-4 rounded-xl border hover:bg-muted/50">
                <div>
                  <p className="font-medium">{claim.material}</p>
                  <p className="text-sm text-muted-foreground">{claim.price} per kg</p>
                </div>
                <Button 
                  variant={claim.status === "ready" ? "default" : "outline"}
                  className={claim.status === "ready" ? "gradient-primary shadow-green" : ""}
                  disabled={claim.status !== "ready"}
                >
                  {claim.status === "ready" ? "Verify & Price" : "Verifying..."}
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MessagingCenter;
