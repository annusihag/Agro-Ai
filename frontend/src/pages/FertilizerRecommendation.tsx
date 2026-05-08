import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FlaskConical, Loader2, Droplets, Thermometer, Sprout } from "lucide-react";

const FertilizerRecommendation = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<null | { fertilizer: string; npk: string; application: string; schedule: string; tips: string[] }>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setResult({
        fertilizer: "DAP (Di-Ammonium Phosphate)",
        npk: "18-46-0",
        application: "Apply 100 kg/hectare during sowing. Mix with soil 5-7 cm deep.",
        schedule: "Apply basal dose at sowing, followed by top dressing at 30 and 60 days.",
        tips: [
          "Combine with organic manure for better results",
          "Avoid application during heavy rainfall",
          "Maintain soil pH between 6.0-7.5 for optimal absorption",
          "Consider split application for better nutrient uptake",
        ],
      });
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container py-8 max-w-5xl">
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold">Fertilizer Recommendation</h1>
          <p className="text-muted-foreground mt-1">Get personalized fertilizer advice based on your soil and crop</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <Card>
            <CardHeader><CardTitle className="text-lg font-display">Soil & Crop Details</CardTitle></CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label>Crop Type</Label>
                  <Select required>
                    <SelectTrigger><SelectValue placeholder="Select crop" /></SelectTrigger>
                    <SelectContent>
                      {["Rice", "Wheat", "Tomato", "Corn", "Potato", "Soybean", "Cotton"].map(c => (
                        <SelectItem key={c} value={c.toLowerCase()}>{c}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Soil Type</Label>
                  <Select required>
                    <SelectTrigger><SelectValue placeholder="Select soil type" /></SelectTrigger>
                    <SelectContent>
                      {["Sandy", "Clay", "Loamy", "Silt", "Black Cotton", "Red"].map(s => (
                        <SelectItem key={s} value={s.toLowerCase()}>{s}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="space-y-2">
                    <Label className="text-xs">Nitrogen (N)</Label>
                    <Input type="number" placeholder="mg/kg" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs">Phosphorus (P)</Label>
                    <Input type="number" placeholder="mg/kg" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs">Potassium (K)</Label>
                    <Input type="number" placeholder="mg/kg" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label className="text-xs flex items-center gap-1"><Thermometer className="w-3 h-3" /> Temperature (°C)</Label>
                    <Input type="number" placeholder="28" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs flex items-center gap-1"><Droplets className="w-3 h-3" /> Humidity (%)</Label>
                    <Input type="number" placeholder="65" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-xs">Soil pH</Label>
                  <Input type="number" step="0.1" placeholder="6.5" />
                </div>
                <Button type="submit" disabled={loading} className="w-full" size="lg">
                  {loading ? <><Loader2 className="mr-2 w-4 h-4 animate-spin" /> Analyzing...</> : <><FlaskConical className="mr-2 w-4 h-4" /> Get Recommendation</>}
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle className="text-lg font-display">Recommendation</CardTitle></CardHeader>
            <CardContent>
              {!result ? (
                <div className="flex flex-col items-center justify-center h-64 text-muted-foreground gap-3">
                  <Sprout className="w-12 h-12 opacity-30" />
                  <p className="text-sm">Fill in the form to get recommendations</p>
                </div>
              ) : (
                <div className="space-y-5 animate-fade-in">
                  <div className="p-4 rounded-xl gradient-hero">
                    <div className="text-primary-foreground font-display font-bold text-lg">{result.fertilizer}</div>
                    <div className="text-primary-foreground/80 text-sm mt-1">NPK Ratio: {result.npk}</div>
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-sm mb-1">Application Method</h4>
                    <p className="text-sm text-muted-foreground">{result.application}</p>
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-sm mb-1">Schedule</h4>
                    <p className="text-sm text-muted-foreground">{result.schedule}</p>
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-sm mb-2">Expert Tips</h4>
                    <ul className="space-y-2">
                      {result.tips.map((t, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="text-primary mt-0.5">•</span> {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default FertilizerRecommendation;
