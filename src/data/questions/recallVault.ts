import type { Question } from "@/types/portal";

/**
 * Verified High-Yield Canadian Recall Vault — 60 Questions
 * Balance: 15 Clinical Chemistry · 15 Hematology · 15 Clinical Microbiology · 15 Transfusion Medicine
 * Sources: OCR-Verified CSMLS 100 Q&A Banks, Kanee Oct 2020, ML7111, Brain Teaser, CLARK, NAIT, June/Feb 2022 Recalls
 * Standards: 100% Canadian SI Units · Zero Histotechnology · Fact-Checked & Patched for 2026 Canada
 */
export const RECALL_VAULT_QUESTIONS: Question[] = [
  // =========================================================================
  // CLINICAL CHEMISTRY (rec-01 to rec-15)
  // =========================================================================
  {
    id: "rec-01",
    discipline: "chemistry",
    moduleId: "cc-2",
    dacumDomain: "PT",
    dacumCode: "CC-PT",
    stem: "A chemistry glucose quality control serum has an established mean of 8.30 mmol/L and a coefficient of variation (CV) of 5.0%. What is the standard deviation (SD) of this control?",
    options: [
      "0.21 mmol/L",
      "0.42 mmol/L",
      "0.83 mmol/L",
      "1.26 mmol/L",
    ],
    correctIndex: 1,
    analogyRationale:
      "Think of CV as your 'percentage wobble' around the target bullseye: CV (%) = (SD ÷ Mean) × 100. Rearranging to solve for SD gives SD = (CV × Mean) ÷ 100 = (5.0 × 8.30) ÷ 100 = 0.415 mmol/L, which rounds cleanly to 0.42 mmol/L. Knowing this backward-and-forward formula unlocks Levey-Jennings limit questions in seconds!",
    distractorNotes: [
      "0.21 mmol/L is half of 1 SD (representing a 2.5% CV instead of 5.0%).",
      "0.83 mmol/L represents 2 SD (10% of the mean), not 1 SD.",
      "1.26 mmol/L corresponds to roughly 3 SD.",
    ],
    sourceCitation:
      "Biochemistry CSMLS 100 Q&A (OCR Q83) & CSMLS Verified Recall Q98 · CAMLPR 2025 DACUM Clinical Chemistry (PT)",
    difficulty: "foundational",
  },
  {
    id: "rec-02",
    discipline: "chemistry",
    moduleId: "cc-2",
    dacumDomain: "QA",
    dacumCode: "CC-QA",
    stem: "Over five consecutive days, a chemistry control plots steadily downward: Day 1 = 5.5 mmol/L, Day 2 = 5.0 mmol/L, Day 3 = 4.5 mmol/L, Day 4 = 4.0 mmol/L, Day 5 = 3.5 mmol/L. What QC pattern is shown, and what is its most likely root cause?",
    options: [
      "A downward shift caused by an abrupt new calibrator lot",
      "Random error caused by inconsistent pipetting technique",
      "A downward trend caused by gradual reagent deterioration or aging lamp/electrode",
      "Normal Gaussian variation expected in 1 out of 20 control runs",
    ],
    correctIndex: 2,
    analogyRationale:
      "A shift is like stepping suddenly off a curb (abrupt jump to a new flat level after a calibration or lot change), whereas a trend is like walking slowly downhill day after day. A steady five-day drop from 5.5 down to 3.5 mmol/L is a classic systematic trend—most commonly caused by deteriorating reagent, evaporating/degrading calibrator, or a slowly failing photometer lamp.",
    distractorNotes: [
      "A shift shows an abrupt plateau change starting on one day, not a gradual staircase decline.",
      "Random error scatters unpredictably above and below the mean rather than marching steadily in one direction.",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q143), Biochemistry CSMLS 100 Q&A (OCR Q9/Q65) & Verified Recall Q10 · CAMLPR 2025 DACUM Clinical Chemistry (QA)",
    difficulty: "foundational",
  },
  {
    id: "rec-03",
    discipline: "chemistry",
    moduleId: "cc-6",
    dacumDomain: "PT",
    dacumCode: "CC-PT",
    stem: "Calculate the body-surface-area-corrected creatinine clearance in Canadian SI units (mL/s) from the following 24-hour renal evaluation: Serum creatinine = 79 µmol/L; Urine creatinine = 13,865 µmol/L; 24-hour urine volume = 1,350 mL; Patient BSA = 1.80 m² (standard BSA = 1.73 m²).",
    options: [
      "1.58 mL/s",
      "2.64 mL/s",
      "158 mL/s",
      "0.26 mL/s",
    ],
    correctIndex: 1,
    analogyRationale:
      "Creatinine clearance measures how many millilitres of plasma the kidneys completely scrub clean of creatinine every second! Because both urine and serum creatinine are already in µmol/L, their units cancel cleanly: Cl = (U ÷ P) × (V ÷ 86,400 s) × (1.73 ÷ BSA) = (13,865 ÷ 79) × (1,350 ÷ 86,400) × (1.73 ÷ 1.80) = 175.51 × 0.015625 × 0.9611 = 2.64 mL/s. The classic CAMLPR trap is dividing by 1,440 minutes instead of 86,400 seconds—which gives 158 mL/min, NOT mL/s!",
    distractorNotes: [
      "158 is the value in mL/min (dividing by 1,440 min instead of 86,400 seconds)—always watch for Canadian SI mL/s!",
      "0.26 mL/s reflects a decimal-place shift error by a factor of 10.",
    ],
    sourceCitation:
      "CSMLS Verified Recall Q60 & Kanee Oct 2020 Recall Q43 · CAMLPR 2025 DACUM Clinical Chemistry (PT)",
    difficulty: "applied",
  },
  {
    id: "rec-04",
    discipline: "chemistry",
    moduleId: "cc-5",
    dacumDomain: "EI",
    dacumCode: "CC-EI",
    stem: "A Canadian outpatient has a routine lipid panel in SI units: Total cholesterol = 5.40 mmol/L, HDL-cholesterol = 1.20 mmol/L, and Triglycerides = 2.20 mmol/L. Using the Canadian SI Friedewald equation, what is the calculated LDL-cholesterol, and when is the Friedewald equation invalid?",
    options: [
      "3.76 mmol/L; invalid when triglycerides exceed 1.70 mmol/L",
      "2.00 mmol/L; invalid whenever the patient is non-fasting",
      "3.20 mmol/L; invalid when triglycerides exceed 4.5 mmol/L (4.52 mmol/L)",
      "4.20 mmol/L; invalid when HDL-cholesterol exceeds 1.50 mmol/L",
    ],
    correctIndex: 2,
    analogyRationale:
      "Imagine total cholesterol as a delivery van carrying three boxes: HDL, LDL, and VLDL. To find the LDL box, subtract HDL and VLDL from the total! In Canadian SI units (mmol/L), VLDL is estimated as Triglycerides ÷ 2.2 (never ÷ 5, which is the old US mg/dL factor). Here: LDL = 5.40 − 1.20 − (2.20 ÷ 2.2) = 5.40 − 1.20 − 1.00 = 3.20 mmol/L. When triglycerides exceed 4.5 mmol/L, chylomicrons/VLDL ratios break down and Friedewald underestimates LDL.",
    distractorNotes: [
      "3.76 mmol/L mistakenly divides mmol/L triglycerides by 5 (the US mg/dL constant) instead of 2.2.",
      "4.20 mmol/L is non-HDL cholesterol (Total − HDL), forgetting to subtract VLDL (TG ÷ 2.2).",
    ],
    sourceCitation:
      "ML7111 Sept 2016 Q6 & Q13, CLARK Recall Q269 & Canadian Cardiovascular Society Guidelines · CAMLPR 2025 DACUM Clinical Chemistry (EI)",
    is2026Update: true,
    canadaUpdateNote:
      "Legacy US textbooks divide TG by 5 (mg/dL) and require 12-hour fasting for all lipid screens. In 2026 Canada, SI Friedewald uses TG ÷ 2.2 (mmol/L) up to TG 4.5 mmol/L, and CCS guidelines endorse non-fasting lipid screening for routine risk assessment (reserving fasting panels for TG >4.5 mmol/L).",
    difficulty: "applied",
  },
  {
    id: "rec-05",
    discipline: "chemistry",
    moduleId: "cc-4",
    dacumDomain: "SC",
    dacumCode: "CC-SC",
    stem: "A sealed heparinized arterial blood gas syringe is accidentally left on the ward counter at room temperature (22°C) for more than 2 hours before reaching the laboratory. How will ongoing cellular metabolism alter the blood gas parameters?",
    options: [
      "pO₂ decreases, pCO₂ increases, and pH decreases",
      "pO₂ increases, pCO₂ decreases, and pH increases",
      "pO₂ decreases, pCO₂ decreases, and pH decreases",
      "pO₂ increases, pCO₂ increases, and pH decreases",
    ],
    correctIndex: 0,
    analogyRationale:
      "Picture the living white blood cells and platelets sealed inside that warm syringe like people trapped in a closed elevator with no ventilation: they keep breathing in oxygen (so pO₂ drops), exhaling carbon dioxide (so pCO₂ climbs), and burning glucose into lactic acid (so pH drops)! That is why arterial blood gases collected in plastic syringes must be analyzed within 30 minutes (and extreme leukocytosis requires rapid iced transport).",
    distractorNotes: [
      "pO₂ increases and pCO₂ decreases only when the syringe is exposed to ambient room air (air bubbles), not from sealed cellular metabolism.",
      "pH cannot rise while both CO₂ and lactic acid are accumulating.",
    ],
    sourceCitation:
      "Biochemistry CSMLS 100 Q&A (OCR Q34, Q70, Q95) · CAMLPR 2025 DACUM Clinical Chemistry (SC)",
    difficulty: "foundational",
  },
  {
    id: "rec-06",
    discipline: "chemistry",
    moduleId: "cc-3",
    dacumDomain: "ER",
    dacumCode: "CC-ER",
    stem: "Automated blood gas analyzers routinely perform frequent 1-point calibrations between patient samples and periodic 2-point calibrations every several hours. What is the specific function of a 2-point calibration compared with a 1-point calibration?",
    options: [
      "2-point calibration establishes and corrects electrode slope (sensitivity); 1-point calibration corrects electrode baseline drift",
      "2-point calibration corrects electrode drift; 1-point calibration checks linearity across 5 concentrations",
      "2-point calibration removes fibrin clots; 1-point calibration adjusts sample temperature",
      "2-point calibration is used only for co-oximetry; 1-point calibration is used only for pH",
    ],
    correctIndex: 0,
    analogyRationale:
      "Think of drawing a straight line on graph paper: one point only pins down where the line sits (re-zeroing baseline drift between runs), while you MUST have two points—a low standard and a high standard—to lock in the tilt or steepness (the slope!) of the electrode's Nernst response. That's why blood gas analyzers run a quick 1-point drift check often and a full 2-point slope calibration on schedule.",
    distractorNotes: [
      "Reversing slope and drift is the single most common exam mix-up on blood gas instrumentation.",
      "Neither calibration clears fibrin clots—those require physical cleaning/maintenance.",
    ],
    sourceCitation:
      "Biochemistry CSMLS 100 Q&A (OCR Q32–33 & Q69) · CAMLPR 2025 DACUM Clinical Chemistry (ER)",
    difficulty: "applied",
  },
  {
    id: "rec-07",
    discipline: "chemistry",
    moduleId: "cc-7",
    dacumDomain: "EI",
    dacumCode: "CC-EI",
    stem: "A 46-year-old woman presents with fatigue, weight gain, and cold intolerance. Her thyroid panel reveals: TSH = 19.4 mIU/L (ref 0.35–4.94), Free T4 = 6.1 pmol/L (ref 9.0–19.0), and Free T3 = 2.1 pmol/L (ref 2.6–5.7). Which condition matches this pattern, and what is the single best initial screening test for thyroid dysfunction?",
    options: [
      "Secondary (pituitary) hypothyroidism; Free T3 is the best screening test",
      "Primary hyperthyroidism; Total T4 is the best screening test",
      "Primary hypothyroidism; TSH is the single best initial screening test",
      "Euthyroid sick syndrome; Reverse T3 is the best screening test",
    ],
    correctIndex: 2,
    analogyRationale:
      "Picture the pituitary gland as a home thermostat (TSH) and the thyroid gland as the furnace (T4/T3). Here the furnace is broken and blowing cold air (low Free T4 and Free T3), so the thermostat cranks all the way up shouting for more heat (high TSH = 19.4 mIU/L)! That unmistakable 'high TSH + low Free T4' signature defines primary hypothyroidism, and because TSH responds logarithmically to tiny thyroid shifts, TSH is Canada's single best screening test.",
    distractorNotes: [
      "In secondary (pituitary) hypothyroidism, the thermostat itself is broken, so BOTH TSH and Free T4 are low.",
      "Primary hyperthyroidism flips the pattern: suppressed (low) TSH with elevated Free T4/T3.",
    ],
    sourceCitation:
      "Biochemistry CSMLS 100 Q&A (OCR Q47 & Q100), Brain Teaser Q69 & ANU SHARMA Feb 2022 Q39 · CAMLPR 2025 DACUM Clinical Chemistry (EI)",
    difficulty: "foundational",
  },
  {
    id: "rec-08",
    discipline: "chemistry",
    moduleId: "cc-6",
    dacumDomain: "EI",
    dacumCode: "CC-EI",
    stem: "During routine serum protein electrophoresis (SPEP) on agarose gel at pH 8.6, which protein fraction migrates farthest toward the anode (+), and what physical force pushes gamma globulins slightly toward the cathode (−)?",
    options: [
      "Gamma globulins migrate farthest toward the anode; diffusion pushes albumin toward the cathode",
      "Beta globulins migrate farthest toward the anode; high ionic strength pulls gamma globulins toward the anode",
      "Alpha-1 globulin migrates farthest toward the anode; gravity pulls gamma globulins downward",
      "Albumin migrates farthest toward the anode; electroendosmosis (buffer counter-ion flow) drags gamma globulins cathodally",
    ],
    correctIndex: 3,
    analogyRationale:
      "At alkaline pH 8.6, serum proteins carry a net negative charge and swim like fish toward the positive anode—with small, strongly negative albumin winning the race farthest to the anode! Meanwhile, positively charged buffer ions flowing backward across the agarose gel create a gentle river current toward the cathode called electroendosmosis. Weakly negative gamma globulins aren't strong enough swimmers to beat that current, so the river carries them slightly backward toward the cathode.",
    distractorNotes: [
      "Gamma globulins have the highest isoelectric point (least negative at pH 8.6) and remain closest to the cathode, never fastest to the anode.",
      "Increasing buffer ionic strength slows protein migration overall rather than reversing charge.",
    ],
    sourceCitation:
      "Biochemistry CSMLS 100 Q&A (OCR Q67), Brain Teaser Q36–38 & NAIT Verified Recall · CAMLPR 2025 DACUM Clinical Chemistry (EI)",
    difficulty: "applied",
  },
  {
    id: "rec-09",
    discipline: "chemistry",
    moduleId: "cc-7",
    dacumDomain: "EI",
    dacumCode: "CC-EI",
    stem: "A 62-year-old man arrives at a Canadian emergency department 2 hours after the onset of crushing substernal chest pain. Which biomarker is the current gold-standard assay for diagnosing acute myocardial infarction (AMI)?",
    options: [
      "Total Lactate Dehydrogenase (LD) with LD1/LD2 isoenzyme flip",
      "Total Creatine Kinase (CK) combined with AST",
      "Serum Myoglobin alone",
      "High-sensitivity cardiac Troponin (hs-cTnI or hs-cTnT) with serial 0/1–3 hour delta measurements",
    ],
    correctIndex: 3,
    analogyRationale:
      "Think of older cardiac enzymes (total CK, AST, LD) like hearing distant thunder—you know a storm happened somewhere (skeletal muscle, liver, hemolyzed RBCs, or heart), and you hear it late. High-sensitivity cardiac troponin (hs-cTn) is a laser-focused sensor wired directly to cardiac sarcomeres: it detects true myocardial injury within 1–3 hours of chest pain, offers unmatched cardiac specificity, and stays elevated for days to catch late presenters.",
    distractorNotes: [
      "Total CK, AST, and LD lack cardiac specificity and are obsolete for diagnosing AMI in modern Canadian hospitals.",
      "Myoglobin rises early but is completely non-specific (elevated by any skeletal muscle injury or renal impairment).",
    ],
    sourceCitation:
      "Biochemistry CSMLS 100 Q&A (OCR Q49 & Q81), Brain Teaser Q80 & Canadian Cardiovascular Society Guidelines · CAMLPR 2025 DACUM Clinical Chemistry (EI)",
    is2026Update: true,
    canadaUpdateNote:
      "Older 2011 recalls (CLARK Q70 / Brain Teaser Q80) highlighted CK and LD for myocardial infarction. In 2026 Canada, serial high-sensitivity cardiac troponin (hs-cTnI/T, reported in ng/L) is the sole recommended biomarker for diagnosing acute MI; CK-MB and LD are no longer used for routine AMI diagnosis.",
    difficulty: "foundational",
  },
  {
    id: "rec-10",
    discipline: "chemistry",
    moduleId: "cc-6",
    dacumDomain: "PT",
    dacumCode: "CC-PT",
    stem: "A 69-year-old patient with bone pain and renal insufficiency has a routine urine reagent strip reading negative for protein, yet a sulfosalicylic acid (SSA) precipitation test on the same urine produces heavy 3+ turbidity. What protein most likely causes this classic discrepancy?",
    options: [
      "Bence Jones protein (monoclonal free immunoglobulin light chains)",
      "Microalbumin excreted in early diabetic nephropathy",
      "Tamm-Horsfall uromodulin mucoprotein",
      "Urinary hemoglobin from gross hematuria",
    ],
    correctIndex: 0,
    analogyRationale:
      "The urine dipstick protein pad works like a VIP door scanner programmed almost exclusively to recognize albumin. Monoclonal kappa or lambda free light chains (Bence Jones proteins in multiple myeloma) walk right past the dipstick pad undetected (false-negative dipstick!), whereas sulfosalicylic acid (SSA) is an indiscriminate acid bouncer that precipitates ALL proteins—albumin and globulins/light chains alike—exposing the hidden 3+ overflow proteinuria. Follow up with urine protein electrophoresis/immunofixation!",
    distractorNotes: [
      "Microalbumin is present in low amounts below standard dipstick cutoffs (30–300 mg/day) and would not produce heavy 3+ SSA precipitation.",
      "High alkaline urine pH (>8.0) causes false-POSITIVE dipstick protein, not false-negative.",
    ],
    sourceCitation:
      "CLARK Recall Q150 & Biochemistry CSMLS 100 Q&A (OCR Q21 & Q86) · CAMLPR 2025 DACUM Clinical Chemistry (PT)",
    difficulty: "applied",
  },
  {
    id: "rec-11",
    discipline: "chemistry",
    moduleId: "cc-3",
    dacumDomain: "ER",
    dacumCode: "CC-ER",
    stem: "During a manual spectrophotometric glucose assay obeying Beer's Law (A = εbc), a 10.0 mmol/L calibrator standard reads an absorbance of 0.30, and the patient unknown reads an absorbance of 0.20. What is the patient's glucose concentration, and which optical component isolates the narrow wavelength band?",
    options: [
      "15.0 mmol/L; photomultiplier tube",
      "6.7 mmol/L; monochromator",
      "5.0 mmol/L; cuvette light path",
      "6.7 mmol/L; photovoltaic detector",
    ],
    correctIndex: 1,
    analogyRationale:
      "Beer's Law says absorbance and concentration rise and fall in direct straight-line proportion—like two shadows cast by the same sun! Since the patient's absorbance (0.20) is exactly two-thirds of the standard's absorbance (0.30), the patient's glucose is two-thirds of 10.0 mmol/L: (0.20 ÷ 0.30) × 10.0 = 6.67 ≈ 6.7 mmol/L. Inside the spectrophotometer, the monochromator (diffraction grating, prism, or interference filter) acts like a colour strainer isolating that exact narrow wavelength.",
    distractorNotes: [
      "15.0 mmol/L inverts the fraction (0.30 ÷ 0.20) instead of placing the unknown absorbance in the numerator.",
      "The photomultiplier tube and photovoltaic cell are detectors that convert transmitted light into electrical current, not wavelength isolators.",
    ],
    sourceCitation:
      "Biochemistry CSMLS 100 Q&A (OCR Q5), Brain Teaser Q216/Q218 & CLARK Recall Q190/Q270 · CAMLPR 2025 DACUM Clinical Chemistry (ER)",
    difficulty: "foundational",
  },
  {
    id: "rec-12",
    discipline: "chemistry",
    moduleId: "cc-1",
    dacumDomain: "SF",
    dacumCode: "CC-SF",
    stem: "While transferring concentrated hydrochloric acid in the chemistry laboratory, a technologist splashes acid across their forearm and into one eye. What is the immediate first-aid action?",
    options: [
      "Neutralize the acid immediately with 1% sodium bicarbonate solution before rinsing",
      "Bandage the eye tightly and walk directly to the emergency department",
      "Rinse with water for 2 minutes until the burning pain subsides, then apply burn ointment",
      "Flush the eye and skin continuously with copious running water at the emergency eyewash/safety shower for at least 15 minutes",
    ],
    correctIndex: 3,
    analogyRationale:
      "Never try to 'fight fire with chemistry' on human tissue! Pouring a base onto acid on skin or an eye triggers an exothermic neutralization reaction that releases scorching heat directly onto the cornea—adding a thermal burn on top of the chemical burn. Immediate, continuous flushing with copious running water for at least 15 full minutes (holding eyelids open) dilutes and washes the corrosive safely away before medical evaluation.",
    distractorNotes: [
      "Bandaging an unwashed eye traps concentrated acid directly against the cornea, risking permanent blindness.",
      "Stopping after 2 minutes or applying ointment traps residual acid deep in skin layers.",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q63), Brain Teaser Q118/Q207–208 & BHAVAN Recall · CAMLPR 2025 DACUM Clinical Chemistry (SF)",
    difficulty: "foundational",
  },
  {
    id: "rec-13",
    discipline: "chemistry",
    moduleId: "cc-8",
    dacumDomain: "RC",
    dacumCode: "CC-RC",
    stem: "An emergency room patient's acetaminophen concentration drawn 12 hours after a single acute overdose measures 500 µmol/L (Rumack-Matthew 12-hour treatment threshold is ~250 µmol/L). QC is in control and specimen integrity is verified. What is your required immediate action?",
    options: [
      "Wait until a 24-hour repeat sample is drawn before reporting",
      "Hold the result until liver transaminases (ALT/AST) become elevated",
      "Dilute the specimen 1:10 and re-run tomorrow on the reference toxicology batch",
      "Verify the exact time of ingestion if documented and immediately telephone the critical toxic result to the emergency physician",
    ],
    correctIndex: 3,
    analogyRationale:
      "In acute acetaminophen toxicity, the clock is everything—the liver-saving antidote (N-acetylcysteine, NAC) works dramatically better the sooner it starts! At 12 hours post-ingestion, 500 µmol/L sits double the Rumack-Matthew hepatotoxicity threshold, meaning severe liver necrosis is imminent even while ALT/AST still look normal early on. Verify specimen/dose timing details and immediately phone the critical result to the physician.",
    distractorNotes: [
      "Waiting for ALT/AST to rise delays life-saving NAC until liver destruction is already underway.",
      "Time of last meal is generally NOT required for interpreting acute TDM/acetaminophen toxicity, whereas time of ingestion/dose is essential.",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q66) & Biochemistry CSMLS 100 Q&A (OCR Q41) · CAMLPR 2025 DACUM Clinical Chemistry (RC)",
    difficulty: "case",
  },
  {
    id: "rec-14",
    discipline: "chemistry",
    moduleId: "cc-1",
    dacumDomain: "PR",
    dacumCode: "CC-PR",
    stem: "During the night shift, you notice a fellow technologist arriving at the chemistry bench with slurred speech, unsteady gait, and a strong odour of alcohol, about to validate critical patient results. What is your immediate professional obligation?",
    options: [
      "Quietly finish their bench work yourself and say nothing to protect their privacy",
      "Confront them loudly in front of hospital visitors and demand they leave",
      "Wait until the end of the shift to see if they sober up before documenting",
      "Immediately report the safety concern to laboratory management/on-call supervisor so patient safety is protected",
    ],
    correctIndex: 3,
    analogyRationale:
      "Patient safety sits above every workplace awkwardness. An impaired technologist validating critical potassiums, troponins, or blood gases creates an immediate danger of catastrophic patient harm. Under Canadian MLT professional ethics and workplace impairment policies, you must immediately escalate to management or the on-call supervisor—calmly, confidentially, and without delay—so the coworker is safely relieved from clinical duties and offered appropriate support.",
    distractorNotes: [
      "Covering up impairment enables repeat harm on future shifts and violates professional accountability.",
      "Waiting until shift end leaves patients at immediate risk throughout the night.",
    ],
    sourceCitation:
      "CSMLS Verified Recall Q72 & CAMLPR 2025 DACUM Clinical Chemistry (PR)",
    difficulty: "applied",
  },
  {
    id: "rec-15",
    discipline: "chemistry",
    moduleId: "cc-2",
    dacumDomain: "QA",
    dacumCode: "CC-QA",
    stem: "Your laboratory receives quarterly External Proficiency Testing (EPT / EQA) specimens from the provincial accreditation program. Which handling protocol is strictly required by Canadian accreditation standards (ISO 15189)?",
    options: [
      "Assay the EPT specimens in the exact same manner as routine patient specimens within regular workflow",
      "Run every EPT specimen in triplicate on two different analyzers and submit the average",
      "Assign EPT specimens exclusively to the laboratory director after fresh recalibration",
      "Phone a neighbouring hospital laboratory to compare EPT values before submitting",
    ],
    correctIndex: 0,
    analogyRationale:
      "External Proficiency Testing is like a surprise fire drill—it only tells you if your lab is truly safe for real patients when you handle it exactly like real patient samples! Running it in triplicate, cherry-picking the 'best' tech, or phoning another hospital ('inter-laboratory referral/collusion') invalidates the audit and constitutes a serious accreditation violation under ISO 15189 and Canadian provincial programs (e.g., IQMH).",
    distractorNotes: [
      "Comparing EPT values with another laboratory before submission is strictly forbidden and can trigger loss of accreditation.",
      "Special duplicate testing hides random errors that real single-run patient samples would suffer.",
    ],
    sourceCitation:
      "CSMLS Verified Recall (Exam question.docx & Q125) · CAMLPR 2025 DACUM Clinical Chemistry (QA)",
    difficulty: "foundational",
  },

  // =========================================================================
  // HEMATOLOGY & HEMOSTASIS (rec-16 to rec-30)
  // =========================================================================
  {
    id: "rec-16",
    discipline: "hematology",
    moduleId: "hm-4",
    dacumDomain: "EI",
    dacumCode: "HM-EI",
    stem: "A 19-year-old patient with mild jaundice and splenomegaly has the following verified CBC (no cold agglutinins or lipemia): RBC 3.30 ×10¹²/L, Hb 110 g/L, Hct 0.298 L/L. On an osmotic fragility test, hemolysis begins early at 0.65% NaCl and completes at 0.45% NaCl. Which condition correlates with these findings?",
    options: [
      "Beta-thalassemia minor",
      "Aplastic anemia",
      "Hereditary elliptocytosis",
      "Hereditary spherocytosis",
    ],
    correctIndex: 3,
    analogyRationale:
      "Calculate the indices first: MCV = (0.298 ÷ 3.30) × 1000 = 90.3 fL (normocytic), and MCHC = 110 ÷ 0.298 = 369 g/L—truly ELEVATED (>360 g/L)! Why? Hereditary spherocytes have lost membrane cytoskeleton (spectrin/ankyrin) and shrunk into tight, overstuffed basketballs with zero central pallor. Because a tight sphere has no extra slack to swell when placed in hypotonic saline, it pops early at 0.65% NaCl (increased osmotic fragility)—unlike flat target cells in thalassemia, which resist bursting.",
    distractorNotes: [
      "Beta-thalassemia minor produces microcytic, hypochromic target cells with DECREASED osmotic fragility and normal/low MCHC.",
      "Aplastic anemia shows pancytopenia with normal MCHC and normal osmotic fragility.",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q20 & Q59) & CSMLS Verified Recall Q87 · CAMLPR 2025 DACUM Hematology (EI)",
    difficulty: "applied",
  },
  {
    id: "rec-17",
    discipline: "hematology",
    moduleId: "hm-2",
    dacumDomain: "PT",
    dacumCode: "HM-PT",
    stem: "A patient with suspected glucose-6-phosphate dehydrogenase (G6PD) deficiency experiences acute hemolysis after starting an antimalarial drug. Which red blood cell inclusion requires a supravital stain (such as new methylene blue or crystal violet) because it is INVISIBLE on a routine Romanowsky (Wright-Giemsa) smear?",
    options: [
      "Howell-Jolly bodies",
      "Heinz bodies",
      "Basophilic stippling",
      "Pappenheimer bodies",
    ],
    correctIndex: 1,
    analogyRationale:
      "Heinz bodies are clumps of oxidatively denatured, precipitated hemoglobin clinging to the inner edge of the red cell membrane. Because they share the exact same pink hemoglobin colour as the surrounding cytoplasm on Wright-Giemsa stain, they camouflage completely—like a white polar bear in a snowstorm! Only a supravital stain (new methylene blue or crystal violet on living unfixed cells) paints those denatured hemoglobin pearls deep blue-purple along the membrane (and splenic macrophages later chew them out, leaving classic 'bite cells' on the Wright smear).",
    distractorNotes: [
      "Howell-Jolly bodies (nuclear DNA remnants) and basophilic stippling (precipitated RNA ribosomes) stain clearly blue-purple on routine Wright-Giemsa smears.",
      "Pappenheimer bodies (iron siderosomes) appear as faint purple clusters on Wright stain and are confirmed with Perl's Prussian blue iron stain.",
    ],
    sourceCitation:
      "Brain Teaser Q128 & Q329, Kanee Oct 2020 Recall Q91 & ANU SHARMA Feb 2022 Q17 · CAMLPR 2025 DACUM Hematology (PT)",
    difficulty: "foundational",
  },
  {
    id: "rec-18",
    discipline: "hematology",
    moduleId: "hm-3",
    dacumDomain: "EI",
    dacumCode: "HM-EI",
    stem: "A 38-year-old woman with chronic heavy menstrual bleeding presents with microcytic, hypochromic anemia (MCV 68 fL, RDW 19.5%). Iron studies show: Serum iron = 4 µmol/L (low), TIBC = 95 µmol/L (high), Transferrin saturation = 4% (low), and Serum ferritin = 12 µg/L (low). Which diagnosis matches this profile?",
    options: [
      "Iron deficiency anemia",
      "Anemia of chronic disease (inflammation)",
      "Hereditary sideroblastic anemia",
      "Beta-thalassemia minor",
    ],
    correctIndex: 0,
    analogyRationale:
      "Picture iron metabolism as a delivery fleet: serum iron is the bricks currently in trucks, ferritin is the brick warehouse, and TIBC (transferrin) is the number of empty delivery trucks on the highway. In true Iron Deficiency Anemia, the warehouse is empty (low ferritin 12 µg/L), very few bricks are moving (low serum iron 4 µmol/L), so the liver frantically sends out EXTRA empty trucks hunting for iron (HIGH TIBC 95 µmol/L)!",
    distractorNotes: [
      "In Anemia of Chronic Disease, hepcidin locks iron inside macrophages: ferritin is normal/HIGH and TIBC is LOW/normal (not high!).",
      "Sideroblastic anemia and thalassemia trait both feature normal-to-elevated ferritin and normal-to-high serum iron.",
    ],
    sourceCitation:
      "Biochemistry CSMLS 100 Q&A (OCR Q48), CSMLS Verified Recall Q20 & ML7111 June 2022 · CAMLPR 2025 DACUM Hematology (EI)",
    difficulty: "foundational",
  },
  {
    id: "rec-19",
    discipline: "hematology",
    moduleId: "hm-3",
    dacumDomain: "EI",
    dacumCode: "HM-EI",
    stem: "An asymptomatic adult undergoes a routine CBC and hemoglobin HPLC fractionation with the following results: RBC 5.85 ×10¹²/L, Hb 114 g/L, Hct 0.386 L/L, MCV 66 fL, RDW 13.1% (normal), Hb A 92.2%, Hb A₂ 5.8% (ref 2.0–3.5%), Hb F 2.0%. Which condition is most consistent with these findings?",
    options: [
      "Iron deficiency anemia",
      "Alpha-thalassemia silent carrier",
      "Beta-thalassemia minor (trait)",
      "Sickle cell trait (Hb AS)",
    ],
    correctIndex: 2,
    analogyRationale:
      "Look at two instant clues: first, the Mentzer Index (MCV ÷ RBC = 66 ÷ 5.85 = 11.3, well below 13) with a normal RDW screams thalassemia trait—the marrow cranks out HUGE numbers of uniform tiny red cells to compensate. Second, when one beta-globin gene is defective, leftover alpha chains pair with delta chains instead, pushing Hb A₂ (α₂δ₂) above 3.5% (here 5.8%)—the diagnostic hallmark of beta-thalassemia minor!",
    distractorNotes: [
      "Iron deficiency anemia shows a LOW RBC count, HIGH RDW (>15%), and normal/low Hb A₂.",
      "Alpha-thalassemia does NOT elevate Hb A₂ (because alpha chains are needed to build Hb A₂ too).",
      "Sickle cell trait shows an Hb S peak of ~35–45% and a positive hemoglobin solubility screen.",
    ],
    sourceCitation:
      "CSMLS Verified Recall Q135 & Exam question.docx · CAMLPR 2025 DACUM Hematology (EI)",
    difficulty: "applied",
  },
  {
    id: "rec-20",
    discipline: "hematology",
    moduleId: "hm-2",
    dacumDomain: "PT",
    dacumCode: "HM-PT",
    stem: "Two new methylene blue supravital smears are counted on a patient with suspected hemolytic anemia: Smear #1 yields 73 reticulocytes per 1,000 RBCs, and Smear #2 yields 79 reticulocytes per 1,000 RBCs. The automated RBC count is 3.80 ×10¹²/L. What is the patient's absolute reticulocyte count in SI units?",
    options: [
      "289 ×10⁹/L (markedly elevated marrow response)",
      "28.9 ×10⁹/L (within reference interval)",
      "289 ×10¹²/L (analytical calculation error)",
      "76 ×10⁹/L (within reference interval)",
    ],
    correctIndex: 0,
    analogyRationale:
      "First average the two duplicate counts (73 and 79 agree closely): mean = 76 reticulocytes per 1,000 RBCs = 7.6% (or decimal fraction 0.076). Now multiply that fraction by the RBC count: 0.076 × 3.80 × 10¹²/L = 0.2888 × 10¹²/L. Moving the decimal three places right converts ×10¹²/L into ×10⁹/L: 289 ×10⁹/L! Since normal absolute retics sit around 25–100 ×10⁹/L, this marrow factory is running at triple speed to replace hemolyzed red cells.",
    distractorNotes: [
      "28.9 ×10⁹/L drops a factor of 10 during the ×10¹²/L to ×10⁹/L SI conversion.",
      "76 ×10⁹/L mistakenly reports the raw numerator per 1,000 RBCs without multiplying by the RBC count.",
    ],
    sourceCitation:
      "ML7111 June 2022 Recall & Exam question.docx · CAMLPR 2025 DACUM Hematology (PT)",
    difficulty: "applied",
  },
  {
    id: "rec-21",
    discipline: "hematology",
    moduleId: "hm-2",
    dacumDomain: "EI",
    dacumCode: "HM-EI",
    stem: "A child with hemolytic uremic syndrome (HUS) shows numerous schistocytes and microspherocytes on the peripheral blood smear. Which automated impedance CBC parameters are most directly elevated as a result of these red cell fragments?",
    options: [
      "Platelet count (falsely elevated) and RDW (elevated)",
      "MCV (falsely elevated) and Haptoglobin (elevated)",
      "Hemoglobin (falsely elevated) and MCHC (falsely decreased)",
      "Lymphocyte count (falsely elevated) and MCV (unaffected)",
    ],
    correctIndex: 0,
    analogyRationale:
      "An impedance cell counter sorts cells purely by volume like a coin-sorting machine. Tiny sliced-up red cell fragments (schistocytes, 2–20 fL) are the exact same size as platelets—so they drop straight down the platelet coin slot, FALSELY ELEVATING the automated platelet count right when a sick HUS/DIC patient is actually severely thrombocytopenic! At the same time, mixing tiny fragments with normal-sized RBCs widens the RBC histogram, pushing RDW up.",
    distractorNotes: [
      "In HUS, haptoglobin is markedly DECREASED (consumed binding free hemoglobin), never elevated.",
      "Schistocytes trigger a smear review and manual/optical platelet verification before releasing the PLT count.",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q39/Q55/Q131) & CSMLS Verified Recall Q153 · CAMLPR 2025 DACUM Hematology (EI)",
    difficulty: "applied",
  },
  {
    id: "rec-22",
    discipline: "hematology",
    moduleId: "hm-5",
    dacumDomain: "EI",
    dacumCode: "HM-EI",
    stem: "An adult with massive splenomegaly has a WBC count of 247.3 ×10⁹/L with the following differential: neutrophils 42%, metamyelocytes 15%, myelocytes 15%, promyelocytes 6%, blasts 4%, eosinophils 9%, basophils 5%, lymphocytes 2%, monocytes 2%. Which molecular finding and bone marrow/cytochemical pattern confirm the primary diagnosis?",
    options: [
      "BCR::ABL1 translocation t(9;22) positive, increased M:E ratio, and decreased LAP score — Chronic Myeloid Leukemia (CML)",
      "BCR::ABL1 negative, toxic granulation, and markedly increased LAP score — Leukemoid reaction",
      "t(15;17) PML::RARA positive with >20% blasts — Acute Promyelocytic Leukemia",
      "CD5+/CD23+ clonal lymphocytosis with smudge cells — Chronic Lymphocytic Leukemia",
    ],
    correctIndex: 0,
    analogyRationale:
      "Look at that smear—it shows the entire 'granulocytic assembly line' spilled into the blood with a telltale 'myelocyte bulge' (15% myelocytes), low blasts (<10% chronic phase), AND striking basophilia (5%) + eosinophilia (9%)! That is textbook Chronic Myeloid Leukemia (CML), driven by the Philadelphia chromosome t(9;22) creating the BCR::ABL1 tyrosine kinase (targeted by imatinib), producing a huge myeloid-to-erythroid (M:E) ratio and a classic low LAP score.",
    distractorNotes: [
      "A reactive leukemoid reaction rarely exceeds 50–100 ×10⁹/L, lacks significant basophilia, shows toxic changes, is BCR::ABL1 negative, and has a HIGH LAP score.",
      "CLL presents with mature lymphocytes and smudge cells, not an expanded granulocytic spectrum.",
    ],
    sourceCitation:
      "Exam question.docx, ML7111 June 2022 & CLARK Recall Q207–208 · CAMLPR 2025 DACUM Hematology (EI)",
    difficulty: "case",
  },
  {
    id: "rec-23",
    discipline: "hematology",
    moduleId: "hm-6",
    dacumDomain: "PT",
    dacumCode: "HM-PT",
    stem: "Historically, cytochemical stains such as myeloperoxidase (MPO) and non-specific esterase (NSE) were required to distinguish myeloblasts from monoblasts in acute myeloid leukemia (AML). Under current 2026 Canadian practice (WHO 5th Edition), which diagnostic modality is primary for lineage assignment and classification of acute leukemias?",
    options: [
      "Routine Periodic Acid-Schiff (PAS) and Sudan Black B staining alone",
      "Multiparameter flow cytometry immunophenotyping integrated with cytogenetics and molecular genetics",
      "Leukocyte alkaline phosphatase (LAP) scoring on peripheral smears",
      "Manual osmotic fragility and hemoglobin electrophoresis",
    ],
    correctIndex: 1,
    analogyRationale:
      "Old cytochemical stains were like judging a worker's job purely by the colour of dust on their boots—useful clues (MPO for myeloid, NSE for monocytic), but easy to misread in minimally differentiated blasts. Modern Canadian hematology labs rely on multiparameter flow cytometry (laser-reading surface/cytoplasmic CD 'ID badges' like CD13/CD33/MPO for myeloid, CD14/CD64 for monocytic, CD19/CD20 for B-cell, CD3 for T-cell) combined with cytogenetics/NGS molecular profiling.",
    distractorNotes: [
      "Stand-alone cytochemistry (PAS, Sudan Black B, NSE) lacks the sensitivity and specificity required for modern WHO 5th Ed. genetic leukemia classification.",
      "LAP scoring differentiates CML from reactive leukemoid reactions, and osmotic fragility evaluates red cell membrane defects rather than acute leukemias.",
    ],
    sourceCitation:
      "Kanee Oct 2020 Recall Q60, Verified Recall Q12 & WHO 5th Ed. (2022) Hematolymphoid Classification · CAMLPR 2025 DACUM Hematology (PT)",
    is2026Update: true,
    canadaUpdateNote:
      "Legacy recalls still reference FAB M0–M7 numbering and stand-alone cytochemistry (MPO/NSE/PAS). Under WHO 5th Ed. (2022) adopted across Canada by 2026, flow cytometry immunophenotyping and defining molecular/cytogenetic drivers are mandatory (and defining genetic AML subtypes no longer strictly require ≥20% blasts).",
    difficulty: "applied",
  },
  {
    id: "rec-24",
    discipline: "hematology",
    moduleId: "hm-7",
    dacumDomain: "SC",
    dacumCode: "HM-SC",
    stem: "A 3.2% sodium citrate (light-blue top) tube arrives at the coagulation bench filled only 60% of its intended volume. If processed without rejection, how will this underfilling distort the patient's PT and aPTT results?",
    options: [
      "Both PT and aPTT will be falsely shortened due to excess tissue thromboplastin",
      "PT will be unaffected, but aPTT will be falsely shortened",
      "Both PT and aPTT will be falsely prolonged because excess unbound citrate chelates reagent calcium",
      "Neither test will be affected as long as the tube is inverted four times",
    ],
    correctIndex: 2,
    analogyRationale:
      "A blue-top tube is engineered for an exact 9:1 ratio of blood to liquid sodium citrate (minimum ≥90% fill). Picture citrate as calcium-absorbing sponges: if you only put 60% blood into the tube, there are way too many leftover empty sponges floating in the plasma! When the analyzer adds its standard fixed dose of CaCl₂ to trigger clotting, those extra citrate sponges soak up the reagent calcium—starving the cascade and making BOTH PT and aPTT look falsely prolonged. Always reject underfilled blue tops!",
    distractorNotes: [
      "Inverting an underfilled tube four times cannot fix an incorrect blood-to-anticoagulant ratio.",
      "Note the related trap: polycythemia (Hct >0.55 L/L) creates the exact same 'excess citrate per volume of plasma' artifact and requires a reduced-citrate adjusted tube.",
    ],
    sourceCitation:
      "CLARK Recall Q144 & Q234 & Exam question.docx · CAMLPR 2025 DACUM Hematology (SC)",
    difficulty: "foundational",
  },
  {
    id: "rec-25",
    discipline: "hematology",
    moduleId: "hm-8",
    dacumDomain: "EI",
    dacumCode: "HM-EI",
    stem: "A 27-year-old postpartum woman with no prior bleeding history develops severe bruising. Coagulation results show: normal platelet count, normal PT (12.1 s), and prolonged aPTT (68 s). A 1:1 mixing study with normal pooled plasma corrects immediately (33 s), but after 2-hour incubation at 37°C the mixed aPTT re-prolongs to 64 s. What is the most likely diagnosis?",
    options: [
      "Acquired Factor VIII inhibitor (time- and temperature-dependent)",
      "Lupus anticoagulant",
      "Congenital Factor IX deficiency (Hemophilia B)",
      "Congenital Factor XI deficiency (Hemophilia C)",
    ],
    correctIndex: 0,
    analogyRationale:
      "Think of a Factor VIII autoantibody like a slow-acting padlock that needs warmth and time to click shut! When you first pour fresh normal plasma into the patient's plasma at time 0, the fresh Factor VIII immediately gets the clot going (aPTT corrects to 33 s). Give that warm 37°C mixture 2 hours to sit, and the sneaky anti-Factor VIII antibody locks onto and inactivates the donor Factor VIII—causing the aPTT to jump right back up to 64 s! Postpartum acquired hemophilia A is the classic clinical board stem.",
    distractorNotes: [
      "Lupus anticoagulant acts immediately—the 1:1 mix FAILS to correct even at time 0 (and causes thrombosis in vivo, not bleeding).",
      "Pure factor deficiencies (Factor VIII, IX, or XI) stay corrected both immediately AND after 2 hours at 37°C.",
    ],
    sourceCitation:
      "Brain Teaser Q178 & Exam question.docx · CAMLPR 2025 DACUM Hematology (EI)",
    difficulty: "case",
  },
  {
    id: "rec-26",
    discipline: "hematology",
    moduleId: "hm-8",
    dacumDomain: "EI",
    dacumCode: "HM-EI",
    stem: "An ICU patient with Gram-negative sepsis develops oozing from IV sites. Lab testing reveals: prolonged PT, prolonged aPTT, platelets 32 ×10⁹/L, fibrinogen 0.7 g/L, schistocytes on smear, and markedly elevated D-dimer. Which laboratory finding specifically distinguishes disseminated intravascular coagulation (secondary fibrinolysis) from primary fibrinolysis?",
    options: [
      "Prolonged PT alone",
      "Thrombocytosis exceeding 600 ×10⁹/L",
      "Elevated fibrinogen above 5.0 g/L",
      "Markedly elevated D-dimer (proving plasmin cleaved Factor XIIIa cross-linked fibrin)",
    ],
    correctIndex: 3,
    analogyRationale:
      "Picture fibrinogen as loose bricks and cross-linked fibrin as a mortared brick wall glued by Factor XIIIa. In primary fibrinolysis, plasmin chews up loose un-clotted fibrinogen bricks—raising generic FDPs, while D-dimer stays normal. In DIC (secondary fibrinolysis), widespread micro-clots first build mortared fibrin walls (consuming platelets and fibrinogen!), and plasmin then demolishes those mortared walls—releasing paired D-D fragments (elevated D-dimer)!",
    distractorNotes: [
      "Thrombocytosis is an UNEXPECTED finding in acute DIC—DIC consumes platelets, causing thrombocytopenia.",
      "Acute DIC consumes fibrinogen, producing hypofibrinogenemia rather than elevated fibrinogen.",
    ],
    sourceCitation:
      "Kanee Oct 2020 Recall (OCR Q56–57), ANU SHARMA Feb 2022 Q19 & CSMLS June 2022 Q12/Q14 · CAMLPR 2025 DACUM Hematology (EI)",
    difficulty: "applied",
  },
  {
    id: "rec-27",
    discipline: "hematology",
    moduleId: "hm-1",
    dacumDomain: "ER",
    dacumCode: "HM-ER",
    stem: "An automated hematology analyzer outputs CBC results on a visibly milky (lipemic) plasma specimen: RBC 4.80 ×10¹²/L, Hct 0.432 L/L, MCV 90 fL, Hb 184 g/L, MCH 38.3 pg, MCHC 426 g/L. Which CBC parameters are directly distorted by lipemia, and what corrective bench procedure restores accurate values?",
    options: [
      "RBC, Hct, and MCV; warm the tube at 37°C for 15 minutes",
      "Hb, MCH, and MCHC; perform an isovolumetric saline plasma replacement to blank out lipid turbidity",
      "Platelets and WBC only; redraw in a sodium citrate tube",
      "MCV and RDW only; dilute the sample 1:10 with isotonic saline",
    ],
    correctIndex: 1,
    analogyRationale:
      "Hemoglobin is measured spectrophotometrically by shining light through lysed blood—so creamy lipemia scatters light and fools the photometer into reporting a sky-high Hb (184 g/L)! Because MCH (Hb ÷ RBC) and MCHC (Hb ÷ Hct) both have Hb in the numerator, all three jump falsely upward (MCHC 426 g/L is a blaring red flag!). Centrifuging the tube, carefully removing the milky plasma, and replacing it with the EXACT same volume of isotonic saline clears the fog while leaving the red cells intact.",
    distractorNotes: [
      "Warming at 37°C corrects cold agglutinins (where RBC and Hct are falsely LOW), not lipemia.",
      "Note the parallel analyzer hardware trap: if ALL consecutive non-lipemic patients suddenly show Hb >180 g/L, inspect for pinched lysing reagent tubing!",
    ],
    sourceCitation:
      "Brain Teaser Q301 & CSMLS Verified Recall Q124 & Exam question.docx · CAMLPR 2025 DACUM Hematology (ER)",
    difficulty: "applied",
  },
  {
    id: "rec-28",
    discipline: "hematology",
    moduleId: "hm-1",
    dacumDomain: "SF",
    dacumCode: "HM-SF",
    stem: "Immediately after drawing an EDTA tube from a patient, a technologist accidentally sustains a percutaneous needle-stick injury to the thumb. Under current Canadian occupational health guidelines (CCOHS / PHAC), what is the immediate first-aid step?",
    options: [
      "Squeeze the puncture site hard and soak the thumb in 1:10 sodium hypochlorite (bleach)",
      "Allow the puncture site to bleed gently without forceful squeezing, immediately wash thoroughly with soap and running water, then report to supervisor/occupational health",
      "Apply tight direct pressure with an alcohol swab to stop all bleeding and continue your shift",
      "Do nothing unless the patient is known to be HIV-positive",
    ],
    correctIndex: 1,
    analogyRationale:
      "Think of a needle-stick wound like a tiny splinter track: squeezing hard or pouring caustic bleach/alcohol inside damages local tissue capillaries and can actually force viral particles deeper into the bloodstream! Canadian CCOHS and PHAC post-exposure protocols direct you to immediately flush and wash thoroughly with mild soap and running water while allowing gentle natural bleeding, then immediately notify your supervisor and occupational health/ER for timely bloodborne pathogen (HBV/HCV/HIV) risk assessment and PEP within hours.",
    distractorNotes: [
      "Never apply bleach or caustic antiseptics into an open puncture wound.",
      "Every needle-stick is treated under Routine Practices as potentially infectious regardless of known patient serostatus.",
    ],
    sourceCitation:
      "CSMLS Verified Recall (Exam question.docx), Brain Teaser Q14/Q18 & CCOHS Post-Exposure Guidelines · CAMLPR 2025 DACUM Hematology (SF)",
    is2026Update: true,
    canadaUpdateNote:
      "Some older study recalls (e.g., Brain Teaser Q14 / CLARK Q12) erroneously listed 'apply pressure at the puncture site.' Current 2026 Canadian CCOHS/PHAC guidance mandates gentle free bleeding (no forceful squeezing), immediate washing with soap and water, and urgent occupational health reporting.",
    difficulty: "foundational",
  },
  {
    id: "rec-29",
    discipline: "hematology",
    moduleId: "hm-7",
    dacumDomain: "RC",
    dacumCode: "HM-RC",
    stem: "While performing a clinic point-of-care (POCT) INR fingerstick test on a warfarin patient, the patient politely asks you to tell them their INR number right away so they can adjust tonight's warfarin tablet at home. How should the technologist respond?",
    options: [
      "Give the patient the verbal INR number and advise them to halve tonight's warfarin dose",
      "Hand the patient a sticky note with the INR value and tell them to call their pharmacist",
      "Politely inform the patient that their physician or authorized prescriber will review and communicate the result and any dose adjustment",
      "Tell the patient that POCT INR instruments are unreliable and refuse to document the result",
    ],
    correctIndex: 2,
    analogyRationale:
      "Even when a number pops up right in front of you on a handheld meter, interpreting anticoagulation intensity and adjusting warfarin dosing is a medical decision belonging to the physician/prescriber—not the MLT. Politely explain that their clinician will provide the official result and dosing plan (unless a specific institutional medical directive authorizes nurse/pharmacist clinic delivery). Meanwhile, remember the laboratory's core POCT role: overseeing method validation, staff competency, and QC compliance!",
    distractorNotes: [
      "Advising a patient on medication dosing steps far outside an MLT's scope of practice and risks severe bleeding or thrombosis.",
      "Validated, QC-passed POCT meters are clinically accurate when operated properly; disparaging them undermines patient trust.",
    ],
    sourceCitation:
      "CSMLS Verified Recall (Exam question.docx) · CAMLPR 2025 DACUM Hematology (RC)",
    difficulty: "applied",
  },
  {
    id: "rec-30",
    discipline: "hematology",
    moduleId: "hm-7",
    dacumDomain: "QA",
    dacumCode: "HM-QA",
    stem: "Your coagulation department is preparing to switch to a brand-new reagent lot number of aPTT reagent (and next week a new lot of PT thromboplastin reagent). Which mandatory validation step must be completed before putting a new lot of aPTT reagent into clinical patient service?",
    options: [
      "Verify the lot-specific International Sensitivity Index (ISI) for the aPTT reagent",
      "Run a single normal patient plasma once and confirm it falls between 20 and 40 seconds",
      "Change the sodium citrate collection tubes from 3.2% to 3.8%",
      "Establish or verify the unfractionated heparin (UFH) therapeutic range (against anti-Xa 0.3–0.7 IU/mL) for the new aPTT lot",
    ],
    correctIndex: 3,
    analogyRationale:
      "Different lots of aPTT phospholipid reagent react with unfractionated heparin at noticeably different sensitivities—like two speedometers calibrated to slightly different tire sizes! Before releasing patient results on a new aPTT lot, CLSI guidelines require verifying/re-establishing the lot's heparin therapeutic range (matching patient heparinized plasma samples against chromogenic anti-Xa levels of 0.3–0.7 IU/mL). By contrast, a new PT reagent lot requires verifying the lot-specific ISI and Geometric Mean Normal PT (MNPT) so INR stays standardized.",
    distractorNotes: [
      "ISI and geometric mean normal PT (MNPT) belong to PT/INR lot validation, NOT aPTT!",
      "3.2% sodium citrate is the sole CLSI-recommended anticoagulant concentration for routine coagulation testing.",
    ],
    sourceCitation:
      "CSMLS Verified Recall Q13 & Exam question.docx · CAMLPR 2025 DACUM Hematology (QA)",
    difficulty: "applied",
  },

  // =========================================================================
  // CLINICAL MICROBIOLOGY (rec-31 to rec-45)
  // =========================================================================
  {
    id: "rec-31",
    discipline: "microbiology",
    moduleId: "mb-2",
    dacumDomain: "PT",
    dacumCode: "MB-PT",
    stem: "A urine specimen was diluted 1:10 prior to plating and inoculated onto sheep blood agar using a calibrated 0.01 mL loop held vertically. After 24 hours of incubation, 86 colonies are counted. How is this quantitative colony count reported in Canadian SI units (CFU/L)?",
    options: [
      "8.6 ×10⁵ CFU/L",
      "8.6 ×10⁶ CFU/L",
      "8.6 ×10⁷ CFU/L",
      "8.6 ×10⁴ CFU/L",
    ],
    correctIndex: 2,
    analogyRationale:
      "Walk up the metric staircase one clean step at a time! A 0.01 mL loop holds 1/100th of a millilitre, so multiply colonies by 100 → 86 × 100 = 8,600 CFU/mL of the diluted urine. Next undo the 1:10 dilution (× 10) → 86,000 CFU/mL (8.6 ×10⁴ CFU/mL). Finally, convert from per mL to Canadian SI per Litre (× 1,000 mL/L) → 86,000 × 1,000 = 86,000,000 = 8.6 ×10⁷ CFU/L! (And always hold the calibrated loop vertically at 90° so surface tension delivers the exact volume.)",
    distractorNotes: [
      "8.6 ×10⁴ is the count in CFU/mL, forgetting the final ×1,000 conversion to Canadian SI CFU/L.",
      "8.6 ×10⁶ CFU/L forgets to multiply by the 1:10 dilution factor.",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q1), BHAVAN Recall & CLARK Recall Q256 · CAMLPR 2025 DACUM Clinical Microbiology (PT)",
    difficulty: "applied",
  },
  {
    id: "rec-32",
    discipline: "microbiology",
    moduleId: "mb-2",
    dacumDomain: "SC",
    dacumCode: "MB-SC",
    stem: "An expectorated sputum specimen arrives with orders for BOTH routine bacterial C&S and mycobacterial (AFB/TB) culture. The direct Gram stain shows 25 squamous epithelial cells/LPF and 20 polymorphonuclear leukocytes (PMNs)/LPF. What is the correct specimen disposition?",
    options: [
      "Reject the specimen for both routine bacterial C&S and mycobacterial (AFB) culture",
      "Accept and culture the specimen for both routine bacterial C&S and AFB",
      "Reject the specimen for routine bacterial C&S due to salivary contamination, but accept and process it for AFB/TB culture",
      "Accept for routine bacterial C&S only and reject for AFB/TB culture",
    ],
    correctIndex: 2,
    analogyRationale:
      "Squamous epithelial cells line the mouth and throat, not the deep alveoli—seeing >10 epithelial cells/LPF tells you the sample is mostly spit (saliva)! Culturing saliva for routine bacteria just grows normal oral flora and misleads antibiotic choice, so you REJECT it for routine bacterial C&S. However, Mycobacterium tuberculosis is NEVER normal oral flora, and even small numbers in a suboptimal sputum can diagnose contagious TB—so Canadian labs DO NOT apply Murray-Washington squamous-cell rejection to AFB/TB or Legionella cultures!",
    distractorNotes: [
      "Rejecting an AFB/TB order based on squamous epithelial cells risks missing active contagious tuberculosis.",
      "Acceptable routine bacterial sputum requires <10 squamous epithelial cells/LPF (and ideally >25 PMNs/LPF).",
    ],
    sourceCitation:
      "Brain Teaser Q146–147 & Michener MI905 Module 2 · CAMLPR 2025 DACUM Clinical Microbiology (SC)",
    difficulty: "applied",
  },
  {
    id: "rec-33",
    discipline: "microbiology",
    moduleId: "mb-2",
    dacumDomain: "SC",
    dacumCode: "MB-SC",
    stem: "A ward submits a single 24-hour urine jug collected from an inpatient with requisitions for BOTH 24-hour urine sodium and routine bacterial culture and sensitivity (C&S). How must the laboratory handle this request?",
    options: [
      "Process both 24-hour sodium and routine bacterial C&S from the jug",
      "Reject the specimen for bacterial C&S, but accept and forward it for 24-hour urine sodium testing",
      "Reject the specimen for both tests because all 24-hour urines are contaminated",
      "Centrifuge the 24-hour urine and plate only the sediment for C&S",
    ],
    correctIndex: 1,
    analogyRationale:
      "Urine is warm nutrient broth for bacteria! Over a 24-hour collection window—even refrigerated—contaminating skin/perineal flora multiply wildly and completely destroy quantitative colony counts, making a 24-hour jug totally unacceptable for C&S. However, sodium ions are chemically rock-stable across 24 hours, so you reject the C&S (requesting a fresh clean-catch midstream urine) while happily running the 24-hour sodium so the patient doesn't lose an entire day's collection.",
    distractorNotes: [
      "Rejecting the 24-hour urine for sodium wastes an entire day's timed collection unnecessarily because sodium remains stable.",
      "For the exact same bacterial-overgrowth reason, an unpreserved random urine sitting at room temperature for >2 hours (e.g., collected 15:00, received 19:00) must also be rejected for C&S and urinalysis.",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q17) & CSMLS Verified Recall Q61/Q73 · CAMLPR 2025 DACUM Clinical Microbiology (SC)",
    difficulty: "foundational",
  },
  {
    id: "rec-34",
    discipline: "microbiology",
    moduleId: "mb-3",
    dacumDomain: "PT",
    dacumCode: "MB-PT",
    stem: "While performing a slide catalase test using 3% hydrogen peroxide on pinpoint beta-hemolytic Gram-positive cocci picked carelessly from a 5% sheep blood agar plate, you observe immediate bubbling. What technical error most likely caused a false-positive result?",
    options: [
      "Accidentally scraping sheep red blood cells from the blood agar along with the colony",
      "Using 3% hydrogen peroxide instead of 30% hydrogen peroxide",
      "Performing the test on a glass microscope slide rather than a plastic tube",
      "Incubating the blood agar plate in 5% CO₂",
    ],
    correctIndex: 0,
    analogyRationale:
      "Red blood cells naturally carry their own catalase enzyme to protect hemoglobin from peroxide damage. If your loop gouges even a microscopic speck of sheep blood agar while picking tiny streptococcal colonies, the sheep RBCs fizz immediately on contact with 3% H₂O₂—tricking you into misidentifying a catalase-negative Streptococcus as a catalase-positive Staphylococcus! Always pick cleanly from the top of isolated colonies or subculture onto non-blood medium (e.g., TSA/BHI).",
    distractorNotes: [
      "3% H₂O₂ is the exact standard concentration for routine catalase testing (30% Superoxol is used only for specialized Neisseria/Mycobacteria tests).",
      "Positive/negative QC controls for catalase are Staphylococcus aureus (+) and Streptococcus/Enterococcus faecalis (−).",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q38/Q144), Brain Teaser Q100 & CLARK Recall Q140 · CAMLPR 2025 DACUM Clinical Microbiology (PT)",
    difficulty: "foundational",
  },
  {
    id: "rec-35",
    discipline: "microbiology",
    moduleId: "mb-3",
    dacumDomain: "EI",
    dacumCode: "MB-EI",
    stem: "Which antimicrobial disk is the CLSI-recommended phenotypic surrogate for detecting mecA-mediated methicillin resistance (MRSA) in Staphylococcus aureus?",
    options: [
      "Cefoxitin (30 µg disk)",
      "Penicillin (10 U disk)",
      "Vancomycin (30 µg disk)",
      "Clavulanic acid (10 µg disk)",
    ],
    correctIndex: 0,
    analogyRationale:
      "MRSA resistance comes from the mecA gene producing an altered penicillin-binding protein (PBP2a) that shrugs off almost all beta-lactams. Cefoxitin is a much stronger chemical 'wake-up call' (inducer) for the mecA gene than oxacillin and gives sharper, easier-to-read disk zones on plain Mueller-Hinton agar without needing extra NaCl or 24-hour incubation! A cefoxitin zone ≤21 mm for S. aureus predicts mecA-mediated MRSA.",
    distractorNotes: [
      "Penicillin detects narrow-spectrum beta-lactamase (blaZ), not PBP2a/mecA.",
      "Disk diffusion is NOT reliable for detecting vancomycin resistance (VISA/VRSA) in S. aureus—an MIC method is required.",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q1 & Q10) & CLSI M100 Standards · CAMLPR 2025 DACUM Clinical Microbiology (EI)",
    difficulty: "foundational",
  },
  {
    id: "rec-36",
    discipline: "microbiology",
    moduleId: "mb-3",
    dacumDomain: "EI",
    dacumCode: "MB-EI",
    stem: "A midstream urine culture from a sexually active 23-year-old woman grows >100 ×10⁶ CFU/L of opaque white Gram-positive cocci in clusters that are catalase-positive, tube coagulase-negative, and PYR-negative. Which test identifies the expected uropathogen, and which QC organisms validate it?",
    options: [
      "Optochin (5 µg) disk; QC with S. pneumoniae and S. mitis",
      "Bacitracin (0.04 U) disk; QC with S. pyogenes and S. agalactiae",
      "Novobiocin (5 µg) disk; QC with S. aureus (or S. epidermidis) susceptible and S. saprophyticus resistant",
      "ONPG broth; QC with E. coli and Shigella sonnei",
    ],
    correctIndex: 2,
    analogyRationale:
      "Picture novobiocin as a quick ID checkpoint for coagulase-negative staphylococci in young women's UTIs: Staphylococcus epidermidis (usually harmless skin flora) is novobiocin-SUSCEPTIBLE (≥16 mm), whereas Staphylococcus saprophyticus—a true primary urinary pathogen—wears built-in armor and is novobiocin-RESISTANT (≤15 mm)! Note why PYR-negative mattered too: Staphylococcus lugdunensis is PYR-positive and ornithine-positive (and behaves aggressively like S. aureus).",
    distractorNotes: [
      "Optochin differentiates S. pneumoniae from viridans streptococci, and bacitracin presumptively screens Group A Streptococcus—both are catalase-negative.",
      "ONPG tests late lactose fermentation (beta-galactosidase) in Gram-negative rods.",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q30), Exam question.docx & CSMLS Verified Recall Q150/Q190 · CAMLPR 2025 DACUM Clinical Microbiology (EI)",
    difficulty: "applied",
  },
  {
    id: "rec-37",
    discipline: "microbiology",
    moduleId: "mb-3",
    dacumDomain: "EI",
    dacumCode: "MB-EI",
    stem: "An adult's CSF grows alpha-hemolytic, mucoid, umbilicated ('checker-piece') colonies of Gram-positive lancet-shaped diplococci that are catalase-negative. The optochin disk shows a small 11 mm resistant zone, but the 10% sodium deoxycholate bile solubility test completely clears the suspension. What is the correct identification and required CSF penicillin susceptibility method?",
    options: [
      "Report as Viridans streptococci; no susceptibility testing needed",
      "Report as Streptococcus pneumoniae; determine penicillin MIC using E-test (gradient diffusion) or broth microdilution",
      "Repeat optochin on MacConkey agar; perform a 10 U penicillin disk diffusion test",
      "Report as Enterococcus faecalis; test with 6.5% NaCl broth",
    ],
    correctIndex: 1,
    analogyRationale:
      "Up to 5–10% of genuine Streptococcus pneumoniae isolates are optochin-resistant, so when colony morphology and lancet-shaped diplococci scream pneumococcus, bile solubility acts as the decisive tie-breaker—sodium deoxycholate activates pneumococcal autolysins and melts the cells into crystal-clear broth! For CSF meningitis isolates, you MUST determine the exact penicillin MIC (via gradient E-test or broth microdilution) because meningitis breakpoints (≤0.06 µg/mL) are far stricter than non-meningitis breakpoints and cannot be read reliably by routine disk diffusion alone.",
    distractorNotes: [
      "1 µg oxacillin disk (on MH with 5% sheep blood) is only a screening tool—if oxacillin is ≤19 mm or the isolate is from CSF, exact penicillin/ceftriaxone MICs are mandatory.",
      "Viridans streptococci are bile solubility NEGATIVE (broth remains turbid).",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q35) & Microbiology CSMLS 100 Q&A (OCR Q31–32, Q71, Q82) · CAMLPR 2025 DACUM Clinical Microbiology (EI)",
    difficulty: "case",
  },
  {
    id: "rec-38",
    discipline: "microbiology",
    moduleId: "mb-4",
    dacumDomain: "EI",
    dacumCode: "MB-EI",
    stem: "A newborn's CSF culture grows small, translucent colonies surrounded by a narrow zone of beta-hemolysis on sheep blood agar (resembling Group B Streptococcus). However, the Gram stain reveals short Gram-positive bacilli, the catalase test is positive, and a wet mount incubated at 22°C shows characteristic 'tumbling' end-over-end motility. What is the organism?",
    options: [
      "Streptococcus agalactiae (Group B Streptococcus)",
      "Corynebacterium diphtheriae",
      "Haemophilus influenzae",
      "Listeria monocytogenes",
    ],
    correctIndex: 3,
    analogyRationale:
      "Listeria monocytogenes is the famous 'body-double' of Group B Streptococcus (GBS) on sheep blood agar—both cause neonatal meningitis, both show narrow beta-hemolysis, both are hippurate-positive, and both are CAMP-positive (Listeria gives a block-shaped CAMP)! Three instant separators expose Listeria every time: it is a Gram-positive BACILLUS (not coccus), CATALASE-POSITIVE (bubbles!), and swims with tumbling/umbrella motility at room temperature (22–25°C) while slowing down at 37°C.",
    distractorNotes: [
      "Group B Streptococcus is a Gram-positive COCCUS, catalase-NEGATIVE, and non-motile.",
      "Corynebacterium spp. are non-motile and usually non-hemolytic; H. influenzae is a Gram-negative coccobacillus.",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q35, Q62, Q80, Q83) & BHAVAN Recall · CAMLPR 2025 DACUM Clinical Microbiology (EI)",
    difficulty: "case",
  },
  {
    id: "rec-39",
    discipline: "microbiology",
    moduleId: "mb-5",
    dacumDomain: "RC",
    dacumCode: "MB-RC",
    stem: "A blood culture isolate of Klebsiella pneumoniae (Order Enterobacterales) tests resistant to meropenem and ertapenem on automated susceptibility testing. Under 2026 Canadian microbiology and antimicrobial stewardship standards, which action is required?",
    options: [
      "Report as routine multidrug-resistant flora with no special notification",
      "Perform phenotypic/molecular carbapenemase confirmation, immediately alert clinician and IPAC for contact precautions, and refer the isolate to the provincial public health reference laboratory",
      "Ignore carbapenem resistance because Klebsiella species are intrinsically resistant to carbapenems",
      "Repeat susceptibility testing using a penicillin disk only",
    ],
    correctIndex: 1,
    analogyRationale:
      "Carbapenems (meropenem, imipenem, ertapenem) are the 'last-line fire extinguishers' for serious Gram-negative infections. Detecting a Carbapenemase-Producing Enterobacterales (CPE/CRE) is a hospital-wide five-alarm event because resistance plasmids (like KPC, NDM, OXA-48) jump rapidly between patients and species! Canadian labs immediately confirm carbapenemase production (e.g., mCIM/eCIM or multiplex PCR), notify the physician and Infection Prevention & Control (IPAC), and submit the isolate to the provincial public health reference laboratory.",
    distractorNotes: [
      "Klebsiella pneumoniae is intrinsically resistant to AMPICILLIN (not carbapenems!); carbapenem resistance is acquired and high-consequence.",
      "Releasing a CRE isolate without IPAC notification and reference-lab confirmation risks rapid nosocomial plasmid outbreaks.",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q4) & PHAC / CLSI M100 CPE Guidelines · CAMLPR 2025 DACUM Clinical Microbiology (RC)",
    is2026Update: true,
    canadaUpdateNote:
      "Older recalls use 'Enterobacteriaceae' for all enteric Gram-negative rods. Under 2026 taxonomy, the broader order is Enterobacterales (splitting Proteus/Morganella/Providencia into Morganellaceae and Yersinia into Yersiniaceae), and CPE/CRE carries mandatory Canadian IPAC and provincial reference lab surveillance.",
    difficulty: "case",
  },
  {
    id: "rec-40",
    discipline: "microbiology",
    moduleId: "mb-5",
    dacumDomain: "PT",
    dacumCode: "MB-PT",
    stem: "A 14-year-old presents with right-lower-quadrant abdominal pain mimicking appendicitis (pseudoappendicular syndrome). Stool culture grows clear non-lactose-fermenting colonies on MacConkey agar, TSI A/A (no H₂S), urease-positive, non-motile at 37°C, but motile at 22°C. Which selective medium and incubation temperature best recover this pathogen?",
    options: [
      "Cefsulodin-Irgasan-Novobiocin (CIN) agar incubated at 25–30°C (producing 'bull's-eye' colonies)",
      "Campy-BAP agar incubated at 42°C microaerophilically",
      "Thiosulfate-citrate-bile salts-sucrose (TCBS) agar incubated at 37°C",
      "Buffered charcoal yeast extract (BCYE) agar incubated in 5% CO₂",
    ],
    correctIndex: 0,
    analogyRationale:
      "Yersinia enterocolitica loves the cold—remember it as the 'chilly mimic'! It mimics appendicitis clinically, even grows in refrigerated 4°C RBC bags (causing fatal transfusion sepsis), and turns on its flagella to swim at 22–25°C while sitting still at 37°C! On CIN (Cefsulodin-Irgasan-Novobiocin) agar incubated at cooler mesophilic temperatures (25–30°C), mannitol fermentation paints its colony center deep red inside a clear halo—the classic red 'bull's-eye' target.",
    distractorNotes: [
      "42°C microaerophilic Campy agar recovers Campylobacter jejuni, not Yersinia.",
      "TCBS isolates Vibrio species; BCYE isolates Legionella pneumophila.",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q13 & Q43) & Brain Teaser Q99 · CAMLPR 2025 DACUM Clinical Microbiology (PT)",
    difficulty: "case",
  },
  {
    id: "rec-41",
    discipline: "microbiology",
    moduleId: "mb-7",
    dacumDomain: "ER",
    dacumCode: "MB-ER",
    stem: "After 24 hours of incubation, an anaerobic jar feels warm and shows fine moisture droplets inside the lid, yet the methylene blue redox indicator strip remains bright BLUE. What is the most likely equipment failure?",
    options: [
      "The palladium catalyst was completely omitted from the jar",
      "There is an air leak in the O-ring gasket or a hairline crack in the jar wall allowing oxygen re-entry",
      "The indicator strip turned blue because true anaerobiosis was achieved",
      "The incubator temperature was set to 35°C instead of 42°C",
    ],
    correctIndex: 1,
    analogyRationale:
      "Warmth and tiny water droplets prove the gas-pak reaction DID start (H₂ combined with O₂ on the catalyst to form H₂O and heat!). So why is the methylene blue strip still blue? Remember: 'Blue means Breathable (O₂ present); White means Without O₂ (Anaerobic)!' If oxygen is still sneaking in despite an active catalyst, the jar has a leaking gasket or a hairline crack—remove the faulty jar from service and re-incubate cultures in a verified intact anaerobic system.",
    distractorNotes: [
      "If the catalyst were missing or dead, no heat or condensation droplets would form.",
      "Methylene blue turns COLOURLESS/WHITE when truly anaerobic and stays BLUE when exposed to oxygen.",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q12, Q32, Q78) & Microbiology CSMLS 100 Q&A (OCR Q95) · CAMLPR 2025 DACUM Clinical Microbiology (ER)",
    difficulty: "applied",
  },
  {
    id: "rec-42",
    discipline: "microbiology",
    moduleId: "mb-10",
    dacumDomain: "ER",
    dacumCode: "MB-ER",
    stem: "In a modern Canadian microbiology laboratory using MALDI-TOF mass spectrometry (with α-cyano-4-hydroxycinnamic acid, CHCA, matrix) for rapid bacterial identification, which statement is INCORRECT?",
    options: [
      "It generates a species-specific mass spectrum primarily from abundant bacterial ribosomal proteins",
      "Spotting a pure, isolated single colony evenly on the target plate is critical for accurate spectra",
      "Overlaying the spot with CHCA matrix keeps all inoculated bacteria viable so the same spot can later be subcultured",
      "The dried spotted target with CHCA remains stable for several hours prior to laser analysis",
    ],
    correctIndex: 2,
    analogyRationale:
      "Think of MALDI-TOF as a 'molecular barcode scanner' that vaporizes a microbe's ribosomal proteins with a gentle laser pulse and weighs how fast each protein flies down a vacuum tube! The organic acid CHCA matrix dries in 3–5 minutes, absorbs laser energy so proteins ionize without shattering, and KILLS most vegetative bacteria right on the steel target—so you can NEVER subculture off a spotted target plate (and for high-risk organisms like Brucella, Burkholderia pseudomallei, or Mycobacterium, full tube inactivation inside a BSC is mandatory before touching the MALDI!).",
    distractorNotes: [
      "Mixed colonies on a single MALDI spot produce overlapping messy spectra and low-confidence scores—pure isolated colonies are essential.",
      "Because CHCA matrix kills vegetative bacteria (though NOT all spores or high-risk mycobacteria safely without extraction), subculturing must always be done from the original agar plate, never the target spot.",
    ],
    sourceCitation:
      "ML7111 June 2022 Recall & Michener MI905 Module 8 · CAMLPR 2025 DACUM Clinical Microbiology (ER)",
    is2026Update: true,
    canadaUpdateNote:
      "MALDI-TOF MS is now the frontline identification platform across Canadian hospital microbiology labs, replacing most manual API strips. CAMLPR 2025 DACUM tests both MALDI-TOF principles (ribosomal protein spectra, CHCA matrix) and biosafety precautions for Risk Group 3 agents.",
    difficulty: "applied",
  },
  {
    id: "rec-43",
    discipline: "microbiology",
    moduleId: "mb-9",
    dacumDomain: "QA",
    dacumCode: "MB-QA",
    stem: "You read a manual ampicillin broth microdilution susceptibility tray with the following results: Sterility control well = Growth; Growth control well = No growth; 1 µg/mL = Growth; 2 µg/mL = Growth; 4–32 µg/mL = No growth. What must you report?",
    options: [
      "Report MIC = 4 µg/mL (susceptible)",
      "Report MIC ≤ 4 µg/mL with a comment",
      "Report MIC = 2 µg/mL (susceptible)",
      "Do not report any patient MIC; the test is invalid because both the sterility and growth controls failed",
    ],
    correctIndex: 3,
    analogyRationale:
      "The growth control well (broth + bacteria, NO antibiotic) is your 'can this germ actually grow?' proof—if it shows NO growth, the organism died or wasn't inoculated properly. The sterility control well (broth ONLY, NO bacteria) is your 'was my broth clean?' proof—if it shows GROWTH, the tray is contaminated! When controls fail, the patient numbers (even clean-looking 4 µg/mL cutoffs) are meaningless illusions: invalidate the run, troubleshoot contamination/inoculation, and repeat.",
    distractorNotes: [
      "Even if only ONE control fails (sterility grows OR growth fails to grow), the entire microdilution panel is strictly invalid.",
      "Reporting MIC = 4 µg/mL or ≤4 µg/mL ignores contaminated broth and failed organism viability, risking lethal antibiotic mis-prescribing.",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q21) · CAMLPR 2025 DACUM Clinical Microbiology (QA)",
    difficulty: "foundational",
  },
  {
    id: "rec-44",
    discipline: "microbiology",
    moduleId: "mb-1",
    dacumDomain: "SF",
    dacumCode: "MB-SF",
    stem: "A technologist accidentally spills 5 mL of a patient's blood culture broth onto a stainless-steel microbiology bench. After putting on appropriate PPE, what is the correct immediate clean-up sequence?",
    options: [
      "Pour undiluted household bleach directly into the puddle so it splashes across the entire bench",
      "Wipe the spill dry with bare hands using cotton wool, then spray with 50% alcohol",
      "Leave the spill to air-dry overnight because bloodborne viruses die rapidly on steel",
      "Cover and absorb the liquid first with paper towels, then apply freshly prepared 1:10 household bleach (~0.5% sodium hypochlorite) for the required contact time",
    ],
    correctIndex: 3,
    analogyRationale:
      "Two practical bench physics rules govern every bio-spill: first, pouring liquid bleach straight into a puddle creates infectious aerosol splashes; second, heavy organic protein (blood) rapidly INACTIVATES chlorine! Covering and absorbing the bulk liquid with paper towels first prevents splashing and removes organic load so freshly diluted 1:10 bleach (~5,000 ppm / 0.5% NaOCl, or an approved hospital-grade disinfectant) can thoroughly kill bloodborne pathogens (HBV, HCV, HIV) during contact time.",
    distractorNotes: [
      "Undiluted bleach is unnecessarily corrosive and produces toxic chlorine fumes; diluted bleach must be prepared fresh (or per stability validation) because sodium hypochlorite degrades over time.",
      "Hepatitis B virus (HBV) can survive in dried blood on surfaces for at least 7 days!",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q63), Brain Teaser Q30/Q32 & NAIT Recall Q7/Q16 · CAMLPR 2025 DACUM Clinical Microbiology (SF)",
    difficulty: "foundational",
  },
  {
    id: "rec-45",
    discipline: "microbiology",
    moduleId: "mb-1",
    dacumDomain: "PR",
    dacumCode: "MB-PR",
    stem: "Which of the following actions constitutes a clear violation of the Canadian Medical Laboratory Technologist (MLT) Code of Professional Ethics?",
    options: [
      "Refusing to perform a specialized molecular procedure for which the technologist has not been trained or deemed competent",
      "Refusing to disclose an adult patient's HIV status to their worried parent over the phone",
      "Stepping back from an actively combative outpatient to ensure a safe exit before proceeding",
      "Refusing to collect or process a blood specimen solely because the patient is HIV-positive",
    ],
    correctIndex: 3,
    analogyRationale:
      "Canadian MLT ethics rest on non-discriminatory patient care protected by Routine Practices (treating EVERY blood and body fluid as potentially infectious). Refusing to care for a patient solely because of their HIV status is unethical discrimination! By contrast, declining untrained procedures protects patient safety, refusing disclosure to unauthorized relatives protects confidentiality, and maintaining an unobstructed exit around a combative patient protects personal safety.",
    distractorNotes: [
      "Declining untrained procedures protects patient safety and upholds competence standards, and declining disclosure to unauthorized relatives upholds Canadian privacy law.",
      "Maintaining a clear exit around a physically combative outpatient is proper personal-safety de-escalation, not an ethical violation.",
    ],
    sourceCitation:
      "CSMLS Verified Recall (Exam question.docx & Q112) & CAMLPR 2025 DACUM Clinical Microbiology (PR)",
    difficulty: "applied",
  },

  // =========================================================================
  // TRANSFUSION MEDICINE (rec-46 to rec-60)
  // =========================================================================
  {
    id: "rec-46",
    discipline: "transfusion",
    moduleId: "tm-2",
    dacumDomain: "EI",
    dacumCode: "TM-EI",
    stem: "Routine ABO typing yields the following reactions: Forward — Anti-A = 3+, Anti-B = 0, Anti-A₁ lectin (Dolichos biflorus) = 0; Reverse — A₁ cells = 2+, A₂ cells = 0, B cells = 4+, O cells = 0. What is the patient's ABO subgroup and discrepancy explanation?",
    options: [
      "Group A₁ with an unexpected cold autoantibody",
      "Group A₂ with anti-A₁ in the plasma",
      "Group O with acquired A antigen",
      "Group A₂B with missing anti-B",
    ],
    correctIndex: 1,
    analogyRationale:
      "Dolichos biflorus lectin is a precision flashlight that lights up ONLY A₁ cells—so a negative (0) lectin test on Group A cells proves the patient is subgroup A₂! Roughly 1–8% of A₂ individuals (and 22–35% of A₂B individuals) make anti-A₁, which agglutinates reagent A₁ cells (2+) while leaving A₂ cells completely untouched (0). If the anti-A₁ reacts only at room temperature and not at 37°C, it is clinically insignificant; if reactive at 37°C, transfuse A₂ or Group O compatible RBCs.",
    distractorNotes: [
      "A cold autoantibody (like anti-I) would typically also agglutinate A₂ cells, O cells, and the autocontrol.",
      "Group A₂B would react positively with Anti-B in the forward group and negatively with B cells in the reverse group.",
    ],
    sourceCitation:
      "Transfusion CSMLS 100 Q&A (OCR Q20), ML7111 June 2022 & Brain Teaser Q278 · CAMLPR 2025 DACUM Transfusion Medicine (EI)",
    difficulty: "applied",
  },
  {
    id: "rec-47",
    discipline: "transfusion",
    moduleId: "tm-2",
    dacumDomain: "EI",
    dacumCode: "TM-EI",
    stem: "A 68-year-old man historically typed as Group A develops an obstructed colon and Gram-negative bacteremia with Proteus vulgaris. Today's forward ABO typing shows Anti-A = 4+ and Anti-B = 1+ (weak), while reverse typing shows A₁ cells = 0 and B cells = 4+ (autocontrol = 0). What causes this discrepancy, and what RBC type should he receive?",
    options: [
      "Acquired B phenotype caused by bacterial deacetylase modifying A₁ sugars; transfuse Group A (or Group O) RBCs",
      "Mixed-field chimerism; transfuse Group AB RBCs immediately",
      "Subgroup B₃; transfuse Group B RBCs",
      "Rouleaux; transfuse Group AB RBCs after saline replacement",
    ],
    correctIndex: 0,
    analogyRationale:
      "Picture the A antigen sugar (N-acetylgalactosamine) wearing a tiny acetyl-group hat. During bowel obstruction or colon cancer with Gram-negative bacteria (E. coli O86, Proteus vulgaris), bacterial deacetylase enzymes snip that acetyl hat off—turning the sugar into galactosamine, which closely mimics the B antigen (galactose)! Some anti-B reagents mistake it for weak B (1+), yet the patient STILL has his own potent anti-B (4+ with B cells). He is genetically Group A—never give him Group B or AB RBCs; transfuse Group A (or O) RBCs!",
    distractorNotes: [
      "Giving Group B or AB RBCs to an Acquired-B Group A patient triggers a fatal acute hemolytic transfusion reaction from his natural anti-B!",
      "Modern monoclonal anti-B reagents formulated at pH 6.0 minimize Acquired-B cross-reactivity, but the classic clinical mechanism remains high-yield on CAMLPR.",
    ],
    sourceCitation:
      "Transfusion CSMLS 100 Q&A (OCR Q93) & Harmening Modern Blood Banking 6th Ed. · CAMLPR 2025 DACUM Transfusion Medicine (EI)",
    difficulty: "case",
  },
  {
    id: "rec-48",
    discipline: "transfusion",
    moduleId: "tm-2",
    dacumDomain: "EI",
    dacumCode: "TM-EI",
    stem: "A preoperative patient forward-types as Group O (Anti-A = 0, Anti-B = 0), yet their plasma reacts 4+ at immediate spin AND 37°C/AHG with A₁ cells, B cells, AND all three Group O screening cells (autocontrol = 0). Testing the patient's RBCs with Ulex europaeus (anti-H) lectin shows 0 reactivity. What is the patient's phenotype and ONLY safe donor RBC source?",
    options: [
      "Normal Group O with anti-I; transfuse prewarmed Group O RBCs",
      "Bombay phenotype (Oₕ, genotype hh); transfuse ONLY rare Oₕ (Bombay) or autologous RBCs",
      "Para-Bombay with weak A; transfuse Group A₂ RBCs",
      "Group O with warm autoantibody; transfuse least-incompatible Group O RBCs",
    ],
    correctIndex: 1,
    analogyRationale:
      "Think of the H antigen as the concrete foundation upon which A and B transferases build A and B houses—and normal Group O RBCs have the MOST exposed H foundation of all! A rare Bombay (hh) individual cannot build the H foundation at all (Ulex europaeus = 0), so their immune system makes potent, complement-binding IgM/IgG anti-H that violently hemolyzes ALL normal A, B, AB, and even Group O donor blood! Only autologous blood or rare registry Oₕ (Bombay) donor RBCs (via Canadian Blood Services Rare Blood Program) are safe.",
    distractorNotes: [
      "Giving 'universal donor' Group O RBCs to a Bombay patient causes catastrophic intravascular hemolysis because Group O cells carry the highest H-antigen density!",
      "An autoantibody (anti-I or warm auto) would yield a POSITIVE autocontrol, whereas here autocontrol is 0.",
    ],
    sourceCitation:
      "Transfusion CSMLS 100 Q&A (OCR Q60), NCBI Blood Groups (Hh System) & Exam question.docx · CAMLPR 2025 DACUM Transfusion Medicine (EI)",
    difficulty: "case",
  },
  {
    id: "rec-49",
    discipline: "transfusion",
    moduleId: "tm-3",
    dacumDomain: "PT",
    dacumCode: "TM-PT",
    stem: "A cord blood specimen from a jaundiced newborn is washed three times in saline. Forward ABO types as Group O, immediate-spin Anti-D is 0, and the Direct Antiglobulin Test (DAT) is 3+ positive with anti-IgG. What is the correct interpretation of the infant's RhD status?",
    options: [
      "Report the newborn immediately as RhD-negative because immediate-spin Anti-D was 0",
      "Proceed directly to routine weak D testing at the AHG phase to confirm RhD status",
      "Report the newborn as RhD-positive automatically because the DAT is 3+",
      "RhD type cannot be determined by routine weak D testing because the 3+ DAT causes false-positive AHG reactivity (and blocked D sites may cause false-negative IS Anti-D)",
    ],
    correctIndex: 3,
    analogyRationale:
      "Two classic newborn traps collide here! First, massive maternal IgG anti-D can coat every D site on the baby's red cells so completely ('blocked D') that reagent IgM anti-D can't squeeze in, making IS anti-D falsely 0. Second, you CANNOT run a tube weak D test (which ends with AHG) when the DAT is already 3+ positive—AHG will clump those maternal IgG-coated cells even if the baby were truly D-negative with anti-K! You must resolve via elution/gentle heat or chloroquine/EDTA-glycine dissociation (or molecular RHD testing) before assigning RhD.",
    distractorNotes: [
      "Calling the baby RhD-negative could mistakenly deny the mother RhIG or mask severe RhD HDFN.",
      "A positive DAT could be caused by anti-A, anti-B, anti-K, or anti-c—never assume DAT 3+ automatically proves RhD-positive!",
    ],
    sourceCitation:
      "Transfusion CSMLS 100 Q&A (OCR Q19 & Q91) · CAMLPR 2025 DACUM Transfusion Medicine (PT)",
    difficulty: "case",
  },
  {
    id: "rec-50",
    discipline: "transfusion",
    moduleId: "tm-3",
    dacumDomain: "PT",
    dacumCode: "TM-PT",
    stem: "An RhD-negative mother (negative antibody screen) delivers an RhD-positive baby. The qualitative rosette screen is positive, and a quantitative Kleihauer-Betke acid-elution stain reports 1.5% fetal cells in the maternal circulation. Using the Canadian standard 300 µg (1500 IU) RhIG vial (covering 30 mL fetal whole blood), how many vials of RhIG should be administered within 72 hours?",
    options: [
      "1 vial (300 µg)",
      "2 vials (600 µg)",
      "3 vials (900 µg)",
      "4 vials (1,200 µg)",
    ],
    correctIndex: 3,
    analogyRationale:
      "Do this Canadian exam math in three crisp steps: (1) Fetal whole blood bleed = % fetal cells × 50 = 1.5 × 50 = 75 mL of fetal whole blood (assuming 5,000 mL maternal blood volume). (2) Divide by 30 mL per standard 300 µg RhIG vial → 75 ÷ 30 = 2.5 vials. (3) Apply the universal rounding safety rule: if the decimal is <0.5, round DOWN and add 1; if the decimal is ≥0.5, round UP and add 1! Since 2.5 has decimal 0.5 (≥0.5), round up to 3 + add 1 safety margin vial = 4 vials (1,200 µg) within 72 hours!",
    distractorNotes: [
      "3 vials forgets the mandatory +1 safety vial (or wrongly rounds 2.5 down to 2 + 1).",
      "Remember the two-step workflow too: Rosette test is the qualitative SCREEN; Kleihauer-Betke (or flow cytometry anti-HbF) is the quantitative CALCULATION.",
    ],
    sourceCitation:
      "ML7111 Sept 2016 Q4 & Transfusion CSMLS 100 Q&A (OCR Q10, Q26, Q33, Q76, Q89) · CAMLPR 2025 DACUM Transfusion Medicine (PT)",
    difficulty: "applied",
  },
  {
    id: "rec-51",
    discipline: "transfusion",
    moduleId: "tm-5",
    dacumDomain: "PT",
    dacumCode: "TM-PT",
    stem: "A patient requiring 3 units of RBCs has both anti-K and anti-Fyᵃ identified in their plasma. In the Canadian donor pool, 91% of donors are K-negative and 34% of donors are Fy(a−). Approximately what percentage of random ABO-compatible donor units will be antigen-negative for both antigens, and roughly how many units must be screened to find 3 compatible units?",
    options: [
      "31% compatible; screen approximately 10 units",
      "62% compatible; screen approximately 5 units",
      "6% compatible; screen approximately 50 units",
      "12% compatible; screen approximately 25 units",
    ],
    correctIndex: 0,
    analogyRationale:
      "Finding a donor who lacks TWO independent antigens is like rolling two dice and needing both to land your way—you MULTIPLY the antigen-negative probabilities together! Compatible fraction = 0.91 (K−) × 0.34 (Fy[a−]) = 0.3094 ≈ 31% (about 1 in 3 units). To find 3 compatible units, divide 3 by 0.31 = 9.7 → screen approximately 10 random ABO-compatible donor units.",
    distractorNotes: [
      "Adding or averaging 91% and 34% gives 62%—never add independent antigen frequencies!",
      "Multiplying the antigen-POSITIVE frequencies (0.09 × 0.66 = 6%) calculates the worst-case incompatible units instead of compatible ones.",
    ],
    sourceCitation:
      "CSMLS Verified Recall (Exam question.docx) & Harmening Modern Blood Banking 6th Ed. · CAMLPR 2025 DACUM Transfusion Medicine (PT)",
    difficulty: "applied",
  },
  {
    id: "rec-52",
    discipline: "transfusion",
    moduleId: "tm-4",
    dacumDomain: "EI",
    dacumCode: "TM-EI",
    stem: "During a complex antibody panel workup, the technologist treats reagent panel cells with the proteolytic enzyme ficin. Reactions with all cells disappear completely after enzyme treatment, whereas untreated IAT reactions were 2+. Which antibody specificity is most likely present?",
    options: [
      "Anti-C",
      "Anti-Jkᵃ",
      "Anti-Fyᵃ",
      "Anti-e",
    ],
    correctIndex: 2,
    analogyRationale:
      "Picture proteolytic enzymes (ficin, papain) like a barber giving red blood cells a buzz-cut! Antigens sitting up on long, exposed protein stalks—remember the classic memory hook 'Duffy and MNS get cut by the barber (Fyᵃ, Fyᵇ, M, N, S)'—get snipped right off so their antibodies can no longer bind (reactions vanish!). Meanwhile, deep-set antigens like Rh (D, C, E, c, e) and Kidd (Jkᵃ, Jkᵇ) get uncovered when surrounding sialic acid is trimmed away, making their reactions STRONGER (enhanced)!",
    distractorNotes: [
      "Anti-C, Anti-e (Rh system), and Anti-Jkᵃ (Kidd system) are all ENHANCED by ficin/papain, not destroyed.",
      "Note: Kell (K/k) antigens are generally unaffected by ficin/papain, though they are destroyed by sulfhydryl reagents (DTT/AET).",
    ],
    sourceCitation:
      "Transfusion CSMLS 100 Q&A (OCR Q35) & Kanee Oct 2020 Recall Q118 · CAMLPR 2025 DACUM Transfusion Medicine (EI)",
    difficulty: "foundational",
  },
  {
    id: "rec-53",
    discipline: "transfusion",
    moduleId: "tm-5",
    dacumDomain: "QA",
    dacumCode: "TM-QA",
    stem: "An antibody identification panel confirms the presence of anti-C in a patient's plasma, but anti-Fyᵃ has not yet been excluded. Which selected reagent red blood cell phenotype should be chosen to rigorously rule out anti-Fyᵃ?",
    options: [
      "C+, Fy(a+b−)",
      "C−, Fy(a+b+)",
      "C−, Fy(a+b−)",
      "C−, Fy(a−b+)",
    ],
    correctIndex: 2,
    analogyRationale:
      "To rule out a sneaky second antibody (anti-Fyᵃ) while anti-C is already roaring in the plasma, you need a clean testing stage with two ironclad rules: (1) The cell MUST be C-negative (so anti-C stays completely quiet and doesn't mask a negative result!), and (2) the cell MUST carry a DOUBLE DOSE—homozygous Fy(a+b−)—because Duffy shows dosage, and a weak anti-Fyᵃ could easily hide from a single-dose heterozygous Fy(a+b+) cell! Notice the smart contrast: use HETEROZYGOUS cells for reagent antisera QC, and HOMOZYGOUS cells to rule out patient antibodies!",
    distractorNotes: [
      "A C+ cell will react positively with the patient's known anti-C, making it impossible to rule out anti-Fyᵃ.",
      "A Fy(a−b+) cell lacks Fyᵃ completely and therefore cannot test whether anti-Fyᵃ is present.",
    ],
    sourceCitation:
      "Transfusion CSMLS 100 Q&A (OCR Q31, Q85, Q98) & CSMLS Verified Recall Q49 · CAMLPR 2025 DACUM Transfusion Medicine (QA)",
    difficulty: "applied",
  },
  {
    id: "rec-54",
    discipline: "transfusion",
    moduleId: "tm-5",
    dacumDomain: "EI",
    dacumCode: "TM-EI",
    stem: "A patient with warm autoimmune hemolytic anemia (WAIHA) has a 3+ positive DAT (anti-IgG) and a pan-reactive acid eluate, yet their plasma antibody screen is unexpectedly negative (0). What explains the negative antibody screen, and what is the primary goal of adsorption studies when warm autoantibody IS present in plasma?",
    options: [
      "All circulating warm autoantibody is bound to the patient's own RBCs in vivo; adsorption removes autoantibody from plasma to detect hidden clinically significant alloantibodies",
      "The patient has no autoantibody; adsorption removes patient RBCs to isolate complement",
      "Reagent screening cells lacked Rh antigens; adsorption identifies the autoantibody specificity for matching",
      "Polyspecific AHG failed; adsorption neutralizes Lewis antibodies in saliva",
    ],
    correctIndex: 0,
    analogyRationale:
      "Imagine warm autoantibody as rain falling on a dry sponge (the patient's huge mass of red cells): if the patient's RBCs soak up every single drop of warm autoantibody in vivo, the DAT lights up 3+ and the eluate reacts with everything, while zero free autoantibody spills into the plasma—giving a negative screen! When extra autoantibody DOES spill into plasma (masking the entire panel 2+ everywhere), the critical goal of autoadsorption (if not transfused in 3 months) or alloadsorption (if recently transfused) is to pull the noisy autoantibody out so you can spot dangerous underlying ALLOANTIBODIES (like anti-K or anti-E) hiding underneath.",
    distractorNotes: [
      "You rarely try to match blood to a broad warm autoantibody's specificity; finding and respecting underlying alloantibodies prevents severe hemolytic transfusion reactions.",
      "Saline saliva neutralization removes Lewis/Chido/Rodgers antibodies, not warm IgG autoantibodies.",
    ],
    sourceCitation:
      "Transfusion CSMLS 100 Q&A (OCR Q27, Q44, Q65–66) · CAMLPR 2025 DACUM Transfusion Medicine (EI)",
    difficulty: "case",
  },
  {
    id: "rec-55",
    discipline: "transfusion",
    moduleId: "tm-4",
    dacumDomain: "SC",
    dacumCode: "TM-SC",
    stem: "A patient develops anti-E and anti-K and you wish to determine their extended red blood cell antigen phenotype (e.g., C, c, Fyᵃ, Jkᵃ) to select matched donor blood. Review of records shows the patient received 2 units of packed RBCs 6 weeks ago. How must you proceed?",
    options: [
      "Perform standard tube serologic antigen phenotyping immediately on the EDTA specimen",
      "Wash the RBCs six times in saline to remove donor red cells, then phenotype",
      "Do not perform routine serologic RBC phenotyping (invalid within 3 months of transfusion due to circulating donor RBCs); refer for molecular RBC genotyping instead",
      "Perform an elution on the patient's RBCs and phenotype the eluate",
    ],
    correctIndex: 2,
    analogyRationale:
      "Transfused donor red cells live in circulation for up to 100–120 days (~3 months). Running standard antisera phenotyping on a patient transfused 6 weeks ago is like testing a bucket containing mixed blue and yellow marbles—if the donor cells are Jk(a+) and the patient is Jk(a−), you get a mixed-field false positive! Never trust routine serologic RBC phenotyping within 3 months of transfusion; modern Canadian reference labs (CBS/Héma-Québec) extract DNA from the patient's own WBCs for accurate molecular red-cell genotyping.",
    distractorNotes: [
      "Saline washing removes plasma proteins, never intact donor red blood cells.",
      "An eluate contains antibodies stripped off RBCs, not red cell antigens for phenotyping.",
    ],
    sourceCitation:
      "Transfusion CSMLS 100 Q&A (OCR Q36) & Kanee Oct 2020 Recall (OCR Q169) · CAMLPR 2025 DACUM Transfusion Medicine (SC)",
    difficulty: "applied",
  },
  {
    id: "rec-56",
    discipline: "transfusion",
    moduleId: "tm-7",
    dacumDomain: "EI",
    dacumCode: "TM-EI",
    stem: "Which of the following blood component transfusions carries the highest risk of causing a severe acute hemolytic transfusion reaction due to ABO incompatibility?",
    options: [
      "Group O RhD-negative packed RBCs transfused to a Group AB RhD-positive trauma patient",
      "Group AB frozen plasma transfused to a Group O RhD-negative patient",
      "Group O plasma transfused to a Group A RhD-negative patient",
      "Group A RhD-negative RBCs transfused to a Group AB RhD-negative patient",
    ],
    correctIndex: 2,
    analogyRationale:
      "Remember the golden flip-flop between RBCs and Plasma! For RBCs, you worry about the DONOR'S antigens meeting the RECIPIENT'S antibodies (so Group O RBCs = universal emergency RBC donor). For PLASMA, you flip it completely—you worry about the DONOR'S antibodies meeting the RECIPIENT'S red cells! Group O plasma is packed with potent anti-A, anti-B, and anti-A,B, so pouring Group O plasma into a Group A recipient attacks the patient's own Group A red cells and triggers severe hemolysis! Group AB plasma (zero anti-A/anti-B) is the universal plasma donor.",
    distractorNotes: [
      "Group O RBCs lack A and B antigens (safe for AB recipients), and Group A RBCs are compatible with AB recipients who lack both anti-A and anti-B.",
      "Group AB plasma contains neither anti-A nor anti-B, making it the universal plasma donor safe for Group O recipients.",
    ],
    sourceCitation:
      "CSMLS Verified Recall Q62 & Transfusion CSMLS 100 Q&A (OCR Q14) · CAMLPR 2025 DACUM Transfusion Medicine (EI)",
    difficulty: "applied",
  },
  {
    id: "rec-57",
    discipline: "transfusion",
    moduleId: "tm-7",
    dacumDomain: "ER",
    dacumCode: "TM-ER",
    stem: "Once frozen cryoprecipitate (pooled/open system) is thawed for a patient with severe hypofibrinogenemia (fibrinogen 0.6 g/L), how must it be stored until infusion, what is its expiry, and which disorder is NOT an indication for cryoprecipitate?",
    options: [
      "Store at 1–6°C; expires in 24 hours; not indicated for hypofibrinogenemia",
      "Store at 20–24°C (never refrigerate); infuse within 4 hours; NOT indicated for immune thrombocytopenia (ITP)",
      "Store at 37°C water bath; expires in 5 days; not indicated for Factor XIII deficiency",
      "Refreeze within 2 hours if unused; expires in 1 year; not indicated for DIC",
    ],
    correctIndex: 1,
    analogyRationale:
      "Look right at its name: CRYO-precipitate—it is literally the cold-insoluble protein pellet (fibrinogen, Factor VIII, vWF, Factor XIII) harvested by freezing and slowly thawing plasma at 1–6°C! If you put thawed cryoprecipitate back into a 1–6°C fridge, the fibrinogen solidifies right back into useless sludge! Keep thawed cryoprecipitate at room temperature (20–24°C) and infuse within 4 hours (open/pooled; up to 6 h closed single unit). And because it contains zero platelets, it has no role in treating ITP.",
    distractorNotes: [
      "Thawed standard Frozen Plasma (FP) CAN be stored at 1–6°C for up to 5 days in Canada—never confuse FP storage (1–6°C) with thawed cryoprecipitate (20–24°C)!",
      "Refreezing thawed cryoprecipitate is prohibited, and keeping thawed product in a 37°C water bath rapidly destroys labile factors and promotes bacterial growth.",
    ],
    sourceCitation:
      "Brain Teaser Q177 & Q180, CLARK Recall Q281 & CBS 2026 Clinical Guide to Transfusion · CAMLPR 2025 DACUM Transfusion Medicine (ER)",
    is2026Update: true,
    canadaUpdateNote:
      "In 2026 Canada, purified pathogen-inactivated fibrinogen concentrate (e.g., RiaSTAP/Fibryga) has largely replaced cryoprecipitate for routine fibrinogen replacement (and recombinant/virally inactivated vWF/FVIII concentrates replace cryo for Hemophilia A and vWD), though thawed cryoprecipitate rules (20–24°C, 4 h expiry) remain actively tested.",
    difficulty: "applied",
  },
  {
    id: "rec-58",
    discipline: "transfusion",
    moduleId: "tm-8",
    dacumDomain: "SF",
    dacumCode: "TM-SF",
    stem: "Which psychrophilic Gram-negative bacterium thrives at refrigerator temperatures (1–6°C) inside stored red blood cell units to cause fatal transfusion-transmitted endotoxic shock, and what post-issue infusion time limit helps prevent bacterial overgrowth?",
    options: [
      "Staphylococcus epidermidis; complete transfusion within 8 hours",
      "Clostridium perfringens; warm all RBC units to 37°C prior to routine infusion",
      "Streptococcus pyogenes; add antibiotics directly to the RBC unit",
      "Yersinia enterocolitica; complete transfusion within 4 hours of issue/removal from controlled storage",
    ],
    correctIndex: 3,
    analogyRationale:
      "Most bacteria freeze into slow-motion at 1–6°C, which keeps RBC units safe—except cold-loving (psychrophilic) Yersinia enterocolitica (along with Pseudomonas fluorescens and Serratia liquefaciens), which happily feeds on RBC iron and dextrose in the fridge and releases lethal endotoxin! Visually inspect every unit for purple-black discoloration, clots, or hemolysis (pink-brown plasma) before issue, and enforce Canada's strict 4-hour maximum infusion limit once a unit leaves temperature-controlled storage.",
    distractorNotes: [
      "Staphylococcus epidermidis and Bacillus cereus are classic contaminants of room-temperature PLATELETS (20–24°C), whereas Yersinia enterocolitica is the hallmark cold-stored RBC sepsis organism.",
      "Never add medications/antibiotics directly into a blood bag, and never warm routine RBCs unless clinically indicated (e.g., massive rapid transfusion or potent cold agglutinins) using an approved blood warmer.",
    ],
    sourceCitation:
      "Transfusion CSMLS 100 Q&A (OCR Q94 & Q97) & Brain Teaser Q315 · CAMLPR 2025 DACUM Transfusion Medicine (SF)",
    difficulty: "foundational",
  },
  {
    id: "rec-59",
    discipline: "transfusion",
    moduleId: "tm-6",
    dacumDomain: "RC",
    dacumCode: "TM-RC",
    stem: "A 52-year-old male trauma patient arrives in massive hemorrhagic shock before a blood sample can be typed, and the blood bank's Group O RhD-negative inventory is critically low (only 2 units remain). What is the proper emergency-release protocol?",
    options: [
      "Refuse to release any RBCs until a full 45-minute antibody screen and AHG crossmatch are finished",
      "Obtain signed physician emergency-release authorization, issue uncrossmatched Group O RBCs (Group O RhD-positive is acceptable for a male when O− is scarce), affix emergency-release tags, and retain donor segments for immediate retroactive testing once the patient sample arrives",
      "Issue Group AB RhD-positive RBCs because AB is the universal donor for all components",
      "Have the technologist sign the emergency authorization form and discard the donor segments",
    ],
    correctIndex: 1,
    analogyRationale:
      "In massive bleeding, waiting for a crossmatch can cost a life—so Canadian transfusion medicine follows clear emergency-release rules! The physician (never the MLT) signs emergency authorization, the lab issues uncrossmatched Group O RBCs clearly tagged 'Uncrossmatched / Emergency Release,' and donor segments stay in the blood bank so ABO/Rh typing, antibody screening, and retroactive crossmatching finish the moment a patient tube arrives. When O-negative stock is critically low, males and females beyond childbearing potential may safely receive Group O RhD-positive RBCs to preserve precious O-negative units for females of childbearing potential and neonates.",
    distractorNotes: [
      "Group AB is the universal PLASMA donor, NEVER the universal RBC donor!",
      "Never discard donor segments—if the retroactive crossmatch later proves incompatible, you must immediately notify the clinician.",
    ],
    sourceCitation:
      "Transfusion CSMLS 100 Q&A (OCR Q6, Q28, Q52, Q83) & CBS Emergency Release Standards · CAMLPR 2025 DACUM Transfusion Medicine (RC)",
    difficulty: "case",
  },
  {
    id: "rec-60",
    discipline: "transfusion",
    moduleId: "tm-8",
    dacumDomain: "PR",
    dacumCode: "TM-PR",
    stem: "In Canada (outside Quebec), which organization operates the national blood supply under Health Canada regulation, and what mandatory investigation is initiated if a transfusion recipient later develops a suspected transfusion-transmitted viral infection (e.g., Hepatitis C or HIV)?",
    options: [
      "Canadian Red Cross; file an internal shift note only",
      "U.S. Food and Drug Administration (FDA); quarantine the hospital's analyzers",
      "Canadian Blood Services (CBS; Héma-Québec in Quebec); initiate a formal transfusion-transmitted infection traceback/donor look-back and national hemovigilance (TTISS) report",
      "Provincial Medical Association; perform an antibody screen on the recipient's family members",
    ],
    correctIndex: 2,
    analogyRationale:
      "Following the Krever Inquiry in 1998, Canada replaced the Red Cross blood program with two dedicated, strictly regulated blood operators—Canadian Blood Services (CBS) across Canada and Héma-Québec in Quebec—regulated federally by Health Canada under the Blood Regulations. Whenever a recipient is diagnosed with a potential transfusion-transmitted infection (or a repeat donor later seroconverts), the blood service and hospital run a rigorous traceback / donor look-back (checking every linked component and notifying other recipients) and report through Canada's Transfusion Transmitted Injuries Surveillance System (TTISS).",
    distractorNotes: [
      "The Canadian Red Cross has not operated Canada's blood supply since 1998, and the US FDA has no jurisdiction over Canadian blood services.",
      "Filing only an internal shift note or testing family members fails to identify infected co-components or trigger mandatory national hemovigilance.",
    ],
    sourceCitation:
      "Transfusion CSMLS 100 Q&A (OCR Q79 & Q95) & Health Canada Blood Regulations / TTISS · CAMLPR 2025 DACUM Transfusion Medicine (PR)",
    is2026Update: true,
    canadaUpdateNote:
      "Many legacy exam banks contain US FDA or pre-1998 Red Cross references. In 2026 Canada, blood collection and donor look-back/traceback are managed by Canadian Blood Services (CBS) and Héma-Québec under Health Canada oversight and PHAC's national TTISS hemovigilance network.",
    difficulty: "foundational",
  },
];
