import { Loader2, Pill, Info, DollarSign } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";

interface SearchResultsProps {
  loading: boolean;
  results: any;
  searchQuery: string;
}

// Helper to render text that might be a string, array, or object with english/hindi keys
const renderText = (text: any) => {
  if (!text) return <p className="text-muted-foreground">Information not available</p>;
  
  // Handle string
  if (typeof text === 'string') {
    return <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{text}</p>;
  }
  
  // Handle array
  if (Array.isArray(text)) {
    return (
      <ul className="list-disc list-inside space-y-2 text-muted-foreground">
        {text.map((item, index) => (
          <li key={index} className="leading-relaxed">
            {item.replace(/^\*\*(.+?)\*\*:?\s*/, '')}
          </li>
        ))}
      </ul>
    );
  }
  
  // Handle bilingual object
  if (typeof text === 'object') {
    return (
      <div className="space-y-3">
        {text.english && (
          <div>
            {typeof text.english === 'string' ? (
              <p className="text-muted-foreground leading-relaxed whitespace-pre-line">{text.english}</p>
            ) : Array.isArray(text.english) ? (
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                {text.english.map((item: string, index: number) => (
                  <li key={index} className="leading-relaxed">{item}</li>
                ))}
              </ul>
            ) : null}
          </div>
        )}
        {text.hindi && (
          <div className="pt-2 border-t border-border/50">
            <span className="font-semibold text-sm text-muted-foreground/80 block mb-2">हिंदी:</span>
            {typeof text.hindi === 'string' ? (
              <p className="text-muted-foreground leading-relaxed" dir="auto">{text.hindi}</p>
            ) : Array.isArray(text.hindi) ? (
              <ul className="list-disc list-inside space-y-2 text-muted-foreground" dir="auto">
                {text.hindi.map((item: string, index: number) => (
                  <li key={index} className="leading-relaxed">{item}</li>
                ))}
              </ul>
            ) : null}
          </div>
        )}
      </div>
    );
  }
  
  return <p className="text-muted-foreground">Invalid format</p>;
};

export const SearchResults = ({ loading, results, searchQuery }: SearchResultsProps) => {
  if (loading) {
    return (
      <section className="py-20 bg-background">
        <div className="container px-4 mx-auto">
          <div className="flex flex-col items-center justify-center min-h-[300px]">
            <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
            <p className="text-xl text-muted-foreground">Searching medicine information...</p>
          </div>
        </div>
      </section>
    );
  }

  if (!results) return null;

  return (
    <section className="py-20 bg-muted/30">
      <div className="container px-4 mx-auto">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 text-center">
            <Badge variant="outline" className="mb-4 text-lg px-4 py-2">
              Search Results
            </Badge>
            <h2 className="text-3xl font-bold mb-2 text-foreground">
              {searchQuery}
            </h2>
          </div>

          <Card className="border-2 shadow-medium mb-6">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Info className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="text-2xl">Medicine Information</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg mb-2">Description</h3>
                {renderText(results.description)}
              </div>
              
              {results.uses && (
                <>
                  <Separator />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Common Uses</h3>
                    {renderText(results.uses)}
                  </div>
                </>
              )}
              
              {results.precautions && (
                <>
                  <Separator />
                  <div>
                    <h3 className="font-semibold text-lg mb-2">Precautions</h3>
                    {renderText(results.precautions)}
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {results.generics && results.generics.length > 0 && (
            <Card className="border-2 shadow-medium">
              <CardHeader>
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                    <DollarSign className="h-5 w-5 text-secondary" />
                  </div>
                  <CardTitle className="text-2xl">Generic Alternatives</CardTitle>
                </div>
                <CardDescription className="text-base">
                  These medicines contain the same active ingredient and are more affordable
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4">
                  {results.generics.map((generic: string, index: number) => (
                    <div 
                      key={index} 
                      className="flex items-center gap-3 p-4 rounded-lg bg-muted/50 border border-border"
                    >
                      <Pill className="h-5 w-5 text-secondary" />
                      <span className="font-medium">{generic}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
};
