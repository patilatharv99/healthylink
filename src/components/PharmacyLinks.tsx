import { ExternalLink, Building2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "./ui/button";

const pharmacies = [
  {
    name: "Jan Aushadhi Kendra",
    description: "Government initiative offering quality generic medicines at affordable prices",
    url: "https://janaushadhi.gov.in/",
    type: "Government"
  },
  {
    name: "1mg",
    description: "Trusted online pharmacy with medicine information and home delivery",
    url: "https://www.1mg.com/",
    type: "Online Pharmacy"
  },
  {
    name: "PharmEasy",
    description: "Online healthcare platform for medicines and diagnostic services",
    url: "https://pharmeasy.in/",
    type: "Online Pharmacy"
  },
  {
    name: "Netmeds",
    description: "Leading e-pharmacy with authentic medicines and healthcare products",
    url: "https://www.netmeds.com/",
    type: "Online Pharmacy"
  },
  {
    name: "Apollo Pharmacy",
    description: "Trusted pharmacy chain with both online and offline presence",
    url: "https://www.apollopharmacy.in/",
    type: "Chain Pharmacy"
  },
  {
    name: "MedPlus",
    description: "Affordable pharmacy chain across India with online ordering",
    url: "https://www.medplusmart.com/",
    type: "Chain Pharmacy"
  }
];

export const PharmacyLinks = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-foreground">Trusted Pharmacy Sources</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Access affordable medicines from verified and trusted pharmacies
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pharmacies.map((pharmacy, index) => (
            <Card key={index} className="border-2 transition-all hover:shadow-medium">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                    <Building2 className="h-5 w-5 text-secondary" />
                  </div>
                  <span className="text-xs font-medium px-2 py-1 rounded-full bg-primary/10 text-primary">
                    {pharmacy.type}
                  </span>
                </div>
                <CardTitle className="text-xl">{pharmacy.name}</CardTitle>
                <CardDescription className="text-base">{pharmacy.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  variant="outline" 
                  className="w-full group"
                  onClick={() => window.open(pharmacy.url, '_blank')}
                >
                  Visit Website
                  <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};
