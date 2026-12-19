import type { Question } from "@/types/portal";

/**
 * Phase 5 Integrated 4-Discipline Capstone Question Bank — 80 Brand-New Canadian CAMLPR Questions
 * Balance: 20 Clinical Chemistry (cap-01..cap-20, heavy CC-5..CC-8 + integrated CC-1..CC-4)
 *          20 Hematology & Hemostasis (cap-21..cap-40, heavy HM-5..HM-8 + integrated HM-1..HM-4)
 *          20 Clinical Microbiology (cap-41..cap-60, heavy MB-5..MB-10 + integrated MB-1..MB-4)
 *          20 Transfusion Medicine Science (cap-61..cap-80, heavy TM-5..TM-8 + integrated TM-1..TM-4)
 * Mix: ~60% Theory & Clinical Synthesis (48 Qs) · ~40% Operational, Bench, QA, Safety & Hemovigilance (32 Qs)
 * Domain Balance across all 8 CAMLPR 2025 DACUM Domains:
 *   SC(10), PT(10), EI(10), RC(10), ER(10), SF(10), PR(10), QA(10)
 * Correct Index Balance: 0(20), 1(20), 2(20), 3(20) [exact 5 of each index per discipline]
 * Standards: 100% Canadian SI Units · 4 Core MLT Disciplines · 2026 Canada Clinical Patches
 */
