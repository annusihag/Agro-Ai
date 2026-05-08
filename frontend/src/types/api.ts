export type UserRole = "user" | "admin";

export interface AuthUser {
  id: number;
  full_name: string;
  email: string;
  role: UserRole;
  created_at: string;
}

export interface AuthResponse {
  access_token: string;
  token_type: "bearer";
  user: AuthUser;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface SignupPayload {
  full_name: string;
  email: string;
  password: string;
}

export interface DiseasePredictionResult {
  id: number;
  crop_name: string;
  detected_plant: string | null;
  predicted_disease: string | null;
  health_status: string | null;
  confidence: number | null;
  severity: string | null;
  treatment_steps: string[];
  summary: string | null;
  fertilizer_summary: string | null;
  fertilizer_tips: string[];
  image_path: string;
  message: string;
  model_ready: boolean;
  created_at: string;
}

export interface FertilizerRecommendationPayload {
  crop_name: string;
  soil_type: string;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  temperature: number;
  humidity: number;
  ph: number;
}

export interface FertilizerRecommendationResult {
  id: number;
  crop_name: string;
  soil_type: string;
  recommended_fertilizer: string | null;
  npk_ratio: string | null;
  application_method: string | null;
  schedule: string | null;
  tips: string[];
  nutrient_status: string[];
  soil_advice: string | null;
  recovery_plan: string | null;
  alternative_fertilizers: string[];
  message: string;
  model_ready: boolean;
  created_at: string;
}

export interface UserDashboardSummary {
  stats: {
    total_scans: number;
    healthy_ratio: number;
    active_alerts: number;
    yield_forecast: number;
  };
  disease_trends: Array<{
    month: string;
    detected: number;
    resolved: number;
  }>;
  health_overview: Array<{
    name: string;
    value: number;
    color: string;
  }>;
  yield_forecast_trend: Array<{
    week: string;
    yield: number;
  }>;
  recent_scans: Array<{
    crop: string;
    disease: string;
    severity: string;
    date_label: string;
  }>;
  weather_advisory: string;
}

export interface AdminDashboardSummary {
  stats: {
    total_users: number;
    total_scans: number;
    api_uptime: string;
    model_accuracy: number;
  };
  usage_data: Array<{
    day: string;
    scans: number;
    users: number;
  }>;
  top_diseases: Array<{
    name: string;
    count: number;
    trend: "up" | "down";
  }>;
  users: Array<{
    name: string;
    email: string;
    scans: number;
    status: string;
    joined: string;
  }>;
}
