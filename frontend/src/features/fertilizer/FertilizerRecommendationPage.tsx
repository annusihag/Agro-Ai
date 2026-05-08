import { useState, type FormEvent } from "react";
import { Droplets, FlaskConical, Loader2, Sprout, Thermometer } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { api } from "@/services/api";
import type { FertilizerRecommendationPayload, FertilizerRecommendationResult } from "@/types/api";

const cropOptions = ["Rice", "Wheat", "Tomato", "Corn", "Potato", "Soybean", "Cotton", "Apple", "Grape", "Orange", "Pepper", "Strawberry"];
const soilOptions = ["Sandy", "Clay", "Loamy", "Silt", "Black Cotton", "Red"];

const initialForm: FertilizerRecommendationPayload = {
  crop_name: "",
  soil_type: "",
  nitrogen: 0,
  phosphorus: 0,
  potassium: 0,
  temperature: 28,
  humidity: 65,
  ph: 6.5,
};

export default function FertilizerRecommendationPage() {
  const { token } = useAuth();
  const [formData, setFormData] = useState<FertilizerRecommendationPayload>(initialForm);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<FertilizerRecommendationResult | null>(null);

  function updateField<Key extends keyof FertilizerRecommendationPayload>(key: Key, value: FertilizerRecommendationPayload[Key]) {
    setFormData((current) => ({ ...current, [key]: value }));
  }

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();

    if (!token || !formData.crop_name || !formData.soil_type) {
      toast.error("Please fill in crop and soil details.");
      return;
    }

    setLoading(true);

    try {
      const response = await api.recommendFertilizer(token, formData);
      setResult(response);
      toast.success("Recommendation generated.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to create fertilizer recommendation.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container max-w-5xl py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Fertilizer Recommendation</h1>
          <p className="mt-1 text-muted-foreground">
            Send crop and soil measurements to get a fertilizer plan with nutrient status, soil advice, and recovery guidance.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Soil and Crop Details</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label>Crop Type</Label>
                  <Select value={formData.crop_name} onValueChange={(value) => updateField("crop_name", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select crop" />
                    </SelectTrigger>
                    <SelectContent>
                      {cropOptions.map((crop) => (
                        <SelectItem key={crop} value={crop}>
                          {crop}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Soil Type</Label>
                  <Select value={formData.soil_type} onValueChange={(value) => updateField("soil_type", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select soil type" />
                    </SelectTrigger>
                    <SelectContent>
                      {soilOptions.map((soil) => (
                        <SelectItem key={soil} value={soil}>
                          {soil}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="space-y-2">
                    <Label className="text-xs">Nitrogen (N)</Label>
                    <Input type="number" value={formData.nitrogen} onChange={(event) => updateField("nitrogen", Number(event.target.value))} />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs">Phosphorus (P)</Label>
                    <Input type="number" value={formData.phosphorus} onChange={(event) => updateField("phosphorus", Number(event.target.value))} />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs">Potassium (K)</Label>
                    <Input type="number" value={formData.potassium} onChange={(event) => updateField("potassium", Number(event.target.value))} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label className="flex items-center gap-1 text-xs">
                      <Thermometer className="h-3 w-3" />
                      Temperature (deg C)
                    </Label>
                    <Input type="number" value={formData.temperature} onChange={(event) => updateField("temperature", Number(event.target.value))} />
                  </div>
                  <div className="space-y-2">
                    <Label className="flex items-center gap-1 text-xs">
                      <Droplets className="h-3 w-3" />
                      Humidity (%)
                    </Label>
                    <Input type="number" value={formData.humidity} onChange={(event) => updateField("humidity", Number(event.target.value))} />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-xs">Soil pH</Label>
                  <Input type="number" step="0.1" value={formData.ph} onChange={(event) => updateField("ph", Number(event.target.value))} />
                </div>

                <Button type="submit" disabled={loading} className="w-full" size="lg">
                  {loading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <FlaskConical className="mr-2 h-4 w-4" />
                      Get Recommendation
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Recommendation</CardTitle>
            </CardHeader>
            <CardContent>
              {!result ? (
                <div className="flex h-64 flex-col items-center justify-center gap-3 text-muted-foreground">
                  <Sprout className="h-12 w-12 opacity-30" />
                  <p className="text-sm">Fill in the form to request a recommendation</p>
                </div>
              ) : (
                <div className="space-y-5 animate-fade-in">
                  <div className={`rounded-xl p-4 ${result.model_ready ? "gradient-hero" : "bg-secondary/10"}`}>
                    <div className={`text-lg font-bold ${result.model_ready ? "text-primary-foreground" : "text-secondary-foreground"}`}>
                      {result.recommended_fertilizer ?? "No recommendation"}
                    </div>
                    <div className={`mt-1 text-sm ${result.model_ready ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                      {result.npk_ratio ? `NPK Ratio: ${result.npk_ratio}` : result.message}
                    </div>
                  </div>

                  <div>
                    <h4 className="mb-1 text-sm font-semibold">Application Method</h4>
                    <p className="text-sm text-muted-foreground">{result.application_method ?? "No application method available."}</p>
                  </div>

                  <div>
                    <h4 className="mb-1 text-sm font-semibold">Schedule</h4>
                    <p className="text-sm text-muted-foreground">{result.schedule ?? "No schedule available."}</p>
                  </div>

                  <div>
                    <h4 className="mb-2 text-sm font-semibold">Expert Tips</h4>
                    {result.tips.length === 0 ? (
                      <div className="rounded-lg bg-muted p-4 text-sm text-muted-foreground">
                        No expert tips available.
                      </div>
                    ) : (
                      <ul className="space-y-2">
                        {result.tips.map((tip) => (
                          <li key={tip} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="mt-0.5 text-primary">&#8226;</span>
                            {tip}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div>
                    <h4 className="mb-2 text-sm font-semibold">Nutrient Status</h4>
                    {result.nutrient_status.length === 0 ? (
                      <div className="rounded-lg bg-muted p-4 text-sm text-muted-foreground">No nutrient status notes available.</div>
                    ) : (
                      <ul className="space-y-2">
                        {result.nutrient_status.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="mt-0.5 text-primary">&#8226;</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div>
                    <h4 className="mb-1 text-sm font-semibold">Soil Advice</h4>
                    <p className="text-sm text-muted-foreground">{result.soil_advice ?? "No soil advice available."}</p>
                  </div>

                  <div>
                    <h4 className="mb-1 text-sm font-semibold">Recovery Plan</h4>
                    <p className="text-sm text-muted-foreground">{result.recovery_plan ?? "No recovery plan available."}</p>
                  </div>

                  <div>
                    <h4 className="mb-2 text-sm font-semibold">Alternative Fertilizers</h4>
                    {result.alternative_fertilizers.length === 0 ? (
                      <div className="rounded-lg bg-muted p-4 text-sm text-muted-foreground">No alternatives available.</div>
                    ) : (
                      <ul className="space-y-2">
                        {result.alternative_fertilizers.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="mt-0.5 text-primary">&#8226;</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="rounded-lg bg-muted px-4 py-3 text-sm text-muted-foreground">{result.message}</div>

                  <div className="rounded-lg bg-muted px-4 py-3 text-sm text-muted-foreground">
                    Result saved at {new Date(result.created_at).toLocaleString()}.
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