export const CAPSTONE_MOCK_EXTRA_QUESTIONS: Question[] = [
  // =========================================================================
  // CLINICAL CHEMISTRY — Capstone Bank (cap-01 to cap-20)
  // Modules: cc-5(4), cc-6(3), cc-7(4), cc-8(7), cc-2(1), cc-1(1)
  // Domains: SC(3), PT(3), EI(3), RC(2), ER(3), SF(2), PR(2), QA(2)
  // Correct Indices: 0(5), 1(5), 2(5), 3(5)
  // =========================================================================
  {
    id: "cap-01",
    discipline: "chemistry",
    moduleId: "cc-5",
    dacumDomain: "EI",
    dacumCode: "CC-EI",
    stem: "A 46-year-old patient with known hereditary spherocytosis and brisk reticulocytosis (reticulocytes 185 ×10⁹/L) is screened for diabetes mellitus. Laboratory results show: Fasting Plasma Glucose (FPG) = 8.4 mmol/L, 2-hour 75 g OGTT plasma glucose = 13.1 mmol/L, and HPLC HbA1c = 5.3%. Under Diabetes Canada 2026 clinical practice guidelines, how should these discordant findings be interpreted?",
    options: [
      "Normal HbA1c excludes diabetes mellitus because HbA1c reflects 120-day glycemic exposure and supersedes fasting or post-load plasma glucose thresholds",
      "FPG ≥7.0 mmol/L and 2h OGTT ≥11.1 mmol/L confirm diabetes; shortened RBC lifespan falsely lowers HbA1c, so monitor with fructosamine or glycated albumin",
      "Hereditary spherocytosis blocks glucose transport into red blood cells, creating false hyperglycemia on enzymatic plasma glucose assays while HbA1c stays accurate",
      "Diabetes cannot be diagnosed until HbA1c reaches ≥6.5% on two separate occasions, regardless of plasma glucose values or hemolytic anemia status",
    ],
    correctIndex: 1,
    analogyRationale:
      "Think of HbA1c like a 90-to-120-day sourdough crust baking in an oven: the longer each red blood cell stays circulating in high-sugar plasma, the darker its glycated hemoglobin crust becomes. In hemolytic anemias like hereditary spherocytosis, red cells get pulled out of the oven after only 30–40 days and replaced by fresh reticulocytes—so even though plasma sugar is sky-high (meeting Diabetes Canada SI diagnostic cutoffs of FPG ≥7.0 mmol/L and 2h 75 g OGTT ≥11.1 mmol/L!), HbA1c looks deceptively normal at 5.3%. Short-term plasma protein markers like fructosamine or glycated albumin (2–3 week window) bypass RBC turnover cleanly!",
    distractorNotes: [
      "HbA1c never overrides confirmed plasma glucose cutoffs when red cell turnover is altered; hemolytic anemia, recent transfusion, or hemoglobinopathies invalidate HbA1c for both diagnosis and monitoring.",
      "Glucose enters erythrocytes passively via GLUT1 transporters regardless of spherocyte membrane defects, and hexokinase plasma glucose assays measure cell-free plasma unaffected by spherocytosis.",
      "Diabetes Canada guidelines explicitly prohibit relying on HbA1c in patients with shortened RBC lifespan; FPG ≥7.0 mmol/L and 2h OGTT ≥11.1 mmol/L already establish the diagnosis.",
    ],
    sourceCitation:
      "Diabetes Canada Clinical Practice Guidelines (2026) & Bishop Clinical Chemistry 9th Ed. (Carbohydrates) · CAMLPR 2025 DACUM Clinical Chemistry (EI)",
    is2026Update: true,
    canadaUpdateNote:
      "Diabetes Canada 2026 SI diagnostic cutoffs are FPG ≥7.0 mmol/L, 2h 75 g OGTT ≥11.1 mmol/L, random glucose ≥11.1 mmol/L with classic symptoms, or HbA1c ≥6.5%—with HbA1c strictly contraindicated in hemolytic anemia, recent blood loss/transfusion, pregnancy, and interfering Hb variants.",
    difficulty: "case",
  },
  {
    id: "cap-02",
    discipline: "chemistry",
    moduleId: "cc-5",
    dacumDomain: "PT",
    dacumCode: "CC-PT",
    stem: "A 19-year-old with Type 1 diabetes arrives in severe diabetic ketoacidosis (DKA): arterial pH = 7.12, HCO₃⁻ = 7 mmol/L, Na⁺ = 134 mmol/L, Cl⁻ = 97 mmol/L, plasma glucose = 31.6 mmol/L, and Anion Gap = 30 mmol/L. At admission, the urine dipstick ketone pad (sodium nitroprusside) reads only '1+ small', yet 6 hours into IV insulin therapy—as pH improves to 7.31—the urine ketone pad rises to '3+ large'. What biochemical mechanism explains this paradox?",
    options: [
      "Insulin therapy accelerates hepatic ketogenesis during the first 8 hours, temporarily worsening total ketoacid production before renal clearance catches up",
      "High plasma glucose chemically bleaches the nitroprusside pad at admission, masking urine ketones until hyperglycemia drops below the renal threshold",
      "Sodium nitroprusside reacts selectively with β-hydroxybutyrate, whose renal excretion increases only after saline rehydration restores glomerular filtration",
      "Nitroprusside detects acetoacetate rather than predominant β-hydroxybutyrate; insulin shifts redox state, converting β-hydroxybutyrate back to acetoacetate",
    ],
    correctIndex: 3,
    analogyRationale:
      "Picture DKA ketones as two siblings hiding in a dark room: β-hydroxybutyrate (β-HB, the quiet giant making up 80–90% of acid in acute DKA) and acetoacetate (the loud sibling wearing a neon vest). The nitroprusside dipstick can ONLY see the neon vest (acetoacetate, plus weak acetone)—it is completely blind to β-hydroxybutyrate! When IV insulin corrects the cell's high NADH/NAD⁺ ratio, the giant β-HB finally puts on the neon vest and converts into acetoacetate, making the urine dipstick look 'worse' right as the patient is actually recovering. That is why modern Canadian labs monitor DKA directly with enzymatic serum/blood β-hydroxybutyrate!",
    distractorNotes: [
      "Insulin rapidly halts lipolysis and hepatic ketogenesis; the patient's rising arterial pH (7.12 → 7.31) confirms metabolic recovery rather than worsening ketone generation.",
      "Glucose does not bleach the nitroprusside ketone reaction (strong reducing agents like ascorbic acid affect peroxidase pads, not nitroprusside).",
      "This reverses nitroprusside specificity: nitroprusside reacts with acetoacetate (and weakly acetone) and DOES NOT react with β-hydroxybutyrate at all.",
    ],
    sourceCitation:
      "Tietz Fundamentals of Clinical Chemistry 8th Ed. (Diabetes & Ketones) & Diabetes Canada DKA Protocol · CAMLPR 2025 DACUM Clinical Chemistry (PT)",
    difficulty: "applied",
  },
  {
    id: "cap-03",
    discipline: "chemistry",
    moduleId: "cc-5",
    dacumDomain: "QA",
    dacumCode: "CC-QA",
    stem: "An outpatient fasting lipid profile yields: Total Cholesterol = 6.8 mmol/L, HDL-C = 1.0 mmol/L, and Triglycerides = 5.4 mmol/L. The LIS auto-verification rule suppresses calculated Friedewald LDL-C and triggers a technologist review flag. Why must Friedewald LDL-C be withheld here, and what is the appropriate Canadian Cardiovascular Society (CCS) reporting action?",
    options: [
      "TG ≥4.5 mmol/L invalidates the SI Friedewald TG/2.2 VLDL estimate (falsely lowering LDL-C); report non-HDL-C (5.8 mmol/L) or reflex to direct LDL-C/ApoB",
      "HDL-C ≤1.0 mmol/L invalidates the Friedewald denominator; manually divide triglycerides by 5.0 instead of 2.2 and release the corrected LDL-C result",
      "Total Cholesterol >6.5 mmol/L causes detergent precipitation in the Friedewald equation; dilute serum 1:4 in saline before re-calculating Friedewald LDL-C",
      "Triglycerides above 4.5 mmol/L only invalidate non-fasting samples; because this specimen is fasting, override the LIS flag and report LDL-C = 3.3 mmol/L",
    ],
    correctIndex: 0,
    analogyRationale:
      "The Canadian SI Friedewald equation — LDL-C = TC − HDL-C − (TG ÷ 2.2) — assumes every triglyceride particle rides inside uniform VLDL 'minivans' carrying a fixed cargo ratio of cholesterol (TG ÷ 2.2). Once triglycerides hit ≥4.5 mmol/L, massive triglyceride-rich chylomicrons and oversized VLDL 'freight trains' flood the highway and shatter that 2.2 ratio—making the subtracted VLDL term way too big and crashing calculated LDL-C falsely low! Under Canadian Cardiovascular Society guidelines, suppress Friedewald LDL-C at TG ≥4.5 mmol/L and report non-HDL-C (TC − HDL-C = 5.8 mmol/L), ApoB, or a validated direct homogeneous LDL-C.",
    distractorNotes: [
      "Dividing TG by 5.0 is a non-SI legacy conversion factor and is completely invalid in Canadian mmol/L reporting; HDL-C of 1.0 mmol/L does not invalidate Friedewald.",
      "Total cholesterol of 6.8 mmol/L does not cause precipitation, and diluting serum does not change the underlying biological triglyceride-to-cholesterol ratio of VLDL/chylomicrons.",
      "Even in a strictly fasting sample, TG ≥4.5 mmol/L breaks the Friedewald VLDL assumption; overriding the LIS flag releases an inaccurate, falsely underestimated LDL-C.",
    ],
    sourceCitation:
      "Canadian Cardiovascular Society (CCS) Dyslipidemia Guidelines & Bishop Clinical Chemistry 9th Ed. (Lipids) · CAMLPR 2025 DACUM Clinical Chemistry (QA)",
    is2026Update: true,
    canadaUpdateNote:
      "Canadian SI Friedewald formula uses LDL-C = TC − HDL-C − (TG / 2.2) and is invalid when TG ≥4.5 mmol/L (and in Type III dysbetalipoproteinemia). CCS guidelines support non-fasting lipid panels for routine screening and emphasize non-HDL-C and ApoB when TG ≥4.5 mmol/L.",
    difficulty: "applied",
  },
  {
    id: "cap-04",
    discipline: "chemistry",
    moduleId: "cc-5",
    dacumDomain: "RC",
    dacumCode: "CC-RC",
    stem: "A 67-year-old male with stage 4 chronic kidney disease presents to the emergency department with 90 minutes of substernal chest tightness. High-sensitivity cardiac troponin I (hs-cTnI; sex-specific 99th percentile URL = 26 ng/L) measures 54 ng/L at 0 hours and 212 ng/L at 2 hours. The ordering resident asks why CK-MB was not automatically reflexed. What is the correct laboratory interpretation and communication?",
    options: [
      "Both hs-cTnI values reflect stable baseline renal retention in CKD; hold critical notification until a 6-hour CK-MB mass confirms acute myocardial infarction",
      "Because hs-cTnI exceeds 200 ng/L, dilute the 2-hour sample 1:10 to confirm linearity and automatically add myoglobin and LD1/LD2 isoenzyme electrophoresis",
      "The dynamic rising hs-cTnI delta (>20% increase) proves acute myocardial injury; escalate immediately and note CK-MB is obsolete per Choosing Wisely Canada",
      "CK-MB must still be ordered alongside hs-cTnI in all CKD patients because troponin I is cleared exclusively by the kidneys and loses all specificity in renal failure",
    ],
    correctIndex: 2,
    analogyRationale:
      "Think of chronic kidney disease like a slightly raised tide at the beach (giving a chronically steady baseline hs-cTnI around 40–55 ng/L), whereas an acute heart attack is a sudden tsunami wave! Looking at a single elevated reading cannot tell a high tide from a tsunami—you check the **serial kinetic delta** over 1–2 hours. Jumping from 54 ng/L to 212 ng/L is a massive dynamic surge (>20% rise above the 99th percentile URL), screaming acute myocardial necrosis that demands immediate critical escalation. Meanwhile, Choosing Wisely Canada has retired CK-MB and myoglobin because modern hs-troponin detects cardiomyocyte injury earlier, longer, and with far superior myocardial specificity!",
    distractorNotes: [
      "Chronically elevated hs-cTnI in stable CKD remains flat (<20% change) on serial draws; a nearly 4-fold rise in 2 hours represents acute injury requiring immediate clinical notification.",
      "Modern hs-cTnI assays remain linear well into thousands of ng/L (212 ng/L needs no dilution), and LD isoenzymes/myoglobin are obsolete legacy cardiac markers.",
      "Choosing Wisely Canada explicitly recommends AGAINST ordering CK-MB or myoglobin even in CKD; serial hs-troponin deltas cleanly distinguish acute injury from chronic renal elevation.",
    ],
    sourceCitation:
      "Choosing Wisely Canada (Cardiac Biomarkers), Fourth Universal Definition of MI & CSCC hs-Troponin Guidance · CAMLPR 2025 DACUM Clinical Chemistry (RC)",
    is2026Update: true,
    canadaUpdateNote:
      "Canadian laboratories report high-sensitivity troponin (hs-cTnI/hs-cTnT) strictly in ng/L using sex-specific 99th percentile URLs and 0h/1h–2h kinetic delta algorithms; CK-MB and myoglobin are retired under Choosing Wisely Canada.",
    difficulty: "case",
  },
  {
    id: "cap-05",
    discipline: "chemistry",
    moduleId: "cc-6",
    dacumDomain: "PT",
    dacumCode: "CC-PT",
    stem: "Two chemistry laboratories test the same split serum specimen from a ketotic diabetic patient receiving IV cefoxitin: Lab A (enzymatic creatininase) reports creatinine = 88 µmol/L, whereas Lab B (kinetic alkaline picrate Jaffe) reports creatinine = 142 µmol/L. Both labs report eGFR using the 2021 CKD-EPI equation. What causes the Jaffe discrepancy, and what core change defines the 2021 CKD-EPI standard in Canada?",
    options: [
      "Acetoacetate and cefoxitin cause positive Jaffe bias; 2021 CKD-EPI removed the race factor using age, sex, and creatinine",
      "Enzymatic creatininase suffers severe negative interference from ketones and cephalosporins; 2021 CKD-EPI added serum urea and body weight to improve accuracy",
      "Alkaline picrate underestimates creatinine in hyperglycemia via competitive binding; 2021 CKD-EPI retains race multipliers exclusively for patients over age 65",
      "Cefoxitin chelates picric acid to lower absorbance on Jaffe assays; 2021 CKD-EPI replaced serum creatinine entirely with mandatory cystatin C on every panel",
    ],
    correctIndex: 0,
    analogyRationale:
      "The alkaline picrate Jaffe reaction is like a bouncer checking IDs in a dimly lit nightclub—it lets creatinine in to form an orange-red complex, but look-alike 'party crashers' (acetoacetate ketones, cephalosporins like cefoxitin, glucose, proteins) sneak past the rope and create a falsely HIGH creatinine! Enzymatic creatininase is a biometric scanner that ignores those non-creatinine chromogens. Equally important for Canadian 2026 exams: Canada transitioned nationwide to the **2021 CKD-EPI race-free eGFR equation** (mL/min/1.73 m²), eliminating the outdated, biologically flawed race adjustment factor and relying strictly on IDMS-traceable creatinine, age, and sex!",
    distractorNotes: [
      "Enzymatic creatinine assays are far more specific and unaffected by ketones or cephalosporins (unlike Jaffe); 2021 CKD-EPI does not use urea or body weight.",
      "Glucose and ketones produce POSITIVE (not negative) Jaffe bias, and 2021 CKD-EPI removed the race coefficient across all age groups.",
      "Cefoxitin causes positive Jaffe interference (increasing absorbance, not chelating picric acid), and routine Canadian eGFR still uses creatinine-based 2021 CKD-EPI rather than universal cystatin C.",
    ],
    sourceCitation:
      "CSCC / Canadian Society of Nephrology 2021 CKD-EPI Race-Free Transition & Bishop Clinical Chemistry 9th Ed. (Renal Function) · CAMLPR 2025 DACUM Clinical Chemistry (PT)",
    is2026Update: true,
    canadaUpdateNote:
      "Canadian laboratories have adopted the race-free 2021 CKD-EPI creatinine eGFR equation (mL/min/1.73 m²) alongside IDMS-traceable enzymatic creatinine methods to eliminate both race-based bias and Jaffe chromogen interference.",
    difficulty: "foundational",
  },
  {
    id: "cap-06",
    discipline: "chemistry",
    moduleId: "cc-6",
    dacumDomain: "EI",
    dacumCode: "CC-EI",
    stem: "Urine sediment microscopy is reviewed on two nephrology patients. Patient 1 (pH 5.5, gross smoky-brown hematuria, protein 2+) exhibits numerous dysmorphic RBCs (acanthocytes) and reddish-brown cellular casts packed with intact erythrocytes. Patient 2 (pH 7.8, persistent urea-splitting Proteus UTI) displays colorless, prism-shaped 'coffin-lid' crystals, while a third pediatric stone patient (pH 5.0) shows flat, colorless hexagonal plates. Match all three microscopic findings accurately.",
    options: [
      "Patient 1 = lower urinary tract cystitis; Patient 2 = uric acid crystals; Pediatric patient = calcium oxalate monohydrate crystals",
      "Patient 1 = nephrotic syndrome with oval fat bodies; Patient 2 = calcium carbonate dumbbells; Pediatric patient = cholesterol notched plates",
      "Patient 1 = acute glomerulonephritis (RBC casts); Patient 2 = triple phosphate (struvite) crystals; Pediatric patient = pathologic cystine crystals",
      "Patient 1 = end-stage chronic renal failure (broad waxy casts); Patient 2 = amorphous urates; Pediatric patient = leucine concentric spheres",
    ],
    correctIndex: 2,
    analogyRationale:
      "Think of a renal tubule like a gelatin mold: if RBCs bleed from high up inside the glomerulus, they get squeezed and battered through the leaky filter (turning into Mickey-Mouse-eared dysmorphic acanthocytes) and packed inside Tamm-Horsfall protein molds—creating **RBC casts**, the unmistakable calling card of **acute glomerulonephritis**! Meanwhile, urine pH shapes the crystal landscape: alkaline UTI urine (pH 7.8 from urease-positive *Proteus*) precipitates rectangular prism **coffin-lid triple phosphate (struvite)** crystals, whereas acidic urine (pH 5.0) with flat **hexagonal stop-sign plates** signals **cystinuria** (always pathologic—confirm via cyanide-nitroprusside test!).",
    distractorNotes: [
      "Lower urinary tract cystitis produces isomorphic (normal smooth) RBCs WITHOUT RBC casts; uric acid forms diamond/rosette crystals in acidic urine, not coffin-lids in alkaline urine.",
      "Nephrotic syndrome features heavy proteinuria (3+–4+) with oval fat bodies and Maltese-cross fatty casts, while cholesterol forms flat rectangular plates with notched corners rather than hexagons.",
      "Broad waxy casts (high-refractility cracked edges) reflect extreme stasis in chronic end-stage renal failure—not fresh erythrocyte-packed casts—and amorphous urates form pink brick-dust sediment in acidic urine.",
    ],
    sourceCitation:
      "Strasinger & Di Lorenzo Urinalysis and Body Fluids 7th Ed. (Microscopic Sediment) & MediaLab Urine Microscopy · CAMLPR 2025 DACUM Clinical Chemistry (EI)",
    difficulty: "case",
  },
  {
    id: "cap-07",
    discipline: "chemistry",
    moduleId: "cc-6",
    dacumDomain: "SC",
    dacumCode: "CC-SC",
    stem: "A freshly collected urine specimen from an oncology outpatient taking 4,000 mg/day of oral Vitamin C shows the following automated dipstick versus microscopic discrepancy: Dipstick Blood = NEGATIVE, Glucose = NEGATIVE, Nitrite = NEGATIVE, Bilirubin = NEGATIVE; yet centrifuged sediment microscopy reveals 30–40 RBCs/HPF, 15 WBCs/HPF, and 3+ bacteria. What pre-analytical chemical interference caused this pattern, and what is the proper bench resolution?",
    options: [
      "High urine specific gravity dehydrated the dipstick pads before reaction completion; dilute the urine 1:5 with deionized water and re-dip the reagent strip",
      "Ascorbic acid scavenges H₂O₂ on peroxidase/diazo pads causing false negatives; report true hematuria from microscopy",
      "Excess dietary Vitamin C lysed all urinary erythrocytes inside the bladder before voiding, leaving hemoglobin undetectable by automated reflectance photometry",
      "Bacterial catalase rapidly consumed all urinary glucose and blood pigments in transit; reject the specimen for improper refrigeration and request a catheterized draw",
    ],
    correctIndex: 1,
    analogyRationale:
      "Picture the dipstick Blood and Glucose pads as tiny fireworks that depend on a spark of hydrogen peroxide (H₂O₂) to light up a colored chromogen. Megadose **Vitamin C (ascorbic acid)** acts like a fire extinguisher spraying electrons everywhere—it instantly neutralizes H₂O₂ (and diazo salts!) before the chromogen can change color, stamping false NEGATIVE across Blood, Glucose, Bilirubin, Nitrite, and Leukocyte Esterase! Because intact RBCs are physically sitting right there under the microscope (30–40/HPF), you trust the microscopic examination, note ascorbic acid interference (if an ascorbate pad is present), and never cancel true hematuria!",
    distractorNotes: [
      "High specific gravity can blunt leukocyte esterase slightly, but diluting urine 1:5 will not reliably remove megadose ascorbate interference and distorts semi-quantitative concentrations.",
      "Lysed erythrocytes actually release free hemoglobin that produces a uniform non-hemolyzed-free POSITIVE blood pad—and here microscopy directly visualizes 30–40 intact RBCs/HPF.",
      "While bacteria can consume glucose in aged room-temperature urine, this specimen was freshly collected and catalase does NOT erase 30–40 intact RBCs from the blood pad.",
    ],
    sourceCitation:
      "Strasinger & Di Lorenzo Urinalysis and Body Fluids 7th Ed. (Chemical Exam Interferents) · CAMLPR 2025 DACUM Clinical Chemistry (SC)",
    difficulty: "applied",
  },
  {
    id: "cap-08",
    discipline: "chemistry",
    moduleId: "cc-7",
    dacumDomain: "EI",
    dacumCode: "CC-EI",
    stem: "A 62-year-old patient with painless jaundice caused by a pancreatic head mass presents with: Total Bilirubin = 214 µmol/L, Direct Bilirubin = 186 µmol/L, ALP = 580 U/L, GGT = 445 U/L, ALT = 72 U/L, pale clay-colored stools, dark tea-colored urine (urine bilirubin 3+, urobilinogen negative). Two weeks after successful ERCP biliary stent placement, ALP falls by 60% and urine bilirubin turns NEGATIVE—yet Direct Bilirubin remains elevated at 54 µmol/L. What explains both the initial pattern and the persistent direct bilirubin?",
    options: [
      "Initial pre-hepatic hemolysis followed by acute post-ERCP hepatocellular necrosis preventing hepatic UGT1A1 conjugation of indirect bilirubin",
      "Initial Gilbert syndrome exacerbated by surgical fasting, with persistent elevated unconjugated bilirubin cross-reacting falsely as direct bilirubin",
      "Initial acute viral hepatitis followed by re-occlusion of the biliary stent, since any direct bilirubin >20 µmol/L proves ongoing complete bile duct obstruction",
      "Initial post-hepatic obstructive jaundice followed by clearing where albumin-bound delta bilirubin persists (~20-day t½) without entering urine",
    ],
    correctIndex: 3,
    analogyRationale:
      "During post-hepatic bile duct obstruction, water-soluble conjugated bilirubin backs up into blood (sky-high Direct Bili + ALP/GGT), spills into dark tea urine, and never reaches the gut—leaving stools clay-pale and urine urobilinogen absent. Once the stent clears the traffic jam, free conjugated bilirubin flushes out into the urine rapidly (turning urine bilirubin NEGATIVE!). So why does Direct Bilirubin linger at 54 µmol/L two weeks later? Because during prolonged obstruction, conjugated bilirubin super-glues covalently onto serum albumin—creating **Delta Bilirubin**! It still reacts directly in diazo assays, is too huge to fit through the glomerulus (negative urine bili!), and hangs around for albumin's ~20-day half-life!",
    distractorNotes: [
      "Pre-hepatic hemolysis produces isolated unconjugated (indirect) hyperbilirubinemia with NEGATIVE urine bilirubin and markedly INCREASED urine urobilinogen—the exact opposite of this case.",
      "Gilbert syndrome causes mild benign unconjugated hyperbilirubinemia (25–50 µmol/L) with normal ALP/GGT and negative urine bilirubin; unconjugated bilirubin does not react directly.",
      "If the stent had re-occluded, free conjugated bilirubin would immediately spill back into urine (turning urine bilirubin 3+ again) and ALP would climb rather than drop by 60%.",
    ],
    sourceCitation:
      "Bishop Clinical Chemistry 9th Ed. (Liver Function & Delta Bilirubin) & Tietz Fundamentals 8th Ed. · CAMLPR 2025 DACUM Clinical Chemistry (EI)",
    difficulty: "case",
  },
  {
    id: "cap-09",
    discipline: "chemistry",
    moduleId: "cc-7",
    dacumDomain: "SC",
    dacumCode: "CC-SC",
    stem: "A neonatal heel-stick microcontainer for Total Bilirubin arrives in Core Chemistry unwrapped in a clear plastic bag after sitting 2.5 hours beneath bright fluorescent nursery lights, and centrifugation reveals moderate hemolysis (H-index elevated). How do light exposure and hemolysis jointly distort Jendrassik-Grof diazo bilirubin measurement, and what is the mandatory bench action?",
    options: [
      "Fluorescent light oxidizes hemoglobin into biliverdin (falsely raising bilirubin), while hemolysis adds yellow plasma pigment; run as-is with a hemolysis comment",
      "Light protection only matters for adult conjugated bilirubin; centrifuge the tube a second time to clear free hemoglobin and report the measured neonatal bilirubin",
      "Light photo-oxidizes bilirubin and hemolysis inhibits diazo coupling (both falsely LOW); reject and recollect light-protected, non-hemolyzed",
      "Jendrassik-Grof alkaline tartrate eliminates all light and hemolysis interference at 600 nm; verify calibration and report immediately to avoid delaying phototherapy",
    ],
    correctIndex: 2,
    analogyRationale:
      "Bilirubin behaves like a vampire under bright nursery lamps: UV/blue light slices it apart into colorless photo-isomers (the exact reason phototherapy cures neonatal jaundice!), causing uncovered specimens to lose 30–50% of their true bilirubin within hours. Adding insult to injury, **hemolysis** releases free hemoglobin that directly inhibits the diazo coupling reaction—falsely LOWERING measured bilirubin even further! Reporting a double-depressed bilirubin on a newborn risks missing severe hyperbilirubinemia and kernicterus. Reject immediately and recollect a non-hemolyzed, foil- or amber-wrapped specimen!",
    distractorNotes: [
      "Light degrades bilirubin (falsely lowering it, not raising it), and free hemoglobin causes negative chemical interference in diazo assays rather than adding true bilirubin signal.",
      "Unconjugated neonatal bilirubin is actually the MOST photo-labile form, and free hemoglobin dissolved in serum cannot be spun out by re-centrifugation.",
      "While alkaline tartrate shifts Jendrassik-Grof absorbance to 600 nm to reduce mild optical Hb overlap, gross/moderate hemolysis STILL chemically suppresses diazo color formation, and nothing reverses prior photo-oxidation!",
    ],
    sourceCitation:
      "Bishop Clinical Chemistry 9th Ed. (Bilirubin Specimen Integrity) & CSMLS/CAMLPR Pre-Analytical Guidelines · CAMLPR 2025 DACUM Clinical Chemistry (SC)",
    difficulty: "foundational",
  },
  {
    id: "cap-10",
    discipline: "chemistry",
    moduleId: "cc-7",
    dacumDomain: "PR",
    dacumCode: "CC-PR",
    stem: "An emergency physician submits an add-on request for serum amylase alongside an already ordered serum lipase for a patient with acute epigastric pain, AST = 228 U/L, ALT = 84 U/L (AST:ALT = 2.7), ALP = 290 U/L, and GGT = 310 U/L. Reviewing the patient's chart also reveals a persistent prior history of elevated serum amylase with normal lipase and low urinary amylase. How should the MLT interpret the enzyme pattern and counsel the clinician under Choosing Wisely Canada?",
    options: [
      "AST:ALT >2 with ↑GGT fits alcoholic liver injury; ↑ALP+↑GGT confirms hepatobiliary origin; advise lipase alone per Choosing Wisely Canada and flag prior macroamylasemia",
      "AST:ALT >2 confirms acute viral hepatitis; ↑ALP+↑GGT confirms osteoblastic bone turnover; run paired amylase and lipase together as required by Choosing Wisely Canada",
      "Elevated GGT with normal ALT rules out biliary disease; decline lipase and run serum amylase alone because amylase stays elevated longer in acute pancreatitis",
      "High serum amylase with low urinary amylase proves acute pancreatic duct rupture; automatically release amylase and order an urgent abdominal CT on the physician's behalf",
    ],
    correctIndex: 0,
    analogyRationale:
      "Three classic Canadian hepatobiliary/pancreatic pearls in one case! First, an **AST:ALT De Ritis ratio >2:1** alongside high GGT screams alcoholic liver injury (alcohol depletes pyridoxal-5'-phosphate/Vitamin B6, which ALT needs more than AST, while damaging hepatocyte mitochondria rich in AST!). Second, **ALP + GGT both rising** proves the ALP comes from the hepatobiliary tree—not bone (bone has zero GGT!). Third, under **Choosing Wisely Canada**, order **lipase alone** for acute pancreatitis (higher specificity, stays elevated 7–14 days vs amylase's brief 3–5 days), and remember **macroamylase**: bulky amylase–IgG/IgA complexes can't pass the glomerulus, causing chronically high serum amylase + LOW urine amylase + normal lipase with zero pancreatitis!",
    distractorNotes: [
      "Acute viral hepatitis typically shows massive ALT > AST (ratio <1); elevated GGT confirms hepatobiliary (NOT bone) ALP; and Choosing Wisely Canada explicitly advises AGAINST routine paired amylase+lipase.",
      "Lipase (not amylase) has both superior pancreatic specificity and a significantly longer diagnostic elevation window in acute pancreatitis.",
      "High serum amylase paired with low urinary amylase and normal lipase defines benign macroamylasemia—not duct rupture—and ordering diagnostic imaging exceeds MLT scope of practice.",
    ],
    sourceCitation:
      "Choosing Wisely Canada (Lipase vs Amylase) & Bishop Clinical Chemistry 9th Ed. (Enzymology) · CAMLPR 2025 DACUM Clinical Chemistry (PR)",
    is2026Update: true,
    canadaUpdateNote:
      "Choosing Wisely Canada recommends ordering serum lipase alone—never routine paired amylase and lipase—for suspected acute pancreatitis, reducing unnecessary cost and false positives from salivary disease or macroamylasemia.",
    difficulty: "applied",
  },
  {
    id: "cap-11",
    discipline: "chemistry",
    moduleId: "cc-7",
    dacumDomain: "ER",
    dacumCode: "CC-ER",
    stem: "A specimen from an ICU patient in acute cardiogenic shock with ischemic hepatitis runs on an automated continuous-monitoring kinetic spectrophotometer. The analyzer prints ALT = 24 U/L (ref <40 U/L) accompanied by a 'Substrate Depletion / Initial Absorbance Out of Range' flag, despite AST measuring 3,920 U/L on dilution. What kinetic error occurred, and what is the exact corrective resolution?",
    options: [
      "Excess endogenous LDH oxidized NADH too slowly during the lag phase; incubate the cuvette 10 minutes longer at 37°C and re-read at 405 nm",
      "Bilirubin quenching converted the reaction from zero-order to first-order kinetics; report ALT = 24 U/L with a comment explaining severe hepatic exhaustion",
      "The reagent blank deteriorated overnight causing negative drift; recalibrate the ALT channel with fresh calibrators and re-run the undiluted serum",
      "Extreme ALT activity exhausted NADH before the read window began, flattening ΔA/min; dilute into linear range and multiply by the dilution factor",
    ],
    correctIndex: 3,
    analogyRationale:
      "Think of a zero-order kinetic enzyme assay like timing how fast a sprinter runs past a 100-meter camera window while plenty of track lies ahead (excess substrate!). When ischemic hepatitis dumps 4,500 U/L of ALT into serum, that sprinter blazes through the ENTIRE supply of NADH substrate during the initial lag phase—BEFORE the camera even turns on! So when the read window opens, the tank is bone-dry, absorbance barely moves (ΔA/min ≈ 0), and the analyzer prints a shockingly bogus 'normal' 24 U/L! Diluting the specimen (e.g., 1:10 or 1:20 in assay diluent) puts enough substrate back in front of the enzyme to restore true linear zero-order kinetics, then multiplying by the dilution factor reveals the true critical ALT!",
    distractorNotes: [
      "Incubating longer worsens substrate exhaustion rather than fixing it, and NADH/NAD⁺ coupled transaminase reactions are monitored strictly in the UV range at 340 nm, not 405 nm.",
      "Releasing a flagged 24 U/L ALT in a shock-liver patient with AST 3,920 U/L releases a dangerous false-normal analytical error that could delay critical hepatic management.",
      "Recalibrating and re-running the undiluted specimen will reproduce the exact same substrate depletion flag because the patient's own enzyme concentration exceeds the linear AMR.",
    ],
    sourceCitation:
      "Bishop Clinical Chemistry 9th Ed. (Clinical Enzymology & Zero-Order Kinetics) · CAMLPR 2025 DACUM Clinical Chemistry (ER)",
    difficulty: "applied",
  },
  {
    id: "cap-12",
    discipline: "chemistry",
    moduleId: "cc-8",
    dacumDomain: "ER",
    dacumCode: "CC-ER",
    stem: "A completely calm, clinically euthyroid 34-year-old woman (heart rate 68 bpm, normal weight, no tremor or goiter) has routine thyroid testing performed on a streptavidin-biotin immunoassay analyzer: TSH = 0.01 mIU/L (ref 0.40–4.00) and Free T4 = 41 pmol/L (ref 10–22). Upon inquiry, she reports taking 10 mg/day of over-the-counter hair-and-nail biotin supplements. What immunoassay mechanism produced this pseudo-Graves pattern, and how is it resolved?",
    options: [
      "Biotin chemically binds thyroid-binding globulin in vivo, displacing free T4 and suppressing pituitary TSH; repeat testing after 4 weeks of antithyroid medication",
      "Free biotin blocks streptavidin capture—falsely LOWERING sandwich TSH and falsely RAISING competitive Free T4; hold biotin 48–72 h before redraw or use a non-biotin assay",
      "Biotin cross-reacts directly with anti-TSH antibodies causing a high-dose hook effect; perform a 1:10 serial dilution of the original serum to reveal true TSH",
      "Excess Vitamin B7 inhibits signal emission across every immunoassay equally, causing both TSH and Free T4 to fall falsely low unless treated with heterophile blocking tubes",
    ],
    correctIndex: 1,
    analogyRationale:
      "Picture a streptavidin-coated magnetic bead like a VIP coat-check rack with magnetic hooks waiting to catch biotin-tagged antibody complexes. When megadose oral **Biotin (Vitamin B7, ≥5–10 mg/day)** floods the serum, millions of tiny free biotin molecules jam every single streptavidin hook first! In a **sandwich assay (TSH, hs-Troponin, PTH)**, the analyte sandwich gets washed down the drain → **falsely LOW signal**! In a **competitive assay (Free T4, Free T3, Cortisol)**, less bound tracer reads as MORE hormone → **falsely HIGH result**! Together (↓TSH + ↑FT4) they perfectly fake Graves hyperthyroidism in a calm patient. Fix: hold biotin for **48–72 hours** and redraw (or rerun on a non-biotin platform)!",
    distractorNotes: [
      "Biotin does NOT alter actual thyroid physiology or TBG binding in vivo—starting methimazole/antithyroid drugs for a pure analytical artifact would induce iatrogenic hypothyroidism!",
      "This is streptavidin-biotin competitive blockade rather than antigen excess (hook effect), and routine dilution does not safely resolve biotin interference on competitive Free T4 assays.",
      "Because TSH uses a sandwich format (signal proportional to analyte) while Free T4 uses a competitive format (signal inversely proportional to analyte), biotin pushes them in OPPOSITE directions—and heterophile blocking tubes do not remove biotin.",
    ],
    sourceCitation:
      "Health Canada / FDA Biotin Immunoassay Safety Alert (2026) & CSCC Thyroid Testing Guidance · CAMLPR 2025 DACUM Clinical Chemistry (ER)",
    is2026Update: true,
    canadaUpdateNote:
      "High-dose biotin (≥5–10 mg/day) interference on streptavidin-biotin immunoassays causes falsely LOW sandwich analytes (TSH, troponin, PTH) and falsely HIGH competitive analytes (FT4, FT3, cortisol). Hold biotin 48–72 h before retesting or switch to a biotin-resistant assay.",
    difficulty: "case",
  },
  {
    id: "cap-13",
    discipline: "chemistry",
    moduleId: "cc-8",
    dacumDomain: "SC",
    dacumCode: "CC-SC",
    stem: "A 42-year-old patient with progressive bronze skin hyperpigmentation, orthostatic hypotension, Na⁺ = 123 mmol/L, and K⁺ = 6.2 mmol/L has an 08:00 serum cortisol of 74 nmol/L that rises only to 168 nmol/L 60 minutes after 250 µg cosyntropin (normal stimulated response >500 nmol/L). The endocrinologist orders a plasma ACTH to confirm primary adrenal insufficiency (Addison disease) while another clinic patient is booked for first-line Cushing syndrome screening. Which specimen collection and screening protocols are exact?",
    options: [
      "Draw ACTH in pre-chilled plastic EDTA on ice slurry with cold spin; screen Cushing via 1 mg DST, late-night salivary cortisol, or 24h UFC",
      "Collect ACTH in a warm glass red-top serum tube left at 22°C for 60 minutes to clot fully; screen Cushing with a single random afternoon serum cortisol draw",
      "Collect ACTH in sodium fluoride/potassium oxalate grey-top tubes at room temperature; screen Cushing exclusively with a 250 µg cosyntropin stimulation test",
      "Collect ACTH in a lithium-heparin gel tube transported at 37°C; confirm Addison disease only if ACTH falls below reference limits with elevated aldosterone",
    ],
    correctIndex: 0,
    analogyRationale:
      "Think of plasma **ACTH** like an ice sculpture that hates glass: leave it warm and plasma proteases chew it up within minutes, and put it in a glass tube and ACTH sticks straight to the glass walls—causing a bogus low result! Always draw ACTH into a **pre-chilled plastic K₂EDTA tube immediately placed on an ice slurry**, spin refrigerated, and freeze plasma promptly (in primary Addison disease, the pituitary screams loudly so ACTH is sky-high—causing bronze hyperpigmentation via co-secreted MSH!). Meanwhile, never screen **Cushing syndrome** with a random daytime cortisol (normal circadian spikes ruin specificity); use **1 mg overnight low-dose DST** (normal AM cortisol <50 nmol/L), **late-night salivary cortisol**, or **24-hour urinary free cortisol**!",
    distractorNotes: [
      "ACTH degrades rapidly at room temperature and adsorbs to glass surfaces; random daytime cortisol has poor specificity for Cushing syndrome due to pulsatile circadian rhythm and stress.",
      "Grey-top NaF/oxalate is for glycolysis inhibition (glucose/lactate), not chilled peptide hormones like ACTH, and cosyntropin stimulation diagnoses adrenal insufficiency (Addison)—NOT Cushing excess.",
      "Transporting ACTH at 37°C destroys the peptide almost completely, and primary Addison disease produces markedly ELEVATED ACTH with low (not elevated) aldosterone.",
    ],
    sourceCitation:
      "Bishop Clinical Chemistry 9th Ed. (Adrenal Endocrinology) & Endocrine Society Clinical Guidelines · CAMLPR 2025 DACUM Clinical Chemistry (SC)",
    difficulty: "case",
  },
  {
    id: "cap-14",
    discipline: "chemistry",
    moduleId: "cc-8",
    dacumDomain: "PT",
    dacumCode: "CC-PT",
    stem: "A malnourished surgical ICU patient has Total Serum Calcium = 1.94 mmol/L (ref 2.15–2.55 mmol/L) and Serum Albumin = 20 g/L (ref 35–50 g/L). To confirm true active calcium status, an ionized calcium (Ca²⁺) specimen is also collected in balanced heparin, but the phlebotomist leaves the cap popped open on the counter for 45 minutes before analysis. What is the Canadian SI albumin-corrected calcium, and how does leaving the ionized Ca²⁺ tube uncapped alter its result?",
    options: [
      "Corrected Ca = 1.54 mmol/L (severe hypocalcemia); uncapping lets CO₂ escape, dropping pH and falsely INCREASING ionized Ca²⁺",
      "Corrected Ca = 2.14 mmol/L (borderline low); uncapping absorbs atmospheric O₂, which oxidizes albumin and has no measurable effect on ionized Ca²⁺",
      "Corrected Ca = 2.34 mmol/L (normocalcemic); uncapping lets CO₂ escape, raising pH (alkalosis) so albumin binds more Ca²⁺ and falsely DECREASES ionized Ca²⁺",
      "Corrected Ca = 2.74 mmol/L (hypercalcemic); uncapping evaporates plasma water by 40%, falsely INCREASING both albumin-bound and ionized Ca²⁺",
    ],
    correctIndex: 2,
    analogyRationale:
      "Master the clean Canadian SI formula: **Corrected Ca = Measured Ca + 0.02 × (40 − Albumin in g/L)**. Plug in the numbers: `1.94 + 0.02 × (40 − 20) = 1.94 + 0.40 = 2.34 mmol/L`—smack in the middle of normal (2.15–2.55 mmol/L)! Why? About 40% of total calcium rides piggyback on albumin, so low albumin drags total calcium down without lowering active ionized Ca²⁺. Now watch the **pH-Ionized Ca²⁺ seesaw**: uncapping a heparinized blood gas/ionized Ca tube lets dissolved CO₂ fizz out like a flat soda → sample pH climbs (alkalosis) → H⁺ ions jump off albumin's negative binding sites → free Ca²⁺ rushes into those empty albumin seats → **falsely LOW ionized Ca²⁺**! Always collect ionized Ca²⁺ strictly anaerobically!",
    distractorNotes: [
      "Subtracting 0.02 × (40 − Alb) reverses the sign (yielding 1.54 mmol/L), and losing CO₂ raises pH (alkalosis)—never drops it—which decreases rather than increases free ionized Ca²⁺.",
      "Applying 0.01 instead of 0.02 under-corrects calcium, and ionized Ca²⁺ is exquisitely sensitive to CO₂-driven pH shifts (roughly −0.05 mmol/L per +0.1 pH increase).",
      "Using 0.04 over-corrects total calcium into false hypercalcemia, and 45 minutes of uncapping primarily causes CO₂ loss (alkalosis → ↓ionized Ca²⁺), not 40% volume evaporation.",
    ],
    sourceCitation:
      "Tietz Fundamentals of Clinical Chemistry 8th Ed. (Calcium Homeostasis) & Canadian SI Reference Calculations · CAMLPR 2025 DACUM Clinical Chemistry (PT)",
    difficulty: "applied",
  },
  {
    id: "cap-15",
    discipline: "chemistry",
    moduleId: "cc-8",
    dacumDomain: "SF",
    dacumCode: "CC-SF",
    stem: "An asymptomatic outpatient on stable lithium carbonate therapy for bipolar disorder has a morning lithium level analyzed from a green-top lithium-heparin plasma tube, yielding a critical value of 4.9 mmol/L (therapeutic 0.6–1.2 mmol/L; toxic >1.5 mmol/L). On the same bench, an ICU nurse asks when to draw a steady-state vancomycin trough (target 15–20 mg/L). What is the critical patient-safety action for the lithium sample, and when must the vancomycin trough be drawn?",
    options: [
      "Immediately telephone 4.9 mmol/L as a critical toxicity alert to start urgent hemodialysis; draw the vancomycin trough 60 minutes after IV infusion ends",
      "Subtract 1.0 mmol/L from the lithium-heparin value to adjust for anticoagulant carryover; draw the vancomycin trough immediately after the very first dose",
      "Centrifuge the lithium-heparin tube a second time to pellet residual heparin salt; draw the vancomycin trough midway between scheduled doses",
      "Reject the lithium-heparin tube and recollect plain serum or sodium-heparin to prevent harm; draw vancomycin trough pre-dose at steady state",
    ],
    correctIndex: 3,
    analogyRationale:
      "Drawing a **lithium** therapeutic drug level in a **lithium-heparin** green-top tube is like trying to weigh a handful of table salt inside a jar already coated with salt—the tube's own lithium-heparin anticoagulant dumps huge exogenous Li⁺ straight into the plasma, fabricating a fake 'lethal' 4.9 mmol/L result! Releasing that artifact could trigger emergency hemodialysis or abrupt cessation of essential psychiatric therapy. Reject immediately and recollect in a **plain red-top serum or sodium-heparin tube**! Meanwhile, TDM **trough** levels measure the lowest drug concentration right before the next dose (~30 min pre-dose) once **steady state** is achieved (after 4–5 elimination half-lives)!",
    distractorNotes: [
      "Calling a spurious lithium-heparin artifact as critical toxicity endangers the patient with unnecessary invasive hemodialysis; drawing 60 minutes post-infusion measures a PEAK, not a trough.",
      "Anticoagulant lithium contamination is unpredictable and cannot be corrected by subtracting an arbitrary constant; drawing after a single first dose misses steady state (4–5 half-lives).",
      "Dissolved lithium-heparin ions cannot be centrifuged out of plasma, and a mid-interval draw yields neither a valid trough nor a validated peak.",
    ],
    sourceCitation:
      "Bishop Clinical Chemistry 9th Ed. (Therapeutic Drug Monitoring) & CLSI GP41 Specimen Collection · CAMLPR 2025 DACUM Clinical Chemistry (SF)",
    difficulty: "applied",
  },
  {
    id: "cap-16",
    discipline: "chemistry",
    moduleId: "cc-8",
    dacumDomain: "RC",
    dacumCode: "CC-RC",
    stem: "An unresponsive 51-year-old found in a residential garage presents with: Na⁺ = 142 mmol/L, Cl⁻ = 101 mmol/L, HCO₃⁻ = 9 mmol/L, Glucose = 6.0 mmol/L, Urea = 6.0 mmol/L, serum ethanol <2 mmol/L, and freezing-point Measured Serum Osmolality = 348 mmol/kg. Urine microscopy reveals abundant needle- and envelope-shaped calcium oxalate crystals. Calculate the Anion Gap and Osmolal Gap, identify the likely toxin, and explain why freezing-point osmometry is essential.",
    options: [
      "AG = 18 mmol/L, Osmolal Gap = 6 mmol/kg → Salicylate overdose; vapor-pressure osmometry is preferred because it concentrates volatile organic acids accurately",
      "AG = 32 mmol/L, Osmolal Gap = 52 mmol/kg → Ethylene glycol poisoning; notify ED STAT for fomepizole/dialysis, as vapor-pressure osmometers miss volatile alcohols",
      "AG = 32 mmol/L, Osmolal Gap = 52 mmol/kg → Isopropanol ingestion; notify ED STAT, though isopropanol produces high anion gap acidosis with calcium oxalate crystals",
      "AG = 20 mmol/L, Osmolal Gap = 24 mmol/kg → Diabetic ketoacidosis; freezing-point osmometry is invalid whenever glucose exceeds 5.5 mmol/L",
    ],
    correctIndex: 1,
    analogyRationale:
      "Let's run the Canadian SI toxicology math cleanly! First, **Anion Gap** = `Na⁺ − (Cl⁻ + HCO₃⁻) = 142 − (101 + 9) = 32 mmol/L` (massive high-AG metabolic acidosis!). Second, **Calculated Osmolality** in Canadian SI is wonderfully clean (NO division factors needed!): `2(Na⁺) + Glucose + Urea = 2(142) + 6.0 + 6.0 = 296 mmol/kg`. Subtract from Measured Osmolality: **Osmolal Gap** = `348 − 296 = 52 mmol/kg` (normal <10 mmol/kg)! A huge **Osmolal Gap + High AG Metabolic Acidosis + negative ethanol + urinary calcium oxalate crystals** screams **ethylene glycol (antifreeze) poisoning**—a lethal emergency requiring STAT critical call for **fomepizole** (alcohol dehydrogenase blocker)! And remember: ALWAYS use **freezing-point depression osmometry**, because vapor-pressure (dew-point) osmometers let volatile alcohols evaporate and completely miss toxic alcohols!",
    distractorNotes: [
      "This miscalculates both AG (142 − 110 = 32, not 18) and Osmolal Gap (348 − 296 = 52, not 6); moreover, vapor-pressure osmometers fail to detect volatile toxic alcohols.",
      "Isopropanol raises the Osmolal Gap and produces acetone ketonemia/ketonuria WITHOUT high anion gap metabolic acidosis and WITHOUT calcium oxalate crystals.",
      "Glucose of 6.0 mmol/L is normal (ruling out DKA), and freezing-point depression osmometry works accurately across all glucose concentrations.",
    ],
    sourceCitation:
      "Tietz Fundamentals of Clinical Chemistry 8th Ed. (Toxicology & Osmometry) & Canadian Poison Control Guidelines · CAMLPR 2025 DACUM Clinical Chemistry (RC)",
    difficulty: "case",
  },
  {
    id: "cap-17",
    discipline: "chemistry",
    moduleId: "cc-8",
    dacumDomain: "PR",
    dacumCode: "CC-PR",
    stem: "A 17-year-old arrives in the emergency department exactly 4 hours after an intentional acute acetaminophen ingestion. Stat serum acetaminophen measures 1,340 µmol/L (Canadian SI Rumack-Matthew 4-hour treatment threshold = 1,000 µmol/L). What biochemical pathway drives hepatotoxicity, what is the specific antidote, and what is the MLT's immediate professional communication duty?",
    options: [
      "Direct acetaminophen precipitation blocks bile canaliculi; administer fomepizole immediately and upload the result to the LIS for routine physician sign-off next morning",
      "Metabolism generates formic acid causing retinal and hepatic necrosis; administer ethanol infusion and inform the patient's parents directly by telephone",
      "CYP2E1 generates toxic NAPQI that depletes hepatic glutathione; urgent N-acetylcysteine (NAC) is needed, so phone the STAT critical value to the ED physician with verbal read-back",
      "Sulfation overload causes methemoglobinemia without liver damage; administer methylene blue and wait for a 12-hour repeat acetaminophen level before notifying the ED",
    ],
    correctIndex: 2,
    analogyRationale:
      "At therapeutic doses, the liver cleanly disposes of acetaminophen via harmless glucuronidation and sulfation. In an acute overdose, those safe exit lanes jam shut—forcing acetaminophen down the CYP2E1 side street, which pumps out toxic **NAPQI**! Once hepatic **glutathione** (the body's sponge) runs out, NAPQI shreds liver cells into fulminant hepatic necrosis. Because `1,340 µmol/L` at 4 hours sits well above the Canadian SI Rumack-Matthew **1,000 µmol/L** treatment line, the patient needs urgent **N-acetylcysteine (NAC)** (which replenishes glutathione!). Under CAMLPR PR standards, immediately telephone this critical value to the ordering/ED physician with documented **closed-loop verbal read-back**—never disclose confidential results directly to family members!",
    distractorNotes: [
      "Fomepizole treats toxic alcohols (methanol/ethylene glycol), not acetaminophen, and delaying a critical overdose value until morning violates mandatory critical-value escalation protocols.",
      "Formic acid causes methanol toxicity (treated with fomepizole), and Canadian privacy laws (PHIPA/PIPEDA) prohibit technologists from releasing results directly to relatives.",
      "Methylene blue treats methemoglobinemia, and waiting 12 hours forfeits the optimal <8-hour window in which NAC provides near-complete hepatoprotection.",
    ],
    sourceCitation:
      "Canadian SI Rumack-Matthew Acetaminophen Nomogram, Bishop Clinical Chemistry 9th Ed. (Toxicology) & CAMLPR 2025 DACUM Clinical Chemistry (PR)",
    difficulty: "case",
  },
  {
    id: "cap-18",
    discipline: "chemistry",
    moduleId: "cc-8",
    dacumDomain: "QA",
    dacumCode: "CC-QA",
    stem: "A 29-year-old woman with pelvic ultrasound findings of a complete hydatidiform mole and a strongly positive qualitative urine hCG has quantitative serum total β-hCG measured on a one-step non-competitive sandwich immunoassay. The instrument prints a surprisingly low result of 165 IU/L with no error flag. Suspecting an analytical artifact, the MLT performs a 1:100 dilution in assay diluent—the diluted sample reads 6,850 IU/L (final multiplied value = 685,000 IU/L). What analytical phenomenon occurred?",
    options: [
      "Heterophile human anti-mouse antibody (HAMA) bridging created a false elevation after dilution by cross-linking solid-phase and tracer antibodies",
      "Substrate depletion exhausted the chemiluminescent acridinium ester during wash steps, which only occurs when urinary hCG exceeds serum hCG",
      "Matrix interference from serum proteins inhibited antibody affinity in undiluted plasma, a limitation exclusive to competitive radioimmunoassays",
      "High-dose hook effect occurred because massive excess β-hCG saturated capture and signal antibodies separately, preventing sandwich formation until 1:100 dilution",
    ],
    correctIndex: 3,
    analogyRationale:
      "Picture a sandwich immunoassay like a tug-of-war rope where one person (β-hCG) must grab BOTH the capture antibody on the wall AND the glowing signal antibody at the same time to form a complete 'sandwich'. When choriocarcinoma or a molar pregnancy floods serum with **685,000 IU/L** of hCG, millions of excess hCG molecules mob the capture wall alone while separate excess hCG molecules mob the glowing labels alone—so almost NO double-handed sandwiches form, and the signal plunges falsely down to 165 IU/L (**high-dose hook effect**)! Diluting 1:100 clears the crowd so sandwiches snap back together and reveal the sky-high true value (also famous with **prolactin** and **PSA**!).",
    distractorNotes: [
      "HAMA bridging causes false ELEVATION in undiluted serum (NOT false suppression) and usually fails to show linear recovery—here the undiluted sample was falsely LOW and dilution unmasked huge true β-hCG.",
      "Substrate depletion affects kinetic enzyme assays (like ALT/AST), not one-step sandwich immunoassays where wash steps remove unbound excess antigen.",
      "The high-dose hook effect is a hallmark of one-step non-competitive SANDWICH immunoassays (not competitive RIAs) and is driven by massive antigen excess, not generic serum protein inhibition.",
    ],
    sourceCitation:
      "Tietz Fundamentals of Clinical Chemistry 8th Ed. (Immunoassay Interferences & Tumor Markers) · CAMLPR 2025 DACUM Clinical Chemistry (QA)",
    difficulty: "applied",
  },
  {
    id: "cap-19",
    discipline: "chemistry",
    moduleId: "cc-2",
    dacumDomain: "ER",
    dacumCode: "CC-ER",
    stem: "During morning chemistry start-up on an indirect ISE electrolyte module, Level 1 sodium QC plots at +2.4 SD and Level 2 sodium QC plots at +2.3 SD on the same Levey-Jennings run (previous 5 days were tightly centered near 0 SD). Chloride and potassium QC pass within ±0.5 SD. Applying Westgard multirules, how should the MLT classify this error and troubleshoot the channel?",
    options: [
      "1₂s warning only representing acceptable random drift; release routine patient electrolytes while ordering a new lot of QC material for tomorrow",
      "2₂s systematic error violation across both levels; hold patient results, inspect/recalibrate Na⁺ ISE slope, and verify passing QC before reporting",
      "R₄s random error violation caused by a sample probe bubble; immediately repeat the exact same QC vials without inspection and release patients if one level drops below +2 SD",
      "10x trend rule violation triggered by potassium carryover; replace the chloride reference bridge and subtract 2.3 SD from all patient sodium results",
    ],
    correctIndex: 1,
    analogyRationale:
      "Look closely at the Levey-Jennings target: BOTH Level 1 (+2.4 SD) and Level 2 (+2.3 SD) jumped past +2 SD in the **exact same direction** on the same run—that is a textbook **2₂s Westgard rejection rule** signaling **systematic error** (a calibration shift, degraded Na⁺ glass ionophore membrane, or wrong calibrator lot pushing EVERY result upward!). Never 're-run QC until it passes' or release biased sodium values; halt patient reporting on the Na⁺ channel, inspect electrode conditioning/calibrators, recalibrate the ISE slope, verify acceptable QC on both levels, and review any recently run samples if needed!",
    distractorNotes: [
      "A single control exceeding ±2 SD is a 1₂s warning, but TWO consecutive/simultaneous controls exceeding +2 SD in the same direction triggers the mandatory 2₂s rejection rule.",
      "R₄s requires two controls in the same run to differ by ≥4 SD in OPPOSITE directions (e.g., +2.2 SD and −2.1 SD), representing random error—and blindly repeating QC until it passes violates QA standards.",
      "The 10x rule requires 10 consecutive points on one side of the mean, and manually subtracting an arbitrary SD offset from patient results is strictly forbidden.",
    ],
    sourceCitation:
      "Westgard QC Multirules & Bishop Clinical Chemistry 9th Ed. (Quality Management & ISE) · CAMLPR 2025 DACUM Clinical Chemistry (ER)",
    difficulty: "applied",
  },
  {
    id: "cap-20",
    discipline: "chemistry",
    moduleId: "cc-1",
    dacumDomain: "SF",
    dacumCode: "CC-SF",
    stem: "An ambulatory clinic serum chemistry specimen (H-index normal, no visible hemolysis) produces startling results: K⁺ = 9.6 mmol/L (ref 3.5–5.0), Total Ca = 0.58 mmol/L (ref 2.15–2.55), Mg²⁺ = 0.24 mmol/L (ref 0.70–1.05), and ALP = 14 U/L (ref 40–130). The patient is sitting comfortably in the waiting room with a normal ECG. What pre-analytical catastrophe occurred, and why is catching it vital to patient safety?",
    options: [
      "K₂EDTA contamination from wrong order of draw or tube pour-over added K⁺ and chelated divalent Ca²⁺/Mg²⁺/Zn²⁺ (inhibiting ALP); reject and recollect to prevent lethal hyperkalemia therapy",
      "Prolonged tourniquet stasis >3 minutes caused selective potassium efflux and calcium precipitation; apply a delta-check correction and release the K⁺ with a phlebotomy comment",
      "Delayed serum separation on the clot for 4 hours caused glycolytic potassium release and calcium consumption by leukocytes; verify using an arterial blood gas only",
      "Patient pseudohyperkalemia from severe thrombocytosis elevated K⁺ while low serum albumin depressed total calcium; release all four values after calculating corrected calcium",
    ],
    correctIndex: 0,
    analogyRationale:
      "Spot the unmistakable chemical fingerprint of **K₂EDTA (lavender-top) contamination**: K₂EDTA is loaded with potassium salts (rocketing **K⁺ to 9.6 mmol/L!**) AND acts like a molecular Pac-Man chomping every divalent metal ion in sight—crashing **Ca²⁺ (0.58 mmol/L)**, **Mg²⁺ (0.24 mmol/L)**, and **Zn²⁺-dependent ALP (14 U/L)** all at once! Either the collector drew lavender before serum/heparin (violating CLSI Order of Draw: Blood Culture → Citrate → Serum → Heparin → EDTA → NaF/Oxalate) or poured EDTA blood into a short serum tube. Catching this signature BEFORE releasing it prevents emergency doctors from administering dangerous insulin/dextrose or IV calcium for a completely fake crisis!",
    distractorNotes: [
      "Prolonged tourniquet stasis mildly elevates protein-bound calcium (not crashes it to 0.58 mmol/L) and never drops Mg²⁺ and ALP simultaneously; you must never 'correct' contaminated chemistry specimens.",
      "Delayed separation elevates K⁺ mildly and lowers glucose, but it does NOT chelate calcium to 0.58 mmol/L, magnesium to 0.24 mmol/L, or wipe out alkaline phosphatase.",
      "Thrombocytosis causes pseudohyperkalemia ONLY in serum without affecting Ca²⁺, Mg²⁺, or ALP—releasing a fake K⁺ of 9.6 mmol/L is an immediate patient-safety hazard.",
    ],
    sourceCitation:
      "CLSI GP41 Order of Draw, Bishop Clinical Chemistry 9th Ed. (Pre-analytical Safety) & CAMLPR 2025 DACUM Clinical Chemistry (SF)",
    difficulty: "foundational",
  },
  // =========================================================================
  // HEMATOLOGY & HEMOSTASIS — Capstone Bank (cap-21 to cap-40)
  // Modules: hm-5(3), hm-6(3), hm-7(5), hm-8(6), hm-3(1), hm-2(1), hm-6(1) -> hm-5(3), hm-6(4), hm-7(5), hm-8(6), hm-3(1), hm-2(1)
  // Domains: SC(2), PT(3), EI(3), RC(3), ER(2), SF(2), PR(2), QA(3)
  // Correct Indices: 0(5), 1(5), 2(5), 3(5)
  // =========================================================================
  {
    id: "cap-21",
    discipline: "hematology",
    moduleId: "hm-5",
    dacumDomain: "EI",
    dacumCode: "HM-EI",
    stem: "Two hospitalized adults present with marked neutrophilic leukocytosis. Patient A (pneumonia with septic shock) has WBC = 58.0 ×10⁹/L, bands and metamyelocytes showing heavy toxic granulation, Döhle bodies, and cytoplasmic vacuolation, basophils 0.4%, normal platelets, and markedly elevated LAP score. Patient B (asymptomatic splenomegaly) has WBC = 124.0 ×10⁹/L, a prominent myelocyte bulge, basophils 6.5%, eosinophils 5%, minimal toxic changes, and markedly decreased LAP score. How do these findings differentiate the two disorders?",
    options: [
      "Patient A has a benign reactive leukemoid reaction (sepsis-driven), whereas Patient B has Chronic Myeloid Leukemia (CML) confirmed by t(9;22) BCR::ABL1",
      "Patient A has acute promyelocytic leukemia (hypergranular granules), whereas Patient B has a benign eosinophilic leukemoid reaction to parasitic infection",
      "Patient A has CML in accelerated phase (high LAP), whereas Patient B has a septic leukemoid reaction characterized by absolute basophilia and low LAP",
      "Both patients have Chronic Myeloid Leukemia differing only by bone marrow blast percentage, so BCR::ABL1 testing is unnecessary in Patient B",
    ],
    correctIndex: 0,
    analogyRationale:
      "Compare a **Leukemoid Reaction** to a city calling out every veteran firefighter in full smoky turnout gear during a massive five-alarm blaze: the WBC climbs past 50 ×10⁹/L, neutrophils look battle-worn (heavy **toxic granulation, Döhle bodies, cytoplasmic vacuoles**), their internal enzyme engine (**LAP score**) roars HIGH, and basophils stay normal. Now compare **CML** to an automated factory stuck in overdrive due to the **t(9;22) *BCR::ABL1*** Philadelphia chromosome switch: the conveyor belt floods blood with ALL myeloid stages (classic **myelocyte bulge**), **absolute basophilia + eosinophilia**, clean non-toxic cytoplasm, and a bottomed-out **LOW LAP score**!",
    distractorNotes: [
      "APL features abnormal promyelocytes with Auer rods/faggot cells and pancytopenia/DIC—not mature segmented neutrophils with toxic granulation and high LAP—while Patient B's basophilia/myelocyte bulge is classic CML.",
      "This inverts both the LAP score and basophilia hallmark: CML has LOW LAP and absolute basophilia, whereas benign leukemoid reactions show HIGH LAP and normal basophils.",
      "BCR::ABL1 molecular/FISH confirmation is mandatory to diagnose CML under WHO 2022, and Patient A's infectious presentation with toxic changes and elevated LAP represents a reactive non-clonal process.",
    ],
    sourceCitation:
      "Rodak's Hematology 6th Ed. (Nonmalignant Leukocytes & CML) & WHO 2022 Classification · CAMLPR 2025 DACUM Hematology (EI)",
    difficulty: "case",
  },
  {
    id: "cap-22",
    discipline: "hematology",
    moduleId: "hm-5",
    dacumDomain: "PT",
    dacumCode: "HM-PT",
    stem: "Synovial fluid from an acutely swollen, erythematous first metatarsophalangeal joint is examined under compensated polarized light microscopy using a first-order red compensator plate. Numerous intracellular and extracellular needle-shaped crystals appear bright YELLOW when oriented parallel to the slow axis of the compensator and bright BLUE when rotated perpendicular to the slow axis. What crystal is present, and how does it contrast with pseudogout crystals?",
    options: [
      "Calcium pyrophosphate dihydrate (CPPD, gout): weak negative birefringence, whereas pseudogout shows rhomboid crystals that are yellow when parallel",
      "Cholesterol monohydrate (septic arthritis): strong positive birefringence, whereas pseudogout shows needle-shaped crystals that are non-birefringent",
      "Monosodium urate (MSU, gout): strong negative birefringence (yellow parallel); CPPD (pseudogout) forms rhomboid weakly positive (blue parallel) crystals",
      "Calcium oxalate dihydrate (pseudogout): strong negative birefringence, whereas MSU gout forms notched rectangular plates that stay colorless under red compensation",
    ],
    correctIndex: 2,
    analogyRationale:
      "Lock in the foolproof Canadian bench mnemonic for polarized synovial crystals: **'MSU = Needle, Negative, Yellow when Parallel (N-N-Y!)'** and **'CPPD = Boxy/Rhomboid, Positive, Blue when Parallel (P-B!)'**! Think of an angry gout needle stabbing right through a neutrophil—it glows fierce **bright yellow parallel** to the slow vibration axis (strong negative birefringence). By contrast, pseudogout (**CPPD**) looks like tiny pale blue bricks/rhomboids that glow **weakly blue parallel** (weak positive birefringence) and turn yellow perpendicular! Always examine synovial fluid in **sodium heparin or liquid EDTA** (NEVER powdered oxalate/lithium heparin crystals that mimic artifacts!).",
    distractorNotes: [
      "CPPD causes pseudogout (not gout) and exhibits weak POSITIVE birefringence (blue parallel, yellow perpendicular)—not strong negative birefringence.",
      "Cholesterol crystals form flat notched plates in chronic effusions (not sharp needles in acute podagra), and CPPD pseudogout crystals are weakly birefringent, not non-birefringent.",
      "Calcium oxalate forms envelope/pyramid crystals primarily in urine or dialysis effusions, whereas notched flat plates are cholesterol—not MSU.",
    ],
    sourceCitation:
      "Strasinger & Di Lorenzo Urinalysis and Body Fluids 7th Ed. (Synovial Fluid Crystals) & MediaLab · CAMLPR 2025 DACUM Hematology (PT)",
    difficulty: "case",
  },
  {
    id: "cap-23",
    discipline: "hematology",
    moduleId: "hm-5",
    dacumDomain: "SC",
    dacumCode: "HM-SC",
    stem: "A lumbar puncture produces three sequentially numbered cerebrospinal fluid (CSF) tubes sent to the core laboratory. Tube 1 appears visibly bloody (RBC = 42,000 ×10⁶/L), while Tube 3 shows RBC = 41,500 ×10⁶/L; after prompt centrifugation of Tube 3, the supernatant is distinctly pale yellow-orange (xanthochromic), and cytospin shows macrophages containing engulfed RBCs. Which tube belongs in Hematology for cell counts, and what do these findings prove?",
    options: [
      "Route Tube 1 to Hematology for cell counts; uniform RBC counts with xanthochromia prove a benign traumatic lumbar puncture artifact",
      "Route Tube 2 to Hematology for cell counts; erythrophagocytosis confirms fresh peripheral blood contamination introduced by the spinal needle",
      "Route Tube 3 to Chemistry and Tube 1 to Microbiology; yellow supernatant is always caused solely by elevated CSF glucose above 4.0 mmol/L",
      "Route Tube 3 to Hematology; uniform RBCs, xanthochromia, and erythrophagocytosis confirm true subarachnoid hemorrhage",
    ],
    correctIndex: 3,
    analogyRationale:
      "Think of a 3-tube lumbar puncture like rinsing a garden hose: Tube 1 flushes out initial skin cells and tiny needle-nick blood (**Tube 1 → Chemistry/Immunology**), Tube 2 stays sterile for culture (**Tube 2 → Microbiology**), and **Tube 3 → Hematology** (least contaminated for accurate cell counts, with Tube 4 if collected for specialty studies!). Now spot the critical **Traumatic Tap vs. True Subarachnoid Hemorrhage (SAH)** clues: a traumatic nick clears dramatically from Tube 1 → Tube 3, forms clots, and spins down crystal CLEAR. In true **SAH**, blood has been sitting inside the CSF space for hours—so RBC counts stay uniformly high across Tubes 1–3, RBC lysis turns the supernatant yellow-pink (**xanthochromia**), and macrophages eat red cells (**erythrophagocytosis**)!",
    distractorNotes: [
      "Tube 1 has the highest risk of traumatic blood/skin contamination and belongs to Chemistry/Immunology; uniform bloody tubes plus xanthochromia prove true hemorrhage, not a traumatic tap.",
      "Tube 2 is reserved for sterile Microbiology cultures, and erythrophagocytosis takes hours in vivo—it is NOT caused by fresh needle trauma during collection.",
      "Elevated CSF glucose is completely colorless and never causes xanthochromia (which arises from oxyhemoglobin, bilirubin, or very high protein/carotenoids).",
    ],
    sourceCitation:
      "Strasinger & Di Lorenzo Urinalysis and Body Fluids 7th Ed. (CSF Analysis) & Rodak's Hematology 6th Ed. · CAMLPR 2025 DACUM Hematology (SC)",
    difficulty: "applied",
  },
  {
    id: "cap-24",
    discipline: "hematology",
    moduleId: "hm-6",
    dacumDomain: "RC",
    dacumCode: "HM-RC",
    stem: "A 37-year-old presents with sudden gingival oozing, widespread ecchymoses, Hb = 89 g/L, WBC = 2.4 ×10⁹/L, PLT = 19 ×10⁹/L, Fibrinogen = 0.62 g/L, and D-dimer = 16.4 mg/L FEU. Bone marrow aspirate reveals 15% abnormal hypergranular promyelocytes packed with bundles of Auer rods ('faggot cells') and strong MPO positivity; STAT FISH confirms t(15;17)(q24.1;q21.2) PML::RARA. Under WHO 2022 (5th Edition), how is this classified and escalated?",
    options: [
      "Classify as Myelodysplastic Neoplasm with Increased Blasts (MDS-IB2) because marrow blasts are <20%; defer urgent treatment until blasts exceed 20%",
      "Classify as Acute Promyelocytic Leukemia (APL) with PML::RARA (WHO 2022 defines AML regardless of <20% blast threshold); escalate STAT critical call for immediate ATRA therapy",
      "Classify as Chronic Myelomonocytic Leukemia (CMML) with reactive DIC; schedule routine outpatient hematology follow-up and transfuse vitamin K only",
      "Classify as Acute Lymphoblastic Leukemia (ALL) because faggot cells are lymphoid granules; hold ATRA until a 14-day conventional karyotype is finalized",
    ],
    correctIndex: 1,
    analogyRationale:
      "Never let a '<20% blast count' trick you when a defining genetic translocation is present! Under **WHO 2022 (5th Edition)**, Acute Myeloid Leukemia with defining genetic abnormalities—including **APL with t(15;17) *PML::RARA***, *RUNX1::RUNX1T1*, *CBFB::MYH11*, and *NPM1*—is diagnosed **regardless of the 20% blast cutoff** (note: in APL, abnormal promyelocytes are counted as blast equivalents anyway!). Even more urgently, those hypergranular promyelocytes release procoagulant tissue factor and annexin II that spark explosive, fatal **hemorrhagic DIC**. The moment an MLT spots **faggot cells** (bundles of Auer rods looking like firewood) with coagulopathy, it is an immediate **STAT critical escalation** so the clinician starts life-saving **ATRA (all-trans retinoic acid)** immediately!",
    distractorNotes: [
      "WHO 2022 explicitly eliminates the strict ≥20% blast threshold for AML with defining genetic abnormalities such as PML::RARA; waiting for blasts to hit 20% risks lethal intracranial hemorrhage.",
      "CMML requires persistent monocytosis (≥0.5 ×10⁹/L and ≥10% monocytes) without PML::RARA or Auer-rod faggot cells, and vitamin K does not halt APL-driven DIC.",
      "Auer rods and faggot cells are crystallized MPO-positive primary myeloid granules—NEVER lymphoid—and delaying ATRA 14 days for karyotyping is catastrophic.",
    ],
    sourceCitation:
      "WHO Classification of Haematolymphoid Tumours 5th Ed. (2022) & Rodak's Hematology 6th Ed. (APL Emergency) · CAMLPR 2025 DACUM Hematology (RC)",
    is2026Update: true,
    canadaUpdateNote:
      "WHO 2022 5th Edition eliminates the rigid 20% blast threshold for AML with defining genetic abnormalities (including APL with PML::RARA, RUNX1::RUNX1T1, CBFB::MYH11, KMT2A, NPM1); APL with DIC remains a top Canadian STAT morphology critical emergency.",
    difficulty: "case",
  },
  {
    id: "cap-25",
    discipline: "hematology",
    moduleId: "hm-6",
    dacumDomain: "ER",
    dacumCode: "HM-ER",
    stem: "A 74-year-old asymptomatic patient has a CBC showing Hb = 132 g/L, PLT = 188 ×10⁹/L, and WBC = 92.0 ×10⁹/L with an automated lymphocyte count of 84.5 ×10⁹/L. On routine Wright-Giemsa wedge smear review, mature small lymphocytes with clumped 'soccer-ball' chromatin predominate, but 48% of all leukocytes appear as crushed, pale purple smudge (basket) cells, making the manual differential unreliable. What is the correct bench resolution and expected immunophenotype?",
    options: [
      "Mix 1 drop of 22% bovine serum albumin with 4–5 drops of EDTA blood for a fresh smear; expect CD5+, CD19+, CD23+, dim surface Ig",
      "Skip all smudge cells and count only intact segmented neutrophils to normalize the differential; expect CD10+, TdT+, CD34+, CD19+ lymphoblastic markers",
      "Heat the EDTA tube at 37°C for 30 minutes before smearing to dissolve smudge aggregates; expect CD13+, CD33+, CD117+, MPO+ myeloid markers",
      "Vortex the blood vigorously for 60 seconds and make a thicker high-angle wedge smear; expect CD3+, CD4+, CD8+ mature T-cell clonality",
    ],
    correctIndex: 0,
    analogyRationale:
      "Mature **Chronic Lymphocytic Leukemia (CLL)** lymphocytes have notoriously fragile, low-vimentin cell membranes—so dragging a standard glass spreader slide across them pops nearly half like soap bubbles into purple **smudge (basket) cells**! If you ignore those smudge cells while counting 100 intact WBCs, you falsely under-report lymphocytes and over-report neutrophils. Adding **1 drop of 22% bovine serum albumin to 4–5 drops of blood** cushions the fragile membranes like bubble wrap so they survive spreading intact for an accurate differential! Confirm classic CLL by flow cytometry: **CD19⁺, CD20(dim)⁺, CD23⁺, dim surface Ig, and aberrant T-cell marker CD5⁺**!",
    distractorNotes: [
      "Ignoring smudge cells severely biases the differential away from lymphocytes, and CD10+/TdT+/CD34+ characterizes B-ALL lymphoblasts rather than mature CLL.",
      "Warming at 37°C resolves cold agglutinins (RBC clumps)—not mechanical membrane fragility in CLL—and CD13/CD33/CD117/MPO are myeloid/AML markers.",
      "Vortexing and high-angle pressure increase mechanical shear force, rupturing even MORE CLL cells, and CLL is a clonal B-cell neoplasm (CD19+/CD23+/CD5+), not a CD3+/CD4+/CD8+ T-cell malignancy.",
    ],
    sourceCitation:
      "Rodak's Hematology 6th Ed. (Mature Lymphoid Neoplasms & Albumin Smears) & WHO 2022 · CAMLPR 2025 DACUM Hematology (ER)",
    difficulty: "applied",
  },
  {
    id: "cap-26",
    discipline: "hematology",
    moduleId: "hm-6",
    dacumDomain: "EI",
    dacumCode: "HM-EI",
    stem: "Two patients referred for myeloproliferative neoplasm (MPN) investigation both test POSITIVE for the JAK2 V617F mutation and NEGATIVE for BCR::ABL1. Patient 1 has Hb = 196 g/L, Hct = 0.60 L/L, suppressed serum erythropoietin (EPO), and panmyelosis on bone marrow biopsy. Patient 2 has Hb = 96 g/L, massive splenomegaly, a 'dry tap' marrow aspirate due to dense reticulin/collagen fibrosis, abundant teardrop RBCs (dacryocytes), and circulating immature myeloid precursors plus NRBCs (leukoerythroblastic smear). Match both MPNs accurately.",
    options: [
      "Patient 1 = Secondary erythrocytosis from COPD; Patient 2 = Essential Thrombocythemia (ET) with reactive iron deficiency",
      "Patient 1 = Chronic Myeloid Leukemia (CML); Patient 2 = Hairy Cell Leukemia with TRAP-positive circulating villous lymphocytes",
      "Patient 1 = Essential Thrombocythemia (ET); Patient 2 = Acute Megakaryoblastic Leukemia with isolated megakaryocyte hypoplasia",
      "Patient 1 = Polycythemia Vera (PV, low EPO + JAK2 V617F); Patient 2 = Primary Myelofibrosis (PMF, dry tap + dacryocytes + leukoerythroblastic smear)",
    ],
    correctIndex: 3,
    analogyRationale:
      "The **JAK2 V617F** mutation locks the cytokine-receptor gas pedal to the floor across the classic *BCR::ABL1*-negative MPN triad (PV, ET, PMF)! In **Polycythemia Vera (PV)**, >95% carry JAK2 V617F (or exon 12), driving autonomous red cell overproduction (`Hb 196 g/L, Hct 0.60 L/L`) that shuts down kidney **EPO (suppressed/low)**—unlike secondary hypoxia/COPD where EPO is HIGH! In **Primary Myelofibrosis (PMF)**, scar tissue (reticulin/collagen fibrosis) chokes the bone marrow into a **'dry tap'**, forcing RBCs to squeeze out of scarred marrow/extramedullary spleen like toothpaste into classic **teardrop dacryocytes** alongside immature granulocytes + NRBCs (**leukoerythroblastic blood picture**)!",
    distractorNotes: [
      "Secondary erythrocytosis (COPD/smoking/high altitude) has ELEVATED serum EPO and is JAK2-negative, whereas ET presents primarily with persistent marked thrombocytosis (≥450 ×10⁹/L) rather than dry-tap marrow fibrosis.",
      "CML is defined by BCR::ABL1 (negative here), and Hairy Cell Leukemia shows pancytopenia with BRAF V600E and CD11c+/CD25+/CD103+ hairy lymphocytes—not JAK2 V617F leukoerythroblastic PMF.",
      "Patient 1's dominant abnormality is severe erythrocytosis (Hb 196 g/L, Hct 0.60 L/L = PV, not ET), and Patient 2 lacks >20% blasts required for acute megakaryoblastic leukemia.",
    ],
    sourceCitation:
      "WHO 2022 Myeloproliferative Neoplasms & Rodak's Hematology 6th Ed. (MPN Chapter) · CAMLPR 2025 DACUM Hematology (EI)",
    difficulty: "case",
  },
  {
    id: "cap-27",
    discipline: "hematology",
    moduleId: "hm-7",
    dacumDomain: "PT",
    dacumCode: "HM-PT",
    stem: "Light-transmission platelet aggregometry (LTA) is performed on three patients with lifelong mucocutaneous bleeding. Patient 1 has giant platelets, PLT = 82 ×10⁹/L, normal aggregation to ADP/collagen/epinephrine, and ABSENT ristocetin aggregation that DOES NOT correct with normal plasma. Patient 2 has normal platelet size/count, ABSENT aggregation to ADP/collagen/epinephrine/arachidonic acid, and NORMAL ristocetin agglutination. Patient 3 has mild thrombocytopenia and markedly INCREASED aggregation to low-dose ristocetin (LD-RIPA). Identify all three disorders.",
    options: [
      "Patient 1 = Glanzmann thrombasthenia (GpIIb/IIIa); Patient 2 = Bernard-Soulier (GpIb); Patient 3 = Type 3 von Willebrand Disease",
      "Patient 1 = Type 1 vWD; Patient 2 = Aspirin COX-1 inhibition; Patient 3 = Bernard-Soulier syndrome (gain-of-function GpIIb/IIIa)",
      "Patient 1 = Bernard-Soulier (GpIb adhesion); Patient 2 = Glanzmann (GpIIb/IIIa); Patient 3 = Type 2B vWD (avoid DDAVP!)",
      "Patient 1 = Gray platelet syndrome (α-granule absence); Patient 2 = Type 2A vWD; Patient 3 = Storage pool dense-granule deficiency",
    ],
    correctIndex: 2,
    analogyRationale:
      "Picture primary hemostasis in two crystal-clear moves! Move 1 (**Adhesion**): platelets grab vWF using their **GpIb/IX/V** anchor (tested by **ristocetin**). Missing GpIb = **Bernard-Soulier ('Big' giant platelets)** → ristocetin FAILS and adding normal plasma vWF CANNOT fix a missing platelet receptor! Move 2 (**Aggregation**): platelets link hands via fibrinogen across **GpIIb/IIIa** (tested by ADP/collagen/epi/AA). Missing GpIIb/IIIa = **Glanzmann ('Glue' failure)** → EVERY agonist fails EXCEPT ristocetin! Move 3 (**Type 2B vWD**): a hyper-sticky mutant vWF grabs GpIb spontaneously in circulation, clearing platelets (thrombocytopenia) and causing hyper-response to **low-dose ristocetin**—and remember the clinical trap: **DDAVP is contraindicated in Type 2B vWD** because releasing more mutant vWF worsens thrombocytopenia!",
    distractorNotes: [
      "This swaps Bernard-Soulier (GpIb, giant platelets, abnormal ristocetin) with Glanzmann (GpIIb/IIIa, normal size, ONLY ristocetin normal), and Type 3 vWD has near-total absence of vWF (zero ristocetin response, not heightened LD-RIPA).",
      "In Type 1 vWD, abnormal ristocetin CORRECTS upon adding normal plasma (supplying vWF), whereas aspirin selectively inhibits arachidonic acid/second-wave ADP while preserving strong collagen and thrombin responses.",
      "Gray platelet syndrome exhibits pale agranular platelets on smear rather than isolated ristocetin failure, and Type 2A vWD loses high-molecular-weight multimers causing DECREASED ristocetin response.",
    ],
    sourceCitation:
      "Rodak's Hematology 6th Ed. (Platelet Aggregation & vWD Subtypes) & ISTH vWD Guidelines · CAMLPR 2025 DACUM Hematology (PT)",
    difficulty: "case",
  },
  {
    id: "cap-28",
    discipline: "hematology",
    moduleId: "hm-7",
    dacumDomain: "EI",
    dacumCode: "HM-EI",
    stem: "Two pre-operative hemostasis profiles puzzle a surgical resident. Patient A has a normal PT (11.3 s), a drastically prolonged aPTT (104.2 s) that corrects immediately on a 1:1 mix, normal Factor VIII/IX/XI levels, and ZERO lifetime bleeding despite prior wisdom tooth extractions and appendectomy. Patient B has completely NORMAL PT (11.1 s), aPTT (29.4 s), Thrombin Time (15.0 s), fibrinogen (3.1 g/L), and platelet count (265 ×10⁹/L), yet experienced delayed umbilical stump bleeding as a neonate and repeated surgical wound dehiscence/bleeding 36 hours post-op. What defects explain Patients A and B?",
    options: [
      "Patient A = Factor XI deficiency (Hemophilia C); Patient B = Mild Factor VII deficiency missed by standard thromboplastin reagents",
      "Patient A = Contact factor deficiency (FXII/PK/HMWK, no bleeding); Patient B = Factor XIII deficiency (FXIII activity / 5M urea)",
      "Patient A = Severe Hemophilia A (Factor VIII <0.01 U/mL); Patient B = Afibrinogenemia failing to trigger mechanical clot detection",
      "Patient A = Lupus anticoagulant causing severe surgical bleeding; Patient B = Bernard-Soulier syndrome with normal platelet aggregation",
    ],
    correctIndex: 1,
    analogyRationale:
      "Meet the two greatest coagulation blind-spot traps on the CAMLPR exam! **Patient A** has a **Contact Factor deficiency (Factor XII, prekallikrein, or HMWK)**: in a test tube, the aPTT reagent depends on glass/silica contact activation to start the intrinsic highway, so missing Factor XII rockets aPTT past 100 seconds—yet inside the living body, tissue factor bypasses Factor XII completely, giving **ZERO clinical bleeding**! **Patient B** has **Factor XIII (fibrin-stabilizing factor) deficiency**: routine PT, aPTT, and TT stop the timer the instant loose fibrin strands gel—BEFORE Factor XIII welds those strands with covalent cross-links! So routine screens look 100% normal while clots quietly fall apart 24–48 hours later (confirmed by **quantitative chromogenic FXIII activity** or classic **5M urea clot dissolution <24 h**)!",
    distractorNotes: [
      "Patient A's Factor XI is explicitly normal (ruling out Hemophilia C, which DOES cause variable surgical bleeding), and Factor VII deficiency prolongs PT rather than leaving PT normal.",
      "Severe Hemophilia A has Factor VIII <0.01 U/mL and causes crippling hemarthroses (here FVIII is normal), while afibrinogenemia markedly prolongs PT, aPTT, AND Thrombin Time.",
      "Lupus anticoagulant fails to correct on a 1:1 mix and causes thrombosis rather than bleeding, while Bernard-Soulier produces giant thrombocytopenia and immediate mucocutaneous bleeding.",
    ],
    sourceCitation:
      "Rodak's Hematology 6th Ed. (Secondary Hemostasis & Factor XIII) & Polansky MLS Review · CAMLPR 2025 DACUM Hematology (EI)",
    difficulty: "applied",
  },
  {
    id: "cap-29",
    discipline: "hematology",
    moduleId: "hm-7",
    dacumDomain: "SC",
    dacumCode: "HM-SC",
    stem: "Two 3.2% sodium citrate (light-blue top) tubes arrive in Hemostasis: Sample 1 is filled to only 60% of the nominal fill line (<90% minimum), and Sample 2 is filled accurately to the line but comes from a Polycythemia Vera patient with a confirmed Hct = 0.65 L/L. Both yield unexpectedly prolonged PT and aPTT values. What identical pre-analytical mechanism affects both specimens, and what are the mandatory corrective actions?",
    options: [
      "Excess free citrate chelates added Ca²⁺ (falsely ↑PT/aPTT); reject Sample 1 and redraw Sample 2 in a citrate-adjusted tube (Hct >0.55 L/L)",
      "Insufficient anticoagulant causes micro-clot consumption of fibrinogen (falsely shortening PT/aPTT); dilute both plasmas 1:2 in buffer and release the adjusted clotting times",
      "High red cell mass dilutes thromboplastin reagent directly; centrifuge Sample 2 at double speed to remove excess plasma water and report Sample 1 with a short-draw footnote",
      "Sodium citrate oxidizes Factor V when hematocrit exceeds 0.55 L/L; switch both patients permanently to K₂EDTA lavender-top tubes for routine PT and aPTT testing",
    ],
    correctIndex: 0,
    analogyRationale:
      "Remember the sacred **9:1 blood-to-citrate ratio**! Light-blue tubes contain a fixed volume of 3.2% liquid sodium citrate calibrated for normal plasma volume (~55% of whole blood). When a tube is **underfilled (<90%)** OR when polycythemia packs RBCs past **Hct >0.55 L/L**, there is FAR less plasma sitting in that tube—meaning way too much leftover free sodium citrate! When the analyzer adds CaCl₂ to kick-start the PT/aPTT reaction, that excess citrate gobbles up the added calcium, **falsely prolonging BOTH PT and aPTT**! Reject any short draw outright, and for `Hct >0.55 L/L`, adjust the citrate volume using the CLSI formula `C = (1.85 × 10⁻³) × (100 − Hct%) × V_blood` before redrawing!",
    distractorNotes: [
      "Underfilling and high hematocrit create EXCESS citrate (not insufficient citrate), falsely PROLONGING clotting times; diluting plasma 1:2 further degrades clotting factor accuracy.",
      "Releasing a short-draw PT/aPTT with a footnote violates CLSI H21 specimen rejection standards, and centrifuging faster cannot fix the altered citrate-to-plasma ratio already inside the tube.",
      "K₂EDTA irreversibly chelates calcium and inactivates labile Factor V/VIII—EDTA plasma is strictly unacceptable for coagulation testing.",
    ],
    sourceCitation:
      "CLSI H21-A5 Coagulation Collection Guidelines & Rodak's Hematology 6th Ed. (Pre-analytical Hemostasis) · CAMLPR 2025 DACUM Hematology (SC)",
    difficulty: "foundational",
  },
  {
    id: "cap-30",
    discipline: "hematology",
    moduleId: "hm-7",
    dacumDomain: "QA",
    dacumCode: "HM-QA",
    stem: "A Canadian hospital coagulation laboratory standardizes warfarin monitoring using INR = (Patient PT / MNPT)^ISI and has transitioned unfractionated heparin (UFH) therapeutic monitoring from aPTT to a chromogenic Anti-Factor Xa assay (therapeutic target 0.3–0.7 IU/mL). Why is the ISI exponent essential for warfarin INR standardization, and what major QA advantage drives Canada's 2026 transition to Anti-Xa for UFH?",
    options: [
      "ISI adjusts for patient hematocrit fluctuations across labs; Anti-Xa replaces aPTT primarily because Anti-Xa detects Factor XII deficiency and lupus anticoagulants simultaneously",
      "ISI corrects for batch variations in sodium citrate tube concentration; Anti-Xa is required because UFH acts solely on Factor VIIa without interacting with antithrombin",
      "ISI converts PT seconds into fibrinogen concentration (g/L); Anti-Xa replaces aPTT only for patients concurrently receiving oral warfarin therapy",
      "ISI normalizes thromboplastin reagent sensitivity across labs; Anti-Xa directly tracks UFH without LA, elevated FVIII, or aPTT reagent confounding",
    ],
    correctIndex: 3,
    analogyRationale:
      "Different reagent manufacturers make thromboplastins with different sensitivities to warfarin's drop in Factors II, VII, IX, and X—a PT of 22 seconds in Toronto might read 30 seconds in Vancouver! Raising `(Patient PT ÷ Geometric Mean Normal PT)` to the manufacturer's **ISI (International Sensitivity Index)** puts every lab worldwide on ONE unified ruler (**INR**). Meanwhile, legacy **aPTT** monitoring of unfractionated heparin gets hijacked constantly in sick ICU patients—high acute-phase Factor VIII masks heparin (pseudo-heparin resistance!), while lupus anticoagulants or low Factor XII make aPTT falsely skyrocket! Modern Canadian labs switched to **chromogenic Anti-Xa (0.3–0.7 IU/mL)** because it measures direct heparin-antithrombin FXa blockade cleanly with zero baseline aPTT interference!",
    distractorNotes: [
      "ISI calibrates thromboplastin reagent responsiveness against WHO reference thromboplastin (not hematocrit), and Anti-Xa is specifically valued because it is UNAFFECTED by lupus anticoagulants or FXII deficiency.",
      "ISI has nothing to do with citrate tube concentration, and UFH accelerates antithrombin inhibition of thrombin (IIa) and Factor Xa—not isolated Factor VIIa.",
      "INR is a dimensionless ratio (not g/L fibrinogen), and Anti-Xa is the modern primary UFH monitoring assay even in patients not taking warfarin.",
    ],
    sourceCitation:
      "Thrombosis Canada Clinical Guides (UFH Monitoring 2026), CLSI H47 & Rodak's Hematology 6th Ed. · CAMLPR 2025 DACUM Hematology (QA)",
    is2026Update: true,
    canadaUpdateNote:
      "Most Canadian tertiary centers have transitioned UFH therapeutic monitoring from variable aPTT ratios to standardized chromogenic Anti-Factor Xa (0.3–0.7 IU/mL) to avoid acute-phase Factor VIII, liver disease, and lupus anticoagulant confounding.",
    difficulty: "applied",
  },
  {
    id: "cap-31",
    discipline: "hematology",
    moduleId: "hm-7",
    dacumDomain: "SF",
    dacumCode: "HM-SF",
    stem: "A coagulation sample drawn from an ICU patient's indwelling central venous line yields: PT = 12.1 s (normal), aPTT >180 s (critical), Thrombin Time (TT) >120 s (markedly prolonged), Fibrinogen = 3.2 g/L (normal), and **Reptilase Time = 16.0 s (normal)**. A fresh peripheral venipuncture sample collected 15 minutes later yields a normal aPTT (31.2 s) and normal TT (15.4 s). How does the Reptilase Time prove heparin line contamination, and what patient-safety hazard did catching it prevent?",
    options: [
      "Reptilase activates Factor VIII directly to bypass low fibrinogen; catching it prevented unnecessary emergency platelet transfusion for suspected Glanzmann syndrome",
      "Reptilase is inhibited exclusively by unfractionated heparin while TT is insensitive; catching it confirmed therapeutic IV heparin levels requiring no further action",
      "Reptilase (Bothrops atrox venom) cleaves fibrinogen directly and ignores heparin (unlike markedly prolonged TT); catching line contamination prevented unsafe heparin stoppage or protamine/FFP",
      "Normal Reptilase Time proves dysfibrinogenemia from liver failure; catching it prevented inappropriate discharge of a patient with acute DIC",
    ],
    correctIndex: 2,
    analogyRationale:
      "Keep the **Thrombin Time (TT) vs. Reptilase Time** tie-breaker etched in memory! Both reagents convert fibrinogen into fibrin—so BOTH are prolonged in low fibrinogen (hypofibrinogenemia), abnormal fibrinogen (dysfibrinogenemia), or high FDPs. The magic difference? **Heparin + Antithrombin shuts down human Thrombin (prolonging TT >120 s!), whereas *Bothrops atrox* snake venom (Reptilase) laughs right past heparin-antithrombin (keeping Reptilase Time completely NORMAL at 16 s)!** Releasing a line-contaminated aPTT >180 s as a 'critical bleed risk' can trick clinicians into shutting off vital thrombosis therapy or administering risky protamine sulfate/FFP to a patient who isn't actually over-anticoagulated!",
    distractorNotes: [
      "Reptilase converts fibrinogen directly into fibrin (releasing fibrinopeptide A) without activating Factor VIII, and fibrinogen here is completely normal at 3.2 g/L.",
      "This reverses the sensitivity: Thrombin Time (TT) is exquisitely prolonged by heparin, whereas Reptilase Time is completely unaffected by heparin.",
      "Dysfibrinogenemia prolongs BOTH Thrombin Time AND Reptilase Time—a markedly prolonged TT paired with a strictly normal Reptilase Time is the hallmark signature of heparin (or direct thrombin inhibitor) presence!",
    ],
    sourceCitation:
      "Rodak's Hematology 6th Ed. (Thrombin Time & Reptilase Time) & CLSI H21 Line-Draw Safety · CAMLPR 2025 DACUM Hematology (SF)",
    difficulty: "foundational",
  },
  {
    id: "cap-32",
    discipline: "hematology",
    moduleId: "hm-8",
    dacumDomain: "PT",
    dacumCode: "HM-PT",
    stem: "A 76-year-old man with no prior bleeding history presents with sudden massive spontaneous intramuscular hematomas. Baseline studies show PT = 11.4 s (normal), aPTT = 78.6 s (ref 25–35 s), normal Thrombin Time, and normal platelet count. On a 1:1 mixing study with pooled normal plasma (PNP), the immediate mix corrects completely to 32.4 s; however, after incubating the 1:1 mix for 2 hours at 37°C, the aPTT re-prolongs to 69.8 s (separately incubated Patient + PNP control = 34.2 s). What diagnosis and confirmatory quantification apply?",
    options: [
      "Simple severe congenital Hemophilia A (Factor VIII deficiency); immediate correction alone proves a factor deficiency so the 2-hour incubation represents heat degradation of Factor V",
      "Acquired Factor VIII autoantibody inhibitor (time- and temperature-dependent neutralization); quantify inhibitor titer in Bethesda Units using the Nijmegen-Bethesda assay",
      "Lupus anticoagulant (antiphospholipid antibody); immediate correction followed by 2-hour prolongation is pathognomonic for phospholipid-dependent thrombosis risk",
      "Heparin contamination in the patient specimen; confirm immediately with a chromogenic Anti-Xa assay because heparin inhibitors require 2 hours at 37°C to act",
    ],
    correctIndex: 1,
    analogyRationale:
      "This is the #1 mixing-study life-saver on Canadian hematology boards! **Factor VIII inhibitors** (IgG4 autoantibodies in acquired hemophilia A, or alloantibodies in severe hemophilia A) are slow, sneaky snipers—they take **1 to 2 hours at body temperature (37°C)** to lock onto and neutralize donor Factor VIII in pooled normal plasma! That is why the **immediate 1:1 mix looks deceptively CORRECTED (32.4 s)**—and if you stopped there, you would misdiagnose a deadly acquired FVIII inhibitor as simple factor deficiency! Always incubate immediate-correcting aPTT mixes for **2 hours at 37°C** alongside a separately incubated control (which controls for normal thermal decay of heat-labile Factors V and VIII!) and quantify the inhibitor titer in **Bethesda Units (Nijmegen-Bethesda assay)**!",
    distractorNotes: [
      "The separately incubated control stayed at 34.2 s, proving that the massive jump to 69.8 s is NOT thermal decay of Factor V/VIII—it is active time- and temperature-dependent FVIII neutralization!",
      "Lupus anticoagulants are immediate-acting phospholipid inhibitors that FAIL to correct on the immediate 1:1 mix and cause thrombosis—not massive spontaneous soft-tissue hemorrhage.",
      "Heparin acts instantaneously (prolonging TT and failing immediate 1:1 mix), never requiring 2-hour 37°C incubation; moreover, TT is explicitly normal here.",
    ],
    sourceCitation:
      "Rodak's Hematology 6th Ed. (1:1 Mixing Studies & Acquired Hemophilia A) & CLSI H60 · CAMLPR 2025 DACUM Hematology (PT)",
    difficulty: "case",
  },
  {
    id: "cap-33",
    discipline: "hematology",
    moduleId: "hm-8",
    dacumDomain: "QA",
    dacumCode: "HM-QA",
    stem: "A 32-year-old woman with recurrent deep vein thrombosis and two unexplained second-trimester pregnancy losses has an isolated prolonged aPTT (58.0 s), normal PT (11.5 s), normal TT/Reptilase, and an immediate 1:1 mix that FAILS to correct (54.2 s). Further ISTH 3-step workup shows a prolonged dRVVT screen (68 s) that CORRECTS sharply upon adding excess hexagonal-phase/high-concentration phospholipid (confirm = 36 s, normalized ratio = 1.88). What critical pre-analytical QA requirement prevents false-negative results on frozen aliquots, and what clinical paradox defines this antibody?",
    options: [
      "Double-spin PPP (PLT <10 ×10⁹/L) before freezing so platelets don't neutralize LA; LA prolongs aPTT in vitro yet causes THROMBOSIS in vivo (repeat ≥12 wks)",
      "Use single-spun platelet-rich plasma (PLT >150 ×10⁹/L) to supply essential cofactor phospholipids; Lupus Anticoagulant causes severe life-threatening bleeding matching the prolonged aPTT",
      "Collect in glass serum tubes to activate contact factors before dRVVT testing; a single positive high-phospholipid correction confirms Antiphospholipid Syndrome immediately with no repeat needed",
      "Incubate the dRVVT mix for 4 hours at 4°C to precipitate cold IgM antibodies; high-phospholipid correction proves a Factor IX deficiency rather than an antiphospholipid inhibitor",
    ],
    correctIndex: 0,
    analogyRationale:
      "Master the **ISTH 3-Step Lupus Anticoagulant (LA)** dance: (1) **Screen** prolonged in low-phospholipid dRVVT/aPTT → (2) **1:1 Mix** FAILS to correct (proves inhibitor!) → (3) **Confirm** CORRECTS when flooded with excess phospholipid (drowning out the antiphospholipid antibody!). Now nail the famous QA bench trap: why MUST you **double-centrifuge** plasma to get **PLT <10 ×10⁹/L** before freezing? Because if leftover platelets freeze and burst, their shattered membranes spill free phospholipid straight into the sample—neutralizing the Lupus Anticoagulant and creating a **FALSE NEGATIVE**! And never forget the **LA Paradox**: it prolongs clotting times in the tube, yet drives arterial/venous **THROMBOSIS** and pregnancy loss in the patient (confirm persistent positivity **≥12 weeks** apart for APS)!",
    distractorNotes: [
      "Platelet-rich plasma supplies excess membrane phospholipids that neutralize Lupus Anticoagulant (causing false-negative results), and LA causes thrombosis—NOT bleeding!",
      "Coagulation requires 3.2% sodium citrate plasma (not clotted glass serum), and ISTH/Sapporo/ACR-EULAR criteria mandate repeat LA testing ≥12 weeks apart to exclude transient post-infectious antibodies.",
      "High-phospholipid correction specifically proves phospholipid-dependent LA neutralization—factor deficiencies correct on 1:1 mixing with normal plasma, not excess phospholipid alone.",
    ],
    sourceCitation:
      "ISTH Lupus Anticoagulant Guidelines (2020/2026) & Rodak's Hematology 6th Ed. (Thrombophilia & APS) · CAMLPR 2025 DACUM Hematology (QA)",
    difficulty: "case",
  },
  {
    id: "cap-34",
    discipline: "hematology",
    moduleId: "hm-8",
    dacumDomain: "RC",
    dacumCode: "HM-RC",
    stem: "Two critically ill patients present with microangiopathic hemolytic anemia (Hb ~76 g/L, 4+ schistocytes on smear, LDH 1,650 U/L, undetectable haptoglobin) and severe thrombocytopenia (PLT 16 ×10⁹/L). Patient 1 has PT = 25.4 s, aPTT = 71.0 s, Fibrinogen = 0.68 g/L, and D-dimer = 14.8 mg/L FEU. Patient 2 has **normal PT = 11.4 s, normal aPTT = 29.8 s, normal Fibrinogen = 3.5 g/L**, new confusion, and ADAMTS13 activity <5% (0.04 U/mL). How do you differentiate both emergencies, and what critical transfusion warning applies to Patient 2?",
    options: [
      "Patient 1 = TTP (requiring immediate plasma exchange); Patient 2 = Acute DIC (requiring prophylactic multi-unit platelet transfusions immediately)",
      "Both patients have Acute DIC differing only by liver reserve; transfuse 2 adult doses of pooled platelets and 4 units of FFP to both patients STAT",
      "Patient 1 = Immune Thrombocytopenia (ITP); Patient 2 = Hemolytic Uremic Syndrome where ADAMTS13 activity is always >50% and steroids alone suffice",
      "Patient 1 = Acute DIC; Patient 2 = TTP (ADAMTS13 <10%)—phone STAT for urgent plasma exchange and AVOID routine platelets",
    ],
    correctIndex: 3,
    analogyRationale:
      "Put **DIC vs. TTP** side by side and spot the single biggest diagnostic divider: **coagulation screens!** In **Acute DIC** (Patient 1), runaway thrombin chews up BOTH platelets AND clotting factors/fibrinogen → **↑PT, ↑aPTT, ↓Fibrinogen, ↑↑D-dimer**. In **TTP** (Patient 2), autoantibodies wipe out **ADAMTS13 (<10%)**—the molecular scissors that trim ultra-large vWF ribbons! Giant sticky vWF streamers snag platelets into pure platelet-rich microvascular clots while leaving clotting factors UNTOUCHED → **NORMAL PT, NORMAL aPTT, NORMAL Fibrinogen** alongside schistocytes and severe thrombocytopenia! Escalate TTP as an instant STAT emergency for **therapeutic plasma exchange (TPE)**—and NEVER give routine prophylactic platelets in TTP (unless life-threatening bleed), because throwing fresh platelets onto uncut vWF streamers adds fuel to deadly brain/heart microthrombi!",
    distractorNotes: [
      "This swaps DIC and TTP completely: DIC shows markedly abnormal PT/aPTT/fibrinogen/D-dimer, whereas TTP keeps PT/aPTT/fibrinogen normal with ADAMTS13 <10%.",
      "Transfusing routine prophylactic platelets to a TTP patient (Patient 2) fuels microvascular platelet thrombi and risks catastrophic stroke or cardiac arrest.",
      "ITP lacks schistocytes and consumptive coagulopathy (PT/aPTT/fibrinogen stay normal without MAHA), and typical Shiga-toxin HUS has normal/mildly reduced ADAMTS13 (>10%), not <5%.",
    ],
    sourceCitation:
      "ISTH TTP Guidelines, Rodak's Hematology 6th Ed. (Microangiopathic Syndromes) & CAMLPR 2025 DACUM Hematology (RC)",
    difficulty: "case",
  },
  {
    id: "cap-35",
    discipline: "hematology",
    moduleId: "hm-8",
    dacumDomain: "RC",
    dacumCode: "HM-RC",
    stem: "Seven days after total hip arthroplasty on prophylactic unfractionated heparin (UFH), a 66-year-old patient's platelet count drops by 62% (from 268 ×10⁹/L to 102 ×10⁹/L) and ultrasound confirms a new proximal deep vein thrombosis (4Ts clinical probability score = 7, high). The screening PF4-heparin IgG ELISA returns strongly positive (OD = 2.45). What is the underlying pathophysiology, immediate clinical action, and Canadian gold-standard functional confirmatory assay?",
    options: [
      "Heparin directly lyses megakaryocytes causing severe hemorrhage; switch UFH to low-molecular-weight heparin (enoxaparin) and start immediate warfarin loading",
      "IgM cold autoantibodies destroy platelets in the spleen without thrombosis risk; continue UFH infusion and transfuse 1 unit of apheresis platelets to normalize count",
      "IgG anti-PF4/heparin complexes activate platelets causing thrombosis; STOP all heparin, start non-heparin therapy, and confirm via McMaster SRA",
      "Transient non-immune Type I HIT resolves spontaneously within 48 hours; continue heparin flushes and confirm only if platelet count drops below 15 ×10⁹/L",
    ],
    correctIndex: 2,
    analogyRationale:
      "Immune **Heparin-Induced Thrombocytopenia (HIT, Type II)** is a lethal prothrombotic storm—NOT a bleeding disorder! Between **Days 5–10** of heparin exposure, IgG antibodies bind **Platelet Factor 4 (PF4)–heparin** complexes and lock onto platelet **FcγRIIa** receptors like hitting a thousand alarm buttons at once—causing explosive platelet activation, procoagulant microparticles, platelet consumption (>50% drop, nadir typically 20–100 ×10⁹/L), and devastating arterial/venous **thrombosis**! Immediate rule: **STOP ALL heparin** (including LMWH and tiny catheter flushes!), switch to a **non-heparin anticoagulant** (argatroban, danaparoid, fondaparinux, bivalirudin—NEVER start warfarin acutely until PLT recovers >150 ×10⁹/L or you risk venous limb gangrene!), and confirm functional platelet activation with Canada's world-renowned reference gold standard: the **McMaster University Serotonin Release Assay (SRA)**!",
    distractorNotes: [
      "LMWH (enoxaparin) cross-reacts heavily with HIT antibodies and is strictly contraindicated; starting warfarin acutely depletes Protein C rapidly and precipitates catastrophic warfarin-induced skin necrosis/venous limb gangrene!",
      "HIT is mediated by IgG (not cold IgM) and is fiercely prothrombotic—continuing UFH or transfusing platelets adds fuel to thrombosis.",
      "Non-immune Type I HIT causes a mild (<30%) early drop within Days 1–4 without thrombosis and negative PF4 antibodies; a 62% drop on Day 7 with DVT and OD 2.45 is classic high-probability immune Type II HIT.",
    ],
    sourceCitation:
      "Thrombosis Canada HIT Clinical Guide (2026), McMaster Platelet Immunology Laboratory (SRA) & ASH HIT Guidelines · CAMLPR 2025 DACUM Hematology (RC)",
    is2026Update: true,
    canadaUpdateNote:
      "Canadian HIT diagnostic workflow pairs pre-test 4Ts scoring with sensitive PF4-heparin IgG immunoassays and confirms functional platelet-activating antibodies via the gold-standard McMaster Serotonin Release Assay (SRA); immediate non-heparin anticoagulation is mandatory while avoiding LMWH and acute warfarin.",
    difficulty: "case",
  },
  {
    id: "cap-36",
    discipline: "hematology",
    moduleId: "hm-8",
    dacumDomain: "QA",
    dacumCode: "HM-QA",
    stem: "A 54-year-old patient actively taking oral rivaroxaban (a direct Factor Xa inhibitor DOAC) for atrial fibrillation has a comprehensive thrombophilia panel ordered. Without checking medication history, the analyzer produces a falsely positive dRVVT Lupus Anticoagulant screen/confirm ratio and falsely elevated clot-based Protein S activity. Under 2026 ISTH and Canadian special coagulation QA standards, how should the laboratory handle DOAC interference?",
    options: [
      "Report the positive dRVVT ratio as confirmed Lupus Anticoagulant because direct Factor Xa inhibitors do not prolong Russell viper venom clotting times",
      "Verify DOAC presence (anti-Xa/dTT) and adsorb rivaroxaban in vitro using validated DOAC-Stop/DOAC-Remove charcoal before testing, or defer until drug washout",
      "Neutralize rivaroxaban by adding Hepzyme (heparinase I) to the plasma aliquot and immediately report all clot-based thrombophilia assays",
      "Switch the sample to a 1:1 mix with pooled normal plasma and multiply the Protein S activity by 0.5 to subtract the rivaroxaban effect mathematically",
    ],
    correctIndex: 1,
    analogyRationale:
      "This is one of the highest-yield **2026 Canadian Coagulation** updates! Direct Oral Anticoagulants (**DOACs**—anti-Xa agents like rivaroxaban/apixaban/edoxaban and direct thrombin inhibitor dabigatran) wreak havoc on clot-based special coagulation assays: **rivaroxaban/apixaban trigger notorious FALSE-POSITIVE dRVVT Lupus Anticoagulant ratios** and distort clot-based Protein C/S and APC resistance! Notice that **Hepzyme ONLY digests heparin**—it does ZERO to DOACs! Under modern 2026 ISTH/Canadian lab standards, screen suspect plasmas for DOACs, and either defer testing after safe clinical washout OR pre-treat the plasma with validated **activated charcoal tablets (DOAC-Stop / DOAC-Remove)** that cleanly mop up DOAC molecules while leaving native coagulation factors and true Lupus Anticoagulants intact!",
    distractorNotes: [
      "Russell viper venom directly activates Factor X—so anti-Xa DOACs (especially rivaroxaban) strongly prolong dRVVT screens far more than confirmatory ratios, generating notorious false-positive LA diagnoses!",
      "Hepzyme (heparinase I) enzymatically degrades unfractionated and low-molecular-weight heparin ONLY; it has zero activity against synthetic small-molecule DOACs.",
      "DOAC interference is non-linear across assays and cannot be fixed by a 1:1 mix or arbitrary 0.5 multiplication factor.",
    ],
    sourceCitation:
      "ISTH SSC Guidance on DOAC Interference & DOAC-Stop (2026) & Thrombosis Canada · CAMLPR 2025 DACUM Hematology (QA)",
    is2026Update: true,
    canadaUpdateNote:
      "In 2026 Canadian special coagulation labs, DOAC interference (especially false-positive dRVVT LA from rivaroxaban/apixaban) is managed by medication/anti-Xa screening plus validated in vitro adsorption with DOAC-Stop/DOAC-Remove charcoal or appropriately timed washout.",
    difficulty: "applied",
  },
  {
    id: "cap-37",
    discipline: "hematology",
    moduleId: "hm-8",
    dacumDomain: "PR",
    dacumCode: "HM-PR",
    stem: "Two patients present with prolonged PT (INR 2.6) and prolonged aPTT (54 s) that both correct immediately on 1:1 mixing studies. Specific factor assays show: Patient 1 has **Factor V = 0.26 U/mL (low)** and **Factor VIII = 2.10 U/mL (elevated)**; Patient 2 has **Factor V = 0.98 U/mL (normal)** and **Factor VII = 0.16 U/mL (low)**. After verifying results, a junior nurse asks the MLT to recommend an intravenous vitamin K dose for Patient 1. What is the correct biochemical differentiation and professional scope response?",
    options: [
      "Patient 1 = liver failure (↓FV, ↑FVIII); Patient 2 = Vit K deficiency (normal FV, ↓FVII); report patterns objectively and decline dosing advice",
      "Patient 1 = Vitamin K deficiency (since Factor V requires Vitamin K γ-carboxylation); Patient 2 = acute liver cirrhosis; calculate and verbally order 10 mg IV phytonadione for Patient 1",
      "Both patients have isolated Hemophilia A masked by elevated acute-phase proteins; advise the nurse to infuse Factor VIII concentrate before consulting the physician",
      "Patient 1 = congenital Factor VIII deficiency; Patient 2 = Factor XIII deficiency; withhold both factor panels until the attending hepatologist visits the laboratory",
    ],
    correctIndex: 0,
    analogyRationale:
      "Master the cleanest tie-breaker in secondary hemostasis: **Factor V separates Liver Failure from Vitamin K Deficiency!** Remember which clotting factors need Vitamin K (**1972 → X, IX, VII, II** plus Proteins C & S). **Factor V** is made by the liver, **NOT Vitamin K-dependent**—so in **Vitamin K deficiency/warfarin**, Factor V stays rock-solid **NORMAL** while Factor VII (shortest half-life, ~4–6 hours!) crashes first! In **severe liver failure**, the failing liver drops Factor V too—while **Factor VIII stays NORMAL or HIGH** because endothelial cells (not just hepatocytes!) make Factor VIII and acute inflammation boosts it! Equally important under **CAMLPR PR standards**: explain laboratory patterns clearly and objectively, NEVER prescribe medication doses (Vitamin K/Factor VIII)—direct therapeutic orders strictly to the physician/pharmacist!",
    distractorNotes: [
      "Factor V is NOT vitamin K-dependent (it drops in liver disease, not vitamin K deficiency), and prescribing or ordering IV medication doses strictly violates Canadian MLT regulatory scope of practice.",
      "Both patients have markedly elevated Factor VIII or normal Factor V (not Hemophilia A), and recommending Factor VIII infusion exceeds MLT scope.",
      "Factor VIII is elevated (2.10 U/mL, not deficient) in Patient 1, and Factor XIII deficiency leaves PT and aPTT normal rather than prolonging them.",
    ],
    sourceCitation:
      "Rodak's Hematology 6th Ed. (Acquired Coagulopathies) & CAMLPR 2025 DACUM Professionalism & Ethics (PR)",
    difficulty: "applied",
  },
  {
    id: "cap-38",
    discipline: "hematology",
    moduleId: "hm-6",
    dacumDomain: "PR",
    dacumCode: "HM-PR",
    stem: "While reviewing a peripheral smear for an outpatient with Hb = 86 g/L, MCV = 92 fL, serum creatinine = 218 µmol/L, Total Protein = 114 g/L, and Albumin = 28 g/L, the MLT observes intense blue-gray background staining, prominent 'stacked-coin' RBC rouleaux, and 4% circulating eccentric plasma cells. Adding a drop of isotonic saline cleanly disperses the RBC stacks. What does saline dispersion prove, and what is the MLT's required professional escalation?",
    options: [
      "Saline dispersion proves IgM cold autoagglutination; warm the tube to 37°C, release the smear as normal, and telephone the patient directly to advise myeloma chemotherapy",
      "Saline dispersion confirms EDTA-induced RBC crenation; reject the specimen for short draw and cancel the hematopathologist smear referral",
      "Saline dispersion proves hereditary spherocytosis; report normal morphology and wait for serum protein electrophoresis before flagging plasma cells",
      "Saline dispersion confirms paraprotein rouleaux (not agglutination); verify Hb/MCHC, refer smear to hematopathology, and never diagnose directly to the patient",
    ],
    correctIndex: 3,
    analogyRationale:
      "Picture **rouleaux** as coins neatly stacked together by thick sticky maple syrup (excess monoclonal IgG/IgA paraprotein from **Multiple Myeloma** reducing RBC surface zeta potential!), whereas **cold agglutination** is irregular grape clusters glued tight by IgM antibodies. Add 1–2 drops of **isotonic saline** on a slide: maple syrup washes away instantly (**rouleaux disperses!**), whereas antibody glue holds stubbornly tight (**true agglutination stays clumped!**). Under **CAMLPR PR** duties, check that thick paraprotein didn't cloud the spectrophotometer (falsely raising Hb/MCHC), document objective morphology (rouleaux + circulating plasma cells) for urgent **hematopathologist review**, and never overstep into diagnosing cancer directly to the patient!",
    distractorNotes: [
      "True IgM cold agglutination DOES NOT disperse with room-temperature isotonic saline (only rouleaux disperses!), and technologists never contact patients directly to diagnose malignancy or recommend chemotherapy.",
      "Stacked coins with bluish protein background and circulating plasma cells are hallmark paraproteinemia/multiple myeloma—not EDTA crenation.",
      "Hereditary spherocytosis shows dense round microspherocytes without stacked-coin rouleaux or circulating plasma cells, and circulating plasma cells always require hematopathologist slide referral.",
    ],
    sourceCitation:
      "Rodak's Hematology 6th Ed. (Plasma Cell Myeloma & Rouleaux) & CAMLPR 2025 DACUM Professionalism (PR)",
    difficulty: "case",
  },
  {
    id: "cap-39",
    discipline: "hematology",
    moduleId: "hm-3",
    dacumDomain: "SF",
    dacumCode: "HM-SF",
    stem: "A pre-operative hemoglobin S solubility screen (sodium dithionite turbidity test) on a 24-year-old returns POSITIVE (turbid solution obscuring black lines behind the tube). A colleague suggests cancelling confirmatory testing because 'a positive solubility test proves sickle cell disease (HbSS).' Why is that unsafe, what confirmatory method is the Canadian standard, and what specimen biosafety practice applies while handling blood during testing?",
    options: [
      "Sodium dithionite distinguishes HbSS from HbAS cleanly; confirm only with a manual sickle-prep sodium metabisulfite slide while wearing sterile surgical gloves without centrifuge lids",
      "Solubility cannot separate HbAS trait from HbSS (and misses neonates); confirm by HPLC/capillary electrophoresis using sealed centrifuge cups",
      "Solubility testing gives false-positives in severe iron deficiency anemia; confirm exclusively by direct antiglobulin testing (DAT) inside a Class III biosafety cabinet",
      "Positive solubility confirms HbC disease rather than HbS; discard the sample in standard municipal trash once dithionite neutralizes bloodborne viruses",
    ],
    correctIndex: 1,
    analogyRationale:
      "Think of the **sodium dithionite solubility test** like a motion detector in a dark hallway—it turns the buffer cloudy whenever deoxygenated **HbS** precipitates out, telling you 'SOME sickling hemoglobin is here!'—but it is completely blind to whether the patient has harmless heterozygous **HbAS trait** (~40% HbS) or life-threatening **HbSS disease** (~85%+ HbS), misses **HbC**, and gives dangerous **false-negatives in neonates** (whose high HbF >70% prevents sickling!). Every positive solubility screen (and all newborn screens) MUST be confirmed by **HPLC or capillary zone electrophoresis** (or alkaline/acid electrophoresis). And operationally: treat all whole blood under **Routine Practices / Standard Precautions** using sealed centrifuge buckets/lids to prevent bloodborne aerosol exposure!",
    distractorNotes: [
      "Sodium dithionite CANNOT separate HbAS trait from HbSS disease (nor HbSC or HbS/β-thal), and centrifuging open blood tubes without safety lids creates bloodborne aerosol hazards.",
      "Severe anemia actually causes FALSE-NEGATIVE (not false-positive) solubility results due to low total Hb concentration; DAT detects immune hemolysis, not hemoglobinopathies, and Class III cabinets are for RG4 pathogens.",
      "HbC does NOT precipitate in dithionite solubility buffer (it gives a negative screen), and sodium dithionite does NOT sterilize bloodborne pathogens—blood waste always requires biohazard disposal.",
    ],
    sourceCitation:
      "Rodak's Hematology 6th Ed. (Hemoglobinopathies & HPLC) & PHAC Routine Practices · CAMLPR 2025 DACUM Hematology (SF)",
    difficulty: "applied",
  },
  {
    id: "cap-40",
    discipline: "hematology",
    moduleId: "hm-2",
    dacumDomain: "ER",
    dacumCode: "HM-ER",
    stem: "A blood specimen from a newborn with severe hemolytic disease runs on a backup impedance-only hematology analyzer, outputting an uncorrected WBC = 28.0 ×10⁹/L with an 'NRBC / Interference Left of Lymphocyte Gate' flag. Manual Wright-Giemsa smear review counts 40 nucleated red blood cells (NRBCs) per 100 WBCs. What is the exact corrected WBC count, and why do modern Canadian fluorescence flow-cytometry analyzers avoid this manual error?",
    options: [
      "Corrected WBC = 16.8 ×10⁹/L; fluorescence analyzers avoid this by lysing white blood cells while preserving NRBC nuclei for counting",
      "Corrected WBC = 39.2 ×10⁹/L; impedance analyzers mistakenly exclude NRBCs so you must multiply raw WBC by 1.40",
      "Corrected WBC = 20.0 ×10⁹/L [28.0 × 100 ÷ 140]; fluorescence flow subtracts NRBCs automatically, whereas impedance counts them as lymphocytes",
      "Corrected WBC = 24.0 ×10⁹/L; impedance analyzers count mature non-nucleated reticulocytes as neutrophils requiring subtraction of 4.0 ×10⁹/L",
    ],
    correctIndex: 2,
    analogyRationale:
      "When an older impedance analyzer lyses red cell membranes to count white blood cells, the stubborn nuclei of **nucleated RBCs (NRBCs)** refuse to disappear—so the impedance aperture sees each NRBC nucleus as a small lymphocyte and inflates the raw WBC count! Fix it cleanly with the universal Canadian formula: **Corrected WBC = Uncorrected WBC × [100 ÷ (100 + NRBCs per 100 WBCs)]** = `28.0 × (100 ÷ 140) = 28.0 × 0.7143 = 20.0 ×10⁹/L`! Modern Canadian hematology analyzers (e.g., Sysmex XN / Beckman DxH) use a dedicated **fluorescence flow-cytometry WNR channel** that strips NRBC membranes and measures nucleic-acid fluorescence intensity vs. side scatter, automatically separating and subtracting NRBCs in real time!",
    distractorNotes: [
      "Multiplying 28.0 × 0.60 (= 16.8) incorrectly subtracts 40% instead of dividing by (100 + 40) = 140, and modern fluorescence channels separate NRBCs from intact WBCs rather than destroying WBCs.",
      "NRBCs falsely INFLATE the raw impedance WBC count—so the corrected WBC must always be LOWER (20.0 ×10⁹/L), never higher (39.2 ×10⁹/L).",
      "Mature reticulocytes lack nuclei and are completely lysed in the WBC channel; subtracting 4.0 ×10⁹/L uses an invalid mathematical shortcut.",
    ],
    sourceCitation:
      "Rodak's Hematology 6th Ed. (Automated CBC Flags & NRBC Correction) & Polansky MLS Review · CAMLPR 2025 DACUM Hematology (ER)",
    difficulty: "applied",
  },
  // =========================================================================
  // CLINICAL MICROBIOLOGY — Capstone Bank (cap-41 to cap-60)
  // Modules: mb-5(2), mb-6(3), mb-7(4), mb-8(4), mb-9(3), mb-10(4)
  // Domains: SC(3), PT(2), EI(2), RC(2), ER(3), SF(3), PR(2), QA(3)
  // Correct Indices: 0(5), 1(5), 2(5), 3(5)
  // =========================================================================
  {
    id: "cap-41",
    discipline: "microbiology",
    moduleId: "mb-5",
    dacumDomain: "PT",
    dacumCode: "MB-PT",
    stem: "Three stool pathogens are worked up on selective enteric media. Isolate 1 forms red colonies with black centers on XLD agar (TSI K/A + H₂S + gas, LIA K/K + H₂S, urea-negative, oxidase-negative). Isolate 2 forms colorless sorbitol-negative colonies on SMAC agar (IMViC ++--, MUG-negative) from a child with bloody diarrhea and hemolytic uremic syndrome. Isolate 3 forms dark pink 'bull's-eye' colonies on CIN agar at 25°C (motile at 25°C, non-motile at 35°C, urea-positive). Identify all three isolates.",
    options: [
      "1 = Proteus mirabilis (swarming, urea+); 2 = Shigella sonnei (non-motile, lactose-late); 3 = Vibrio parahaemolyticus (halophilic TCBS green)",
      "1 = Salmonella spp. (XLD black centers, LIA K/K); 2 = Escherichia coli O157:H7 (STEC, SMAC colorless); 3 = Yersinia enterocolitica (CIN 25°C)",
      "1 = Citrobacter freundii (lactose-variable, LIA K/A); 2 = Salmonella Typhi (weak H₂S); 3 = Campylobacter jejuni (42°C seagull wings)",
      "1 = Shigella flexneri (H₂S-negative, non-motile); 2 = Enterotoxigenic E. coli (sorbitol+); 3 = Aeromonas hydrophila (oxidase-positive)",
    ],
    correctIndex: 1,
    analogyRationale:
      "Match each enteric pathogen to its signature cafeteria plate! **Salmonella** fails to ferment xylose/lactose/sucrose (leaving XLD red) while pumping out H₂S (black centers!) and decarboxylating lysine (**LIA K/K + H₂S**, unlike *Citrobacter* which is LIA K/A and *Proteus* which is urea+ and LIA R/A!). **E. coli O157:H7 (STEC)** famously refuses to ferment sorbitol (clear colorless colonies on **SMAC**) and lacks β-glucuronidase (**MUG-negative**), warning of Shiga-toxin HUS! Finally, **Yersinia enterocolitica** loves cold enrichment (25°C), blooms into deep pink **bull's-eye colonies on CIN agar**, and flips its motility switch ON at 25°C and OFF at 35°C!",
    distractorNotes: [
      "Proteus mirabilis is strongly urease-positive and produces a red slant (deaminase R/A) on LIA—not LIA K/K—while Shigella sonnei is indole-negative (not IMViC ++--) and Vibrio grows on TCBS rather than CIN.",
      "Citrobacter freundii is lysine-decarboxylase negative (LIA K/A, not K/K), Salmonella Typhi does not give IMViC ++--, and Campylobacter requires 42°C microaerophilic growth rather than 25°C CIN agar.",
      "Shigella never produces H₂S or gas on TSI, most non-O157 E. coli ferment sorbitol (pink on SMAC), and Aeromonas is oxidase-positive whereas Yersinia is oxidase-negative.",
    ],
    sourceCitation:
      "Mahon & Lehman Textbook of Diagnostic Microbiology 7th Ed. (Enterobacterales) & Bailey & Scott's · CAMLPR 2025 DACUM Microbiology (PT)",
    difficulty: "applied",
  },
  {
    id: "cap-42",
    discipline: "microbiology",
    moduleId: "mb-5",
    dacumDomain: "EI",
    dacumCode: "MB-EI",
    stem: "A blood culture isolate of Klebsiella pneumoniae is resistant to ertapenem, meropenem, ceftazidime, and piperacillin-tazobactam. Phenotypic carbapenemase confirmation yields a **POSITIVE mCIM** (modified carbapenem inactivation method, zone 6 mm) AND a **POSITIVE eCIM** (zone enlarges to 17 mm upon adding EDTA). How does this mechanism contrast with serine carbapenemases (KPC), ESBLs, and inducible AmpC?",
    options: [
      "Positive mCIM + eCIM identifies an ESBL inhibited by clavulanic acid, which remains fully susceptible to carbapenems in vivo despite high MICs",
      "Positive mCIM + eCIM identifies a KPC serine carbapenemase (Ambler Class A), which requires zinc chelation by EDTA to restore meropenem killing",
      "Positive mCIM + eCIM identifies inducible chromosomal AmpC β-lactamase typical of Enterobacter cloacae, confirmed because EDTA induces AmpC expression",
      "Positive mCIM + eCIM identifies a zinc-dependent metallo-β-lactamase (Class B: NDM/VIM/IMP), whereas serine KPC/OXA-48 test mCIM+/eCIM−",
    ],
    correctIndex: 3,
    analogyRationale:
      "Think of **mCIM + eCIM** like a two-step lock-pick test for carbapenemases! Step 1 (**mCIM**): drop a meropenem disk into a broth with the patient's bacteria—if the organism makes ANY carbapenemase, it chews up the meropenem so the indicator *E. coli* grows right up to the disk (**mCIM POSITIVE**!). Step 2 (**eCIM**): repeat the test with **EDTA**, a metal chelator that steals zinc ions! **Metallo-β-lactamases (Class B: NDM, VIM, IMP)** need zinc to function—so EDTA shuts them down and the zone jumps open by **≥5 mm (eCIM POSITIVE)**! By contrast, **serine carbapenemases (KPC, OXA-48)** don't use zinc (**mCIM+, eCIM−**), ESBLs are inhibited by clavulanate (not EDTA), and inducible chromosomal AmpC lives in *Enterobacter/Citrobacter/Klebsiella aerogenes*!",
    distractorNotes: [
      "ESBLs hydrolyze extended-spectrum cephalosporins and aztreonam (inhibited by clavulanate) and DO NOT hydrolyze carbapenems, so ESBL-only isolates test mCIM-negative.",
      "KPC is a serine (Ambler Class A) carbapenemase that does NOT rely on zinc—therefore KPC tests mCIM-POSITIVE but eCIM-NEGATIVE.",
      "Chromosomal AmpC β-lactamases (in HECK-Yes organisms like Enterobacter cloacae) are unaffected by EDTA and rarely test mCIM-positive without a true carbapenemase.",
    ],
    sourceCitation:
      "CLSI M100 (mCIM & eCIM Carbapenemase Confirmation, 2026) & Mahon Diagnostic Microbiology 7th Ed. · CAMLPR 2025 DACUM Microbiology (EI)",
    is2026Update: true,
    canadaUpdateNote:
      "CLSI M100 phenotypic mCIM/eCIM differentiates Ambler Class B metallo-β-lactamases (mCIM+/eCIM+, e.g., NDM/VIM/IMP) from Class A/D serine carbapenemases (mCIM+/eCIM−, e.g., KPC/OXA-48) to guide Canadian IPC containment and targeted therapy.",
    difficulty: "case",
  },
  {
    id: "cap-43",
    discipline: "microbiology",
    moduleId: "mb-6",
    dacumDomain: "EI",
    dacumCode: "MB-EI",
    stem: "Three ICU ventilator-associated pneumonia isolates all produce an alkaline/alkaline (K/K) non-fermenter reaction on TSI agar. Isolate 1 is oxidase-positive, β-hemolytic with metallic sheen and grape-like odor, and grows at 42°C. Isolate 2 is oxidase-negative, non-motile, plump Gram-negative coccobacilli that frequently resist decolorization on Gram stain. Isolate 3 is oxidase-negative, maltose-oxidizing, DNase-positive, and intrinsically resistant to carbapenems (L1/L2 β-lactamases). Identify all three and the drug of choice for Isolate 3.",
    options: [
      "1 = Pseudomonas aeruginosa; 2 = Acinetobacter baumannii; 3 = Stenotrophomonas maltophilia (drug of choice: TMP-SMX)",
      "1 = Burkholderia cepacia; 2 = Moraxella catarrhalis; 3 = Pseudomonas aeruginosa (drug of choice: meropenem monotherapy)",
      "1 = Stenotrophomonas maltophilia; 2 = Pseudomonas fluorescens; 3 = Acinetobacter baumannii (drug of choice: vancomycin)",
      "1 = Acinetobacter baumannii; 2 = Burkholderia pseudomallei; 3 = Elizabethkingia meningoseptica (drug of choice: ampicillin)",
    ],
    correctIndex: 0,
    analogyRationale:
      "Here is the iconic ICU **Non-Fermenting GNB Triad** (all TSI `K/K`—zero glucose fermentation!). **Pseudomonas aeruginosa** brings the classic green pyocyanin metallic sheen, sweet corn-tortilla/grape-like odor, **oxidase-positive**, and **42°C growth**. **Acinetobacter baumannii** is the famous Gram-stain imposter: plump **oxidase-negative, non-motile** coccobacilli that cling to crystal violet like fake Gram-positive diplococci! And **Stenotrophomonas maltophilia** is the carbapenem trap—**oxidase-negative, DNase-positive**, carrying intrinsic L1 metallo-β-lactamase that wipes out EVERY carbapenem (meropenem/imipenem), making **trimethoprim-sulfamethoxazole (TMP-SMX)** its textbook first-line drug!",
    distractorNotes: [
      "Burkholderia cepacia does not display classic grape-odor pyocyanin metallic β-hemolysis, and meropenem fails completely against Stenotrophomonas maltophilia due to intrinsic L1 metallo-β-lactamase.",
      "Stenotrophomonas maltophilia is oxidase-NEGATIVE (not positive), Pseudomonas fluorescens fails to grow at 42°C, and vancomycin has zero activity against Gram-negative rods.",
      "Acinetobacter baumannii is oxidase-negative (not positive with grape odor), and Elizabethkingia is oxidase-positive and resistant to ampicillin.",
    ],
    sourceCitation:
      "Mahon & Lehman Diagnostic Microbiology 7th Ed. (Nonfermenting GNB) & CLSI M100 Intrinsic Resistance Tables · CAMLPR 2025 DACUM Microbiology (EI)",
    difficulty: "case",
  },
  {
    id: "cap-44",
    discipline: "microbiology",
    moduleId: "mb-6",
    dacumDomain: "PT",
    dacumCode: "MB-PT",
    stem: "Four fastidious Gram-negative pathogens require specialized growth factors or selective atmospheres in the clinical microbiology laboratory: (1) a pleomorphic GNCB from pediatric epiglottitis growing on Chocolate agar and satelliting around Staphylococcus aureus on SBA; (2) an atypical pneumonia pathogen needing L-cysteine and iron on BCYE agar; (3) curved 'seagull-wing' rods from bloody diarrhea incubated at 42°C microaerophilically; and (4) oxidase-positive curved rods turning TCBS agar bright yellow. Match all four accurately.",
    options: [
      "1 = Haemophilus parainfluenzae (V only); 2 = Bordetella pertussis; 3 = Helicobacter pylori; 4 = Vibrio parahaemolyticus",
      "1 = Neisseria meningitidis; 2 = Francisella tularensis; 3 = Shigella dysenteriae; 4 = Aeromonas hydrophila",
      "1 = Haemophilus influenzae (needs X + V); 2 = Legionella pneumophila; 3 = Campylobacter jejuni; 4 = Vibrio cholerae",
      "1 = Haemophilus ducreyi (X only); 2 = Mycoplasma pneumoniae; 3 = Yersinia enterocolitica; 4 = Plesiomonas shigelloides",
    ],
    correctIndex: 2,
    analogyRationale:
      "Match each picky eater to its custom buffet! **Haemophilus influenzae** needs BOTH **X factor (hemin)** AND **V factor (NAD)**—heated blood in Chocolate agar provides both, while on Sheep Blood Agar, β-hemolytic *S. aureus* pops RBCs and leaks V factor so *H. influenzae* orbits it like tiny **satellite** colonies! **Legionella pneumophila** refuses routine blood/chocolate plates and demands **BCYE (Buffered Charcoal Yeast Extract)** loaded with **L-cysteine + ferric iron** (plus rapid urine antigen testing for serogroup 1!). **Campylobacter jejuni** thrives hot at **42°C microaerophilic** (5% O₂, 10% CO₂, 85% N₂) with gull-wing shape and hippurate positivity, while **Vibrio cholerae** ferments sucrose into **bright YELLOW colonies on TCBS**!",
    distractorNotes: [
      "H. parainfluenzae needs ONLY V factor (not X+V), Bordetella grows on Regan-Lowe/Bordet-Gengou rather than BCYE, and V. parahaemolyticus is sucrose-negative (GREEN on TCBS, not yellow).",
      "Neisseria meningitidis grows on standard SBA/Chocolate without X/V satellitism, and Shigella is a non-curved facultative anaerobe growing at 35°C.",
      "H. ducreyi requires only X factor (causes painful chancroid, not epiglottitis), Mycoplasma lacks a cell wall and does not grow on BCYE, and Yersinia prefers 25°C CIN agar.",
    ],
    sourceCitation:
      "Mahon & Lehman Diagnostic Microbiology 7th Ed. (Fastidious GNB, Legionella, Campylobacter & Vibrio) · CAMLPR 2025 DACUM Microbiology (PT)",
    difficulty: "foundational",
  },
  {
    id: "cap-45",
    discipline: "microbiology",
    moduleId: "mb-6",
    dacumDomain: "SF",
    dacumCode: "MB-SF",
    stem: "An aerobic blood culture bottle from a patient who consumed unpasteurized goat cheese while traveling flags positive at 74 hours. The Gram stain reveals tiny, faintly staining Gram-negative coccobacilli resembling 'fine sand.' Subculture grows pinpoint slow colonies on SBA and Chocolate agar (no growth on MAC) that are catalase-positive, oxidase-positive, and rapidly urease-positive. Under Canadian PHAC / provincial sentinel laboratory biosafety rules, what pathogen is suspected and what is the IMMEDIATE action?",
    options: [
      "Suspect Bordetella bronchiseptica; run an open-bench MALDI-TOF direct smear and automated AST card before consulting the microbiologist",
      "Suspect Brucella (RG3); STOP open work, seal in Class II BSC, skip automated ID/MALDI, notify PHL and Occ Health",
      "Suspect Haemophilus influenzae; perform open-bench X and V factor strips on Mueller-Hinton agar and send a routine isolate next week",
      "Suspect Acinetobacter baumannii; subculture to MacConkey agar at 42°C and discard the blood culture bottle in regular municipal waste",
    ],
    correctIndex: 1,
    analogyRationale:
      "**Brucella spp.** is the #1 cause of bacterial laboratory-acquired infections in clinical microbiology labs because just 10–100 aerosolized organisms can infect an entire room! Memorize the **RG3 Sentinel Stop-and-Refer Trio** (**Brucella, Francisella tularensis, Bacillus anthracis**, plus *Burkholderia mallei/pseudomallei* and *Yersinia pestis*): slow tiny 'fine-sand' GNCB from unpasteurized dairy + **catalase+, oxidase+, rapid urease+** = **STOP IMMEDIATELY!** Tape the plates shut, move everything strictly inside a certified **Class II BSC**, NEVER put them on automated ID cards or routine MALDI-TOF (which often misidentifies *Brucella* as *Ochrobactrum* while aerosolizing the bench!), notify the provincial **Public Health Laboratory (PHL)** immediately, and initiate Occupational Health post-exposure follow-up for anyone exposed on the open bench!",
    distractorNotes: [
      "Putting suspected Brucella on open-bench MALDI-TOF or automated panels creates massive infectious aerosols and frequently misidentifies Brucella as Ochrobactrum anthropi!",
      "Haemophilus influenzae grows rapidly on Chocolate agar (not SBA alone) and is urease-variable without matching the unpasteurized dairy slow-growth fine-sand Brucella sentinel profile.",
      "Acinetobacter grows vigorously overnight on MacConkey agar and is oxidase-negative and urease-negative—never handle suspect RG3 cultures openly or discard in regular trash.",
    ],
    sourceCitation:
      "PHAC Canadian Biosafety Standard (CBS 3rd Ed. 2022/2026) & ASM/CPHLN Sentinel Lab Guidelines (Brucella) · CAMLPR 2025 DACUM Microbiology (SF)",
    is2026Update: true,
    canadaUpdateNote:
      "Canadian CPHLN/PHAC sentinel lab guidelines mandate immediate cessation of open-bench work, Class II BSC containment, avoidance of standard automated ID/unvalidated MALDI-TOF, provincial PHL referral, and Occupational Health exposure review for suspect RG3 agents (Brucella, Francisella, B. anthracis).",
    difficulty: "case",
  },
  {
    id: "cap-46",
    discipline: "microbiology",
    moduleId: "mb-7",
    dacumDomain: "SC",
    dacumCode: "MB-SC",
    stem: "Four specimens arrive simultaneously on the anaerobic bacteriology bench with orders for 'Aerobic + Anaerobic Culture': (A) expectorated sputum in a sterile cup, (B) voided midstream urine in a boric acid tube, (C) superficial open leg-ulcer swab in aerobic Amies gel, and (D) purulent fluid aspirated by needle from a deep closed hepatic abscess and transferred immediately into a sealed oxygen-free anaerobic transport vial. Which specimen(s) must be ACCEPTED for anaerobic culture, and why are the others rejected?",
    options: [
      "Accept A, C, and D while rejecting only B, because sputum and open ulcer swabs yield clinically useful anaerobic pathogens if plated rapidly onto BBE agar",
      "Accept all four specimens because modern anaerobic jars eliminate contaminating normal aerobic flora automatically during 48-hour incubation",
      "Reject all four specimens including D, because needle aspirates must be frozen at −20°C before plating to preserve obligate anaerobic spores",
      "Accept ONLY Specimen D (deep abscess aspirate in anaerobic vial); reject A, B, and C due to normal flora contamination and O₂ exposure",
    ],
    correctIndex: 3,
    analogyRationale:
      "Think of anaerobic specimen triage with one golden rule: **'Never culture normal flora, and never invite oxygen to the party!'** The mouth/throat (expectorated sputum), distal urethra (voided urine), and skin/superficial ulcers are swarming with harmless indigenous anaerobes AND blasted with room air—culturing them wastes days reporting meaningless contamination and misleads antibiotic therapy! Only deep, normally sterile closed-site **needle aspirates, sterile body fluids, suprapubic urine, or deep sterile surgical specimens** collected in proper oxygen-free **anaerobic transport tubes/vials** (kept at room temperature, NEVER refrigerated/frozen!) are valid for anaerobic culture!",
    distractorNotes: [
      "Expectorated sputum and superficial wound swabs are heavily contaminated with indigenous mucosal/skin anaerobes and exposed to ambient oxygen—both are strict anaerobic rejection specimens.",
      "Anaerobic jars do NOT suppress contaminating normal anaerobic flora (in fact, they grow indigenous oral/skin anaerobes luxuriously!), causing misleading clinical reports.",
      "Freezing at −20°C kills vegetative obligate anaerobes (like Bacteroides fragilis); anaerobic transport vials are held at room temperature and processed promptly.",
    ],
    sourceCitation:
      "CLSI M56 & Mahon Diagnostic Microbiology 7th Ed. (Anaerobic Specimen Rejection Criteria) · CAMLPR 2025 DACUM Microbiology (SC)",
    difficulty: "foundational",
  },
  {
    id: "cap-47",
    discipline: "microbiology",
    moduleId: "mb-7",
    dacumDomain: "ER",
    dacumCode: "MB-ER",
    stem: "On the anaerobic bench, two distinct clinical isolates and one diarrheal stool algorithm are reviewed: (1) an intra-abdominal abscess aspirate grows large gray colonies with blackened agar on Bacteroides Bile Esculin (BBE) agar and is resistant to kanamycin, vancomycin, and colistin disks; (2) a necrotizing myositis wound yields boxcar-shaped Gram-positive bacilli with classic double-zone β-hemolysis on SBA and a positive Nagler lecithinase test; and (3) a watery inpatient stool tests **GDH-positive / Toxin A&B EIA-negative** on a 2-step Clostridioides difficile algorithm. What are the identifications and exact C. difficile reflex step?",
    options: [
      "1 = Bacteroides fragilis; 2 = Clostridium perfringens; 3 = Reflex discordant GDH+/Toxin− liquid stool to NAAT (PCR) for tcdB toxin gene before finalizing",
      "1 = Fusobacterium nucleatum; 2 = Clostridium tetani; 3 = Report C. difficile NEGATIVE immediately without NAAT because EIA has 100% sensitivity",
      "1 = Prevotella melaninogenica; 2 = Clostridioides difficile; 3 = Repeat GDH testing on three consecutive formed stools to confirm asymptomatic carriage",
      "1 = Bacteroides fragilis; 2 = Bacillus cereus; 3 = Report C. difficile POSITIVE immediately without NAAT because GDH alone confirms toxigenic disease",
    ],
    correctIndex: 0,
    analogyRationale:
      "Three rock-solid anaerobic bench classics! First, **Bacteroides fragilis** is the tough tank of the gut—it thrives in **20% bile + hydrolyzes esculin black on BBE agar** and resists all three special-potency ID disks (**K-V-C: R-R-R**!). Second, **Clostridium perfringens** (gas gangrene!) shows blunt-ended **boxcar Gram-positive rods**, unmistakable **double-zone β-hemolysis** (sharp inner θ-toxin lysis + hazy outer α-toxin/lecithinase ring!), and a positive **Nagler** lecithinase reaction on Egg Yolk Agar. Third, in Canada's **2-step *C. difficile* algorithm**, **GDH** has super high sensitivity (catches BOTH toxigenic and non-toxigenic *C. diff*), while **Toxin A/B EIA** has high specificity (detects active toxin) but lower sensitivity—so a discordant **GDH+ / Toxin−** liquid stool MUST reflex to **NAAT (PCR for toxin gene)**!",
    distractorNotes: [
      "Fusobacterium is kanamycin/colistin-susceptible and bile-sensitive (no growth on BBE), C. tetani shows terminal 'drumstick' spores rather than double-zone boxcars, and Toxin EIA has limited sensitivity (~60–75%) requiring NAAT reflex on GDH+/Toxin− stools.",
      "Prevotella is bile-sensitive (fails on BBE) and forms brick-red fluorescing/black-pigmented colonies on LKV, while testing formed stools for C. difficile is strictly rejected.",
      "Bacillus cereus is an aerobic/facultative spore-former (not an obligate anaerobe), and GDH detects non-toxigenic harmless C. difficile strains too—never report positive on GDH alone!",
    ],
    sourceCitation:
      "AMMI Canada / IDSA Clostridioides difficile Testing Guidelines (2026) & Mahon Diagnostic Microbiology 7th Ed. (Anaerobes) · CAMLPR 2025 DACUM Microbiology (ER)",
    is2026Update: true,
    canadaUpdateNote:
      "Canadian microbiology labs test ONLY unformed liquid stools for Clostridioides difficile using multistep algorithms (GDH + Toxin A/B EIA with NAAT reflex for discordant GDH+/Toxin− results) to balance sensitivity while minimizing over-treatment of asymptomatic carriers.",
    difficulty: "case",
  },
  {
    id: "cap-48",
    discipline: "microbiology",
    moduleId: "mb-7",
    dacumDomain: "QA",
    dacumCode: "MB-QA",
    stem: "During routine CLSI M100 Kirby-Bauer disk diffusion QA review: (1) a Staphylococcus aureus isolate shows erythromycin resistance with a flattened 'D-shaped' clindamycin zone adjacent to the erythromycin disk; (2) a trainee accidentally incubates standard non-fastidious Mueller-Hinton agar (MHA, 4 mm depth, 0.5 McFarland inoculum) in 5% CO₂ instead of ambient air; and (3) a clinician requests Kirby-Bauer disk diffusion for colistin on carbapenem-resistant Acinetobacter. What are the three exact CLSI M100 rules?",
    options: [
      "Report clindamycin Susceptible if zone ≥21 mm; 5% CO₂ improves aminoglycoside zones; colistin disk diffusion is validated by CLSI when MHA depth is 6 mm",
      "Report clindamycin Intermediate; 5% CO₂ alkalinizes MHA falsely enlarging macrolide zones; colistin Etest gradient strips are the sole CLSI-approved method",
      "Report clindamycin RESISTANT (inducible erm D-zone+); 5% CO₂ acidifies MHA shrinking aminoglycoside/macrolide zones; colistin needs BMD",
      "Report clindamycin Susceptible with a comment; 0.5 McFarland equals 1.5 ×10⁶ CFU/mL; colistin requires 6% NaCl MHA supplementation before disk testing",
    ],
    correctIndex: 2,
    analogyRationale:
      "Lock down all three CLSI M100 AST exam favorites! First, a **flattened D-zone** next to erythromycin proves **inducible *erm*-mediated MLS_B resistance**—even if clindamycin looks wide open on its far side, giving clindamycin in vivo rapidly selects constitutive resistance and treatment failure, so **CLSI mandates reporting Clindamycin RESISTANT**! Second, incubating standard MHA (strictly **4 mm depth** + **0.5 McFarland = 1.5 ×10⁸ CFU/mL**) in **5% CO₂** dissolves carbonic acid into the agar, dropping pH—which **shrinks aminoglycoside and macrolide zones (false resistance!)** and enlarges tetracycline zones! Third, **colistin** is a huge sticky cationic polypeptide that barely diffuses through solid agar—so CLSI M100 strictly forbids disk diffusion and mandates **broth microdilution (BMD)**!",
    distractorNotes: [
      "A positive D-zone overrides raw zone diameter (must report Clindamycin Resistant), CO₂ degrades (not improves) aminoglycoside activity, and MHA depth >4 mm shrinks all zones falsely (colistin disk diffusion is invalid at any depth).",
      "CO₂ forms carbonic acid (LOWERING pH, not raising it) which shrinks rather than enlarges macrolide zones, and CLSI M100 rejects both disk diffusion and gradient strips for colistin—mandating broth microdilution.",
      "0.5 McFarland standard corresponds to ~1.5 ×10⁸ CFU/mL (not 10⁶), and colistin is tested via cation-adjusted Mueller-Hinton broth microdilution (never 6% NaCl agar).",
    ],
    sourceCitation:
      "CLSI M100 Performance Standards for Antimicrobial Susceptibility Testing (2026) & CLSI M02 · CAMLPR 2025 DACUM Microbiology (QA)",
    difficulty: "applied",
  },
  {
    id: "cap-49",
    discipline: "microbiology",
    moduleId: "mb-8",
    dacumDomain: "SF",
    dacumCode: "MB-SF",
    stem: "Three early-morning sputum specimens from a patient with cavitary pulmonary lesions and hemoptysis arrive for Mycobacterium tuberculosis complex (MTBC) investigation. Which integrated biosafety, specimen decontamination, rapid microscopy, culture, and molecular workflow aligns with Canadian PHAC and CLSI M48 mycobacteriology standards?",
    options: [
      "Class II BSC + N95/CL3; timed NALC-NaOH; fluorescent Auramine-Rhodamine; MGIT + LJ culture; GeneXpert MTB/RIF for MTBC + rpoB",
      "Digest sputum on the open bench using 10% sulfuric acid for 60 minutes; screen via Gram stain; incubate exclusively on MacConkey agar for 48 hours; confirm rpoB only via 6-week disk diffusion",
      "Process in a chemical fume hood without respiratory PPE; omit NaOH decontamination to preserve normal respiratory flora; incubate solely on solid Löwenstein-Jensen for 8 weeks without liquid culture",
      "Heat-fix smears over an open Bunsen burner flame to kill MTBC before staining; rely solely on negative Kinyoun smear microscopy to lift airborne isolation immediately",
    ],
    correctIndex: 0,
    analogyRationale:
      "Every single step of the TB bench protects the technologist AND beats fast-growing contaminating bacteria! First, manipulate sputa strictly inside a certified **Class II BSC** wearing fit-tested **N95 PPE** (and propagate confirmed MTBC strictly under **CL3 negative-pressure containment**!). Second, **NALC (N-acetyl-L-cysteine)** liquefies thick mucus while **NaOH** kills rapid oral flora—but keep exposure strictly timed (~15 min) before neutralizing with phosphate buffer, or NaOH starts killing the mycobacteria too! Third, fluorescent **Auramine-Rhodamine** scans slides at low power with far higher sensitivity than Ziehl-Neelsen (bright golden-yellow rods on a dark field!). Pair rapid liquid **MGIT** (~1–2 weeks) with solid **LJ**, and run **GeneXpert MTB/RIF** PCR for 2-hour MTBC detection + ***rpoB*** rifampin-resistance prediction!",
    distractorNotes: [
      "Open-bench TB sputum processing creates fatal aerosol risks, Gram stain does not reliably penetrate mycolic-acid cell walls (ghostly beaded appearance), and MacConkey does not support MTBC.",
      "Chemical fume hoods do not HEPA-filter infectious aerosols to the outdoors safely, omitting NALC-NaOH lets oral flora overgrow all TB media, and CLSI mandates liquid (MGIT) + solid media together.",
      "Open Bunsen flames aerosolize sputtering sputum droplets (always use an electric slide warmer inside a BSC!), and a single negative smear never excludes paucibacillary TB.",
    ],
    sourceCitation:
      "Canadian Tuberculosis Standards 8th Ed. (2022/2026), PHAC CBS & CLSI M48 Mycobacteriology · CAMLPR 2025 DACUM Microbiology (SF)",
    difficulty: "applied",
  },
  {
    id: "cap-50",
    discipline: "microbiology",
    moduleId: "mb-8",
    dacumDomain: "SF",
    dacumCode: "MB-SF",
    stem: "An ICU patient's blood culture grows yeast that is **germ-tube NEGATIVE** (excluding Candida albicans), grows well at **42°C**, and produces a low-confidence identification of 'Candida haemulonii' on a legacy biochemical panel before updated MALDI-TOF MS confirms **Candida auris** (fluconazole MIC ≥64 mg/L). Under 2026 PHAC and Canadian Infection Prevention and Control (IPC) standards, why is this yeast an urgent safety and IPC escalation?",
    options: [
      "Candida auris is a strictly dimorphic RG3 mold requiring CL3 airborne negative-pressure rooms, though standard quaternary ammonium wipes eradicate it within 30 seconds",
      "Candida auris causes benign oral thrush only and is universally susceptible to fluconazole, requiring no special environmental disinfection or contact precautions",
      "Multidrug-resistant nosocomial yeast surviving quaternary ammonium wipes (needs bleach/sporicidal or AHP); escalate STAT to IPC for Contact Precautions and public health alert",
      "Candida auris is definitively excluded whenever the germ-tube test is negative, so the MALDI-TOF identification represents a routine calibration drift artifact",
    ],
    correctIndex: 2,
    analogyRationale:
      "Meet the 'superbug yeast' of 2026 Canadian hospitals: ***Candida auris***! First, spot the bench clues: unlike *C. albicans* (which sprouts parallel-walled **germ tubes** in serum within 2–3 h), *C. auris* is **germ-tube negative**, thrives at **42°C**, and notoriously fools older biochemical panels into calling it ***C. haemulonii***! Second, why do PHAC and Canadian IPC teams go on immediate red alert? *C. auris* is frequently **multidrug-resistant** (especially fluconazole, sometimes echinocandins/amphotericin B), colonizes skin/axilla/groin and hospital equipment for weeks, laughs at routine **quaternary ammonium ('quat') surface wipes**, and requires **sporicidal/bleach or accelerated hydrogen peroxide (AHP)** environmental disinfection plus immediate **Contact Precautions** and provincial public health reporting!",
    distractorNotes: [
      "Candida auris is a budding yeast (NOT a dimorphic mold requiring CL3 airborne rooms), and it notoriously SURVIVES standard quaternary ammonium disinfectants!",
      "Candida auris causes invasive candidemia with high ICU mortality and widespread azole/multidrug resistance—requiring immediate strict IPC Contact Precautions.",
      "Candida auris IS germ-tube negative (only C. albicans and C. dubliniensis are germ-tube positive); a MALDI-TOF identification of C. auris following 'C. haemulonii' biochemical output is a classic true positive!",
    ],
    sourceCitation:
      "PHAC Interim IPC Guidance for Candida auris in Canadian Healthcare Settings (2026) & Mahon Diagnostic Microbiology · CAMLPR 2025 DACUM Microbiology (SF)",
    is2026Update: true,
    canadaUpdateNote:
      "In 2026 Canadian microbiology labs, any yeast identified as C. haemulonii on biochemical panels or growing at 42°C (germ-tube negative) must be confirmed via updated MALDI-TOF/CHROMagar Candida Plus; confirmed C. auris triggers immediate IPC Contact Precautions, sporicidal/AHP disinfection, and public health notification.",
    difficulty: "case",
  },
  {
    id: "cap-51",
    discipline: "microbiology",
    moduleId: "mb-8",
    dacumDomain: "ER",
    dacumCode: "MB-ER",
    stem: "Three high-stakes clinical mycology bench cases are evaluated during one week: (1) CSF from an immunocompromised patient tests positive by lateral-flow Cryptococcal Antigen (CrAg LFA), urease-positive, and grows brown-black colonies on Birdseed (Niger seed) agar; (2) sinus scrapings from a DKA patient show broad, ribbon-like pauciseptate hyphae branching at 90° right angles (contrasting with narrow 45° septate hyphae); and (3) a fluffy white mold from a traveler returning from Arizona reveals barrel-shaped alternating arthroconidia on mount inside a BSC. Match all three pathogens and the critical safety stop for Case 3.",
    options: [
      "1 = Candida albicans; 2 = Aspergillus fumigatus (90° pauciseptate); 3 = Histoplasma capsulatum (safe for routine open-bench slide culture)",
      "1 = Cryptococcus neoformans; 2 = Mucorales (90° vs Aspergillus 45°); 3 = Coccidioides (STOP, seal in Class II BSC & refer!)",
      "1 = Cryptococcus neoformans; 2 = Fusarium spp. (45° septate); 3 = Blastomyces dermatitidis (broad-based yeast at 25°C, safe outside BSC)",
      "1 = Malassezia furfur; 2 = Aspergillus niger; 3 = Trichophyton rubrum (benign dermatophyte requiring no biosafety precautions)",
    ],
    correctIndex: 1,
    analogyRationale:
      "Three cornerstone mycology pearls every CAMLPR candidate must nail cold! Case 1: **Cryptococcus neoformans** produces **phenoloxidase** turning caffeic acid in **Birdseed (Niger seed) agar** into dark brown-black melanin colonies, is strongly **urease-positive**, and is detected rapidly with near-100% sensitivity by **CrAg LFA** (far outperforming legacy India ink!). Case 2: **Mucorales (*Rhizopus*/*Mucor*)** in DKA shows wide, crumpled **ribbon-like pauciseptate hyphae branching at 90° right angles**—whereas **Aspergillus** shows uniform, narrow **septate hyphae branching at acute 45° angles**! Case 3: **Coccidioides** mold phase produces tiny, lightweight **barrel-shaped alternating arthroconidia** that drift into air at the slightest vibration—**NEVER open or make slide cultures outside a Class II BSC**; tape shut and refer to the provincial lab immediately!",
    distractorNotes: [
      "Candida albicans is urease-negative and cream-colored (not melanin-brown on Birdseed), Aspergillus shows narrow 45° SEPTATE hyphae (not broad 90° pauciseptate), and Histoplasma is a dangerous RG3 dimorphic mold NEVER worked on open benches!",
      "Broad 90° pauciseptate ribbons belong to Mucorales (not septate 45° Fusarium), and Blastomyces forms mold (lollipops) at 25°C and broad-based budding yeast at 37°C—also a strict BSC dimorphic hazard!",
      "Malassezia furfur is lipophilic (olive-oil overlay, spaghetti-and-meatballs skin), and alternating barrel-shaped arthroconidia from an Arizona traveler warn of RG3 Coccidioides—not benign Trichophyton!",
    ],
    sourceCitation:
      "Mahon & Lehman Diagnostic Microbiology 7th Ed. (Clinical Mycology) & PHAC RG3 Dimorphic Fungi Biosafety · CAMLPR 2025 DACUM Microbiology (ER)",
    difficulty: "case",
  },
  {
    id: "cap-52",
    discipline: "microbiology",
    moduleId: "mb-9",
    dacumDomain: "RC",
    dacumCode: "MB-RC",
    stem: "A traveler returning from West Africa 10 days ago presents to the emergency department with fever 39.7°C, jaundice, and PLT = 44 ×10⁹/L. STAT Giemsa-stained thick and thin EDTA blood smears are examined: the thick smear confirms heavy parasitemia, while the thin smear reveals normal-sized RBCs containing multiple delicate ring trophozoites per cell (including marginal appliqué/accolé forms and double chromatin 'headphone' dots), banana/crescent-shaped gametocytes, and a calculated parasitemia of 6.8%. Identify the species, immediate reporting duty, and key morphologic distinction from Babesia microti.",
    options: [
      "Plasmodium vivax (enlarged RBCs with Schüffner dots); release routinely tomorrow morning; Babesia differs by producing crescent-shaped gametocytes",
      "Plasmodium malariae (band forms, 72h fever); no urgent call needed since <10% parasitemia is mild; Babesia differs by producing abundant golden hemozoin pigment",
      "Babesia microti (intracellular rings with banana gametocytes); report routinely to outpatient clinic; Plasmodium falciparum never shows multiple rings per RBC",
      "Plasmodium falciparum (medical emergency, >5% hyperparasitemia); phone STAT with species and % parasitemia; Babesia forms Maltese Cross tetrads without pigment",
    ],
    correctIndex: 3,
    analogyRationale:
      "Memorize the two-slide STAT Malaria workflow: **Thick smear = Sensitivity** (lyses RBCs to concentrate parasites ~20× for detection), **Thin smear = Specificity & Count** (fixes intact RBCs to identify species and calculate **% parasitemia**)! Spot ***Plasmodium falciparum*** in three seconds: **normal-sized RBCs**, **multiple delicate rings** per cell with **double chromatin headphones** and rim-hugging **appliqué/accolé forms**, plus unmistakable **banana/crescent gametocytes**! Because *P. falciparum* sequesters in brain capillaries (cerebral malaria) and >5% parasitemia defines severe hyperparasitemia, **telephone a STAT critical value immediately** (target turnaround ≤2 hours in Canada!) so urgent IV artesunate starts! Contrast with ***Babesia microti*** (tick-borne): rings look similar, but *Babesia* forms **Maltese Cross tetrads** with **ZERO hemozoin pigment** and **ZERO gametocytes**!",
    distractorNotes: [
      "Plasmodium vivax enlarges RBCs with Schüffner stippling and amoeboid trophozoites (never crescent gametocytes), and Babesia NEVER produces gametocytes.",
      "Plasmodium malariae causes band-form trophozoites and rosette schizonts (not crescent gametocytes), >5% P. falciparum is severe hyperparasitemia, and Babesia lacks hemozoin pigment.",
      "Banana/crescent gametocytes are strictly pathognomonic for Plasmodium falciparum—Babesia microti never forms gametocytes and lacks dark hemozoin pigment.",
    ],
    sourceCitation:
      "CATMAT Canadian Recommendations for Malaria (PHAC) & CLSI M15 Laboratory Diagnosis of Blood-Borne Parasites · CAMLPR 2025 DACUM Microbiology (RC)",
    difficulty: "case",
  },
  {
    id: "cap-53",
    discipline: "microbiology",
    moduleId: "mb-9",
    dacumDomain: "SC",
    dacumCode: "MB-SC",
    stem: "Across Canadian parasitology laboratories, stool specimens for routine Ova and Parasites (O&P) are preserved in SAF (Sodium Acetate–Acetic Acid–Formalin) rather than legacy mercury-containing PVA. From three SAF-preserved diarrheal stools: (1) a pear-shaped trophozoite with two nuclei, central axonemes, and a 'falling-leaf' motility history; (2) an amebic trophozoite with a pinpoint central bull's-eye karyosome and ingested erythrocytes in its cytoplasm; and (3) 4–6 µm round bright-red oocysts visible on Modified Acid-Fast (Kinyoun) stain. Match the SAF advantage and all three parasites.",
    options: [
      "SAF is mercury-free and supports both concentration and permanent Iron Hematoxylin/Trichrome staining; 1 = Giardia duodenalis; 2 = Entamoeba histolytica; 3 = Cryptosporidium spp.",
      "SAF contains mercuric chloride for better cyst fixation; 1 = Trichomonas vaginalis; 2 = Entamoeba coli; 3 = Cyclospora cayetanensis (4–6 µm)",
      "SAF preserves live motile trophozoites for 72 hours; 1 = Chilomastix mesnili; 2 = Entamoeba dispar (erythrophagocytic); 3 = Enterobius vermicularis",
      "SAF replaces permanent staining so wet mounts alone suffice; 1 = Balantidium coli; 2 = Endolimax nana; 3 = Taenia saginata",
    ],
    correctIndex: 0,
    analogyRationale:
      "In Canada, **SAF (Sodium Acetate–Acetic Acid–Formalin)** is the beloved single-vial O&P workhorse—completely **mercury-free** (eliminating toxic mercuric chloride PVA waste!) while working smoothly for BOTH formalin-ether/ethyl acetate concentration AND permanent Iron Hematoxylin/Trichrome stains! Now recognize the classic trio: (1) **Giardia duodenalis** (smile-face pear trophozoite with 2 nuclei, sucking disc, falling-leaf motility + 4-nuclei oval cyst); (2) **Entamoeba histolytica** (the ONLY pathogen confirmed microscopically over harmless identical twin *E. dispar* when you spot **ingested RBCs / erythrophagocytosis** inside the trophozoite—otherwise require antigen/PCR!); and (3) **Cryptosporidium spp.** (tiny **4–6 µm** bright-red spheres on **Modified Acid-Fast Kinyoun** stain—smaller than *Cyclospora* 8–10 µm and notoriously resistant to pool chlorine!).",
    distractorNotes: [
      "SAF is strictly mercury-free (legacy Schaudinn/PVA contained mercury), Trichomonas vaginalis is a urogenital flagellate, Entamoeba coli has an eccentric karyosome and 8-nuclei cysts without RBC ingestion, and Cyclospora oocysts are larger (8–10 µm).",
      "SAF fixes and kills parasites immediately (freezing morphology, not keeping them motile), and non-pathogenic Entamoeba dispar does NOT exhibit erythrophagocytosis.",
      "Permanent staining of SAF concentrates/smears remains mandatory for reliable protozoan identification; Balantidium coli is a huge ciliate and Taenia/Enterobius are helminths.",
    ],
    sourceCitation:
      "Garcia Diagnostic Medical Parasitology 6th Ed. & Ontario/Canadian Parasitology SAF O&P Guidelines · CAMLPR 2025 DACUM Microbiology (SC)",
    difficulty: "foundational",
  },
  {
    id: "cap-54",
    discipline: "microbiology",
    moduleId: "mb-9",
    dacumDomain: "SC",
    dacumCode: "MB-SC",
    stem: "Two diagnostic virology cases reach the specimen receiving and serology benches. First, a clinic submits a nasopharyngeal swab for multiplex respiratory viral PCR collected on a wooden-shaft calcium-alginate swab placed in dry sterile saline. Second, a patient recovering from acute viral hepatitis yields: **HBsAg = NEGATIVE**, **Anti-HBs = NEGATIVE**, **Anti-HBc IgM = POSITIVE**, and **HIV 4th-gen Ag/Ab Combo = NON-REACTIVE**. What pre-analytical correction is required for the viral swab, and what hepatitis phase plus HIV assay advantage apply?",
    options: [
      "Accept the calcium-alginate wooden swab because dry saline preserves RNA; hepatitis serology indicates successful Hepatitis B vaccination; 4th-gen HIV detects IgM antibodies only",
      "Reject wooden/alginate swabs (use flocked synthetic in VTM); HBV window period (Anti-HBc IgM+); 4th-gen HIV adds p24 Ag to shorten window",
      "Vortex the wooden swab in bleach buffer to neutralize alginate; hepatitis serology indicates chronic active Hepatitis B carrier state; 4th-gen HIV replaces confirmatory HIV-1/2 differentiation",
      "Accept calcium-alginate swabs exclusively for DNA viruses; hepatitis serology proves resolved immunity from past HBV infection; 4th-gen HIV detects HIV-1 RNA via reverse transcription",
    ],
    correctIndex: 1,
    analogyRationale:
      "Two classic virology exam traps in one shot! Trap 1: **Wooden shafts** leach toxic wood resins/formaldehyde and **calcium-alginate tips** directly inactivate enveloped viruses and poison Taq PCR polymerase—ALWAYS reject them and collect viral PCR/culture strictly on **flocked nylon/synthetic/polyester swabs in Viral/Universal Transport Medium (VTM/UTM)**! Trap 2: Picture the **Hepatitis B Window Period** like the brief twilight between sunset (**HBsAg** just cleared to NEGATIVE!) and sunrise (**Anti-HBs** hasn't climbed to POSITIVE yet!). During that dark gap, **Anti-HBc IgM** is the ONLY glowing lighthouse proving acute HBV infection! Meanwhile, **4th-generation HIV Ag/Ab combo** shrinks the early HIV window to ~2–3 weeks by catching viral **p24 antigen** weeks before antibodies appear!",
    distractorNotes: [
      "Wooden and calcium-alginate swabs strongly inhibit viral PCR and inactivate viruses; vaccinated individuals show ONLY Anti-HBs POSITIVE (Anti-HBc negative!), and 4th-gen HIV detects both p24 Ag and HIV-1/2 Ab.",
      "Chronic HBV carriers stay HBsAg-POSITIVE >6 months (here HBsAg is negative), bleach destroys viral RNA, and reactive 4th-gen HIV screens still require supplemental HIV-1/2 antibody differentiation/RNA confirmation.",
      "Resolved past HBV immunity requires Anti-HBs POSITIVE + Anti-HBc IgG POSITIVE (not isolated Anti-HBc IgM), and 4th-gen HIV detects p24 protein antigen—not viral RNA.",
    ],
    sourceCitation:
      "PHAC HIV Screening Guidelines (2026), Mahon Diagnostic Microbiology 7th Ed. (Diagnostic Virology) & CLSI M41 · CAMLPR 2025 DACUM Microbiology (SC)",
    is2026Update: true,
    canadaUpdateNote:
      "Canadian laboratories use flocked synthetic swabs in VTM/UTM for viral NAAT and 4th-generation HIV-1/2 Ag/Ab combo assays (detecting p24 antigen + antibodies) followed by HIV-1/2 differentiation and RNA reflex per PHAC algorithms.",
    difficulty: "applied",
  },
  {
    id: "cap-55",
    discipline: "microbiology",
    moduleId: "mb-10",
    dacumDomain: "ER",
    dacumCode: "MB-ER",
    stem: "A clinical microbiology lab using MALDI-TOF mass spectrometry encounters two notorious bench pitfalls on the same morning: (1) an α-hemolytic Gram-positive diplococcus from blood culture scores closely between Streptococcus pneumoniae and Streptococcus mitis/oralis; and (2) a lactose-negative, non-motile, H₂S-negative, lysine-negative, gas-negative Gram-negative rod from bloody stool is reported by MALDI-TOF as 'Escherichia coli (score 2.24)'. Why does MALDI-TOF fail to separate these exact organism pairs, and what mandatory bench tie-breakers resolve them?",
    options: [
      "MALDI-TOF cannot ionize Gram-positive cell walls; resolve S. pneumoniae with bacitracin disk and resolve Shigella by repeating MALDI-TOF with formic acid extraction alone",
      "MALDI-TOF measures DNA sequence mutations directly; resolve S. pneumoniae by catalase testing and resolve Shigella by oxidase and MacConkey lactose fermentation",
      "MALDI-TOF scores >2.0 guarantee species accuracy with zero exceptions; release both blood and stool isolates directly as S. mitis and E. coli without manual testing",
      "Both organism pairs share nearly identical ribosomal protein spectra; resolve S. pneumoniae via optochin susceptibility (≥14 mm) and bile solubility, and resolve Shigella via motility/TSI/LIA/serotyping",
    ],
    correctIndex: 3,
    analogyRationale:
      "MALDI-TOF MS is a blazingly fast laser scale that weighs abundant **ribosomal proteins**—and because ***E. coli* and *Shigella*** (genetically the same species!) and ***S. pneumoniae* and *S. mitis/oralis*** have almost twin ribosomal protein fingerprints, MALDI-TOF routinely calls *Shigella* '*E. coli*' and blurs *S. pneumoniae* with viridans streptococci! Even a shiny green score of 2.24 MUST NEVER override classic bench microbiology on these exact pairs! Always run **optochin disk (P-disk ≥14 mm) + bile solubility (10% sodium deoxycholate lysis)** to confirm *S. pneumoniae*, and check **motility, TSI (K/A no gas/H₂S), LIA (K/A), indole/acetate, and *Shigella* antisera serotyping** on any lactose-negative non-motile stool '*E. coli*'!",
    distractorNotes: [
      "MALDI-TOF easily ionizes Gram-positive organisms (especially with formic acid overlay), bacitracin identifies Group A Strep (S. pyogenes)—not S. pneumoniae—and formic acid still cannot separate E. coli from Shigella on standard databases.",
      "MALDI-TOF analyzes ribosomal PROTEIN mass-to-charge (m/z) profiles (not DNA sequencing!), both S. pneumoniae and S. mitis are catalase-negative, and both E. coli and Shigella are oxidase-negative.",
      "Releasing Shigella dysenteriae/flexneri as 'E. coli' or missing invasive S. pneumoniae bacteremia due to blind trust in MALDI scores >2.0 is one of the highest-risk modern clinical microbiology errors.",
    ],
    sourceCitation:
      "CLSI M58 Methods for Identification by MALDI-TOF MS (2026) & Mahon Diagnostic Microbiology 7th Ed. · CAMLPR 2025 DACUM Microbiology (ER)",
    is2026Update: true,
    canadaUpdateNote:
      "CLSI M58 and Canadian laboratory SOPs mandate supplemental bench verification whenever MALDI-TOF encounters closely related ribosomal pairs: optochin + bile solubility for S. pneumoniae vs S. mitis/oralis, and motility/biochemicals/serotyping for Shigella vs E. coli.",
    difficulty: "applied",
  },
  {
    id: "cap-56",
    discipline: "microbiology",
    moduleId: "mb-10",
    dacumDomain: "QA",
    dacumCode: "MB-QA",
    stem: "Inspecting a Real-Time RT-PCR respiratory run reveals three findings: Specimen A shows Target Ct = 17.5 (Internal Control Ct = 26.8); Specimen B shows Target = Undetected AND Internal Control = Undetected; and the No-Template Control (NTC) amplifies Target at Ct = 28.9. How must the MLT interpret all three curves and address laboratory molecular workflow?",
    options: [
      "Specimen A has a very low viral load (high Ct = high load); report Specimen B Negative; release Specimen A because NTC Ct >25 is acceptable background",
      "Specimen A has a high viral load; repeat Specimen B alone; ignore the positive NTC as long as the positive control amplified below Ct 30",
      "Lower Ct = higher load; Specimen B is INVALID (inhibition/extraction fail); positive NTC rejects ENTIRE run—audit unidirectional workflow",
      "Both Specimen A and Specimen B are positive because any Internal Control failure defaults to presumptive positive; re-extract the NTC using amplified post-PCR tubes",
    ],
    correctIndex: 2,
    analogyRationale:
      "Read Real-Time PCR curves like a rocket countdown: the MORE viral RNA you start with, the EARLIER fluorescence rockets across the threshold—so **LOWER Ct = HIGHER viral load** (inverse logarithmic scale: ~3.3 cycles ≈ 10-fold difference!). Now check the two safety gates: (1) **Specimen B** has an **Undetected Internal Control**—meaning something poisoned Taq polymerase (mucus/heme/heparin inhibitor) or nucleic acid extraction failed! Calling it 'Negative' would release a dangerous **false negative**—report **INVALID** and re-extract/dilute! (2) A positive **No-Template Control (NTC)** means reagent or **amplicon carryover contamination** infected the run—**REJECT THE ENTIRE RUN** immediately, decontaminate with bleach/UV, replace aliquots, and strictly enforce **unidirectional room workflow** (Clean Master Mix → Extraction → Amplification/Post-PCR—NEVER carry coats/pipettes backward!).",
    distractorNotes: [
      "Ct is INVERSELY related to target load (Ct 17.5 is VERY HIGH viral load, not low), Specimen B cannot be reported Negative when its Internal Control failed, and ANY specific target amplification in the NTC invalidates the run.",
      "Ignoring a positive NTC risks releasing widespread false-positive patient results across the entire plate—the whole run must be rejected and investigated.",
      "An Internal Control failure signifies inhibition or extraction failure (INVALID, never presumptive positive), and bringing post-PCR amplified tubes back into extraction/pre-PCR rooms destroys unidirectional contamination control!",
    ],
    sourceCitation:
      "CLSI MM03 Molecular Diagnostic Methods & Mahon Diagnostic Microbiology 7th Ed. (Real-Time PCR QC) · CAMLPR 2025 DACUM Microbiology (QA)",
    difficulty: "applied",
  },
  {
    id: "cap-57",
    discipline: "microbiology",
    moduleId: "mb-10",
    dacumDomain: "PR",
    dacumCode: "MB-PR",
    stem: "CSF and blood cultures from a 19-year-old university residence student grow oxidase-positive, Gram-negative intracellular diplococci that ferment glucose and maltose (negative for lactose and sucrose), confirming Neisseria meningitidis. A colleague whose cousin lives in the same dormitory asks for the student's name and room number so the family can take precautions. What are the MLT's exact biosafety, critical-reporting, public-health, and privacy obligations in Canada?",
    options: [
      "Work in a Class II BSC; phone STAT critical call with read-back; notify Public Health (legally authorized); refuse patient identity to colleague under PHIPA/PIPEDA",
      "Process cultures on the open bench since Neisseria is RG1; withhold Public Health notification until the student signs a written privacy waiver; warn the colleague privately so roommates can seek antibiotics faster",
      "Report only to the attending physician because Canadian health privacy laws strictly forbid laboratories from notifying provincial Public Health without patient consent",
      "Delay physician notification until penicillin MICs finish at 48 hours; post an anonymous outbreak notice on the hospital cafeteria board to alert university students",
    ],
    correctIndex: 0,
    analogyRationale:
      "**Neisseria meningitidis** brings together biosafety, critical action, public health law, and ethics in one perfect CAMLPR PR capstone! First, handle suspected *N. meningitidis* isolates strictly inside a **Class II BSC** (aerosol laboratory-acquired meningococcemia can be rapidly fatal!). Second, **telephone the STAT critical result** immediately to the attending physician with read-back. Third, Canadian provincial Public Health statutes legally **mandate** reporting invasive meningococcal disease directly to **local/provincial Public Health** (which is an explicit statutory exemption under PHIPA/PIPEDA so Public Health—NOT the lab tech!—conducts rapid contact tracing and ciprofloxacin/rifampin prophylaxis!). Fourth, **strictly protect patient confidentiality**—never share names or details with curious colleagues or relatives!",
    distractorNotes: [
      "Neisseria meningitidis poses serious laboratory aerosol risk (requires Class II BSC), statutory public health reporting never waits for a patient privacy waiver, and disclosing a patient's name to a colleague is a serious PHIPA/PIPEDA privacy breach.",
      "Provincial communicable-disease legislation legally mandates laboratory reporting of notifiable pathogens to Public Health without requiring patient consent.",
      "CSF/blood Gram stain and culture confirmation of N. meningitidis require immediate STAT notification—never a 48-hour AST delay—and unauthorized public notices violate both hospital policy and privacy law.",
    ],
    sourceCitation:
      "PHAC Invasive Meningococcal Disease Guidelines, PHIPA/PIPEDA Privacy Law & CAMLPR 2025 DACUM Professionalism (PR)",
    difficulty: "case",
  },
  {
    id: "cap-58",
    discipline: "microbiology",
    moduleId: "mb-7",
    dacumDomain: "QA",
    dacumCode: "MB-QA",
    stem: "Two automated susceptibility QA alerts fire on the same afternoon: (1) a Staphylococcus aureus wound isolate reads Susceptible to oxacillin on a legacy disk yet tests **Resistant to cefoxitin** (zone 16 mm, mecA-positive); and (2) a urine isolate identified as **Proteus mirabilis** outputs 'Susceptible to Nitrofurantoin and Colistin' on an automated AST card. What CLSI M100 rules govern both flags?",
    options: [
      "Trust the susceptible oxacillin disk over cefoxitin to spare vancomycin; release Proteus mirabilis as susceptible to nitrofurantoin because local strains frequently lose intrinsic resistance",
      "Report MRSA (cefoxitin overrides oxacillin for mecA/PBP2a); halt and verify Proteus ID/AST due to intrinsic nitrofurantoin/colistin resistance",
      "Report S. aureus as MSSA with a footnote recommending cefazolin; suppress only colistin while releasing nitrofurantoin as first-line therapy for Proteus cystitis",
      "Repeat cefoxitin incubation at 42°C for 48 hours to reverse PBP2a induction; confirm Proteus nitrofurantoin susceptibility by Kirby-Bauer on anaerobic BBE agar",
    ],
    correctIndex: 1,
    analogyRationale:
      "Two CLSI M100 QA shields that catch life-threatening susceptibility errors every week! Shield 1: **Cefoxitin** is a far stronger inducer of the *mecA* gene (PBP2a) than oxacillin—so whenever **cefoxitin is resistant (≤21 mm for *S. aureus*)**, CLSI M100 mandates reporting the isolate as **MRSA (resistant to oxacillin and all routine β-lactams except ceftaroline!)**, even if an oxacillin test looked falsely susceptible! Shield 2: Use **CLSI M100 Intrinsic Resistance tables** as an automatic bullshit detector! ***Proteus* spp.** are **intrinsically resistant** to **nitrofurantoin, colistin/polymyxin B, and tetracyclines**—if an automated card ever prints 'Proteus mirabilis: Susceptible to Nitrofurantoin + Colistin', STOP! Either the organism ID is wrong or the AST well was mixed/contaminated!",
    distractorNotes: [
      "Reporting a cefoxitin-resistant/mecA+ MRSA as MSSA leads to lethal β-lactam treatment failure, and true intrinsic resistance (Proteus to nitrofurantoin/colistin) is species-wide—'susceptible' signals an ID/AST error!",
      "Cefazolin fails against MRSA (mecA/PBP2a confers resistance to cefazolin), and nitrofurantoin is intrinsically inactive against Proteus mirabilis.",
      "Higher temperature (42°C) actually suppresses PBP2a expression (causing false susceptibility—MRSA is incubated at 33–35°C!), and BBE agar is for obligate anaerobic Bacteroides, not Proteus AST.",
    ],
    sourceCitation:
      "CLSI M100 (Cefoxitin MRSA Surrogate & Appendix B Intrinsic Resistance Tables, 2026) · CAMLPR 2025 DACUM Microbiology (QA)",
    difficulty: "applied",
  },
  {
    id: "cap-59",
    discipline: "microbiology",
    moduleId: "mb-8",
    dacumDomain: "RC",
    dacumCode: "MB-RC",
    stem: "Two urgent events occur on the microbiology bench: (1) a neonatal CSF Gram stain reveals small Gram-positive rods that grow with narrow β-hemolysis on SBA, test catalase-positive and CAMP-positive, and exhibit tumbling motility at 25°C; and (2) a confirmed propagated culture isolate of Mycobacterium tuberculosis must be shipped by road courier to the provincial reference laboratory for second-line susceptibility testing. Identify the neonatal pathogen, its STAT reporting requirement, and the exact Canadian TDG shipping category for the M. tuberculosis culture.",
    options: [
      "Streptococcus agalactiae (GBS); report routinely after 24h AST; ship M. tuberculosis culture as Exempt Human Specimen in a padded envelope",
      "Corynebacterium jeikeium (skin contaminant); cancel workup; ship M. tuberculosis culture as Category B (UN 3373) in basic leak-proof bagging",
      "Listeria monocytogenes; hold until 5-day cold enrichment confirms ID; ship M. tuberculosis culture as Category B (UN 3373) since only primary sputa are Category A",
      "Listeria monocytogenes; phone neonatal CSF Gram stain STAT (intrinsic cephalosporin resistance—needs ampicillin); ship propagated M. tuberculosis culture as Category A (UN 2814, P620)",
    ],
    correctIndex: 3,
    analogyRationale:
      "Watch both critical-care and regulatory rules click together! First, neonatal CSF showing **catalase-positive, narrow β-hemolytic, CAMP-positive ('block' hemolysis) Gram-positive rods with 25°C tumbling motility** is ***Listeria monocytogenes***—a STAT neonatal meningitis emergency! Calling the CSF Gram stain immediately is life-saving because empiric cephalosporins (ceftriaxone/cefotaxime) **FAIL COMPLETELY** against *Listeria* (intrinsic resistance—clinicians must add **ampicillin** immediately!). Second, master the classic Canadian **TDG (Transport of Dangerous Goods)** trap: while an unprocessed diagnostic patient sputum specimen ships as Category B (`UN 3373`), a **propagated culture isolate of *Mycobacterium tuberculosis*** is strictly **Category A (`UN 2814` — Infectious Substance Affecting Humans)** requiring certified **P620 triple packaging** and a TDG-certified shipper!",
    distractorNotes: [
      "Group B Strep (S. agalactiae) is a catalase-NEGATIVE Gram-positive coccus (not catalase+ motile rod), and propagated M. tuberculosis cultures are NEVER Exempt Human Specimens.",
      "Listeria monocytogenes is a lethal neonatal CNS pathogen (never dismiss CSF Gram-positive rods as harmless diphtheroids without catalase/motility/CAMP!), and propagated TB cultures require Category A UN 2814, not UN 3373.",
      "Waiting 5 days for cold enrichment in neonatal meningitis is lethal, and TDG classifies the propagated TB CULTURE (high concentration) as Category A UN 2814—whereas routine uncultured patient sputa ship Category B UN 3373!",
    ],
    sourceCitation:
      "Transport Canada TDG Regulations (Category A UN 2814 vs Category B UN 3373) & Mahon Diagnostic Microbiology 7th Ed. (Listeria) · CAMLPR 2025 DACUM Microbiology (RC)",
    difficulty: "case",
  },
  {
    id: "cap-60",
    discipline: "microbiology",
    moduleId: "mb-10",
    dacumDomain: "PR",
    dacumCode: "MB-PR",
    stem: "An inpatient ward nurse telephones the microbiology bench asking the technologist to 'make an exception and run Clostridioides difficile PCR anyway' on a solid, formed stool specimen, and simultaneously requests full identification and AST on four distinct bacterial morphotypes growing from a midstream urine specimen containing >20 squamous epithelial cells/LPF. Guided by Choosing Wisely Canada diagnostic stewardship and CAMLPR PR standards, what is the most professional response?",
    options: [
      "Run the C. difficile PCR and full 4-organism urine AST immediately to maintain positive interprofessional relations, adding a small disclaimer note to the chart",
      "Refuse abruptly without explanation and file a formal disciplinary complaint against the nurse before offering any specimen recollection guidance",
      "Respectfully explain colonization/contamination harms, uphold rejection SOPs, document the call, and guide proper recollection",
      "Approve the formed stool PCR because NAAT distinguishes asymptomatic colonization from active colitis, while rejecting only the contaminated midstream urine",
    ],
    correctIndex: 2,
    analogyRationale:
      "Great microbiology is as much about **NOT reporting misleading noise** as finding true pathogens! Under **Choosing Wisely Canada** and **CAMLPR PR (Professionalism & Interprofessional Collaboration)** standards: (1) testing **formed stool** for *C. difficile* by PCR merely catches harmless asymptomatic carriers (up to 10–15% of inpatients!), exposing them to unnecessary oral vancomycin/fidaxomicin and isolation; (2) working up **4 mixed morphotypes** from a urine teeming with squamous epithelial cells (>20/LPF = periurethral skin contamination!) drives broad-spectrum antibiotic harm without treating true UTI! The gold-standard professional response is calm, respectful, evidence-based education—explain *why* the SOP protects the patient, document clearly, and help the team recollect cleanly if symptoms truly warrant testing!",
    distractorNotes: [
      "Accommodating invalid 'exceptions' knowingly generates clinically harmful false-positive reports and fuels antimicrobial resistance—patient safety supersedes convenience.",
      "Hostile refusal without constructive explanation damages interprofessional trust and fails CAMLPR collaborative communication expectations.",
      "PCR/NAAT detects the toxin GENE even in asymptomatic carriers—it CANNOT distinguish colonization from active colitis on formed stool, which is precisely why formed stools must be rejected!",
    ],
    sourceCitation:
      "Choosing Wisely Canada (Diagnostic Stewardship in Microbiology) & CAMLPR 2025 DACUM Professionalism (PR)",
    difficulty: "applied",
  },
  // =========================================================================
  // TRANSFUSION MEDICINE SCIENCE — Capstone Bank (cap-61 to cap-80)
  // Modules: tm-5(4), tm-6(3), tm-7(5), tm-8(7), tm-4(1)
  // Domains: SC(2), PT(2), EI(2), RC(3), ER(2), SF(3), PR(4), QA(2)
  // Correct Indices: 0(5), 1(5), 2(5), 3(5)
  // =========================================================================
  {
    id: "cap-61",
    discipline: "transfusion",
    moduleId: "tm-5",
    dacumDomain: "PT",
    dacumCode: "TM-PT",
    stem: "On an 11-cell IAT antibody identification panel (autocontrol negative), a patient's plasma reacts 2+ at AHG with exactly 3 cells—all matching Jk(a+)—and is non-reactive (0) with 8 cells (all Jk(a−)). On the 8 non-reactive cells, Fyᵃ appears only on heterozygous Fy(a+b+) cells and never on a homozygous Fy(a+b−) cell. What two panel-interpretation rules govern anti-Fyᵃ exclusion and anti-Jkᵃ confirmation?",
    options: [
      "Anti-Fyᵃ needs homozygous Fy(a+b−) exclusion (dosage); anti-Jkᵃ meets Rule of Three (≥3+ / ≥3− cells) plus patient Jk(a−) phenotype",
      "Anti-Fyᵃ IS safely excluded by heterozygous Fy(a+b+) cells because Duffy never exhibits dosage; anti-Jkᵃ requires at least 6 reactive cells before reporting",
      "Both anti-Fyᵃ and anti-Jkᵃ are excluded because a negative autocontrol rules out all clinically significant IgG alloantibodies",
      "Anti-Jkᵃ cannot be confirmed unless immediate-spin (IS) agglutination is present, because Kidd antibodies are strictly cold-reactive IgM antibodies",
    ],
    correctIndex: 0,
    analogyRationale:
      "Think of **dosage** like turning up stereo speakers: a **homozygous** cell (`Fy(a+b−)`) blasts double the `Fyᵃ` antigen volume, whereas a **heterozygous** cell (`Fy(a+b+)`) plays at half volume! Weak antibodies in the **dosage systems — 'Kids Really Prefer Duffy's M&Ms' (Kidd, Rh [C/c/E/e], Duffy, MNS)** — may whisper right past a heterozygous cell and look falsely negative! Therefore, you NEVER rule out `anti-Fyᵃ` until a **homozygous `Fy(a+b−)`** cell tests cleanly negative (using selected cells!). Meanwhile, `anti-Jkᵃ` hits **3 reactive `Jk(a+)` cells and ≥3 non-reactive `Jk(a−)` cells**—satisfying the statistical **Rule of Three (p ≤ 0.05)**—and confirming the patient's own RBCs phenotype **`Jk(a−)`** seals the case!",
    distractorNotes: [
      "Duffy (Fyᵃ/Fyᵇ) classically exhibits dosage—ruling out anti-Fyᵃ on heterozygous Fy(a+b+) cells risks missing a weak underlying anti-Fyᵃ—and the statistical Rule of Three requires ≥3 reactive and ≥3 non-reactive cells, not 6.",
      "A negative autocontrol excludes autoantibodies (or circulating sensitized transfused RBCs) and is actually the EXPECTED finding for true alloantibodies like anti-Jkᵃ!",
      "Kidd antibodies (anti-Jkᵃ/Jkᵇ) are warm-reactive IgG complement-binding antibodies detected at AHG—NOT cold-reactive IS IgM antibodies.",
    ],
    sourceCitation:
      "Harmening Modern Blood Banking 7th Ed. (Antibody Identification & Rule of Three) & CSA Z902 · CAMLPR 2025 DACUM Transfusion Medicine (PT)",
    difficulty: "case",
  },
  {
    id: "cap-62",
    discipline: "transfusion",
    moduleId: "tm-5",
    dacumDomain: "EI",
    dacumCode: "TM-EI",
    stem: "A patient's plasma exhibits mixed 1+ to 2+ reactions across 8 of 11 untreated IAT panel cells (autocontrol negative), preventing single-specificity resolution. When the 11-cell panel is pretreated with **ficin** proteolytic enzyme, reactivity completely VANISHES on cells carrying Fyᵃ, M, and S antigens, while reactivity STRENGTHENS sharply to 3+–4+ exclusively on cells carrying the E and Jkᵃ antigens. Which enzyme-susceptibility rule explains this clean separation?",
    options: [
      "Ficin destroys Rh and Kidd antigens by cleaving transmembrane loops, while enhancing Duffy and MNS reactivity via disulfide reduction",
      "Ficin destroys ALL blood group antigens equally except ABO and Kell, so residual 4+ reactions prove a cold autoantibody artifact",
      "Ficin destroys Duffy (Fyᵃ/Fyᵇ), MNS (M, N, S, s), and Xgᵃ by cleaving sialic-acid glycoproteins while enhancing Rh, Kidd, Lewis, I, and P1 reactivity",
      "Ficin specifically destroys Kell antigens (K, k) while preserving Duffy and MNS epitopes intact at 37°C",
    ],
    correctIndex: 2,
    analogyRationale:
      "Picture proteolytic enzymes (**ficin, papain, bromelin**) like a lawnmower trimming tall grass off the RBC surface! Antigens perched high on tall sialic-acid glycoprotein stalks—**Duffy (`Fyᵃ/Fyᵇ`), MNS (`M, N, S, s`), and `Xgᵃ` ('Duffy's M&Ms get chopped!')**—get mowed straight off and **DESTROYED**! Meanwhile, mowing away negatively charged sialic acid shrinks the repulsive zeta potential cloud, letting antibodies swoop right down onto low-lying membrane antigens—dramatically **ENHANCING Rh, Kidd, Lewis, I, and P1**! Notice Kell (`K/k`) is unaffected by ficin/papain (it is destroyed by sulfhydryl reagents like **DTT**, not ficin!).",
    distractorNotes: [
      "This completely inverts enzyme action: ficin ENHANCES Rh and Kidd while DESTROYING Duffy and MNS (and enzymes cleave peptide bonds, whereas DTT reduces disulfide bonds).",
      "Ficin selectively destroys Duffy/MNS/Xgᵃ while leaving Kell intact and enhancing Rh/Kidd/Lewis/I/P1—it does not wipe out all non-ABO/Kell systems.",
      "Kell antigens are NOT destroyed by ficin/papain (they are destroyed by DTT/2-ME/AET sulfhydryl reagents), and Duffy/MNS are destroyed rather than preserved by ficin.",
    ],
    sourceCitation:
      "Harmening Modern Blood Banking 7th Ed. (Proteolytic Enzymes in Antibody ID) & AABB Technical Manual · CAMLPR 2025 DACUM Transfusion Medicine (EI)",
    difficulty: "foundational",
  },
  {
    id: "cap-63",
    discipline: "transfusion",
    moduleId: "tm-5",
    dacumDomain: "ER",
    dacumCode: "TM-ER",
    stem: "Two patients present with pan-reactive 11-cell antibody panels and positive autocontrols. Patient A reacts 4+ at immediate spin (IS) with a C3d-only positive DAT, and reactivity disappears completely using strict 37°C pre-warmed technique with monospecific anti-IgG. Patient B reacts 3+ across all 11 cells at AHG with an IgG-positive DAT and received **2 units of RBCs 3 weeks ago** for gastrointestinal bleeding. How should both cases be resolved, and why is autologous adsorption strictly contraindicated in Patient B?",
    options: [
      "Patient A = Warm autoantibody (perform auto-adsorption); Patient B = Cold autoantibody (perform pre-warmed IS crossmatch only)",
      "Patient A = Cold autoantibody (37°C pre-warm + anti-IgG); Patient B = Warm autoantibody—MUST use allogeneic adsorption (transfused <3 mo)",
      "Patient A = Clinically significant anti-Jkᵃ; Patient B = Warm autoantibody—perform autologous ZZAP adsorption immediately since 3 weeks exceeds the 7-day donor RBC washout rule",
      "Both patients carry benign cold agglutinins; issue least-incompatible RBCs without adsorption as long as ABO reverse typing matches",
    ],
    correctIndex: 1,
    analogyRationale:
      "Spot the temperature and the **3-Month Transfusion Gate**! **Patient A** (4+ at IS, C3d-only DAT, vanishes at 37°C with monospecific anti-IgG) is a classic **cold autoantibody** (e.g., anti-I): pre-warming plasma and reagent RBCs strictly to 37°C and using monospecific anti-IgG lets you bypass the cold nuisance and detect any hidden warm IgG alloantibodies! **Patient B** (3+ pan-reactive AHG, IgG+ DAT) has a **warm autoantibody** masking the panel—normally you'd soak away the autoantibody onto the patient's own RBCs (auto-adsorption), **EXCEPT Patient B was transfused 3 weeks ago (within 3 months!)**. Circulating donor RBCs carry foreign antigens that could sponge up and **HIDE a deadly underlying alloantibody** during auto-adsorption! Therefore, whenever transfused (or pregnant) within **3 months**, you MUST use **allogeneic (differential) adsorption** with selected phenotyped R₁R₁, R₂R₂, and rr cells!",
    distractorNotes: [
      "This swaps Cold (4+ IS, C3d-only DAT, resolves with 37°C pre-warm) and Warm (3+ AHG, IgG+ DAT) autoantibodies completely.",
      "Donor RBCs circulate for ~100–120 days—the transfusion gate for autologous adsorption is 3 MONTHS (not 7 days!), so auto-adsorbing at 3 weeks risks absorbing and missing a lethal underlying alloantibody!",
      "Issuing un-adsorbed 'least-incompatible' units in a recently transfused warm-autoantibody patient without ruling out underlying alloantibodies risks a catastrophic hemolytic transfusion reaction.",
    ],
    sourceCitation:
      "Harmening Modern Blood Banking 7th Ed. (Autoantibody Adsorption Protocols) & CSA Z902 · CAMLPR 2025 DACUM Transfusion Medicine (ER)",
    difficulty: "case",
  },
  {
    id: "cap-64",
    discipline: "transfusion",
    moduleId: "tm-5",
    dacumDomain: "ER",
    dacumCode: "TM-ER",
    stem: "A 69-year-old multiple myeloma patient actively receiving **daratumumab (anti-CD38 monoclonal antibody)** needs 2 units of RBCs. Her ABO/Rh types cleanly, but her IAT antibody screen and all 11 panel cells are pan-reactive (1+ to 2+) at AHG. Pretreating the reagent panel cells with **0.2M DTT (dithiothreitol)** completely eliminates the pan-reactivity, revealing no detectable alloantibodies. What antigen system does DTT destroy simultaneously, and what RBC selection safeguard is mandatory if her pre-therapy Kell phenotype is unknown?",
    options: [
      "DTT destroys Rh (D, C, E) antigens; issue Rh-negative RBCs exclusively until daratumumab clears 14 days post-infusion",
      "DTT destroys Duffy (Fyᵃ/Fyᵇ) and MNS antigens; issue Fy(a−b−) RBCs and skip all future antibody screens",
      "DTT destroys Kidd (Jkᵃ/Jkᵇ) antigens; issue Jk(a−b−) RBCs and irradiate all plasma components",
      "DTT destroys Kell antigens (K, k) alongside CD38; MUST issue K-negative RBCs unless baseline K+ phenotype/genotype is known",
    ],
    correctIndex: 3,
    analogyRationale:
      "Daratumumab (**anti-CD38**) targets myeloma cells—but normal RBCs carry a dusting of CD38 too, turning every single IAT screen and panel cell pan-reactive! Treating reagent cells with **0.2M DTT** snips the disulfide bonds in CD38 and wipes away the daratumumab interference like magic—**EXCEPT DTT has one famous collateral casualty: the KELL blood group system (`K, k, Kpᵃ, Jsᵃ`)!** Because DTT destroys Kell on reagent cells, a dangerous underlying **anti-K** becomes completely invisible on your DTT-treated panel! Therefore, Canadian blood banks enforce two golden rules: (1) obtain an extended **baseline RBC phenotype/genotype BEFORE starting daratumumab**, and (2) whenever testing with DTT-treated cells in a patient whose baseline K status is unknown (or K−), **MANDATORILY issue K-negative RBCs**!",
    distractorNotes: [
      "Rh antigens (D, C, c, E, e) are RESISTANT to 0.2M DTT (and daratumumab interference persists up to 6 months post-infusion, not 14 days).",
      "Duffy and MNS antigens are destroyed by proteolytic enzymes (ficin/papain)—NOT by 0.2M DTT—and antibody screening is never skipped.",
      "Kidd antigens (Jkᵃ/Jkᵇ) survive 0.2M DTT treatment intact, and daratumumab does not require irradiating plasma components.",
    ],
    sourceCitation:
      "Canadian Blood Services / AABB Daratumumab (Anti-CD38) Interference Bulletin (2026) & CSA Z902 · CAMLPR 2025 DACUM Transfusion Medicine (ER)",
    is2026Update: true,
    canadaUpdateNote:
      "In 2026 Canadian transfusion labs, 0.2M DTT resolves daratumumab (anti-CD38) pan-reactivity while destroying Kell antigens—mandating pre-therapy RBC phenotyping/genotyping and issuing K-negative RBCs whenever Kell status is unknown or K−.",
    difficulty: "case",
  },
  {
    id: "cap-65",
    discipline: "transfusion",
    moduleId: "tm-6",
    dacumDomain: "SC",
    dacumCode: "TM-SC",
    stem: "Under Canadian **CSA Z902** standards, an inpatient who received 1 unit of RBCs 3 weeks ago has a valid Group & Screen specimen collected **72 hours ago** (Day 0 = collection day). The current antibody screen is NEGATIVE, there is ZERO history of clinically significant antibodies, the validated LIS holds **two concordant ABO/Rh determinations** (one current and one separate sample), and donor unit ABO is reconfirmed. Is this patient eligible for an **Electronic (Computer) Crossmatch** today, and what is the maximum specimen validity window?",
    options: [
      "YES—CSA Z902 allows 96-hour specimen validity (Day 0 = collection) after recent transfusion/pregnancy, and Electronic Crossmatch criteria are met",
      "NO—CSA Z902 limits pre-transfusion specimen validity strictly to 72 hours (3 days), so the sample expired at midnight and must be recollected",
      "NO—any patient transfused within the past 3 months is permanently disqualified from Electronic Crossmatch and requires full AHG crossmatch even with a negative antibody screen",
      "YES—Electronic Crossmatch requires only a single unverified ABO type on the current specimen and permits specimens up to 14 days old after recent transfusion",
    ],
    correctIndex: 0,
    analogyRationale:
      "Catch the #1 Canada vs. US exam difference! Legacy US AABB textbooks hammer '72 hours'—**in Canada, CSA Z902 specifies 96 HOURS (counting collection day as Day 0)** for pre-transfusion specimen validity in any patient transfused or pregnant within the past **3 months**! Because 72 hours falls comfortably inside Canada's 96-hour window, AND the patient satisfies every **Electronic Crossmatch** gate—(1) negative current antibody screen, (2) zero history of clinically significant antibodies, (3) two concordant ABO/Rh determinations (two separate draws or verified historical record), and (4) validated LIS with reconfirmed donor ABO—the patient is **100% ELIGIBLE** for Electronic Crossmatch!",
    distractorNotes: [
      "72 hours is the legacy US AABB rule—Canadian CSA Z902 explicitly defines pre-transfusion specimen validity as 96 hours (collection day = Day 0) when transfused or pregnant within 3 months!",
      "Recent transfusion does NOT disqualify Electronic Crossmatch as long as the specimen is within the 96-hour validity window and current/historical antibody screens are completely negative.",
      "Electronic Crossmatch strictly mandates TWO concordant ABO/Rh determinations (to prevent Wrong Blood in Tube / WBIT fatalities) and NEVER allows 14-day-old samples after recent transfusion.",
    ],
    sourceCitation:
      "CSA Z902:20 / 2025 Blood and Blood Components Standard (96-Hour Specimen Validity & Electronic Crossmatch) · CAMLPR 2025 DACUM Transfusion Medicine (SC)",
    is2026Update: true,
    canadaUpdateNote:
      "CSA Z902 sets Canadian pre-transfusion specimen validity at 96 hours (collection day = Day 0) for patients transfused or pregnant within the preceding 3 months—NOT the legacy US 72-hour cutoff.",
    difficulty: "foundational",
  },
  {
    id: "cap-66",
    discipline: "transfusion",
    moduleId: "tm-6",
    dacumDomain: "QA",
    dacumCode: "TM-QA",
    stem: "A 58-year-old pre-operative patient presents with a completely **NEGATIVE current antibody screen** on a fresh specimen drawn 4 hours ago and two concordant Group A Rh-positive blood types on file. However, reviewing the LIS historical transfusion record reveals a confirmed **anti-Jkᵃ** identified 5 years ago at the same hospital. Why does the LIS block Electronic Crossmatch and Immediate-Spin Crossmatch, and what exact unit selection and crossmatch method are mandatory?",
    options: [
      "Override the LIS block and perform an Immediate-Spin crossmatch because 5 years without re-exposure guarantees permanent loss of anti-Jkᵃ memory B cells",
      "Select phenotyped Jk(a−) RBC units and perform a mandatory full AHG crossmatch due to evanescent anti-Jkᵃ anamnestic DHTR risk",
      "Perform an Electronic Crossmatch using untyped Group A units because the current negative antibody screen overrides any historical antibody older than 12 months",
      "Issue Jk(a+) RBC units with prophylactic diphenhydramine and acetaminophen premedication, since anti-Jkᵃ causes only mild benign febrile reactions",
    ],
    correctIndex: 1,
    analogyRationale:
      "**Kidd antibodies (`anti-Jkᵃ`, `anti-Jkᵇ`)** are the ninja assassins of transfusion medicine! They fade rapidly below detectable levels in plasma (**evanescence**) within months, making today's antibody screen look completely innocent and NEGATIVE—yet memory B cells sit coiled like a spring! Transfuse even ONE `Jk(a+)` unit and an explosive secondary **anamnestic IgG response** surges within 3–10 days, triggering a potentially fatal **Delayed Hemolytic Transfusion Reaction (DHTR)** with complement activation and renal failure! That is why **CSA Z902** NEVER forgives a historical clinically significant antibody: you MUST select **antigen-negative `Jk(a−)` RBCs** AND perform a **full AHG (IAT) crossmatch** (Electronic and IS crossmatches are strictly forbidden!).",
    distractorNotes: [
      "Memory B cells persist for decades—even after 5 years with an undetectable titer, Jk(a+) transfusion triggers an explosive anamnestic hemolytic reaction.",
      "Historical clinically significant antibodies (Rh, Kell, Duffy, Kidd, S/s/U) NEVER expire under CSA Z902—electronic crossmatch is permanently disqualified!",
      "Antihistamines and antipyretics treat allergic/FNHTR symptoms and offer ZERO protection against IgG complement-mediated hemolytic transfusion reactions.",
    ],
    sourceCitation:
      "CSA Z902 (Historical Clinically Significant Antibodies & AHG Crossmatch) & Harmening Modern Blood Banking 7th Ed. · CAMLPR 2025 DACUM Transfusion Medicine (QA)",
    difficulty: "case",
  },
  {
    id: "cap-67",
    discipline: "transfusion",
    moduleId: "tm-6",
    dacumDomain: "PR",
    dacumCode: "TM-PR",
    stem: "A 61-year-old **male** motor-vehicle trauma patient arrives in exsanguinating hemorrhagic shock with no blood group on file, and the trauma team activates the hospital Massive Transfusion Protocol (MTP, 1:1:1 RBC:Plasma:Platelets) requesting immediate uncrossmatched RBCs. Under 2026 Canadian Blood Services (CBS) / National Advisory Committee (NAC) stewardship guidelines, which uncrossmatched RBC group should be issued, what legal release workflow applies, and what major metabolic electrolyte complication must be monitored during rapid MTP?",
    options: [
      "Issue Group O Rh-negative RBCs exclusively for all unknown adult males; hold RBC release for 25 minutes until ABO typing completes; watch for severe hypercalcemia",
      "Issue Group AB Rh-positive uncrossmatched RBCs because AB is the universal red cell donor; verbal nurse authorization alone suffices; watch for metabolic alkalosis only",
      "Issue Group O Rh-positive RBCs without physician documentation; abandon ABO/crossmatch testing once emergency blood leaves the fridge; watch for severe hypokalemia",
      "Issue O-positive RBCs (conserving O-negative for females ≤45 yrs & pediatrics); get signed emergency release while completing workup; watch citrate hypocalcemia",
    ],
    correctIndex: 3,
    analogyRationale:
      "Three high-yield 2026 Canadian trauma-transfusion rules! First, **Group O Rh-negative conservation**: under CBS/NAC guidelines, issue **Group O Rh-positive** uncrossmatched RBCs to unknown adult **males** (and females past childbearing potential >45–50 yrs)—reserving critically scarce **O-negative** stock strictly for **females of childbearing potential (≤45 yrs)**, pediatric patients, and known anti-D recipients! (Universal plasma = Group AB / low-titer A!). Second, emergency uncrossmatched release requires a **signed physician emergency release** acknowledging uncrossmatched risk—while the MLT immediately finishes ABO/Rh, screen, and retrospective crossmatch (and calls the ED STAT if any incompatibility emerges!). Third, rapid multi-unit MTP floods the liver with **citrate anticoagulant**, chelating free calcium into life-threatening **hypocalcemia (↓ionized Ca²⁺)** alongside hypothermia and hyperkalemia!",
    distractorNotes: [
      "Reserving O-negative for every adult male rapidly depletes national O-negative supply, delaying life-saving hemorrhage release for 25 minutes can be fatal, and citrate causes HYPOcalcemia (not hypercalcemia).",
      "Group AB is the universal PLASMA donor—Group O is the universal RBC donor (issuing AB RBCs to a Group O patient causes fatal ABO AHTR!)—and CSA Z902 requires physician emergency release documentation.",
      "CSA Z902 strictly mandates physician emergency-release sign-off AND immediate completion of typing/crossmatch on the pre-transfusion sample, and stored RBCs cause hyperkalemia + citrate hypocalcemia.",
    ],
    sourceCitation:
      "CBS / NAC Emergency Uncrossmatched RBC & O-Negative Stewardship Recommendations (2026) & CSA Z902 · CAMLPR 2025 DACUM Transfusion Medicine (PR)",
    is2026Update: true,
    canadaUpdateNote:
      "Under 2026 CBS/NAC conservation guidelines, uncrossmatched Group O Rh-positive RBCs are issued to unknown adult males and females past childbearing potential to protect scarce Group O Rh-negative stock for females ≤45 yrs and pediatric patients.",
    difficulty: "case",
  },
  {
    id: "cap-68",
    discipline: "transfusion",
    moduleId: "tm-7",
    dacumDomain: "PR",
    dacumCode: "TM-PR",
    stem: "Three healthy volunteers (all age ≥17 yrs, weight ≥50 kg) inquire about whole-blood donation eligibility under **2026 Canadian Blood Services (CBS)** standards: Donor A lived in the United Kingdom for 18 months in 1990; Donor B is a healthy female with Hb = 128 g/L who last donated whole blood 60 days ago; Donor C is a monogamous gay male donor who asks whether legacy MSM restrictions still bar him. What is the exact 2026 CBS eligibility status for all three donors?",
    options: [
      "Donor A = Indefinitely deferred (UK vCJD ban); Donor B = Eligible (56-day interval); Donor C = Deferred 3 months (legacy MSM rule)",
      "Donor A = Eligible (vCJD lifted); Donor B = Deferred for low Hb (<130 g/L female cutoff); Donor C = Indefinitely deferred",
      "Donor A = Eligible (vCJD lifted); Donor B = Deferred (84-day female interval); Donor C = Eligible (gender-neutral screening)",
      "Donor A = Temporarily deferred 12 months; Donor B = Eligible (female interval is 56 days at Hb ≥125 g/L); Donor C = Eligible only for plasma apheresis, never whole blood",
    ],
    correctIndex: 2,
    analogyRationale:
      "This question packs ALL THREE major **2026 CBS Canadian Donor Screening** patches that catch candidates relying on outdated US or pre-2022 textbooks! Patch 1 (**vCJD Travel Ban LIFTED**): in December 2023, CBS removed the decades-old UK/France/Ireland variant CJD residency deferrals—so Donor A is **ELIGIBLE**! Patch 2 (**Gender-Neutral Sexual Behaviour Screening**): in September 2022, CBS replaced the discriminatory legacy MSM deferral with individualized, gender-neutral sexual behaviour questions for ALL donors—so Donor C is **ELIGIBLE**! Patch 3 (**Canadian SI Hb & Female Interval**): CBS sets **Females ≥125 g/L every 84 days (12 weeks)** and **Males ≥130 g/L every 56 days (8 weeks)**—so Donor B passes Hb (128 g/L) but must wait until Day 84 (NOT 56 days like US AABB)!",
    distractorNotes: [
      "Every single item in this distractor reflects obsolete pre-2022/US rules: CBS lifted UK vCJD deferrals (Dec 2023), replaced legacy MSM rules with gender-neutral screening (Sept 2022), and enforces an 84-day female interval.",
      "CBS female hemoglobin minimum is ≥125 g/L (≥130 g/L is the male cutoff), and monogamous gay men are no longer deferred under gender-neutral screening.",
      "56 days is the CBS MALE whole-blood interval (females wait 84 days to protect iron stores), and eligible donors under gender-neutral screening may donate whole blood as well as plasma.",
    ],
    sourceCitation:
      "Canadian Blood Services (CBS) Donor Eligibility Criteria (2026: Gender-Neutral Screening, vCJD Lift & 84-Day Female Interval) · CAMLPR 2025 DACUM Transfusion Medicine (PR)",
    is2026Update: true,
    canadaUpdateNote:
      "CBS 2026 donor standards: Females Hb ≥125 g/L every 84 days; Males Hb ≥130 g/L every 56 days; UK/France/Ireland vCJD travel deferrals LIFTED (Dec 2023); gender-neutral sexual behaviour screening replaces legacy MSM deferral.",
    difficulty: "applied",
  },
  {
    id: "cap-69",
    discipline: "transfusion",
    moduleId: "tm-7",
    dacumDomain: "SF",
    dacumCode: "TM-SF",
    stem: "A leukoreduced SAGM RBC unit collected **12 days ago** (original 42-day expiry) is gamma-irradiated today (minimum 25 Gy central dose) for an allogeneic hematopoietic stem cell transplant recipient to prevent transfusion-associated graft-versus-host disease (TA-GVHD). Under **Canadian CSA Z902** standards, what is the exact new maximum expiration date of this irradiated RBC unit, and what biochemical hazard limits its post-irradiation shelf life?",
    options: [
      "14 days post-irradiation OR 28 days from collection, whichever comes first → expires in 14 days (Day 26 from collection); irradiation accelerates RBC membrane K⁺ leakage",
      "28 days post-irradiation OR original 42-day expiry, whichever comes first → expires in 28 days (Day 40 from collection); irradiation accelerates 2,3-DPG depletion only",
      "7 days post-irradiation strictly regardless of collection date → expires on Day 19 from collection; irradiation destroys SAGM adenine rapidly",
      "No shelf-life reduction is needed when units are pre-storage leukoreduced → retains original Day 42 expiry; leukoreduction alone already prevents TA-GVHD",
    ],
    correctIndex: 0,
    analogyRationale:
      "Watch out for the MOST famous US-vs-Canada Blood Bank trap on the entire CAMLPR exam! Legacy US AABB textbooks preach '28 days post-irradiation'—**WRONG IN CANADA!** Under **Canadian CSA Z902**, an irradiated RBC unit expires at **14 DAYS post-irradiation OR 28 DAYS from collection, WHICHEVER COMES FIRST** (and for neonates/massive transfusion, ideally transfused within 24 hours or washed)! Let's test both caps on a 12-day-old unit: `12 + 14 = Day 26` vs `Day 28 cap` → Day 26 comes first (**14 days from today**)! (If the unit were 20 days old at irradiation, `20 + 14 = 34` exceeds 28, so it would expire at **Day 28 = only 8 days post-irradiation**!). Why? Gamma radiation damages RBC membranes, causing rapid **potassium (K⁺) leakage** into supernatant—and remember: **leukoreduction NEVER replaces irradiation** for preventing fatal TA-GVHD!",
    distractorNotes: [
      "28 days post-irradiation (up to Day 42) is the US AABB rule—STRICTLY INCORRECT on the Canadian CSA Z902 exam, and the primary post-irradiation hazard is rapid extracellular K⁺ leakage!",
      "CSA Z902 specifies 14 days post-irradiation / 28 days from collection (not a blanket 7-day expiry), and K⁺ efflux—not adenine loss—is the critical safety limit.",
      "Pre-storage leukoreduction reduces WBCs by ~3–4 log (preventing FNHTR/CMV/HLA alloimmunization) but leaves enough viable T-lymphocytes to trigger lethal TA-GVHD—it NEVER replaces irradiation!",
    ],
    sourceCitation:
      "CSA Z902 (Irradiated RBC Expiration Rule: 14d Post-Irradiation / 28d From Collection) & CBS Clinical Guide to Transfusion (2026) · CAMLPR 2025 DACUM Transfusion Medicine (SF)",
    is2026Update: true,
    canadaUpdateNote:
      "Canadian CSA Z902 mandates that irradiated RBCs expire at 14 days post-irradiation OR 28 days from original collection, whichever comes first (NOT the US AABB 28-day post-irradiation rule), due to radiation-induced extracellular K⁺ leakage.",
    difficulty: "foundational",
  },
  {
    id: "cap-70",
    discipline: "transfusion",
    moduleId: "tm-7",
    dacumDomain: "SF",
    dacumCode: "TM-SF",
    stem: "A bone marrow transplant unit orders 'Irradiated Platelets' for a profoundly immunocompromised recipient with PLT = 8 ×10⁹/L. The hospital Blood Bank supplies **Canadian Blood Services (CBS) 7-day Pathogen-Reduced (INTERCEPT — amotosalen + UVA light) pooled/apheresis platelets** stored at 20–24°C under continuous gentle agitation. Under 2026 CBS and CSA Z902 standards, must the MLT send this INTERCEPT platelet component for additional gamma irradiation prior to issue?",
    options: [
      "YES—amotosalen + UVA inactivates bacteria and viruses only, leaving donor T-lymphocytes capable of causing lethal TA-GVHD unless gamma-irradiated",
      "NO—INTERCEPT (amotosalen + UVA) inactivates donor T-cells as well as pathogens, providing TA-GVHD protection with 7-day expiry",
      "YES—gamma irradiation is mandatory unless the platelet unit is refrigerated at 1–6°C for at least 24 hours to inactivate lymphocytes",
      "NO—platelets never carry residual donor T-lymphocytes so no platelet component in Canada has ever required TA-GVHD mitigation",
    ],
    correctIndex: 1,
    analogyRationale:
      "Celebrate one of Canada's biggest 2026 Blood Banking game-changers: **CBS 7-Day INTERCEPT Pathogen-Reduced Platelets**! Here is how the magic works: CBS adds **amotosalen** (which slips right between DNA/RNA base pairs like bookmarks) and flashes **UVA light**—permanently cross-linking nucleic acids so pathogens (bacteria, viruses, parasites) CANNOT replicate! Even better: **donor T-lymphocytes** ALSO have DNA—so INTERCEPT permanently handcuffs donor T-cells right alongside bacteria, giving **validated TA-GVHD protection WITHOUT needing extra gamma irradiation** AND extending shelf life safely to **7 days** at 20–24°C with continuous agitation! (Note: non-pathogen-reduced cellular components like RBCs still DO require gamma/X-ray irradiation for at-risk patients!)",
    distractorNotes: [
      "INTERCEPT amotosalen + UVA thoroughly cross-links leukocyte genomic DNA as well as microbial nucleic acids, achieving greater T-cell inactivation than standard 25 Gy gamma irradiation—extra irradiation is unnecessary!",
      "Standard Canadian platelets are stored at 20–24°C with continuous agitation (refrigeration at 1–6°C severely shortens in vivo platelet survival), and refrigeration does NOT prevent TA-GVHD.",
      "Unmodified/non-pathogen-reduced platelets DO carry viable T-lymphocytes capable of causing TA-GVHD and historically ALWAYS required irradiation for immunocompromised recipients—only pathogen-reduced (INTERCEPT) platelets eliminate the need for irradiation!",
    ],
    sourceCitation:
      "Canadian Blood Services (CBS) Pathogen-Reduced (INTERCEPT) Platelets Clinical Guide (2026) & CSA Z902 · CAMLPR 2025 DACUM Transfusion Medicine (SF)",
    is2026Update: true,
    canadaUpdateNote:
      "CBS has rolled out 7-day INTERCEPT (amotosalen + UVA) pathogen-reduced platelets across Canada; Health Canada and CSA Z902 recognize INTERCEPT platelets as equivalent to gamma irradiation for TA-GVHD prevention—no additional irradiation is required.",
    difficulty: "applied",
  },
  {
    id: "cap-71",
    discipline: "transfusion",
    moduleId: "tm-7",
    dacumDomain: "SC",
    dacumCode: "TM-SC",
    stem: "Two hours after the Blood Bank issues a freshly thawed pool of Cryoprecipitate (rich in fibrinogen, Factor VIII, vWF, Factor XIII, and fibronectin) for surgical hypofibrinogenemia, a ward nurse returns the unused pool stating she kept it chilled inside the operating-room 1–6°C blood refrigerator to 'keep it fresh' while IV access was replaced. What must the MLT do with this refrigerated Cryoprecipitate, what are its valid post-thaw storage/expiry limits, and what modern product has largely replaced Cryo in Canada for acquired fibrinogen replacement?",
    options: [
      "Re-issue the pool immediately because 1–6°C extends thawed Cryoprecipitate stability to 24 hours; fresh frozen plasma has replaced Cryo as Canada's primary fibrinogen source",
      "Re-warm the refrigerated Cryoprecipitate at 37°C for 10 minutes to re-dissolve precipitates and issue for another 6 hours; Prothrombin Complex Concentrate (PCC) has replaced Cryo for fibrinogen",
      "Return the pool to the −18°C freezer for re-freezing and future issue; recombinant Factor VIIa has replaced Cryo for acquired hypofibrinogenemia",
      "Discard (1–6°C re-precipitates proteins); keep thawed Cryo at 20–24°C (4h pooled / 6h single); Fibrinogen Concentrate largely replaced Cryo in Canada",
    ],
    correctIndex: 3,
    analogyRationale:
      "Remember the literal Latin name **CRYO-precipitate** ('cold-precipitated protein')! CBS manufactures Cryo by slowly thawing FFP at **1–6°C** so fibrinogen and Factor VIII drop out of solution as a cold sludge! Once you thaw Cryo at 30–37°C for transfusion, putting it BACK into a **1–6°C refrigerator** makes fibrinogen and Factor VIII crash straight back out as solid clumps—ruining the product (**MUST DISCARD!**). Thawed Cryo lives strictly at **20–24°C (room temperature)** and expires in **4 hours if pooled/open system** (or **6 hours if single/closed system**)! Equally high-yield for 2026 Canada: **Fibrinogen Concentrate** (pathogen-inactivated, room-temp shelf-stable, rapid 5-minute reconstitution, exact gram dosing, no ABO matching!) has largely replaced Cryo for acquired hypofibrinogenemia across Canadian hospitals!",
    distractorNotes: [
      "1–6°C is for thawed PLASMA (up to 5 days)—NEVER thawed Cryoprecipitate! And FFP has low fibrinogen concentration requiring huge fluid volumes compared to Fibrinogen Concentrate.",
      "Refrigerated thawed Cryo cannot be salvaged by re-warming in routine blood bank compliance, and PCC supplies Factors II, VII, IX, X (warfarin reversal)—NOT fibrinogen!",
      "Thawed blood components may NEVER be re-frozen for clinical re-issue under CSA Z902, and rFVIIa does not supply fibrinogen.",
    ],
    sourceCitation:
      "CBS Clinical Guide to Transfusion (Cryoprecipitate & Fibrinogen Concentrate, 2026) & CSA Z902 · CAMLPR 2025 DACUM Transfusion Medicine (SC)",
    is2026Update: true,
    canadaUpdateNote:
      "Thawed Cryoprecipitate must NEVER be refrigerated (store strictly at 20–24°C; 4h pooled / 6h single expiry). Canadian Blood Services supplies pathogen-inactivated Fibrinogen Concentrate, which has largely replaced Cryoprecipitate for acquired hypofibrinogenemia across Canada.",
    difficulty: "foundational",
  },
  {
    id: "cap-72",
    discipline: "transfusion",
    moduleId: "tm-7",
    dacumDomain: "QA",
    dacumCode: "TM-QA",
    stem: "During a quarterly Blood Bank QA audit, three inventory and component-quality situations are reviewed: (1) an unused autologous RBC unit (collected from a surgical patient with Hb 118 g/L 5 days pre-op) tested negative on all CBS infectious markers—a manager asks whether it can cross over into general allogeneic inventory; (2) a father donates a directed RBC unit for his adult daughter; and (3) a 39-day-old SAGM RBC unit stored at 1–6°C undergoes storage-lesion biochemical review. What are the exact QA rules for all three?",
    options: [
      "Crossover the unused autologous unit since viral tests are negative; skip irradiation on the father's directed unit for an immunocompetent daughter; RBC storage raises pH and 2,3-DPG",
      "Crossover autologous units only if the patient signs a consent form; irradiate the directed unit only if the daughter has HIV; RBC storage lowers extracellular K⁺ and raises ATP",
      "NEVER crossover autologous units; ALWAYS irradiate relative-directed units (TA-GVHD); RBC storage causes ↓pH, ↓ATP, ↓2,3-DPG, ↑K⁺, ↑lactate",
      "Freeze unused autologous units at −80°C for other patients; wash (rather than irradiate) the father's directed unit; RBC storage causes a right shift in the O₂ dissociation curve",
    ],
    correctIndex: 2,
    analogyRationale:
      "Three rock-solid Blood Bank QA rules that show up relentlessly on exams! Rule 1 (**Autologous Crossover = NEVER!**): Autologous donors meet relaxed criteria (`Hb ≥110 g/L`, last draw ≥72 h pre-op) and have statistically higher infectious/medical risk—even when every viral screen returns negative, unused autologous units are **DISCARDED and NEVER crossed over** to allogeneic inventory! Rule 2 (**Blood-Relative Directed = ALWAYS IRRADIATE!**): Even in a completely **immunocompetent** recipient, a parent/sibling/relative shares homozygous HLA haplotypes that fool the recipient's immune system into failing to reject donor T-cells—causing fatal **TA-GVHD** unless **irradiated**! Rule 3 (**RBC Storage Lesion**): Over 42 days at 1–6°C, anaerobic glycolysis drives **↓pH, ↓ATP, ↓2,3-DPG** (left-shifting the O₂ curve so RBCs cling tighter to O₂!), and **↑plasma K⁺, ↑lactate, ↑free Hb**!",
    distractorNotes: [
      "CSA Z902 strictly prohibits crossing over autologous units, blood-relative directed units MUST be irradiated even for immunocompetent recipients, and RBC storage DECREASES (not raises) pH and 2,3-DPG.",
      "Patient consent cannot override CSA Z902's prohibition on autologous crossover, shared-HLA TA-GVHD strikes immunocompetent relatives too, and stored RBCs leak K⁺ OUTWARD (↑plasma K⁺) while depleting ATP.",
      "Loss of 2,3-DPG during storage shifts the oxygen-hemoglobin dissociation curve to the LEFT (higher O₂ affinity, less tissue O₂ unloading)—not right—and washing does not remove enough T-cells to prevent TA-GVHD.",
    ],
    sourceCitation:
      "CSA Z902 (Autologous/Directed Donation & Component QC) & CBS Clinical Guide to Transfusion · CAMLPR 2025 DACUM Transfusion Medicine (QA)",
    difficulty: "applied",
  },
  {
    id: "cap-73",
    discipline: "transfusion",
    moduleId: "tm-8",
    dacumDomain: "SF",
    dacumCode: "TM-SF",
    stem: "Fifteen minutes into an RBC transfusion, an inpatient develops sudden rigors, fever (+2.0°C), back/flank pain, hypotension, and dark reddish urine. The bedside nurse immediately STOPS the transfusion, keeps the IV line open with 0.9% normal saline, notifies the physician, and sends the remaining blood bag, tubing, and a fresh post-transfusion EDTA tube to the Blood Bank. What are the **THREE mandatory immediate frontline laboratory checks** the MLT must perform FIRST?",
    options: [
      "1) Clerical/label verification; 2) Visual check of post- vs pre-transfusion plasma for hemolysis; 3) Post-transfusion DAT",
      "1) Bacterial culture of the remaining blood bag for 5 days; 2) Full 11-cell enzyme antibody panel; 3) Serum IgA quantification before checking patient labels",
      "1) Repeat full AHG crossmatch on the original unit only; 2) Order chest X-ray and BNP; 3) Discard the blood bag in biohazard waste to prevent ward contamination",
      "1) Transfuse a replacement Group O unit immediately before testing; 2) Perform a Donath-Landsteiner cold hemolysin test; 3) Measure serum ferritin and vitamin B12",
    ],
    correctIndex: 0,
    analogyRationale:
      "Never overcomplicate the immediate **STOP-Transfusion Frontline Triad**—these three rapid checks take <10 minutes and catch catastrophic ABO Acute Hemolytic Transfusion Reactions (AHTRs) in time to save BOTH this patient AND a potential second swapped patient on the ward! Check 1: **Clerical Check** (inspect patient wristband/requisition, tube label, unit tag, and bag ABO/unit number—human misidentification causes most fatal AHTRs!). Check 2: **Visual Hemolysis Check** (spin post-transfusion EDTA plasma beside pre-transfusion plasma—pink/cherry-red supernatant screams intravascular hemolysis!). Check 3: **Post-Transfusion DAT** (positive DAT, especially mixed-field IgG/C3d when pre-transfusion DAT was negative, proves antibody-coated incompatible donor RBCs!). If ANY of the three is abnormal, immediately launch the full extended workup (repeat ABO/Rh, screen, crossmatch, eluate, haptoglobin/bili/LDH/DIC panel) and check whether another patient received a swapped unit!",
    distractorNotes: [
      "Waiting 5 days for cultures or running IgA levels/enzyme panels before verifying clerical ID, plasma hemolysis, and DAT dangerously delays recognizing a fatal ABO clerical swap!",
      "Never discard the implicated blood bag/tubing—it is critical evidence required for clerical verification, repeat donor ABO typing, and Gram stain/culture if septic reaction is suspected.",
      "Do not issue replacement blood before checking clerical ID/ABO (in case of Wrong Blood in Tube!), and Donath-Landsteiner/ferritin/B12 have no role in immediate transfusion reaction triage.",
    ],
    sourceCitation:
      "CSA Z902 (Transfusion Reaction Investigation Protocol) & CBS Clinical Guide to Transfusion · CAMLPR 2025 DACUM Transfusion Medicine (SF)",
    difficulty: "case",
  },
  {
    id: "cap-74",
    discipline: "transfusion",
    moduleId: "tm-8",
    dacumDomain: "RC",
    dacumCode: "TM-RC",
    stem: "Contrast two hemolytic transfusion reactions evaluated by the Blood Bank. Reaction 1 occurs 18 minutes into an RBC transfusion with shock, DIC (fibrinogen 0.80 g/L), cherry-red hemoglobinemia, hemoglobinuria, positive DAT (IgG + C3d), and a bedside patient-swap clerical error (Group A RBCs given to a Group O patient). Reaction 2 occurs 9 days after an uneventful transfusion with an unexplained Hb drop (106 → 74 g/L), indirect bilirubin 62 µmol/L, spherocytes on smear, positive IgG DAT, and **anti-Jkᵃ** eluted from the patient's RBCs. Classify both reactions and the urgent safety action for Reaction 1.",
    options: [
      "Reaction 1 = Extravascular IgG DHTR; Reaction 2 = Intravascular IgM AHTR; no ward check is needed for Reaction 1 once the IV is flushed",
      "Reaction 1 = Intravascular ABO AHTR—escalate STAT and check ward for a second swapped patient; Reaction 2 = Extravascular DHTR (anti-Jkᵃ)",
      "Reaction 1 = Benign febrile non-hemolytic reaction (FNHTR); Reaction 2 = TACO fluid overload requiring diuretics and no antibody follow-up",
      "Reaction 1 = Anaphylactic IgA reaction (no complement activation); Reaction 2 = Septic bacterial transfusion reaction from Yersinia enterocolitica",
    ],
    correctIndex: 1,
    analogyRationale:
      "Compare the two classic hemolytic reactions side by side! **Reaction 1 (Intravascular AHTR)**: Naturally occurring **IgM anti-A,B** in a Group O patient fixes the ENTIRE classical complement cascade all the way to the **C5b–9 Membrane Attack Complex**, popping Group A RBCs straight inside the bloodstream—dumping cherry-red free Hb into plasma/urine and triggering explosive **DIC and renal failure**! And catch the vital operational safety reflex: whenever a **clerical swap** occurs, there is almost ALWAYS a **SECOND patient** who might be about to receive (or already receiving!) the other half of the swapped blood—call the ward STAT to quarantine immediately! **Reaction 2 (Extravascular DHTR)**: Days 3–14 post-transfusion, an anamnestic IgG recall antibody (classic **anti-Jkᵃ/E/c**) coats donor RBCs for splenic macrophage clearance—producing spherocytes, indirect hyperbilirubinemia, Hb drop, and a positive eluate!",
    distractorNotes: [
      "This swaps AHTR (acute intravascular IgM/complement within minutes) and DHTR (delayed extravascular anamnestic IgG days later), and failing to check for a second swapped patient risks a second fatality!",
      "FNHTR causes benign fever/chills WITHOUT hemoglobinemia, DIC, or positive DAT, and TACO causes pulmonary edema/hypertension—not spherocytes and an anti-Jkᵃ eluate.",
      "IgA anaphylaxis presents with bronchospasm/urticaria without fever, hemolysis, or positive DAT, whereas Reaction 2 shows classic immune anti-Jkᵃ delayed hemolysis—not acute septic shock.",
    ],
    sourceCitation:
      "CBS Clinical Guide to Transfusion (AHTR vs DHTR) & Harmening Modern Blood Banking 7th Ed. · CAMLPR 2025 DACUM Transfusion Medicine (RC)",
    difficulty: "case",
  },
  {
    id: "cap-75",
    discipline: "transfusion",
    moduleId: "tm-8",
    dacumDomain: "EI",
    dacumCode: "TM-EI",
    stem: "Two inpatients develop acute severe hypoxemia (SpO₂ <87%) and new bilateral pulmonary infiltrates on chest X-ray within 3 hours of transfusion. Patient 1 (after 2 units of FFP) develops **hypotension (BP 80/46 mmHg)**, fever (38.8°C), transient leukopenia, normal BNP, and **NO improvement after IV furosemide**. Patient 2 (an 81-year-old with heart failure after 3 rapid units of RBCs) develops **hypertension (BP 184/104 mmHg)**, jugular venous distension, markedly elevated **BNP/NT-proBNP**, and rapid respiratory improvement after IV furosemide. Identify both reactions and Canada's key CBS mitigation strategy for Patient 1.",
    options: [
      "Patient 1 = TACO (hydrostatic overload); Patient 2 = TRALI (immune lung injury); CBS prevents TRALI by giving pre-transfusion furosemide to all donors",
      "Patient 1 = Septic transfusion reaction; Patient 2 = IgA anaphylaxis; CBS prevents Patient 1 strictly by irradiating FFP",
      "Patient 1 = FNHTR; Patient 2 = Acute Hemolytic Transfusion Reaction; CBS prevents FNHTR by restricting plasma solely to female multiparous donors",
      "Patient 1 = TRALI (hypotension, normal BNP, diuretic-unresponsive; CBS mitigates via predominantly male plasma); Patient 2 = TACO (hypertension, ↑BNP, diuretic-responsive)",
    ],
    correctIndex: 3,
    analogyRationale:
      "Nail the **TRALI vs. TACO** chest-X-ray battle cleanly! Both strike within 6–12 hours with white-out bilateral pulmonary edema and severe hypoxemia—so look at **Blood Pressure, BNP, and Diuretics**! **TACO (Transfusion-Associated Circulatory Overload — now the #1 cause of transfusion-related death!)** is pure plumbing overload in a fragile heart/kidney: **HYPERTENSION, distended neck veins, sky-high BNP/NT-proBNP, and rapid relief with furosemide** (prevent by transfusing slowly, single-unit policy, and diuretics!). **TRALI (Transfusion-Related Acute Lung Injury)** is immune capillary leak triggered by donor **anti-HLA or anti-HNA** antibodies (highest in multiparous female donors!) activating lung neutrophils: **HYPOTENSION, fever, transient leukopenia, normal BNP, and ZERO response to furosemide**! How did **CBS** slash TRALI cases dramatically? Using **predominantly male plasma** (and nulliparous/HLA-antibody-screened donors) plus deferring implicated donors!",
    distractorNotes: [
      "This reverses TRALI and TACO: TACO causes HYPERTENSION and ↑BNP responsive to diuretics, whereas TRALI causes HYPOTENSION and normal BNP unresponsive to furosemide.",
      "FFP is frozen at −18°C (extremely rare sepsis source compared to room-temp platelets), irradiation does not kill bacteria or prevent TRALI, and TACO shows hydrostatic JVD/↑BNP rather than IgA bronchospasm.",
      "Multiparous female donors actually carry the HIGHEST prevalence of anti-HLA antibodies causing TRALI—which is precisely why CBS transitioned to predominantly MALE plasma!",
    ],
    sourceCitation:
      "CBS Clinical Guide to Transfusion (TRALI vs TACO Mitigation, 2026) & ISBT Hemovigilance Definitions · CAMLPR 2025 DACUM Transfusion Medicine (EI)",
    is2026Update: true,
    canadaUpdateNote:
      "CBS dramatically reduced TRALI incidence by implementing predominantly male plasma and HLA-antibody mitigation; TACO (hypertension, ↑BNP, diuretic-responsive) now represents the leading cause of transfusion-associated mortality reported to TTISS.",
    difficulty: "case",
  },
  {
    id: "cap-76",
    discipline: "transfusion",
    moduleId: "tm-8",
    dacumDomain: "RC",
    dacumCode: "TM-RC",
    stem: "Two dramatic transfusion reactions erupt within minutes of starting infusion. Patient 1 (receiving a room-temperature 20–24°C platelet concentrate) develops violent rigors, temperature jumping +2.6°C to 40.2°C, and distributive septic shock; Gram stain from the bag segment shows Gram-positive cocci in clusters. Patient 2 (receiving RBCs) develops sudden severe bronchospasm, laryngeal edema, generalized urticaria, and hypotension **WITHOUT fever** after just 12 mL; serum testing confirms **selective IgA deficiency with anti-IgA**. What urgent actions and future blood product modifications apply?",
    options: [
      "Patient 1 = FNHTR (give acetaminophen and restart platelets slowly); Patient 2 = TRALI (give unwashed plasma from male donors next time)",
      "Patient 1 = Acute ABO AHTR (skip blood cultures); Patient 2 = Simple urticarial allergy (give diphenhydramine and immediately resume the same RBC unit)",
      "1 = Septic reaction (culture patient + bag, quarantine co-components, alert CBS); 2 = IgA anaphylaxis (saline-washed RBCs or IgA-deficient units)",
      "Patient 1 = TACO (administer IV furosemide); Patient 2 = Delayed Hemolytic Transfusion Reaction (future transfusions require only gamma-irradiated unwashed RBCs)",
    ],
    correctIndex: 2,
    analogyRationale:
      "Two emergency reactions where seconds count! **Patient 1 (Septic Transfusion Reaction)** is the classic hazard of **room-temperature 20–24°C platelets** (though CBS INTERCEPT pathogen reduction dramatically lowers this risk!): sudden high fever (≥2°C rise or >39°C) + rigors + shock + bacteria in bag → STOP transfusion, start urgent IV broad-spectrum antibiotics, draw **patient blood cultures + bag Gram stain/culture**, and **IMMEDIATELY quarantine ALL co-components** (RBCs/plasma from the same donor!) and notify **CBS STAT**! **Patient 2 (Anaphylaxis)** strikes after just a few milliliters with **bronchospasm, angioedema, urticaria, shock, and NO FEVER**—classically in congenital **IgA deficiency with anti-IgA**! Stop permanently, give **epinephrine**, and for ALL future transfusions remove plasma proteins completely using **saline-washed RBCs** (or rare **IgA-deficient donor** plasma/components from CBS)!",
    distractorNotes: [
      "Never restart a suspected septic platelet transfusion (Gram-positive cocci in bag = bacterial contamination!), and male plasma STILL contains full IgA that will trigger fatal repeat anaphylaxis in an anti-IgA recipient!",
      "Simple urticaria (hives alone without respiratory/hypotensive shock) is the ONLY reaction where transfusion may sometimes resume after antihistamines—severe anaphylaxis with bronchospasm/shock NEVER resumes!",
      "Furosemide treats fluid overload (not septic shock), and gamma irradiation does NOT remove IgA plasma proteins—saline washing or IgA-deficient donors are mandatory!",
    ],
    sourceCitation:
      "CBS Clinical Guide to Transfusion (Septic & Anaphylactic Transfusion Reactions) & CSA Z902 · CAMLPR 2025 DACUM Transfusion Medicine (RC)",
    difficulty: "case",
  },
  {
    id: "cap-77",
    discipline: "transfusion",
    moduleId: "tm-8",
    dacumDomain: "PT",
    dacumCode: "TM-PT",
    stem: "A 4-year-old child recovering from a mild viral upper respiratory infection plays outdoors in sub-zero Canadian winter weather and subsequently passes dark burgundy hemoglobinuric urine with acute anemia (Hb = 68 g/L). Serology reveals a DAT positive for **C3d ONLY** (IgG negative at 37°C) and a negative routine 37°C antibody screen. A **Donath-Landsteiner test** shows striking hemolysis ONLY in the test tube incubated first at **4°C for 30 minutes and then warmed to 37°C**, while the strict 37°C-only control tube shows zero hemolysis. Identify the disorder and antibody specificity.",
    options: [
      "Paroxysmal Cold Hemoglobinuria (PCH): biphasic IgG auto-anti-P binds at 4°C and activates complement lysis at 37°C",
      "Cold Agglutinin Disease (CAD) caused by a monophasic IgM auto-anti-I agglutinin that lyses red cells solely at 37°C without cold binding",
      "Warm Autoimmune Hemolytic Anemia (WAIHA) caused by IgG auto-anti-e showing strong 4+ IgG DAT positivity at 37°C",
      "Paroxysmal Nocturnal Hemoglobinuria (PNH) caused by acquired PIGA deficiency lacking CD55/CD59, confirmed exclusively by a positive Donath-Landsteiner test",
    ],
    correctIndex: 0,
    analogyRationale:
      "Picture the **Donath-Landsteiner biphasic hemolysin** like a two-step winter ambush: **Step 1 (4°C Cold Bind)** — when the child's fingers, nose, and ears chill in the snow, an **IgG auto-anti-P** antibody sneaks onto RBCs and fixes early complement (C1q–C4–C2) in cold peripheral capillaries. **Step 2 (37°C Warm Kill)** — as those RBCs flow back into the warm 37°C core circulation, the IgG drops off (leaving ONLY **C3d** stuck on surviving RBCs!) while complement finishes firing the **C5b–9** torpedo, bursting RBCs into burgundy hemoglobinuria! That exact **4°C → 37°C biphasic hemolysis** (with negative 37°C-only control) is pathognomonic for **Paroxysmal Cold Hemoglobinuria (PCH)**—classic in children post-viral illness and self-limited with keeping the child warm!",
    distractorNotes: [
      "Cold Agglutinin Disease (CAD) is mediated by high-titer IgM anti-I (classic in older adults or post-Mycoplasma) causing massive 4+ cold agglutination—not a classic pediatric Donath-Landsteiner IgG anti-P biphasic hemolysin.",
      "Warm AIHA exhibits an IgG-positive DAT (with or without C3d) reactive at 37°C and does NOT require 4°C cold incubation for hemolysis.",
      "PNH is a non-immune clonal GPI-anchor defect (missing CD55/CD59) diagnosed by FLAER flow cytometry—with a NEGATIVE DAT and negative Donath-Landsteiner test!",
    ],
    sourceCitation:
      "Harmening Modern Blood Banking 7th Ed. (Autoimmune Hemolytic Anemias — PCH) & Polansky MLS Review · CAMLPR 2025 DACUM Transfusion Medicine (PT)",
    difficulty: "case",
  },
  {
    id: "cap-78",
    discipline: "transfusion",
    moduleId: "tm-8",
    dacumDomain: "RC",
    dacumCode: "TM-RC",
    stem: "Three prenatal/neonatal Hemolytic Disease of the Fetus and Newborn (HDFN) profiles are reviewed in the perinatal Blood Bank: (1) a Group O mother's FIRST baby (Group A) develops mild jaundice at 36 hours with abundant microspherocytes and a weak/negative DAT; (2) an unsensitized Rh(D)-negative mother delivers an Rh(D)-positive infant with a positive rosette screen and 1.2% fetal RBCs on Kleihauer-Betke (indicating ~60 mL fetal whole-blood hemorrhage); and (3) a sensitized mother carrying **anti-K (Kell)** at titer 1:32 has a severely anemic fetus despite surprisingly LOW amniotic bilirubin and reticulocytopenia. Match all three clinical principles accurately.",
    options: [
      "1 = Severe anti-D HDFN; 2 = Single standard 300 µg RhIG vial covers up to 150 mL fetal whole blood; 3 = Anti-K lyses only mature RBCs causing massive hyperbilirubinemia",
      "1 = ABO HDFN (requires second pregnancy); 2 = RhIG is given only postpartum and never at 28 weeks; 3 = Anti-K is an IgM antibody that cannot cross the placenta",
      "1 = Anti-c HDFN (normal microspherocytes absent); 2 = Rosette test quantifies exact mL of hemorrhage so Kleihauer-Betke/flow cytometry is unnecessary; 3 = Anti-K never requires MCA Doppler monitoring",
      "1 = ABO HDFN (naturally occurring IgG, 1st pregnancy, mild, microspherocytes); 2 = Multiple 300 µg RhIG vials within 72h (1 vial/30 mL fetal blood); 3 = Anti-K suppresses fetal marrow progenitors (↓bili/retics)",
    ],
    correctIndex: 3,
    analogyRationale:
      "Master the **HDFN Big Three**! First, **ABO HDFN** happens almost exclusively in **Group O mothers** (who naturally carry **IgG anti-A,B**—so it hits the **FIRST pregnancy!**), stays mild because fetal A/B antigens are weakly expressed on RBCs AND soaked up by non-RBC endothelial tissues, and features classic **microspherocytes** with weak/negative DAT! Second, **RhIG Prophylaxis**: give **300 µg RhIG at 28 weeks AND within 72 hours postpartum**; one standard 300 µg vial covers **30 mL of fetal whole blood (15 mL packed fetal RBCs)**—so a large 60 mL fetomaternal hemorrhage (flagged by rosette screen, quantified by **Kleihauer-Betke** or **flow cytometry**) requires **multiple vials** (`60 ÷ 30 = 2` + Canadian/AABB rounding rule → **3 vials**)! Third, **Anti-K (Kell) HDFN**: because Kell antigen appears super early on fetal marrow **erythroid progenitors**, IgG anti-K shuts down RBC production at the factory—causing severe fetal anemia with deceptively **LOW bilirubin and LOW reticulocytes** (monitor via fetal MCA-PSV Doppler!)!",
    distractorNotes: [
      "One standard 300 µg RhIG vial covers ONLY 30 mL of fetal whole blood (15 mL fetal RBCs)—NOT 150 mL—and anti-K destroys early erythroid progenitors producing LOW bilirubin/retics rather than huge hemolysis-driven bilirubin.",
      "ABO HDFN characteristically affects FIRST pregnancies because Group O mothers possess naturally occurring IgG anti-A,B; RhIG is given routinely at 28 weeks AND within 72h postpartum; and anti-K is a potent placenta-crossing IgG antibody!",
      "The fetal rosette test is a QUALITATIVE screen only (it cannot quantify exact hemorrhage volume—positive rosettes MUST reflex to quantitative Kleihauer-Betke or flow cytometry), and anti-K critically requires fetal MCA Doppler surveillance!",
    ],
    sourceCitation:
      "SOGC Rh Alloimmunization Guidelines (Canada), CBS RhIG Clinical Guide & Harmening Modern Blood Banking 7th Ed. · CAMLPR 2025 DACUM Transfusion Medicine (RC)",
    difficulty: "case",
  },
  {
    id: "cap-79",
    discipline: "transfusion",
    moduleId: "tm-8",
    dacumDomain: "PR",
    dacumCode: "TM-PR",
    stem: "A Canadian hospital confirms a severe TRALI reaction in an ICU patient following transfusion of a Canadian Blood Services (CBS) plasma unit, and simultaneously receives notice from CBS that a prior donor whose RBC unit was transfused 4 months ago has now seroconverted for HCV. Under Canada's national hemovigilance framework, what are the distinct roles of **TTISS**, **CBS/Héma-Québec**, and **Health Canada** in adverse reaction reporting and look-back/trace-back?",
    options: [
      "Report severe TRALI exclusively to the US FDA MedWatch system; CBS does not track co-components once issued; hospitals may destroy patient transfusion records after 90 days",
      "Report reactions to PHAC's TTISS via provincial offices; notify CBS for TRALI trace-back/quarantine and perform HCV donor look-back; meet Health Canada timelines",
      "Wait 6 months to submit annual summary totals to TTISS for severe/fatal TRALI; keep donor seroconversion strictly confidential from the recipient and attending physician under PIPEDA",
      "Notify CBS only for bacterial sepsis reactions and never for TRALI; Health Canada regulates only pharmaceutical drugs and has no oversight over blood components",
    ],
    correctIndex: 1,
    analogyRationale:
      "Know the exact three pillars of **Canadian Hemovigilance**! Pillar 1 (**TTISS — Transfusion Transmitted Injuries Surveillance System**, run by **PHAC** via provincial coordinating offices): Canada's voluntary/provincially mandated national surveillance network collecting standardized adverse transfusion reaction data (TACO, TRALI, AHTR, DHTR, sepsis, etc.) to monitor safety trends nationwide. Pillar 2 (**CBS / Héma-Québec**): must be notified immediately of severe reactions like **TRALI** or **sepsis** to quarantine all remaining **co-components** from the same donation and investigate/defer the donor (**trace-back** = patient-triggered; **look-back** = donor-triggered, e.g., when a past donor tests positive for HCV/HIV, triggering hospital notification of the recipient's physician!). Pillar 3 (**Health Canada Blood Regulations**): federal regulator mandating strict timelines (within 24 hours for fatalities / rapid severe reporting) for serious adverse reactions and errors/accidents affecting blood safety!",
    distractorNotes: [
      "US FDA MedWatch has zero jurisdiction in Canada (Canada uses PHAC TTISS + Health Canada Blood Regulations + CBS/Héma-Québec), and Canadian transfusion records are retained long-term (decades/indefinitely under CSA Z902—never 90 days!).",
      "Severe/fatal blood safety events require immediate escalation (not 6-month batch reporting), and look-back programs ethically and legally mandate notifying the recipient's physician so the recipient can be tested and treated for HCV!",
      "TRALI MUST be reported immediately to CBS so implicated high-risk HLA/HNA donors are investigated and deferred, and Health Canada directly enforces Canada's federal Blood Regulations.",
    ],
    sourceCitation:
      "PHAC TTISS User Manual, Health Canada Blood Regulations (SOR/2013-178) & CBS Look-Back/Trace-Back Policy (2026) · CAMLPR 2025 DACUM Transfusion Medicine (PR)",
    is2026Update: true,
    canadaUpdateNote:
      "Canadian hemovigilance integrates PHAC's TTISS national surveillance, Health Canada Blood Regulations mandatory severe/fatal reporting, and CBS/Héma-Québec trace-back (recipient-initiated) and look-back (donor-initiated) donor-recipient safety programs.",
    difficulty: "applied",
  },
  {
    id: "cap-80",
    discipline: "transfusion",
    moduleId: "tm-4",
    dacumDomain: "PR",
    dacumCode: "TM-PR",
    stem: "Two pre-transfusion typing problems require immediate safety judgment on the same shift. Case 1: a 27-year-old pregnant woman types as **Weak D** (0 at immediate spin with anti-D, 2+ at AHG). Case 2: a bleeding surgical patient shows an unresolved **ABO discrepancy** (Forward: anti-A 4+, anti-B 0; Reverse: A₁ cells 2+, B cells 4+). Under 2026 Canadian CSA Z902 / CBS guidelines, how must the MLT safely manage both patients while definitive resolution is pending?",
    options: [
      "Case 1 = Treat as Rh-positive immediately without RHD genotyping and withhold RhIG; Case 2 = Release Group A RBCs immediately because forward typing always overrides reverse typing",
      "Case 1 = Perform Dolichos biflorus lectin on the mother to confirm RhD status; Case 2 = Release Group AB RBCs until the A₁ cell reaction fades at 37°C",
      "Case 1 = Manage as Rh-negative (+ RhIG) pending molecular RHD genotyping (Weak D 1/2/3 vs Partial D); Case 2 = Issue Group O RBCs while resolving A₂/anti-A₁",
      "Case 1 = Permanently classify all Weak D Types 1, 2, and 3 as Rh-negative even after molecular genotyping; Case 2 = Issue Group B RBCs since anti-A₁ reacts with A₁ cells",
    ],
    correctIndex: 2,
    analogyRationale:
      "Close out the capstone with two gold-standard **2026 Canadian Blood Bank Patient-Safety Rules**! **Case 1 (Pregnant Weak D → Molecular *RHD* Genotyping)**: Routine serology CANNOT tell whether a Weak D mother has **Weak D Types 1, 2, or 3** (quantitative reduction—safe as Rh-positive, NO RhIG needed!) versus **Partial D** (missing D epitopes—WILL form fatal anti-D if given Rh+ blood or denied RhIG!). Therefore, until **molecular *RHD* genotyping** clarifies her allele, ALWAYS err on the side of safety: treat her as **Rh-negative** (Rh-negative RBCs + RhIG)! **Case 2 (Unresolved ABO Discrepancy — Classic `A₂` with `anti-A₁`)**: Forward `A 4+` + extra `2+` reaction with `A₁` reverse cells strongly suggests subgroup **`A₂` with `anti-A₁`** (confirm via ***Dolichos biflorus* anti-A₁ lectin negative** on patient RBCs + **negative `A₂` reverse cells**)—AND under CSA Z902, **NEVER issue Group A RBCs while an ABO discrepancy remains unresolved**; if emergency blood is needed before resolution finishes, issue **Group O RBCs**!",
    distractorNotes: [
      "Treating an ungenotyped pregnant Weak D patient as Rh-positive risks alloimmunizing a Partial D mother to anti-D (HDFN!), and issuing Group A RBCs before resolving an ABO discrepancy violates CSA Z902 safety rules.",
      "Dolichos biflorus lectin detects A₁ antigen (not RhD!), and issuing Group AB RBCs to a Group A patient with potent anti-B (4+) triggers a fatal ABO acute hemolytic transfusion reaction!",
      "Modern 2026 Canadian CBS/CAP/AABB guidelines specifically recommend molecular RHD genotyping so confirmed Weak D Types 1, 2, and 3 ARE safely managed as Rh-positive (conserving scarce Rh-negative RBCs and RhIG!), and Group B RBCs are fatally incompatible with the patient's 4+ anti-B!",
    ],
    sourceCitation:
      "CBS / CAP / AABB Molecular RHD Genotyping Recommendations for Weak D (2026) & CSA Z902 ABO Discrepancy Safety · CAMLPR 2025 DACUM Transfusion Medicine (PR)",
    is2026Update: true,
    canadaUpdateNote:
      "2026 Canadian standards mandate molecular RHD genotyping for serological Weak D in females of childbearing potential (manage as Rh-negative/give RhIG until Weak D Types 1, 2, or 3 are confirmed) and Group O RBC issue whenever emergency transfusion precedes ABO discrepancy resolution.",
    difficulty: "case",
  },
];
