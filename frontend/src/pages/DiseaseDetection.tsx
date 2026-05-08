import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, ScanLine, AlertTriangle, CheckCircle, Loader2 } from "lucide-react";

const DiseaseDetection = () => {
  const [image, setImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<null | { disease: string; confidence: number; severity: string; treatment: string[] }>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setImage(ev.target?.result as string);
      reader.readAsDataURL(file);
      setResult(null);
    }
  };

  const analyze = async () => {
  if (!image) return;

  setAnalyzing(true);

  try {
    // Convert base64 to file
    const res = await fetch(image);
    const blob = await res.blob();

    const formData = new FormData();
    formData.append("file", blob, "image.jpg");

    // Call backend API
    const response = await fetch("http://127.0.0.1:8000/predict", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    setResult({
      disease: data.prediction.disease,
      confidence: data.prediction.confidence,
      severity: getSeverity(data.prediction.confidence),
      treatment: getTreatment(data.prediction.disease),
    });

  } catch (error) {
    console.error(error);
    alert("Error analyzing image ❌");
  }

  setAnalyzing(false);
};

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container py-8 max-w-5xl">
        <div className="mb-8">
          <h1 className="text-3xl font-display font-bold">Disease Detection</h1>
          <p className="text-muted-foreground mt-1">Upload a crop image to get AI-powered disease diagnosis</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upload */}
          <Card>
            <CardHeader><CardTitle className="text-lg font-display">Upload Crop Image</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <label className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed border-border rounded-xl cursor-pointer hover:border-primary/50 hover:bg-accent/30 transition-all overflow-hidden">
                {image ? (
                  <img src={image} alt="Uploaded crop" className="w-full h-full object-cover rounded-lg" />
                ) : (
                  <div className="flex flex-col items-center gap-3 text-muted-foreground">
                    <Upload className="w-10 h-10" />
                    <span className="text-sm font-medium">Click to upload or drag & drop</span>
                    <span className="text-xs">JPG, PNG up to 10MB</span>
                  </div>
                )}
                <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
              </label>
              <Button onClick={analyze} disabled={!image || analyzing} className="w-full" size="lg">
                {analyzing ? <><Loader2 className="mr-2 w-4 h-4 animate-spin" /> Analyzing...</> : <><ScanLine className="mr-2 w-4 h-4" /> Analyze Image</>}
              </Button>
            </CardContent>
          </Card>

          {/* Results */}
          <Card>
            <CardHeader><CardTitle className="text-lg font-display">Diagnosis Result</CardTitle></CardHeader>
            <CardContent>
              {!result ? (
                <div className="flex flex-col items-center justify-center h-64 text-muted-foreground gap-3">
                  <ScanLine className="w-12 h-12 opacity-30" />
                  <p className="text-sm">Upload and analyze an image to see results</p>
                </div>
              ) : (
                <div className="space-y-5 animate-fade-in">
                  <div className="flex items-start gap-3 p-4 rounded-xl bg-destructive/10 border border-destructive/20">
                    <AlertTriangle className="w-5 h-5 text-destructive mt-0.5" />
                    <div>
                      <div className="font-display font-semibold">{result.disease}</div>
                      <div className="text-sm text-muted-foreground mt-1">Confidence: {result.confidence}% • Severity: {result.severity}</div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-display font-semibold mb-3 flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-primary" /> Recommended Treatment
                    </h4>
                    <ul className="space-y-2">
                      {result.treatment.map((t, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <span className="w-5 h-5 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">{i + 1}</span>
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3 rounded-lg bg-muted text-sm text-muted-foreground">
                    💡 Tip: Re-scan in 5–7 days to track treatment progress.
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

export default DiseaseDetection;
