import { useEffect, useState, type ChangeEvent } from "react";
import { AlertTriangle, CheckCircle, Leaf, Loader2, ScanLine, Upload } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/features/auth/hooks/use-auth";
import { api } from "@/services/api";
import type { DiseasePredictionResult } from "@/types/api";

export default function DiseaseDetectionPage() {
  const { token } = useAuth();
  const [cropName, setCropName] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<DiseasePredictionResult | null>(null);

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  function handleUpload(event: ChangeEvent<HTMLInputElement>) {
    const nextFile = event.target.files?.[0] ?? null;
    if (!nextFile) return;

    if (preview) {
      URL.revokeObjectURL(preview);
    }

    setFile(nextFile);
    setPreview(URL.createObjectURL(nextFile));
    setResult(null);
  }

  async function analyze() {
    if (!token || !file) {
      toast.error("Please upload a plant image before analyzing.");
      return;
    }

    const formData = new FormData();
    if (cropName.trim()) {
      formData.append("crop_name", cropName.trim());
    }
    formData.append("file", file);

    setAnalyzing(true);

    try {
      const response = await api.predictDisease(token, formData);
      setResult(response);
      toast.success(response.model_ready ? "Plant analysis completed." : "Scan saved, but the disease model artifact is still missing.");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to analyze crop image.");
    } finally {
      setAnalyzing(false);
    }
  }

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container max-w-5xl py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Disease Detection</h1>
          <p className="mt-1 text-muted-foreground">
            Upload a leaf image to identify the plant, detect disease symptoms, and review recovery-focused fertilizer guidance.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Upload Crop Image</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Crop name (optional)</label>
                <Input value={cropName} onChange={(event) => setCropName(event.target.value)} placeholder="Tomato" />
              </div>

              <label className="flex h-64 w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-border transition-all hover:border-primary/50 hover:bg-accent/30">
                {preview ? (
                  <img src={preview} alt="Uploaded crop" className="h-full w-full rounded-lg object-cover" />
                ) : (
                  <div className="flex flex-col items-center gap-3 text-muted-foreground">
                    <Upload className="h-10 w-10" />
                    <span className="text-sm font-medium">Click to upload or drag and drop</span>
                    <span className="text-xs">JPG, PNG up to 10MB</span>
                  </div>
                )}
                <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
              </label>

              <Button onClick={analyze} disabled={!file || analyzing} className="w-full" size="lg">
                {analyzing ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <ScanLine className="mr-2 h-4 w-4" />
                    Analyze Image
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">Diagnosis Result</CardTitle>
            </CardHeader>
            <CardContent>
              {!result ? (
                <div className="flex h-64 flex-col items-center justify-center gap-3 text-muted-foreground">
                  <ScanLine className="h-12 w-12 opacity-30" />
                  <p className="text-sm">Upload and analyze an image to see results</p>
                </div>
              ) : (
                <div className="space-y-5 animate-fade-in">
                  <div
                    className={`rounded-xl border p-4 ${
                      result.health_status === "Healthy"
                        ? "border-primary/20 bg-primary/10"
                        : result.model_ready
                          ? "border-destructive/20 bg-destructive/10"
                          : "border-secondary/20 bg-secondary/10"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {result.health_status === "Healthy" ? (
                        <CheckCircle className="mt-0.5 h-5 w-5 text-primary" />
                      ) : (
                        <AlertTriangle className={`mt-0.5 h-5 w-5 ${result.model_ready ? "text-destructive" : "text-secondary-foreground"}`} />
                      )}
                      <div>
                        <div className="font-semibold">{result.predicted_disease ?? "Model not trained yet"}</div>
                        <div className="mt-1 text-sm text-muted-foreground">
                          {result.model_ready && result.confidence !== null
                            ? `Plant: ${result.detected_plant ?? result.crop_name} | Confidence: ${result.confidence.toFixed(1)}% | Status: ${result.severity ?? "Unknown"}`
                            : result.message}
                        </div>
                      </div>
                    </div>
                  </div>

                  {result.summary ? (
                    <div className="rounded-xl border border-border/60 bg-card/70 p-4">
                      <h4 className="mb-2 flex items-center gap-2 font-semibold">
                        <Leaf className="h-4 w-4 text-primary" />
                        Field Summary
                      </h4>
                      <p className="text-sm text-muted-foreground">{result.summary}</p>
                    </div>
                  ) : null}

                  <div>
                    <h4 className="mb-3 flex items-center gap-2 font-semibold">
                      <CheckCircle className="h-4 w-4 text-primary" />
                      Recommended Action
                    </h4>
                    {result.treatment_steps.length === 0 ? (
                      <div className="rounded-lg bg-muted p-4 text-sm text-muted-foreground">
                        Train the disease model in the `ml` workspace, then rerun this scan to receive treatment steps.
                      </div>
                    ) : (
                      <ul className="space-y-2">
                        {result.treatment_steps.map((step, index) => (
                          <li key={step} className="flex items-start gap-2 text-sm">
                            <span className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-accent-foreground">
                              {index + 1}
                            </span>
                            {step}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div>
                    <h4 className="mb-3 flex items-center gap-2 font-semibold">
                      <Leaf className="h-4 w-4 text-primary" />
                      Fertilizer Support
                    </h4>
                    <div className="rounded-xl bg-muted p-4">
                      <p className="text-sm text-muted-foreground">
                        {result.fertilizer_summary ?? "No fertilizer guidance available until the disease model is ready."}
                      </p>
                      {result.fertilizer_tips.length > 0 ? (
                        <ul className="mt-3 space-y-2">
                          {result.fertilizer_tips.map((tip) => (
                            <li key={tip} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <span className="mt-0.5 text-primary">&#8226;</span>
                              {tip}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  </div>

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
