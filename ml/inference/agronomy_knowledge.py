from __future__ import annotations

from dataclasses import dataclass


@dataclass(frozen=True)
class CropProfile:
    display_name: str
    nitrogen_range: tuple[float, float]
    phosphorus_range: tuple[float, float]
    potassium_range: tuple[float, float]
    ph_range: tuple[float, float]
    moisture_note: str
    recovery_focus: str


@dataclass(frozen=True)
class FertilizerProduct:
    name: str
    npk_ratio: str
    application_method: str
    schedule: str
    tips: tuple[str, ...]


CROP_PROFILES: dict[str, CropProfile] = {
    "apple": CropProfile("Apple", (70, 130), (35, 65), (70, 140), (5.8, 6.8), "Keep soil evenly moist but never waterlogged.", "Favor potassium-supported recovery and avoid excessive nitrogen flushes after infection."),
    "blueberry": CropProfile("Blueberry", (40, 80), (20, 40), (35, 70), (4.5, 5.5), "Maintain acidic mulch and steady soil moisture.", "Use gentle feeding and preserve acidic soil chemistry during recovery."),
    "cherry": CropProfile("Cherry", (60, 120), (30, 60), (60, 120), (6.0, 7.0), "Avoid wide wet-dry swings around the root zone.", "Support canopy recovery with balanced nutrition and moderate nitrogen."),
    "corn": CropProfile("Corn", (120, 200), (50, 90), (80, 160), (5.8, 7.0), "Deep irrigation works better than frequent shallow watering.", "Use strong nitrogen support early, then maintain potassium for stress tolerance."),
    "grape": CropProfile("Grape", (50, 90), (25, 50), (70, 140), (5.8, 6.8), "Do not keep the root zone constantly saturated.", "Lean on potassium and canopy airflow support during foliar disease pressure."),
    "orange": CropProfile("Orange", (90, 160), (35, 70), (90, 180), (6.0, 7.5), "Use consistent moisture with good drainage.", "Keep balanced citrus nutrition and avoid oversupplying nitrogen during active disease stress."),
    "peach": CropProfile("Peach", (70, 130), (30, 60), (70, 130), (6.0, 7.0), "Water steadily during active growth and fruit set.", "Prioritize balanced recovery and moderate potassium support."),
    "pepper": CropProfile("Pepper", (80, 140), (40, 70), (90, 160), (6.0, 6.8), "Keep the root zone moist but well drained.", "Avoid excess nitrogen when foliage disease is active and maintain potassium for resilience."),
    "potato": CropProfile("Potato", (100, 160), (45, 80), (120, 200), (5.2, 6.5), "Moisture should stay steady through tuber development.", "Potassium matters strongly for stress recovery and tuber quality."),
    "raspberry": CropProfile("Raspberry", (60, 100), (25, 45), (60, 110), (5.8, 6.8), "Protect shallow roots from drought stress.", "Feed lightly and keep potassium available for recovery."),
    "soybean": CropProfile("Soybean", (20, 60), (35, 70), (80, 140), (6.0, 7.0), "Avoid standing water around roots.", "Keep phosphorus and potassium adequate; avoid unnecessary nitrogen loading."),
    "squash": CropProfile("Squash", (90, 150), (40, 70), (100, 170), (6.0, 6.8), "Use consistent moisture to reduce fruit stress.", "Balanced nutrition with strong potassium support helps post-disease recovery."),
    "strawberry": CropProfile("Strawberry", (50, 90), (25, 50), (60, 110), (5.5, 6.5), "Use light, frequent irrigation and good drainage.", "Stay moderate on nitrogen and support canopy recovery with balanced feeding."),
    "tomato": CropProfile("Tomato", (90, 150), (40, 70), (100, 180), (6.0, 6.8), "Keep moisture even to reduce stress and cracking.", "Use balanced feeding with extra potassium support while recovering from leaf disease."),
    "wheat": CropProfile("Wheat", (90, 140), (35, 60), (60, 100), (6.0, 7.5), "Do not let topsoil stay crusted or dry during tillering.", "Nitrogen timing matters most early; potassium improves resilience later."),
    "rice": CropProfile("Rice", (80, 140), (30, 60), (60, 110), (5.0, 6.5), "Maintain moisture based on stage instead of constant flooding.", "Split nitrogen applications and support recovery with balanced feeding."),
    "cotton": CropProfile("Cotton", (90, 150), (35, 60), (80, 140), (5.8, 7.5), "Avoid sharp moisture swings during boll formation.", "Keep nitrogen controlled and potassium adequate under disease stress."),
}

DEFAULT_PROFILE = CropProfile(
    "General Crop",
    (70, 130),
    (30, 60),
    (70, 130),
    (6.0, 7.0),
    "Keep moisture balanced and improve drainage if the root zone stays soggy.",
    "Use balanced nutrition, strong field hygiene, and avoid overfeeding stressed plants.",
)

