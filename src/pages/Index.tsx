import { useState } from "react";
import { Hero } from "../components/Hero";
import { AwarenessSection } from "../components/AwarenessSection";
import { PharmacyLinks } from "../components/PharmacyLinks";
import { SearchResults } from "../components/SearchResults";
import { useToast } from "../components/ui/use-toast";
import { supabase } from "../integrations/supabase/client";

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [searchResults, setSearchResults] = useState<any>(null);
  const { toast } = useToast();

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      toast({
        title: "Please enter a medicine name",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('search-medicine', {
        body: { medicineName: searchQuery }
      });

      if (error) throw error;

      setSearchResults(data);
      
      // Scroll to results
      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (error) {
      console.error('Search error:', error);
      toast({
        title: "Search failed",
        description: "Unable to fetch medicine information. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Hero 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearch={handleSearch}
      />
      
      <div id="results">
        <SearchResults 
          loading={loading}
          results={searchResults}
          searchQuery={searchQuery}
        />
      </div>
      
      <AwarenessSection />
      <PharmacyLinks />
      
      <footer className="py-8 bg-muted/30 border-t">
        <div className="container px-4 mx-auto text-center">
          <p className="text-muted-foreground">
            <strong>HealthLink</strong> - Making healthcare information accessible and affordable
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Always consult a healthcare professional for medical advice
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
