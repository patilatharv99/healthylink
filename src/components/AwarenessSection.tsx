import { Info, Shield, Calendar, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

const awarenessCards = [
  {
    icon: Info,
    title: "What are Generic Medicines?",
    description: "Generic medicines contain the same active ingredients as branded versions and work the same way, but cost significantly less."
  },
  {
    icon: Calendar,
    title: "Check Expiry Dates",
    description: "Always verify the expiry date before purchasing or consuming any medicine. Expired medicines can be ineffective or harmful."
  },
  {
    icon: Shield,
    title: "Safe Self-Medication",
    description: "Only self-medicate for minor ailments. Consult a doctor for persistent symptoms, serious conditions, or if you're unsure."
  },
  {
    icon: AlertCircle,
    title: "Know Your Dosage",
    description: "Follow prescribed dosages carefully. Never increase dosage without consulting a healthcare professional."
  }
];

export const AwarenessSection = () => {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-foreground">Medicine Awareness</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Essential information to help you make informed healthcare decisions
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {awarenessCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <Card key={index} className="border-2 transition-all hover:shadow-medium hover:-translate-y-1">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{card.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{card.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