FERTILIZER_PRODUCTS: dict[str, FertilizerProduct] = {
    "balanced": FertilizerProduct(
        "NPK 19-19-19",
        "19-19-19",
        "Dissolve for fertigation or apply as a split top-dress, then irrigate lightly to move nutrients into the root zone.",
        "Apply in 2-3 split doses across vegetative and early reproductive stages.",
        (
            "Use balanced feeding when all major nutrients are below the crop target.",
            "Do not stack foliar sprays and soil applications on the same day in hot weather.",
            "Recheck crop response within 7-10 days before repeating.",
        ),
    ),
    "nitrogen": FertilizerProduct(
        "Urea",
        "46-0-0",
        "Broadcast in a narrow band away from the stem and irrigate immediately to reduce volatilization losses.",
        "Split into smaller doses rather than a single heavy application.",
        (
            "Best when nitrogen is the main limiting nutrient.",
            "Avoid oversupplying urea when the crop is already lush or disease pressure is high.",
            "Pair with good drainage to prevent excess soft growth.",
        ),
    ),
    "phosphorus": FertilizerProduct(
        "DAP",
        "18-46-0",
        "Place near the root zone or use as a basal application so phosphorus remains accessible to young roots.",
        "Most useful at establishment or early recovery stages.",
        (
            "Strong option when phosphorus is the biggest deficit.",
            "Reduce repeated DAP use if soil pH is already high.",
            "Support with organic matter where roots are weak.",
        ),
    ),
    "potassium": FertilizerProduct(
        "MOP",
        "0-0-60",
        "Apply as a soil dose and follow with irrigation so potassium reaches the active root area.",
        "Use before or during high stress and fruiting periods.",
        (
            "Best when potassium is lagging and the crop needs stress tolerance.",
            "For chloride-sensitive crops, consider SOP where locally available.",
            "Potassium is especially important for disease-stressed foliage and fruit quality.",
        ),
    ),
    "recovery": FertilizerProduct(
        "Water Soluble NPK 12-32-16",
        "12-32-16",
        "Use in small split fertigation doses to support root recovery without pushing overly soft growth.",
        "Apply once after stress stabilizes, then move to a balanced maintenance plan.",
        (
            "Useful for post-stress recovery when phosphorus and balanced support are both needed.",
            "Avoid heavy nitrogen loading while active leaf disease is progressing.",
            "Combine with canopy sanitation and irrigation discipline.",
        ),
    ),
    "organic": FertilizerProduct(
        "Compost + Vermicompost Blend",
        "Organic",
        "Work into the topsoil or place in a shallow ring away from the stem, then irrigate gently.",
        "Use as a background soil-health application every few weeks during recovery.",
        (
            "Helps when nutrients are already adequate but soil structure and microbial support need improvement.",
            "Organic inputs are especially helpful after chemical stress or repeated disease pressure.",
            "Do not pile wet compost directly against the crown or stem.",
        ),
    ),
}

