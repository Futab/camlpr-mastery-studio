import type { Question } from "@/types/portal";

/**
 * Phase 4 Full-Length Timed Mock-Exclusive Question Bank — 40 Brand-New Canadian CAMLPR Questions
 * Balance: 20 Hematology & Hemostasis (p4m-01..p4m-20, covering HM-1..HM-6)
 *          20 Transfusion Medicine Science (p4m-21..p4m-40, covering TM-1..TM-6)
 * Mix: ~60% Theory & Pathophysiology (24 Qs) · ~40% Operational, Bench, QA, Safety & Ethics (16 Qs)
 * Domain Balance across all 8 CAMLPR 2025 DACUM Domains:
 *   SC(5), PT(5), EI(5), RC(5), ER(5), SF(5), PR(5), QA(5)
 * Correct Index Balance: 0(10), 1(10), 2(10), 3(10) [5 each per discipline]
 * Standards: 100% Canadian SI Units · 4 Core MLT Disciplines · 2026 Canada Clinical Patches (WHO 2022, CSA Z902, CBS)
 */
export const PHASE4_MOCK_EXTRA_QUESTIONS: Question[] = [
  // =========================================================================
  // HEMATOLOGY & HEMOSTASIS — Full-Length Mock Bank (p4m-01 to p4m-20)
  // Modules: hm-1(3), hm-2(3), hm-3(3), hm-4(3), hm-5(4), hm-6(4)
  // Domains: SC(3), PT(3), EI(3), RC(2), ER(3), SF(2), PR(2), QA(2)
  // Correct Indices: 0(5), 1(5), 2(5), 3(5)
  // =========================================================================
  {
    id: "p4m-01",
    discipline: "hematology",
    moduleId: "hm-1",
    dacumDomain: "SC",
    dacumCode: "HM-SC",
    stem: "An asymptomatic pre-operative patient has a K₂EDTA CBC showing Hb = 142 g/L, WBC = 7.4 ×10⁹/L, and an automated PLT = 34 ×10⁹/L with a 'PLT Abnormal Distribution' flag. The specimen is clot-free, but Wright-Giemsa smear review reveals platelets forming tight rings around segmented neutrophils (platelet satellitism) with scattered platelet clumps. A fresh 3.2% sodium citrate (light-blue top) tube yields an automated PLT of 160 ×10⁹/L with no clumps on smear. What is the exact corrected platelet count and proper reporting workflow?",
    options: [
      "Report PLT = 160 ×10⁹/L directly from the sodium citrate tube and replace the EDTA Hb, RBC, and WBC with the citrated values",
      "Report PLT = 144 ×10⁹/L (multiplying by 0.90 to remove citrate enhancement) and cancel the remaining EDTA CBC indices",
      "Report PLT = 176 ×10⁹/L (citrated PLT × 1.1) with an EDTA satellitism comment, keeping EDTA Hb, RBC, and WBC",
      "Warm the original K₂EDTA tube at 37°C for 30 minutes and report the warmed EDTA platelet count without collecting a citrate sample",
    ],
    correctIndex: 2,
    analogyRationale:
      "Think of EDTA as a chemical solvent that accidentally strips the paint off platelet docking receptors (exposing cryptic GPIIb/IIIa epitopes), tricking harmless patient autoantibodies into gluing platelets around neutrophils like tiny moons orbiting planets—a classic artifact called platelet satellitism! Because the analyzer sees each neutrophil-plus-platelets cluster as a single leukocyte, the platelet count crashes falsely to 34 ×10⁹/L. Recollecting in 3.2% sodium citrate stops the clumping, but because liquid citrate occupies 1 part in 10 (9 parts blood : 1 part anticoagulant), it dilutes whole blood by 10%—so you multiply the citrated platelet count by 1.1 (160 × 1.1 = 176 ×10⁹/L) and keep the undiluted EDTA Hb, RBC, and WBC!",
    distractorNotes: [
      "Reporting 160 ×10⁹/L omits the mandatory ×1.1 dilution factor for 9:1 liquid sodium citrate, and overwriting EDTA RBC/Hb/WBC with citrated values introduces an unnecessary 10% dilution error across the entire CBC.",
      "Multiplying by 0.90 goes in the wrong direction—liquid citrate dilutes the specimen (lowering the raw count), so you must multiply by 1.1 (10/9 ≈ 1.11) to restore the true undiluted platelet concentration.",
      "Warming EDTA blood at 37°C resolves IgM cold agglutinins (RBC clumping), not EDTA-induced platelet satellitism or pseudothrombocytopenia, which requires switching anticoagulants to sodium citrate.",
    ],
    sourceCitation:
      "Rodak's Hematology 6th Ed. (Pre-analytical Artifacts) & CAMLPR 2025 DACUM Hematology (SC)",
    difficulty: "applied",
  },
  {
    id: "p4m-02",
    discipline: "hematology",
    moduleId: "hm-1",
    dacumDomain: "ER",
    dacumCode: "HM-ER",
    stem: "An automated hematology analyzer outputs the following CBC on a freshly collected EDTA tube with clear, straw-colored plasma: RBC = 1.95 ×10¹²/L, Hb = 126 g/L, Hct = 0.236 L/L, MCV = 121 fL, and MCHC = 534 g/L. The peripheral smear displays massive red cell agglutinates. Why does hemoglobin remain accurate while MCV spikes and Hct falls, and what is the correct bench resolution?",
    options: [
      "Hb lysis measures total Hb accurately while clumps lower RBC/Hct and raise MCV; warm at 37°C for 30 min and re-run",
      "Cold antibodies bind directly to the hemoglobin reagent causing falsely high Hb; replace plasma with isotonic saline and recalculate MCHC without warming",
      "Red cells swell osmotically in cold EDTA causing true macrocytosis; report the MCV of 121 fL with a comment and suppress only the MCHC",
      "The analyzer impedance aperture is partially plugged by fibrin; flush with bleach, perform a 1:5 manual dilution in room-temperature saline, and report the diluted values",
    ],
    correctIndex: 0,
    analogyRationale:
      "Imagine counting commuters walking through a turnstile while five friends are locked arm-in-arm in a winter huddle: the turnstile counts all five people as ONE giant commuter (dropping the RBC count, rocketing the average size/MCV up to 121 fL, and crashing the calculated Hct = RBC × MCV!). Yet when you later dissolve every cell completely in the hemoglobin chamber to weigh total hemoglobin, every single cell's hemoglobin still gets counted accurately (126 g/L)—which forces MCHC (Hb ÷ Hct) to explode past the biological ceiling of 365 g/L! Warming the tube to 37°C for 30 minutes melts the cold IgM glue so each RBC walks through solo again (if stubbornly high-titer, use a 37°C pre-warmed saline wash/replacement and pre-warmed slide!).",
    distractorNotes: [
      "Saline plasma replacement corrects turbid plasma interferences (severe lipemia or icterus) where hemoglobin itself is falsely elevated; here plasma is clear and Hb is the ONLY accurate red cell index!",
      "True osmotic swelling does not produce an impossible MCHC of 534 g/L—red blood cells cannot biologically pack >365–370 g/L of hemoglobin without crystallizing, so reporting MCV 121 fL releases an unverified artifact.",
      "Bleach flushing and room-temperature saline dilution will not dissociate IgM cold agglutinins bound at 22°C; thermal dissociation at 37°C is required.",
    ],
    sourceCitation:
      "Polansky MLS Review (Hematology Artifacts), Harr Clinical Lab Science Review & CAMLPR 2025 DACUM Hematology (ER)",
    difficulty: "applied",
  },
  {
    id: "p4m-03",
    discipline: "hematology",
    moduleId: "hm-1",
    dacumDomain: "SF",
    dacumCode: "HM-SF",
    stem: "Modern Canadian hematology analyzers measure hemoglobin using cyanide-free sodium lauryl sulfate (SLS-Hb) rather than legacy Drabkin's potassium cyanide reagent. An inpatient specimen with intensely milky (lipemic) plasma runs on this SLS-Hb channel and yields: RBC = 4.40 ×10¹²/L, Hb = 168 g/L, Hct = 0.396 L/L, MCV = 90 fL, and MCHC = 424 g/L. What chemical safety hazard did SLS-Hb eliminate, and why does this specimen still violate the Rule of Three?",
    options: [
      "SLS-Hb eliminated flammable methanol vapor from the Hb chamber; the Rule of Three failed because chylomicrons shrink RBC volume, requiring 37°C warming",
      "SLS-Hb eliminated biohazardous viral transmission in waste lines; the Rule of Three failed because triglycerides lyse RBCs, requiring immediate specimen rejection",
      "SLS-Hb eliminated mercury-based heavy metal waste; the Rule of Three failed because SLS-Hb cannot bind fetal hemoglobin, requiring manual cyanmethemoglobin backup",
      "SLS-Hb eliminated toxic cyanide waste and HCN gas risk; lipemia still scatters light (↑Hb, ↑MCHC), requiring saline plasma replacement",
    ],
    correctIndex: 3,
    analogyRationale:
      "Legacy Drabkin's reagent was like keeping a locked bottle of poison under the sink—if cyanide-containing analyzer waste accidentally mixed with acidic cleaning solutions in drain traps, it could release deadly hydrogen cyanide (HCN) gas! Switching to cyanide-free SLS-Hb (a gentle soap-like surfactant) eliminated cyanide toxicity completely. Yet SLS-Hb still shines a beam of light through the cuvette (spectrophotometry at ~535–555 nm), so milky chylomicrons act like thick fog blocking the light—tricking the analyzer into reading a bogus sky-high Hb (168 g/L vs Rule-of-Three expected ~132 g/L, since 0.396 L/L ÷ 0.003 = 132 g/L!). Centrifuging the tube, replacing the exact volume of milky plasma with clear isotonic saline, and re-running the Hb clears the fog cleanly!",
    distractorNotes: [
      "Methanol is used in Romanowsky smear fixation, not hemoglobin photometry, and warming a lipemic tube at 37°C does not clear lipid turbidity.",
      "SLS surfactant lyses RBCs intentionally to release hemoglobin; hypertriglyceridemia does not require rejecting an otherwise valid CBC when isotonic saline plasma replacement restores accurate Hb and MCHC.",
      "SLS-Hb converts all normal and variant hemoglobins (including HbF and sulfhemoglobin) without mercury reagents; legacy cyanmethemoglobin is NOT brought back for lipemia.",
    ],
    sourceCitation:
      "Rodak's Hematology 6th Ed. (SLS-Hb & Lipemia Correction), WHMIS 2015 Chemical Safety & CAMLPR 2025 DACUM Hematology (SF)",
    is2026Update: true,
    canadaUpdateNote:
      "Canadian clinical laboratories have largely phased out toxic cyanide-based Drabkin's reagent in favor of cyanide-free SLS-Hb on automated analyzers to eliminate WHMIS acute cyanide toxicity and HCN acid-contact hazards, while retaining plasma saline replacement for spectrophotometric lipemia interference.",
    difficulty: "applied",
  },
  {
    id: "p4m-04",
    discipline: "hematology",
    moduleId: "hm-2",
    dacumDomain: "QA",
    dacumCode: "HM-QA",
    stem: "During morning hematology quality control on two automated Wright-Giemsa stainers, Slide A displays overly bright orange-pink red blood cells with pale, washed-out leukocyte nuclei, whereas Slide B displays muddy slate-blue red blood cells, excessively dark purple-black leukocyte nuclei, and eosinophil granules appearing deep gray-blue. What are the respective root causes and required QA corrective actions?",
    options: [
      "Slide A has an alkaline buffer (>7.0) and Slide B has an acidic buffer (<6.4); adjust both buffers to pH 7.4 and proceed with patient reporting",
      "Slide A = acidic buffer (<6.4) and Slide B = alkaline buffer (>7.0); correct Sorensen buffer to pH 6.4–6.8 and pass QC before reporting",
      "Slide A indicates methanol evaporation and Slide B indicates slide drying humidity; wipe both slides with xylene and repeat manual differentials",
      "Slide A and Slide B both reflect normal biological variation in patient plasma protein; document a comment and release patient differentials without re-staining",
    ],
    correctIndex: 1,
    analogyRationale:
      "Think of Wright-Giemsa staining as a tug-of-war between two dyes: acidic orange-pink Eosin (which loves basic hemoglobin) and basic blue-purple Methylene Blue/Azure (which loves acidic nuclear DNA and RNA). Remember the foolproof pH rule: 'Acid = Pink (A-P), Alkaline = Blue (A-B)!' When buffer pH drops below 6.4 (too acidic), extra H⁺ ions supercharge hemoglobin's affinity for pink eosin while blocking blue methylene blue—producing neon-pink RBCs and ghostly pale nuclei (Slide A). When buffer pH climbs above 7.0 (too alkaline), basic blue dye dominates everything—turning RBCs muddy slate-blue and leukocyte nuclei ink-black (Slide B). Always verify buffer pH strictly at 6.4–6.8 and pass QC before reporting any patient smear!",
    distractorNotes: [
      "This reverses the Acid=Pink / Alkaline=Blue rule, and a pH of 7.4 is too alkaline for standard Wright-Giemsa staining (target is pH 6.4–6.8).",
      "Water contamination in methanol causes refractile 'punch-hole' drying artifacts on RBCs (not classic acid vs. alkaline pH shifts), and wiping a Romanowsky smear with xylene does not fix stain pH.",
      "High plasma proteins (e.g., myeloma) can impart a bluish smear background, but morning QC slides use standardized control/normal blood—systematic stain failure must be corrected and re-verified before patient reporting.",
    ],
    sourceCitation:
      "Rodak's Hematology 6th Ed. (Ch. 15 Routine Blood Smear Staining) & CAMLPR 2025 DACUM Hematology (QA)",
    difficulty: "applied",
  },
  {
    id: "p4m-05",
    discipline: "hematology",
    moduleId: "hm-2",
    dacumDomain: "PT",
    dacumCode: "HM-PT",
    stem: "Which pairing ACCURATELY matches all four classic red blood cell inclusions to their biochemical composition and definitive laboratory stain/visualization requirement?",
    options: [
      "Heinz bodies = precipitated RNA (Wright-Giemsa); Pappenheimer bodies = DNA remnants (crystal violet); Howell-Jolly bodies = iron (Prussian blue); Basophilic stippling = denatured hemoglobin (Wright-Giemsa)",
      "Heinz bodies = iron aggregates (Prussian blue); Pappenheimer bodies = denatured hemoglobin (supravital crystal violet); Howell-Jolly bodies = precipitated RNA (Wright-Giemsa); Basophilic stippling = nuclear DNA (Wright-Giemsa)",
      "Heinz bodies = nuclear DNA (Wright-Giemsa); Pappenheimer bodies = precipitated RNA (Wright-Giemsa); Howell-Jolly bodies = denatured hemoglobin (supravital new methylene blue); Basophilic stippling = non-heme iron (Prussian blue)",
      "Heinz = denatured Hb (supravital crystal violet); Pappenheimer = iron (Prussian blue); Howell-Jolly = DNA (Wright); Basophilic stippling = RNA (Wright)",
    ],
    correctIndex: 3,
    analogyRationale:
      "Think of each RBC inclusion as a different type of leftover cargo inside the delivery truck: Howell-Jolly bodies are single dense purple marbles of leftover nuclear DNA (normally plucked out by the spleen's pitting security guard); Basophilic stippling is blue-purple sawdust of clumped ribosomal RNA (think lead poisoning or thalassemia); Pappenheimer bodies are rusty iron filings sitting in small clusters at the cell edge (proved as true iron when Perls' Prussian blue turns them vivid turquoise!); and Heinz bodies are clumps of heat-damaged/oxidized hemoglobin (as in G6PD crisis) that wear an invisibility cloak under standard Wright-Giemsa—you can ONLY unmask them using a supravital stain like crystal violet or brilliant cresyl blue!",
    distractorNotes: [
      "Heinz bodies are denatured precipitated hemoglobin (NOT RNA) and CANNOT be seen on routine Wright-Giemsa smears.",
      "Pappenheimer bodies are non-heme iron aggregates (confirmed by Prussian blue, where the cells are called siderocytes), not denatured hemoglobin.",
      "Howell-Jolly bodies are nuclear DNA remnants clearly visible on routine Wright-Giemsa smears, whereas basophilic stippling is aggregated ribosomal RNA (not iron).",
    ],
    sourceCitation:
      "Elsevier MLS Exam Review (Hematology Inclusions), Rodak's Hematology 6th Ed. & CAMLPR 2025 DACUM Hematology (PT)",
    difficulty: "foundational",
  },
  {
    id: "p4m-06",
    discipline: "hematology",
    moduleId: "hm-2",
    dacumDomain: "ER",
    dacumCode: "HM-ER",
    stem: "A newborn with severe hemolytic disease of the fetus and newborn (HDFN) is analyzed on a backup 3-part impedance hematology analyzer (lacking an automated optical/fluorescent NRBC channel). The analyzer outputs an uncorrected WBC = 36.0 ×10⁹/L and flags an abnormal left-shoulder peak that fails to start at baseline at the 35 fL lower WBC threshold. A manual 100-WBC peripheral smear differential reveals 80 nucleated RBCs (nRBCs) per 100 WBCs. What is the exact corrected WBC count, and how do modern 2026 Canadian analyzers prevent this error?",
    options: [
      "Corrected WBC = 20.0 ×10⁹/L; modern analyzers use fluorescent/optical channels to auto-subtract nRBCs",
      "Corrected WBC = 28.8 ×10⁹/L; modern Canadian analyzers warm the WBC dilution chamber to 45°C to dissolve nRBC nuclei before impedance counting",
      "Corrected WBC = 45.0 ×10⁹/L; modern Canadian analyzers convert nRBCs into reticulocytes via new methylene blue lysis prior to impedance sizing",
      "Corrected WBC = 64.8 ×10⁹/L; no correction is necessary unless >100 nRBCs per 100 WBCs are counted on the smear",
    ],
    correctIndex: 0,
    analogyRationale:
      "In a classic impedance WBC chamber, a lysing detergent strips off all red cell membranes so empty RBCs vanish—except nucleated RBCs (nRBCs) leave behind sturdy 35–50 fL nuclei that sneak past the 35 fL WBC bouncer and trigger that unmistakable left-shoulder jam right at the front door of the WBC histogram! Using the classic formula: Corrected WBC = Uncorrected WBC × 100 ÷ (100 + nRBCs) = 36.0 × 100 ÷ (100 + 80) = 3,600 ÷ 180 = 20.0 ×10⁹/L. Modern Canadian 5-part/6-part analyzers (Sysmex XN, Beckman DxH, Abbott Alinity) pair fluorescence staining with laser scatter to spot nRBC nuclei directly and automatically report both the corrected WBC and absolute nRBC count!",
    distractorNotes: [
      "28.8 ×10⁹/L miscalculates the denominator (100 + 80 = 180, not 125), and analyzers do not heat the WBC bath to 45°C to dissolve nRBC nuclei.",
      "nRBCs inflate the uncorrected impedance WBC count, so correcting for nRBCs MUST decrease—never increase—the reported WBC count (45.0 and 64.8 ×10⁹/L move in the wrong direction).",
      "Laboratories typically apply manual nRBC correction whenever ≥5 nRBCs per 100 WBCs are observed on an impedance-only analyzer (not waiting until >100 nRBCs).",
    ],
    sourceCitation:
      "Rodak's Hematology 6th Ed. (Automated Cell Counting & Histograms) & CAMLPR 2025 DACUM Hematology (ER)",
    is2026Update: true,
    canadaUpdateNote:
      "Contemporary Canadian core hematology analyzers automatically separate and subtract nRBCs using dedicated optical/fluorescent channels, but MLTs must still recognize the 35 fL impedance left-shoulder histogram flag and calculate Corrected WBC = WBC × 100 / (100 + nRBCs) on backup instruments or verification audits.",
    difficulty: "case",
  },
  {
    id: "p4m-07",
    discipline: "hematology",
    moduleId: "hm-3",
    dacumDomain: "EI",
    dacumCode: "HM-EI",
    stem: "A 66-year-old man receiving isoniazid (INH) therapy for latent tuberculosis develops fatigue and progressive anemia. Canadian SI laboratory results show: Hb = 94 g/L, RBC = 4.10 ×10¹²/L, MCV = 76 fL, RDW = 20.8%, Serum Iron = 34 µmol/L (ref 11–31), TIBC = 44 µmol/L (ref 45–81), Transferrin Saturation = 77%, and Serum Ferritin = 620 µg/L (ref 30–300). The peripheral smear reveals a dimorphic RBC population (microcytic hypochromic cells mixed with normocytic cells) and Pappenheimer bodies. Which diagnosis and confirmatory bone marrow finding best explain this iron profile?",
    options: [
      "Iron Deficiency Anemia (IDA); absent stainable marrow iron with markedly increased TIBC and Mentzer Index <13",
      "Anemia of Chronic Inflammation (ACD); hepcidin-mediated macrophage iron sequestration causing low serum iron, low TIBC, and abundant macrophage iron without mitochondrial rings",
      "Acquired Sideroblastic Anemia (B₆/ALA synthase inhibition); marrow Prussian blue shows ≥15% ringed sideroblasts",
      "Beta-Thalassemia Minor; erythroid hyperplasia with Mentzer Index = 18.5 and elevated HbA₂ >3.5% on HPLC",
    ],
    correctIndex: 2,
    analogyRationale:
      "Picture building hemoglobin inside an erythroblast like assembling cars on a factory line: Iron is the steel and Protoporphyrin is the car frame. In Iron Deficiency Anemia (IDA), the warehouse is completely out of steel (↓Fe, ↓ferritin, ↑TIBC). In Anemia of Inflammation (ACD), hepcidin locks the steel inside macrophage vaults (↓Fe, ↓TIBC, ↑ferritin). In Beta-Thalassemia Trait, the Mentzer Index is <13 (high RBC count, normal iron/ferritin, ↑HbA₂). But here, isoniazid depleted vitamin B₆—shutting down ALA synthase so the factory can't weld protoporphyrin frames! Iron keeps piling up uselessly inside erythroblast mitochondria like rusty steel necklaces wrapped around the nucleus—creating textbook Prussian blue–positive ringed sideroblasts and an iron-overload profile (↑Fe, ↑ferritin, ↑saturation, ↓TIBC)!",
    distractorNotes: [
      "Iron Deficiency Anemia produces LOW serum iron, LOW ferritin, and HIGH TIBC (the exact inverse of this patient's iron-overload pattern), and IDA has a Mentzer Index >13 (not <13).",
      "Anemia of Chronic Inflammation (ACD) produces LOW serum iron alongside low TIBC and elevated ferritin because hepcidin blocks ferroportin iron export; ACD does not elevate serum iron to 34 µmol/L or transferrin saturation to 77%.",
      "Beta-thalassemia minor shows a Mentzer Index <13 (here 76 ÷ 4.10 = 18.5), normal RDW, and normal—not dramatically overloaded—iron saturation.",
    ],
    sourceCitation:
      "Rodak's Hematology 6th Ed. (Microcytic Anemias & Sideroblastic Anemia), Harr Review & CAMLPR 2025 DACUM Hematology (EI)",
    difficulty: "case",
  },
  {
    id: "p4m-08",
    discipline: "hematology",
    moduleId: "hm-3",
    dacumDomain: "PT",
    dacumCode: "HM-PT",
    stem: "A 61-year-old patient with Stage 5 chronic kidney disease (CKD) has the following Canadian SI CBC and reticulocyte results: RBC = 2.50 ×10¹²/L, Hb = 75 g/L, Hct = 0.225 L/L (reference 0.450 L/L), MCV = 90 fL, MCHC = 333 g/L, and automated Reticulocytes = 1.6% (shift maturation factor at Hct 0.225 L/L = 2.0 days). What are the accurately calculated SI Absolute Reticulocyte Count, Reticulocyte Production Index (RPI), and underlying hematopoietic mechanism?",
    options: [
      "Absolute Reticulocytes = 400 ×10⁹/L; RPI = 3.2; hyperproliferative bone marrow response driven by excessive hepatic erythropoietin secretion",
      "Absolute Reticulocytes = 40 ×10⁹/L; RPI = 0.4 (<2.0); hypoproliferative anemia from decreased renal peritubular EPO",
      "Absolute Reticulocytes = 16 ×10⁹/L; RPI = 0.8; intravascular hemolysis with accelerated maturation of pronormoblasts in the spleen",
      "Absolute Reticulocytes = 80 ×10⁹/L; RPI = 1.6; adequate bone marrow compensation because the raw reticulocyte percentage exceeds 1.5%",
    ],
    correctIndex: 1,
    analogyRationale:
      "Think of renal peritubular interstitial cells as the oxygen-sensor dispatchers of the body: whenever tissue oxygen drops, they release Erythropoietin (EPO)—the megaphone telling bone marrow erythroid progenitors (BFU-E/CFU-E) to ramp up red blood cell production! In advanced CKD, damaged kidneys lose their EPO megaphone, so even though the patient's Hb has dropped to 75 g/L (notice the normocytic, normochromic Rule of Three holds cleanly: 75 × 0.003 = 0.225 L/L!), the marrow stays silent. Let's check the SI math step by step: (1) Absolute Retics = 2.50 ×10¹²/L × 0.016 = 0.040 ×10¹²/L = 40 ×10⁹/L; (2) Corrected Retic Count (CRC) = 1.6% × (0.225 ÷ 0.450) = 0.8%; (3) RPI = 0.8 ÷ 2.0 = 0.4 (<2.0 = textbook hypoproliferative failure!).",
    distractorNotes: [
      "400 ×10⁹/L shifts the decimal point by a factor of 10 (2.50 × 10¹² × 0.016 = 40 ×10⁹/L), and EPO is synthesized primarily (~90%) by renal peritubular interstitial cells, not the liver, in adults.",
      "16 ×10⁹/L ignores the RBC multiplier (using raw 1.6% directly), and dividing 0.8 by 2.0 yields RPI = 0.4 (not 0.8), reflecting hypoproliferation rather than hemolysis.",
      "Raw reticulocyte percentage (1.6%) is falsely reassuring in severe anemia because the denominator of mature RBCs has shrunk by half; you must adjust for both Hct (÷2) and marrow shift time (÷2.0 days), giving RPI = 0.4.",
    ],
    sourceCitation:
      "Rodak's Hematology 6th Ed. (Erythropoiesis & Reticulocyte Evaluation) & CAMLPR 2025 DACUM Hematology (PT)",
    difficulty: "case",
  },
  {
    id: "p4m-09",
    discipline: "hematology",
    moduleId: "hm-3",
    dacumDomain: "SC",
    dacumCode: "HM-SC",
    stem: "A 74-year-old inpatient admitted with severe bacterial pneumonia (CRP = 148 mg/L) has microcytic anemia: Hb = 92 g/L, RBC = 3.60 ×10¹²/L, MCV = 71 fL (Mentzer Index = 19.7), RDW = 18.4%, late-afternoon Serum Iron = 5 µmol/L, and Serum Ferritin = 68 µg/L (adult reference 30–300 µg/L). Why does this 'normal' ferritin fail to exclude concomitant Iron Deficiency Anemia (IDA), and which specimen-timing and biomarker strategy best clarifies iron status?",
    options: [
      "Ferritin is a positive acute-phase reactant masking IDA; assess sTfR (rises in IDA) and draw fasting morning iron",
      "Ferritin is a negative acute-phase reactant that drops during pneumonia; draw serum iron at midnight when diurnal levels peak and confirm β-thalassemia trait because Mentzer Index is 19.7",
      "Ferritin is completely unaffected by infection; therefore a value of 68 µg/L definitively rules out iron deficiency and confirms pure Anemia of Chronic Disease",
      "Serum iron is unaffected by diurnal variation or hemolysis; simply repeat the ferritin in a K₂EDTA plasma tube to eliminate CRP interference",
    ],
    correctIndex: 0,
    analogyRationale:
      "Think of serum ferritin as a fuel-gauge needle that gets bumped upward whenever the 'fire alarm' (IL-6 inflammation, CRP 148 mg/L) rings! Even if the patient's iron fuel tank is nearly bone-dry (high RDW 18.4% and Mentzer Index 71 ÷ 3.60 = 19.7 > 13, pointing away from thalassemia trait), acute pneumonia artificially props ferritin up into the 68 µg/L 'normal' zone. Measuring Soluble Transferrin Receptor (sTfR)—the extra iron-catching antennas that starving erythroid precursors sprout regardless of inflammation—unmasks true concomitant IDA (↑sTfR)! Meanwhile, serum iron has a steep circadian rhythm (highest in the morning, dropping 30–50% by late afternoon), so morning fasting collection is essential for accurate iron studies.",
    distractorNotes: [
      "Ferritin is a POSITIVE (not negative) acute-phase reactant, serum iron peaks in the morning (not midnight), and a Mentzer Index of 19.7 (>13) argues AGAINST β-thalassemia trait (<13).",
      "Treating a ferritin of 68 µg/L during active severe inflammation (CRP 148 mg/L) as proof of replete stores is a classic diagnostic trap—clinical guidelines note ferritin <100 µg/L can still reflect iron deficiency in inflammatory states.",
      "Serum iron exhibits marked diurnal variation and is invalidated by K₂EDTA (EDTA chelates divalent/trivalent metal ions and ruins iron assays!).",
    ],
    sourceCitation:
      "Rodak's Hematology 6th Ed. (Iron Kinetics & ACD vs. IDA), Choosing Wisely Canada & CAMLPR 2025 DACUM Hematology (SC)",
    difficulty: "applied",
  },
  {
    id: "p4m-10",
    discipline: "hematology",
    moduleId: "hm-4",
    dacumDomain: "EI",
    dacumCode: "HM-EI",
    stem: "A 58-year-old strict vegan presents with fatigue, glossitis, and symmetric tingling/loss of vibration sense in both feet. Canadian SI results show: Hb = 78 g/L, MCV = 122 fL, WBC = 3.1 ×10⁹/L, PLT = 98 ×10⁹/L, peripheral smear showing oval macrocytes and 6-to-8-lobed hypersegmented neutrophils, elevated Serum Methylmalonic Acid (MMA), and elevated Homocysteine. Why is starting empiric folic acid monotherapy dangerous in this patient, and how does this smear contrast with non-megaloblastic macrocytosis?",
    options: [
      "Folic acid triggers acute intravascular hemolysis in B₁₂ deficiency; non-megaloblastic macrocytosis shows even more hypersegmented neutrophils and MCV >130 fL",
      "Elevated MMA specifically diagnoses isolated folate deficiency; starting folic acid causes iron overload, whereas non-megaloblastic macrocytosis shows oval macrocytes and pancytopenia",
      "Vitamin B₁₂ deficiency (↑MMA + ↑homocysteine); folate alone masks anemia while demyelination progresses (vs. round macrocytes/normal neutrophils in non-megaloblastic)",
      "Both B₁₂ and folate deficiency elevate MMA identically; folic acid monotherapy is safe once hemoglobin climbs above 90 g/L",
    ],
    correctIndex: 2,
    analogyRationale:
      "Imagine Vitamin B₁₂ holding TWO critical master keys: Key #1 unlocks DNA replication (shared with Folate via methionine synthase—fixing homocysteine), and Key #2 EXCLUSIVELY unlocks myelin nerve insulation (methylmalonyl-CoA mutase—clearing methylmalonic acid/MMA!). When B₁₂ runs out, BOTH homocysteine AND MMA pile up, nuclear maturation stalls behind cytoplasmic growth (oval macrocytes + ≥6-lobed hypersegmented neutrophils + pancytopenia), and spinal cord nerves lose insulation. Handing this patient folate alone is like painting over a flashing dashboard engine light—it temporarily masks the anemia while the silent nerve engine seizes irreversibly! Contrast that with non-megaloblastic macrocytosis (alcohol, liver disease, hypothyroidism): DNA synthesis is intact, so cells are round macrocytes (often with target cells), MCV rarely exceeds 110 fL, and neutrophils remain normally segmented.",
    distractorNotes: [
      "Folate does not cause intravascular hemolysis, and hypersegmented neutrophils with MCV >115–120 fL are hallmarks of megaloblastic (impaired DNA synthesis)—NOT non-megaloblastic—macrocytosis.",
      "Isolated folate deficiency elevates homocysteine ONLY with a NORMAL MMA; only Vitamin B₁₂ deficiency elevates MMA.",
      "Folate deficiency does NOT elevate MMA, and treating B₁₂ deficiency with folate alone risks permanent subacute combined degeneration of the spinal cord.",
    ],
    sourceCitation:
      "Rodak's Hematology 6th Ed. (Megaloblastic Anemias), Harr Clinical Lab Science Review & CAMLPR 2025 DACUM Hematology (EI)",
    difficulty: "case",
  },
  {
    id: "p4m-11",
    discipline: "hematology",
    moduleId: "hm-4",
    dacumDomain: "RC",
    dacumCode: "HM-RC",
    stem: "A 34-year-old woman presents to the Emergency Department with acute confusion, fever, and petechiae. Verified clot-free Canadian SI results reveal: Hb = 68 g/L, PLT = 14 ×10⁹/L, Reticulocytes = 11.2%, Haptoglobin <0.08 g/L (undetectable), LDH = 2,420 U/L, Unconjugated Bilirubin = 54 µmol/L, normal PT/INR (1.0), normal aPTT (29 s), and normal fibrinogen (3.4 g/L). Peripheral smear shows 6–8 schistocytes per high-power field with polychromasia. What is the suspected diagnosis, immediate MLT communication duty, and contrast with Hereditary Spherocytosis (HS)?",
    options: [
      "Disseminated Intravascular Coagulation (DIC); file a routine electronic report for morning hematology rounds, whereas HS requires a positive acidified serum (Ham) test",
      "Suspected TTP (ADAMTS13 deficiency); immediately phone critical platelets and schistocytes for urgent plasma exchange (vs. spherocytes/EMA flow cytometry in HS)",
      "G6PD oxidative hemolytic crisis; release the results after performing a supravital crystal violet stain for bite cells and Heinz bodies, whereas TTP always shows markedly prolonged PT and aPTT",
      "Cold Autoimmune Hemolytic Anemia; warm the tube at 37°C to eliminate the schistocyte artifact before calling the clinical team",
    ],
    correctIndex: 1,
    analogyRationale:
      "In TTP, missing ADAMTS13 'molecular scissors' leave sticky ultra-large vWF ribbons stretched across tiny blood vessels—trapping platelets into microvascular logjams (PLT plunges to 14 ×10⁹/L) and slicing passing red blood cells right in half like wires slicing cheese (6–8 schistocytes/HPF, crashing haptoglobin <0.08 g/L, skyrocketing LDH 2,420 U/L, and spiking indirect bilirubin!). Crucially, coagulation factors are NOT consumed (normal PT/INR, aPTT, and fibrinogen—ruling out DIC!). Untreated TTP carries >90% mortality, so picking up the phone IMMEDIATELY for critical read-back triggers life-saving therapeutic plasma exchange. By contrast, Hereditary Spherocytosis shows spherical RBCs (not sheared fragments), elevated MCHC, and modern 2026 Canadian diagnosis via eosin-5-maleimide (EMA) binding flow cytometry (replacing legacy labor-intensive osmotic fragility testing!).",
    distractorNotes: [
      "DIC consumes coagulation factors and fibrinogen (producing prolonged PT/INR, prolonged aPTT, and low fibrinogen), and suspected TTP with PLT 14 ×10⁹/L + schistocytes is an immediate life-threatening emergency—never left for morning rounds.",
      "G6PD crisis produces bite cells, blister cells, and crystal violet–positive Heinz bodies (not heavy schistocytes with severe thrombocytopenia PLT 14 ×10⁹/L), and TTP characteristically has normal PT/aPTT.",
      "Schistocytes are irreversible mechanically sheared RBC fragments, not reversible cold agglutinin clumps; warming at 37°C will not remove them and dangerously delays life-saving therapy.",
    ],
    sourceCitation:
      "Rodak's Hematology 6th Ed. (MAHA/TTP & HS), ISTH/Canadian TTP Guidelines & CAMLPR 2025 DACUM Hematology (RC)",
    is2026Update: true,
    canadaUpdateNote:
      "Modern Canadian reference hematology laboratories favor rapid, high-sensitivity eosin-5-maleimide (EMA) binding flow cytometry over legacy incubated Osmotic Fragility Testing (OFT) for Hereditary Spherocytosis, while immediate critical telephone escalation for newly identified schistocytes with severe thrombocytopenia remains mandatory to prevent fatal TTP.",
    difficulty: "case",
  },
  {
    id: "p4m-12",
    discipline: "hematology",
    moduleId: "hm-4",
    dacumDomain: "QA",
    dacumCode: "HM-QA",
    stem: "During a hemoglobinopathy evaluation using an AFSC control hemolysate on both gels, an adult patient's alkaline cellulose acetate electrophoresis (pH 8.6; cathode-to-anode order C–S–F–A) exhibits a prominent band in the 'A' position and a second 42% band in the 'S' position. Reflex sodium dithionite sickle solubility screening is NEGATIVE, and confirmatory acid citrate agar electrophoresis (pH 6.2; cathode-to-anode order F–A–S–C) shows the abnormal band migrating cleanly with HbA (leaving ZERO band in the acid S lane). What is the verified interpretation and QA role of the AFSC control?",
    options: [
      "Confirmed Sickle Cell Trait (HbAS); the AFSC control only monitors buffer temperature and may be omitted once per month",
      "Confirmed Hemoglobin C Trait (HbAC); HbC comigrates with HbS on alkaline gels and shifts to the F lane on acid citrate agar",
      "Confirmed Hereditary Persistence of Fetal Hemoglobin (HPFH); HbF always migrates in the S position on alkaline gels",
      "HbD or HbG trait (comigrates with HbS on alkaline, moves to A on acid, solubility-negative); AFSC validates band positions each run",
    ],
    correctIndex: 3,
    analogyRationale:
      "Picture Alkaline electrophoresis (pH 8.6, 'C-S-F-A' toward the anode—mnemonic: 'Crawling Slow, Fast Ahead') as a crowded airport lane where look-alikes walk together: HbS, HbD, and HbG all share the 'S' lane (while HbC, HbE, HbO-Arab, and HbA₂ share the 'C' lane!). To separate impostors from true HbS, you run two checks: (1) Sodium dithionite solubility (ONLY HbS—and ultra-rare sickling variants like HbC-Harlem—precipitate to turn cloudy; HbD/HbG stay crystal clear!); and (2) Acid citrate agar (pH 6.2, 'F-A-S-C'), where true HbS stays parked in the S lane while HbD and HbG jump right back over into the A lane! Running an AFSC control hemolysate on every gel acts as your physical ruler proving migration accuracy before any patient variant is reported.",
    distractorNotes: [
      "True Sickle Cell Trait (HbAS) gives a POSITIVE (cloudy) sodium dithionite test AND stays in the S position on acid citrate agar; AFSC control must run with every electrophoretic batch/gel.",
      "HbC migrates in the C lane (NOT the S lane) on both alkaline (C–S–F–A) and acid (F–A–S–C) gels—HbE and HbO-Arab are the variants that comigrate with HbC on alkaline agar and shift to A on acid agar.",
      "HbF migrates in its own distinct F position on both alkaline (C–S–F–A) and acid (F–A–S–C) gels, never in the S lane.",
    ],
    sourceCitation:
      "Polansky MLS Review (Hemoglobin Electrophoresis), Rodak's Hematology 6th Ed. & CAMLPR 2025 DACUM Hematology (QA)",
    difficulty: "applied",
  },
  {
    id: "p4m-13",
    discipline: "hematology",
    moduleId: "hm-5",
    dacumDomain: "PT",
    dacumCode: "HM-PT",
    stem: "A 49-year-old inpatient hospitalized with necrotizing pneumococcal pneumonia develops a marked leukocytosis of WBC = 58.4 ×10⁹/L. Peripheral blood smear review shows predominantly mature segmented neutrophils and bands, a modest left shift (metamyelocytes 6%, myelocytes 3%, blasts 0%), prominent dark-purple primary granules (toxic granulation), pale sky-blue oval peripheral cytoplasmic inclusions (Döhle bodies), cytoplasmic vacuoles, no Auer rods, and 0% basophils. Which finding best differentiates this benign reactive process from Chronic Myeloid Leukemia (CML)?",
    options: [
      "Markedly DECREASED Leukocyte Alkaline Phosphatase (LAP) score (<20), presence of t(9;22) BCR::ABL1 translocation, and absolute basophilia (>2.0 ×10⁹/L)",
      "Presence of multiple Auer rods inside myelocytes and a prominent myelocyte peak exceeding segmented neutrophils",
      "A markedly decreased LAP score combined with 25% circulating myeloblasts and severe thrombocytopenia",
      "Markedly ELEVATED LAP score (>100), absent BCR::ABL1, toxic granulation/Döhle bodies, and no basophilia",
    ],
    correctIndex: 3,
    analogyRationale:
      "Think of a Leukemoid Reaction as a town's emergency volunteer fire brigade scrambling rapidly out of the station during a massive wildfire (pneumonia): the neutrophils rush out wearing heavy combat gear—dark primary granules (toxic granulation), pale-blue rough-ER RNA patches (Döhle bodies), and phagocytic vacuoles—and they are chemically fired up with a SKY-HIGH Leukocyte Alkaline Phosphatase (LAP) score! Crucially, there are NO Auer rods, NO basophilia/eosinophilia, and NO BCR::ABL1 fusion gene. By contrast, CML is an unregulated clonal factory spitting out tired, enzyme-depleted neutrophils (LOW LAP score!) alongside a signature 'myelocyte bulge' plus prominent basophils and eosinophils driven by the Philadelphia chromosome t(9;22) BCR::ABL1!",
    distractorNotes: [
      "Low LAP score, t(9;22) BCR::ABL1, and absolute basophilia are hallmarks of Chronic Myeloid Leukemia (CML), NOT a benign reactive leukemoid reaction.",
      "Auer rods are crystalline fused azurophilic granules diagnostic of myeloid malignancy (AML / high-grade MDS), NEVER seen in benign reactive leukemoid reactions.",
      "25% circulating myeloblasts with low LAP indicates acute myeloid leukemia or CML blast crisis, not a reactive leukemoid reaction.",
    ],
    sourceCitation:
      "Rodak's Hematology 6th Ed. (Nonmalignant Leukocyte Disorders) & CAMLPR 2025 DACUM Hematology (PT)",
    difficulty: "case",
  },
  {
    id: "p4m-14",
    discipline: "hematology",
    moduleId: "hm-5",
    dacumDomain: "PR",
    dacumCode: "HM-PR",
    stem: "During a busy evening shift, an MLT reviews two challenging smears: Smear #1 (a 19-year-old with fever and sore throat) shows abundant large lymphocytes with abundant pale-blue cytoplasm scalloping around adjacent RBCs (Downey Type II reactive lymphocytes), while Smear #2 (a 72-year-old with macrocytic anemia and thrombocytopenia) shows numerous hypogranular bilobed 'pince-nez' neutrophils alongside 4% suspicious immature mononuclear cells. How should the MLT differentiate benign Pelger-Huët from acquired pseudo-Pelger-Huët, and what is the professional reporting action for Smear #2?",
    options: [
      "Congenital Pelger-Huët has normal chromatin/granules vs. hypogranular pseudo-Pelger-Huët (MDS/AML); refer Smear #2 for pathologist review",
      "Release Smear #2 immediately as 'Benign congenital Pelger-Huët anomaly with reactive Downey II lymphocytes' to protect evening turnaround time metrics",
      "Congenital Pelger-Huët anomaly causes fatal neutrophil killing defects requiring immediate reverse isolation, whereas Downey Type II cells confirm Acute Lymphoblastic Leukemia",
      "Recount Smear #2 as a 50-cell manual differential excluding all hypogranular neutrophils so the automated analyzer differential can auto-verify",
    ],
    correctIndex: 0,
    analogyRationale:
      "Distinguishing a harmless look-alike from a red-flag malignancy is where clinical judgment and professionalism shine! Benign congenital Pelger-Huët anomaly is an inherited autosomal-dominant quirk where neutrophils wear tidy 'pince-nez' spectacles (bilobed nuclei) with healthy, densely clumped chromatin, normal pink secondary granules, and totally normal germ-fighting function. By contrast, acquired pseudo-Pelger-Huët cells (in an older cytopenic patient!) appear pale, washed-out, and hypogranular—a major morphologic alarm bell for Myelodysplastic Neoplasm (MDS) or AML! Similarly, Downey Type II 'ballerina-skirt' reactive lymphocytes hugging RBCs in a febrile teen point to infectious mononucleosis (EBV), NOT leukemia. When you spot dysplastic pseudo-Pelger-Huët cells plus suspicious immature cells, professional CAMLPR accountability means escalating for pathologist peripheral smear review—never guessing to hit a turnaround metric!",
    distractorNotes: [
      "Releasing an unverified benign interpretation on dysplastic hypogranular neutrophils and suspicious immature cells in an elderly cytopenic patient risks missing MDS/AML and violates CAMLPR professional accountability.",
      "Congenital Pelger-Huët neutrophils function completely normally (unlike Chédiak-Higashi or chronic granulomatous disease), and Downey Type II cells are benign reactive cytotoxic T-lymphocytes (not ALL lymphoblasts).",
      "Ignoring or omitting abnormal dysplastic cells to force auto-verification falsifies the differential and compromises patient safety.",
    ],
    sourceCitation:
      "Rodak's Hematology 6th Ed. (Benign vs. Dysplastic Leukocytes), WHO 2022 MDS Morphology & CAMLPR 2025 DACUM Hematology (PR)",
    difficulty: "applied",
  },
  {
    id: "p4m-15",
    discipline: "hematology",
    moduleId: "hm-5",
    dacumDomain: "SF",
    dacumCode: "HM-SF",
    stem: "A turbid cerebrospinal fluid (CSF) specimen from an adult with fever, nuchal rigidity, and suspected bacterial meningitis arrives for manual cell count and Cytospin differential. After gently mixing, you prepare a 1:10 dilution in 3% acetic acid and count 48 nucleated cells across 4 large corner WBC squares (total volume = 0.4 µL) on an Improved Neubauer hemocytometer. Which Canadian biosafety containment practice AND exact Canadian SI WBC count are required?",
    options: [
      "Vortex the CSF vigorously on the open bench before loading an unsealed Cytospin rotor; WBC = 120 ×10⁶/L (0.12 ×10⁹/L)",
      "Use a Class II BSC with sealed Cytospin carriers (aerosol containment) and report WBC = 1,200 ×10⁶/L (1.20 ×10⁹/L)",
      "Heat-fix the wet Cytospin slide over a Bunsen burner inside the BSC before staining; WBC = 480 ×10⁶/L (0.48 ×10⁹/L)",
      "Process on the open hematology bench wearing gloves only since CSF is non-aerosolizing; WBC = 12,000 ×10⁶/L (12.0 ×10⁹/L)",
    ],
    correctIndex: 1,
    analogyRationale:
      "Turbid CSF from suspected meningitis can carry high-consequence aerosol pathogens like Neisseria meningitidis or Mycobacterium tuberculosis! Treating that fluid like a pressurized aerosol can—handling tubes gently inside a certified Class II Biosafety Cabinet and using sealed safety Cytospin cups loaded and unloaded strictly inside the BSC—protects the entire hematology bay. Now let's verify the Neubauer hemocytometer SI math cleanly: Cells/µL = (Cells counted × Dilution Factor) ÷ Volume counted (µL) = (48 × 10) ÷ 0.4 = 480 ÷ 0.4 = 1,200 cells/µL. Because 1 µL = 10⁻⁶ L, 1 cell/µL equals EXACTLY 1 ×10⁶/L in Canadian SI units—so 1,200 cells/µL = 1,200 ×10⁶/L (or 1.20 ×10⁹/L)!",
    distractorNotes: [
      "Vortexing infectious CSF on an open bench or spinning in unsealed rotors creates severe laboratory-acquired meningitis aerosol risks, and 120 ×10⁶/L forgot the 1:10 dilution factor.",
      "Open flames / Bunsen burners are strictly prohibited inside Class II BSCs (disrupting laminar airflow and risking HEPA damage/explosion), and 480 ×10⁶/L omitted dividing by the 0.4 µL chamber volume.",
      "Open-bench processing without aerosol containment violates PHAC Canadian Biosafety Standard guidelines, and 12,000 ×10⁶/L is off by a factor of 10.",
    ],
    sourceCitation:
      "PHAC Canadian Biosafety Standard (3rd Ed.), Strasinger Urinalysis & Body Fluids 7th Ed. & CAMLPR 2025 DACUM Hematology (SF)",
    difficulty: "case",
  },
  {
    id: "p4m-16",
    discipline: "hematology",
    moduleId: "hm-5",
    dacumDomain: "SC",
    dacumCode: "HM-SC",
    stem: "Two body fluid specimens arrive simultaneously: (1) CSF Tubes 1, 2, and 3 from a headache workup appear uniformly pink across all three tubes, and prompt centrifugation leaves a distinctly yellow supernatant (xanthochromia) without clotting; (2) A turbid knee synovial fluid collected in a liquid sodium heparin tube shows intracellular needle-shaped crystals under compensated polarized microscopy that appear bright YELLOW when aligned parallel to the slow axis of the red compensator. How are these two specimens correctly interpreted and handled?",
    options: [
      "CSF indicates a benign traumatic lumbar puncture (RBCs lysed in transit); synovial fluid shows calcium pyrophosphate dihydrate (CPPD) pseudogout crystals (strongly positively birefringent)",
      "CSF indicates traumatic tap requiring immediate specimen rejection; synovial fluid should be recollected in a powdered EDTA tube to preserve needle-shaped cholesterol crystals",
      "CSF = subarachnoid hemorrhage (in vivo xanthochromia); synovial = MSU crystals (needle, strongly negative/yellow parallel) in liquid heparin",
      "CSF xanthochromia confirms viral meningitis; synovial fluid shows monosodium urate crystals that are rhomboid and weakly positively birefringent (blue parallel to the slow axis)",
    ],
    correctIndex: 2,
    analogyRationale:
      "Two classic body-fluid pearls wrapped into one shift! First, a traumatic tap drips fresh blood mainly into Tube 1 and progressively clears by Tube 3 (leaving a crystal-clear supernatant when spun promptly, and may clot from plasma fibrinogen!). By contrast, uniform blood across Tubes 1–3 plus a pale-yellow supernatant (xanthochromia from bilirubin breakdown of RBCs present in vivo for >2–4 hours) signals a true Subarachnoid Hemorrhage (SAH)—always spin promptly so in vitro RBC lysis doesn't create fake xanthochromia! Second, for synovial crystals, remember 'Gout hurts like a NEEDLE—and MSU is Negatively birefringent: Yellow Parallel (think: You Pee uric acid = Yellow Parallel!)'. CPPD (pseudogout) is rhomboid/coffin-lid and weakly Positively birefringent (Blue Parallel). And NEVER use powdered EDTA or oxalate tubes for synovial crystal exams—undissolved anticoagulant powder mimics real crystals under polarized light!",
    distractorNotes: [
      "A traumatic tap clears progressively from Tube 1 to Tube 3 with a clear supernatant upon prompt centrifugation, and CPPD crystals are rhomboid and weakly positively birefringent (blue parallel), not needle-shaped/yellow parallel.",
      "Powdered EDTA or oxalate tubes are strictly avoided for synovial crystal analysis because undissolved powder creates birefringent artifact crystals.",
      "Viral meningitis classically yields clear, colorless CSF (not uniform RBCs with xanthochromia), and this option swaps MSU morphology/birefringence with CPPD.",
    ],
    sourceCitation:
      "Strasinger Urinalysis & Body Fluids 7th Ed. (CSF & Synovial Crystals) & CAMLPR 2025 DACUM Hematology (SC)",
    difficulty: "case",
  },
  {
    id: "p4m-17",
    discipline: "hematology",
    moduleId: "hm-6",
    dacumDomain: "RC",
    dacumCode: "HM-RC",
    stem: "At 02:10, an Emergency Department patient presenting with epistaxis and gum bleeding yields: WBC = 3.6 ×10⁹/L, Hb = 79 g/L, PLT = 18 ×10⁹/L, PT/INR = 2.1, aPTT = 54 s, Fibrinogen = 0.7 g/L, and markedly elevated D-dimer. The manual differential reveals 14% abnormal hypergranular bilobed promyelocytes packed with crisscrossing bundles of Auer rods ('faggot cells'). Under the WHO 5th Edition (2022) / ICC classification, what is the critical diagnosis, blast-threshold rule, and immediate action?",
    options: [
      "APL [PML::RARA t(15;17)]; WHO 2022 requires no ≥20% blast cutoff—phone hematology/ED IMMEDIATELY for urgent ATRA",
      "Myelodysplastic Neoplasm with Increased Blasts (MDS-IB2) because abnormal promyelocytes total only 14% (<20%); hold reporting until bone marrow flow cytometry confirms ≥20% myeloblasts",
      "Chronic Myeloid Leukemia in accelerated phase; routine electronic release is acceptable because the total WBC is only 3.6 ×10⁹/L",
      "Acute Lymphoblastic Leukemia (ALL) with secondary DIC; telephone critical fibrinogen only and defer smear review to morning shift",
    ],
    correctIndex: 0,
    analogyRationale:
      "Bundle-of-sticks Auer rods ('faggot cells') inside bilobed hypergranular promyelocytes paired with bleeding and DIC (crashing fibrinogen 0.7 g/L, prolonged PT/aPTT, PLT 18 ×10⁹/L) is the single highest-urgency morphologic emergency in hematology: Acute Promyelocytic Leukemia (APL, t(15;17) PML::RARA)! Under the 2022 WHO 5th Edition classification, AML with defining genetic abnormalities (including PML::RARA, RUNX1::RUNX1T1, CBFB::MYH11, and NPM1) NO LONGER requires hitting the old rigid ≥20% blast wall—and in APL, abnormal promyelocytes count as blast equivalents! Waiting until morning for molecular confirmation can cost the patient's life from fatal intracranial hemorrhage; picking up the phone IMMEDIATELY lets clinicians start All-Trans Retinoic Acid (ATRA) and aggressive cryoprecipitate/platelet support within minutes!",
    distractorNotes: [
      "WHO 5th Edition (2022) explicitly removed the ≥20% blast cutoff for AML with defining genetic abnormalities such as PML::RARA (APL), and delaying ATRA in suspected APL risks fatal hemorrhagic death.",
      "A low/normal WBC ('aleukemic' presentation) is very common in classic hypergranular APL and NEVER downgrades the emergency; CML does not present with faggot cells and fulminant DIC.",
      "Auer rods are fused primary myeloid granules (MPO-positive), ruling out ALL; failing to immediately notify the clinician of suspected APL promyelocytes is a critical patient-safety miss.",
    ],
    sourceCitation:
      "WHO Classification of Haematolymphoid Tumours 5th Ed. (2022), Rodak's Hematology 6th Ed. & CAMLPR 2025 DACUM Hematology (RC)",
    is2026Update: true,
    canadaUpdateNote:
      "WHO 5th Edition (2022) eliminated the traditional ≥20% blast threshold for AML with defining genetic abnormalities—including APL with PML::RARA [t(15;17)], NPM1, and RUNX1::RUNX1T1—and mandates immediate critical clinical notification whenever suspected APL promyelocytes/faggot cells are identified so ATRA can start immediately.",
    difficulty: "case",
  },
  {
    id: "p4m-18",
    discipline: "hematology",
    moduleId: "hm-6",
    dacumDomain: "ER",
    dacumCode: "HM-ER",
    stem: "A 73-year-old outpatient with Chronic Lymphocytic Leukemia (CLL) has a verified WBC = 84.0 ×10⁹/L. On the standard peripheral wedge smear, 90% of leukocytes are small mature 'soccer-ball' chromatin lymphocytes accompanied by massive numbers of ruptured smudge (basket) cells (>45 smudge cells per 100 intact WBCs), distorting the manual differential. Which bench preparation resolves this fragility artifact accurately?",
    options: [
      "Warm the EDTA tube at 37°C for 30 minutes and spread the smear using a steeper 60° spreader angle",
      "Perform a 1:5 dilution of the EDTA blood in distilled water prior to smearing to equalize osmotic pressure",
      "Count all smudge cells as lymphoblasts and immediately telephone an acute leukemia critical value",
      "Mix 1 drop 22% bovine serum albumin with 4–5 drops EDTA blood and make a gentle smear to stabilize CLL lymphocytes",
    ],
    correctIndex: 3,
    analogyRationale:
      "CLL lymphocytes have abnormally low levels of the structural cytoskeleton protein vimentin—making them like delicate soap bubbles that pop instantly under the shearing edge of a glass spreader slide! Leaving those popped smudge (basket) cells uncounted artificially inflates the percentage of tougher neutrophils, whereas counting them blindly as 'blasts' causes a false-positive acute leukemia panic! Adding 1 drop of 22% bovine serum albumin to 4–5 drops of EDTA blood acts like adding soft cushioning gel around those soap bubbles—stabilizing the fragile CLL cell membranes so they glide smoothly into the monolayer intact for an accurate manual differential!",
    distractorNotes: [
      "Warming at 37°C fixes cold agglutinins (not fragile CLL membranes), and a steeper 60° angle creates an overly thick, unreadable smear that still shears fragile cells.",
      "Distilled water is severely hypotonic and osmotically bursts BOTH red blood cells and leukocytes immediately.",
      "Smudge cells represent mechanically ruptured mature CLL lymphocytes—NEVER call smudge cells lymphoblasts!",
    ],
    sourceCitation:
      "Rodak's Hematology 6th Ed. (Lymphoproliferative Disorders & Albumin Smear Prep) & CAMLPR 2025 DACUM Hematology (ER)",
    difficulty: "applied",
  },
  {
    id: "p4m-19",
    discipline: "hematology",
    moduleId: "hm-6",
    dacumDomain: "PR",
    dacumCode: "HM-PR",
    stem: "An anxious 64-year-old outpatient (Hb = 198 g/L, Hct = 0.595 L/L, PLT = 610 ×10⁹/L) phones the hematology bench directly asking whether his newly resulted JAK2 V617F mutation means he has 'bone marrow cancer (Polycythemia Vera)' and asking why his physician ordered JAK2, CALR, and MPL reflex testing instead of BCR::ABL1. What is the legally and professionally correct Canadian MLT response, and what distinguishes these molecular pathways?",
    options: [
      "Confirm his Polycythemia Vera diagnosis directly over the phone since JAK2 V617F is positive in >95% of PV cases, and advise him to begin weekly phlebotomy",
      "Uphold PHIPA/scope—refer him kindly to his ordering physician (JAK2/CALR/MPL define BCR::ABL1-negative MPNs vs. BCR::ABL1 in CML)",
      "Tell the patient that a positive JAK2 V617F rules out all malignancies and confirms Chronic Myeloid Leukemia instead",
      "Read the raw molecular report verbatim to the patient's spouse who grabbed the phone, provided the spouse knows the patient's date of birth",
    ],
    correctIndex: 1,
    analogyRationale:
      "Think of an MLT's professional boundary like a skilled airline mechanic talking to a nervous passenger: you know every bolt inside the engine—specifically that BCR::ABL1 t(9;22) drives Chronic Myeloid Leukemia (CML), while JAK2 V617F (~95% of Polycythemia Vera, ~50–60% of ET and PMF) plus CALR and MPL (in JAK2-negative ET/PMF) drive the BCR::ABL1-negative Myeloproliferative Neoplasms! Yet under Canadian privacy law (PHIPA/PIPEDA) and provincial MLT college standards, diagnosing a patient, interpreting cancer prognosis, or releasing verbal results directly to unverified callers or relatives over the phone violates both confidentiality and scope of practice. Responding with warmth, empathy, and a clear referral back to the ordering physician protects the patient's dignity, legal privacy, and clinical care!",
    distractorNotes: [
      "Delivering a cancer diagnosis or prescribing therapeutic phlebotomy over the phone exceeds MLT scope of practice and violates provincial patient-result disclosure protocols.",
      "JAK2 V617F is a clonal driver of BCR::ABL1-negative MPNs (PV, ET, PMF)—it does NOT rule out malignancy and does NOT define CML (which requires BCR::ABL1).",
      "Disclosing protected personal health information to a spouse or third party over the phone without documented legal consent/authorization breaches Canadian PHIPA/PIPEDA privacy law.",
    ],
    sourceCitation:
      "WHO 5th Ed. (2022) MPN Molecular Criteria, CSMLS/CAMLPR Code of Ethics & Canadian PHIPA/PIPEDA Standards (PR)",
    is2026Update: true,
    canadaUpdateNote:
      "WHO 5th Edition (2022) relies on molecular driver stratification—BCR::ABL1 t(9;22) for CML vs. JAK2 V617F/exon 12, CALR, and MPL for BCR::ABL1-negative MPNs—paired with strict Canadian PHIPA/PIPEDA confidentiality and MLT scope-of-practice communication boundaries.",
    difficulty: "applied",
  },
  {
    id: "p4m-20",
    discipline: "hematology",
    moduleId: "hm-6",
    dacumDomain: "EI",
    dacumCode: "HM-EI",
    stem: "A 69-year-old patient presents with rib pain, normocytic anemia (Hb = 84 g/L), Serum Calcium = 3.05 mmol/L, Serum Creatinine = 218 µmol/L, Total Protein = 112 g/L, Albumin = 29 g/L, and an ESR of 118 mm/h. The peripheral smear displays a bluish background with extensive RBC rouleaux, and bone marrow aspirate reveals 38% eccentric-nucleus plasma cells with perinuclear Hofs, fiery-pink cytoplasmic edges (flame cells), and eosinophilic globules (Russell bodies). Strikingly, the routine urine dipstick reads NEGATIVE for protein despite massive Bence Jones proteinuria. Which synthesis BEST explains every finding?",
    options: [
      "Waldenström Macroglobulinemia; driven by an IgM M-protein with positive urine dipstick albuminuria and absence of lytic bone lesions or hypercalcemia",
      "Reactive plasmacytosis secondary to viral hepatitis; flame cells and rouleaux rule out monoclonal gammopathy, and dipstick protein only fails when urine pH exceeds 8.0",
      "Plasma Cell Myeloma (CRAB + M-protein rouleaux); urine dipsticks detect albumin and miss Bence Jones free light chains",
      "Monoclonal Gammopathy of Undetermined Significance (MGUS); defined by >30% marrow plasma cells, severe hypercalcemia, and renal failure requiring no clinical follow-up",
    ],
    correctIndex: 2,
    analogyRationale:
      "Plasma Cell Myeloma leaves fingerprints across ALL FOUR core lab departments—and the 'NEGATIVE urine dipstick' is one of the smartest board traps in Canada! First, check CRAB: hyperCalcemia (3.05 mmol/L), Renal failure (Cr 218 µmol/L), Anemia (Hb 84 g/L), and lytic Bone pain—with a massive globulin gap (Total Protein 112 − Albumin 29 = 83 g/L!) coating RBCs to stack them into coin-roll rouleaux and launch ESR over 100 mm/h! In the marrow, ≥10% clonal plasma cells (here 38%, with IgA-rich fiery 'flame cells' and immunoglobulin-filled Russell bodies) seal the diagnosis. Why did the urine dipstick stay NEGATIVE? Because the dipstick's tetrabromophenol blue pad only recognizes ALBUMIN—it is completely blind to overflowing monoclonal κ/λ free light chains (Bence Jones protein), which are caught only by sulfosalicylic acid (SSA), serum free light-chain assays, or urine protein electrophoresis/immunofixation!",
    distractorNotes: [
      "Waldenström Macroglobulinemia features IgM hyperviscosity and lymphoplasmacytic infiltration (MYD88 L265P) and classically LACKS lytic bone lesions and hypercalcemia (no CRAB).",
      "38% marrow plasma cells with CRAB organ damage and an 83 g/L globulin gap is overt Plasma Cell Myeloma, not benign reactive plasmacytosis (which typically shows <10% polyclonal plasma cells).",
      "MGUS is strictly asymptomatic with <10% clonal marrow plasma cells, M-protein <30 g/L, and ZERO CRAB end-organ damage.",
    ],
    sourceCitation:
      "WHO 5th Ed. (2022) Plasma Cell Neoplasms, IMWG Diagnostic Criteria & CAMLPR 2025 DACUM Hematology (EI)",
    difficulty: "case",
  },

  // =========================================================================
  // TRANSFUSION MEDICINE SCIENCE — Full-Length Mock Bank (p4m-21 to p4m-40)
  // Modules: tm-1(3), tm-2(3), tm-3(3), tm-4(3), tm-5(4), tm-6(4)
  // Domains: SC(2), PT(2), EI(2), RC(3), ER(2), SF(3), PR(3), QA(3)
  // Correct Indices: 0(5), 1(5), 2(5), 3(5)
  // =========================================================================
  {
    id: "p4m-21",
    discipline: "transfusion",
    moduleId: "tm-1",
    dacumDomain: "PT",
    dacumCode: "TM-PT",
    stem: "Compare the immunohematologic kinetics of IgM versus IgG antibodies in complement activation and antiglobulin testing. Why is a SINGLE pentameric IgM molecule sufficient to initiate the classical complement pathway, and why is EDTA plasma preferred over clotted serum stored at 4°C when performing a Direct Antiglobulin Test (DAT)?",
    options: [
      "IgM crosses the placenta rapidly to coat fetal RBCs with C3b, whereas EDTA enhances C1q binding so weak complement coatings become stronger at 4°C",
      "One pentameric IgM provides two Fc sites for C1q (vs. two adjacent IgG1/IgG3); EDTA chelates Ca²⁺/Mg²⁺ to prevent in vitro C3d DAT artifact",
      "Only IgG4 activates the classical complement pathway via C1q, whereas EDTA strips in vivo IgG off red blood cells during the Direct Antiglobulin Test",
      "A Direct Antiglobulin Test (DAT) detects free unbound IgM in patient serum at 37°C, whereas an Indirect Antiglobulin Test (IAT) detects in vivo sensitization on washed patient RBCs",
    ],
    correctIndex: 1,
    analogyRationale:
      "Picture C1q (the first spark plug of the classical complement cascade) as a jumper cable that MUST clamp onto two adjacent Fc handles at the exact same time! Pentameric IgM carries FIVE built-in Fc handles welded onto one giant snowflake—so a SINGLE IgM landing on an RBC fires C1q instantly (potentially driving all the way to C5b–C9 Membrane Attack Complex intravascular lysis!). Monomeric IgG only has one handle, so TWO IgG1 or IgG3 molecules must land side-by-side within nanometers to trigger C1q. And why use EDTA for a DAT? Because in a clotted red-top tube refrigerated at 4°C, harmless cold autoantibodies bind RBCs and activate free serum complement (requiring Ca²⁺ and Mg²⁺) IN THE TUBE—creating a fake positive anti-C3d DAT! EDTA locks away Ca²⁺ and Mg²⁺ so your DAT reflects ONLY true in vivo sensitization!",
    distractorNotes: [
      "IgM is far too large (900 kDa pentamer) to cross the placenta (only IgG crosses!), and EDTA BLOCKS—rather than enhances—in vitro complement activation by chelating Ca²⁺/Mg²⁺.",
      "IgG4 does NOT fix complement at all (IgG3 > IgG1 >> IgG2 fix complement), and EDTA does not elute bound IgG from RBC membranes.",
      "This swaps DAT and IAT completely: DAT tests washed patient RBCs for IN VIVO coating (IgG/C3d), whereas IAT tests patient plasma/serum for unbound IN VITRO antibodies against reagent RBCs!",
    ],
    sourceCitation:
      "Harmening Modern Blood Banking 6th Ed. (Ch. 3–4 Immunology & AHG) & CAMLPR 2025 DACUM Transfusion Medicine (PT)",
    difficulty: "foundational",
  },
  {
    id: "p4m-22",
    discipline: "transfusion",
    moduleId: "tm-1",
    dacumDomain: "QA",
    dacumCode: "TM-QA",
    stem: "At the end of a manual tube LISS-IAT pre-transfusion antibody screen, Screening Cells I, II, and III all read 0 (macroscopically and microscopically negative) at the AHG phase. You add 1 drop of IgG-sensitized Coombs Check Cells to each negative tube, centrifuge, and observe 0 (no agglutination) in Tube II, while Tubes I and III read 2+. What is the exact root cause and mandatory QA action?",
    options: [
      "Tube II is confirmed genuinely negative because Screening Cell II lacks IgG receptors; release the antibody screen as Negative",
      "Add two extra drops of IgG check cells and re-spin Tube II at double speed until 1+ agglutination appears",
      "Report Tubes I and III as Negative and cancel Screening Cell II because two valid screening cells are sufficient under CSA Z902",
      "Tube II is INVALID (residual unbound IgG from underwashing or omitted/inactive AHG neutralized anti-IgG); repeat testing from the start",
    ],
    correctIndex: 3,
    analogyRationale:
      "Think of IgG-sensitized Coombs Check Cells as a smoke-alarm test button after a quiet night: they MUST beep (agglutinate ≥2+) to prove that active, un-neutralized anti-IgG AHG reagent was actually present and working in your negative tube! If just a microscopic film of patient plasma survived inadequate saline washing in Tube II, those millions of free unbound patient IgG molecules immediately swamped and neutralized your anti-IgG reagent—so even a deadly patient antibody like anti-K or anti-Jkᵃ would have looked falsely negative! Because Tube II's alarm failed to ring (0), that negative result CANNOT be trusted—you MUST invalidate and repeat testing with thorough 3×–4× saline washes and dry button blotting!",
    distractorNotes: [
      "Check cells are reagent Group O RBCs pre-coated with IgG specifically designed to react with free anti-IgG AHG—they NEVER fail because of Screening Cell II's phenotype.",
      "Dumping extra check cells or over-spinning does not restore neutralized or missing AHG reagent and masks a critical analytical error.",
      "Under CSA Z902 / CSTM standards, every screening cell required to cover all mandatory homozygous antigens must yield a valid result before releasing a negative antibody screen.",
    ],
    sourceCitation:
      "Harmening Modern Blood Banking 6th Ed. (Ch. 4 Antiglobulin Test), CSMLS 100 Transfusion Q&A & CAMLPR 2025 DACUM Transfusion Medicine (QA)",
    difficulty: "applied",
  },
  {
    id: "p4m-23",
    discipline: "transfusion",
    moduleId: "tm-1",
    dacumDomain: "ER",
    dacumCode: "TM-ER",
    stem: "When performing an automated Column Agglutination Technology (Gel Card) IAT antibody screen, a red-top serum tube collected 15 minutes earlier from a heparinized cardiac patient produces a crisp band of RBCs trapped at the very top of the gel matrix across ALL three screening microtubes—even though a repeat manual tube IAT is completely negative. What gel-card artifact caused this discrepancy, and what pre-testing gel card inspection/equipment checks prevent erroneous grading?",
    options: [
      "Fibrin strands from incompletely clotted serum trap RBCs at the top (false positive); use EDTA plasma/re-spun serum and inspect gel cards + centrifuge calibration",
      "Excess anti-IgG reagent leaking out of the microtubes; resolve by diluting the patient's serum 1:10 in distilled water and centrifuging in a standard serofuge",
      "A true mixed-field (mf) reaction caused by dual RBC populations sitting strictly at the top of the column; resolve by reporting 4+ pan-agglutination",
      "Normal 1+ gel grading where agglutinates migrate cleanly to the top of the microtube; no repeat testing or inspection is needed",
    ],
    correctIndex: 0,
    analogyRationale:
      "Picture a gel card microtube as a tall sieve filled with microscopic glass/dextran beads: freely flowing unagglutinated RBCs slip all the way to the bottom (0), whereas large clumped agglutinates get caught right at the top (4+)! Now imagine pouring partially clotted serum (still containing invisible gossamer fibrin webs—especially common in heparinized patients!) into that sieve: those sticky fibrin nets physically snag totally normal RBCs right at the top surface, masquerading as a blazing 4+ positive! Switching to properly spun EDTA plasma (or ensuring complete clotting + high-speed re-spin) eliminates fibrin traps cleanly—and always inspect gel cards for cracked foil, dry/shrunken gel, or air bubbles, and spin strictly in the manufacturer-calibrated gel centrifuge!",
    distractorNotes: [
      "Distilled water lyses reagent RBCs, and gel cards MUST be centrifuged in their dedicated calibrated gel centrifuge (never a generic manual tube serofuge).",
      "A true mixed-field (mf) gel reaction shows TWO distinct layers—one red band trapped at the top PLUS a compact red button of unagglutinated cells at the bottom (not a single band at the top).",
      "In gel card grading, 1+ agglutinates sit in the LOWER half of the gel column (with some cells reaching the bottom), whereas cells trapped solely at the top surface read 4+ (or fibrin artifact!).",
    ],
    sourceCitation:
      "Harmening Modern Blood Banking 6th Ed. (Column Agglutination Technology) & CAMLPR 2025 DACUM Transfusion Medicine (ER)",
    difficulty: "applied",
  },
  {
    id: "p4m-24",
    discipline: "transfusion",
    moduleId: "tm-2",
    dacumDomain: "EI",
    dacumCode: "TM-EI",
    stem: "A 38-year-old woman scheduled for elective gynecologic surgery yields the following Blood Bank results: Forward ABO — Anti-A: 0, Anti-B: 0; Reverse ABO — A₁ cells: 4+, B cells: 4+; Antibody Screen — Screening Cells I, II, and III ALL react 4+ at Immediate Spin, 37°C, and AHG; Autocontrol: 0. When patient RBCs are tested with Ulex europaeus lectin (anti-H), the reaction is 0 (negative). What is her exact blood group phenotype, underlying genetic mechanism, and ONLY safe compatible RBC source?",
    options: [
      "Normal Group O with a high-titer cold anti-I autoantibody; prewarm the crossmatch at 37°C and transfuse standard Group O RhD-negative packed RBCs",
      "Subgroup A₂ with potent anti-A₁; transfuse standard Group O packed RBCs crossmatched at immediate spin",
      "Bombay (Oₕ, hh lacking H antigen) with potent anti-H; transfuse ONLY rare Oₕ donor units via CBS Rare Blood Program or autologous blood",
      "Acquired B phenotype secondary to gut bacterial deacetylase; wash the patient's RBCs at 37°C and transfuse Group A packed RBCs",
    ],
    correctIndex: 2,
    analogyRationale:
      "Think of the H antigen (built by the FUT1/H gene's α-1,2-fucosyltransferase) as the concrete foundation upon which A and B sugars sit! Normal Group O people pour the full concrete foundation (maximum H antigen → 4+ with Ulex europaeus!) and leave it bare. Bombay (Oₕ, genotype hh) individuals never pour the foundation at all—so even if they inherited A or B genes, neither sugar can attach! Their RBCs test 0 with anti-A, anti-B, AND Ulex europaeus (anti-H), while their plasma carries ferocious, complement-binding 37°C-reactive anti-H that obliterates EVERY normal Group O unit on the hospital shelf! Never release standard Group O blood to a Bombay patient—activate autologous pre-donation or Canadian Blood Services' Rare Blood Program immediately!",
    distractorNotes: [
      "Cold anti-I produces a positive autocontrol (and reacts strongly with adult O cells at 4°C/IS, weakening at 37°C), AND normal Group O RBCs react 4+ (never 0) with Ulex europaeus lectin!",
      "Subgroup A₂ reacts positively with Anti-A forward typing and does NOT react 4+ with Group O screening cells at IS/37°C/AHG.",
      "Acquired B affects Group A₁ patients (showing weak unexpected anti-B forward reactivity), never causing 4+ lysis/agglutination of all Group O screening cells with negative Ulex europaeus.",
    ],
    sourceCitation:
      "NCBI Bookshelf NBK2268 (Hh Blood Group), Harmening 6th Ed. (Ch. 6 ABO/Hh) & CAMLPR 2025 DACUM Transfusion Medicine (EI)",
    difficulty: "case",
  },
  {
    id: "p4m-25",
    discipline: "transfusion",
    moduleId: "tm-2",
    dacumDomain: "PT",
    dacumCode: "TM-PT",
    stem: "Routine ABO typing on an adult surgical candidate yields: Forward — Anti-A: 4+, Anti-B: 0; Reverse — A₁ cells: 1+, B cells: 4+. The antibody screen (Group O cells) and autocontrol are completely negative (0). Testing the patient's red blood cells with Dolichos biflorus lectin yields 0 (negative), and repeating reverse grouping with reagent A₂ cells yields 0. What is the resolved ABO group, antibody identity, and clinical transfusion management?",
    options: [
      "Subgroup A₂ with allo-anti-A₁ (Dolichos biflorus 0, A₂ cells 0); clinically insignificant unless reactive at 37°C (then issue A₂ or O RBCs)",
      "Subgroup A₁ with acquired anti-H; because Dolichos biflorus binds H antigen, transfuse only Group AB packed RBCs",
      "Group O with warm autoimmune hemolytic anemia; perform an acid eluate before issuing Group A₁ RBCs",
      "Bombay (Oₕ) phenotype; transfuse only rare Oₕ units because Dolichos biflorus was negative",
    ],
    correctIndex: 0,
    analogyRationale:
      "About 20% of Group A individuals belong to subgroup A₂—they carry fewer A sites and structurally lack the branched A₁ epitopes! Because their immune system doesn't recognize A₁ epitopes, 1–8% of A₂ people (and ~25–35% of A₂B people) produce naturally occurring cold IgM anti-A₁, which unexpectedly lights up the reverse A₁ reagent tube (1+)! Pulling Dolichos biflorus lectin (plant extract that acts as anti-A₁) gives a crisp 0 on A₂ cells (vs. 4+ on A₁ cells), and swapping in A₂ reverse cells returns a clean 0—solving the discrepancy completely! Since anti-A₁ usually reacts only below 30°C, it is clinically insignificant unless it reacts at 37°C, in which case simply select A₂ (or Group O) RBCs compatible at 37°C/AHG.",
    distractorNotes: [
      "Dolichos biflorus is anti-A₁ lectin (Ulex europaeus is anti-H!), and Group AB RBCs carry both A and B antigens—incompatible with Group A patients who possess potent anti-B!",
      "A Group O patient would not react 4+ with Anti-A forward reagent, and WAIHA produces a positive autocontrol/DAT (here autocontrol is 0).",
      "Bombay (Oₕ) patients forward-type as 0 with Anti-A and react 4+ with Group O antibody screening cells—neither is present here.",
    ],
    sourceCitation:
      "Harmening Modern Blood Banking 6th Ed. (Ch. 6 ABO Subgroups), CSMLS 100 Transfusion Q&A & CAMLPR 2025 DACUM Transfusion Medicine (PT)",
    difficulty: "applied",
  },
  {
    id: "p4m-26",
    discipline: "transfusion",
    moduleId: "tm-2",
    dacumDomain: "QA",
    dacumCode: "TM-QA",
    stem: "Classify and resolve these two classic ABO discrepancies encountered on the bench: Patient X (a 65-year-old with Waldenström macroglobulinemia) shows Forward Anti-A: 4+, Anti-B: 4+ (on unwashed cells) and Reverse A₁ cells: 2+, B cells: 2+, with microscopic stacked 'coin-roll' RBC aggregates; Patient Y (an 87-year-old with hypogammaglobulinemia historically Group O) shows Forward Anti-A: 0, Anti-B: 0 and Reverse A₁ cells: 0, B cells: 0. Which discrepancy groups and resolution techniques apply?",
    options: [
      "Patient X is Group I (resolve by 4°C incubation); Patient Y is Group III (resolve by saline replacement)",
      "Patient X is Group IV cold autoantibody (resolve by adding 2 drops of fresh patient serum); Patient Y is Group II acquired B (resolve by acidifying anti-B reagent to pH 6.0)",
      "Patient X is Group II weak subgroup (resolve with adsorption/elution); Patient Y is Group IV panagglutinin (resolve with DTT treatment)",
      "Patient X = Group III rouleaux (wash forward RBCs; reverse SALINE REPLACEMENT); Patient Y = Group I missing isoagglutinins (15–30 min RT or 4°C incubation)",
    ],
    correctIndex: 3,
    analogyRationale:
      "Keep all four ABO discrepancy rooms crystal clear! Group I = missing/weak REVERSE antibodies (elderly, newborns, hypogammaglobulinemia — coax weak isoagglutinins out by incubating 15–30 min at RT or 4°C with an autocontrol!). Group II = missing/unexpected FORWARD antigens (weak A/B subgroups, acquired B). Group III = sticky abnormal plasma proteins/rouleaux (Multiple Myeloma, Waldenström macroglobulinemia, dextran — coin-roll stacks mimic agglutination!). To fix Group III reverse typing, NEVER just wash the RBCs before adding the same sticky serum back—instead use the SALINE REPLACEMENT technique: spin the reverse tube, pipette off the sticky serum, replace with 2 drops of isotonic saline, and gently resuspend—rouleaux falls right apart (0!), while true antibody agglutination stays tightly glued! Group IV = miscellaneous (cold autoantibodies, unexpected alloantibodies, polyagglutination).",
    distractorNotes: [
      "This swaps Group I (missing reverse antibodies) and Group III (protein/rouleaux abnormalities) completely.",
      "Adding more sticky serum worsens rouleaux rather than dispersing it, and acquired B (Group II) causes unexpected weak forward anti-B reactivity in Group A₁ patients (not missing reverse reactivity in Group O).",
      "DTT breaks IgM/CD38 disulfide bonds and is not used to uncover missing isoagglutinins in elderly hypogammaglobulinemia.",
    ],
    sourceCitation:
      "Harmening Modern Blood Banking 6th Ed. (Ch. 6 ABO Discrepancies), CSMLS 100 Transfusion Q&A & CAMLPR 2025 DACUM Transfusion Medicine (QA)",
    difficulty: "case",
  },
  {
    id: "p4m-27",
    discipline: "transfusion",
    moduleId: "tm-3",
    dacumDomain: "EI",
    dacumCode: "TM-EI",
    stem: "Using Fisher-Race and Wiener Rh nomenclature, a biological mother has the Rh genotype R¹r (DCe/dce) and a biological father has the Rh genotype R²r (DcE/dce). What is the probability that their newborn will inherit the RhD-negative genotype rr (dce/dce), AND which Rh antigens are expressed in HOMOZYGOUS (double-dose) form on a reagent panel cell typed as R¹R¹ (DCe/DCe)?",
    options: [
      "0% probability of an RhD-negative child; an R¹R¹ cell is homozygous for c and E",
      "25% probability of an RhD-negative child (rr, dce/dce); an R¹R¹ (DCe/DCe) panel cell expresses homozygous C and e (C+c− E−e+)",
      "50% probability of an RhD-negative child; an R¹R¹ cell is heterozygous for C and c (C+c+)",
      "75% probability of an RhD-negative child; Wiener R¹ translates to Fisher-Race DcE",
    ],
    correctIndex: 1,
    analogyRationale:
      "Remember the clean Wiener-to-Fisher-Race decoder: Big 'R' always carries D (R⁰ = Dce, R¹ = DCe, R² = DcE, Rᶻ = DCE), while little 'r' lacks D (r = dce, r' = dCe, r'' = dcE, rʸ = dCE)! Now run a quick Punnett square for R¹r × R²r: the 4 equally likely offspring are R¹R² (25%, D+), R¹r (25%, D+), R²r (25%, D+), and rr (25%, dce/dce = RhD-NEGATIVE!). Even though BOTH parents are RhD-positive, each silently carries one 'r' haplotype, giving a 25% chance of an RhD-negative baby! Meanwhile, an R¹R¹ (DCe/DCe) reagent screening/panel cell carries TWO copies of C (no c) and TWO copies of e (no E)—making it an ideal homozygous double-dose detector for weak anti-C and anti-e!",
    distractorNotes: [
      "Two heterozygous RhD-positive parents (R¹r × R²r) have a 25% chance of having an RhD-negative (rr) child, and R¹R¹ carries C and e (completely lacking c and E!).",
      "Only 1 of the 4 Punnett outcomes is rr (25%, not 50%), and R¹R¹ is homozygous C+c− (not heterozygous C+c+).",
      "Wiener R¹ translates to DCe (R² is DcE), and 75% of offspring are RhD-positive (not RhD-negative).",
    ],
    sourceCitation:
      "Harmening Modern Blood Banking 6th Ed. (Ch. 7 The Rh Blood Group System) & CAMLPR 2025 DACUM Transfusion Medicine (EI)",
    difficulty: "applied",
  },
  {
    id: "p4m-28",
    discipline: "transfusion",
    moduleId: "tm-3",
    dacumDomain: "SF",
    dacumCode: "TM-SF",
    stem: "A 27-year-old pregnant patient at 12 weeks gestation produces a weak, discrepant RhD typing result (w+ on automated gel, 0 at tube immediate spin, 2+ at tube AHG with a valid 0 Rh control). Under 2026 Canadian Blood Services (CBS) and CSTM guidelines, why is molecular RHD genotyping recommended for females of childbearing potential with serologic weak D phenotypes, and how must she be managed while genotyping results are pending?",
    options: [
      "Serologic weak D always indicates quantitative reduction only and never forms anti-D; immediately classify her as RhD-positive and withhold RhIG permanently",
      "All weak D genotypes form fatal anti-D; permanently classify her as RhD-negative and never order RHD genotyping",
      "Serology cannot separate Weak D Types 1–3 (safe as RhD-positive) from Partial D (forms anti-D); manage as RhD-negative + RhIG until RHD genotyping completes",
      "Perform a 37°C warm auto-adsorption to convert her partial D epitopes into complete D epitopes before issuing RhD-positive units",
    ],
    correctIndex: 2,
    analogyRationale:
      "Picture the D antigen as a 30-piece mosaic tile wall! A classic quantitative Weak D (especially Types 1, 2, or 3—representing ~80% of Caucasian weak D phenotypes) has ALL 30 mosaic pieces intact, just fewer total walls on the RBC membrane—so they NEVER see normal D blood as foreign and don't need scarce RhD-negative blood or RhIG! By contrast, a qualitative Partial D (like DVI) is MISSING several mosaic pieces—so if exposed to normal RhD-positive blood or a fetus, their immune system attacks those missing pieces and makes allo-anti-D (risking severe HDFN!). Because routine serology CANNOT tell Weak D Type 1/2/3 apart from Partial D, 2026 Canadian CBS/CSTM guidelines protect the patient as RhD-NEGATIVE until molecular RHD genotyping gives the definitive answer!",
    distractorNotes: [
      "Assuming all serologic weak D reactions are safe quantitative variants risks alloimmunizing a Partial D pregnant woman to anti-D, causing severe future HDFN.",
      "Treating Weak D Types 1, 2, and 3 as RhD-negative for life wastes scarce Group O/type-specific RhD-negative inventory and subjects patients to unnecessary RhIG blood-product injections when molecular RHD genotyping resolves eligibility cleanly.",
      "Warm auto-adsorption removes autoantibodies from plasma—it cannot alter genetically missing RhD protein epitopes on a patient's RBC membrane.",
    ],
    sourceCitation:
      "Canadian Blood Services Clinical Guide to Transfusion (2026 RhD Genotyping), CSTM Standards & CAMLPR 2025 DACUM Transfusion Medicine (SF)",
    is2026Update: true,
    canadaUpdateNote:
      "2026 Canadian Blood Services (CBS) and CSTM guidelines actively recommend molecular RHD genotyping for females of childbearing potential with serologic weak/discrepant RhD typing: Weak D Types 1, 2, and 3 are managed safely as RhD-positive (no RhIG required), while Partial D and pending cases are protected as RhD-negative.",
    difficulty: "case",
  },
  {
    id: "p4m-29",
    discipline: "transfusion",
    moduleId: "tm-3",
    dacumDomain: "RC",
    dacumCode: "TM-RC",
    stem: "An unsensitized RhD-negative mother (negative antibody screen) delivers an RhD-positive infant following a traumatic delivery. Her postpartum qualitative Rosette screen is POSITIVE, triggering a reflex Kleihauer-Betke acid-elution stain that identifies 34 bright-pink fetal cells per 2,000 ghosted adult maternal cells (1.7% fetal cells). Using standard Canadian Blood Services / CSTM RhIG dosing math (300 µg vial covers 30 mL fetal whole blood), how many 300 µg vials of RhIG must be communicated and administered, and within what mandatory post-delivery window?",
    options: [
      "4 vials (1,200 µg) within 72 hours (1.7 × 50 = 85 mL ÷ 30 = 2.83 → round up to 3 + 1 safety vial = 4)",
      "3 vials (900 µg) of RhIG administered within 72 hours of delivery (85 mL ÷ 30 = 2.83 → round up to 3 vials total without an extra safety vial)",
      "2 vials (600 µg) of RhIG administered within 7 days of delivery (1.7 × 25 = 42.5 mL ÷ 30 = 1.4 → round down to 1 + 1 safety vial = 2 vials)",
      "5 vials (1,500 µg) of RhIG administered ONLY if the mother's indirect antiglobulin screen turns positive for anti-D on Day 5",
    ],
    correctIndex: 0,
    analogyRationale:
      "Let's walk the Canadian RhIG Kleihauer-Betke formula step-by-step so you nail it under exam timer pressure! (1) Percent fetal cells = 34 ÷ 2,000 = 1.7%; (2) Fetal whole blood bleed volume = % fetal cells × 50 (assuming 5,000 mL maternal blood volume) = 1.7 × 50 = 85 mL fetal whole blood (or 42.5 mL packed fetal RBCs, where 1 vial covers 15 mL packed RBCs → 42.5 ÷ 15 = 2.83!); (3) Divide by 30 mL whole blood per 300 µg vial: 85 ÷ 30 = 2.83 vials; (4) Apply the classic Blood Bank rounding + safety rule: if the decimal is ≥0.5 (here .83 ≥ 0.5!), round UP to the next whole number (3) AND add 1 safety vial = 4 vials total! (By contrast, if the decimal is <0.5, e.g., 2.3, round DOWN to 2 and add 1 safety vial = 3!). Communicate urgently so all 4 vials (1,200 µg) are given within 72 hours of delivery!",
    distractorNotes: [
      "Omitting the mandatory +1 safety margin vial risks under-dosing an unrecognized larger fetomaternal bleed due to Kleihauer-Betke counting imprecision (always add 1 extra vial after standard ≥0.5 up / <0.5 down rounding!).",
      "1.7 × 25 gives packed RBCs (42.5 mL), which must be divided by 15 mL packed RBCs/vial (NOT 30 mL whole blood/vial!), AND the mandatory administration window is 72 hours—not 7 days.",
      "RhIG is strictly PROPHYLACTIC—once a mother actively forms her own allo-anti-D, RhIG is completely ineffective and contraindicated!",
    ],
    sourceCitation:
      "Harmening Modern Blood Banking 6th Ed. (Ch. 7 & Ch. 19 HDFN/RhIG), CBS Clinical Guide & CAMLPR 2025 DACUM Transfusion Medicine (RC)",
    difficulty: "case",
  },
  {
    id: "p4m-30",
    discipline: "transfusion",
    moduleId: "tm-4",
    dacumDomain: "RC",
    dacumCode: "TM-RC",
    stem: "Nine days after receiving 2 units of crossmatch-compatible RBCs for orthopedic surgery (pre-transfusion antibody screen was negative), a 63-year-old woman returns with low-grade fever, dark urine, a hemoglobin drop from 108 g/L to 76 g/L, LDH = 1,460 U/L, and unconjugated bilirubin = 49 µmol/L. Her post-transfusion DAT is newly positive (2+ mixed-field with anti-IgG and 1+ with anti-C3d), and her antibody panel reveals an IgG antibody reacting 3+ with Jk(a+b−) cells but only w+ with Jk(a+b+) cells. Which antibody, transfusion reaction, and mandatory reporting/record action are demonstrated?",
    options: [
      "Anti-Leᵃ causing an Acute Hemolytic Transfusion Reaction; transfuse room-temperature immediate-spin compatible units without updating her permanent record",
      "Anti-P1 showing non-specific cold reactivity; reassure the clinician that the hemoglobin drop reflects postoperative hemodilution",
      "Anti-M causing a Febrile Non-Hemolytic Transfusion Reaction; issue prewarmed random crossmatch-negative units for future transfusions",
      "Anti-Jkᵃ (evanescent, dosage-showing) causing complement-mediated DHTR; notify physician, flag lifetime Jk(a−) RBCs, issue card, and report to TTISS",
    ],
    correctIndex: 3,
    analogyRationale:
      "Kidd antibodies (anti-Jkᵃ / anti-Jkᵇ) are the stealth submarines of Blood Bank! After an earlier transfusion or pregnancy, anti-Jkᵃ silently dives below detectable radar—so the patient's pre-transfusion screen looks spotless (0). Days after receiving Jk(a+) blood, memory B-cells launch a rapid anamnestic torpedo: anti-Jkᵃ surges back, binds complement (C3d + IgG mixed-field DAT!), destroys the donor RBCs 5–14 days later (classic DHTR!), and shows strong dosage (3+ on homozygous Jk(a+b−) vs. w+ on heterozygous Jk(a+b+)). Because Kidd antibodies vanish again within months, your critical reporting duty is lifetime protection: permanent LIS antibody alert, lifelong Jk(a−) antigen-negative RBCs + full AHG crossmatch, a patient antibody wallet card, and Canadian TTISS hemovigilance reporting!",
    distractorNotes: [
      "Anti-Leᵃ is typically a clinically insignificant cold IgM antibody that does not cause complement-mediated IgG DHTRs 9 days post-transfusion.",
      "Anti-P1 is a cold IgM antibody reactive at IS/RT that does not explain an IgG/C3d positive mixed-field DAT and severe hemolysis (Hb drop 32 g/L, LDH 1,460 U/L).",
      "Anti-M is classically a cold pH-dependent antibody (rarely clinically significant at 37°C) and does NOT match the Jk(a+b−) dosage pattern or cause a delayed hemolytic reaction with positive IgG/C3d DAT.",
    ],
    sourceCitation:
      "Harmening Modern Blood Banking 6th Ed. (Ch. 8 Kidd System), CBS Hemovigilance/TTISS & CAMLPR 2025 DACUM Transfusion Medicine (RC)",
    difficulty: "case",
  },
  {
    id: "p4m-31",
    discipline: "transfusion",
    moduleId: "tm-4",
    dacumDomain: "ER",
    dacumCode: "TM-ER",
    stem: "In the reference immunohematology laboratory, reagent chemical and enzymatic modifications of red blood cells are used to distinguish clinically significant blood group systems. Which pairing ACCURATELY links the Kell, Duffy, and MNS systems to their reagent sensitivities and distinctive clinical/serologic traits?",
    options: [
      "Kell (K1): enhanced by DTT and weakly immunogenic; Duffy (Fyᵃ/Fyᵇ): enhanced by ficin and linked to Plasmodium falciparum resistance; MNS: anti-S/s/U are harmless cold IgM antibodies",
      "Kell: DTT-sensitive (ficin-resistant); Duffy: ficin-sensitive & Fy(a−b−) resists P. vivax; MNS: anti-M cold/pH-dependent vs. anti-S/s/U IgG",
      "Kell (K1): destroyed by ficin and papain; Duffy (Fyᵃ/Fyᵇ): destroyed by DTT but enhanced by ficin; MNS: anti-M is universally IgG causing fatal AHTR while anti-U is clinically insignificant",
      "Kell, Duffy, and MNS antigens are ALL identically enhanced by ficin and destroyed by 0.2 mol/L DTT",
    ],
    correctIndex: 1,
    analogyRationale:
      "Picture three specialty locks on the RBC wall and the exact chemical keys that break them! First, Kell (K1)—the #2 most immunogenic RBC antigen after D!—is held together by disulfide bridges, so sulfhydryl reagents (DTT, 2-ME, AET) snap Kell right off (while proteolytic enzymes like ficin leave Kell untouched!). Second, Duffy (Fyᵃ/Fyᵇ) sticks far out from the membrane like a tall lamppost—so proteolytic scissors (ficin/papain) chop Duffy cleanly off (and the Fy(a−b−) phenotype common in West African populations removes the doorway used by Plasmodium vivax malaria!). Third, MNS has a split personality: M and N (on glycophorin A, enzyme-sensitive) usually generate cold, dosage-showing, pH-dependent IgM antibodies (anti-M loves acidic pH 6.5!), whereas S, s, and high-prevalence U (on glycophorin B) generate clinically significant 37°C IgG antibodies causing HTR and HDFN!",
    distractorNotes: [
      "DTT DESTROYS (never enhances) Kell antigens, ficin DESTROYS (never enhances) Duffy antigens, Fy(a−b−) confers resistance to Plasmodium vivax (and P. knowlesi, not P. falciparum), and anti-S/s/U are clinically significant IgG.",
      "This swaps Kell and Duffy reagent sensitivities (ficin destroys Duffy, NOT Kell; DTT destroys Kell, NOT Duffy), and anti-U is a clinically significant high-titer IgG antibody (never insignificant!).",
      "Ficin enhances Rh and Kidd while destroying Duffy and M/N/S, whereas DTT destroys Kell (and CD38/LW/Dombrock) while sparing Rh/Duffy/Kidd.",
    ],
    sourceCitation:
      "Harmening Modern Blood Banking 6th Ed. (Ch. 8 Kell, Duffy, MNS Systems) & CAMLPR 2025 DACUM Transfusion Medicine (ER)",
    difficulty: "applied",
  },
  {
    id: "p4m-32",
    discipline: "transfusion",
    moduleId: "tm-4",
    dacumDomain: "PR",
    dacumCode: "TM-PR",
    stem: "Two hours before an urgent hip-fracture repair, an orthopedic surgeon phones the Blood Bank alarmed that the patient's chart lists 'anti-Leᵃ' (reactive 2+ at room temperature/IS, completely 0 at 37°C/AHG prewarmed, and inhibited by secretor saliva) and insists on postponing surgery until Le(a−) antigen-negative units are ordered from Canadian Blood Services. How should the MLT consult professionally with the surgeon?",
    options: [
      "Agree to cancel the surgery immediately because anti-Leᵃ is an IgG complement-binding antibody that causes fatal intravascular hemolytic transfusion reactions at 37°C",
      "Refuse to speak with the surgeon and tell the nurse to cancel the transfusion order without explanation",
      "Explain anti-Leᵃ non-reactive at 37°C is clinically insignificant (adsorbed/shed & plasma-neutralized); proceed without delay using 37°C/AHG-compatible units",
      "Advise the surgeon to transfuse unmatched Group O whole blood instead of packed RBCs because plasma Lewis antibodies neutralize ABO antibodies",
    ],
    correctIndex: 2,
    analogyRationale:
      "Think of Lewis antigens (Leᵃ/Leᵇ) as 'renters, not owners' of the red blood cell membrane—they are soluble glycosphingolipids floating in plasma (and secretor saliva, which neutralizes them in the lab!) that merely stick loosely onto passing RBCs! When donor Le(a+) RBCs enter a patient's circulation, two protective miracles happen: the donor RBCs shed their Lewis coat into plasma, AND any soluble recipient Lewis substance neutralizes stray cold IgM anti-Leᵃ! Just like room-temperature anti-P1 or anti-I, anti-Leᵃ that disappears at 37°C/AHG is clinically insignificant—you do NOT waste hours hunting for Le(a−) units or delaying urgent hip surgery! Communicating this clear, reassuring evidence respectfully to the surgeon exemplifies interprofessional CAMLPR leadership!",
    distractorNotes: [
      "Anti-Leᵃ is overwhelmingly cold-reactive IgM (0 at 37°C/AHG) and virtually never causes clinically significant HTR or HDFN (newborn RBCs are physiologically Le(a−b−) anyway!).",
      "Refusing interprofessional communication delays safe patient care and violates CAMLPR collaborative communication standards.",
      "Lewis antibodies do not neutralize ABO antibodies, and issuing uncrossmatched whole blood for a clinically insignificant cold antibody is completely inappropriate.",
    ],
    sourceCitation:
      "Harmening Modern Blood Banking 6th Ed. (Ch. 8 Lewis, P1, I Systems), CBS Clinical Guide & CAMLPR 2025 DACUM Transfusion Medicine (PR)",
    difficulty: "applied",
  },
  {
    id: "p4m-33",
    discipline: "transfusion",
    moduleId: "tm-5",
    dacumDomain: "QA",
    dacumCode: "TM-QA",
    stem: "While interpreting an 11-cell IAT antibody identification panel, a technologist crosses out anti-Jkᵃ and anti-Fyᵃ using a single non-reactive panel cell that phenotypes as Jk(a+b+) Fy(a+b+). On the remaining reactive cells, the pattern matches anti-E, with 2 E+ cells reacting 2+ and 9 E− cells reading 0. Why does this panel interpretation FAIL Canadian Blood Bank quality assurance standards, and what two corrective steps are required?",
    options: [
      "Dosage antibodies require homozygous rule-outs [Jk(a+b−), Fy(a+b−)] and Rule of Three requires ≥3 Ag+ reactive + ≥3 Ag− non-reactive cells; pull selected cells",
      "The Rule of Three requires only 2 reactive cells and 2 non-reactive cells; release 'anti-E identified' immediately because Jkᵃ and Fyᵃ are clinically insignificant",
      "Heterozygous cells are strictly preferred for crossing out Kidd and Duffy antibodies because single-dose expression prevents prozone; repeat the same panel using immediate spin only",
      "Because only 2 E+ cells reacted, discard the entire 11-cell panel and perform an autocontrol eluate before reporting 'No antibodies detected'",
    ],
    correctIndex: 0,
    analogyRationale:
      "Imagine inspecting a dimly lit warehouse for two sneaky trespassers (anti-Jkᵃ and anti-Fyᵃ) using a flickering half-power flashlight (heterozygous Jk(a+b+) / Fy(a+b+) cells): because Kidd, Duffy, Rh (C/c/E/e), and MNS antibodies exhibit dosage, a weak antibody may miss a single-dose heterozygous cell and slip straight past your cross-out—only a full-power DOUBLE-DOSE homozygous cell—Jk(a+b−), Fy(a+b−)—safely rules them out! Second, the statistical 'Rule of Three' (giving a probability p ≤ 0.05 that your match isn't dumb luck) demands at least 3 antigen-positive cells reacting AND at least 3 antigen-negative cells non-reacting! With only 2 reactive E+ cells, you are ONE cell short of statistical certainty—pull selected cells from a second lot to confirm anti-E (3rd E+ cell) AND cleanly rule out Jkᵃ/Fyᵃ!",
    distractorNotes: [
      "2 reactive cells fails the Rule of Three (p > 0.05), AND both anti-Jkᵃ and anti-Fyᵃ are highly clinically significant IgG antibodies that can cause severe HTR/HDFN!",
      "Homozygous (double-dose)—never heterozygous—cells are required to safely rule out dosage-showing antibodies, and IgG anti-E/Jkᵃ/Fyᵃ react at 37°C/AHG (not immediate spin).",
      "Having 2 reactive E+ cells is strong preliminary evidence of anti-E requiring 1 additional selected E+ cell—never report 'No antibodies detected' when panel cells reacted 2+ at AHG!",
    ],
    sourceCitation:
      "Harmening Modern Blood Banking 6th Ed. (Ch. 9 Detection & Identification of Antibodies) & CAMLPR 2025 DACUM Transfusion Medicine (QA)",
    difficulty: "case",
  },
  {
    id: "p4m-34",
    discipline: "transfusion",
    moduleId: "tm-5",
    dacumDomain: "SC",
    dacumCode: "TM-SC",
    stem: "A patient transfused with 3 units of RBCs 3 weeks ago has a reactive 11-cell IAT panel suggesting a combination of anti-E and anti-Fyᵃ. When the panel is repeated with ficin-treated reagent RBCs, reactivity on E+ Fy(a−) cells jumps from 2+ to 4+, while reactivity on E− Fy(a+) cells disappears completely (2+ → 0). Which selected-cell strategy confirms BOTH antibodies, AND what specimen limitation prevents routine serologic RBC phenotyping of this patient's own E and Fyᵃ status?",
    options: [
      "Test E+ Fy(a+) double-positive cells only to prove both antibodies simultaneously; routine serologic phenotyping on the current EDTA sample is reliable after 7 days",
      "Confirm separately with E+ Fy(a−) and E− Fy(a+) selected cells; avoid direct RBC phenotyping within 3 months of transfusion (use molecular genotyping)",
      "Ficin destroys Rh (E) and enhances Duffy (Fyᵃ), proving only anti-Fyᵃ is present; wash the patient's RBCs in saline ×3 to remove transfused donor RBCs before phenotyping",
      "Perform selected-cell testing at 4°C only because both anti-E and anti-Fyᵃ are cold IgM antibodies; draw a clotted red-top tube to phenotype donor-free RBCs",
    ],
    correctIndex: 1,
    analogyRationale:
      "Enzymes like ficin act like a spotlight + eraser combo on a crowded dual-antibody panel: ficin ENHANCES Rh (and Kidd) antigens (E+ jumps 2+ → 4+!) while ERASING Duffy (and M/N/S) antigens (Fy(a+) vanishes 2+ → 0!), instantly separating the two overlapping footprints! To lock down BOTH antibodies cleanly under the Rule of Three, pull 'one-antigen-at-a-time' selected cells: E+ Fy(a−) cells isolate anti-E, while E− Fy(a+) cells isolate anti-Fyᵃ! Finally, watch the specimen trap: transfused donor RBCs circulate for up to 120 days (~3 months), so testing the patient's current RBCs with anti-E or anti-Fyᵃ antisera will react with donor cells and give a bogus mixed-field phenotype—use molecular RBC genotyping (or a retained pre-transfusion specimen) instead!",
    distractorNotes: [
      "E+ Fy(a+) cells cannot distinguish which of the two antibodies caused reactivity, and donor RBCs persist for ~3 months (not 7 days), invalidating direct serologic phenotyping.",
      "This reverses ficin's action (ficin ENHANCES Rh/Kidd and DESTROYS Duffy/MNS), and saline washing cannot separate donor RBCs from autologous patient RBCs!",
      "Both anti-E and anti-Fyᵃ are clinically significant 37°C IgG antibodies (not 4°C IgM), and a clotted tube contains the exact same mixture of circulating donor RBCs.",
    ],
    sourceCitation:
      "Harmening Modern Blood Banking 6th Ed. (Ch. 9 Antibody Identification & Phenotyping) & CAMLPR 2025 DACUM Transfusion Medicine (SC)",
    difficulty: "case",
  },
  {
    id: "p4m-35",
    discipline: "transfusion",
    moduleId: "tm-5",
    dacumDomain: "SF",
    dacumCode: "TM-SF",
    stem: "A 66-year-old man with relapsed Multiple Myeloma who started daratumumab (anti-CD38 monoclonal antibody) 10 days ago requires 2 units of packed RBCs. His pre-daratumumab antibody screen was completely negative, but today's IAT antibody screen and all 11 panel cells react uniformly 2+ at the AHG phase (ABO/Rh typing is unaffected). Under 2026 Canadian Blood Services / CSTM daratumumab protocols, how do you safely resolve this interference AND what mandatory RBC antigen precaution is required if baseline Kell status is unknown?",
    options: [
      "Warm the patient's plasma at 56°C for 30 minutes to denature daratumumab and issue standard crossmatch-incompatible units",
      "Treat the patient's plasma with ficin to destroy anti-CD38 and issue Fy(a−) RBCs because ficin destroys Duffy antigens",
      "Perform an immediate-spin crossmatch only and bypass the AHG phase permanently while the patient remains on myeloma therapy",
      "Treat reagent RBCs with 0.2 mol/L DTT (destroys CD38 to unmask alloantibodies) AND issue K-negative RBCs since DTT destroys Kell",
    ],
    correctIndex: 3,
    analogyRationale:
      "Daratumumab is a targeted anti-CD38 myeloma therapy—and because normal red blood cells also carry tiny traces of CD38 on their surface, the drug turns EVERY IAT screening and panel cell uniformly positive (1+ to 3+ panreactivity!), hiding real alloantibodies underneath like a thick fog! How do Canadian Blood Banks clear the fog? Treat the REAGENT RBCs with 0.2 mol/L DTT: DTT snaps the disulfide bonds holding CD38 together so daratumumab can no longer bind—letting you see clearly if a real antibody like anti-E or anti-Jkᵃ is lurking underneath! Here is the life-saving safety catch: DTT ALSO snaps the disulfide bonds of the Kell (K1) antigen on those reagent cells, making your DTT panel completely blind to anti-K! Therefore, unless pre-daratumumab baseline phenotyping/genotyping already proved the patient is K+, you MUST safely issue K-negative RBCs!",
    distractorNotes: [
      "Heating plasma to 56°C destroys complement (not therapeutic IgG1 anti-CD38), and issuing uninvestigated crossmatch-incompatible blood risks missing a fatal underlying alloantibody.",
      "Ficin does not resolve daratumumab CD38 panreactivity and is applied to RBCs (not plasma); the DTT protocol specifically requires K-negative (not Fy(a−)) RBC protection.",
      "Bypassing the AHG crossmatch leaves the patient completely unprotected against clinically significant IgG alloantibodies (Rh, Kidd, Duffy, Kell) masked behind daratumumab.",
    ],
    sourceCitation:
      "Canadian Blood Services / NAC Daratumumab Guidance (2026), CSTM Standards & CAMLPR 2025 DACUM Transfusion Medicine (SF)",
    is2026Update: true,
    canadaUpdateNote:
      "2026 Canadian Blood Services and NAC guidelines mandate baseline extended RBC phenotyping/genotyping BEFORE initiating anti-CD38 therapy (daratumumab/isatuximab); once on therapy, DTT-treated reagent RBCs resolve IAT panreactivity paired with mandatory K-negative RBC issue (unless proven K+ at baseline).",
    difficulty: "case",
  },
  {
    id: "p4m-36",
    discipline: "transfusion",
    moduleId: "tm-5",
    dacumDomain: "PR",
    dacumCode: "TM-PR",
    stem: "An inpatient with severe Warm Autoimmune Hemolytic Anemia (WAIHA, Hb = 54 g/L, transfused 10 days ago) has a 3+ anti-IgG DAT, a pan-reactive 3+ acid eluate, and pan-reactive 3+ IAT panel across all 11 cells. The admitting resident phones demanding you 'just prewarm the tubes so we get 100% compatible blood in 15 minutes.' How should the MLT explain the difference between cold vs. warm autoantibody workups and coordinate safe patient care?",
    options: [
      "Comply with the resident's request to prewarm at 37°C, because prewarming removes warm IgG autoantibodies identically to cold IgM autoantibodies",
      "Inform the resident that no blood can ever be issued to a WAIHA patient until the autoantibody resolves spontaneously over several weeks",
      "Explain prewarming is for COLD autoantibodies, WAIHA requires alloadsorption (recently transfused) to exclude alloantibodies, and engage the Transfusion Medicine physician for urgent release",
      "Report the panel as 'Warm autoantibody only' without adsorption because a pan-reactive acid eluate guarantees zero underlying alloantibodies exist",
    ],
    correctIndex: 2,
    analogyRationale:
      "Cold and warm autoantibodies need totally different toolkits! Prewarming works ONLY for COLD IgM autoantibodies (melting them off at 37°C so IgG alloantibodies shine cleanly at AHG). A WARM IgG autoantibody thrives right at 37°C—so prewarming won't touch it, and up to 30–40% of WAIHA patients hide a deadly alloantibody (like anti-E, anti-K, or anti-Jkᵃ) underneath that 3+ panreactive blanket! To peel off the autoantibody blanket safely, you perform autoadsorption (if untransfused for >3 months) OR alloadsorption using phenotype-selected donor cells (mandatory here because he was transfused 10 days ago!). Because full alloadsorption takes hours and Hb 54 g/L can be life-threatening, collaborative professionalism means explaining clearly to the resident AND looping in the Transfusion Medicine physician immediately for emergency phenotypically matched release!",
    distractorNotes: [
      "Prewarming eliminates cold IgM binding below 37°C—warm IgG autoantibodies bind maximally at 37°C, so prewarming leaves the 3+ panreactivity completely unchanged.",
      "Withholding life-saving RBCs at Hb 54 g/L in a decompensating WAIHA patient can be fatal; Blood Bank medical directors routinely authorize urgent phenotypically matched ('least-incompatible' after alloantibody evaluation) release when clinically indicated.",
      "A pan-reactive eluate confirms warm autoantibody on the patient's RBCs, but NEVER rules out coexisting free alloantibodies in patient plasma—adsorption is essential!",
    ],
    sourceCitation:
      "Harmening Modern Blood Banking 6th Ed. (Ch. 20 Autoimmune Hemolytic Anemias), CBS Clinical Guide & CAMLPR 2025 DACUM Transfusion Medicine (PR)",
    difficulty: "case",
  },
  {
    id: "p4m-37",
    discipline: "transfusion",
    moduleId: "tm-6",
    dacumDomain: "SC",
    dacumCode: "TM-SC",
    stem: "A surgical patient received 1 unit of packed RBCs 5 weeks ago. Today, the surgical team orders 2 additional units of packed RBCs. The patient has two historical concordant Group A RhD-positive determinations on file, zero history of clinically significant antibodies, and a negative antibody screen on a specimen drawn 102 hours (4 days and 6 hours) ago. Under 2026 Canadian CSA Z902 / CSTM standards, can these units be released via Electronic (Computer) Crossmatch using the existing sample?",
    options: [
      "NO—CSA Z902 enforces a 96-hour specimen limit within 3 months of transfusion; redraw and re-screen before Electronic Crossmatch",
      "YES—CSA Z902 permits pre-transfusion specimens to remain valid for 7 full days (168 hours) after any transfusion as long as the antibody screen was negative",
      "NO—Canadian CSA Z902 enforces a strict 72-hour specimen validity limit AND prohibits Electronic Crossmatch for any patient who has ever received a blood transfusion",
      "YES—because the patient has two historical ABO/Rh determinations on file, Electronic Crossmatch may proceed indefinitely without a fresh specimen",
    ],
    correctIndex: 0,
    analogyRationale:
      "Here is a rock-solid Canadian CSA Z902 timing rule every CAMLPR candidate must lock in! Whenever a patient has been transfused OR pregnant within the past 3 months (or history is unknown), new alloantibodies can pop up rapidly—so Canadian CSA Z902 / CSTM sets a strict 96-HOUR (4-day) specimen expiration clock (note: US AABB uses 3 days/72 hours, whereas Canada uses 96 hours!). At 102 hours, this specimen has expired by 6 hours—you MUST collect a fresh specimen and repeat the Type & Screen! Once the fresh sample confirms concordant ABO/Rh (giving ≥2 concordant determinations, at least one current), a negative current antibody screen, and zero historical clinically significant antibodies on a validated LIS, Electronic Crossmatch is cleared for takeoff!",
    distractorNotes: [
      "Extended specimen validity (e.g., 7–30 days in some institutional outpatient policies) applies ONLY when the patient has NOT been transfused or pregnant within the past 3 months; at 5 weeks post-transfusion, the 96-hour CSA Z902 ceiling is absolute.",
      "72 hours is the legacy US AABB rule (Canadian CSA Z902 uses 96 hours!), and prior transfusion does NOT disqualify Electronic Crossmatch once a fresh valid specimen (<96 h) has a negative screen and zero historical antibodies.",
      "Historical ABO/Rh determinations alone NEVER substitute for a valid current specimen within the 96-hour window after recent transfusion or pregnancy.",
    ],
    sourceCitation:
      "CSA Z902 Blood and Blood Components (2026), CSTM Standards & CAMLPR 2025 DACUM Transfusion Medicine (SC)",
    is2026Update: true,
    canadaUpdateNote:
      "Canadian CSA Z902 / CSTM standards enforce a 96-hour (4-day) pre-transfusion specimen validity window for patients transfused or pregnant within the past 3 months (distinct from the US AABB 72-hour rule) alongside strict 4-pillar Electronic Crossmatch eligibility criteria.",
    difficulty: "applied",
  },
  {
    id: "p4m-38",
    discipline: "transfusion",
    moduleId: "tm-6",
    dacumDomain: "RC",
    dacumCode: "TM-RC",
    stem: "A 57-year-old woman scheduled for bowel resection has a completely NEGATIVE current antibody screen (0 across all 3 screening cells on a fresh 12-hour specimen) and three concordant Group O RhD-positive historical determinations. However, a provincial transfusion registry check reveals a confirmed anti-Jkᵃ identified 4 years earlier following a previous trauma transfusion. Which crossmatch method, donor unit selection, and documentation/reporting step are MANDATORY under CSA Z902?",
    options: [
      "Release standard Group O RhD-positive units via Electronic Crossmatch because the current antibody screen is negative and 4 years have elapsed",
      "Perform an Immediate-Spin (IS) crossmatch only on random Group O RhD-positive units because anti-Jkᵃ has disappeared from circulation",
      "Select random unphenotyped Group O units and perform a full AHG crossmatch; if the AHG crossmatch is negative, anti-Jkᵃ cannot cause a transfusion reaction",
      "Electronic/IS crossmatches are prohibited; select Jk(a−) units, perform a full 37°C/AHG crossmatch, and flag permanent LIS/issue tags",
    ],
    correctIndex: 3,
    analogyRationale:
      "Think of a patient's historical antibody record like a permanent allergy bracelet that NEVER expires—even if the antibody has faded completely off today's radar screen! Because anti-Jkᵃ is famous for dropping below detectable limits and rebounding violently (anamnestic DHTR!) within days of re-exposure to Jk(a+) blood, a negative AHG crossmatch on a random Jk(a+) unit gives FALSE security—there simply isn't enough free circulating anti-Jkᵃ today to agglutinate the donor cells yet, even though memory B-cells are poised to strike! Therefore, CSA Z902 strictly bans Electronic and Immediate-Spin crossmatches for ANY historical clinically significant antibody: you MUST issue phenotyped Jk(a−) antigen-negative RBCs, perform a FULL 37°C/AHG crossmatch, lock the permanent LIS flag, and document clearly on the unit tag!",
    distractorNotes: [
      "Any history of a clinically significant alloantibody permanently disqualifies a patient from Electronic Crossmatch—regardless of how many years ago it was detected or how negative today's screen looks.",
      "Immediate-Spin crossmatch detects only ABO incompatibility and fails completely to protect against anamnestic IgG DHTRs.",
      "A negative AHG crossmatch against a random Jk(a+) donor unit occurs whenever evanescent anti-Jkᵃ has fallen below detectable titer—still triggering a severe delayed hemolytic transfusion reaction once transfused! Antigen-negative Jk(a−) selection is mandatory.",
    ],
    sourceCitation:
      "CSA Z902 / CSTM Compatibility Testing Standards, Harmening 6th Ed. (Ch. 10) & CAMLPR 2025 DACUM Transfusion Medicine (RC)",
    difficulty: "case",
  },
  {
    id: "p4m-39",
    discipline: "transfusion",
    moduleId: "tm-6",
    dacumDomain: "PR",
    dacumCode: "TM-PR",
    stem: "Two critically injured multi-trauma patients arrive simultaneously in Code Omega hemorrhagic shock before Type & Screen samples can be typed: Patient A is a 24-year-old female (childbearing potential) and Patient B is a 59-year-old male. Under Canadian Blood Services / CSA Z902 Massive Hemorrhage Protocol (MHP) and emergency release standards, what is the optimal uncrossmatched RBC stewardship, balanced ratio strategy, and key metabolic complication to flag for the trauma team?",
    options: [
      "Issue uncrossmatched Group O RhD-negative RBCs to BOTH patients indefinitely until crossmatching finishes tomorrow, transfusing 6 units of RBCs before any plasma or platelets",
      "Issue uncrossmatched O-neg to the 24yo female and O-pos to the 59yo male, activate 1:1:1 MTP with signed release, and flag citrate hypocalcemia (↓iCa²⁺)",
      "Refuse to release any blood until complete 45-minute ABO/Rh typing and antibody screening finish, because issuing uncrossmatched blood violates CSA Z902",
      "Issue uncrossmatched Group AB RhD-positive packed RBCs to both patients because Group AB is the universal red blood cell donor",
    ],
    correctIndex: 1,
    analogyRationale:
      "During a Code Omega massive hemorrhage, smart Canadian Blood Bank stewardship saves TWO lives at once! Group O RhD-negative blood is liquid gold—only ~7% of donors are O-neg—so hospital MHP policies prioritize uncrossmatched O-negative RBCs strictly for females of childbearing potential (≤45–50 yrs, preventing lifelong anti-D/HDFN!) while safely issuing uncrossmatched O-positive RBCs to males and older females! Obtain the pre-transfusion tube immediately (before donor blood masks the patient's own ABO/Rh!), secure the physician's signed emergency-release acknowledgment, and transition to type-specific blood as soon as ABO/Rh completes. Meanwhile, rapid massive transfusion floods circulation with citrate anticoagulant—which chelates free ionized calcium (↓iCa²⁺), impairing both cardiac contractility and clot formation (part of the lethal triad alongside hypothermia and acidosis)—making balanced 1:1:1 component ratios and calcium monitoring vital!",
    distractorNotes: [
      "Depleting limited O-negative reserves on a 59-year-old male risks exhausting stock for females of childbearing potential, and giving 6 units of RBCs without plasma/platelets causes severe dilutional coagulopathy.",
      "CSA Z902 explicitly permits documented emergency uncrossmatched release when delaying transfusion poses an immediate threat to life—never hold back emergency blood during exsanguinating shock.",
      "Group AB is the universal PLASMA donor (no anti-A/anti-B), whereas Group O is the universal RED CELL donor—transfusing Group AB RBCs to a Group O patient causes catastrophic fatal acute intravascular hemolysis!",
    ],
    sourceCitation:
      "Canadian Blood Services Massive Hemorrhage Toolkit (2026), CSA Z902 & CAMLPR 2025 DACUM Transfusion Medicine (PR)",
    difficulty: "case",
  },
  {
    id: "p4m-40",
    discipline: "transfusion",
    moduleId: "tm-6",
    dacumDomain: "SF",
    dacumCode: "TM-SF",
    stem: "To prevent fatal Transfusion-Associated Graft-versus-Host Disease (TA-GVHD) in an immunocompromised bone marrow transplant recipient and an intrauterine transfusion (IUT) neonate, a Canadian hospital blood bank gamma-irradiates two SAGM packed RBC units (original 42-day expiry): Unit #1 is irradiated on Day 10 after collection, and Unit #2 is irradiated on Day 19 after collection. Under 2026 Canadian CSA Z902 / CBS standards, what are the EXACT revised expiration limits for both units, why does irradiation shorten shelf life, and what applies to CBS pathogen-reduced platelets?",
    options: [
      "Unit #1 expires on Day 38 (28 days post-irradiation) and Unit #2 expires on Day 42 (original expiry); CBS pathogen-reduced platelets MUST also be gamma-irradiated prior to issue",
      "Both Unit #1 and Unit #2 expire exactly 24 hours after gamma irradiation regardless of collection date, because irradiation sterilizes bacterial contaminants",
      "Unit #1 = Day 24 and Unit #2 = Day 28 (14d post-irradiation OR 28d from collection, whichever comes first, due to K⁺ leakage); CBS pathogen-reduced platelets need no irradiation",
      "Unit #1 expires on Day 28 from collection and Unit #2 expires on Day 33 from collection; gamma irradiation only shortens expiry to prevent calcium depletion",
    ],
    correctIndex: 2,
    analogyRationale:
      "STOP AND LOCK THIS 2026 CANADIAN EXAM FAVORITE INTO PERMANENT MEMORY! Older US textbooks (Harmening 2012 / US AABB) taught '28 days post-irradiation'—but Canada (CSA Z902 / Canadian Blood Services) enforces a MUCH STRICTER safety rule for irradiated RBCs: **14 days post-irradiation OR 28 days from collection, WHICHEVER COMES FIRST!** Let's test both units: Unit #1 (irradiated Day 10) → 10 + 14 = Day 24 (which comes BEFORE Day 28, so expires Day 24!). Unit #2 (irradiated Day 19) → 19 + 14 = Day 33 (which EXCEEDS Day 28, so the 28-day post-collection ceiling caps it on Day 28—only 9 days post-irradiation!). Why? Gamma rays (minimum 25 Gy) disable donor T-lymphocyte DNA to stop fatal TA-GVHD, but also punch microscopic leaks into RBC membranes so intracellular potassium (K⁺) pours rapidly into the supernatant (especially dangerous for neonates/IUTs, who need fresh irradiated RBCs!). Bonus 2026 CBS pearl: 100% of CBS platelets are now INTERCEPT pathogen-reduced (amotosalen + UVA), which already inactivates T-lymphocytes—so NO extra gamma irradiation is needed!",
    distractorNotes: [
      "28 days post-irradiation is the US AABB rule—NOT Canadian CSA Z902 (which caps at 14 days post-irradiation OR 28 days from collection, whichever comes first)—and CBS INTERCEPT pathogen-reduced platelets do NOT need additional gamma irradiation.",
      "24 hours applies to washed or open-system pooled/rejuvenated RBCs (and specific massive neonatal/IUT fresh-irradiation policies require <24 h post-irradiation for hyperkalemia prevention, NOT standard adult irradiated stock expiry), and 25 Gy irradiation does NOT sterilize bacteria.",
      "Unit #2 irradiated on Day 19 cannot extend to Day 33 because it hits the mandatory 28-day post-collection Canadian ceiling, and the primary supernatant hazard is potassium (K⁺) leakage (not calcium depletion).",
    ],
    sourceCitation:
      "CSA Z902 / Canadian Blood Services Irradiated & Pathogen-Reduced Component Standards (2026) & CAMLPR 2025 DACUM Transfusion Medicine (SF)",
    is2026Update: true,
    canadaUpdateNote:
      "CRITICAL CANADA vs. US DISTINCTION: Unlike US AABB guidelines (28 days post-irradiation), Canadian CSA Z902 / CBS standards strictly limit irradiated RBC storage to 14 days post-irradiation OR 28 days from collection, whichever comes first—and CBS INTERCEPT pathogen-reduced platelets (7-day shelf life) require NO additional gamma irradiation for TA-GVHD prevention.",
    difficulty: "applied",
  },
];
