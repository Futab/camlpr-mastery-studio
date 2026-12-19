import type { Question } from "@/types/portal";

/**
 * Phase 2 Checkpoint-Exclusive Question Bank — 60 Brand-New Canadian CAMLPR Questions
 * Balance: 15 Clinical Chemistry (cp-01..cp-15) · 15 Hematology (cp-16..cp-30)
 *          15 Clinical Microbiology (cp-31..cp-45) · 15 Transfusion Medicine (cp-46..cp-60)
 * Domain Balance across 8 CAMLPR 2025 DACUM Domains:
 *   SC(8), PT(8), EI(8), QA(8), ER(7), SF(7), RC(7), PR(7)
 * Correct Index Balance: 0(15), 1(15), 2(15), 3(15)
 * Standards: 100% Canadian SI Units · Zero Histotechnology · 2026 Canada Clinical Patches
 */
export const CHECKPOINT_EXTRA_QUESTIONS: Question[] = [
  // =========================================================================
  // CLINICAL CHEMISTRY — Week 1 Mastery (cp-01 to cp-15)
  // Domains: SF(2), SC(2), QA(2), PT(2), ER(2), EI(2), RC(2), PR(1)
  // =========================================================================
  {
    id: "cp-01",
    discipline: "chemistry",
    moduleId: "cc-1",
    dacumDomain: "SF",
    dacumCode: "CC-SF",
    stem: "While spinning chemistry samples during a busy morning run, smoke and flames suddenly erupt from the energized electrical motor of a benchtop centrifuge. After pulling the fire alarm and ensuring personal safety, which fire extinguisher class is appropriate to suppress this electrical fire?",
    options: [
      "Class A pressurized water extinguisher",
      "Class D dry powder metal extinguisher",
      "Class C carbon dioxide (CO₂) or multipurpose ABC dry chemical extinguisher",
      "Class K wet potassium acetate kitchen extinguisher",
    ],
    correctIndex: 2,
    analogyRationale:
      "Think of fire extinguisher classes by their visual memory cues: A is for Ash (paper/wood), B is for Boil (flammable liquids/solvents), C is for Current (energized electrical equipment), and D is for Dented metal (combustible metals like sodium/magnesium). Spraying water (Class A) onto a plugged-in centrifuge motor conducts live electricity straight back to you—use a non-conductive Class C (CO₂ or ABC dry chemical) extinguisher only if trained and the exit is clear (RACE / PASS).",
    distractorNotes: [
      "Class A water conducts electricity and creates an immediate electrocution hazard on energized lab instruments.",
      "Class D is strictly for combustible metals (e.g., magnesium, sodium), and Class K is designed for commercial cooking-oil grease fires.",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q41) & CCOHS Canadian Laboratory Fire Safety · CAMLPR 2025 DACUM Clinical Chemistry (SF)",
    difficulty: "foundational",
  },
  {
    id: "cp-02",
    discipline: "chemistry",
    moduleId: "cc-1",
    dacumDomain: "SF",
    dacumCode: "CC-SF",
    stem: "A technologist decants concentrated methanol from a bulk supplier drum into a smaller 500 mL wash bottle that will be shared across evening and night shifts. Under Canada's WHMIS 2015 (GHS) regulations, what three elements MUST appear on the workplace label, and which pictogram is unique to Canada's WHMIS 2015?",
    options: [
      "Product identifier, safe handling precautions, and a statement that an SDS is available; the Biohazardous Infectious Materials pictogram is unique to Canada",
      "Supplier mailing address, 9-section MSDS date, and WHMIS Class B letter code; the Flame pictogram is unique to Canada",
      "Chemical molecular weight, storage shelf number, and expiration year; the Skull and Crossbones pictogram is unique to Canada",
      "Only the product name and technologist initials are required; no pictogram is unique to Canada",
    ],
    correctIndex: 0,
    analogyRationale:
      "Picture a supplier label as a full passport (6 mandatory items inside a hatched/standardized border) and a workplace label as a concise day-pass wristband when you transfer a chemical into a smaller bench bottle. Whenever a decanted bottle stays out past one shift or is used by another worker, WHMIS 2015 requires three crisp items: (1) Product Identifier, (2) Safe Handling Information (may include pictograms), and (3) Reference to the 16-section SDS. And remember Canada's special tenth hazard symbol: the Biohazardous Infectious Materials pictogram is retained uniquely in Canada alongside the 9 standard UN GHS red-diamond pictograms!",
    distractorNotes: [
      "Legacy WHMIS 1988 lettered classes (Class A–F) and 9-section MSDS documents are obsolete in Canada.",
      "Writing only a product name and initials fails to warn the next shift about flammability/toxicity or point them to the SDS.",
    ],
    sourceCitation:
      "Health Canada WHMIS 2015 / Hazardous Products Regulations & CCOHS · CAMLPR 2025 DACUM Clinical Chemistry (SF)",
    is2026Update: true,
    canadaUpdateNote:
      "WHMIS 2015 / GHS replaced WHMIS 1988 across Canada, mandating 16-section Safety Data Sheets (SDS), red-bordered diamond pictograms, and retaining Canada's unique Biohazardous Infectious Materials pictogram.",
    difficulty: "foundational",
  },
  {
    id: "cp-03",
    discipline: "chemistry",
    moduleId: "cc-1",
    dacumDomain: "SC",
    dacumCode: "CC-SC",
    stem: "A grey-top evacuated blood collection tube containing sodium fluoride and potassium oxalate is submitted for a delayed outpatient glucose test. By what biochemical mechanism does sodium fluoride preserve glucose, and why is this tube unacceptable for electrolytes or enzymatic urease urea testing?",
    options: [
      "Sodium fluoride chelates magnesium to block hexokinase; it dilutes serum sodium by 25%",
      "Sodium fluoride inhibits the glycolytic enzyme enolase; potassium oxalate adds massive K⁺, chelates Ca²⁺, and fluoride inhibits urease",
      "Sodium fluoride lyses red blood cells immediately; it interferes solely with bilirubin photometry",
      "Sodium fluoride activates pyruvate kinase; potassium oxalate consumes dissolved oxygen",
    ],
    correctIndex: 1,
    analogyRationale:
      "Think of red blood cells sitting in a tube like hungry commuters munching through glucose at roughly 5–7% per hour. Sodium fluoride jams the gears of enolase near the bottom of glycolysis to stop that snacking (though note it takes 1–2 hours to take full effect, which is why rapid plasma separation or citrate-buffered acidification is even better!). Meanwhile, the tube's partner potassium oxalate dumps huge potassium into the plasma, steals calcium, and fluoride itself poisons the urease enzyme—making grey-top plasma toxic to routine electrolyte and urea assays.",
    distractorNotes: [
      "Hexokinase is the first step of glycolysis (not fluoride's target); fluoride specifically inhibits enolase.",
      "Sodium fluoride does not work by lysing RBCs—in fact, excess oxalate can cause cell shrinkage and hemolysis if underfilled.",
    ],
    sourceCitation:
      "Bishop Clinical Chemistry 9th Ed. (Ch. 1 & Carbohydrates) & CLSI GP41 · CAMLPR 2025 DACUM Clinical Chemistry (SC)",
    difficulty: "foundational",
  },
  {
    id: "cp-04",
    discipline: "chemistry",
    moduleId: "cc-1",
    dacumDomain: "SC",
    dacumCode: "CC-SC",
    stem: "A sealed plastic heparinized arterial blood gas syringe from a stable respiratory ward patient arrives in the laboratory 10 minutes after collection, transported at room temperature rather than on ice. There are no air bubbles and the WBC count is normal (7.4 ×10⁹/L). What is the best course of action?",
    options: [
      "Reject the specimen immediately and request an iced recollection because every blood gas must be chilled",
      "Place the plastic syringe into an ice-water slurry for 20 minutes before running it",
      "Cancel the order and document an uncorrectable pre-analytical error",
      "Mix thoroughly and analyze the specimen immediately, as plastic syringes analyzed within 30 minutes at room temperature are acceptable",
    ],
    correctIndex: 3,
    analogyRationale:
      "Older glass blood-gas syringes went straight onto ice—but modern plastic syringes behave like microscopic screen doors when chilled! Icing a plastic syringe actually widens polymer pores and lets ambient oxygen leak IN, falsely raising pO₂. Under CLSI C46 standards, a bubble-free plastic ABG syringe with a normal leukocyte count should be kept at room temperature and analyzed within 30 minutes (reserving iced transport only for unavoidable delays >30 minutes or extreme leukocytosis/thrombocytosis).",
    distractorNotes: [
      "Unnecessarily rejecting a valid 10-minute arterial sample forces a painful repeat arterial puncture with risk of hematoma or vasospasm.",
      "Delaying analysis for 20 extra minutes on ice worsens both cellular metabolism and oxygen diffusion through plastic.",
    ],
    sourceCitation:
      "Biochemistry CSMLS 100 Q&A (OCR Q70) & CLSI C46 Blood Gas Guidelines · CAMLPR 2025 DACUM Clinical Chemistry (SC)",
    difficulty: "applied",
  },
  {
    id: "cp-05",
    discipline: "chemistry",
    moduleId: "cc-2",
    dacumDomain: "QA",
    dacumCode: "CC-QA",
    stem: "In a chemistry assay following a normal Gaussian distribution, approximately 95% of in-control quality control measurements fall within ±2 SD of the mean (meaning 1 in 20 random points triggers a 1_2s warning). On today's morning run, Level 1 calcium plots at −2.2 SD and Level 2 calcium plots at −2.5 SD. Which Westgard rule is violated and what type of error is indicated?",
    options: [
      "2_2s rejection rule; systematic error requiring troubleshooting before releasing patient results",
      "1_2s warning rule only; accept the run because 1 in 20 controls naturally exceed 2 SD",
      "R_4s rejection rule; random error caused by an isolated pipetting bubble",
      "10_x warning rule; acceptable biological drift",
    ],
    correctIndex: 0,
    analogyRationale:
      "One dart landing just outside the ±2 SD ring (1_2s) happens purely by chance 5% of the time (1 in 20 runs)—that's just a yellow caution light saying 'check the other rules.' But when BOTH Level 1 (−2.2 SD) and Level 2 (−2.5 SD) drop past −2 SD on the EXACT SAME side of the mean in the same run, the odds of pure luck vanish! That triggers the 2_2s rejection rule, signaling a systematic bias pulling the whole assay downward—hold patient results and investigate calibration or reagent integrity.",
    distractorNotes: [
      "R_4s requires two controls in the same run to span >4 SD on OPPOSITE sides (e.g., +2.2 SD and −2.1 SD); here the spread between −2.2 and −2.5 SD is only 0.3 SD.",
      "Accepting a run after 2_2s fires releases systematically biased patient calcium values.",
    ],
    sourceCitation:
      "Biochemistry CSMLS 100 Q&A (OCR Q12–14) & Kanee Oct 2020 Recall (OCR Q85) · CAMLPR 2025 DACUM Clinical Chemistry (QA)",
    difficulty: "foundational",
  },
  {
    id: "cp-06",
    discipline: "chemistry",
    moduleId: "cc-2",
    dacumDomain: "QA",
    dacumCode: "CC-QA",
    stem: "While programming a new chemistry calibrator lot, a technologist accidentally types a LOWER assigned set-point value (e.g., entering 4.0 mmol/L instead of the package insert's 5.0 mmol/L) and recalibrates the analyzer. How will this error appear on the Levey-Jennings quality control chart, and can a commercial QC serum ever substitute for a primary calibrator?",
    options: [
      "Upward shift; yes, assayed QC serum may replace a missing calibrator",
      "Gradual upward trend; no, QC serum lacks matrix similarity to patient blood",
      "Downward shift; no, QC material verifies analytical performance and must never be used as a calibrator",
      "Random scatter around the original mean; yes, if two QC levels are averaged",
    ],
    correctIndex: 2,
    analogyRationale:
      "Imagine programming a digital scale to label a real 5 kg dumbbell as '4 kg.' From that exact moment onward, every real weight placed on the scale gets scaled down by 20%—creating an abrupt, flat DOWNWARD SHIFT on the Levey-Jennings chart! And remember a foundational QA law: calibrators SET the ruler while controls CHECK the ruler—never use control material as a calibrator, because testing a ruler against itself blinds you to bias.",
    distractorNotes: [
      "An upward shift happens when a calibrator is over-diluted (less real analyte than the typed set-point) or programmed with a higher-than-true set-point.",
      "A trend develops progressively over multiple days (e.g., decaying reagent/lamp), whereas a bad calibration shifts results abruptly on day one.",
    ],
    sourceCitation:
      "Biochemistry CSMLS 100 Q&A (OCR Q15 & Q82) · CAMLPR 2025 DACUM Clinical Chemistry (QA)",
    difficulty: "applied",
  },
  {
    id: "cp-07",
    discipline: "chemistry",
    moduleId: "cc-2",
    dacumDomain: "PT",
    dacumCode: "CC-PT",
    stem: "A hyperglycemic patient's serum glucose exceeds the chemistry analyzer's Analytic Measuring Range (AMR upper limit: 33.0 mmol/L). You manually mix 100 µL of patient serum with 400 µL of isotonic saline, re-analyze the dilution, and obtain a reading of 11.4 mmol/L. What is the true final glucose concentration to report?",
    options: [
      "45.6 mmol/L",
      "57.0 mmol/L",
      "68.4 mmol/L",
      "22.8 mmol/L",
    ],
    correctIndex: 1,
    analogyRationale:
      "Dilution math trips people up only when they confuse 'ratio of parts' with 'total volume'! Think of pouring 1 cup of concentrated orange juice (100 µL serum) into 4 cups of water (400 µL saline): you now hold 5 total cups of juice (500 µL total). That is a 1:5 dilution (Dilution Factor = Total Volume ÷ Sample Volume = 500 ÷ 100 = 5). Multiplying the diluted reading by 5 yields 11.4 × 5 = 57.0 mmol/L!",
    distractorNotes: [
      "45.6 mmol/L mistakenly multiplies by 4 (using diluent volume instead of total volume = sample + diluent).",
      "68.4 mmol/L mistakenly uses a factor of 6, and 22.8 mmol/L uses a factor of 2.",
    ],
    sourceCitation:
      "Bishop Clinical Chemistry 9th Ed. (Ch. 1 Laboratory Math) & Biochemistry CSMLS 100 Q&A (OCR Q16) · CAMLPR 2025 DACUM Clinical Chemistry (PT)",
    difficulty: "applied",
  },
  {
    id: "cp-08",
    discipline: "chemistry",
    moduleId: "cc-2",
    dacumDomain: "PT",
    dacumCode: "CC-PT",
    stem: "You need to prepare 500 mL of a 0.20 mol/L aqueous sodium chloride (NaCl) working solution in the laboratory. Given the molar mass of NaCl is 58.44 g/mol, what exact mass of anhydrous NaCl must you weigh out?",
    options: [
      "11.69 g",
      "29.22 g",
      "2.92 g",
      "5.84 g",
    ],
    correctIndex: 3,
    analogyRationale:
      "Break SI molarity into a two-step kitchen recipe! First, ask how many total moles belong in half a litre (500 mL = 0.500 L): Moles = Molarity × Volume (L) = 0.20 mol/L × 0.500 L = 0.10 mol. Second, convert moles to grams using molar mass: Mass = 0.10 mol × 58.44 g/mol = 5.844 g ≈ 5.84 g. Dissolve in ~300 mL reagent-grade water inside a 500 mL Class A volumetric flask, then bring carefully to the 500 mL calibration line.",
    distractorNotes: [
      "11.69 g is the mass needed for a full 1,000 mL (1.0 L) of 0.20 mol/L NaCl, forgetting to scale down to 500 mL.",
      "29.22 g prepares 500 mL of a 1.0 mol/L solution (5 times too concentrated).",
    ],
    sourceCitation:
      "Bishop Clinical Chemistry 9th Ed. (Ch. 1 SI Solutions & Molarity) · CAMLPR 2025 DACUM Clinical Chemistry (PT)",
    difficulty: "applied",
  },
  {
    id: "cp-09",
    discipline: "chemistry",
    moduleId: "cc-2",
    dacumDomain: "ER",
    dacumCode: "CC-ER",
    stem: "During a manual spectrophotometry linearity verification obeying Beer-Lambert's Law, a coloured calibrator transmits exactly 10% of incident monochromatic light (%T = 10%) through a 1.0 cm cuvette. What is its Absorbance (A), and why do clinical chemistry analyzers convert %T into Absorbance?",
    options: [
      "A = 1.000; Absorbance is directly and linearly proportional to analyte concentration, whereas %T decays logarithmically",
      "A = 0.100; Absorbance is inversely proportional to analyte concentration",
      "A = 2.000; Percent transmittance is directly proportional to concentration across all ranges",
      "A = 0.900; Absorbance eliminates the need for a reagent blank or monochromator",
    ],
    correctIndex: 0,
    analogyRationale:
      "Remember the pocket Beer-Lambert bridge: A = 2 − log₁₀(%T). Plugging in 10% gives A = 2 − log₁₀(10) = 2 − 1 = 1.000! (Quick mental anchors: 100% T → A = 0; 10% T → A = 1; 1% T → A = 2.) Light passing through darker fluid drops off on a curved exponential slide (%T), which is clumsy to calculate—converting to Absorbance straightens that curve into a ruler-straight line directly proportional to concentration (A = εbc).",
    distractorNotes: [
      "A = 2.000 corresponds to 1% transmittance (2 − log 1 = 2 − 0 = 2.000), not 10%.",
      "A = 0.100 or 0.900 wrongly treats Absorbance as a simple linear subtraction from 100%.",
    ],
    sourceCitation:
      "Bishop Clinical Chemistry 9th Ed. (Spectrophotometry) & CSMLS Lab Math Core · CAMLPR 2025 DACUM Clinical Chemistry (ER)",
    difficulty: "foundational",
  },
  {
    id: "cp-10",
    discipline: "chemistry",
    moduleId: "cc-2",
    dacumDomain: "ER",
    dacumCode: "CC-ER",
    stem: "Which optical analytical principle measures the intensity of light SCATTERED at a specific angle (e.g., 70°–90°) by antigen–antibody complexes in suspension, and how is an analyzer's Analytic Measuring Range (AMR) routinely verified in a quality assurance program?",
    options: [
      "Turbidimetry; AMR is verified solely by running a single normal control",
      "Chemiluminescence; AMR is verified by changing reagent lot numbers",
      "Nephelometry; AMR is verified using a multi-level linearity experiment spanning low to high concentrations",
      "Potentiometry; AMR is verified by measuring buffer pH at 22°C",
    ],
    correctIndex: 2,
    analogyRationale:
      "Picture dust motes sparkling in a shaft of sunlight from the side window of a dark room—that's nephelometry! Placing the photodetector off at an angle (e.g., 70°–90°) catches tiny flashes of scattered light against a dark background, making nephelometry far more sensitive than straight-line turbidimetry (180°) for measuring low-concentration proteins like urine microalbumin, CRP, and immunoglobulins. And to prove your analyzer reads accurately from bottom to top of its Analytic Measuring Range (AMR) without diluting, you run a multi-level linearity verification!",
    distractorNotes: [
      "Turbidimetry places the detector straight ahead (180°) to measure the DECREASE in transmitted light blocked by suspended particles, not angled scatter.",
      "Chemiluminescence measures light emitted directly from a chemical reaction without an external light source.",
    ],
    sourceCitation:
      "Biochemistry CSMLS 100 Q&A (OCR Q6, Q16 & Q50) & Bishop Clinical Chemistry 9th Ed. · CAMLPR 2025 DACUM Clinical Chemistry (ER)",
    difficulty: "foundational",
  },
  {
    id: "cp-11",
    discipline: "chemistry",
    moduleId: "cc-2",
    dacumDomain: "EI",
    dacumCode: "CC-EI",
    stem: "During a 20-day method evaluation of a candidate glucose analyzer using a control with a true target value of 6.00 mmol/L, the analyzer achieves a mean of 5.98 mmol/L but a Coefficient of Variation (CV) of 9.4% (acceptable CV <2.5%). What does this markedly elevated CV indicate?",
    options: [
      "High precision and poor accuracy",
      "Low precision (high random error / wide imprecision)",
      "Systematic proportional bias with excellent repeatability",
      "Normal acceptable analytical variance for serum glucose",
    ],
    correctIndex: 1,
    analogyRationale:
      "Think of an archery target: Accuracy (trueness) is how close your average arrow hits the bullseye (5.98 vs 6.00 mmol/L looks centered on average), while Precision is how tightly clustered your arrows land together. A huge 9.4% CV means your arrows are sprayed wildly all over the barn wall—high random error and LOW precision! Because individual patient results only get one shot (not an average of 20), an imprecise method is clinically unsafe.",
    distractorNotes: [
      "High precision produces a LOW CV (tight clustering), even if the group is offset from the bullseye (low accuracy).",
      "Systematic bias shifts the mean consistently away from 6.00 mmol/L rather than inflating random spread (CV).",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q69) & Biochemistry CSMLS 100 Q&A (OCR Q17) · CAMLPR 2025 DACUM Clinical Chemistry (EI)",
    difficulty: "foundational",
  },
  {
    id: "cp-12",
    discipline: "chemistry",
    moduleId: "cc-2",
    dacumDomain: "EI",
    dacumCode: "CC-EI",
    stem: "While reviewing standard clinical chemistry methodology principles for core automated assays, which analyte–reagent/reaction pairing is CORRECT?",
    options: [
      "Serum Albumin — Alkaline picrate (Jaffe) forming a red-orange chromogen",
      "Serum Creatinine — Bromocresol green (BCG) or bromocresol purple (BCP) dye binding",
      "Serum Glucose — Cupric ions (Cu²⁺) complexing with peptide bonds in alkaline medium",
      "Serum Total Protein — Biuret reaction (cupric ions Cu²⁺ complexing with peptide bonds); Glucose reference method is Hexokinase",
    ],
    correctIndex: 3,
    analogyRationale:
      "Lock in the 'Big Four' chemistry colorimetric pairings like matching keys to four hospital doors: Total Protein = Biuret (alkaline Cu²⁺ cupric ions hugging at least two peptide bonds to turn violet); Albumin = BCG or BCP dye-binding; Creatinine = Jaffe alkaline picrate (red-orange chromogen, though modern enzymatic creatininase avoids pseudochromogen interference); and Glucose reference method = Hexokinase (coupled to G6PD measuring NADPH at 340 nm)!",
    distractorNotes: [
      "Alkaline picrate (Jaffe reaction) measures creatinine, not albumin.",
      "Bromocresol green (BCG) and bromocresol purple (BCP) bind selectively to albumin, not creatinine.",
      "Note also: Biuret uses CUPRIC (Cu²⁺) ions, NOT cuprous (Cu⁺) ions!",
    ],
    sourceCitation:
      "Biochemistry CSMLS 100 Q&A (OCR Q37, Q73, Q74, Q77 & Q89) · CAMLPR 2025 DACUM Clinical Chemistry (EI)",
    difficulty: "foundational",
  },
  {
    id: "cp-13",
    discipline: "chemistry",
    moduleId: "cc-1",
    dacumDomain: "RC",
    dacumCode: "CC-RC",
    stem: "Four verified, pre-analytically acceptable clinical chemistry results finish simultaneously on your bench. Which single result represents an immediately life-threatening CRITICAL VALUE requiring urgent telephone notification with documented read-back?",
    options: [
      "Arterial blood gas pH = 7.00 (Ref: 7.35–7.45)",
      "Arterial pCO₂ = 28 mmHg (Ref: 35–45 mmHg)",
      "Random serum glucose = 14.2 mmol/L (Ref: 3.9–7.8 mmol/L)",
      "Measured serum osmolality = 301 mmol/kg (Ref: 275–295 mmol/kg)",
    ],
    correctIndex: 0,
    analogyRationale:
      "Arterial blood pH operates on a razor-thin survival tightrope (7.35–7.45; critical thresholds typically <7.20 or >7.60). A pH of 7.00 means severe, life-threatening acidemia that depresses myocardial contractility and causes lethal arrhythmias within minutes! Under Canadian ISO 15189 and hospital critical-value policy, you must immediately phone the licensed clinician/authorized nurse, verify two patient identifiers, obtain full read-back of the value, and document date, time, caller, and receiver in the LIS.",
    distractorNotes: [
      "pCO₂ 28 mmHg, glucose 14.2 mmol/L, and osmolality 301 mmol/kg are abnormal and flagged in the LIS, but fall well inside routine non-critical thresholds (typical critical glucose is <2.8 or >25.0–28.0 mmol/L).",
      "Leaving a voicemail or relying solely on routine electronic LIS posting does NOT satisfy critical-value communication requirements.",
    ],
    sourceCitation:
      "Biochemistry CSMLS 100 Q&A (OCR Q54 & Q64) & Accreditation Canada Critical Results ROP · CAMLPR 2025 DACUM Clinical Chemistry (RC)",
    difficulty: "case",
  },
  {
    id: "cp-14",
    discipline: "chemistry",
    moduleId: "cc-2",
    dacumDomain: "RC",
    dacumCode: "CC-RC",
    stem: "While reviewing returned External Proficiency Testing (EPT) performance reports for serum creatinine, you discover your laboratory reported 600 µmol/L while the peer-group target mean across all other Canadian laboratories using the same analyzer was 60 µmol/L. Internal QC was in control all month. What is the most likely root cause and required QA follow-up?",
    options: [
      "Gradual photometer lamp aging; recalibrate the creatinine assay only",
      "Random pipetting imprecision; ignore because it occurred on an EPT sample rather than a patient",
      "Post-analytical manual transcription or 10× dilution-factor multiplication error; audit raw printouts, check recent diluted patient reports for similar errors, and file a corrective action (CAPA)",
      "Electrolyte exclusion effect from lipemia; switch immediately to a direct ISE",
    ],
    correctIndex: 2,
    analogyRationale:
      "When your lab lands off by an EXACT power of 10 (600 vs 60 µmol/L) while internal QC sat smoothly on target, the analyzer almost certainly measured 60 µmol/L accurately—a human decimal shift, manual keystroke typo, or mistakenly applying a 10× dilution factor twice turned 60 into 600! Treat every EPT failure as a real patient-safety drill: pull the raw analyzer output, check whether any recent manually diluted patient creatinines suffered the same error, issue corrected reports if needed, and document a formal root-cause Corrective and Preventive Action (CAPA).",
    distractorNotes: [
      "Lamp aging or lipemia causes gradual drift or modest interference, never a clean 10-fold jump while QC stays perfectly in control.",
      "Ignoring an EPT error because 'it wasn't a real patient' misses a systemic post-analytical vulnerability that can harm real patients next week.",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q54) & ISO 15189 CAPA Standards · CAMLPR 2025 DACUM Clinical Chemistry (RC)",
    difficulty: "applied",
  },
  {
    id: "cp-15",
    discipline: "chemistry",
    moduleId: "cc-1",
    dacumDomain: "PR",
    dacumCode: "CC-PR",
    stem: "Over the past month, a chemistry technologist has repeatedly been pulled away from analyzer QC validation and STAT bench duties to help cover staffing shortages in outpatient phlebotomy, leading to near-miss reporting delays. What is the most professional and constructive action?",
    options: [
      "Refuse outright to ever help phlebotomy and complain loudly in the outpatient waiting area",
      "Document objective workload and turnaround-time impacts and request a formal workload review with the laboratory supervisor or manager",
      "Skip daily Level 2 quality control runs to save time when phlebotomy gets busy",
      "Release unverified STAT patient results automatically so turnaround times look normal",
    ],
    correctIndex: 1,
    analogyRationale:
      "Think of a commercial pilot noticing an overloaded flight checklist: silently cutting safety corners (skipping QC!) or losing your temper in front of passengers both endanger safety. Under CAMLPR Professionalism standards, you protect patients by documenting objective facts—STAT delays, pending QC, and workload overlap—and bringing a constructive request for a formal workload/staffing review to laboratory leadership (and always using plain, jargon-free language when updating patients or clinical teams).",
    distractorNotes: [
      "Skipping QC or bypassing verification compromises patient safety and violates Canadian accreditation standards.",
      "Arguing in front of outpatients erodes public trust and breaches professional workplace conduct.",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q67 & Q86) · CAMLPR 2025 DACUM Clinical Chemistry (PR)",
    difficulty: "applied",
  },

  // =========================================================================
  // HEMATOLOGY — Week 1 Mastery (cp-16 to cp-30)
  // Domains: EI(2), PT(2), SC(2), PR(2), QA(2), RC(2), ER(2), SF(1)
  // =========================================================================
  {
    id: "cp-16",
    discipline: "hematology",
    moduleId: "hm-1",
    dacumDomain: "EI",
    dacumCode: "HM-EI",
    stem: "During normal bone marrow erythropoiesis, at which maturation stage does cytoplasmic hemoglobin synthesis first become visually apparent as grey-blue polychromasia, and which final nucleated stage extrudes its condensed pyknotic nucleus to form a reticulocyte?",
    options: [
      "Pronormoblast begins visible hemoglobin; basophilic normoblast extrudes the nucleus",
      "Basophilic normoblast begins visible hemoglobin; polychromatic normoblast extrudes the nucleus",
      "Orthochromic normoblast begins visible hemoglobin; reticulocyte extrudes the nucleus",
      "Polychromatic normoblast (rubricyte) shows first visible grey-blue hemoglobin; orthochromic normoblast (metarubricyte) extrudes the pyknotic nucleus",
    ],
    correctIndex: 3,
    analogyRationale:
      "Watch a red cell mature like painting a royal-blue room pink! The pronormoblast and basophilic normoblast are packed with RNA (deep royal blue). At the polychromatic normoblast (rubricyte) stage—the LAST stage capable of mitosis—pink hemoglobin paint mixes into the blue RNA to create muddy grey-blue polychromasia! Next, the orthochromic normoblast (metarubricyte) fills almost fully with pink hemoglobin, shrinks its nucleus into a dense ink-drop (pyknosis), and ejects that nucleus like an escape pod to become a bone-marrow reticulocyte.",
    distractorNotes: [
      "Reticulocytes have ALREADY extruded their nucleus (they contain only residual ribosomal RNA meshwork, never a nucleus).",
      "Orthochromic normoblasts can no longer divide by mitosis—mitotic division stops at the polychromatic normoblast stage.",
    ],
    sourceCitation:
      "ML 7111 Hematology Topic Checklist & Rodak's / Elsevier Hematology Core · CAMLPR 2025 DACUM Hematology (EI)",
    difficulty: "foundational",
  },
  {
    id: "cp-17",
    discipline: "hematology",
    moduleId: "hm-1",
    dacumDomain: "PT",
    dacumCode: "HM-PT",
    stem: "An adult patient with normocytic, normochromic red blood cells has a verified RBC count of 5.20 ×10¹²/L, MCV 89 fL, and MCHC 338 g/L. Using the Canadian SI 'Rule of Three' verification check, what approximate Hemoglobin (g/L) and Hematocrit (L/L) should match this RBC count, and when does the Rule of Three NOT apply?",
    options: [
      "Hb ≈ 156 g/L and Hct ≈ 0.468 L/L; invalid in microcytic/hypochromic, macrocytic, or marked poikilocytic anemias",
      "Hb ≈ 15.6 g/L and Hct ≈ 0.156 L/L; applies equally to all severe iron deficiency anemias",
      "Hb ≈ 104 g/L and Hct ≈ 0.312 L/L; applies only to neonates",
      "Hb ≈ 182 g/L and Hct ≈ 0.546 L/L; invalid in healthy adults",
    ],
    correctIndex: 0,
    analogyRationale:
      "In Canadian SI units, the 'Rule of Three' is your instant mental lie-detector on every normocytic, normochromic CBC! Step 1: RBC (×10¹²/L) × 30 ≈ Hb (g/L) → 5.20 × 30 = 156 g/L (exact check from indices: 5.20 × 0.089 × 338 = 156.4 g/L!). Step 2: Hb (g/L) × 0.003 ≈ Hct (L/L) → 156 × 0.003 = 0.468 L/L (exact check: 5.20 × 0.089 = 0.463 L/L!). If the Rule of Three breaks on a supposedly normocytic smear, hunt immediately for lipemia, cold agglutinins, or hemolysis—remembering it ONLY holds for normocytic, normochromic cells!",
    distractorNotes: [
      "15.6 g/L drops a factor of 10 (confusing non-SI hemoglobin scaling with Canadian SI g/L, where RBC × 30 = 156 g/L)!",
      "In hypochromic microcytic anemia (e.g., IDA or thalassemia), pale tiny RBCs carry far less Hb per cell, so the Rule of Three deliberately breaks.",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q115) & Canadian SI Hematology Standards · CAMLPR 2025 DACUM Hematology (PT)",
    difficulty: "applied",
  },
  {
    id: "cp-18",
    discipline: "hematology",
    moduleId: "hm-1",
    dacumDomain: "SC",
    dacumCode: "HM-SC",
    stem: "An EDTA blood specimen collected for a Westergren Erythrocyte Sedimentation Rate (ESR) is held on the bench at room temperature (22°C). Within what maximum time from collection must the ESR be set up at room temperature, and how does accidentally tilting the vertical ESR tube by 3–5 degrees affect the result?",
    options: [
      "Within 24 hours at room temperature; tilting the tube falsely DECREASES the ESR",
      "Within 4 hours at room temperature (or up to 24 hours if refrigerated at 4°C and re-warmed); tilting the tube falsely INCREASES the ESR",
      "Within 30 minutes at room temperature; tilting the tube has no measurable effect",
      "Within 48 hours at room temperature; tilting the tube prevents rouleaux formation",
    ],
    correctIndex: 1,
    analogyRationale:
      "Red cells sitting warm in EDTA slowly lose their smooth biconcave shape and swell into spiky spheres that cannot stack into rouleaux—causing a falsely LOW ESR after 4 hours at room temperature (refrigerating at 4°C buys up to 24 hours, provided you bring it back to room temp and invert gently). Meanwhile, tilting an ESR tube even 3 degrees creates a 'slide chute' along the tilted wall: red cells rush down the lower wall while displaced plasma shoots freely up the upper wall, falsely INCREASING the ESR dramatically!",
    distractorNotes: [
      "24-hour stability applies ONLY when refrigerated at 4°C, never at 22°C room temperature.",
      "Other classic ESR errors: vibration/heat falsely INCREASE ESR; air bubbles, micro-clots, or cold refrigerated samples run un-warmed falsely DECREASE ESR.",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q116) & CLSI H02 ESR Standards · CAMLPR 2025 DACUM Hematology (SC)",
    difficulty: "foundational",
  },
  {
    id: "cp-19",
    discipline: "hematology",
    moduleId: "hm-1",
    dacumDomain: "SC",
    dacumCode: "HM-SC",
    stem: "You are collecting a capillary CBC into an EDTA micro-collection tube from a 2-week-old newborn infant via heel puncture. Which anatomical puncture site and maximum lancet depth are required to prevent calcaneus bone osteomyelitis?",
    options: [
      "Central posterior curve of the heel; maximum depth 3.5 mm",
      "Plantar arch center of the foot; maximum depth 3.0 mm",
      "Medial or lateral plantar surface of the heel (outside imaginary lines from the middle of the great toe and between the 4th–5th toes); maximum depth ≤2.0 mm",
      "Distal palmar tip of the newborn's index finger; maximum depth 2.5 mm",
    ],
    correctIndex: 2,
    analogyRationale:
      "In a newborn, the heel bone (calcaneus) sits shockingly close to the skin right under the center and back curve of the heel—as little as 2.4 mm deep! Puncturing the center or stabbing deeper than 2.0 mm can nick the bone and seed devastating calcaneal osteomyelitis. Always aim safely for the fleshy medial or lateral plantar borders using a newborn safety lancet ≤2.0 mm (even shallower, ≤0.85–1.0 mm, for premature infants), wipe away the first tissue-fluid drop, and avoid milking/squeezing the heel.",
    distractorNotes: [
      "Finger punctures are strictly prohibited in infants under 1 year of age due to tiny bone-to-skin distance.",
      "Squeezing or milking the heel introduces interstitial tissue fluid (diluting Hb/RBC) and causes hemolysis and micro-clotting.",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q104) & CLSI GP42 Capillary Collection · CAMLPR 2025 DACUM Hematology (SC)",
    difficulty: "applied",
  },
  {
    id: "cp-20",
    discipline: "hematology",
    moduleId: "hm-1",
    dacumDomain: "PR",
    dacumCode: "HM-PR",
    stem: "An adult outpatient arrives at the outpatient phlebotomy clinic for a routine CBC and anxiously discloses a strong history of needle phobia and fainting during previous blood draws. What is the safest, most patient-centered action before venipuncture?",
    options: [
      "Have the patient sit upright on a backless stool so you can reach their arm faster",
      "Dismiss their anxiety and draw rapidly without explaining the procedure",
      "Refuse to collect the blood permanently and send them back to the physician",
      "Recline or lay the patient flat (supine) on a bed or reclining phlebotomy chair prior to venipuncture, speak calmly, and monitor closely throughout",
    ],
    correctIndex: 3,
    analogyRationale:
      "Vasovagal syncope happens when a sudden fright drops heart rate and blood pressure, starving the brain of gravity-fighting blood flow—so someone sitting upright can topple head-first onto the tile floor! Laying a needle-phobic patient flat (supine) BEFORE you even apply the tourniquet keeps blood flowing smoothly to the brain and completely eliminates fall injury. Pair that physical safeguard with calm, jargon-free reassurance and post-draw observation.",
    distractorNotes: [
      "Never draw a known fainter sitting upright in an unguarded chair or stool.",
      "Do not offer food/drink or smelling salts (ammonia inhalants are hazardous and obsolete) during active lightheadedness—keep supine, loosen tight collar, apply cool compress, and call nursing/first aid if syncope occurs.",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q50) & CLSI GP41 Venipuncture Safety · CAMLPR 2025 DACUM Hematology (PR)",
    difficulty: "applied",
  },
  {
    id: "cp-21",
    discipline: "hematology",
    moduleId: "hm-2",
    dacumDomain: "PT",
    dacumCode: "HM-PT",
    stem: "A manual wedge peripheral blood smear dries looking excessively short, thick, and intensely dark blue-purple, with virtually no thin monolayer at the feathered edge. Which preparation error most directly produces a smear that is too thick and short?",
    options: [
      "Using a blood drop that is too large, holding the spreader slide at too steep an angle (>45°), or pushing the spreader slide too fast",
      "Holding the spreader slide at a shallow 15° angle and pushing very slowly",
      "Using a blood drop that is too small from a severely anemic patient (Hct 0.18 L/L)",
      "Allowing the unstained smear to air-dry quickly with a gentle fan",
    ],
    correctIndex: 0,
    analogyRationale:
      "Making a wedge smear works just like spreading butter on toast! A huge glob of blood, a steep vertical knife angle (>45°), or a fast jerk leaves a short, chunky, overly thick layer where red cells pile on top of each other like pancakes. Conversely, a shallow angle (<25°) or slow push stretches a thin, long smear. Pro bench tip: for polycythemia (thick blood, Hct >0.55 L/L), LOWER your angle (~20–25°); for severe anemia (watery blood, Hct <0.25 L/L), RAISE your angle (~40–45°) to maintain a crisp monolayer!",
    distractorNotes: [
      "A shallow 15° angle and slow push create an overly thin, elongated smear—the exact opposite of a thick, short smear.",
      "Rapid air-drying prevents drying artifacts (refractile 'punched-out' water-artifact holes in RBCs caused by humid slow drying).",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q58) & Rodak's / Elsevier Hematology Core · CAMLPR 2025 DACUM Hematology (PT)",
    difficulty: "applied",
  },
  {
    id: "cp-22",
    discipline: "hematology",
    moduleId: "hm-2",
    dacumDomain: "QA",
    dacumCode: "HM-QA",
    stem: "During morning hematology stain QC review of a Wright-Giemsa (Romanowsky) smear, the red blood cells appear excessively bright orange-red while neutrophil nuclei and lymphocyte cytoplasm appear very pale and washed out. What is the most probable staining defect and corrective action?",
    options: [
      "Buffer pH is too alkaline (>7.2); add sodium hydroxide to raise the buffer pH",
      "Buffer pH is too acidic (<6.4) or staining time was too short; verify and adjust the phosphate buffer to pH 6.8 (6.4–6.8)",
      "Methanol fixative evaporated completely; incubate the slide at 56°C",
      "The patient has hereditary spherocytosis; accept the stain and perform the differential",
    ],
    correctIndex: 1,
    analogyRationale:
      "Romanowsky stain is a tug-of-war between two dyes: ACIDIC red-orange Eosin (which loves basic hemoglobin) and BASIC blue-purple Methylene Blue/Azures (which love acidic DNA/RNA). Picture pH as the referee: when the buffer is TOO ACIDIC (<6.4), red eosin dominates (vivid bright red-orange RBCs) while blue dye washes right off (pale ghostly WBC nuclei)! Flip it around: when the buffer is TOO ALKALINE (>7.2) or rinsed inadequately, blue dye overwhelms everything—turning RBCs muddy grey-blue and leukocyte granules overly dark!",
    distractorNotes: [
      "Too alkaline a buffer (>7.2) turns RBCs bluish-grey and makes WBC granules excessively dark/basophilic—the exact reverse of bright red RBCs with pale WBC nuclei.",
      "Never report a manual differential off a QC-failed stain—pale nuclei mask toxic changes, chromatin clumping, and blasts.",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q49) & ML 7111 Topic Checklist · CAMLPR 2025 DACUM Hematology (QA)",
    difficulty: "applied",
  },
  {
    id: "cp-23",
    discipline: "hematology",
    moduleId: "hm-2",
    dacumDomain: "EI",
    dacumCode: "HM-EI",
    stem: "On a Wright-Giemsa peripheral blood smear from an adult who underwent emergency splenectomy following trauma, you observe single, sharply defined, round, dark-purple eccentric dots inside mature red blood cells. What are these inclusions, what are they composed of, and how do they differ from Pappenheimer bodies?",
    options: [
      "Basophilic stippling composed of precipitated hemoglobin; confirmed by crystal violet",
      "Heinz bodies composed of ribosomal RNA; confirmed by Sudan Black B",
      "Howell-Jolly bodies composed of nuclear DNA remnants normally pitted out by the spleen; Pappenheimer bodies are peripheral iron siderosomes confirmed with Perl's Prussian blue",
      "Cabot rings composed of denatured fibrinogen; confirmed by myeloperoxidase",
    ],
    correctIndex: 2,
    analogyRationale:
      "Picture the spleen as a quality-control orchard inspector pitting cherry seeds out of every red cell that squeezes through its narrow cords. Howell-Jolly bodies are leftover spherical chunks of nuclear DNA that escape inspection whenever the spleen is surgically removed or non-functional (asplenia/autosplenectomy in sickle cell disease)! Contrast the three classic Wright-visible RBC inclusions: Howell-Jolly = single round DNA dot; Basophilic stippling = scattered blue-purple RNA dust (lead poisoning/thalassemia); Pappenheimer bodies = small peripheral clusters of iron granules that light up bright blue on Perl's Prussian blue!",
    distractorNotes: [
      "Heinz bodies are denatured hemoglobin invisible on Wright-Giemsa stain (requiring supravital new methylene blue or crystal violet).",
      "Cabot rings are thin purple figure-eight or loop-shaped remnants of mitotic spindle microtubules seen in severe dyserythropoiesis.",
    ],
    sourceCitation:
      "ML 7111 Hematology Topic Checklist & Elsevier / Polansky Hematology Review · CAMLPR 2025 DACUM Hematology (EI)",
    difficulty: "foundational",
  },
  {
    id: "cp-24",
    discipline: "hematology",
    moduleId: "hm-2",
    dacumDomain: "RC",
    dacumCode: "HM-RC",
    stem: "An automated impedance CBC on a patient with Bernard-Soulier syndrome flags 'PLT Abnormal Distribution / Giant PLT' and outputs a critical platelet count of 28 ×10⁹/L. Your peripheral smear reveals no clots and no platelet clumps, but numerous giant platelets approaching red cell size, with an optical/smear-verified platelet estimate of 165 ×10⁹/L. What is the correct reporting action?",
    options: [
      "Withhold the spurious impedance platelet count of 28 ×10⁹/L; confirm via optical/fluorescent platelet channel or manual count, report the verified count, and add a giant-platelet morphology comment",
      "Immediately telephone 28 ×10⁹/L as a critical thrombocytopenia to initiate emergency platelet transfusion",
      "Recollect the specimen in a sodium citrate tube and multiply 28 ×10⁹/L by 1.1",
      "Report 28 ×10⁹/L automatically because impedance counts override smear morphology",
    ],
    correctIndex: 0,
    analogyRationale:
      "An impedance aperture sorts cells purely by electrical volume—counting particles between 2 and 20 fL as platelets and anything bigger as red cells! When giant platelets (>20 fL) roll through, the coin-sorter drops them into the RBC bucket instead of the platelet bucket, creating a frighteningly false critical thrombocytopenia (28 ×10⁹/L)! Never phone an unverified artifact—verify on a fluorescent/optical platelet channel (which stains platelet nucleic acids/surface markers regardless of size) or manual chamber count, and attach a clear morphology comment.",
    distractorNotes: [
      "Sodium citrate recollection fixes EDTA-induced platelet CLUMPING/satellitism, not inherently giant platelets (which remain giant in citrate too).",
      "Phoning a false 28 ×10⁹/L risks an unnecessary, potentially sensitizing platelet transfusion.",
    ],
    sourceCitation:
      "ML 7111 Hematology Topic Checklist & CAMLPR 2025 DACUM Hematology (RC)",
    difficulty: "case",
  },
  {
    id: "cp-25",
    discipline: "hematology",
    moduleId: "hm-2",
    dacumDomain: "ER",
    dacumCode: "HM-ER",
    stem: "A hematology analyzer outputs a clearly BIMODAL (two-peak) red blood cell volume histogram with an RDW of 22.8%, alongside a platelet histogram whose right tail rises sharply and fails to return to the baseline at 20 fL. What clinical scenario explains the bimodal RBC histogram, and what does the elevated platelet right tail flag?",
    options: [
      "Bimodal RBC peak = acute blood loss; platelet right tail = reagent background noise only",
      "Bimodal RBC peak = normal adult distribution; platelet right tail = leukopenia",
      "Bimodal RBC peak = pure hereditary spherocytosis; platelet right tail = fibrinogen depletion",
      "Bimodal RBC peak = dimorphic red cell population (e.g., recent transfusion or microcytic anemia responding to iron therapy); platelet right tail = interference from microcytes, schistocytes, giant platelets, or platelet clumps",
    ],
    correctIndex: 3,
    analogyRationale:
      "Read histograms like crowd-height graphs! A healthy RBC curve is one smooth bell-shaped hill around 80–100 fL. Two distinct hills (bimodal curve) with a wide RDW mean two separate RBC populations are circulating side by side—like a patient with microcytic iron-deficiency anemia who just received normocytic donor RBCs (or just started iron pills and released fresh normocytic reticulocytes!). Meanwhile, a platelet histogram MUST touch back down to the horizontal floor before 20 fL; if the right tail climbs upward instead, oversized platelets, clumps, or tiny RBC fragments (schistocytes/microcytes) are crossing the 20 fL fence!",
    distractorNotes: [
      "Uncomplicated acute blood loss releases normocytic cells matching existing RBCs and does not immediately create two distinct volume peaks.",
      "Ignoring a right-tail platelet histogram flag risks releasing a falsely inflated platelet count in microangiopathic hemolysis (HUS/DIC) or a falsely low count in giant platelets/clumping.",
    ],
    sourceCitation:
      "ML 7111 Hematology Topic Checklist & Rodak's Automated Analyzer Histograms · CAMLPR 2025 DACUM Hematology (ER)",
    difficulty: "applied",
  },
  {
    id: "cp-26",
    discipline: "hematology",
    moduleId: "hm-2",
    dacumDomain: "ER",
    dacumCode: "HM-ER",
    stem: "After running a visibly bloody pleural fluid specimen (RBC 1.85 ×10¹²/L, nucleated cells 42.0 ×10⁹/L) in body-fluid mode on a modern automated hematology analyzer, what immediate operational step must you perform before running a routine CSF cell count or normal patient CBC?",
    options: [
      "Immediately load the CSF specimen next because body-fluid channels cannot experience carryover",
      "Perform the analyzer's rinse/cleaning cycle and verify that the background blank count meets acceptable zero-carryover limits",
      "Permanently retire the analyzer from clinical CBC service after any serous fluid",
      "Dilute the next CSF specimen 1:100 with distilled water to wash out residual blood",
    ],
    correctIndex: 1,
    analogyRationale:
      "Think of running a thick, bloody pleural fluid right before a crystal-clear CSF (where even 0.005 ×10⁹/L WBCs signals meningitis!) like blending tomato soup and pouring drinking water into the same blender without rinsing! Even tiny carryover droplets from a bloody fluid can turn a normal CSF into a false-positive meningitis panic. Modern Canadian hematology SOPs require an immediate automated rinse/cleaning cycle plus a verified clean background blank check before touching subsequent low-count body fluids or routine CBCs.",
    distractorNotes: [
      "Never dilute CSF with distilled water—distilled water osmotically lyses RBCs and distorts WBCs.",
      "Modern hematology analyzers are specifically validated for body fluids when proper rinse and background blank checks are enforced.",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q88) & CLSI H56 Body Fluid Analysis · CAMLPR 2025 DACUM Hematology (ER)",
    is2026Update: true,
    canadaUpdateNote:
      "Modern 2026 Canadian hematology analyzers use dedicated automated body-fluid modes with fluorescent/optical channels and mandatory automated blank/carryover checks rather than relying solely on manual Neubauer hemocytometers.",
    difficulty: "applied",
  },
  {
    id: "cp-27",
    discipline: "hematology",
    moduleId: "hm-1",
    dacumDomain: "SF",
    dacumCode: "HM-SF",
    stem: "While performing manual wedge smears and spun microhematocrit determinations on the hematology bench, which biosafety practice complies with Canadian Routine Practices and CCOHS sharps injury prevention standards?",
    options: [
      "Use Mylar-wrapped or plastic microhematocrit capillary tubes, seal safely, wear gloves/lab coat, and discard all used glass slides and capillary tubes directly into a rigid puncture-resistant sharps container",
      "Use thin plain glass capillary tubes pressed forcefully into clay with bare fingers and discard used glass slides into regular paper trash",
      "Snap used glass spreader slides in half to fit them inside a soft plastic biohazard bag",
      "Wash and reuse patient blood-smear slides after soaking in 70% ethanol for 1 minute",
    ],
    correctIndex: 0,
    analogyRationale:
      "Thin plain glass capillary tubes are notorious hidden needles in hematology—pressing one into sealing clay can snap the glass straight through your glove and seed HBV, HCV, or HIV deep into your fingertip! Canadian safety standards promote plastic or Mylar-wrapped capillary tubes, strict glove/barrier protection, and immediate disposal of ALL used glass slides, coverslips, and capillary tubes into a rigid puncture-resistant sharps container—never a soft biohazard bag.",
    distractorNotes: [
      "Breaking glass slides creates jagged infectious sharps and hazardous blood aerosols, and soft bags are easily punctured by glass edges.",
      "70% ethanol does not reliably sterilize bloodborne pathogens like Hepatitis B on slides, and clinical blood slides are single-use.",
    ],
    sourceCitation:
      "CCOHS Sharps Safety & PHAC Routine Practices · CAMLPR 2025 DACUM Hematology (SF)",
    difficulty: "foundational",
  },
  {
    id: "cp-28",
    discipline: "hematology",
    moduleId: "hm-1",
    dacumDomain: "RC",
    dacumCode: "HM-RC",
    stem: "An adult admitted in hyperosmolar hyperglycemic state (serum glucose 58.0 mmol/L) has an automated impedance CBC showing an unexpected MCV of 108 fL, elevated Hct, and decreased MCHC of 296 g/L (yesterday's MCV was 88 fL). The peripheral blood smear shows completely normocytic RBCs. What causes this spurious shift and how must you handle the report?",
    options: [
      "Acute vitamin B₁₂ deficiency developed overnight; release the 108 fL MCV immediately",
      "Cold IgM autoagglutinin clumping; incubate the EDTA tube at 37°C for 30 minutes",
      "Hyperosmolar patient RBCs rapidly draw water in and swell inside standard isotonic analyzer diluent; withhold spurious MCV/Hct/MCHC, perform an equilibrated dilution or spun microhematocrit per SOP, and recalculate",
      "Severe lipemia scattering light in the Hb cuvette; perform a saline plasma replacement",
    ],
    correctIndex: 2,
    analogyRationale:
      "Red cells swimming in syrupy 58.0 mmol/L blood glucose are packed with intracellular glucose too—making them hyperosmolar little sponges! The instant the analyzer drops those cells into standard isotonic diluent, water rushes inside by osmosis and puffs them up like water balloons—falsely raising MCV and Hct while diluting MCHC downward (notice MCHC is LOW at 296 g/L, the exact opposite of cold agglutinins or lipemia!). Allowing a manual pre-dilution in analyzer isotonic diluent to equilibrate (~10–15 min per SOP) or checking spun microhematocrit restores true normocytic indices before reporting.",
    distractorNotes: [
      "Both cold agglutinins and lipemia produce a FALSELY HIGH MCHC (>365 g/L), whereas osmotic swelling from severe hyperglycemia produces a FALSELY LOW MCHC (<310 g/L).",
      "True megaloblastic macrocytosis develops over weeks, never jumping +20 fL overnight.",
    ],
    sourceCitation:
      "Rodak's / Elsevier Hematology Interference Table & CAMLPR 2025 DACUM Hematology (RC)",
    difficulty: "case",
  },
  {
    id: "cp-29",
    discipline: "hematology",
    moduleId: "hm-2",
    dacumDomain: "PR",
    dacumCode: "HM-PR",
    stem: "A peripheral smear from a 67-year-old outpatient with a WBC count of 68.0 ×10⁹/L shows 89% small mature-appearing lymphocytes and abundant fragile 'smudge cells' (basket cells). Before the hematopathologist reviews the slide, the family physician phones asking you to confirm a diagnosis of Chronic Lymphocytic Leukemia (CLL). What is the proper professional and technical response?",
    options: [
      "Confirm the diagnosis of CLL verbally over the phone so the doctor can begin chemotherapy today",
      "Refuse to share even the verified WBC count until the physician sends a written legal request",
      "Ignore the smudge cells during the differential and report them as degenerated neutrophils",
      "Communicate the verified objective CBC and differential findings, note that the smear has been referred to the hematopathologist for diagnostic interpretation, and prepare an albumin-stabilized smear per SOP to minimize smudge-cell distortion",
    ],
    correctIndex: 3,
    analogyRationale:
      "Mature lymphocytosis with abundant smudge cells is indeed the classic hallmark of CLL—and adding 1 drop of 22% bovine serum albumin to 4–5 drops of blood stabilizes fragile lymphocytic membranes so an accurate differential can be counted! However, rendering a definitive medical diagnosis of leukemia is a physician/hematopathologist controlled act outside an MLT's scope of practice. Professionally provide verified objective laboratory findings, explain that slide referral to the hematopathologist is underway, and never step over the diagnostic boundary.",
    distractorNotes: [
      "MLTs report verified objective analytical and morphologic observations; diagnosing malignancy belongs to the hematopathologist/physician.",
      "Smudge cells are fragile lymphocytes ruptured during wedge smearing, never neutrophils—and counting a distorted smear without albumin prep skews the differential.",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q62) & CAMLPR 2025 DACUM Hematology (PR)",
    difficulty: "case",
  },
  {
    id: "cp-30",
    discipline: "hematology",
    moduleId: "hm-2",
    dacumDomain: "QA",
    dacumCode: "HM-QA",
    stem: "In addition to running stabilized commercial whole-blood quality control material every shift, high-volume Canadian hematology analyzers continuously track Bull's moving-average algorithm (X̄B). What parameters does Bull's algorithm monitor and what unique QA advantage does it provide?",
    options: [
      "It averages patient WBC and platelet counts every 500 samples to replace commercial QC completely",
      "It tracks weighted moving averages of patient RBC indices (MCV, MCH, MCHC) across batches of 20 patient samples to detect subtle instrument drift between scheduled QC runs",
      "It checks Wright-Giemsa stain buffer pH automatically on every smear",
      "It adjusts individual patient hemoglobin results downward when lipemia is detected",
    ],
    correctIndex: 1,
    analogyRationale:
      "Think of commercial QC as checking your car's tire pressure once every morning, whereas Bull's Moving Average (X̄B) is a live dashboard TPMS sensor watching your tires every single kilometre! Because human population averages for MCV, MCH, and MCHC stay remarkably steady across random groups of 20 patients (barring skewed oncology/neonatal batches), any subtle drift in aperture calibration, diluent osmolality, or photometer lamp shows up immediately in real patient data—complementing (never replacing!) commercial controls.",
    distractorNotes: [
      "WBC and platelet counts vary wildly across hospital patients and are NOT used for Bull's X̄B algorithm—only stable RBC indices (MCV, MCH, MCHC) work reliably.",
      "Patient-based moving averages supplement commercial whole-blood QC; they never replace scheduled commercial controls.",
    ],
    sourceCitation:
      "ML 7111 Hematology QA Core & Elsevier / Harr Hematology Review · CAMLPR 2025 DACUM Hematology (QA)",
    difficulty: "foundational",
  },

  // =========================================================================
  // CLINICAL MICROBIOLOGY — Week 1 Mastery (cp-31 to cp-45)
  // Domains: SF(2), ER(2), SC(2), PT(2), EI(2), QA(2), RC(1), PR(2)
  // =========================================================================
  {
    id: "cp-31",
    discipline: "microbiology",
    moduleId: "mb-1",
    dacumDomain: "SF",
    dacumCode: "MB-SF",
    stem: "Under the Public Health Agency of Canada (PHAC) Canadian Biosafety Standard (3rd Edition), which suite of facility engineering controls is specifically REQUIRED for a Containment Level 3 (CL3) microbiology laboratory propagating Risk Group 3 airborne pathogens such as Mycobacterium tuberculosis?",
    options: [
      "Directional inward negative airflow, a double-door self-closing anteroom, HEPA-filtered exhaust air, and certified Class II BSCs for all open manipulations",
      "Positive outward air pressure blowing into the hallway, open-bench Bunsen burners, and standard office doors",
      "Standard Containment Level 2 open doors with recirculated hallway air and tabletop HEPA purifiers only",
      "Full positive-pressure encapsulated space suits supplied by breathing-air hoses (exclusive to CL4)",
    ],
    correctIndex: 0,
    analogyRationale:
      "Picture a Containment Level 3 (CL3) lab like a giant vacuum-sealed submarine chamber: air ALWAYS flows inward from clean hallway → double-door anteroom → dirty CL3 workroom (negative directional airflow), and every breath of air leaving the room must pass through certified 0.3 µm HEPA filters so zero infectious aerosols ever escape outside! Combined with Class II BSCs, pass-through autoclaves, and N95/PAPR respiratory protection, CL3 keeps Risk Group 3 airborne killers like M. tuberculosis and Brucella strictly locked in.",
    distractorNotes: [
      "Positive outward air pressure would blow airborne TB aerosols straight out into hospital corridors (positive pressure is used for sterile pharmacies/cleanrooms, never CL3!).",
      "Positive-pressure full-body air-supplied suits are hallmarks of Containment Level 4 (CL4) for Risk Group 4 agents like Ebola.",
    ],
    sourceCitation:
      "PHAC Canadian Biosafety Standard (3rd Ed.) & Michener MI905 Biosafety · CAMLPR 2025 DACUM Clinical Microbiology (SF)",
    is2026Update: true,
    canadaUpdateNote:
      "2026 Canadian microbiology exams follow PHAC's Human Pathogens and Toxins Act (HPTA) and Canadian Biosafety Standard (3rd Ed.), using 'Containment Levels (CL1–CL4)' and 'Risk Groups (RG1–RG4)' rather than US BSL terminology.",
    difficulty: "foundational",
  },
  {
    id: "cp-32",
    discipline: "microbiology",
    moduleId: "mb-1",
    dacumDomain: "SF",
    dacumCode: "MB-SF",
    stem: "A regional Canadian laboratory must ship a frozen diagnostic stool specimen classified as Category B Biological Substance (UN 3373) on dry ice by air courier to a provincial reference laboratory. Under Transport Canada TDG (Packing Instruction P650) regulations, which packaging configuration is mandatory?",
    options: [
      "Place the primary specimen tube and dry ice together inside one tightly sealed airtight steel canister to prevent CO₂ escape",
      "Wrap the primary tube in a single zip-lock bag inside a padded mailing envelope labeled UN 2814",
      "Use triple packaging (leakproof primary receptacle + leakproof secondary packaging with sufficient absorbent + rigid outer box bearing the UN 3373 diamond mark) and place dry ice OUTSIDE the secondary packaging in an outer insulated box that allows CO₂ venting",
      "Ship in a standard Styrofoam picnic cooler with no absorbent material and no UN markings",
    ],
    correctIndex: 2,
    analogyRationale:
      "Think of Transport Canada TDG triple packaging like Russian nesting dolls built for a drop test: (1) Leakproof primary tube, (2) Leakproof secondary container packed with enough absorbent to soak up the ENTIRE liquid volume if the tube breaks, and (3) Rigid outer box displaying the diamond 'UN 3373 — Biological Substance, Category B' label. And here is the classic dry-ice physics rule: dry ice sublimates into expanding CO₂ gas—putting dry ice inside a hermetically sealed container turns the package into a literal bomb! Always pack dry ice outside the secondary container inside a vented outer insulated box (with Class 9 UN 1845 dry ice markings).",
    distractorNotes: [
      "Sealing dry ice inside an airtight canister causes catastrophic pressure rupture during transport.",
      "UN 2814 is reserved for high-consequence Category A infectious substances (e.g., propagated TB cultures, Ebola, B. anthracis), not routine Category B diagnostic specimens.",
    ],
    sourceCitation:
      "Transport Canada TDG Regulations (Part 2 / P650) & PHAC Biosafety · CAMLPR 2025 DACUM Clinical Microbiology (SF)",
    is2026Update: true,
    canadaUpdateNote:
      "Canadian MLTs must know Transport Canada TDG triple-packaging rules differentiating UN 3373 (Category B, P650) from UN 2814 (Category A human, P620) and mandatory venting for UN 1845 dry ice.",
    difficulty: "applied",
  },
  {
    id: "cp-33",
    discipline: "microbiology",
    moduleId: "mb-1",
    dacumDomain: "ER",
    dacumCode: "MB-ER",
    stem: "A bottle of dehydrated MacConkey agar powder directs adding 51.5 g per 1.0 L of purified water, followed by steam autoclaving. How many grams of powder are required to prepare 650 mL of medium, and at what temperature is the Geobacillus stearothermophilus biological spore indicator incubated to verify autoclave sterilization?",
    options: [
      "39.61 g; incubated at 22°C",
      "79.23 g; incubated at 35°C",
      "12.62 g; incubated at 42°C",
      "33.48 g; incubated at 56°C",
    ],
    correctIndex: 3,
    analogyRationale:
      "Do the proportion math cleanly: 51.5 g/L × 0.650 L = 33.475 g → rounds to 33.48 g! (Sanity check: 650 mL is slightly more than half a litre, and half of 51.5 g is ~25.8 g, so 33.48 g makes total intuitive sense!) Next, remember why Geobacillus stearothermophilus is the gold-standard steam autoclave biological indicator: it is a heat-loving thermophile whose hardy spores ONLY germinate and turn the indicator broth yellow when incubated hot at 55–60°C (classically 56°C)!",
    distractorNotes: [
      "79.23 g mistakenly divides 51.5 by 0.650 instead of multiplying—always sanity-check that a smaller volume needs LESS powder than 51.5 g!",
      "Incubating G. stearothermophilus at 22°C or 35°C fails to grow surviving thermophilic spores, producing dangerous false-negative sterility checks.",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q58) & Modern 2026 Autoclave QC Standards · CAMLPR 2025 DACUM Clinical Microbiology (ER)",
    is2026Update: true,
    canadaUpdateNote:
      "Older recalls refer to 'Bacillus stearothermophilus.' Current 2026 taxonomy is Geobacillus stearothermophilus (thermophilic steam autoclave BI incubated at 56°C), whereas Bacillus atrophaeus tests dry-heat/ethylene oxide sterilizers at 35–37°C.",
    difficulty: "foundational",
  },
  {
    id: "cp-34",
    discipline: "microbiology",
    moduleId: "mb-1",
    dacumDomain: "ER",
    dacumCode: "MB-ER",
    stem: "During a busy evening shift, the primary automated continuous-monitoring blood culture incubator experiences a complete mechanical failure that persists after standard troubleshooting. What is the correct immediate operational action, and how are clinically significant blood culture isolates routinely archived long-term?",
    options: [
      "Phone every hospital ward to stop drawing blood cultures until repairs finish next week; store isolates at 4°C for 1 month",
      "Transfer and load bottles into the validated backup blood culture instrument (following SOP QC/contingency subculture checks) and alert supervisor/service; archive significant isolates frozen at −70°C for at least 1 year",
      "Leave all unincubated blood culture bottles on the open bench at 22°C until morning; freeze isolates at −20°C for 6 months",
      "Discard all pending negative blood culture bottles from the failed unit; discard isolates immediately after reporting",
    ],
    correctIndex: 1,
    analogyRationale:
      "Blood cultures represent potentially fatal sepsis—patient care NEVER stops because one instrument breaks! Think of a hospital backup generator: once first-line troubleshooting fails, immediately transition bottles to the validated backup analyzer (verifying QC/temperature and performing SOP manual blind subcultures if no automated backup exists) while logging a repair ticket and notifying the supervisor. And when archiving significant bloodstream pathogens for future susceptibility or outbreak comparison, ultra-low freezing at −70°C (in skim milk/glycerol broth) preserves viability for ≥1 year (whereas frost-free −20°C freezers kill delicate organisms through freeze-thaw cycles).",
    distractorNotes: [
      "Telling clinicians to stop collecting blood cultures in septic patients puts lives in immediate jeopardy.",
      "Storing isolates on the open bench or in a 4°C refrigerator rapidly kills fastidious organisms like S. pneumoniae and H. influenzae.",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q89) & Microbiology CSMLS 100 Q&A (OCR Q39) · CAMLPR 2025 DACUM Clinical Microbiology (ER)",
    difficulty: "applied",
  },
  {
    id: "cp-35",
    discipline: "microbiology",
    moduleId: "mb-2",
    dacumDomain: "SC",
    dacumCode: "MB-SC",
    stem: "Which transport medium best preserves the viability of bacterial enteric pathogens (such as Salmonella, Shigella, and Campylobacter) when stool plating is delayed, AND at what temperature must cerebrospinal fluid (CSF) for bacterial culture be held prior to processing?",
    options: [
      "Cary-Blair transport medium for stool; hold CSF at room temperature (20–25°C) or 35°C incubator—NEVER refrigerate at 4°C",
      "SAF parasitology fixative for stool; refrigerate CSF immediately at 4°C overnight",
      "Dry sterile cotton swab for stool; freeze CSF at −20°C until morning",
      "Buffered glycerol saline for all Campylobacter stools; pack CSF in an ice-water slurry",
    ],
    correctIndex: 0,
    analogyRationale:
      "Match each fragile microbe to its survival suit! For delayed stool bacterial C&S, Cary-Blair semi-solid medium (low nutrients, high pH ~8.4, minimal agar) keeps Salmonella, Shigella, Vibrio, and Campylobacter alive without letting normal gut E. coli overgrow and acidify them to death. Meanwhile, NEVER put CSF (or genital swabs for N. gonorrhoeae) in the 4°C fridge—fastidious meningitis killers like Neisseria meningitidis and Haemophilus influenzae rapidly die in the cold! Hold CSF at room temperature or 35°C and process STAT.",
    distractorNotes: [
      "Buffered glycerol saline is toxic to Campylobacter species (and Vibrio), making Cary-Blair the universal Canadian stool bacterial transport medium.",
      "SAF (sodium acetate–acetic acid–formalin) fixative kills bacteria completely and is strictly for Ova & Parasite (O&P) microscopy, never bacterial culture.",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q61) & Michener MI905 Module 2 · CAMLPR 2025 DACUM Clinical Microbiology (SC)",
    difficulty: "foundational",
  },
  {
    id: "cp-36",
    discipline: "microbiology",
    moduleId: "mb-2",
    dacumDomain: "SC",
    dacumCode: "MB-SC",
    stem: "Four clinical specimens arrive at microbiology accessioning with requisitions for anaerobic bacterial culture. Which single specimen is APPROPRIATE to accept and process for anaerobic culture?",
    options: [
      "Induced expectorated sputum in a sterile cup",
      "Throat swab collected in routine aerobic gel transport",
      "Needle-aspirated pleural fluid submitted in an oxygen-free anaerobic transport vial",
      "Vaginal swab collected during a routine pelvic examination",
    ],
    correctIndex: 2,
    analogyRationale:
      "Picture mucosal surfaces (mouth, throat, upper airway, vagina, bowel, skin surface) as rainforests already teeming with billions of normal resident anaerobes! Culturing a throat swab, routine sputum, or vaginal swab anaerobically just grows meaningless normal mucosal flora and wastes days of bench time. Acceptable anaerobic specimens MUST bypass mucosal flora via sterile needle aspiration or deep tissue biopsy—such as pleural fluid, peritoneal fluid, deep abscess aspirate, or suprapubic bladder aspirate—delivered promptly in an oxygen-free anaerobic vial or capped syringe (needle removed!).",
    distractorNotes: [
      "Induced sputum passes through the heavily colonized oral cavity (which holds ~10⁹ anaerobes/mL of saliva), making it unacceptable for anaerobic culture.",
      "Even when a sample is acceptable, superficial dry swabs expose obligate anaerobes to lethal atmospheric oxygen.",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q19) & ANAEROBIC_BACTERIA.pdf · CAMLPR 2025 DACUM Clinical Microbiology (SC)",
    difficulty: "applied",
  },
  {
    id: "cp-37",
    discipline: "microbiology",
    moduleId: "mb-2",
    dacumDomain: "PT",
    dacumCode: "MB-PT",
    stem: "An undiluted cystoscopy (catheterized sterile invasive) urine specimen is inoculated onto Sheep Blood and MacConkey agars using a calibrated 0.01 mL (10 µL) loop. After 24 hours of incubation, 120 colonies of a single Gram-negative bacillus grow on the blood agar plate. How is this count calculated in Canadian SI units (CFU/L), and what calibrated loop volume is standard for routine midstream urines?",
    options: [
      "120 ×10⁶ CFU/L; routine midstream urine uses a 0.1 mL loop",
      "1.2 ×10⁶ CFU/L; routine midstream urine uses a 0.01 mL loop",
      "1.2 ×10⁴ CFU/L; routine midstream urine uses a 1.0 mL pipette",
      "1.2 ×10⁷ CFU/L (12 ×10⁶ CFU/L); routine midstream urine uses a 0.001 mL (1 µL) loop",
    ],
    correctIndex: 3,
    analogyRationale:
      "Step cleanly through Canadian SI urine math! Because an invasive cystoscopy/suprapubic urine expects lower colony counts to be clinically meaningful, labs use a larger 0.01 mL (10 µL) loop (multiplier = ×100 per mL, or ×10⁵ per Litre!). Multiply: 120 colonies × 100 = 12,000 CFU/mL → multiply by 1,000 mL/L = 12,000,000 CFU/L = 12 ×10⁶ CFU/L (1.2 ×10⁷ CFU/L)! By contrast, routine midstream urines use a tiny 0.001 mL (1 µL) calibrated loop (where 1 colony = 1 ×10⁶ CFU/L and 100 colonies = 100 ×10⁶ CFU/L = 1 ×10⁸ CFU/L).",
    distractorNotes: [
      "1.2 ×10⁴ is the count in CFU/mL, forgetting the final ×1,000 conversion into Canadian SI CFU/L!",
      "120 ×10⁶ CFU/L wrongly applies the 0.001 mL (1 µL) loop multiplier instead of the 0.01 mL (10 µL) loop multiplier.",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q45 & Q52) & Michener MI905 Module 2 · CAMLPR 2025 DACUM Clinical Microbiology (PT)",
    difficulty: "applied",
  },
  {
    id: "cp-38",
    discipline: "microbiology",
    moduleId: "mb-2",
    dacumDomain: "PT",
    dacumCode: "MB-PT",
    stem: "During the four-step Gram stain procedure, what is the specific chemical function of Gram's iodine, and why may an aged (>48–72 hour) pure culture of Gram-positive bacilli (e.g., Bacillus species) stain falsely pink or Gram-variable?",
    options: [
      "Iodine acts as a lipid solvent that strips outer membranes; aged cells thicken their peptidoglycan and reject crystal violet",
      "Iodine acts as a mordant forming a large insoluble crystal violet–iodine (CV-I) complex trapped inside thick peptidoglycan; aged Gram-positive cells undergo cell-wall autolysis and leak CV-I during decolorization",
      "Iodine acts as the secondary counterstain; aged cells absorb excess safranin over intact cell walls",
      "Iodine heat-fixes bacteria to glass; aged cells wash completely off the slide",
    ],
    correctIndex: 1,
    analogyRationale:
      "Imagine crystal violet dye molecules as tiny marbles rolling into a bacterial cell wall. On their own they can easily roll right back out! Adding Gram's iodine acts like superglue (a mordant), clumping crystal violet molecules into bulky CV-I boulders. When acetone-alcohol hits, Gram-positive cells have a thick multi-layered peptidoglycan mesh that dehydrates and shrinks tight around those boulders (staying purple), whereas Gram-negative cells have an outer lipid membrane that dissolves and a paper-thin peptidoglycan layer that lets the boulders wash straight out (staining pink with safranin). In old >48-hour cultures, dying Gram-positive cells start autolyzing holes in their walls—so boulders leak out and they mimic Gram-negatives!",
    distractorNotes: [
      "Acetone-alcohol—NOT Gram's iodine—is the decolorizer/lipid solvent.",
      "Always perform Gram stains from fresh 18–24 hour cultures whenever verifying colony Gram reaction.",
    ],
    sourceCitation:
      "Michener MI905 Module 2 (Gram Stain Principles) & Mahon / Bailey & Scott's Microbiology · CAMLPR 2025 DACUM Clinical Microbiology (PT)",
    difficulty: "foundational",
  },
  {
    id: "cp-39",
    discipline: "microbiology",
    moduleId: "mb-2",
    dacumDomain: "EI",
    dacumCode: "MB-EI",
    stem: "A mixed broth containing Streptococcus pyogenes and Enterococcus faecalis is subcultured onto BOTH Colistin-Nalidixic Acid (CNA) sheep blood agar and MacConkey agar formulated WITHOUT crystal violet. What is the expected growth pattern on each plate after 24 hours at 35°C?",
    options: [
      "CNA: both S. pyogenes and E. faecalis grow; MacConkey without crystal violet: E. faecalis grows while S. pyogenes is inhibited",
      "CNA: both S. pyogenes and E. faecalis grow; MacConkey without crystal violet: no growth of either organism",
      "CNA: only E. faecalis grows; MacConkey without crystal violet: both organisms grow",
      "CNA: no growth of either organism; MacConkey without crystal violet: only S. pyogenes grows",
    ],
    correctIndex: 0,
    analogyRationale:
      "Look closely at the selective 'bouncers' standing at the door of each plate! CNA blood agar adds colistin and nalidixic acid to block Gram-negative rods while welcoming ALL Gram-positive cocci—so BOTH S. pyogenes and E. faecalis grow happily on CNA. Standard MacConkey agar has TWO Gram-positive blockers (crystal violet + bile salts). When you remove crystal violet (MacConkey without CV), bile salts STILL block delicate Streptococcus pyogenes—but tough gut-dwelling Enterococcus faecalis laughs at bile salts (remember bile-esculin positive!) and grows as tiny pinpoint colonies!",
    distractorNotes: [
      "On standard MacConkey WITH crystal violet, Gram-positive organisms (including almost all streptococci/staphylococci) are inhibited; removing crystal violet specifically allows bile-tolerant Enterococcus spp. to grow.",
      "CNA inhibits Gram-negative bacilli, never Gram-positive streptococci.",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q26) & Michener MI905 Culture Media · CAMLPR 2025 DACUM Clinical Microbiology (EI)",
    difficulty: "applied",
  },
  {
    id: "cp-40",
    discipline: "microbiology",
    moduleId: "mb-2",
    dacumDomain: "EI",
    dacumCode: "MB-EI",
    stem: "A throat swab from a symptomatic patient is submitted specifically for Neisseria gonorrhoeae culture, and a separate stool specimen is inoculated into Selenite F broth to enhance Salmonella recovery. Which primary selective plate and incubation atmosphere are required for N. gonorrhoeae, and how is Selenite F broth classified?",
    options: [
      "MacConkey agar in ambient air; Selenite F is a differential solid agar",
      "Sheep Blood Agar in an anaerobic jar; Selenite F is a non-selective nutritive broth",
      "Hektoen Enteric agar at 42°C microaerophilically; Selenite F is a transport gel",
      "Modified Thayer-Martin (or New York City) agar plus Chocolate agar in 5% CO₂ (capnophilic) at 35°C; Selenite F is a selective-enrichment broth",
    ],
    correctIndex: 3,
    analogyRationale:
      "Neisseria gonorrhoeae is a diva pathogen: it demands heated lysed blood nutrients (Chocolate agar) AND 5% CO₂ (capnophilic atmosphere) at 35°C—yet in a throat or endocervical swab, fast-growing normal flora would bury it in hours! Adding antibiotics (vancomycin, colistin, nystatin, trimethoprim) in Modified Thayer-Martin (MTM) or New York City (NYC) agar suppresses mouth/genital flora so N. gonorrhoeae shines through. Meanwhile, Selenite F broth selectively suppresses normal gut coliforms while enriching low numbers of Salmonella—making it a classic selective-enrichment broth!",
    distractorNotes: [
      "Never reject a throat swab for N. gonorrhoeae—pharyngeal gonorrhea is clinically important, and MTM/NYC suppresses oral flora (note: never report a direct throat Gram stain for gonorrhea because commensal oral Neisseria look identical!).",
      "42°C microaerophilic incubation (5% O₂, 10% CO₂, 85% N₂) is for Campylobacter jejuni, not Neisseria.",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q12, Q42 & Q48) & Michener MI905 · CAMLPR 2025 DACUM Clinical Microbiology (EI)",
    difficulty: "foundational",
  },
  {
    id: "cp-41",
    discipline: "microbiology",
    moduleId: "mb-2",
    dacumDomain: "QA",
    dacumCode: "MB-QA",
    stem: "A hospital microbiology laboratory receives a weekly shipment of CLSI M22-A3 exempt commercially prepared media (5% Sheep Blood Agar and MacConkey Agar) accompanied by valid manufacturer QC certificates. Which routine user quality assurance verification MUST the laboratory still perform and document on every shipment?",
    options: [
      "Measure exact NaCl molarity and titrate agar pH on every single plate with a glass probe",
      "Challenge every single batch with four ATCC control strains before releasing any plate",
      "Inspect and document lot/expiry dates, visual signs of contamination, hemolysis/colour changes, cracking/dehydration, and proper delivery temperature",
      "Autoclave one plate from each sleeve at 121°C to verify melting point",
    ],
    correctIndex: 2,
    analogyRationale:
      "CLSI M22-A3 exempts reliable, low-failure commercial media (like SBA and MAC) from repetitive user ATCC growth challenges ONLY because the manufacturer already ran full QC—like buying factory-inspected fresh groceries! You don't rebuild the factory test, but you ALWAYS check the package before cooking: verify lot numbers, expiry dates, receipt temperature (no frozen/lysed blood plates!), and visually inspect for mould/bacterial contamination, dried shrunken agar, cracks, or hemolysis.",
    distractorNotes: [
      "Full user ATCC organism QC IS required for non-exempt complex/high-failure commercial media such as Modified Thayer-Martin (MTM), Chocolate agar, and Campylobacter selective agar.",
      "Autoclaving a poured agar plate melts and destroys it, and titrating pH on every commercial plate is unnecessary.",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q53 & Q54) & CLSI M22-A3 Media QC · CAMLPR 2025 DACUM Clinical Microbiology (QA)",
    difficulty: "foundational",
  },
  {
    id: "cp-42",
    discipline: "microbiology",
    moduleId: "mb-2",
    dacumDomain: "QA",
    dacumCode: "MB-QA",
    stem: "While reviewing the daily Gram stain quality control slide prepared with Staphylococcus aureus (Gram-positive cocci) and Escherichia coli (Gram-negative bacilli) alongside 12 patient wound smears, you observe that BOTH the S. aureus cocci and the E. coli bacilli stained pale pink-red. What error occurred and what is the mandatory corrective action?",
    options: [
      "Under-decolorization; release all 12 patient Gram stains with an explanatory comment",
      "Over-decolorization (or omitted/deteriorated Gram's iodine mordant); hold all 12 patient Gram stains, troubleshoot reagents/timing, pass repeat QC, and re-stain the patient slides",
      "Safranin counterstain was omitted; report all patient slides as Gram-negative",
      "Normal aging of E. coli; accept the batch and release results",
    ],
    correctIndex: 1,
    analogyRationale:
      "Your daily Gram stain QC slide is the canary in the coal mine! S. aureus MUST shine deep purple-blue while E. coli stains crisp pink-red. When even robust purple S. aureus turns pink, either acetone-alcohol stayed on way too long (over-decolorization) or Gram's iodine was skipped/expired so the CV-I complex never locked in! You must immediately quarantine that entire batch of 12 patient slides—releasing them could make a lethal S. aureus or S. pneumoniae infection look Gram-negative and trigger completely wrong empiric antibiotics!",
    distractorNotes: [
      "Under-decolorization causes the OPPOSITE failure: E. coli (and host PMNs) stay falsely purple-blue instead of turning pink.",
      "Omitting safranin leaves Gram-negative E. coli colourless/invisible rather than turning S. aureus pink.",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q73) & Michener MI905 Gram Stain QC · CAMLPR 2025 DACUM Clinical Microbiology (QA)",
    difficulty: "applied",
  },
  {
    id: "cp-43",
    discipline: "microbiology",
    moduleId: "mb-2",
    dacumDomain: "RC",
    dacumCode: "MB-RC",
    stem: "You perform a STAT cytospin Gram stain on a cloudy cerebrospinal fluid (CSF) specimen from an 18-year-old university student presenting with fever, neck stiffness, and petechial rash, and observe abundant PMNs with intracellular Gram-negative kidney-bean-shaped diplococci. Which immediate reporting notifications are mandatory?",
    options: [
      "Immediately telephone the critical CSF Gram stain result (with read-back) to the attending physician AND promptly alert Infection Prevention and Control (IPAC) / Public Health for immediate droplet precautions and contact prophylaxis",
      "Wait 24 hours for Chocolate agar colony confirmation and MALDI-TOF identification before calling the ward",
      "Enter the result quietly into the LIS for routine morning clinical sign-off",
      "Call only the hospital pharmacy without speaking to the physician or IPAC",
    ],
    correctIndex: 0,
    analogyRationale:
      "Intracellular Gram-negative diplococci in CSF shout presumptive Neisseria meningitidis—bacterial meningitis that can kill a healthy young adult within hours AND spread rapidly via respiratory droplets to roommates and ER staff! Two urgent alarm bells ring simultaneously: (1) Immediate critical phone call with read-back to the physician so targeted IV antibiotics start right away, and (2) Immediate IPAC / Public Health alert so droplet isolation goes up on the patient's door and exposed close contacts receive chemoprophylaxis (e.g., rifampin/ciprofloxacin/ceftriaxone).",
    distractorNotes: [
      "Waiting 24 hours for culture growth risks patient death and secondary meningitis outbreaks among hospital staff and dorm contacts.",
      "Under Canadian public health law, invasive meningococcal disease is an urgently notifiable communicable disease.",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q82) & PHAC Notifiable Diseases / IPAC Canada · CAMLPR 2025 DACUM Clinical Microbiology (RC)",
    difficulty: "case",
  },
  {
    id: "cp-44",
    discipline: "microbiology",
    moduleId: "mb-1",
    dacumDomain: "PR",
    dacumCode: "MB-PR",
    stem: "An expectorated sputum specimen submitted for routine bacterial C&S shows >25 squamous epithelial cells/LPF and <5 PMNs/LPF on Gram stain (unacceptable salivary contamination by Bartlett/Murray-Washington Q-score criteria). When you phone to reject the specimen, the ward nurse becomes frustrated and demands you culture it anyway because 'it took 20 minutes to collect.' What is the best professional response?",
    options: [
      "Give in and culture the saliva specimen silently to avoid conflict with nursing",
      "Hang up abruptly after stating 'policy is policy' without explaining why",
      "Listen empathetically, explain calmly in plain language that culturing oral saliva yields misleading mouth flora that risks wrong antibiotics, uphold the rejection policy, and offer guidance on collecting a deep coughed sputum (or offer microbiologist consultation if truly irreplaceable)",
      "Report 'No Growth' without plating so the nurse thinks it was processed",
    ],
    correctIndex: 2,
    analogyRationale:
      "Great lab professionals are diplomatic patient-safety advocates! When a busy nurse pushes back on a rejection, never cave in (culturing spit leads to dangerous antibiotic overtreatment!) and never snap back defensively. Calmly explain the clinical 'why' without lab jargon—saliva carries mouth bacteria that bury true lung pathogens—uphold the validated Q-score policy, and partner constructively on getting a quality deep respiratory sample (or escalating to the medical microbiologist if the patient cannot produce another sample).",
    distractorNotes: [
      "Falsifying a 'No Growth' report without culturing is serious professional misconduct and falsification of medical records.",
      "Caving in to culture salivary contamination directly harms patient antibiotic stewardship.",
    ],
    sourceCitation:
      "Michener MI905 Module 2 (Sputum Q-Score) & CAMLPR 2025 DACUM Clinical Microbiology (PR)",
    difficulty: "applied",
  },
  {
    id: "cp-45",
    discipline: "microbiology",
    moduleId: "mb-1",
    dacumDomain: "PR",
    dacumCode: "MB-PR",
    stem: "At midnight shift change in microbiology, an outgoing technologist who has been dealing with multiple STAT blood cultures and an instrument alarm looks visibly exhausted and snaps rudely at you when you ask a question about pending Gram stains. What is the most professional response under CAMLPR teamwork standards?",
    options: [
      "Snap back loudly to establish personal boundaries in front of the shift",
      "Ignore the handoff completely and walk away to start your own bench work",
      "Immediately post a complaint about the coworker on a hospital group chat",
      "Stay calm, empathize with their stressful shift, offer constructive support, and complete a clear, structured written/verbal handoff so no critical patient results are missed",
    ],
    correctIndex: 3,
    analogyRationale:
      "Shift handoff is one of the highest-risk moments in hospital medicine—just like air-traffic controllers passing live radar screens! Escalating an emotional clash or walking away breaks communication right when a positive blood culture or CSF Gram stain could fall through the cracks. De-escalating with calm empathy, supporting a stressed colleague, and completing a disciplined structured handoff protects both workplace psychological safety and every patient waiting on those results.",
    distractorNotes: [
      "Skipping handoff because of interpersonal friction directly endangers patients with pending critical microbiology results.",
      "Publicly shaming a colleague violates workplace respect and confidentiality standards.",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q79 & Q80) · CAMLPR 2025 DACUM Clinical Microbiology (PR)",
    difficulty: "applied",
  },

  // =========================================================================
  // TRANSFUSION MEDICINE — Week 1 Mastery (cp-46 to cp-60)
  // Domains: EI(2), PT(2), SC(2), QA(2), RC(2), ER(1), SF(2), PR(2)
  // =========================================================================
  {
    id: "cp-46",
    discipline: "transfusion",
    moduleId: "tm-1",
    dacumDomain: "EI",
    dacumCode: "TM-EI",
    stem: "Which immunoglobulin class exists in a large pentameric configuration linked by a J-chain, efficiently activates the classical complement pathway upon antigen binding, and does NOT cross the human placenta (in contrast to monomeric IgG)?",
    options: [
      "IgG",
      "IgM",
      "IgA",
      "IgE",
    ],
    correctIndex: 1,
    analogyRationale:
      "Picture IgM as a giant five-armed starfish (pentamer, ~900 kDa, held together by a J-chain) with 10 antigen-grabbing hands! Because it has multiple Fc stems sitting side by side on one molecule, a SINGLE IgM bound to an RBC can immediately snap onto C1q and ignite the classical complement cascade (causing explosive intravascular hemolysis in ABO mismatches)—yet its massive size blocks it from squeezing across the placenta! By contrast, slim monomeric IgG (~150 kDa) reacts best at 37°C, crosses the placenta via FcRn receptors (causing HDFN), and represents the most clinically significant antibody class in transfusion compatibility.",
    distractorNotes: [
      "IgG is a monomer (not pentamer) that reacts optimally at 37°C and crosses the placenta.",
      "IgA exists mainly as a monomer in serum or secretory dimer at mucosa and does not activate the classical complement pathway; IgE mediates allergic/anaphylactic degranulation.",
    ],
    sourceCitation:
      "Transfusion CSMLS 100 Q&A (OCR Q55, Q74 & Q81) & Harmening Modern Blood Banking 6th Ed. · CAMLPR 2025 DACUM Transfusion Medicine (EI)",
    difficulty: "foundational",
  },
  {
    id: "cp-47",
    discipline: "transfusion",
    moduleId: "tm-1",
    dacumDomain: "PT",
    dacumCode: "TM-PT",
    stem: "In a manual tube Indirect Antiglobulin Test (IAT), what is the primary purpose of the 37°C incubation step, and how does suspending reagent red blood cells in Low Ionic Strength Saline (LISS) allow that incubation time to be shortened from 30–60 minutes to 10–15 minutes?",
    options: [
      "37°C incubation allows IgM antibodies to bind; LISS dissolves red cell sialic acid enzymatically",
      "37°C incubation neutralizes excess AHG reagent; LISS acts as an artificial IgG cross-linking bridge",
      "37°C incubation allows clinically significant IgG antibodies to sensitize (bind to) RBC antigens in vitro; LISS reduces the surrounding ionic cloud of free cations, accelerating the rate of antibody uptake during Stage 1 sensitization",
      "37°C incubation destroys complement C3d; LISS raises serum ionic strength to force rouleaux",
    ],
    correctIndex: 2,
    analogyRationale:
      "Hemagglutination happens in two acts: Act 1 is Sensitization (invisible antibody grabbing antigen at 37°C) and Act 2 is Lattice Formation (visible clumping bridged by AHG). Normally, clouds of Na⁺ and Cl⁻ ions in regular saline swarm around negatively charged RBCs and positively charged antibodies like a crowded subway platform, slowing down Act 1. LISS thins out that salty ion crowd—letting IgG antibodies zoom straight onto RBC antigens three times faster, cutting 37°C incubation to just 10–15 minutes (just keep strict serum-to-LISS cell volume ratio so you don't accidentally raise the ionic strength back up!).",
    distractorNotes: [
      "IgM antibodies react optimally at room temperature or colder (4–22°C), not 37°C.",
      "Proteolytic enzymes (ficin/papain)—not LISS—cleave sialic acid residues from RBC membranes.",
    ],
    sourceCitation:
      "Transfusion CSMLS 100 Q&A (OCR Q41) & Harmening Modern Blood Banking 6th Ed. · CAMLPR 2025 DACUM Transfusion Medicine (PT)",
    difficulty: "foundational",
  },
  {
    id: "cp-48",
    discipline: "transfusion",
    moduleId: "tm-1",
    dacumDomain: "SC",
    dacumCode: "TM-SC",
    stem: "A Direct Antiglobulin Test (DAT) performed on a clotted red-top tube stored overnight at 4°C gives a 1+ polyspecific AHG result (monospecific anti-IgG = 0, anti-C3d = 1+). What explains this artifact, and why is a visibly hemolyzed specimen also rejected for routine pre-transfusion compatibility testing?",
    options: [
      "In vitro complement (C3d) attachment by benign cold autoagglutinins during 4°C storage of clotted blood (EDTA prevents this by chelating Ca²⁺/Mg²⁺); hemolyzed specimens can mask true antibody-mediated complement hemolysis",
      "In vivo IgG sensitization accelerated by refrigeration; hemolyzed specimens neutralize anti-A reagent",
      "True warm autoimmune hemolytic anemia; hemolyzed specimens cause false-positive weak D typing",
      "Fibrin micro-clots binding anti-IgG; hemolyzed specimens always contain bacterial endotoxin",
    ],
    correctIndex: 0,
    analogyRationale:
      "Almost every healthy human carries harmless trace cold autoagglutinins (like anti-I). If you chill a CLOTTED serum tube in the 4°C fridge, calcium and magnesium stay free—allowing those cold antibodies to briefly hug the red cells and stamp C3d complement onto them IN VITRO inside the tube! That's why Canadian labs draw DATs in lavender EDTA tubes (EDTA grabs Ca²⁺/Mg²⁺ so complement cannot activate in vitro!). And why reject hemolyzed tubes for crossmatching? Because antibody-triggered complement hemolysis is itself a POSITIVE compatibility reaction—if the serum already arrived cherry-red from a traumatic draw, you can't see whether the patient's antibody just burst the donor cells!",
    distractorNotes: [
      "A true positive DAT detects IN VIVO sensitization occurring inside the patient's bloodstream, never in vitro cold-storage artifacts.",
      "Always inspect serum/plasma clarity before beginning compatibility testing—even mild hemolysis invalidates reading complement-mediated hemolysis.",
    ],
    sourceCitation:
      "Transfusion CSMLS 100 Q&A (OCR Q18, Q48 & Q73) · CAMLPR 2025 DACUM Transfusion Medicine (SC)",
    difficulty: "applied",
  },
  {
    id: "cp-49",
    discipline: "transfusion",
    moduleId: "tm-1",
    dacumDomain: "PT",
    dacumCode: "TM-PT",
    stem: "What exact combination of patient specimen and reagent cells is tested in a routine pre-transfusion antibody screen, and which specific incompatibilities are detected by an immediate-spin (IS) serologic crossmatch?",
    options: [
      "Patient RBCs tested against Group O reagent screening cells; IS crossmatch detects warm IgG Kidd antibodies",
      "Patient serum/plasma tested against Group AB reagent screening cells; IS crossmatch detects all clinically significant Rh and Kell antibodies",
      "Patient RBCs tested against pooled Group AB donor plasma; IS crossmatch detects delayed hemolytic transfusion reactions",
      "Patient serum/plasma tested against 2 or 3 Group O reagent screening RBCs; IS crossmatch primarily detects IgM ABO incompatibility between donor RBCs and recipient plasma",
    ],
    correctIndex: 3,
    analogyRationale:
      "Why MUST antibody screening cells always be Group O? Think of Group O cells as a blank white canvas! If you used Group A or B screening cells, every Group O patient's natural anti-A and anti-B would explode at 4+ and completely blind you to unexpected non-ABO alloantibodies (like anti-K, anti-D, or anti-Jkᵃ). Combining patient plasma with Group O screening cells lets unexpected alloantibodies stand out clearly. Meanwhile, the immediate-spin (IS) crossmatch mixes recipient plasma with donor RBCs at room temperature—serving as the fast final safety check for catastrophic IgM ABO incompatibility!",
    distractorNotes: [
      "Testing patient RBCs against reagent antisera is phenotyping/forward typing, NOT an antibody screen.",
      "Warm IgG Rh, Kell, Duffy, and Kidd antibodies do NOT agglutinate reliably at immediate spin—they require 37°C + AHG (IAT) detection.",
    ],
    sourceCitation:
      "Transfusion CSMLS 100 Q&A (OCR Q38 & Q49) · CAMLPR 2025 DACUM Transfusion Medicine (PT)",
    difficulty: "foundational",
  },
  {
    id: "cp-50",
    discipline: "transfusion",
    moduleId: "tm-2",
    dacumDomain: "EI",
    dacumCode: "TM-EI",
    stem: "In ABO and Hh blood group biochemistry, which terminal immunodominant oligosaccharide sugar defines the B antigen, and which normal ABO phenotype carries the HIGHEST surface concentration of unconverted H antigen (reacting strongest with Ulex europaeus lectin)?",
    options: [
      "N-acetylgalactosamine defines the B antigen; Group A₁B carries the highest H antigen concentration",
      "D-galactose defines the B antigen; Group O carries the highest H antigen concentration (O > A₂ > B > A₂B > A₁ > A₁B)",
      "L-fucose defines the B antigen; Group A₁ carries the highest H antigen concentration",
      "Sialic acid defines the B antigen; Bombay (Oₕ) carries the highest H antigen concentration",
    ],
    correctIndex: 1,
    analogyRationale:
      "Picture H antigen (L-fucose, built by FUT1) as a bare cupcake base. The A transferase enzyme adds N-acetylgalactosamine ('A' has 'Acetyl'!), while the B transferase enzyme adds D-galactose ('B' has 'B'-alactose/galactose without acetyl!). Because Group O individuals have a silent O allele that adds ZERO frosting sugars, every single H cupcake base stays uncovered—giving Group O RBCs the HIGHEST H-antigen density of all (lighting up 4+ with Ulex europaeus anti-H lectin), while Group A₁B converts almost all H chains leaving the least H behind!",
    distractorNotes: [
      "N-acetylgalactosamine is the terminal immunodominant sugar for the A antigen, NOT the B antigen.",
      "Bombay (Oₕ, genotype hh) lacks the FUT1 enzyme completely and has ZERO H antigen (Ulex europaeus = 0)!",
    ],
    sourceCitation:
      "Transfusion CSMLS 100 Q&A (OCR Q60 & Q69) & NCBI Blood Groups (Hh System) · CAMLPR 2025 DACUM Transfusion Medicine (EI)",
    difficulty: "foundational",
  },
  {
    id: "cp-51",
    discipline: "transfusion",
    moduleId: "tm-2",
    dacumDomain: "SC",
    dacumCode: "TM-SC",
    stem: "Why do Canadian hospital blood banks perform ONLY forward ABO grouping—and routinely OMIT reverse (plasma) ABO grouping—on newborn cord blood and infants under 4 months of age?",
    options: [
      "Newborn red blood cells completely lack A and B antigens until 6 months of age",
      "Cord blood antibody titers are too high and always cause prozone false-negative reactions",
      "Newborns do not yet produce their own ABO isoagglutinins (which develop at 3–6 months following gut bacterial/environmental cross-reactive stimulation), and any ABO antibodies present in cord plasma are passively transferred maternal IgG",
      "Wharton's jelly specifically destroys anti-A and anti-B reagents in plasma",
    ],
    correctIndex: 2,
    analogyRationale:
      "A newborn's immune system arrives in a sterile bubble and hasn't met gut bacteria yet! Naturally occurring anti-A and anti-B aren't truly 'born in the blood'—they are stimulated over the first 3–6 months of life by harmless environmental and intestinal bacterial oligosaccharides that chemically mimic A and B sugars. Performing reverse grouping on cord blood would only measure Mom's crossed-over IgG antibodies (not the baby's own ABO type!), so blood banks test forward grouping only on neonates <4 months (and wash cord RBCs thoroughly if Wharton's jelly causes false agglutination).",
    distractorNotes: [
      "A and B antigens ARE present on newborn RBCs (though slightly weaker/less branched than adult cells, strong enough for reliable forward typing with monoclonal antisera).",
      "Wharton's jelly causes non-specific clumping in FORWARD grouping of unwashed cord RBCs, not destruction of reverse antibodies.",
    ],
    sourceCitation:
      "Transfusion CSMLS 100 Q&A (OCR Q47 & Q78) & CSA Z902 Neonatal Typing Standards · CAMLPR 2025 DACUM Transfusion Medicine (SC)",
    difficulty: "foundational",
  },
  {
    id: "cp-52",
    discipline: "transfusion",
    moduleId: "tm-2",
    dacumDomain: "QA",
    dacumCode: "TM-QA",
    stem: "An 86-year-old nursing home resident historically typed as Group O yields the following routine ABO results: Forward — Anti-A = 0, Anti-B = 0; Reverse — A₁ cells = 0, B cells = 0. Which ABO discrepancy group is shown, and what is the appropriate first bench technique to resolve it?",
    options: [
      "Group II discrepancy; treat patient red cells with ficin enzyme and repeat forward grouping",
      "Group III discrepancy; perform a saline replacement technique on the reverse tubes",
      "Group IV discrepancy; incubate the reverse tubes at 37°C for 30 minutes",
      "Group I discrepancy (weak/missing expected reverse antibodies in elderly or immunocompromised patients); incubate patient plasma with A₁ and B cells at room temperature for 15–30 minutes (or 4°C alongside Group O cells and an autocontrol)",
    ],
    correctIndex: 3,
    analogyRationale:
      "Remember the 4 ABO Discrepancy Groups by their clean shortcut: Group I = missing/weak REVERSE antibodies (elderly, newborns, hypogammaglobulinemia); Group II = missing/weak FORWARD antigens (subgroups, leukemia); Group III = plasma protein rouleaux/Wharton's jelly; Group IV = miscellaneous/cold autoagglutinins! In an 86-year-old whose natural IgM anti-A/anti-B titers have gently faded with age, giving the reverse tubes extra time (15–30 min at room temperature, or 4°C WITH an O-cell + autocontrol safeguard to rule out cold autos!) boosts the faint antibodies back into clear 2+ agglutination.",
    distractorNotes: [
      "Incubating at 37°C WEAKENS cold-reacting IgM anti-A and anti-B, making a Group I discrepancy worse!",
      "Saline replacement resolves Group III rouleaux (extra unwanted reactions), not missing Group I reactions.",
    ],
    sourceCitation:
      "Transfusion CSMLS 100 Q&A (OCR Q59) & Harmening Modern Blood Banking 6th Ed. · CAMLPR 2025 DACUM Transfusion Medicine (QA)",
    difficulty: "applied",
  },
  {
    id: "cp-53",
    discipline: "transfusion",
    moduleId: "tm-2",
    dacumDomain: "QA",
    dacumCode: "TM-QA",
    stem: "A patient with Mycoplasma pneumoniae infection yields the following immediate-spin ABO typing: Forward — Anti-A = 4+, Anti-B = 2+; Reverse — A₁ cells = 2+, B cells = 4+, Group O screening cells = 2+, Autocontrol = 2+. Microscopic review shows tight true clumps (NOT stacked-coin rouleaux). Which ABO discrepancy group is present and how is it resolved?",
    options: [
      "Group IV discrepancy caused by a potent cold autoagglutinin (e.g., anti-I); wash patient RBCs with warm 37°C saline for forward typing and perform prewarmed 37°C reverse grouping (or cold autoadsorption)",
      "Group III discrepancy caused by multiple myeloma rouleaux; perform saline replacement only",
      "Group I discrepancy caused by hypogammaglobulinemia; incubate reverse tubes at 4°C",
      "Group II discrepancy caused by subgroup A₂; test patient RBCs with Dolichos biflorus lectin",
    ],
    correctIndex: 0,
    analogyRationale:
      "Spot the flashing red siren: EVERY cell touched by patient plasma or unwashed patient RBCs is clumping—including Group O cells (2+) and the Autocontrol (2+)—without stacked-coin rouleaux! A potent cold IgM autoagglutinin (classic anti-I after Mycoplasma pneumonia) has spontaneously glued the patient's own RBCs together (causing false 2+ with Anti-B) AND attacked every reagent cell in the reverse tubes (false 2+ with A₁ and O cells). Melt the cold IgM off the forward cells using warm 37°C saline washes (testing an Rh/saline diluent control to confirm autoagglutination cleared!) and run prewarmed reverse grouping (or cold autoadsorption) to reveal the true Group A phenotype!",
    distractorNotes: [
      "Saline replacement disperses protein rouleaux but will NOT break apart true cold IgM autoagglutinin clumps.",
      "Chilling tubes to 4°C supercharges anti-I and worsens the discrepancy.",
    ],
    sourceCitation:
      "Harmening Modern Blood Banking 6th Ed. (ABO Group IV Discrepancies) · CAMLPR 2025 DACUM Transfusion Medicine (QA)",
    difficulty: "applied",
  },
  {
    id: "cp-54",
    discipline: "transfusion",
    moduleId: "tm-2",
    dacumDomain: "RC",
    dacumCode: "TM-RC",
    stem: "A trauma patient transferred from a rural hospital requires urgent RBC transfusion. Forward ABO grouping displays distinct mixed-field (mf) agglutination with Anti-A (Anti-B = 0), while reverse grouping shows A₁ cells = 0 and B cells = 4+. What is the most common cause of mixed-field forward ABO agglutination, and which blood components MUST be issued if transfusion cannot wait for full discrepancy resolution?",
    options: [
      "Plasma rouleaux; issue Group AB RBCs and Group O plasma immediately",
      "Recent transfusion of Group O RBCs to a genetically Group A patient (or stem cell transplant / subgroup A₃); issue Group O RBCs (and Group AB plasma if plasma is required) until the ABO discrepancy is resolved",
      "Bombay phenotype; issue Group A RBCs immediately",
      "Warm autoantibody coating; refuse to release any blood until a 24-hour reference lab report returns",
    ],
    correctIndex: 1,
    analogyRationale:
      "Picture a bowl mixing two different decks of cards: Group A cells (the patient's own red cells, clumping tightly with Anti-A) swimming alongside Group O donor red cells (transfused at the rural ER before helicopter transfer, floating completely free!). Under the microscope, that creates textbook 'mixed-field' agglutination (clumps in a sea of free cells). Whenever ANY ABO discrepancy remains unresolved and a bleeding patient needs blood NOW, follow Canada's ironclad fail-safe: issue Group O RBCs (zero A/B antigens) and Group AB plasma (zero anti-A/anti-B) until full investigation and history confirm the true ABO group!",
    distractorNotes: [
      "Issuing Group AB RBCs or Group O plasma during an unresolved ABO discrepancy risks catastrophic acute hemolytic transfusion reaction!",
      "Delaying life-saving blood in active trauma when Group O RBCs are safely available endangers the patient.",
    ],
    sourceCitation:
      "Transfusion CSMLS 100 Q&A (OCR Q51 & Q54) & CSTM ABO Discrepancy Standards · CAMLPR 2025 DACUM Transfusion Medicine (RC)",
    difficulty: "case",
  },
  {
    id: "cp-55",
    discipline: "transfusion",
    moduleId: "tm-1",
    dacumDomain: "ER",
    dacumCode: "TM-ER",
    stem: "A surgical ward nurse calls the blood bank 10 minutes after a unit of packed RBCs was issued to explain the operation was postponed and the bag remains completely sealed. Under Canadian CSA Z902 / CSTM standards, what maximum temperature must the unit NOT exceed to be safely returned to inventory, and how must blood bank RBC refrigerators (1–6°C) be temperature-monitored?",
    options: [
      "Must not exceed 4°C; manual thermometer reading once every 48 hours",
      "Must not exceed 22°C; manual thermometer check once per week",
      "Must not exceed 10°C (matching the 1–10°C RBC shipping temperature limit); blood bank refrigerators require continuous automated temperature recording with audible/visual alarms",
      "Must not exceed 37°C; continuous monitoring is required only for platelet incubators",
    ],
    correctIndex: 2,
    analogyRationale:
      "Lock in the two Canadian RBC cold-chain numbers: Stored in the Blood Bank fridge = 1–6°C; Transported/Shipped or Returned to Inventory = 1–10°C! Once an unopened RBC unit leaves the fridge, it warms quickly—if it stays ≤10°C (typically within ~30 minutes unless validated in a monitored cooler, verified by temperature indicator/probe and intact sterile seal), it can safely return to inventory; above 10°C, bacterial proliferation and ATP depletion force quarantine/discard. Meanwhile, CSA Z902 requires continuous 24/7 automated temperature monitoring with tested high/low alarms on every blood storage fridge!",
    distractorNotes: [
      "4°C is inside the 1–6°C storage range, not the 10°C shipping/return ceiling; rejecting a safe unit at 6.5°C wastes precious Canadian blood supply.",
      "Checking fridge temperatures only every 8 or 48 hours fails CSA Z902 continuous monitoring requirements.",
    ],
    sourceCitation:
      "Transfusion CSMLS 100 Q&A (OCR Q11, Q50 & Q86), Kanee Recall (OCR Q77) & CSA Z902 · CAMLPR 2025 DACUM Transfusion Medicine (ER)",
    difficulty: "applied",
  },
  {
    id: "cp-56",
    discipline: "transfusion",
    moduleId: "tm-1",
    dacumDomain: "SF",
    dacumCode: "TM-SF",
    stem: "On Day 18 after collection, a hospital blood bank gamma-irradiates a unit of SAGM packed RBCs (original 42-day expiry) for a bone marrow transplant patient. Under 2026 Canadian CSA Z902 / CBS standards, in how many days from today will this irradiated unit expire, and what critical electrolyte hazard requires fresh (<24 h post-irradiation) RBCs for neonatal intrauterine or large-volume transfusions?",
    options: [
      "28 days from today (Day 46 from collection); rapid calcium chelation",
      "14 days from today (Day 32 from collection); rapid sodium depletion",
      "24 days from today (original Day 42 expiry); rapid glucose elevation",
      "10 days from today (Day 28 from original collection, because Canada enforces 14 days post-irradiation OR 28 days from collection, whichever comes first); rapid extracellular potassium (K⁺) leakage risking neonatal hyperkalemic cardiac arrest",
    ],
    correctIndex: 3,
    analogyRationale:
      "THIS is the #1 Canadian vs. US blood bank trap on CAMLPR! Older US textbooks (AABB) allow 28 days post-irradiation—which is WRONG in Canada! Under Canadian CSA Z902 and CBS rules, an irradiated RBC unit expires at **14 days post-irradiation OR 28 days from original collection, WHICHEVER COMES FIRST!** Check both clocks on our 18-day-old unit: Clock A (18 + 14 = Day 32) vs. Clock B (Day 28 from collection). Clock B hits first—leaving ONLY 10 days! Why the stricter rule? Radiation damages the RBC Na⁺/K⁺ pump so potassium pours out into the bag supernatant—harmless in slow adult drips, but potentially fatal (hyperkalemic cardiac arrest) in tiny neonates receiving IUT or massive transfusions, who need freshly irradiated (<24 h) or washed RBCs.",
    distractorNotes: [
      "Choosing 14 days from today (Day 32) ignores the hard Canadian 28-day-from-collection ceiling!",
      "Choosing 28 days from today wrongly applies the legacy US AABB rule and even exceeds the original 42-day SAGM shelf life.",
    ],
    sourceCitation:
      "CSA Z902 Blood & Blood Components Standard & 2026 CBS Circular of Information · CAMLPR 2025 DACUM Transfusion Medicine (SF)",
    is2026Update: true,
    canadaUpdateNote:
      "Mandatory 2026 Canada Patch: CSA Z902 / CBS enforces a dual expiry ceiling for irradiated RBCs of 14 days post-irradiation OR 28 days from collection, whichever comes first (stricter than Harmening 2012 US AABB 28 days post-irradiation).",
    difficulty: "applied",
  },
  {
    id: "cp-57",
    discipline: "transfusion",
    moduleId: "tm-1",
    dacumDomain: "SF",
    dacumCode: "TM-SF",
    stem: "An immunocompromised hematopoietic stem cell transplant patient at a Canadian hospital requires BOTH packed RBCs and a platelet transfusion to prevent TA-GVHD. Under 2026 Canadian Blood Services (CBS) standards, how do CBS pathogen-reduced (INTERCEPT amotosalen + UVA) platelets differ from packed RBCs regarding gamma irradiation and shelf life?",
    options: [
      "CBS pathogen-reduced platelets have a 7-day shelf life at 20–24°C with continuous agitation and do NOT require additional gamma irradiation for TA-GVHD prevention, whereas packed RBCs STILL require gamma or X-ray irradiation",
      "Both pathogen-reduced platelets and packed RBCs still require mandatory gamma irradiation and expire in 5 days",
      "Pathogen-reduced platelets are stored at 1–6°C for 14 days without agitation and require irradiation only for neonates",
      "Pre-storage leukoreduction alone eliminates the need for both pathogen reduction and irradiation on all blood components",
    ],
    correctIndex: 0,
    analogyRationale:
      "Think of CBS's 100% nationwide INTERCEPT pathogen reduction (amotosalen + UVA light) as a built-in DNA zipper lock: amotosalen slips between nucleic acid strands and UVA light cross-links them permanently—inactivating bacteria, viruses, AND donor T-lymphocytes all in one shot! Because donor T-cells can no longer divide, pathogen-reduced platelets achieve BOTH a 7-day shelf life (at 20–24°C with continuous gentle agitation) AND built-in TA-GVHD protection without needing extra gamma irradiation! However, RBCs are opaque to UVA light, so RBCs are NOT INTERCEPT-treated and STILL require gamma/X-ray irradiation for at-risk patients.",
    distractorNotes: [
      "Legacy pre-2024 platelets had a 5-day shelf life and required gamma irradiation for TA-GVHD at-risk recipients—updated nationwide by CBS pathogen-reduced platelets by 2026.",
      "Pre-storage leukoreduction NEVER replaces irradiation or pathogen reduction for TA-GVHD prevention.",
    ],
    sourceCitation:
      "2026 Canadian Blood Services (CBS) Pathogen-Reduced Platelets Circular & CSA Z902 · CAMLPR 2025 DACUM Transfusion Medicine (SF)",
    is2026Update: true,
    canadaUpdateNote:
      "By 2026, CBS supplies 100% INTERCEPT (amotosalen + UVA) pathogen-reduced platelets nationwide with a 7-day shelf life (20–24°C with continuous agitation) and NO additional gamma irradiation needed for TA-GVHD prevention.",
    difficulty: "applied",
  },
  {
    id: "cp-58",
    discipline: "transfusion",
    moduleId: "tm-1",
    dacumDomain: "RC",
    dacumCode: "TM-RC",
    stem: "Which pre-transfusion patient profile meets ALL mandatory Canadian CSA Z902 / CSTM criteria for releasing crossmatched packed RBCs via an Electronic (Computer) Crossmatch without performing a physical serologic crossmatch?",
    options: [
      "A new trauma patient with only one ABO/Rh typing on file and a pending antibody screen",
      "A patient with two historical Group O RhD-positive records, a negative current antibody screen, and a documented historical anti-Jkᵃ from 4 years ago",
      "A patient with two concordant ABO/Rh determinations on record (one performed on the current valid specimen within 96 hours if recently transfused/pregnant), a negative current antibody screen, NO history of clinically significant antibodies, and a validated blood bank LIS computer system",
      "A patient with a current positive antibody screen (anti-K) receiving phenotyped K-negative donor RBCs",
    ],
    correctIndex: 2,
    analogyRationale:
      "Think of Electronic Crossmatch as airport Nexus/express clearance—you get zero physical crossmatch ONLY when your security record is 100% spotless! CSA Z902 requires four non-negotiable green lights: (1) TWO independent concordant ABO/Rh results on file (at least one on the current valid specimen—within 96 hours if transfused/pregnant in past 3 months!), (2) Negative current antibody screen, (3) ZERO historical clinically significant alloantibodies (a past anti-Jkᵃ permanently disqualifies Electronic Crossmatch and requires a full AHG serologic crossmatch for life!), and (4) A validated computer system with dual donor ABO verification.",
    distractorNotes: [
      "A historical anti-Jkᵃ (even if currently undetectable!) permanently disqualifies a patient from Electronic Crossmatch and immediate-spin crossmatch—antigen-negative units AND an AHG crossmatch are required for life.",
      "A single ABO/Rh typing without a second independent confirmation fails CSA Z902's Wrong-Blood-in-Tube (WBIT) safeguard for Electronic Crossmatch.",
    ],
    sourceCitation:
      "Transfusion CSMLS 100 Q&A (OCR Q82) & CSA Z902 / CSTM Electronic Crossmatch Standards · CAMLPR 2025 DACUM Transfusion Medicine (RC)",
    is2026Update: true,
    canadaUpdateNote:
      "CSA Z902 / CSTM Canadian Electronic Crossmatch rules enforce a 96-hour specimen validity window for recently transfused/pregnant patients (replacing US 72-hour rules) and strict two-specimen ABO confirmation.",
    difficulty: "applied",
  },
  {
    id: "cp-59",
    discipline: "transfusion",
    moduleId: "tm-1",
    dacumDomain: "PR",
    dacumCode: "TM-PR",
    stem: "A patient pre-donated one autologous unit of packed RBCs prior to elective orthopedic surgery. The operation succeeded without blood loss, the patient has been discharged, and the unused autologous unit remains in the hospital blood bank. What is the mandatory disposition of this unused autologous unit?",
    options: [
      "Relabel the unit for general emergency trauma inventory if the patient is Group O RhD-negative",
      "Discard the unused autologous unit safely as biohazard waste upon expiry (never cross it over to the general allogeneic blood supply)",
      "Aliquot the autologous unit into neonatal pediatric syringes to prevent waste",
      "Return the bag directly to the discharged patient to store in their home refrigerator",
    ],
    correctIndex: 1,
    analogyRationale:
      "Autologous pre-donation is a private reservation for ONE person only! Because autologous donors are patients preparing for surgery—they do NOT undergo the exact same stringent donor eligibility deferrals as volunteer allogeneic CBS donors (e.g., medical history, travel, medications, or hemoglobin thresholds)—Canadian Blood Services and CSA Z902 strictly forbid 'crossing over' unused autologous blood into the public allogeneic supply. Once no longer needed or expired, discard it cleanly with full disposition documentation.",
    distractorNotes: [
      "Crossing over autologous units to trauma or neonatal recipients violates Health Canada Blood Regulations and CSA Z902 donor-safety criteria.",
      "Sending human blood components home with a patient breaches biological containment and cold-chain safety.",
    ],
    sourceCitation:
      "Transfusion CSMLS 100 Q&A (OCR Q80) & CSA Z902 Autologous Blood Standards · CAMLPR 2025 DACUM Transfusion Medicine (PR)",
    difficulty: "foundational",
  },
  {
    id: "cp-60",
    discipline: "transfusion",
    moduleId: "tm-2",
    dacumDomain: "PR",
    dacumCode: "TM-PR",
    stem: "During pre-operative compatibility testing for an elective surgery scheduled next week, you confirm that a patient has the ultra-rare Bombay phenotype (Oₕ, genotype hh: Ulex europaeus lectin = 0, plasma 4+ with A₁, B, and all Group O screening cells). Beyond holding all incompatible Group O inventory, what is the MLT's immediate professional communication and coordination responsibility in Canada?",
    options: [
      "Release two Group O RhD-negative 'least-incompatible' RBC units quietly with an internal bench note",
      "Wait until the morning of surgery to mention the finding during routine shift rounds",
      "Advise the patient's family directly to recruit random friends at the hospital clinic without notifying physicians",
      "Immediately notify the transfusion medicine physician/pathologist and surgical team, initiate coordination with the Canadian Blood Services (or Héma-Québec) Rare Blood Program to source rare frozen Oₕ units or sibling/autologous options, and ensure the patient receives permanent rare-blood alert documentation",
    ],
    correctIndex: 3,
    analogyRationale:
      "Confirming a Bombay (Oₕ) phenotype before elective surgery is a genuine life-saving catch—because routine 'universal donor' Group O blood would kill this patient on the operating table! Professional CAMLPR practice means turning serology into rapid team action: immediately alert the transfusion medicine physician/pathologist and surgeon (so elective surgery can be safely coordinated or blood-management optimized), engage Canada's national CBS (or Héma-Québec) Rare Blood Program to locate frozen rare Oₕ units (and evaluate compatible siblings or pre-operative autologous donation), and issue a permanent rare-blood wallet/EMR alert so future emergencies never give Group O blood!",
    distractorNotes: [
      "There is NO such thing as a safe 'least-incompatible' normal Group O unit for a Bombay patient—anti-H triggers fatal intravascular hemolysis.",
      "Delaying communication until surgery morning leaves zero lead time to ship and deglycerolize frozen rare units from the national registry.",
    ],
    sourceCitation:
      "NCBI Blood Groups (Hh System), CBS Rare Blood Program & CAMLPR 2025 DACUM Transfusion Medicine (PR)",
    difficulty: "case",
  },
];