DISEASE_GUIDANCE: dict[str, dict[str, object]] = {
    "early blight": {
        "steps": [
            "Remove older infected leaves first and keep crop debris off the soil surface.",
            "Use a crop-safe protectant fungicide only after improving spacing and airflow.",
            "Irrigate at the root zone instead of wetting foliage late in the day.",
        ],
        "fertilizer_summary": "Keep nitrogen moderate and strengthen potassium support so the plant can recover without producing overly soft, infection-prone foliage.",
    },
    "late blight": {
        "steps": [
            "Isolate severe plants and remove highly infected tissue immediately.",
            "Reduce leaf wetness duration and avoid overhead irrigation during cool, humid periods.",
            "Use only recommended blight-control products for the crop and local regulations.",
        ],
        "fertilizer_summary": "Avoid pushing fast vegetative growth with heavy nitrogen while blight is active; use balanced feeding and prioritize potassium-backed recovery.",
    },
    "bacterial spot": {
        "steps": [
            "Handle wet plants as little as possible to reduce spread.",
            "Sanitize tools and remove badly affected leaves or fruit.",
            "Improve airflow and follow local copper-use guidance where appropriate.",
        ],
        "fertilizer_summary": "Use balanced nutrition and avoid excess nitrogen that can encourage soft, easily damaged new growth.",
    },
    "powdery mildew": {
        "steps": [
            "Thin crowded foliage and improve sunlight penetration.",
            "Remove the most affected leaves before the infection spreads across the canopy.",
            "Use a crop-appropriate fungicide or sulfur product only if conditions continue to favor spread.",
        ],
        "fertilizer_summary": "Keep feeding balanced and avoid overly lush nitrogen-driven growth while the canopy is recovering.",
    },
    "mosaic virus": {
        "steps": [
            "Remove symptomatic plants if virus pressure is severe because infected tissue will not recover fully.",
            "Control vectors and sanitize hands and tools between plants.",
            "Avoid transplanting from suspect material and monitor nearby plants closely.",
        ],
        "fertilizer_summary": "Do not overfeed infected plants; keep nutrition steady, focus on sanitation, and protect healthy plants around the outbreak.",
    },
    "yellow leaf curl virus": {
        "steps": [
            "Remove badly affected plants and reduce whitefly pressure immediately.",
            "Use reflective mulch or vector management where practical.",
            "Keep neighboring plants under close scouting because spread is usually field-wide.",
        ],
        "fertilizer_summary": "Use light, balanced nutrition and prioritize vector control rather than heavy fertilizer correction.",
    },
    "leaf scorch": {
        "steps": [
            "Check irrigation uniformity and root-zone salt buildup.",
            "Remove badly scorched leaves only if they are fully nonfunctional.",
            "Reduce additional stress from heat and dry wind where possible.",
        ],
        "fertilizer_summary": "Improve potassium and moisture balance first, and avoid high-salt fertilizer bursts on already stressed roots.",
    },
    "rust": {
        "steps": [
            "Scout surrounding plants because rust often spreads quickly once established.",
            "Improve canopy ventilation and avoid prolonged leaf wetness.",
            "Use a labeled fungicide program if infection continues to move upward.",
        ],
        "fertilizer_summary": "Support recovery with balanced nutrition and enough potassium to improve stress tolerance without overloading nitrogen.",
    },
    "healthy": {
        "steps": [
            "Maintain scouting and keep irrigation consistent.",
            "Continue preventive sanitation and remove crop debris regularly.",
            "Feed based on stage and soil condition instead of calendar-only dosing.",
        ],
        "fertilizer_summary": "Keep a balanced feeding program and match fertilizer timing to growth stage rather than increasing inputs unnecessarily.",
    },
}


def _normalize_key(value: str) -> str:
    cleaned = value.replace("___", " ").replace("_", " ").replace("(", " ").replace(")", " ").replace("-", " ")
    return " ".join(cleaned.lower().split())


def format_plant_name(raw_name: str) -> str:
    display = raw_name.replace("_", " ").replace("(maize)", "maize").strip()
    words = [word.capitalize() if word.islower() else word for word in display.split()]
    return " ".join(words)


def format_condition_name(raw_name: str) -> str:
    display = raw_name.replace("_", " ").strip()
    display = display.replace("haunglongbing", "Huanglongbing")
    words = [word.capitalize() if word.islower() else word for word in display.split()]
    return " ".join(words)


def crop_key_from_name(name: str) -> str:
    key = _normalize_key(name)
    aliases = {
        "corn maize": "corn",
        "bell pepper": "pepper",
        "pepper bell": "pepper",
    }
    return aliases.get(key, key.split()[0] if key.split() else "general")


def parse_disease_label(label: str) -> dict[str, str]:
    if "___" in label:
        plant_raw, disease_raw = label.split("___", 1)
    else:
        plant_raw, disease_raw = label, "Unknown"

    plant_name = format_plant_name(plant_raw)
    disease_name = format_condition_name(disease_raw)
    health_status = "Healthy" if _normalize_key(disease_name) == "healthy" else "Diseased"

    return {
        "plant_name": plant_name,
        "crop_key": crop_key_from_name(plant_name),
        "disease_name": disease_name,
        "health_status": health_status,
    }


def build_disease_management(plant_name: str, disease_name: str, confidence: float) -> dict[str, object]:
    crop_profile = CROP_PROFILES.get(crop_key_from_name(plant_name), DEFAULT_PROFILE)
    normalized_disease = _normalize_key(disease_name)
    guidance = next(
        (value for key, value in DISEASE_GUIDANCE.items() if key in normalized_disease),
        DISEASE_GUIDANCE["healthy"] if normalized_disease == "healthy" else None,
    )

    if guidance is None:
        guidance = {
            "steps": [
                "Remove the most affected leaves and isolate the plant if symptoms are spreading.",
                "Check irrigation, airflow, and leaf wetness because stress usually accelerates foliar problems.",
                "Confirm the diagnosis with a local agronomy source before applying curative chemicals.",
            ],
            "fertilizer_summary": crop_profile.recovery_focus,
        }

    summary = (
        f"{plant_name} looks healthy at {confidence:.1f}% confidence."
        if normalized_disease == "healthy"
        else f"{plant_name} shows signs consistent with {disease_name.lower()} at {confidence:.1f}% confidence."
    )

    return {
        "summary": summary,
        "treatment_steps": guidance["steps"],
        "fertilizer_summary": guidance["fertilizer_summary"],
        "fertilizer_tips": [
            crop_profile.recovery_focus,
            crop_profile.moisture_note,
            "Reassess growth response before repeating strong fertilizer doses.",
        ],
    }


