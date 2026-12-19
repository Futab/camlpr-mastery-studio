export interface ReferenceItem {
  analyte: string;
  siRange: string;
  critical?: string;
  note?: string;
}

export const CANADIAN_SI_REFERENCES: Record<string, ReferenceItem[]> = {
  "Clinical Chemistry (SI)": [
    { analyte: "Sodium (Na⁺)", siRange: "136 – 145 mmol/L", critical: "< 120 or > 160 mmol/L" },
    { analyte: "Potassium (K⁺)", siRange: "3.5 – 5.1 mmol/L", critical: "< 2.8 or > 6.2 mmol/L", note: "EDTA/hemolysis causes false ↑ K⁺" },
    { analyte: "Chloride (Cl⁻)", siRange: "98 – 107 mmol/L" },
    { analyte: "Bicarbonate (HCO₃⁻)", siRange: "22 – 29 mmol/L", critical: "< 10 or > 40 mmol/L" },
    { analyte: "Anion Gap (Na − [Cl + HCO₃])", siRange: "8 – 16 mmol/L", note: "Without K⁺" },
    { analyte: "Glucose (Fasting)", siRange: "3.9 – 5.5 mmol/L", critical: "< 2.5 or > 25.0 mmol/L", note: "Diabetes fasting ≥ 7.0 mmol/L" },
    { analyte: "Calcium (Total)", siRange: "2.15 – 2.55 mmol/L", critical: "< 1.50 or > 3.25 mmol/L", note: "EDTA causes false ↓ Ca²⁺" },
    { analyte: "Urea (BUN equivalent)", siRange: "2.5 – 7.8 mmol/L" },
    { analyte: "Creatinine (Adult)", siRange: "M: 62–115 · F: 44–97 µmol/L" },
    { analyte: "Total Bilirubin", siRange: "3 – 17 µmol/L", critical: "Neonate > 256 µmol/L" },
    { analyte: "Serum Osmolality", siRange: "275 – 295 mmol/kg", note: "Calc = 2(Na) + Glucose + Urea (all mmol/L)" },
    { analyte: "Arterial pH / pCO₂ / pO₂", siRange: "pH 7.35–7.45 · pCO₂ 35–45 mmHg" },
  ],
  "Hematology & Coagulation (SI)": [
    { analyte: "Hemoglobin (Hb)", siRange: "M: 135–175 · F: 120–160 g/L", critical: "< 70 g/L" },
    { analyte: "Hematocrit (Hct)", siRange: "M: 0.40–0.52 · F: 0.36–0.46 L/L" },
    { analyte: "RBC Count", siRange: "M: 4.5–5.9 · F: 4.0–5.2 ×10¹²/L" },
    { analyte: "MCV", siRange: "80 – 100 fL", note: "<80 microcytic · >100 macrocytic" },
    { analyte: "MCH / MCHC", siRange: "MCH 27–33 pg · MCHC 320–360 g/L", note: "MCHC > 365 g/L → check cold agglutinin/spherocytes" },
    { analyte: "WBC Count", siRange: "4.0 – 11.0 ×10⁹/L", critical: "< 1.5 or > 50 ×10⁹/L" },
    { analyte: "Platelets (PLT)", siRange: "150 – 400 ×10⁹/L", critical: "< 20 or > 1000 ×10⁹/L", note: "Check smear for EDTA clumping!" },
    { analyte: "Reticulocytes", siRange: "0.5–2.0% (Abs: 25–100 ×10⁹/L)" },
    { analyte: "PT / INR", siRange: "PT 11–14 s · INR 0.8–1.2", critical: "INR > 5.0", note: "Therapeutic warfarin INR 2.0–3.0" },
    { analyte: "aPTT", siRange: "25 – 35 s", critical: "> 100 s" },
    { analyte: "Fibrinogen", siRange: "2.0 – 4.0 g/L", critical: "< 1.0 g/L" },
  ],
  "Transfusion & Safety (Canada 2026)": [
    { analyte: "RBC Storage (AS-3 / SAGM)", siRange: "1–6°C · up to 42 days", note: "CSA Z902 Irradiated RBCs: max 14 days post-irradiation OR 28 days from collection (whichever comes first)" },
    { analyte: "Platelets (Pathogen-Reduced CBS)", siRange: "20–24°C with continuous agitation · up to 7 days", note: "2026 Canada CBS standard" },
    { analyte: "Frozen Plasma / Cryo", siRange: "≤ −18°C (1 year) · Thawed 1–6°C (up to 5 days for FP)", note: "Cryo thawed: 20–24°C, infuse within 4–6 h" },
    { analyte: "RBC Pre-Transfusion Specimen", siRange: "Valid 96 hours (4 days) if transfused/pregnant within 3 months" },
    { analyte: "RhIG Standard Dose (Canada)", siRange: "300 µg (1500 IU) covers 30 mL whole blood (15 mL packed RBCs)", note: "Give within 72 hours" },
    { analyte: "Order of Draw (CLSI / Canada)", siRange: "Blood Culture → Lt Blue (Citrate) → Red/SST → Green (Heparin) → Lavender (EDTA) → Grey (Ox/Fl)" },
  ],
};
