import type { Question } from "@/types/portal";

/**
 * Day 1 Calibrated Diagnostic Baseline — 40 Questions
 * Balance: 10 Clinical Chemistry · 10 Hematology · 10 Clinical Microbiology · 10 Transfusion Medicine
 * Domain Balance: Exactly 5 questions per CAMLPR 2025 DACUM Domain (SC, PT, EI, RC, ER, SF, PR, QA)
 * Standards: 100% Canadian SI Units · Zero Histotechnology · 2026 Canada Clinical Updates
 */
export const DIAGNOSTIC_QUESTIONS: Question[] = [
  // =========================================================================
  // CLINICAL CHEMISTRY (diag-01 to diag-10)
  // Domains: SC(1), SF(1), QA(2), ER(2), PT(1), EI(1), RC(1), PR(1)
  // =========================================================================
  {
    id: "diag-01",
    discipline: "chemistry",
    moduleId: "cc-1",
    dacumDomain: "SC",
    dacumCode: "CC-SC",
    stem: "An asymptomatic outpatient's serum separator tube (SST) yields a potassium of 8.9 mmol/L and a total calcium of 1.08 mmol/L, with no visible hemolysis. Reviewing the collection, you learn the phlebotomist drew the lavender-top tube before the SST. What is the most likely explanation and required action?",
    options: [
      "True critical hyperkalemia and hypocalcemia; telephone the ordering physician immediately",
      "K2EDTA carryover from incorrect order of draw; reject the SST and request recollection",
      "Fist pumping during venipuncture; repeat potassium only on the same SST",
      "Delayed centrifugation causing glycolysis; dilute the serum 1:2 and re-analyze",
    ],
    correctIndex: 1,
    analogyRationale:
      "Think of K2EDTA like a tiny magnet loaded with potassium that aggressively grabs calcium ions. If a lavender EDTA tube is drawn before a serum tube, even a microscopic drop transferred on the needle sleeve dumps extra potassium into the SST while chelating calcium into an unmeasurable grip—producing an impossible 'sky-high K⁺, rock-bottom Ca²⁺' pair in a healthy walk-in patient. Always follow Canadian/CLSI Order of Draw (Blood Culture → Light Blue → Red/SST → Green → Lavender → Grey) and recollect.",
    distractorNotes: [
      "Calling a spurious K⁺ of 8.9 mmol/L as a true critical value can trigger dangerous emergency insulin/calcium infusions in a healthy patient.",
      "Fist pumping mildly elevates potassium (typically by 0.5–1.0 mmol/L) but does not plummet total calcium to 1.08 mmol/L.",
      "Delayed centrifugation slowly lowers glucose and mildly raises potassium, but never chelates calcium downward.",
    ],
    sourceCitation:
      "NAIT Verified Recall Q28 & Bishop Clinical Chemistry 9th Ed. · CAMLPR 2025 DACUM Clinical Chemistry (SC)",
    difficulty: "applied",
  },
  {
    id: "diag-02",
    discipline: "chemistry",
    moduleId: "cc-1",
    dacumDomain: "SF",
    dacumCode: "CC-SF",
    stem: "While auditing a reagent cabinet in a Canadian clinical chemistry laboratory, you discover a bottle of dry, crystallized picric acid with an expired label. Under current WHMIS 2015 (GHS) standards, where do you check standardized hazard and disposal details, and what is the immediate safe action?",
    options: [
      "Consult the 16-section Safety Data Sheet (SDS); leave the bottle undisturbed and notify hazmat specialists",
      "Consult the 9-section Material Safety Data Sheet (MSDS); soak the bottle in water and discard in biohazard waste",
      "Consult the laboratory SOP manual; flush the crystals down the fume hood sink with copious running water",
      "Consult the WHMIS 1988 Class F card; gently unscrew the cap to re-hydrate the dried crystals with distilled water",
    ],
    correctIndex: 0,
    analogyRationale:
      "Dried picric acid crystals are like a hair-trigger mousetrap—even the friction of twisting the cap can detonate them. Under Canada's WHMIS 2015 (aligned with GHS), chemical hazard, handling, and disposal instructions live in the standardized 16-section Safety Data Sheet (SDS), and shock-sensitive explosives must never be touched or twisted open; isolate the area and call trained hazardous-waste disposal specialists.",
    distractorNotes: [
      "MSDS (9 sections) and WHMIS 1988 lettered classes (like Class F) are obsolete in Canada; biohazard waste is for infectious waste, never shock-sensitive explosives.",
      "Twisting the cap or pouring picric acid down a drain can trigger an explosion (especially if it forms explosive metal picrates in plumbing pipes).",
    ],
    sourceCitation:
      "Biochemistry CSMLS 100 Q&A (OCR Q1), NAIT Recall Q2 & Brain Teaser Q273 · CAMLPR 2025 DACUM Clinical Chemistry (SF)",
    is2026Update: true,
    canadaUpdateNote:
      "Older CSMLS recalls reference 'MSDS' and WHMIS 1988 lettered classes (Class F: Dangerously Reactive). For 2026 Canada, WHMIS 2015 / GHS mandates 16-section Safety Data Sheets (SDS) and standardized red-diamond pictograms (e.g., Exploding Bomb).",
    difficulty: "foundational",
  },
  {
    id: "diag-03",
    discipline: "chemistry",
    moduleId: "cc-2",
    dacumDomain: "QA",
    dacumCode: "CC-QA",
    stem: "During a morning chemistry run, Level 1 glucose quality control plots at +2.3 SD and Level 2 glucose quality control plots at −2.1 SD within the same run. Which Westgard multi-rule has been violated, and what type of error does it primarily indicate?",
    options: [
      "1_2s warning rule; document the flag and release patient results",
      "2_2s rejection rule; systematic error requiring immediate recalibration",
      "R_4s rejection rule; random error requiring troubleshooting before reporting",
      "4_1s rejection rule; proportional calibration drift over multiple days",
    ],
    correctIndex: 2,
    analogyRationale:
      "Imagine two darts thrown in the same turn—one lands far to the far-right bullseye edge (+2.3 SD) and the other flies far to the far-left edge (−2.1 SD). The gap between them is 4.4 SD, which exceeds 4 SD (R_4s). Wild scatter in opposite directions within one run is the classic fingerprint of random error—like an air bubble in the pipettor, fibrin micro-clot, or unstable electrical power—so you reject the run and investigate.",
    distractorNotes: [
      "1_2s is only a warning trigger that tells you to inspect the other Westgard rules; once R_4s fires, the run is rejected.",
      "2_2s requires both controls to exceed 2 SD on the SAME side of the mean (indicating systematic bias), not opposite sides.",
      "4_1s requires four consecutive points exceeding 1 SD on the same side of the mean.",
    ],
    sourceCitation:
      "Biochemistry CSMLS 100 Q&A (OCR Q12–14) & ML7111 Sept 2016 Q24 · CAMLPR 2025 DACUM Clinical Chemistry (QA)",
    difficulty: "foundational",
  },
  {
    id: "diag-04",
    discipline: "chemistry",
    moduleId: "cc-2",
    dacumDomain: "QA",
    dacumCode: "CC-QA",
    stem: "A technologist accidentally adds 6.0 mL of deionized water instead of the required 5.0 mL when reconstituting a lyophilized sodium calibrator, and calibrates the analyzer with it. What effect will this error have on subsequent sodium quality control results?",
    options: [
      "A positive (upward) shift in QC results",
      "A negative (downward) shift in QC results",
      "Increased random imprecision around the original mean",
      "No change, because the analyzer automatically adjusts for calibrator concentration",
    ],
    correctIndex: 0,
    analogyRationale:
      "Think of a grocery scale calibrated using a weight that is lighter than advertised. Because the calibrator was over-diluted, it holds less real sodium than the set-point typed into the analyzer (for instance, a true 120 mmol/L solution is told to read '140 mmol/L'). The analyzer stretches its ruler upward to compensate, causing every real control and patient sample afterward to read falsely HIGH—an abrupt positive shift.",
    distractorNotes: [
      "A negative (downward) shift happens in the opposite scenario: under-diluting the calibrator (too concentrated, such as adding 4.0 mL instead of 5.0 mL).",
      "A mis-prepared calibrator moves every measurement uniformly in one direction (systematic shift), not random scatter (imprecision).",
    ],
    sourceCitation:
      "CSMLS Verified Recall (Exam question.docx Q34) & ML7111 June 2022 · CAMLPR 2025 DACUM Clinical Chemistry (QA)",
    difficulty: "applied",
  },
  {
    id: "diag-05",
    discipline: "chemistry",
    moduleId: "cc-3",
    dacumDomain: "ER",
    dacumCode: "CC-ER",
    stem: "Which ion-selective electrode (ISE) membrane class and active component are used to measure serum potassium on routine clinical chemistry analyzers?",
    options: [
      "Neutral ionophore carrier membrane incorporating valinomycin",
      "Sodium aluminosilicate glass membrane requiring periodic etching",
      "Gas-permeable polypropylene membrane surrounding a bicarbonate buffer",
      "Silver/silver chloride solid-state crystal membrane sensitive to halide ions",
    ],
    correctIndex: 0,
    analogyRationale:
      "Picture valinomycin as a custom-fitted donut ring floating in a liquid polymer membrane whose center hole matches the exact size of a potassium (K⁺) ion. It selectively ferries K⁺ across the membrane as a neutral carrier ionophore, creating an electrical potential difference (measured by potentiometry) while locking out sodium ions that don't fit the ring.",
    distractorNotes: [
      "Glass membranes (lithium/sodium aluminosilicate) are used for pH and sodium (Na⁺) electrodes, not potassium.",
      "Gas-permeable polypropylene/Teflon membranes over a pH electrode describe the Severinghaus pCO₂ electrode.",
    ],
    sourceCitation:
      "Brain Teaser Q81–82 & CSMLS Verified Recall Q22 · CAMLPR 2025 DACUM Clinical Chemistry (ER)",
    difficulty: "foundational",
  },
  {
    id: "diag-06",
    discipline: "chemistry",
    moduleId: "cc-3",
    dacumDomain: "ER",
    dacumCode: "CC-ER",
    stem: "A patient with newly diagnosed multiple myeloma (total protein 124 g/L) has a serum sodium of 126 mmol/L measured by an indirect ISE on the main chemistry analyzer, yet the measured serum osmolality is normal at 286 mmol/kg. What phenomenon explains these findings and how should accurate sodium be obtained?",
    options: [
      "True dilutional hyponatremia from SIADH; release the 126 mmol/L result immediately",
      "Osmotic drag from hyperglycemia; add 1.6 mmol/L to the indirect ISE sodium value",
      "Valinomycin electrode poisoning; recalibrate the indirect ISE with saline",
      "Electrolyte exclusion effect (pseudohyponatremia); re-measure sodium using a direct ISE",
    ],
    correctIndex: 3,
    analogyRationale:
      "Normal plasma is 93% water and 7% solids (proteins and lipids), and sodium dissolves only in the water portion. In severe hyperproteinemia or lipemia, solids crowd the space like giant boulders dropped into a bucket of salty water. An indirect ISE scoops a fixed total volume and dilutes it, assuming 93% was water—so it grabs less water and reports a falsely low sodium (pseudohyponatremia). A direct ISE (as on a blood gas analyzer) dips straight into the undiluted water phase and reads the true sodium.",
    distractorNotes: [
      "True hyponatremia lowers serum osmolality (<275 mmol/kg); a normal measured osmolality (286 mmol/kg) flags pseudohyponatremia.",
      "Hyperglycemia causes true translocational hyponatremia with an ELEVATED serum osmolality, not a normal osmolality.",
    ],
    sourceCitation:
      "Biochemistry CSMLS 100 Q&A (OCR Q63) & CSMLS Verified Recall Q40/Q105/Q139 · CAMLPR 2025 DACUM Clinical Chemistry (ER)",
    difficulty: "applied",
  },
  {
    id: "diag-07",
    discipline: "chemistry",
    moduleId: "cc-4",
    dacumDomain: "PT",
    dacumCode: "CC-PT",
    stem: "An emergency department patient presents with confusion and blurred vision. Chemistry results show: Na⁺ 138 mmol/L, glucose 6.0 mmol/L, urea 5.0 mmol/L, and measured serum osmolality (by freezing-point depression) 322 mmol/kg. What is the calculated osmolal gap, and what does it indicate?",
    options: [
      "Calculated osmolality 287 mmol/kg; osmolal gap 35 mmol/kg — suggests unmeasured volatile alcohols",
      "Calculated osmolality 312 mmol/kg; osmolal gap 10 mmol/kg — within normal adult limits",
      "Calculated osmolality 149 mmol/kg; osmolal gap 173 mmol/kg — indicates freezing-point osmometer failure",
      "Calculated osmolality 298 mmol/kg; osmolal gap 24 mmol/kg — primarily caused by elevated serum urea",
    ],
    correctIndex: 0,
    analogyRationale:
      "Think of serum osmolality like weighing a packed suitcase. In Canadian SI units, every analyte is already in mmol/L, so the expected suitcase weight is effortless: 2(Na⁺) + Glucose + Urea = 2(138) + 6.0 + 5.0 = 287 mmol/kg. Because the freezing-point osmometer weighed the actual suitcase at 322 mmol/kg, there are 35 mmol/kg of 'unlisted heavy items' hiding inside (normal gap is <10 mmol/kg). Volatile toxic alcohols like methanol or ethylene glycol are classic hidden osmoles.",
    distractorNotes: [
      "Forgetting to multiply Na⁺ by 2 (which accounts for its balancing anions Cl⁻ and HCO₃⁻) gives 149 mmol/kg and breaks the calculation.",
      "Glucose (6.0 mmol/L) and urea (5.0 mmol/L) are already included inside the formula, so they cannot explain an elevated osmolal gap.",
    ],
    sourceCitation:
      "Biochemistry CSMLS 100 Q&A (OCR Q23–26) & CSMLS Verified Recall Q21/Q48 · CAMLPR 2025 DACUM Clinical Chemistry (PT)",
    difficulty: "applied",
  },
  {
    id: "diag-08",
    discipline: "chemistry",
    moduleId: "cc-4",
    dacumDomain: "EI",
    dacumCode: "CC-EI",
    stem: "A 22-year-old patient with uncontrolled type 1 diabetes presents with rapid deep breathing (Kussmaul respirations). Arterial blood gas results are: pH 7.31 (ref 7.35–7.45), pCO₂ 27 mmHg (ref 35–45), and HCO₃⁻ 12 mmol/L (ref 22–29). How is this acid–base disturbance classified?",
    options: [
      "Uncompensated respiratory alkalosis",
      "Partially compensated metabolic acidosis",
      "Fully compensated metabolic acidosis",
      "Partially compensated respiratory acidosis",
    ],
    correctIndex: 1,
    analogyRationale:
      "Use the ROME / balance-scale mental image: the pH is 7.31 (acidic, below 7.35). Which side matches the acidemia? Bicarbonate (HCO₃⁻) has dropped to 12 mmol/L—so the primary problem is metabolic acidosis (ketoacids consuming bicarbonate). Meanwhile, the lungs are blowing off CO₂ down to 27 mmHg to pull pH back up, proving compensation is active. Because pH has not yet returned inside 7.35–7.45, compensation is partial.",
    distractorNotes: [
      "In full compensation, the pH returns inside the normal 7.35–7.45 window (leaning toward the primary side).",
      "Respiratory acidosis would show an ELEVATED pCO₂ (>45 mmHg), whereas here pCO₂ is low (27 mmHg).",
    ],
    sourceCitation:
      "ML7111 Sept 2016 Q23 & Biochemistry CSMLS 100 Q&A (OCR Q30/Q52) · CAMLPR 2025 DACUM Clinical Chemistry (EI)",
    difficulty: "case",
  },
  {
    id: "diag-09",
    discipline: "chemistry",
    moduleId: "cc-1",
    dacumDomain: "RC",
    dacumCode: "CC-RC",
    stem: "An inpatient chemistry specimen yields a potassium result of 7.1 mmol/L. Visual inspection and the analyzer hemolysis index show gross hemolysis (3+ pink-red serum). What is the most appropriate reporting action?",
    options: [
      "Telephone 7.1 mmol/L immediately to the ward nurse as a critical value with a gross hemolysis comment",
      "Autoverify and release the 7.1 mmol/L result via middleware while adding a reflex serum potassium order",
      "Suppress the potassium result, document gross hemolysis, and request an immediate recollection",
      "Apply a mathematical hemolysis correction factor to estimate and report the true plasma potassium",
    ],
    correctIndex: 2,
    analogyRationale:
      "Red blood cells are miniature balloons packed with roughly 25 times more potassium inside than outside in the plasma. When cells burst during a rough draw (in vitro hemolysis), intracellular potassium floods the serum like spilled juice. Reporting a grossly hemolyzed 7.1 mmol/L as a critical result risks life-threatening unnecessary potassium-lowering treatment—so you reject/suppress the potassium and immediately phone the unit for a fresh draw.",
    distractorNotes: [
      "Never report a mathematically 'corrected' potassium—hemolysis release varies unpredictably from patient to patient.",
      "Only a verified, non-hemolyzed (or clinically confirmed in vivo hemolysis) potassium of 7.1 mmol/L is phoned as a true critical result.",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q52 & Q112) & Biochemistry CSMLS 100 Q&A (OCR Q53) · CAMLPR 2025 DACUM Clinical Chemistry (RC)",
    difficulty: "applied",
  },
  {
    id: "diag-10",
    discipline: "chemistry",
    moduleId: "cc-1",
    dacumDomain: "PR",
    dacumCode: "CC-PR",
    stem: "While validating morning chemistry results, you recognize the name of a close family friend who was admitted overnight with acute appendicitis. With whom are you legally and ethically permitted to share this patient's laboratory information?",
    options: [
      "Health care providers directly involved in the patient's circle of care",
      "The patient's spouse if they phone the laboratory directly with the patient's birth date",
      "A mutual colleague in another hospital department who asks how the friend is doing",
      "No one—you must refuse to release results even to the ordering surgeon",
    ],
    correctIndex: 0,
    analogyRationale:
      "Think of Canadian personal health information law (such as Ontario's PHIPA or provincial HIA/PIPA) as a locked vault with a 'circle of care' guest list. Only clinicians directly participating in the patient's care—and the technologist only to the extent required to perform and verify ordered testing—may access or receive those results. Sharing with spouses, friends, or curious coworkers is a reportable breach of confidentiality.",
    distractorNotes: [
      "Disclosing results to a patient's spouse without documented legal authority or patient consent violates Canadian health privacy legislation.",
      "Withholding validated results from the ordering clinician would harm patient care and breach professional duty.",
    ],
    sourceCitation:
      "CSMLS Verified Recall Q17 & Q85 · CAMLPR 2025 DACUM Clinical Chemistry (PR)",
    difficulty: "applied",
  },

  // =========================================================================
  // HEMATOLOGY & HEMOSTASIS (diag-11 to diag-20)
  // Domains: SC(1), PT(1), EI(2), RC(2), ER(1), SF(1), PR(1), QA(1)
  // =========================================================================
  {
    id: "diag-11",
    discipline: "hematology",
    moduleId: "hm-1",
    dacumDomain: "SC",
    dacumCode: "HM-SC",
    stem: "A routine EDTA CBC shows an automated platelet count of 42 ×10⁹/L in a healthy preoperative patient with no bruising or bleeding. Your peripheral smear review reveals large platelet clumps and platelets rosetted around neutrophils (platelet satellitism). What is the correct corrective action?",
    options: [
      "Warm the EDTA tube in a 37°C water bath for 30 minutes to disperse platelet clumps and re-run",
      "Report 42 ×10⁹/L immediately as a critical thrombocytopenia to the surgical team",
      "Vortex the EDTA tube vigorously for 2 minutes to disaggregate the platelet clumps and repeat",
      "Recollect in a 3.2% sodium citrate tube, re-analyze, and multiply the platelet count by 1.1",
    ],
    correctIndex: 3,
    analogyRationale:
      "In some people, EDTA changes the shape of surface glycoproteins on platelets like Velcro strips suddenly snapping open—making platelets stick to each other (clumping) or hug neutrophils (satellitism). The analyzer mistakes a clump of 15 platelets for one leukocyte and reports false pseudothrombocytopenia. Switching to a sodium citrate tube removes EDTA so platelets stay separate, and multiplying by 1.1 (or 1.11) corrects for the 9:1 liquid citrate dilution.",
    distractorNotes: [
      "Warming to 37°C resolves cold red-cell agglutinins, not EDTA-dependent platelet clumping.",
      "Vortexing damages cells and does not reliably disperse antibody-mediated EDTA clumping.",
      "Reporting a false 42 ×10⁹/L could needlessly cancel surgery or trigger an inappropriate platelet transfusion.",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q95), Brain Teaser Q302 & CLARK Recall Q145 · CAMLPR 2025 DACUM Hematology (SC)",
    difficulty: "applied",
  },
  {
    id: "diag-12",
    discipline: "hematology",
    moduleId: "hm-1",
    dacumDomain: "PT",
    dacumCode: "HM-PT",
    stem: "An automated hematology analyzer outputs the following CBC flags on an adult patient with Mycoplasma pneumonia: WBC 9.2 ×10⁹/L, RBC 1.42 ×10¹²/L, Hb 118 g/L, Hct 0.172 L/L, MCV 121 fL, MCHC 686 g/L, PLT 240 ×10⁹/L. What bench procedure resolves this artifact before releasing results?",
    options: [
      "Perform an isovolumetric saline plasma replacement to eliminate lipemic turbidity",
      "Dilute the whole blood specimen 1:5 with isotonic saline and multiply RBC by 5",
      "Warm the EDTA tube in a 37°C water bath for 15–30 minutes and immediately re-analyze",
      "Redraw the specimen in a lithium heparin tube to prevent red cell swelling",
    ],
    correctIndex: 2,
    analogyRationale:
      "An MCHC of 686 g/L is physically impossible—red cells cannot pack that much hemoglobin (physiologic ceiling is ~365–370 g/L)! Cold IgM autoagglutinins have glued RBCs into tiny clusters at room temperature, so the analyzer counts a doublet as one giant cell (falsely ↑ MCV, falsely ↓ RBC and Hct), while the lysing reagent still breaks every cell open to measure true Hb (118 g/L), sending MCHC (Hb ÷ Hct) through the roof. Warming to body temperature (37°C) melts the IgM glue apart so cells pass single-file.",
    distractorNotes: [
      "Saline plasma replacement corrects turbidity from lipemia (where Hb is falsely high, not RBC/Hct drastically low).",
      "Simple room-temperature dilution does not dissociate cold IgM autoagglutinins.",
    ],
    sourceCitation:
      "Brain Teaser Q300, ML7111 Sept 2016 Q20 & CLARK Recall Q274 · CAMLPR 2025 DACUM Hematology (PT)",
    difficulty: "applied",
  },
  {
    id: "diag-13",
    discipline: "hematology",
    moduleId: "hm-2",
    dacumDomain: "EI",
    dacumCode: "HM-EI",
    stem: "A patient with severe hemolytic anemia has an uncorrected automated WBC count of 25.0 ×10⁹/L. During your 100-WBC manual differential on the peripheral blood smear, you count 150 nucleated red blood cells (NRBCs). What is the corrected WBC count?",
    options: [
      "10.0 ×10⁹/L",
      "16.7 ×10⁹/L",
      "15.0 ×10⁹/L",
      "37.5 ×10⁹/L",
    ],
    correctIndex: 0,
    analogyRationale:
      "Basic impedance WBC channels lyse mature red cells and count anything left with a nucleus—like a bouncer counting everyone wearing a hat. Because NRBCs still wear a nucleus-hat, they sneak into the WBC tally! Using the correction formula: Corrected WBC = (Uncorrected WBC × 100) ÷ (100 + NRBCs per 100 WBC) = (25.0 × 100) ÷ (100 + 150) = 2500 ÷ 250 = 10.0 ×10⁹/L—actually a completely normal white cell count.",
    distractorNotes: [
      "16.7 ×10⁹/L would correspond to 50 NRBCs/100 WBCs, not 150.",
      "37.5 ×10⁹/L mistakenly multiplies by (100 + NRBC)/100 instead of dividing, making the erroneous count even larger.",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q44) & Brain Teaser Q231–232 · CAMLPR 2025 DACUM Hematology (EI)",
    difficulty: "applied",
  },
  {
    id: "diag-14",
    discipline: "hematology",
    moduleId: "hm-8",
    dacumDomain: "EI",
    dacumCode: "HM-EI",
    stem: "A 71-year-old patient with atrial fibrillation taking apixaban (a direct Factor Xa inhibitor) presents with minor trauma. Routine coagulation screening shows a mildly prolonged PT (15.8 s) and aPTT (41 s), and a reflex lupus anticoagulant screen flags positive. Which statement best applies to Canadian 2026 hemostasis practice?",
    options: [
      "DOACs variably prolong PT/aPTT and cause false-positive lupus screens; drug-calibrated anti-Xa assesses levels",
      "Routine INR monitoring should guide daily apixaban dose adjustments to maintain a therapeutic target of 2.0–3.0",
      "Apixaban requires serial aPTT monitoring every 6 hours to maintain a 1.5–2.5× baseline ratio like unfractionated heparin",
      "Protamine sulfate should be added to patient plasma in vitro to neutralize apixaban before lupus anticoagulant testing",
    ],
    correctIndex: 0,
    analogyRationale:
      "Think of DOACs like apixaban and rivaroxaban as precision snipers aimed directly at Factor Xa (while dabigatran targets thrombin). Unlike warfarin or heparin, they don't move PT or aPTT in a neat predictable curve—yet even low residual drug levels can trip phospholipid-dependent lupus anticoagulant tests into false positives! In modern Canadian labs, DOACs rarely need routine monitoring, and when emergency quantitation is required, a chromogenic anti-Xa assay calibrated specifically for that DOAC is used (and DOAC-removal activated charcoal reagents can neutralize interference before thrombophilia testing).",
    distractorNotes: [
      "INR is strictly calibrated for vitamin K antagonists (warfarin) and must never be used to judge DOAC anticoagulation intensity.",
      "Protamine sulfate neutralizes unfractionated heparin, not direct Factor Xa inhibitors.",
    ],
    sourceCitation:
      "CAMLPR 2025 DACUM Hematology (EI) & Thrombosis Canada 2026 DOAC Laboratory Guidance",
    is2026Update: true,
    canadaUpdateNote:
      "Pre-2018 CSMLS recalls focused almost exclusively on warfarin (INR) and UFH (aPTT). In 2026 Canada, DOACs (apixaban, rivaroxaban, edoxaban, dabigatran) are first-line oral anticoagulants; MLTs must recognize their interference in clot-based assays and lupus testing.",
    difficulty: "case",
  },
  {
    id: "diag-15",
    discipline: "hematology",
    moduleId: "hm-1",
    dacumDomain: "RC",
    dacumCode: "HM-RC",
    stem: "Four verified CBC results finish on your hematology analyzer simultaneously. Which patient result carries the highest immediate clinical priority for critical telephone notification?",
    options: [
      "RBC 5.53 ×10¹²/L, Hb 118 g/L, MCV 68 fL",
      "RBC 3.33 ×10¹²/L, Hb 104 g/L, MCV 122 fL",
      "Hb 50 g/L and Platelets 20 ×10⁹/L",
      "WBC 15.2 ×10⁹/L and Platelets 105 ×10⁹/L",
    ],
    correctIndex: 2,
    analogyRationale:
      "On the hematology bench, oxygen delivery and spontaneous hemorrhage always jump to the front of the triage line. A hemoglobin of 50 g/L (critical threshold <70 g/L) paired with platelets of 20 ×10⁹/L (critical threshold ≤20 ×10⁹/L) signals imminent risk of life-threatening hypoxia and intracranial or mucosal bleeding—requiring an immediate critical-value phone call with read-back documentation.",
    distractorNotes: [
      "Microcytosis with high RBC (5.53 ×10¹²/L, MCV 68 fL) suggests stable thalassemia trait, not an acute emergency.",
      "Macrocytic anemia (Hb 104 g/L, MCV 122 fL) and mild leukocytosis/thrombocytopenia (PLT 105 ×10⁹/L) do not cross critical danger thresholds.",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q72) & CSMLS Verified Recall Q46/Q53/Q95 · CAMLPR 2025 DACUM Hematology (RC)",
    difficulty: "applied",
  },
  {
    id: "diag-16",
    discipline: "hematology",
    moduleId: "hm-6",
    dacumDomain: "RC",
    dacumCode: "HM-RC",
    stem: "An emergency patient presents with mucosal bleeding. Results show: WBC 2.4 ×10⁹/L, Hb 84 g/L, PLT 22 ×10⁹/L, fibrinogen 0.8 g/L, markedly elevated D-dimer, and 68% abnormal promyelocytes with bilobed nuclei and bundles of Auer rods ('faggot cells') on smear. What is the single most urgent action?",
    options: [
      "Hold the peripheral blood film in the pathology queue for routine morning hematopathologist sign-out",
      "Perform a leukocyte alkaline phosphatase (LAP) cytochemical stain before communicating any smear findings",
      "Report the abnormal cells as reactive lymphocytosis because the patient's total WBC count is decreased",
      "Immediately alert the hematopathologist and clinician of suspected acute promyelocytic leukemia with DIC",
    ],
    correctIndex: 3,
    analogyRationale:
      "Acute promyelocytic leukemia—t(15;17) PML::RARA—is the true 'code red' of hematology morphology. Those abnormal promyelocytes are packed with procoagulant granules that trigger catastrophic disseminated intravascular coagulation (DIC) and fatal brain hemorrhage within hours, yet starting ATRA (all-trans retinoic acid) immediately saves lives. Even with a low WBC count (2.4 ×10⁹/L), spotting bilobed hypergranular/microgranular promyelocytes with Auer-rod bundles demands an immediate urgent call.",
    distractorNotes: [
      "Waiting for routine morning review risks fatal intracranial bleeding overnight.",
      "LAP scoring distinguishes CML from leukemoid reactions and has no role in urgent APL communication.",
    ],
    sourceCitation:
      "CSMLS Verified Recall Q43 & Q187 & ML7111 June 2022 · CAMLPR 2025 DACUM Hematology (RC)",
    difficulty: "case",
  },
  {
    id: "diag-17",
    discipline: "hematology",
    moduleId: "hm-7",
    dacumDomain: "ER",
    dacumCode: "HM-ER",
    stem: "A patient's citrated plasma is intensely icteric (bilirubin 310 µmol/L) and lipemic, causing erratic clot-detection errors on a photo-optical coagulation analyzer. Which alternative clot-detection principle overcomes optical turbidity and colour interference?",
    options: [
      "Nephelometric optical light-scatter clot detection at 405 nm",
      "Electromechanical viscosity-based steel-ball clot detection",
      "Chromogenic spectrophotometric absorbance monitoring at 540 nm",
      "Manual tilt-tube clot reading in a 22°C water bath",
    ],
    correctIndex: 1,
    analogyRationale:
      "A photo-optical coagulometer watches for a fibrin clot by shining a beam of light through the plasma—like trying to spot a pebble at the bottom of a muddy, milky pond. Lipemia and heavy jaundice block that beam. An electromechanical (viscosity-based) analyzer instead swings a tiny steel ball inside the cuvette and feels the physical drag the moment fibrin webs tighten—completely unaffected by plasma colour or milkiness.",
    distractorNotes: [
      "Both nephelometry and chromogenic absorbance still rely on optical light paths that lipemia and heavy icterus distort.",
      "Coagulation assays must run at physiological 37°C, never 22°C.",
    ],
    sourceCitation:
      "CSMLS Verified Recall (Exam question.docx & Q183) · CAMLPR 2025 DACUM Hematology (ER)",
    difficulty: "applied",
  },
  {
    id: "diag-18",
    discipline: "hematology",
    moduleId: "hm-1",
    dacumDomain: "SF",
    dacumCode: "HM-SF",
    stem: "While spinning whole blood tubes in an unsealed centrifuge rotor, you hear a sharp glass shatter and the centrifuge vibrates heavily. What is the correct sequence of actions?",
    options: [
      "Switch off the unit, open the lid immediately once the rotor stops, wipe blood with 70% alcohol, and resume work",
      "Engage the brake, lift the lid while slowing, and discard broken glass fragments into a soft biohazard autoclave bag",
      "Switch off the unit, wait 5 minutes for aerosols to settle, then spray undiluted bleach directly onto the motor shaft",
      "Turn off the unit, keep lid closed 30 minutes after stop, don PPE, remove glass with forceps, and disinfect",
    ],
    correctIndex: 3,
    analogyRationale:
      "A shattered tube inside a spinning centrifuge acts like a high-speed perfume atomizer—filling the bowl with invisible bloodborne pathogen aerosols. Opening the lid right away lets that infectious mist billow straight into your breathing zone. Turning it off and waiting 30 full minutes allows aerosols to settle onto surfaces; then you gear up in PPE, pick up sharps with forceps (never fingers) into a puncture-resistant sharps bin, and disinfect safely.",
    distractorNotes: [
      "Waiting only 5 minutes or opening immediately exposes you directly to suspended aerosols.",
      "Broken glass must go into a rigid puncture-resistant sharps container (never a soft bag), and undiluted bleach corrodes metal rotors.",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q9/Q133), Brain Teaser Q169 & NAIT Recall Q6 · CAMLPR 2025 DACUM Hematology (SF)",
    difficulty: "foundational",
  },
  {
    id: "diag-19",
    discipline: "hematology",
    moduleId: "hm-1",
    dacumDomain: "PR",
    dacumCode: "HM-PR",
    stem: "You arrive at an inpatient ward to collect a CBC and crossmatch on a 24-year-old man who is asleep. His hospital identification wristband is sitting on the bedside table rather than on his arm. How must you proceed?",
    options: [
      "Verify the full name and medical record number on the bedside wristband, then collect the draw quietly while he sleeps",
      "Wake the patient, confirm his full name and date of birth verbally, and collect the specimen without delaying for nursing",
      "Have nursing verify ID and band the awake patient, confirm two identifiers and consent, then collect",
      "Ask the patient's roommate to verify the sleeping patient's full name and birth date, then label the tubes at bedside",
    ],
    correctIndex: 2,
    analogyRationale:
      "A wristband lying on a nightstand identifies the nightstand—not the human being in the bed! Patients move beds, share rooms, and get confused when drowsy. Canadian patient-safety standards require an attached wristband on the inpatient before collection: ask nursing to formally confirm identity and band the patient, verify two independent identifiers directly with the awake patient, explain the draw to gain consent, and only then pick up the needle.",
    distractorNotes: [
      "Never rely on a detached band, a bed sign, or a roommate to verify inpatient identity—wrong-blood-in-tube errors can be fatal, especially for transfusion testing.",
      "Drawing without an attached hospital wristband breaches inpatient positive-patient-identification policy even when the patient states their name verbally.",
    ],
    sourceCitation:
      "Brain Teaser Q15 & CSMLS Verified Recall Q78 · CAMLPR 2025 DACUM Hematology (PR)",
    difficulty: "applied",
  },
  {
    id: "diag-20",
    discipline: "hematology",
    moduleId: "hm-7",
    dacumDomain: "QA",
    dacumCode: "HM-QA",
    stem: "Quarterly centrifuge validation for coagulation platelet-poor plasma (PPP) yields the following residual plasma platelet counts: Centrifuge 1 = 1 ×10⁹/L; Centrifuge 2 = 0 ×10⁹/L; Centrifuge 3 = 4 ×10⁹/L; Centrifuge 4 = 12 ×10⁹/L. Which action is required?",
    options: [
      "All four centrifuges pass validation because PPP permits up to 15 ×10⁹/L residual platelets",
      "Remove Centrifuge 4 from coagulation service because PPP requires a platelet count <10 ×10⁹/L",
      "Approve only Centrifuge 2 (0 ×10⁹/L) and restrict the remaining units to routine hematology",
      "Remove Centrifuges 1, 3, and 4 from service until residual platelet counts reach 0 ×10⁹/L",
    ],
    correctIndex: 1,
    analogyRationale:
      "Leftover platelets inside coagulation plasma act like tiny bags of hidden phospholipid (PF3) and heparin-neutralizing platelet factor 4 (PF4). If the sample is frozen or sits before testing, those platelets rupture—falsely shortening aPTT/lupus anticoagulant times and neutralizing unfractionated heparin! CLSI H21 mandates true platelet-poor plasma with <10 ×10⁹/L platelets, so Centrifuge 4 (12 ×10⁹/L) fails validation and must not be used until repaired/recalibrated.",
    distractorNotes: [
      "Counts of 0, 1, and 4 ×10⁹/L are all safely below the CLSI <10 ×10⁹/L threshold and pass validation.",
      "Allowing Centrifuge 4 (12 ×10⁹/L) to remain in service risks PF3/PF4 interference in heparin and lupus anticoagulant assays.",
    ],
    sourceCitation:
      "ML7111 June 2022 & CSMLS Verified Recall Q132 · CAMLPR 2025 DACUM Hematology (QA)",
    difficulty: "applied",
  },

  // =========================================================================
  // CLINICAL MICROBIOLOGY (diag-21 to diag-30)
  // Domains: SC(2), PT(1), EI(1), RC(1), ER(1), SF(2), PR(1), QA(1)
  // =========================================================================
  {
    id: "diag-21",
    discipline: "microbiology",
    moduleId: "mb-2",
    dacumDomain: "SC",
    dacumCode: "MB-SC",
    stem: "Four microbiology specimens arrive at the accessioning bench simultaneously: a swab in Amies transport medium from a leg wound, a midstream urine in a sterile cup, a blood culture bottle set, and a cerebrospinal fluid (CSF) tube. In what order should they be prioritized for processing?",
    options: [
      "Urine → Swab in transport medium → Blood culture → CSF",
      "Swab in transport medium → CSF → Blood culture → Urine",
      "Blood culture → Urine → Swab in transport medium → CSF",
      "CSF → Blood culture → Urine → Swab in transport medium",
    ],
    correctIndex: 3,
    analogyRationale:
      "Think of microbiology triage as an 'ER urgency + fragility ladder.' CSF sits at the top (Level 1 critical sterile site where minutes matter for meningitis and delicate pathogens like Neisseria meningitidis die quickly), followed immediately by blood cultures (sepsis—load onto the automated incubator right away), then unpreserved urine (where bacteria multiply quickly if delayed), and finally a swab safely stabilized inside transport medium.",
    distractorNotes: [
      "Transport media (like Amies) are specifically engineered to preserve organism viability during transport delays, making swabs lower immediate processing priority than sterile CSF or blood.",
      "Delaying CSF behind urine or swabs risks rapid die-off of fastidious meningitis pathogens like Neisseria meningitidis and Haemophilus influenzae.",
    ],
    sourceCitation:
      "CSMLS Verified Recall Q165 & Microbiology CSMLS 100 Q&A (OCR Q51) · CAMLPR 2025 DACUM Clinical Microbiology (SC)",
    difficulty: "foundational",
  },
  {
    id: "diag-22",
    discipline: "microbiology",
    moduleId: "mb-2",
    dacumDomain: "SC",
    dacumCode: "MB-SC",
    stem: "A solid, formed stool specimen arrives in microbiology with a request for Clostridioides difficile toxin/NAAT testing from an inpatient on antibiotics. What is the correct specimen-handling action?",
    options: [
      "Reject the formed stool and notify the unit that only unformed stool is acceptable",
      "Accept the formed stool, emulsify in sterile saline, and run toxin A/B EIA immediately",
      "Preserve the specimen in 10% formalin and refrigerate for 72 hours prior to NAAT testing",
      "Hold testing and request three consecutive formed stool specimens collected 8 hours apart",
    ],
    correctIndex: 0,
    analogyRationale:
      "Testing a formed stool for Clostridioides difficile is like sounding a fire alarm because someone owns matches. Many hospitalized patients carry asymptomatic C. difficile colonization without disease; testing formed stool creates false-positive diagnoses and unnecessary antibiotic treatment. Canadian IPAC and CLSI guidelines mandate rejecting formed stool—test only unformed stool that takes the shape of the container (unless toxic megacolon/ileus is specifically flagged by the physician).",
    distractorNotes: [
      "Formalin destroys C. difficile toxins and nucleic acids; fresh unpreserved liquid stool is required.",
      "Repeat testing within 7 days (or 3-specimen series) is rejected because it adds false positives without clinical value.",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q18 & Q56) & Michener MI905 · CAMLPR 2025 DACUM Clinical Microbiology (SC)",
    is2026Update: true,
    canadaUpdateNote:
      "Legacy recalls use the outdated name 'Clostridium difficile.' Current 2026 taxonomy is Clostridioides difficile, and Canadian labs enforce strict Bristol 6–7 unformed stool rejection plus two-step GDH/toxin or NAAT algorithms.",
    difficulty: "foundational",
  },
  {
    id: "diag-23",
    discipline: "microbiology",
    moduleId: "mb-2",
    dacumDomain: "PT",
    dacumCode: "MB-PT",
    stem: "While reading a direct Gram stain of a purulent wound aspirate under oil immersion, you observe abundant deep blue-purple polymorphonuclear leukocytes (PMNs) alongside many blue-purple bacilli. What is the most appropriate next step?",
    options: [
      "Report many Gram-positive bacilli immediately",
      "Repeat the Gram stain because the smear was under-decolorized",
      "Repeat the Gram stain because the smear was over-decolorized",
      "Report many Gram-negative bacilli after adjusting the microscope condenser",
    ],
    correctIndex: 1,
    analogyRationale:
      "Human neutrophils (PMNs) are your built-in traffic light on every clinical Gram stain! Because human cells lack a peptidoglycan bacterial cell wall, properly decolorized PMN nuclei MUST appear pink-red from safranin. If the PMNs are still stubbornly blue-purple, the decolorizer didn't wash out the crystal violet—so those 'blue bacilli' could actually be Gram-negative rods wearing leftover purple paint. Repeat the smear with proper decolorization.",
    distractorNotes: [
      "Over-decolorization makes Gram-positive bacteria lose crystal violet and turn pink, not blue.",
      "Never report Gram-positive bacilli when background host cells prove inadequate decolorization.",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q6) & Brain Teaser Q152 · CAMLPR 2025 DACUM Clinical Microbiology (PT)",
    difficulty: "applied",
  },
  {
    id: "diag-24",
    discipline: "microbiology",
    moduleId: "mb-3",
    dacumDomain: "EI",
    dacumCode: "MB-EI",
    stem: "Disk diffusion susceptibility testing of a Staphylococcus aureus wound isolate shows erythromycin resistance (10 mm) and an apparent susceptible clindamycin zone (22 mm). A double-disk diffusion (D-zone) test is performed and displays distinct flattening of the clindamycin zone adjacent to the erythromycin disk. How must clindamycin be reported?",
    options: [
      "Report clindamycin as susceptible with no additional comment",
      "Report erythromycin as susceptible and clindamycin as intermediate",
      "Suppress both results because disk diffusion cannot detect clindamycin resistance",
      "Report clindamycin as resistant due to inducible MLS_B (erm) resistance",
    ],
    correctIndex: 3,
    analogyRationale:
      "Think of inducible clindamycin resistance like a sleeping guard dog (the erm gene). Clindamycin alone tiptoes quietly past the dog without waking it up, creating a nice big clear zone on the plate. Put an erythromycin disk right next door, and erythromycin wakes the guard dog up—it immediately methylates the ribosome and blocks clindamycin right along the side facing erythromycin, slicing the round zone into a flat 'D' shape! Because resistant mutants rapidly emerge during patient therapy, you must report clindamycin as RESISTANT.",
    distractorNotes: [
      "Reporting clindamycin as susceptible risks clinical treatment failure in deep S. aureus infections.",
      "The D-zone disk approximation test is the CLSI gold-standard phenotypic test for inducible clindamycin resistance.",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q16, Q84, Q86) & Exam question.docx · CAMLPR 2025 DACUM Clinical Microbiology (EI)",
    difficulty: "case",
  },
  {
    id: "diag-25",
    discipline: "microbiology",
    moduleId: "mb-8",
    dacumDomain: "RC",
    dacumCode: "MB-RC",
    stem: "You examine an auramine-rhodamine fluorochrome smear of an inpatient's sputum and observe numerous bright yellow-orange fluorescent slender beaded bacilli (confirmed positive on Ziehl-Neelsen). What is the immediate priority reporting action?",
    options: [
      "Wait up to 6 weeks for Lowenstein-Jensen mycobacterial culture confirmation before alerting the care team",
      "Phone the critical AFB smear result immediately to the clinician and Infection Prevention and Control",
      "Enter the preliminary smear finding into the LIS queue for routine evening batch electronic review",
      "Hold the smear report pending a repeat early-morning sputum specimen collected 48 hours later",
    ],
    correctIndex: 1,
    analogyRationale:
      "Acid-fast bacilli in an inpatient's sputum signal likely active pulmonary tuberculosis—an airborne public health emergency! Every hour that patient stays outside an airborne infection isolation (negative-pressure) room exposes nurses, roommates, and visitors. You must immediately phone both the ordering clinician and Infection Prevention and Control (IPAC) while simultaneously initiating culture/NAAT identification.",
    distractorNotes: [
      "Waiting weeks for mycobacterial culture would allow massive hospital airborne transmission.",
      "Routine electronic posting without direct phone communication fails critical-value reporting standards.",
    ],
    sourceCitation:
      "CSMLS Verified Recall Q47 & Q142 & Kanee Oct 2020 Recall Q82 · CAMLPR 2025 DACUM Clinical Microbiology (RC)",
    difficulty: "applied",
  },
  {
    id: "diag-26",
    discipline: "microbiology",
    moduleId: "mb-1",
    dacumDomain: "ER",
    dacumCode: "MB-ER",
    stem: "Which physical sterilization parameters are standard for a gravity-displacement steam autoclave sterilizing routine microbiology media and biohazard loads, and which biological indicator validates its efficacy?",
    options: [
      "100°C steam at 35 kPa for 10 minutes; validated with Escherichia coli indicator strips",
      "160°C dry heat at ambient pressure for 15 minutes; validated with Staphylococcus aureus strips",
      "70°C moist heat at 103.4 kPa for 60 minutes; validated with Bacillus atrophaeus spore strips",
      "121°C at 103.4 kPa for 15–25 minutes; validated with Geobacillus stearothermophilus spores",
    ],
    correctIndex: 3,
    analogyRationale:
      "Boiling water at 100°C kills vegetative cells, but tough bacterial endospores shrug it off like wearing an armored diving suit. Raising steam pressure to 103.4 kPa (15 psi) pushes water's boiling temperature up to 121°C for 15–25 minutes, denaturing even spore proteins. To prove the autoclave truly killed every spore, labs challenge it with heat-loving Geobacillus stearothermophilus spore strips (whereas Bacillus atrophaeus tests dry-heat and ethylene oxide sterilizers).",
    distractorNotes: [
      "100°C does not kill bacterial endospores.",
      "Dry heat sterilization requires much higher temperatures and longer times (e.g., 160–170°C for 1–2 hours) and uses B. atrophaeus, not G. stearothermophilus.",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q50) & CSMLS Verified Recall · CAMLPR 2025 DACUM Clinical Microbiology (ER)",
    difficulty: "foundational",
  },
  {
    id: "diag-27",
    discipline: "microbiology",
    moduleId: "mb-1",
    dacumDomain: "SF",
    dacumCode: "MB-SF",
    stem: "Which practice maintains proper laminar airflow containment and operator protection when processing a sputum specimen inside a Class II Biological Safety Cabinet (BSC)?",
    options: [
      "Keep the germicidal UV lamp ON throughout specimen plating to continuously disinfect the work deck",
      "Stock the interior deck with extra racks and an open Bunsen burner to maintain sterile plating",
      "Work toward the rear of the deck, keep the front grille unobstructed, and minimize rapid arm movements",
      "Switch off the cabinet blower while vortexing sputum samples to minimize internal air turbulence",
    ],
    correctIndex: 2,
    analogyRationale:
      "Picture a Class II BSC front opening as an invisible waterfall of air (the air curtain) separating infectious aerosols inside from your face outside. Sweeping your arms rapidly in and out, piling boxes over the front intake grille, or lighting an open flame punches huge holes straight through that waterfall! Keep the blower running (after purging), switch the UV lamp OFF before working (UV damages eyes/skin), work cleanly toward the back, and move arms slowly straight in and out.",
    distractorNotes: [
      "UV light causes painful corneal burns (photokeratitis) and skin damage—it must NEVER be on while personnel are working at the BSC.",
      "Turning off the blower destroys all containment and releases infectious aerosols directly into the room.",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q27/Q55/Q79), CSMLS Verified Recall Q107 & NAIT Q13 · CAMLPR 2025 DACUM Clinical Microbiology (SF)",
    difficulty: "foundational",
  },
  {
    id: "diag-28",
    discipline: "microbiology",
    moduleId: "mb-1",
    dacumDomain: "SF",
    dacumCode: "MB-SF",
    stem: "A blood culture bottle grows large, grey, non-hemolytic 'Medusa-head' colonies of Gram-positive spore-forming bacilli that are catalase-positive and non-motile, raising suspicion for Bacillus anthracis. Under Canadian biosafety regulations, which agency governs pathogen biosafety legislation, and what is your immediate action?",
    options: [
      "Public Health Agency of Canada (PHAC); halt bench work, contain in a Class II BSC, and alert supervisor and public health lab",
      "Canadian Food Inspection Agency (CFIA); perform Kirby-Bauer disk diffusion on the open bench to confirm penicillin susceptibility",
      "Health Canada Blood Directorate; autoclave the suspicious blood agar plates immediately before notifying the microbiology director",
      "CSMLS Regulatory Board; tape the culture plate closed and ship via routine hospital courier to the provincial reference laboratory",
    ],
    correctIndex: 0,
    analogyRationale:
      "Suspected high-consequence Risk Group 3 pathogens like Bacillus anthracis are treated like an unexploded artifact: 'freeze, contain, and escalate.' In Canada, the Public Health Agency of Canada (PHAC) enforces the Human Pathogens and Toxins Act (HPTA) and Canadian Biosafety Standard (3rd Ed.). You immediately cease open-bench manipulation (never load onto automated ID/AST or MALDI-TOF without extraction rules), secure plates inside a Class II BSC, alert your supervisor/provincial public health lab, and follow Transportation of Dangerous Goods (TDG) Category A (UN 2814) triple-packaging with pre-notification of the receiving lab.",
    distractorNotes: [
      "Open-bench disk diffusion creates hazardous infectious aerosols; destroying the isolate prematurely prevents critical public health confirmation.",
      "Shipping Category A infectious substances requires certified TDG UN 2814 triple packaging and advance notification to the receiving lab.",
    ],
    sourceCitation:
      "Exam question.docx, Kanee Oct 2020 Recall Q29 & PHAC Canadian Biosafety Standard (3rd Ed.) · CAMLPR 2025 DACUM Clinical Microbiology (SF)",
    is2026Update: true,
    canadaUpdateNote:
      "2026 Canadian microbiology exams test PHAC authority (Human Pathogens and Toxins Act, Canadian Biosafety Standard 3rd Ed.) and TDG Category A (UN 2814) triple-packaging rather than US CDC/OSHA Select Agent terminology.",
    difficulty: "applied",
  },
  {
    id: "diag-29",
    discipline: "microbiology",
    moduleId: "mb-2",
    dacumDomain: "PR",
    dacumCode: "MB-PR",
    stem: "A single precious cerebrospinal fluid (CSF) tube arrives containing only 300 µL of fluid, with requests for cell count and differential, bacterial C&S, glucose, and total protein. There is insufficient volume to run all four tests. What is the most appropriate professional action?",
    options: [
      "Reject the specimen as quantity not sufficient (QNS) and request a repeat lumbar puncture",
      "Dilute the CSF 1:4 with sterile isotonic saline so all four benches receive a portion",
      "Contact the ordering physician to establish clinical testing priorities for the limited volume",
      "Process routine glucose and total protein first and cancel the remaining requested assays",
    ],
    correctIndex: 2,
    analogyRationale:
      "A lumbar puncture is an invasive, uncomfortable procedure—CSF is a 'irreplaceable/precious' specimen. Just as a chef with one rare ingredient asks the guest which dish matters most rather than watering down four soups or throwing it in the trash, the MLT must immediately phone the ordering physician so the clinician—who knows the patient's clinical picture—decides the exact testing priority.",
    distractorNotes: [
      "Never reject a precious CSF sample simply for low volume when at least one prioritized critical test can be run.",
      "Diluting CSF ruins culture sensitivity, cell recovery, and chemistry accuracy.",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q119) & CSMLS Verified Recall Q96 · CAMLPR 2025 DACUM Clinical Microbiology (PR)",
    difficulty: "applied",
  },
  {
    id: "diag-30",
    discipline: "microbiology",
    moduleId: "mb-9",
    dacumDomain: "QA",
    dacumCode: "MB-QA",
    stem: "Weekly Kirby-Bauer disk diffusion QC using Staphylococcus aureus ATCC 25923 yields a cefoxitin zone of 19 mm (acceptable CLSI range: 23–29 mm) for two consecutive days across the same cartridge. Which factor most likely explains consistently smaller-than-expected zone sizes?",
    options: [
      "Bacterial inoculum was prepared too lightly (0.25 McFarland) before streaking the Mueller-Hinton plate",
      "Mueller-Hinton agar plates were poured too thinly (2 mm instead of 4 mm), enhancing radial diffusion",
      "Inoculum was too heavy (>0.5 McFarland) or cefoxitin disks degraded from room-temperature storage",
      "Inoculated Mueller-Hinton plates were incubated at 35°C in ambient air for a full 18-hour cycle",
    ],
    correctIndex: 2,
    analogyRationale:
      "Picture a zone of inhibition as a tug-of-war between bacteria advancing inward and antibiotic diffusing outward. If you send in way too many bacterial troops (too heavy an inoculum, e.g., 1.0 McFarland instead of 0.5 McFarland) OR your antibiotic soldiers have gone stale from sitting warm at 20°C (expired/degraded disks), the bacteria win more territory—shrinking the clear zone diameter and causing false resistance!",
    distractorNotes: [
      "Too light an inoculum or too thin an agar plate (<4 mm) lets the antibiotic diffuse farther, producing falsely LARGE zones (false susceptibility).",
      "35°C ambient air for 16–18 hours is the standard CLSI condition for S. aureus on Mueller-Hinton agar.",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q17), Kanee Oct 2020 Recall Q14/Q26 & CSMLS Verified Recall Q156 · CAMLPR 2025 DACUM Clinical Microbiology (QA)",
    difficulty: "applied",
  },

  // =========================================================================
  // TRANSFUSION MEDICINE (diag-31 to diag-40)
  // Domains: SC(1), PT(2), EI(1), RC(1), ER(1), SF(1), PR(2), QA(1)
  // =========================================================================
  {
    id: "diag-31",
    discipline: "transfusion",
    moduleId: "tm-6",
    dacumDomain: "SC",
    dacumCode: "TM-SC",
    stem: "Under current Canadian transfusion medicine standards (CSA Z902 / CSTM), what is the maximum validity window of a pre-transfusion blood specimen for RBC crossmatching if the patient has been transfused or pregnant within the past 3 months?",
    options: [
      "24 hours from specimen collection when stored at 1–6°C",
      "14 days from specimen collection when antibody screen is negative",
      "30 days from specimen collection when refrigerated at 1–6°C",
      "96 hours (4 days) from specimen collection",
    ],
    correctIndex: 3,
    analogyRationale:
      "After a recent transfusion or pregnancy, a patient's immune system can wake up and launch a brand-new anamnestic alloantibody within just a few days—like a storm rolling in after yesterday's clear forecast. To avoid matching blood against an outdated 'weather report,' Canadian CSA Z902 / CSTM standards limit pre-transfusion specimen validity to 96 hours (4 days) when the patient has been transfused or pregnant in the past 3 months (or when history is unknown).",
    distractorNotes: [
      "24 hours is unnecessarily short and would force excessive daily phlebotomy.",
      "14- to 30-day extended windows apply only under specific validated hospital policies when the patient has NO history of transfusion or pregnancy in the previous 3 months.",
    ],
    sourceCitation:
      "Transfusion CSMLS 100 Q&A (OCR Q62 & Q70 annotated 96 h) & CSA Z902 / CSTM Standards · CAMLPR 2025 DACUM Transfusion Medicine (SC)",
    is2026Update: true,
    canadaUpdateNote:
      "Older US/CSMLS recalls stated '72 hours (3 days).' Current 2026 Canadian standards (CSA Z902 / CSTM) specify a 96-hour (4-day) validity window (often counted as collection day = Day 0, expiring at 23:59 on Day 3 or 96 exact hours per SOP).",
    difficulty: "foundational",
  },
  {
    id: "diag-32",
    discipline: "transfusion",
    moduleId: "tm-1",
    dacumDomain: "PT",
    dacumCode: "TM-PT",
    stem: "You complete a tube indirect antiglobulin test (IAT) antibody screen and observe no agglutination at the AHG phase. You add 1 drop of IgG-sensitized Coombs check cells, centrifuge, and again see NO agglutination (0). What does this mean and what must you do?",
    options: [
      "Confirm the antibody screen as truly negative, document check-cell addition, and release results",
      "Deem the AHG test invalid due to missing or neutralized AHG; document and repeat the test",
      "Add two additional drops of IgG check cells, incubate at 37°C for 15 minutes, and re-centrifuge",
      "Interpret the negative check-cell reaction as a positive autoantibody caused by prozone",
    ],
    correctIndex: 1,
    analogyRationale:
      "Coombs check cells are pre-coated with IgG like a fire-alarm test button. When you drop them into a negative AHG tube, active free AHG reagent MUST bridge them into a crisp 2+ clump—proving that you actually added AHG and washed away all unbound serum IgG that could have neutralized it. If the test button stays silent (0 agglutination), your negative screen cannot be trusted: the test is invalid and must be documented and repeated from the start.",
    distractorNotes: [
      "Releasing a negative screen when check cells fail risks missing a dangerous IgG alloantibody (like anti-K or anti-Jkᵃ) and causing a fatal hemolytic transfusion reaction.",
      "Simply adding extra AHG or incubating longer cannot rescue a poorly washed or invalidated tube.",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q124/Q137), CLARK Recall Q146 & Exam question.docx · CAMLPR 2025 DACUM Transfusion Medicine (PT)",
    difficulty: "foundational",
  },
  {
    id: "diag-33",
    discipline: "transfusion",
    moduleId: "tm-2",
    dacumDomain: "PT",
    dacumCode: "TM-PT",
    stem: "A patient with multiple myeloma forward-types as Group AB (anti-A 4+, anti-B 4+). Reverse grouping shows unexpected 1+ reactivity with both A₁ and B cells, a 1+ autocontrol, and a negative DAT. Microscopically, the red cells resemble 'stacked coins.' Which technique resolves this ABO discrepancy?",
    options: [
      "Saline replacement technique",
      "Incubation at 4°C for 30 minutes",
      "Enzyme treatment of reagent A₁ and B cells with ficin",
      "Elution of patient red blood cells using acid glycine",
    ],
    correctIndex: 0,
    analogyRationale:
      "High abnormal globulins in multiple myeloma act like sticky syrup that stacks red cells face-to-face into neat coin rolls (rouleaux), fooling the eye into seeing 'agglutination.' Notice why the DAT is negative: washing cells for DAT rinses that sticky syrup away! During reverse grouping, you can't pre-wash the plasma away before antibody binds—so after centrifuging, you decant the syrupy plasma, add 2 drops of isotonic saline (saline replacement), and re-read: rouleaux immediately disperses while true ABO agglutination stays clumped.",
    distractorNotes: [
      "4°C incubation worsens cold autoagglutinins and does nothing to disperse rouleaux.",
      "Elution recovers IgG bound to RBCs in vivo, which is pointless when the DAT is negative.",
    ],
    sourceCitation:
      "Transfusion CSMLS 100 Q&A (OCR Q40), ML7111 Sept 2016 Q19 & ML7111 June 2022 · CAMLPR 2025 DACUM Transfusion Medicine (PT)",
    difficulty: "applied",
  },
  {
    id: "diag-34",
    discipline: "transfusion",
    moduleId: "tm-8",
    dacumDomain: "EI",
    dacumCode: "TM-EI",
    stem: "Five days after receiving 2 units of crossmatch-compatible RBCs, a patient develops a low-grade fever (38.3°C), dark urine, and a hemoglobin drop of 22 g/L. Pre-transfusion screen and DAT were negative, but the post-transfusion DAT is 2+ (IgG positive, C3d negative) and antibody identification reveals anti-Jkᵃ. What reaction occurred and what is the lifelong transfusion rule?",
    options: [
      "Acute hemolytic transfusion reaction from clerical error; transfuse saline-washed RBCs for 30 days",
      "Delayed hemolytic transfusion reaction (anamnestic); transfuse Jk(a−) RBCs for life even if screen-negative",
      "Febrile non-hemolytic transfusion reaction; premedicate with oral acetaminophen before future units",
      "Transfusion-related acute lung injury (TRALI); restrict future plasma to multiparous female donors",
    ],
    correctIndex: 1,
    analogyRationale:
      "Kidd antibodies (anti-Jkᵃ and anti-Jkᵇ) are the 'stealth ninjas' of blood banking: after an older pregnancy or transfusion, their titer drops so low that pre-transfusion screening misses them completely. Once Jk(a+) donor RBCs enter the bloodstream, memory B cells roar back within 3–10 days (anamnestic response), coating and destroying the transfused cells in a Delayed Hemolytic Transfusion Reaction. Because those memory cells never forget, the patient MUST receive Jk(a−) crossmatch-compatible RBCs for life—even when future antibody screens look negative!",
    distractorNotes: [
      "Acute hemolytic reactions happen within minutes to <24 hours (typically ABO incompatibility), not 5 days later.",
      "Premedication with acetaminophen cannot prevent hemolytic RBC destruction.",
    ],
    sourceCitation:
      "Transfusion CSMLS 100 Q&A (OCR Q7 & Q13) & Brain Teaser Q293 · CAMLPR 2025 DACUM Transfusion Medicine (EI)",
    difficulty: "case",
  },
  {
    id: "diag-35",
    discipline: "transfusion",
    moduleId: "tm-8",
    dacumDomain: "RC",
    dacumCode: "TM-RC",
    stem: "Thirty minutes after starting a unit of RBCs, a ward nurse calls the transfusion service reporting that the patient's temperature has risen from 37.2°C to 38.5°C with chills. What immediate clinical and reporting instructions must be followed?",
    options: [
      "Reduce the RBC infusion rate by half, monitor vital signs every 15 minutes, and complete the unit within 4 hours",
      "Pause briefly to administer IV diphenhydramine, then resume the RBC transfusion slowly if no urticaria develops",
      "Stop the transfusion, keep IV open with saline, check ID, notify the physician, and return the bag and samples",
      "Discontinue the infusion, discard the blood bag in ward waste, and draw a fresh type and screen tomorrow",
    ],
    correctIndex: 2,
    analogyRationale:
      "A temperature rise of ≥1°C (and >38°C) during transfusion could be a benign febrile reaction—OR the opening siren of fatal ABO acute hemolysis or bacterial sepsis! You can never tell from the bedside alone. The universal Canadian rule is always: STOP the transfusion immediately, keep the IV line open with normal saline (so emergency meds can be given), verify patient/unit ID at the bedside, alert the physician, and send the bag, tubing, and post-transfusion EDTA/visual hemolysis specimens to the blood bank for immediate clerical, visual, and DAT workup.",
    distractorNotes: [
      "Never continue a transfusion after a ≥1°C febrile spike (only mild isolated urticaria without fever/respiratory signs may sometimes be paused and resumed per physician order).",
      "Discarding the implicated unit destroys vital evidence needed for clerical check, visual inspection, and bacterial culture.",
    ],
    sourceCitation:
      "Transfusion CSMLS 100 Q&A (OCR Q32 & Q46) & CSTM Transfusion Reaction Guidelines · CAMLPR 2025 DACUM Transfusion Medicine (RC)",
    difficulty: "case",
  },
  {
    id: "diag-36",
    discipline: "transfusion",
    moduleId: "tm-7",
    dacumDomain: "ER",
    dacumCode: "TM-ER",
    stem: "Under 2026 Canadian Blood Services (CBS) standards, what are the required storage conditions and shelf life for pathogen-reduced (psoralen-treated) platelet components?",
    options: [
      "1–6°C without mechanical agitation for up to 42 days",
      "−18°C or colder in a monitored freezer for up to 1 year",
      "20–24°C with occasional manual rocking for up to 5 days",
      "20–24°C with continuous gentle agitation for up to 7 days",
    ],
    correctIndex: 3,
    analogyRationale:
      "Platelets are delicate living rafts that clump and lose function if chilled in a fridge (1–6°C), yet suffocate in their own lactic acid if left sitting still! Continuous gentle agitation on a flatbed agitator at 20–24°C lets oxygen diffuse across the gas-permeable bag to preserve plasma pH (≥6.2). Because Canadian Blood Services completed nationwide implementation of psoralen pathogen-reduced platelets (Intercept), Canadian platelet shelf life is now up to 7 days.",
    distractorNotes: [
      "1–6°C for up to 42 days is the storage standard for additive-solution (AS-3/SAGM) red blood cells, not routine platelets.",
      "5-day shelf life was the pre-pathogen-reduction legacy standard.",
    ],
    sourceCitation:
      "Transfusion CSMLS 100 Q&A (OCR Q99) & 2026 Canadian Blood Services Circular of Information · CAMLPR 2025 DACUM Transfusion Medicine (ER)",
    is2026Update: true,
    canadaUpdateNote:
      "Older US/CSMLS recalls cite a 5-day platelet shelf life. By 2026, Canadian Blood Services supplies 100% pathogen-reduced (psoralen/UV-A) platelets nationwide with a 7-day shelf life at 20–24°C under continuous agitation.",
    difficulty: "foundational",
  },
  {
    id: "diag-37",
    discipline: "transfusion",
    moduleId: "tm-7",
    dacumDomain: "SF",
    dacumCode: "TM-SF",
    stem: "A mother donates a directed unit of RBCs for her son undergoing urgent surgery, and both are Group A RhD-positive. What mandatory blood component modification is required before transfusion, which cells does it inactivate, and what is the resulting maximum RBC shelf life?",
    options: [
      "Saline washing; removes donor neutrophils and plasma proteins; expires 7 days post-wash or at original expiry, whichever is earlier",
      "Gamma/X-ray irradiation; inactivates donor T-lymphocytes; expires 14 days post-irradiation or 28 days from collection, whichever is earlier",
      "Bedside leukoreduction alone; removes donor antibodies and residual lymphocytes; retains the full 42-day shelf life from collection",
      "Glycerol freezing and deglycerolization; inactivates donor cytokines and complement; expires 24 hours post-thaw in an open system",
    ],
    correctIndex: 1,
    analogyRationale:
      "When a close blood relative donates blood, their HLA tissue markers look so similar to the recipient's that the recipient's immune system lets the donor's T-lymphocytes walk right past security—then those donor T-cells attack the recipient's marrow, skin, and liver in fatal Transfusion-Associated Graft-versus-Host Disease (TA-GVHD). Irradiating the unit scrambles donor T-cell DNA so they cannot divide! Because irradiation damages RBC membranes and leaks potassium, Canadian CSA Z902 / CBS standards enforce a strict dual limit: 14 days post-irradiation OR 28 days from original collection, whichever comes first (stricter than the US AABB 28-day post-irradiation rule!).",
    distractorNotes: [
      "Standard pre-storage leukoreduction removes >99.9% of WBCs but leaves enough viable T-cells to still cause fatal TA-GVHD—it NEVER replaces irradiation.",
      "Saline washing removes plasma proteins (for severe IgA deficiency/anaphylaxis), not viable T-cell mitotic activity.",
    ],
    sourceCitation:
      "Transfusion CSMLS 100 Q&A (OCR Q2 & Q24), Brain Teaser Q2/Q185 & CSA Z902 / CBS 2026 Standards · CAMLPR 2025 DACUM Transfusion Medicine (SF)",
    is2026Update: true,
    canadaUpdateNote:
      "2026 CSA Z902 / CBS guidelines reinforce that pre-storage leukoreduction does NOT prevent TA-GVHD; irradiation is mandatory for all blood-relative directed donations, and Canadian irradiated RBCs expire 14 days post-irradiation OR 28 days from collection, whichever comes first (stricter than Harmening 2012 US AABB 28 days post-irradiation).",
    difficulty: "applied",
  },
  {
    id: "diag-38",
    discipline: "transfusion",
    moduleId: "tm-6",
    dacumDomain: "PR",
    dacumCode: "TM-PR",
    stem: "A pre-transfusion EDTA specimen arrives in the blood bank with the patient's surname spelled 'MacDonald' on the tube label and 'McDonald' on the requisition. This is the third labeling discrepancy from the same nursing unit this week. What is the correct immediate and quality-follow-up action?",
    options: [
      "Have the ward nurse verify the spelling by telephone, amend the tube label yourself, and proceed with crossmatching",
      "Accept the specimen because the health card number matches, attach an informal note, and verbally remind the charge nurse",
      "Reject and request recollection; document the nonconformance and escalate for root-cause analysis",
      "Complete the ABO/Rh typing on this specimen now, hold RBC issue for a second sample, and log an informal shift reminder",
    ],
    correctIndex: 2,
    analogyRationale:
      "In transfusion medicine, zero tolerance on specimen labeling is the concrete guardrail standing between a patient and a fatal ABO mismatch. You NEVER alter, relabel, or guess over a mismatched blood bank tube—reject and recollect immediately. And because this is a recurring pattern (3 times in one week), true professionalism goes beyond fixing one tube: document the nonconforming event and escalate for root-cause analysis so the systemic ward error is eliminated.",
    distractorNotes: [
      "Altering a transfusion tube label or testing a discrepant specimen violates CSA Z902 and CSTM standards.",
      "Merely rejecting without documenting a repeating trend leaves the underlying systemic hazard unresolved.",
    ],
    sourceCitation:
      "Kanee CSMLS Oct 2020 Recall (OCR Q156) & Brain Teaser Q188/Q196 · CAMLPR 2025 DACUM Transfusion Medicine (PR)",
    difficulty: "foundational",
  },
  {
    id: "diag-39",
    discipline: "transfusion",
    moduleId: "tm-1",
    dacumDomain: "PR",
    dacumCode: "TM-PR",
    stem: "During a code-blue emergency on a busy ward while you are delivering emergency blood products, a distressed clinician asks you—a certified Canadian Medical Laboratory Technologist (MLT)—to quickly insert a peripheral intravenous (IV) line into the patient. What is the legally and ethically appropriate response?",
    options: [
      "Insert the peripheral IV line immediately because emergency resuscitation overrides scope-of-practice rules",
      "Decline politely as IV insertion is outside MLT scope of practice, and remain ready to assist within scope",
      "Attempt one peripheral IV insertion under the clinician's verbal order and call a nurse if access fails",
      "Delegate peripheral IV insertion to an accompanying medical laboratory assistant (MLA) while preparing blood",
    ],
    correctIndex: 1,
    analogyRationale:
      "Knowing the exact fence line of your professional scope of practice protects patients just as much as knowing how to run a crossmatch. Under Canadian provincial MLT regulatory acts (e.g., CMLTO, CMLTA, CSMLS/CAMLPR professional standards), inserting an indwelling IV catheter is outside an MLT's authorized scope—even in an emergency. Politely and clearly state that it is outside your scope so an authorized nurse or physician immediately steps in, while you rapidly support blood-product delivery and specimen collection.",
    distractorNotes: [
      "Performing unauthorized controlled acts outside your training/scope exposes the patient to harm and the technologist to regulatory and legal liability.",
      "Delegating an out-of-scope controlled act to an MLA is equally improper—immediately notify an authorized nurse or physician instead.",
    ],
    sourceCitation:
      "CSMLS Verified Recall Q173 & CAMLPR 2025 DACUM Transfusion Medicine (PR)",
    difficulty: "applied",
  },
  {
    id: "diag-40",
    discipline: "transfusion",
    moduleId: "tm-4",
    dacumDomain: "QA",
    dacumCode: "TM-QA",
    stem: "Before phenotyping a patient's red blood cells with commercial anti-Jkᵃ antisera, you select daily quality control cells. Which pair of reagent red blood cells is the gold-standard positive and negative control set?",
    options: [
      "Positive control: Jk(a+b−) homozygous; Negative control: Jk(a−b−)",
      "Positive control: Jk(a+b−) homozygous; Negative control: Jk(a+b+)",
      "Positive control: Jk(a−b+) heterozygous; Negative control: Jk(a+b−)",
      "Positive control: Jk(a+b+) heterozygous; Negative control: Jk(a−b+)",
    ],
    correctIndex: 3,
    analogyRationale:
      "Testing an antisera reagent with a double-dose homozygous cell [Jk(a+b−)] is like testing a hearing aid with a megaphone—even a weak, dying reagent might pass! Instead, Canadian blood banks challenge antisera with a single-dose HETEROZYGOUS positive control [Jk(a+b+)] to prove maximum sensitivity (especially vital for dosage-showing systems like Kidd, Duffy, Rh, and MNS). Meanwhile, a Jk(a−b+) negative control proves the anti-Jkᵃ doesn't cross-react with the antithetical Jkᵇ antigen.",
    distractorNotes: [
      "A homozygous Jk(a+b−) cell can mask weak or deteriorating antisera that would later miss a heterozygous patient or donor.",
      "Jk(a−b−) is an ultra-rare null phenotype and fails to challenge specificity against the antithetical Jkᵇ antigen.",
    ],
    sourceCitation:
      "Kanee Oct 2020 Recall Q47, ML7111 June 2022 & CSMLS Verified Recall Q45/Q69 · CAMLPR 2025 DACUM Transfusion Medicine (QA)",
    difficulty: "applied",
  },
];