def build_fertilizer_advice(features: dict[str, object], predicted_fertilizer_name: str | None = None) -> dict[str, object]:
    crop_name = str(features.get("crop_name", "")).strip() or "General Crop"
    crop_key = crop_key_from_name(crop_name)
    crop_profile = CROP_PROFILES.get(crop_key, DEFAULT_PROFILE)

    nitrogen = float(features.get("nitrogen", 0))
    phosphorus = float(features.get("phosphorus", 0))
    potassium = float(features.get("potassium", 0))
    ph_value = float(features.get("ph", 0))
    soil_type = str(features.get("soil_type", "Unknown")).strip() or "Unknown"

    nutrient_status: list[str] = []
    deficits: list[str] = []
    excesses: list[str] = []

    for nutrient_name, value, ideal_range in [
        ("Nitrogen", nitrogen, crop_profile.nitrogen_range),
        ("Phosphorus", phosphorus, crop_profile.phosphorus_range),
        ("Potassium", potassium, crop_profile.potassium_range),
    ]:
        low, high = ideal_range
        if value < low:
            nutrient_status.append(f"{nutrient_name} is below the usual target range of {low:.0f}-{high:.0f} for {crop_profile.display_name}.")
            deficits.append(nutrient_name.lower())
        elif value > high:
            nutrient_status.append(f"{nutrient_name} is above the usual target range of {low:.0f}-{high:.0f} for {crop_profile.display_name}.")
            excesses.append(nutrient_name.lower())
        else:
            nutrient_status.append(f"{nutrient_name} sits inside the target range of {low:.0f}-{high:.0f} for {crop_profile.display_name}.")

    product_key = "organic"
    if predicted_fertilizer_name:
        normalized_prediction = _normalize_key(predicted_fertilizer_name)
        if "urea" in normalized_prediction:
            product_key = "nitrogen"
        elif "dap" in normalized_prediction:
            product_key = "phosphorus"
        elif normalized_prediction in {"mop", "potash"} or "potash" in normalized_prediction:
            product_key = "potassium"
        elif "12 32 16" in normalized_prediction:
            product_key = "recovery"
        elif "19 19 19" in normalized_prediction or "npk" in normalized_prediction:
            product_key = "balanced"
    elif len(deficits) >= 2:
        product_key = "balanced" if "potassium" in deficits or "nitrogen" in deficits else "recovery"
    elif deficits == ["nitrogen"]:
        product_key = "nitrogen"
    elif deficits == ["phosphorus"]:
        product_key = "phosphorus"
    elif deficits == ["potassium"]:
        product_key = "potassium"
    elif deficits:
        product_key = "recovery"

    product = FERTILIZER_PRODUCTS[product_key]
    low_ph, high_ph = crop_profile.ph_range
    if ph_value < low_ph:
        soil_advice = f"Soil pH is below the preferred {low_ph:.1f}-{high_ph:.1f} range for {crop_profile.display_name}; reduce strongly acidifying inputs and consider gradual liming based on a soil test."
    elif ph_value > high_ph:
        soil_advice = f"Soil pH is above the preferred {low_ph:.1f}-{high_ph:.1f} range for {crop_profile.display_name}; phosphorus availability may tighten, so avoid over-correcting with repeated DAP doses."
    else:
        soil_advice = f"Soil pH is within the preferred {low_ph:.1f}-{high_ph:.1f} range for {crop_profile.display_name}."

    if not deficits and excesses:
        recovery_plan = "Nutrients are not obviously deficient, so focus on irrigation discipline, root health, and lighter maintenance feeding instead of more fertilizer."
    elif not deficits:
        recovery_plan = "Current macronutrient values look serviceable; use a maintenance plan and monitor plant response before increasing inputs."
    else:
        recovery_plan = crop_profile.recovery_focus

    alternative_fertilizers = [
        FERTILIZER_PRODUCTS["organic"].name,
        FERTILIZER_PRODUCTS["balanced"].name,
    ]
    if product.name not in alternative_fertilizers:
        alternative_fertilizers.insert(0, product.name)

    return {
        "recommended_fertilizer": product.name,
        "npk_ratio": product.npk_ratio,
        "application_method": product.application_method,
        "schedule": product.schedule,
        "tips": list(product.tips),
        "nutrient_status": nutrient_status,
        "soil_advice": f"{soil_advice} Soil type noted: {soil_type}. {crop_profile.moisture_note}",
        "recovery_plan": recovery_plan,
        "alternative_fertilizers": [name for name in alternative_fertilizers if name != product.name],
    }
