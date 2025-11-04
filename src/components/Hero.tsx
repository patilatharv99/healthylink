import { Search } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import heroImage from "../assets/hero-health.jpg";

interface HeroProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearch: () => void;
}

export const Hero = ({ searchQuery, onSearchChange, onSearch }: HeroProps) => {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      onSearch();
    }
  };

  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70" />
      </div>
      
      <div className="container relative z-10 px-4 py-20 mx-auto text-center">
        <h1 className="mb-6 text-5xl md:text-6xl font-bold text-white leading-tight">
          Find Affordable Medicine<br />Information You Can Trust
        </h1>
        <p className="mb-10 text-xl md:text-2xl text-white/95 max-w-2xl mx-auto">
          Discover generic alternatives, understand your medications, and access trusted healthcare resources
        </p>
        
        <div className="max-w-2xl mx-auto">
          <div className="flex gap-3 p-2 bg-white rounded-xl shadow-medium">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input
                type="text"
                placeholder="Enter medicine name (e.g., Paracetamol, Crocin)"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onKeyPress={handleKeyPress}
                className="pl-12 h-14 text-lg border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
              />
            </div>
            <Button 
              onClick={onSearch}
              size="lg"
              className="h-14 px-8 bg-secondary hover:bg-secondary-hover text-secondary-foreground font-semibold"
            >
              Search
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
