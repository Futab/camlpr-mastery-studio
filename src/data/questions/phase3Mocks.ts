import type { Question } from "@/types/portal";

/**
 * Phase 3 Full-Length Timed Mock-Exclusive Question Bank — 40 Brand-New Canadian CAMLPR Questions
 * Balance: 20 Clinical Chemistry (p3m-01..p3m-20, covering CC-1..CC-4)
 *          20 Clinical Microbiology (p3m-21..p3m-40, covering MB-1..MB-4)
 * Mix: ~60% Theory & Pathophysiology (24 Qs) · ~40% Operational, Biosafety, QA & Troubleshooting (16 Qs)
 * Domain Balance across all 8 CAMLPR 2025 DACUM Domains:
 *   SC(5), PT(5), EI(5), RC(5), ER(5), SF(5), PR(5), QA(5)
 * Correct Index Balance: 0(10), 1(10), 2(10), 3(10) [5 each per discipline]
 * Standards: 100% Canadian SI Units · 4 Core MLT Disciplines · 2026 Canada Clinical Patches
 */
export const PHASE3_MOCK_EXTRA_QUESTIONS: Question[] = [
  // =========================================================================
  // CLINICAL CHEMISTRY — Full-Length Mock Bank (p3m-01 to p3m-20)
  // Modules: cc-1(4), cc-2(4), cc-3(6), cc-4(6)
  // Domains: SF(2), SC(2), QA(3), PT(3), ER(3), EI(3), RC(2), PR(2)
  // Correct Indices: 0(5), 1(5), 2(5), 3(5)
  // =========================================================================
  {
    id: "p3m-01",
    discipline: "chemistry",
    moduleId: "cc-1",
    dacumDomain: "SF",
    dacumCode: "CC-SF",
    stem: "Immediately after completing an inpatient chemistry venipuncture, the needle safety shield fails to lock and the contaminated needle punctures a technologist's gloved thumb, drawing a small drop of blood. Under Canadian CCOHS bloodborne pathogen guidelines, what is the correct immediate first-aid and post-exposure protocol?",
    options: [
      "Allow gentle bleeding, wash thoroughly with soap and running water without squeezing or applying bleach, report immediately to Occupational Health/ED for timely HIV/HBV/HCV risk assessment, and discard used needles uncapped into a puncture-resistant sharps container",
      "Squeeze and milk the puncture site aggressively for 5 minutes, scrub with 1:10 sodium hypochlorite bleach, recap the needle carefully, and report at the end of the shift",
      "Cover the glove puncture with sterile gauze without washing so Occupational Health can inspect the blood, and place the needle in a red biohazard bag",
      "Soak the thumb in 70% isopropanol for 15 minutes and wait 72 hours to see if local redness develops before notifying the supervisor",
    ],
    correctIndex: 0,
    analogyRationale:
      "Think of a tiny puncture wound like a delicate hallway: scrubbing it with caustic bleach or aggressively squeezing/milking the finger acts like slamming doors and bruising the walls, causing local tissue trauma that can actually drive bloodborne viruses deeper into circulation. Under Canadian CCOHS guidelines, let it bleed gently on its own, flush and wash cleanly with soap and running water, discard sharps immediately uncapped into a rigid puncture-resistant container, and seek urgent post-exposure assessment (HIV post-exposure prophylaxis is most effective when started within 1–2 hours!).",
    distractorNotes: [
      "Squeezing/milking the wound or applying bleach causes tissue injury and does not reduce viral transmission; recapping needles causes secondary injuries.",
      "Waiting 72 hours or until shift end misses the critical early window for HIV post-exposure prophylaxis (PEP) and HBV immune globulin.",
      "Used needles must NEVER go into soft biohazard bags; they belong strictly in rigid, leak-proof, puncture-resistant sharps containers.",
    ],
    sourceCitation:
      "CCOHS Needlestick & Sharps Injury First Aid (2026) & Biochemistry CSMLS 100 Q&A (OCR Q4) · CAMLPR 2025 DACUM Clinical Chemistry (SF)",
    is2026Update: true,
    canadaUpdateNote:
      "Legacy workplace habits sometimes advised squeezing the puncture site or applying antiseptic bleach. Current 2026 Canadian CCOHS protocols strictly prohibit forceful squeezing/milking and caustic agents—wash immediately with soap and water and initiate urgent post-exposure evaluation.",
    difficulty: "applied",
  },
  {
    id: "p3m-02",
    discipline: "chemistry",
    moduleId: "cc-1",
    dacumDomain: "SF",
    dacumCode: "CC-SF",
    stem: "To prepare a 1.0 mol/L working sulfuric acid reagent from concentrated 18 mol/L sulfuric acid (H₂SO₄), which dilution sequence, engineering control, and WHMIS 2015 (GHS) hazard pictogram are required in a Canadian clinical chemistry laboratory?",
    options: [
      "Pour distilled water rapidly into concentrated acid on the open bench; Exclamation Mark pictogram inside a black circle",
      "Mix equal volumes of acid and water simultaneously inside a Class II biosafety cabinet; Flame Over Circle pictogram",
      "Slowly add concentrated acid to cold reagent water (never water to acid) inside a chemical fume hood wearing acid-resistant PPE; Corrosion pictogram inside a red-bordered diamond",
      "Heat the water to 60°C first and add acid in a closed centrifuge tube; WHMIS Class E black-and-white corrosive circle",
    ],
    correctIndex: 2,
    analogyRationale:
      "Remember the classic chemistry rhyme: 'Do as you oughta—Always Add Acid to water (AAA)!' Concentrated sulfuric acid is denser than water and releases explosive exothermic heat when hydrated. If you pour water on top of concentrated acid, that small layer of water flashes instantaneously into scalding steam—volcanically spraying concentrated acid into your face! Slowly trickling acid down the glass wall into cold water inside a chemical fume hood lets the large body of water absorb the heat safely, matching the WHMIS 2015 red-diamond Corrosion pictogram (test tubes pouring onto a hand and metal bar).",
    distractorNotes: [
      "Class II biosafety cabinets recirculate 70% of air through HEPA filters that DO NOT trap volatile acid fumes—always use a ducted chemical fume hood for volatile or corrosive chemicals.",
      "WHMIS 1988 Class E black-circled pictograms are obsolete in Canada; WHMIS 2015 / GHS uses standardized red-bordered diamond pictograms.",
    ],
    sourceCitation:
      "Health Canada WHMIS 2015 / GHS Regulations, CCOHS & Bishop Clinical Chemistry 9th Ed. (Ch. 1 Safety) · CAMLPR 2025 DACUM Clinical Chemistry (SF)",
    is2026Update: true,
    canadaUpdateNote:
      "WHMIS 2015 / GHS replaced WHMIS 1988 circular lettered hazard symbols (such as Class E Corrosive) with standardized red-bordered diamond pictograms and Hazard Categories across all Canadian laboratories.",
    difficulty: "foundational",
  },
  {
    id: "p3m-03",
    discipline: "chemistry",
    moduleId: "cc-1",
    dacumDomain: "SC",
    dacumCode: "CC-SC",
    stem: "An outpatient walks briskly into the clinic and has venipuncture performed while standing upright rather than seated; on the same bench, a neonatal heel-stick serum bilirubin specimen sits uncovered under bright fluorescent lamps for 3 hours before analysis. How do these two controllable pre-analytical variables distort results?",
    options: [
      "Upright posture hemodilutes serum proteins by 10%; bright light falsely INCREASES bilirubin via oxidation",
      "Upright posture concentrates non-filterable analytes (albumin, total protein, protein-bound calcium, lipids) by ~8–10% via fluid shift; bright light photo-oxidizes bilirubin, falsely DECREASING measured bilirubin",
      "Upright posture lowers potassium by 2.0 mmol/L; fluorescent light stabilizes conjugated bilirubin",
      "Neither posture nor light exposure measurably alters chemistry analytes once the tube has clotted",
    ],
    correctIndex: 1,
    analogyRationale:
      "Standing upright lets gravity pull plasma water downward into leg tissues like squeezing water out of a sponge—leaving behind larger molecules that cannot squeeze through capillary walls (albumin, total protein, protein-bound calcium, cholesterol, and RBCs) roughly 8–10% more concentrated! Meanwhile, bilirubin acts like a vampire around bright light: UV/blue fluorescent wavelengths break bilirubin down into colorless photo-oxidation products (the exact same physics behind newborn phototherapy lamps!), dropping measured serum bilirubin by up to 30–50% if you fail to wrap the tube in foil or amber sleeves.",
    distractorNotes: [
      "Moving from standing to supine (lying flat) causes hemodilution; moving from lying/seated to standing causes hemoconcentration.",
      "Light degrades (decreases) bilirubin—never increases it—which is why bilirubin specimens must be protected from light immediately after collection.",
    ],
    sourceCitation:
      "Biochemistry CSMLS 100 Q&A (OCR Q62) & Bishop Clinical Chemistry 9th Ed. (Pre-analytical Variables) · CAMLPR 2025 DACUM Clinical Chemistry (SC)",
    difficulty: "applied",
  },
  {
    id: "p3m-04",
    discipline: "chemistry",
    moduleId: "cc-1",
    dacumDomain: "SC",
    dacumCode: "CC-SC",
    stem: "An inpatient receiving a continuous peripheral IV infusion of 5% dextrose in water (D5W) in the left forearm has routine morning chemistry drawn from the left antecubital vein directly ABOVE the active IV site. Results trigger delta-check flags: Na⁺ 112 mmol/L (previous 139), K⁺ 2.8 mmol/L (previous 4.1), Cl⁻ 80 mmol/L (previous 102), Glucose 42.5 mmol/L (previous 5.6), and Total Protein 44 g/L (previous 72). What is the root cause and required action?",
    options: [
      "Sudden onset of diabetic hyperosmolar coma; telephone the critical glucose of 42.5 mmol/L immediately so insulin can be started",
      "K₂EDTA carryover from wrong order of draw; repeat sodium only on a direct ISE",
      "In vitro hemolysis during aspiration; spin the specimen a second time and release glucose and sodium",
      "IV fluid (D5W) contamination diluting all blood constituents while massively spiking glucose; withhold/reject the results, notify the care unit, and request recollection from the opposite arm",
    ],
    correctIndex: 3,
    analogyRationale:
      "Imagine scooping water from a river 10 metres downstream from a sugar-syrup factory pipe! Drawing blood proximal to (above) an active D5W IV line sucks pure sugar water straight into the vacutainer—simultaneously watering down every normal blood solute (Na⁺, K⁺, Cl⁻, protein, and Hb all plummet in parallel!) while launching glucose into the stratosphere (42.5 mmol/L). Releasing that bogus glucose could trigger a lethal insulin overdose in a euglycemic patient—hold the entire panel, document IV contamination, and draw from the opposite arm (or distal/below the IV after pausing infusion per hospital policy).",
    distractorNotes: [
      "True hyperglycemia (HHS) causes a modest translocational drop in Na⁺ (~1.6 mmol/L per 5.6 mmol/L glucose rise → ~130 mmol/L), NEVER dropping Na⁺ to 112 mmol/L while simultaneously crashing total protein from 72 to 44 g/L and K⁺ to 2.8 mmol/L!",
      "K₂EDTA contamination spikes potassium sharply upward and crashes calcium, whereas here K⁺ dropped due to D5W dilution.",
    ],
    sourceCitation:
      "Bishop Clinical Chemistry 9th Ed. (Ch. 1 Pre-analytical Errors & Delta Checks) & CLSI GP41 · CAMLPR 2025 DACUM Clinical Chemistry (SC)",
    difficulty: "case",
  },
  {
    id: "p3m-05",
    discipline: "chemistry",
    moduleId: "cc-2",
    dacumDomain: "QA",
    dacumCode: "CC-QA",
    stem: "Over four consecutive morning runs of serum urea on an automated chemistry analyzer, Level 1 QC plots steadily at +1.2 SD, +1.5 SD, +1.7 SD, and +1.9 SD (while Level 2 hovers near +0.6 SD). Not a single QC value has crossed ±2 SD. Which Westgard multi-rule is violated, and what type of analytical error does it signal?",
    options: [
      "No rule is violated because values remain inside ±2 SD; accept all four runs and report patient results",
      "4_1s rejection rule; systematic error (such as gradual reagent evaporation or subtle calibration drift) detected before controls breach ±2 SD",
      "R_4s rejection rule; isolated random pipetting error affecting only Day 4",
      "2_2s warning rule; acceptable physiological variance across reagent days",
    ],
    correctIndex: 1,
    analogyRationale:
      "Flipping a fair coin and getting four heads in a row happens occasionally—but having four consecutive darts ALL land more than 1 full SD above center (+1.2, +1.5, +1.7, +1.9 SD) has less than a 0.1% probability by chance! That is the exact power of the Westgard 4_1s rule: even before a single control crosses the ±2 SD warning fence, four consecutive points exceeding +1 SD (or −1 SD) on the same side catch an emerging systematic error (like evaporating control/reagent or creeping calibration drift) early so you can fix it before patients are misclassified.",
    distractorNotes: [
      "R_4s detects random error when two controls in the SAME run differ by >4 SD on opposite sides of the mean.",
      "Waiting until a point finally breaches ±2 SD or ±3 SD ignores a textbook 4_1s systematic drift warning.",
    ],
    sourceCitation:
      "Biochemistry CSMLS 100 Q&A (OCR Q9 & Q13) & Westgard QC Multi-Rule Standards · CAMLPR 2025 DACUM Clinical Chemistry (QA)",
    difficulty: "applied",
  },
  {
    id: "p3m-06",
    discipline: "chemistry",
    moduleId: "cc-2",
    dacumDomain: "QA",
    dacumCode: "CC-QA",
    stem: "A Canadian hospital chemistry department transitions its serum alkaline phosphatase (ALP) assay from a legacy DEA-buffer method to a newly standardized IFCC AMP-buffer enzymatic method on a replacement analyzer. What key analytical consequence must be anticipated, and what minimum sample size is required under CLSI EP28 to verify a transferred manufacturer reference interval?",
    options: [
      "Reference intervals never change between methodologies; run 2 levels of commercial QC once and adopt the old interval",
      "Only calibration slope changes; verify the reference interval by testing 5 hospitalized ICU patients",
      "Reference intervals only change when a new lot of the exact same reagent arrives; no patient verification is needed",
      "Changing testing methodology alters reference intervals; verify a transferred interval using at least 20 healthy reference individuals (if >2 fall outside, establish a new interval using ≥120 healthy individuals)",
    ],
    correctIndex: 3,
    analogyRationale:
      "Switching assay methodologies is like switching from measuring shoe sizes in UK sizing to European sizing—even on the exact same healthy foot, the number shifts dramatically (DEA-buffer ALP reads roughly twice as high as IFCC AMP-buffer ALP)! Under CLSI EP28-A3c and Canadian ISO 15189 accreditation, you cannot blindly carry over an old reference interval: to verify a manufacturer's proposed interval for your local population, test at least 20 healthy individuals—if ≤2 (≤10%) fall outside the limits, transfer is verified; otherwise, run a full de novo reference interval study with ≥120 healthy subjects.",
    distractorNotes: [
      "Hospitalized ICU patients are acutely ill and CANNOT be used as healthy reference individuals to verify reference intervals.",
      "Routine reagent lot changes require lot-to-lot comparison (QC + patient pool checks), whereas changing methodology fundamentally shifts biological reference intervals.",
    ],
    sourceCitation:
      "Biochemistry CSMLS 100 Q&A (OCR Q11) & CLSI EP28-A3c Reference Intervals · CAMLPR 2025 DACUM Clinical Chemistry (QA)",
    difficulty: "foundational",
  },
  {
    id: "p3m-07",
    discipline: "chemistry",
    moduleId: "cc-2",
    dacumDomain: "PT",
    dacumCode: "CC-PT",
    stem: "During a manual method-linearity check, a technologist prepares a four-tube serial two-fold dilution from a 24.0 mmol/L glucose stock solution: Tube 1 contains 1.0 mL stock + 1.0 mL isotonic saline; 1.0 mL from Tube 1 is transferred into 1.0 mL saline in Tube 2; 1.0 mL from Tube 2 into 1.0 mL saline in Tube 3; and 1.0 mL from Tube 3 into 1.0 mL saline in Tube 4. What are the final dilution and glucose concentration in Tube 4?",
    options: [
      "Final dilution 1:16; final glucose concentration 1.50 mmol/L",
      "Final dilution 1:8; final glucose concentration 3.00 mmol/L",
      "Final dilution 1:4; final glucose concentration 6.00 mmol/L",
      "Final dilution 1:32; final glucose concentration 0.75 mmol/L",
    ],
    correctIndex: 0,
    analogyRationale:
      "Think of a serial 1:2 dilution like folding a piece of paper in half four times—each transfer cuts the concentration cleanly in half! Count step by step from the 24.0 mmol/L stock: Tube 1 = 1:2 (12.0 mmol/L) → Tube 2 = 1:4 (6.0 mmol/L) → Tube 3 = 1:8 (3.0 mmol/L) → Tube 4 = 1:16 (24.0 ÷ 16 = 1.50 mmol/L). Checking the exponent formula (1/2)⁴ = 1/16 guarantees you never slip by one tube!",
    distractorNotes: [
      "1:8 (3.00 mmol/L) is Tube 3—a classic off-by-one mistake caused by treating Tube 1 as undiluted stock rather than the first 1:2 dilution.",
      "1:4 (6.00 mmol/L) mistakenly adds dilution steps (2 + 2 = 4) instead of multiplying (2 × 2 × 2 × 2 = 16).",
    ],
    sourceCitation:
      "Bishop Clinical Chemistry 9th Ed. (Ch. 1 Serial Dilutions & Lab Math) · CAMLPR 2025 DACUM Clinical Chemistry (PT)",
    difficulty: "applied",
  },
  {
    id: "p3m-08",
    discipline: "chemistry",
    moduleId: "cc-2",
    dacumDomain: "PT",
    dacumCode: "CC-PT",
    stem: "You must prepare two aqueous reagents in the clinical chemistry laboratory: (1) 1.00 L of 10% (w/v) trichloroacetic acid (TCA), and (2) 250 mL of 0.10 mol/L calcium chloride using calcium chloride dihydrate crystals (CaCl₂·2H₂O, molar mass = 147.0 g/mol; anhydrous CaCl₂ = 111.0 g/mol). What exact masses must you weigh?",
    options: [
      "10 g of TCA brought to 1.00 L; 2.78 g of CaCl₂·2H₂O brought to 250 mL",
      "100 g of TCA brought to 1.00 L; 14.70 g of CaCl₂·2H₂O brought to 250 mL",
      "100 g of TCA brought to 1.00 L; 3.68 g of CaCl₂·2H₂O brought to 250 mL",
      "100 g of TCA added to exactly 1.00 L of water; 2.78 g of CaCl₂·2H₂O brought to 250 mL",
    ],
    correctIndex: 2,
    analogyRationale:
      "Two classic chemistry lab-math traps solved cleanly! First, '% (w/v)' ALWAYS means grams per 100 mL of FINAL solution: 10% (w/v) = 10 g per 100 mL = 100 g brought up to 1.00 L total volume (not poured on top of 1.00 L water!). Second, when weighing a hydrated salt from the shelf, its crystal water rides along on the analytical balance like packaging around an apple—so you MUST use the hydrated molar mass (147.0 g/mol, NOT anhydrous 111.0 g/mol): Moles = 0.10 mol/L × 0.250 L = 0.025 mol; Mass = 0.025 × 147.0 = 3.675 g ≈ 3.68 g!",
    distractorNotes: [
      "2.78 g uses the anhydrous molar mass (111.0 g/mol) instead of the dihydrate bottle molar mass (147.0 g/mol), leaving your solution 25% too weak.",
      "14.70 g prepares a full 1.00 L of 0.10 mol/L CaCl₂·2H₂O, forgetting to scale down to 250 mL (0.250 L).",
      "10 g in 1.00 L yields a 1% (w/v) solution, not 10% (w/v).",
    ],
    sourceCitation:
      "Bishop Clinical Chemistry 9th Ed. (Ch. 1 Percent Solutions & Hydrated Molarity) · CAMLPR 2025 DACUM Clinical Chemistry (PT)",
    difficulty: "applied",
  },
  {
    id: "p3m-09",
    discipline: "chemistry",
    moduleId: "cc-3",
    dacumDomain: "ER",
    dacumCode: "CC-ER",
    stem: "High-throughput automated chemistry analyzers routinely perform bichromatic spectrophotometry—measuring absorbance simultaneously at a primary analytical wavelength (where the chromogen absorbs maximally) and a secondary reference wavelength (where the chromogen does not absorb), then subtracting the secondary absorbance. What operational problem does bichromatic analysis reduce?",
    options: [
      "Complete elimination of the need for calibration curves or reagent blanks",
      "Non-specific background optical interference from mild hemolysis, icterus, lipemia, or minor cuvette scratches",
      "Electrolyte exclusion errors on indirect ion-selective electrodes",
      "Stray-light degradation of the deuterium UV light source",
    ],
    correctIndex: 1,
    analogyRationale:
      "Picture trying to measure how dark a red dye is inside a slightly dusty, foggy glass jar. If you shine one green beam through the jar (absorbed by BOTH the red dye AND the fog), the fog fakes extra dye! Now shine a second far-red reference beam that ignores the red dye and ONLY sees the fog. Subtracting Beam 2 from Beam 1 cancels out the fog, mild turbidity, serum colour, and minor cuvette scratches—leaving behind the pure signal of the target analyte!",
    distractorNotes: [
      "Bichromatic subtraction reduces mild optical interference, but severe gross hemolysis/lipemia still causes chemical or extreme optical interference and requires specimen rejection or clearing.",
      "Indirect ISE electrolyte exclusion is a potentiometric water-displacement problem, completely unrelated to spectrophotometric bichromatic wavelengths.",
    ],
    sourceCitation:
      "Bishop Clinical Chemistry 9th Ed. (Ch. 4 Spectrophotometry & Automated Analyzers) · CAMLPR 2025 DACUM Clinical Chemistry (ER)",
    difficulty: "foundational",
  },
  {
    id: "p3m-10",
    discipline: "chemistry",
    moduleId: "cc-3",
    dacumDomain: "ER",
    dacumCode: "CC-ER",
    stem: "A Canadian core laboratory measures small-molecule serum cortisol via a competitive chemiluminescent immunoassay and large-molecule serum β-hCG via a two-site non-competitive ('sandwich') immunometric assay. How does measured light signal relate to analyte concentration in each format, and which format is vulnerable to the high-dose 'hook' effect?",
    options: [
      "Competitive assay signal is INVERSELY proportional to analyte concentration; non-competitive sandwich signal is DIRECTLY proportional and is vulnerable to the high-dose hook effect (falsely low result at extreme antigen excess, exposed by dilution)",
      "Competitive assay signal is DIRECTLY proportional to analyte concentration; non-competitive sandwich signal is INVERSELY proportional and immune to antigen excess",
      "Both competitive and non-competitive formats produce signals DIRECTLY proportional to concentration; only competitive assays show a high-dose hook effect",
      "Both formats produce signals INVERSELY proportional to concentration; high-dose hook effects cause falsely ELEVATED results",
    ],
    correctIndex: 0,
    analogyRationale:
      "Think of a competitive immunoassay like musical chairs with a fixed number of antibody seats: unlabeled patient hormone competes with glowing labeled hormone for limited chairs—so the MORE patient cortisol sits down, the LESS glowing label remains (INVERSE signal!). By contrast, a non-competitive 'sandwich' assay uses two antibodies (bottom bread + glowing top bread) hugging a large analyte—more β-hCG builds more glowing sandwiches (DIRECT signal!). But in extreme antigen excess (like molar pregnancy β-hCG >500,000 IU/L), excess free hCG saturates both slices of bread separately so NO complete sandwiches form—creating a dangerously FALSELY LOW 'hook effect' result that jumps dramatically higher once diluted!",
    distractorNotes: [
      "Remember the exam gold rule: Competitive = Inverse (more patient analyte → less bound label); Non-competitive sandwich = Direct (more analyte → more signal, until extreme excess causes hook effect).",
      "A high-dose hook effect produces a FALSELY LOW (not falsely high) result in a one-step sandwich immunoassay; performing a 1:10 or 1:100 dilution unmasks the true sky-high value.",
    ],
    sourceCitation:
      "Biochemistry CSMLS 100 Q&A (OCR Q51 & Q72) & Bishop Clinical Chemistry 9th Ed. (Immunoassays) · CAMLPR 2025 DACUM Clinical Chemistry (ER)",
    difficulty: "foundational",
  },
  {
    id: "p3m-11",
    discipline: "chemistry",
    moduleId: "cc-3",
    dacumDomain: "ER",
    dacumCode: "CC-ER",
    stem: "On an automated arterial blood gas analyzer, how does the Severinghaus pCO₂ electrode measure dissolved carbon dioxide in whole blood, and which primary standard solutions calibrate the companion pH electrode?",
    options: [
      "Hydrogen ions (H⁺) diffuse across a silicone membrane into a silver cathode generating amperometric current; barbital buffers (pH 6.8 and 8.6) calibrate the pH electrode",
      "Bicarbonate ions (HCO₃⁻) pass selectively across a valinomycin membrane; isotonic saline calibrates the pH electrode",
      "Carbon dioxide is reduced electrochemically at a platinum cathode polarized at −0.65 V; TRIS buffers calibrate the pH electrode",
      "Dissolved CO₂ gas diffuses across a gas-permeable Teflon/silicone membrane into an internal bicarbonate layer, forming carbonic acid (H₂CO₃) and lowering internal pH measured by an inner glass pH electrode; NIST-traceable primary standard phosphate buffers (pH ~6.84 and ~7.38) calibrate the pH electrode",
    ],
    correctIndex: 3,
    analogyRationale:
      "Picture the Severinghaus pCO₂ electrode as a regular glass pH electrode wearing a raincoat (a gas-permeable silicone/Teflon membrane) over a thin wet scarf soaked in bicarbonate! Charged ions like blood H⁺ and HCO₃⁻ CANNOT get through the raincoat—ONLY uncharged dissolved CO₂ gas sneaks inside, dissolves into carbonic acid, and drops the pH of the scarf in direct proportion to log(pCO₂). Meanwhile, the main blood pH electrode is calibrated across two NIST-traceable primary standard PHOSPHATE buffers (~6.84 and ~7.38) bracketing physiological blood pH 7.40.",
    distractorNotes: [
      "Neither H⁺ nor HCO₃⁻ crosses the pCO₂ gas-permeable membrane; only dissolved CO₂ gas diffuses across.",
      "Reduction at a platinum cathode polarized at −0.65 V describes the amperometric Clark pO₂ electrode, NOT the potentiometric Severinghaus pCO₂ electrode.",
      "Barbital buffer at pH 8.6 is used for serum protein electrophoresis (SPEP), never for blood gas pH calibration.",
    ],
    sourceCitation:
      "Biochemistry CSMLS 100 Q&A (OCR Q7 & Q69) & Bishop Clinical Chemistry 9th Ed. (Blood Gas Electrodes) · CAMLPR 2025 DACUM Clinical Chemistry (ER)",
    difficulty: "applied",
  },
  {
    id: "p3m-12",
    discipline: "chemistry",
    moduleId: "cc-3",
    dacumDomain: "QA",
    dacumCode: "CC-QA",
    stem: "Why do Canadian accreditation and CLSI C46 quality assurance protocols require THREE levels of quality control (acidosis/hypoxic, normal, and alkalosis/hyperoxic) for blood gas analyzers rather than two, and which pre-analytical specimen defect most frequently causes sudden aspiration blockages and erratic electrode drift?",
    options: [
      "Three levels substitute for periodic 2-point slope calibration; excess ambient light exposure clogs the electrode chamber",
      "Three levels are only required to check co-oximetry hemoglobin; using plastic syringes instead of glass causes aspiration clots",
      "Three levels verify analytical accuracy across critical low (acidotic/hypoxic), normal, and high (alkalotic/hyperoxic) decision ranges; fibrin micro-clots from inadequate heparin mixing clog sample pathways and coat electrode membranes",
      "Three levels automatically correct for patient core body temperature; leaving blood on ice for 10 minutes causes fibrin clotting",
    ],
    correctIndex: 2,
    analogyRationale:
      "Blood gas decisions sit on razor-sharp clinical cliffs at BOTH ends—severe acidemia/hypoxemia on the low cliff and severe alkalemia/hyperoxemia on the high cliff—so running three QC levels (low, normal, high) guarantees the electrodes stay accurate across the entire life-support range! And operationally, the #1 physical enemy of any blood gas analyzer isn't calibration failure—it is tiny invisible fibrin micro-clots formed when the collector fails to gently roll and invert the heparinized syringe right after arterial draw, choking fluid lines and coating electrode membranes.",
    distractorNotes: [
      "Quality control verifies performance—it NEVER replaces scheduled 1-point drift and 2-point slope calibrations.",
      "Plastic syringes with dry electrolyte-balanced lithium heparin are standard in 2026 Canadian hospitals; proper immediate gentle rolling/inversion prevents micro-clots.",
    ],
    sourceCitation:
      "Biochemistry CSMLS 100 Q&A (OCR Q28, Q29 & Q31) & CLSI C46 Blood Gas QA · CAMLPR 2025 DACUM Clinical Chemistry (QA)",
    difficulty: "applied",
  },
  {
    id: "p3m-13",
    discipline: "chemistry",
    moduleId: "cc-3",
    dacumDomain: "EI",
    dacumCode: "CC-EI",
    stem: "While reviewing agarose Serum Protein Electrophoresis (SPEP) densitometer tracings run at pH 8.6 on two Canadian hospital patients, you observe:\n• Patient 1: Markedly flattened, nearly absent α₁-globulin peak.\n• Patient 2: Decreased albumin accompanied by a broad, fused 'beta–gamma bridge' due to markedly elevated polyclonal IgA.\nWhich pair of clinical conditions correlates with Patient 1 and Patient 2?",
    options: [
      "Patient 1: Alpha-1 antitrypsin (AAT) deficiency; Patient 2: Hepatic cirrhosis",
      "Patient 1: Nephrotic syndrome; Patient 2: IgG multiple myeloma",
      "Patient 1: Acute-phase bacterial inflammation; Patient 2: Bruton agammaglobulinemia",
      "Patient 1: Plasma fibrinogen contamination; Patient 2: Hemolytic anemia (haptoglobin depletion)",
    ],
    correctIndex: 0,
    analogyRationale:
      "Read an SPEP gel like a five-mountain skyline from anode to cathode (Albumin → α₁ → α₂ → β → γ)! Because alpha-1 antitrypsin makes up ~90% of the α₁ mountain, when that first little peak flattens to the ground (Patient 1), think immediately of Alpha-1 Antitrypsin Deficiency (early emphysema / neonatal-adult liver disease). In Patient 2, chronic liver cirrhosis drops liver albumin synthesis while ramping up fast-migrating polyclonal IgA antibodies that spill into the valley between the β and γ peaks—forming the unmistakable 'beta–gamma bridge'!",
    distractorNotes: [
      "Nephrotic syndrome displays a towering α₂-globulin peak (retained large α₂-macroglobulin) with severely depressed albumin, NOT an absent α₁ peak.",
      "IgG multiple myeloma produces a tall, razor-sharp, narrow monoclonal 'M-spike' in the gamma region—NOT a broad polyclonal beta–gamma bridge.",
      "Acute inflammation INCREASES α₁-antitrypsin and α₂-haptoglobin (positive acute-phase reactants) while decreasing albumin.",
    ],
    sourceCitation:
      "Biochemistry CSMLS 100 Q&A (OCR Q45) & Bishop Clinical Chemistry 9th Ed. (Proteins & SPEP) · CAMLPR 2025 DACUM Clinical Chemistry (EI)",
    difficulty: "case",
  },
  {
    id: "p3m-14",
    discipline: "chemistry",
    moduleId: "cc-3",
    dacumDomain: "PR",
    dacumCode: "CC-PR",
    stem: "During an evening shift, a newly hired ward nurse whose Point-of-Care Testing (POCT) glucometer certification has not yet been completed asks the laboratory POCT technologist to lend their supervisor operator barcode 'just for tonight' so she can unlock the bedside meter. Under Canadian ISO 15189:2022 and CSA Z22870 POCT governance, what is the required professional response?",
    options: [
      "Lend the barcode for the single shift as long as the nurse promises to document her real initials in the nursing chart",
      "Politely refuse to share operator credentials (sharing barcodes violates traceability and accreditation), advise having a certified colleague perform bedside testing or sending urgent samples to the core lab, and help arrange prompt POCT competency certification",
      "Disable operator lockout globally on the hospital's POCT middleware until staffing improves",
      "Report the nurse to hospital security and refuse to process any core-lab blood specimens from that ward",
    ],
    correctIndex: 1,
    analogyRationale:
      "A POCT operator barcode is like an electronic pilot's licence: every bedside glucose result in the patient's permanent legal chart carries the digital signature of the scanned operator ID. Lending your barcode falsifies the audit trail, breaches ISO 15189:2022 / CSA Z22870 traceability, and places an unverified operator on critical insulin-dosing decisions. Uphold safety professionally and constructively—decline barcode sharing, offer an immediate safe testing pathway (certified peer or core lab STAT glucose), and facilitate quick competency onboarding.",
    distractorNotes: [
      "Disabling operator lockout removes a mandatory accreditation safeguard designed to prevent untrained testing errors.",
      "Refusing core-lab samples from the ward would punish patients and breach interprofessional collaboration.",
    ],
    sourceCitation:
      "ISO 15189:2022 / CSA Z22870 Canadian POCT Governance & Accreditation Canada · CAMLPR 2025 DACUM Clinical Chemistry (PR)",
    is2026Update: true,
    canadaUpdateNote:
      "ISO 15189:2022 merged POCT requirements (formerly standalone ISO 22870 / CSA Z22870) directly into unified Canadian medical laboratory accreditation, strictly enforcing operator lockout, electronic traceability, and zero credential sharing.",
    difficulty: "applied",
  },
  {
    id: "p3m-15",
    discipline: "chemistry",
    moduleId: "cc-4",
    dacumDomain: "EI",
    dacumCode: "CC-EI",
    stem: "An asymptomatic patient with IgG multiple myeloma (Total Protein 126 g/L, Albumin 31 g/L) has the following verified core chemistry electrolytes (all QC in control): Na⁺ 135 mmol/L, K⁺ 4.1 mmol/L, Cl⁻ 110 mmol/L, HCO₃⁻ 26 mmol/L — yielding a calculated Anion Gap of −1 mmol/L (Ref: 8–16 mmol/L). What physiological mechanism best accounts for this low/negative Anion Gap?",
    options: [
      "Accumulation of unmeasured ketoacids and lactic acid consuming serum bicarbonate",
      "Severe hyperalbuminemia adding excess negatively charged protein anions",
      "Abundant positively charged (cationic) IgG paraproteins act as unmeasured cations, forcing Cl⁻ upward to preserve electroneutrality and collapsing the Anion Gap (while also prompting a direct-ISE check for pseudohyponatremia)",
      "Acute watery diarrhea causing isolated loss of sodium without chloride shift",
    ],
    correctIndex: 2,
    analogyRationale:
      "Remember electroneutrality like a perfectly balanced seesaw: total positive charges (measured Na⁺ + unmeasured cations) MUST equal total negative charges (measured Cl⁻ + HCO₃⁻ + unmeasured anions like albumin). In IgG multiple myeloma, millions of positively charged cationic IgG paraprotein molecules pile onto the 'unmeasured cation' side—so the body pulls extra negatively charged Cl⁻ onto the other side (110 mmol/L) to keep the seesaw level, collapsing Na⁺ − (Cl⁻ + HCO₃⁻) down to −1 mmol/L! (Bonus quality-control pearl: an unexplained negative Anion Gap can also flag an ISE calibration drift, hypoalbuminemia, hypercalcemia, lithium toxicity, or bromide interference!)",
    distractorNotes: [
      "Unmeasured organic acids (ketoacids, lactate) INCREASE the Anion Gap (high AG metabolic acidosis), never lower it.",
      "High albumin raises unmeasured negative charge (increasing AG), whereas low albumin lowers AG (here both low albumin and cationic IgG lower the AG).",
    ],
    sourceCitation:
      "Biochemistry CSMLS 100 Q&A (OCR Q35 & Q39) & Bishop Clinical Chemistry 9th Ed. (Electrolytes & Anion Gap) · CAMLPR 2025 DACUM Clinical Chemistry (EI)",
    difficulty: "applied",
  },
  {
    id: "p3m-16",
    discipline: "chemistry",
    moduleId: "cc-4",
    dacumDomain: "PT",
    dacumCode: "CC-PT",
    stem: "An adult patient in hyperosmolar hyperglycemic state (HHS) presents with a verified direct-ISE plasma sodium of 128 mmol/L and serum glucose of 33.6 mmol/L (baseline normal ~5.6 mmol/L). Using the standard Canadian SI Katz correction factor (+1.6 mmol/L Na⁺ for every 5.6 mmol/L glucose increase above 5.6 mmol/L), what is the patient's corrected sodium and underlying physiological mechanism?",
    options: [
      "Corrected Na⁺ = 120 mmol/L; indirect-ISE electrolyte exclusion artifact",
      "Corrected Na⁺ = 130 mmol/L; SIADH-mediated free-water retention with low serum osmolality",
      "Corrected Na⁺ = 144 mmol/L; laboratory glucose interference on the sodium glass membrane",
      "Corrected Na⁺ = 136 mmol/L; hyperosmolar extracellular glucose pulls intracellular water into plasma, causing true hypertonic translocational hyponatremia",
    ],
    correctIndex: 3,
    analogyRationale:
      "Unlike lipemia or myeloma (which fool only indirect ISEs while leaving serum osmolality normal), massive glucose truly changes plasma water! Picture extra glucose molecules in blood acting like tiny sponges pulling pure water OUT of body cells into the bloodstream—genuinely diluting plasma sodium (so even a direct ISE reads 128 mmol/L, and measured osmolality is HIGH!). Let's do the exact SI math: excess glucose = 33.6 − 5.6 = 28.0 mmol/L → 28.0 ÷ 5.6 = 5.0 increments → 5.0 × 1.6 = +8.0 mmol/L → Corrected Na⁺ = 128 + 8 = 136 mmol/L (normal total-body sodium once insulin restores glucose!).",
    distractorNotes: [
      "120 mmol/L mistakenly SUBTRACTS 8 mmol/L instead of adding it back to correct for osmotic dilution.",
      "This is NOT an indirect-ISE artifact—direct ISE confirms the true translocational dilution of 128 mmol/L, which rises naturally as glucose is treated.",
    ],
    sourceCitation:
      "Bishop Clinical Chemistry 9th Ed. (Electrolytes & Osmolality) & Canadian SI Clinical Chemistry Standards · CAMLPR 2025 DACUM Clinical Chemistry (PT)",
    difficulty: "case",
  },
  {
    id: "p3m-17",
    discipline: "chemistry",
    moduleId: "cc-4",
    dacumDomain: "EI",
    dacumCode: "CC-EI",
    stem: "An endurance runner collapses with exertional heat stroke and severe lactic acidosis: arterial pH 7.24, core temperature 39.2°C, and elevated RBC 2,3-bisphosphoglycerate (2,3-BPG). How do decreased pH, elevated temperature, and increased 2,3-BPG alter the oxyhemoglobin dissociation curve, hemoglobin's oxygen affinity, and P50?",
    options: [
      "Shift the curve to the LEFT (P50 decreases), increasing hemoglobin's oxygen affinity and trapping O₂ on hemoglobin",
      "Shift the curve to the RIGHT (P50 increases), decreasing hemoglobin's oxygen affinity so oxygen unloads more readily to active tissues (Bohr effect)",
      "Leave the curve unchanged while permanently oxidizing Fe²⁺ heme iron into methemoglobin (Fe³⁺)",
      "Shift the curve to the RIGHT (P50 decreases), preventing carbon dioxide transport in plasma",
    ],
    correctIndex: 1,
    analogyRationale:
      "Use the unforgettable mnemonic 'CADET, face RIGHT!'—elevated CO₂, Acid (↓pH), 2,3-DPG/BPG, Exercise, and Temperature ALL push the oxyhemoglobin curve to the RIGHT! Think of hard-working, hot, acidic leg muscles shouting 'Drop your oxygen cargo HERE!' By loosening hemoglobin's grip (DECREASING O₂ affinity, meaning a HIGHER partial pressure—↑P50—is needed to reach 50% saturation), hemoglobin releases extra oxygen right where metabolizing tissues need it most (the Bohr effect). Conversely, cold, alkalosis, low 2,3-BPG, HbF, and COHb pull the curve LEFT (tight grip, ↓P50).",
    distractorNotes: [
      "Left shift (↓P50, tighter O₂ grip) happens with alkalosis (↑pH), hypothermia, low 2,3-BPG, HbF, and carboxyhemoglobin—not fever and lactic acidosis.",
      "Right shift ALWAYS means P50 INCREASES (never decreases), because more O₂ pressure is required to half-saturate lower-affinity hemoglobin.",
    ],
    sourceCitation:
      "Biochemistry CSMLS 100 Q&A (OCR Q27) & Bishop Clinical Chemistry 9th Ed. (Blood Gases & Oxygen Transport) · CAMLPR 2025 DACUM Clinical Chemistry (EI)",
    difficulty: "case",
  },
  {
    id: "p3m-18",
    discipline: "chemistry",
    moduleId: "cc-4",
    dacumDomain: "RC",
    dacumCode: "CC-RC",
    stem: "A 17-year-old presents to a Canadian emergency department 6 hours after an acute aspirin (salicylate) overdose with tinnitus, deep rapid breathing, and confusion. Verified arterial blood gas and electrolytes show: pH 7.43 (Ref 7.35–7.45), pCO₂ 2.9 kPa (22 mmHg; Ref 4.7–6.0 kPa / 35–45 mmHg), HCO₃⁻ 14 mmol/L (Ref 22–26), Na⁺ 140 mmol/L, Cl⁻ 102 mmol/L, and serum salicylate 5.4 mmol/L (toxic critical >3.6 mmol/L). How are these findings interpreted and reported?",
    options: [
      "Mixed primary respiratory alkalosis AND high-anion-gap metabolic acidosis (AG = 24 mmol/L); immediately telephone the critical toxic salicylate and severely abnormal ABG/bicarbonate results with documented read-back",
      "Simple fully compensated respiratory alkalosis with a normal Anion Gap; release electronically as routine without calling",
      "Simple uncompensated metabolic alkalosis caused by vomiting; repeat the blood gas in 4 hours",
      "Pre-analytical air-bubble artifact because pH lies inside 7.35–7.45; reject the specimen and ask for recollection",
    ],
    correctIndex: 0,
    analogyRationale:
      "Here is a premier CAMLPR acid-base pearl: pure physiological compensation NEVER fully pulls pH back to 7.43 when BOTH pCO₂ (2.9 kPa / 22 mmHg) and HCO₃⁻ (14 mmol/L) are dramatically slashed in half! Now calculate the Anion Gap: 140 − (102 + 14) = 24 mmol/L (markedly elevated!). That reveals the signature dual hit of salicylate toxicity: salicylate directly stimulates the brain's respiratory center (primary respiratory alkalosis) WHILE simultaneously uncoupling cellular energy metabolism to generate organic acids (primary high-anion-gap metabolic acidosis—the 'S' in MUDPILES!). Because salicylate 5.4 mmol/L is life-threatening, phone the critical values immediately with full read-back.",
    distractorNotes: [
      "A normal pH (7.43) does NOT rule out a severe acid-base emergency—always inspect pCO₂, HCO₃⁻, and Anion Gap together to spot dangerous mixed disorders.",
      "Air bubbles raise pO₂ and lower pCO₂ with a high pH, but never cause an Anion Gap of 24 mmol/L or toxic salicylate 5.4 mmol/L.",
    ],
    sourceCitation:
      "Bishop Clinical Chemistry 9th Ed. (Acid-Base & Toxicology) & Accreditation Canada Critical Value ROP · CAMLPR 2025 DACUM Clinical Chemistry (RC)",
    difficulty: "case",
  },
  {
    id: "p3m-19",
    discipline: "chemistry",
    moduleId: "cc-4",
    dacumDomain: "RC",
    dacumCode: "CC-RC",
    stem: "Twelve hours after total thyroidectomy, a patient develops facial twitching and painful carpopedal spasm (Trousseau sign). Verified serum chemistry shows Total Calcium = 1.62 mmol/L (Ref 2.15–2.55; critical <1.75), Albumin = 40 g/L, and anaerobic heparinized whole-blood Ionized Calcium (iCa²⁺) = 0.78 mmol/L (Ref 1.15–1.32; critical <0.85). How does blood pH alter the biologically active ionized calcium fraction, and what immediate reporting action is mandatory?",
    options: [
      "Alkalosis releases Ca²⁺ from albumin (INCREASING iCa²⁺); post results routinely to the electronic chart because albumin is normal",
      "Blood pH has zero effect on ionized calcium because albumin binds only magnesium; phone the result only if total calcium falls below 1.20 mmol/L",
      "Acidosis increases Ca²⁺ binding to albumin (DECREASING iCa²⁺); delay reporting until a 24-hour urine calcium finishes",
      "Alkalosis exposes negative charges on albumin that bind more Ca²⁺ (DECREASING active iCa²⁺), whereas acidosis releases Ca²⁺ (INCREASING iCa²⁺); immediately telephone the critical hypocalcemia results to the surgical team with two-identifier verification and documented read-back",
    ],
    correctIndex: 3,
    analogyRationale:
      "Picture serum albumin as a bench with seats shared by two passengers: H⁺ ions and Ca²⁺ ions! In alkalosis (fewer H⁺ ions sitting on the bench), empty negatively charged seats open up and grab free Ca²⁺ out of circulation—DROPPING biologically active ionized calcium (triggering tetany and laryngospasm!). In acidosis, abundant H⁺ ions kick Ca²⁺ off albumin into the free active pool. Post-thyroidectomy parathyroid stunning has plunged both total (1.62 mmol/L) and ionized (0.78 mmol/L) calcium into the lethal critical zone (risk of laryngospasm and cardiac arrest)—immediately phone the surgical team with two-identifier confirmation and documented read-back!",
    distractorNotes: [
      "Remember the opposite directions cleanly: ↑pH (alkalosis) → ↓iCa²⁺; ↓pH (acidosis) → ↑iCa²⁺ (which is why iCa²⁺ samples must stay sealed/anaerobic so CO₂ does not escape and raise pH!).",
      "Both Total Ca 1.62 mmol/L (<1.75) and iCa²⁺ 0.78 mmol/L (<0.85) are critical panic values requiring urgent direct telephone communication.",
    ],
    sourceCitation:
      "Biochemistry CSMLS 100 Q&A (OCR Q58 & Q92) & Bishop Clinical Chemistry 9th Ed. (Calcium Homeostasis) · CAMLPR 2025 DACUM Clinical Chemistry (RC)",
    difficulty: "case",
  },
  {
    id: "p3m-20",
    discipline: "chemistry",
    moduleId: "cc-4",
    dacumDomain: "PR",
    dacumCode: "CC-PR",
    stem: "As the sole technologist on the midnight chemistry bench, four demands hit simultaneously: (1) a ward nurse phones demanding a routine fasting total cholesterol be run 'STAT right now' so it is on the chart before 08:00 rounds; (2) an ED heparinized arterial blood gas arrives for a patient in acute respiratory arrest; (3) the core chemistry analyzer flags an out-of-control 1_3s potassium QC; and (4) an outpatient urine osmolality arrives via courier. How should you prioritize and communicate?",
    options: [
      "Run the fasting cholesterol first to avoid conflict with the nurse, release pending potassium results anyway, and analyze the ED blood gas afterward",
      "Troubleshoot the core analyzer potassium QC first while leaving the ED blood gas sitting at room temperature for 45 minutes",
      "Analyze and report the ED arterial blood gas IMMEDIATELY (true STAT for life-saving intervention), hold core-analyzer potassium patient reporting until the 1_3s QC failure is resolved, politely explain to the nurse that routine cholesterol cannot supersede a life-threatening emergency, and process the routine urine afterward",
      "Refuse to speak with the nurse and ask the ED to redraw the blood gas once morning shift arrives",
    ],
    correctIndex: 2,
    analogyRationale:
      "A true STAT test in Canadian clinical practice means 'results are needed immediately for life-saving medical intervention'—never 'someone wants a routine chart tidied up early.' On a solo midnight shift, your triage compass is crystal clear: (1) Immediate life-threat + 30-minute time-fragile specimen (the ED respiratory-arrest ABG!) goes FIRST; (2) Hold patient potassium release whenever Westgard 1_3s fires so no inaccurate critical electrolyte harms a patient; (3) Communicate calmly, respectfully, and transparently with nursing colleagues about true emergency priority and realistic turnaround times.",
    distractorNotes: [
      "Letting an arterial blood gas sit 45 minutes at room temperature ruins pO₂, pCO₂, and pH while delaying emergency ventilator management.",
      "Releasing patient potassium values while 1_3s QC is out of control violates ISO 15189 QA standards and risks fatal misdiagnosis.",
    ],
    sourceCitation:
      "Biochemistry CSMLS 100 Q&A (OCR Q64) & CAMLPR 2025 DACUM Clinical Chemistry (PR)",
    difficulty: "applied",
  },

  // =========================================================================
  // CLINICAL MICROBIOLOGY — Full-Length Mock Bank (p3m-21 to p3m-40)
  // Modules: mb-1(3), mb-2(4), mb-3(7), mb-4(6)
  // Domains: SF(3), ER(2), SC(3), PT(2), EI(2), QA(2), RC(3), PR(3)
  // Correct Indices: 0(5), 1(5), 2(5), 3(5)
  // =========================================================================
  {
    id: "p3m-21",
    discipline: "microbiology",
    moduleId: "mb-1",
    dacumDomain: "SF",
    dacumCode: "MB-SF",
    stem: "Under the PHAC Canadian Biosafety Standard (3rd Edition), which route of laboratory-acquired infection is a certified Class II Type A2 biosafety cabinet specifically engineered to interrupt, and which operating practice is strictly PROHIBITED during live patient-specimen work?",
    options: [
      "Puncture wounds from contaminated needles; keeping the front grille unobstructed is prohibited",
      "Infectious aerosols (captured via inward air curtain and 0.3 µm HEPA filtration); working with the germicidal UV lamp turned ON or sweeping arms rapidly in and out across the sash opening",
      "Contact transmission through torn gloves; wearing a lab coat with cuffed sleeves is prohibited",
      "Volatile flammable chemical vapours; setting clean materials to one side and dirty waste to the other is prohibited",
    ],
    correctIndex: 1,
    analogyRationale:
      "Picture a Class II Type A2 BSC as an invisible waterfall of air at the front sash: it grabs microscopic floating droplets (infectious aerosols—the #1 cause of lab-acquired infections like TB, Brucella, and Neisseria meningitidis!) and pulls them straight through 0.3 µm HEPA filters before they reach your lungs. Whipping your arms quickly in and out smashes holes in that air waterfall, and turning on the germicidal UV lamp while working burns your corneas/skin (and UV fails to penetrate shadows or dirt, so it NEVER replaces chemical surface disinfection!).",
    distractorNotes: [
      "A BSC cannot prevent needlestick punctures or glove tears—engineering controls pair with safe sharps practice and PPE.",
      "Remember: Type A2 BSCs recirculate 70% of HEPA-filtered air back into the cabinet/room, so they DO NOT protect against volatile toxic/flammable chemical vapours.",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q27 & Q79) & PHAC Canadian Biosafety Standard (3rd Ed.) · CAMLPR 2025 DACUM Clinical Microbiology (SF)",
    is2026Update: true,
    canadaUpdateNote:
      "PHAC Canadian Biosafety Standard (3rd Ed.) emphasizes annual BSC certification, slow straight-in/out arm technique, zero Bunsen burners, and discontinuing routine reliance on UV lamps (never on during occupancy).",
    difficulty: "foundational",
  },
  {
    id: "p3m-22",
    discipline: "microbiology",
    moduleId: "mb-1",
    dacumDomain: "SF",
    dacumCode: "MB-SF",
    stem: "Which chemical disinfectant preparation is the Canadian microbiology standard for routine benchtop biological spill decontamination, and why is 70% ethanol unsuitable as a standalone disinfectant for spills involving suspected Clostridioides difficile or Bacillus species?",
    options: [
      "Undiluted 100% sodium hydroxide poured directly onto the liquid spill; 70% ethanol corrodes stainless steel too quickly",
      "Undiluted 5.25% household bleach sprayed as an aerosol mist; 70% ethanol cannot kill vegetative Gram-negative rods",
      "Warm soapy tap water wiped immediately with dry gauze; 70% ethanol requires 60 minutes of contact time",
      "Freshly prepared 1:10 dilution of household bleach (~0.5% / 5,000 ppm sodium hypochlorite) applied over absorbent paper towels for ≥10–20 minutes contact time; 70% ethanol evaporates quickly and lacks sporicidal activity against bacterial endospores",
    ],
    correctIndex: 3,
    analogyRationale:
      "Bacterial endospores (like Clostridioides difficile and Bacillus spp.) wear an armored steel bunker coat that 70% ethanol simply bounces right off—ethanol kills vegetative bacteria and enveloped viruses, then flashes dry into air without touching spores! Freshly diluted 1:10 household bleach (~0.5% sodium hypochlorite; note diluted bleach loses potency rapidly and must be prepared fresh daily/regularly!) gently poured over absorbent towels from outside-in with full contact time penetrates and destroys both vegetative pathogens and armored spores without creating corrosive fumes or aerosol spray.",
    distractorNotes: [
      "Never spray disinfectant directly onto an uncovered liquid spill (spraying generates infectious aerosols!), and never use undiluted bleach (unnecessarily caustic/corrosive and actually less effective at penetrating organic films than 1:10 dilution).",
      "Sodium hydroxide is a hazardous caustic alkali, not a routine bench disinfectant.",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q63) & PHAC Canadian Biosafety Handbook · CAMLPR 2025 DACUM Clinical Microbiology (SF)",
    is2026Update: true,
    canadaUpdateNote:
      "2026 Canadian IPAC and PHAC standards pair updated taxonomy (Clostridioides difficile) with verified sporicidal disinfection (1:10 freshly prepared sodium hypochlorite or Health Canada DIN-registered sporicidal wipes) and soap-and-water hand hygiene.",
    difficulty: "applied",
  },
  {
    id: "p3m-23",
    discipline: "microbiology",
    moduleId: "mb-1",
    dacumDomain: "ER",
    dacumCode: "MB-ER",
    stem: "How do modern automated continuous-monitoring blood culture analyzers (such as BACTEC and BacT/ALERT) detect bacterial growth inside sealed bottles, and why might blood cultures from a patient with clinically proven infective endocarditis stay negative after 5 days of incubation?",
    options: [
      "Sensors at the bottle base detect rising CO₂ produced by microbial metabolism (fluorescence sensor in BACTEC; pH-sensitive colorimetric sensor in BacT/ALERT); fastidious slow-growing endocarditis pathogens (e.g., HACEK group, Abiotrophia, Brucella, or prior antibiotic exposure) may generate insufficient CO₂ within 5 days",
      "Optical lasers measure rising dissolved O₂ levels inside the headspace; endocarditis pathogens are strictly non-fermenters that consume CO₂",
      "Conductivity probes measure increasing pH caused by ammonia production; Staphylococcus aureus cannot grow in automated blood culture broth",
      "Internal thermistors detect a 5°C rise in broth temperature; automated systems only incubate bottles at 25°C",
    ],
    correctIndex: 0,
    analogyRationale:
      "Think of every automated blood culture bottle as a tiny sealed room with a carbon-dioxide breathalyzer glued to the floor! As bacteria multiply and metabolize nutrients, they exhale CO₂ into the broth, dropping the local pH across a semi-permeable bottom sensor—making the sensor glow brighter under LED light (BACTEC fluorescence) or shift color from dark blue-green to bright yellow (BacT/ALERT colorimetry). If a patient received antibiotics before venipuncture OR harbors ultra-fastidious endocarditis bugs (like nutritionally variant Abiotrophia/Granulicatella, HACEK organisms, Bartonella, or Coxiella), CO₂ output may stay too faint to trip the alarm—prompting extended incubation, blind subculture to chocolate agar, or molecular/serologic testing!",
    distractorNotes: [
      "Microbial CO₂ production DECREASES pH (acidifies the sensor), never increases pH.",
      "Automated instruments detect CO₂ production (not O₂ rise or a 5°C temperature jump) while incubating continuously at 35°C.",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q5 & Q9) & Michener MI905 Blood Cultures · CAMLPR 2025 DACUM Clinical Microbiology (ER)",
    difficulty: "applied",
  },
  {
    id: "p3m-24",
    discipline: "microbiology",
    moduleId: "mb-2",
    dacumDomain: "SC",
    dacumCode: "MB-SC",
    stem: "Which clinical specimen arriving in a Canadian microbiology laboratory MUST be rejected because inevitable mucosal colonization makes culture results clinically misleading, and for which specimen is direct microscopic Gram stain examination routinely performed for rapid presumptive diagnosis?",
    options: [
      "Reject a suprapubic bladder aspirate; perform routine direct Gram stain on every routine bacterial stool specimen",
      "Reject a fresh unpreserved liquid stool for enteric culture; perform routine direct Gram stain on every routine Group A Strep throat swab",
      "Reject a Foley urinary catheter tip (contaminated by urethral flora during removal); perform direct Gram stain on a symptomatic male urethral swab (intracellular Gram-negative diplococci in PMNs is >95% specific for Neisseria gonorrhoeae)",
      "Reject an expectorated sputum showing <10 squamous epithelial cells/LPF and >25 PMNs/LPF; perform routine direct Gram stain on nasopharyngeal pertussis swabs",
    ],
    correctIndex: 2,
    analogyRationale:
      "Dragging a Foley catheter tip back out through the distal urethra is like dragging a wet mop through a hallway and swabbing the mop to see if the living room is clean—Foley tips ALWAYS pick up urethral flora and NEVER accurately diagnose a UTI (reject them and ask for a properly collected urine sample!). Conversely, a direct Gram stain of a symptomatic MALE urethral discharge showing kidney-bean Gram-negative diplococci tucked inside neutrophils is diagnostic gold (>95% specificity for gonorrhea), whereas routine throat swabs and stool swabs are flooded with normal flora that make direct Gram stains useless.",
    distractorNotes: [
      "Suprapubic bladder aspirate is the gold-standard sterile urine specimen (even accepted for anaerobic urine culture!), and sputum with <10 SEC/LPF and >25 PMNs/LPF is a HIGH-quality acceptable sputum!",
      "Direct Gram stain of a female endocervical or throat swab is NOT specific for N. gonorrhoeae because normal commensal Neisseria/Moraxella/Acinetobacter look identical.",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q91 & Q93) & Michener MI905 Pre-Analytical Rejection · CAMLPR 2025 DACUM Clinical Microbiology (SC)",
    difficulty: "foundational",
  },
  {
    id: "p3m-25",
    discipline: "microbiology",
    moduleId: "mb-2",
    dacumDomain: "SC",
    dacumCode: "MB-SC",
    stem: "A clean-catch midstream urine from a 34-year-old outpatient with dysuria is inoculated onto Sheep Blood Agar and MacConkey agar using the standard calibrated 0.001 mL (1 µL) midstream loop dipped vertically into well-mixed urine. After 24 hours at 35°C, you count 65 pure colonies of a lactose-fermenting Gram-negative rod. What is the correct Canadian SI colony count, and how does accidentally dipping the loop at a 45° angle affect the count?",
    options: [
      "65 ×10⁶ CFU/L; tilting the loop at an angle scoops excess urine along the shaft and falsely INCREASES the colony count",
      "6.5 ×10⁶ CFU/L; tilting the loop at an angle delivers less urine and falsely DECREASES the colony count",
      "650 ×10⁶ CFU/L; loop angle has no measurable effect on quantitative urine culture",
      "0.65 ×10⁶ CFU/L; tilting the loop selectively suppresses Gram-positive cocci",
    ],
    correctIndex: 0,
    analogyRationale:
      "Lock in Canada's quantitative urine SI math like muscle memory! With a standard midstream 0.001 mL (1 µL) loop, 1 L contains 1,000,000 × 0.001 mL—so every SINGLE colony represents exactly 1 ×10⁶ CFU/L! Multiplying 65 colonies × 1 ×10⁶ CFU/L gives 65 ×10⁶ CFU/L cleanly! (Compare that to the invasive catheter/cystoscopy 0.01 mL loop, which delivers 10× more urine so 1 colony = 0.1 ×10⁶ CFU/L.) Always dip the calibrated loop straight up-and-down (vertically) just beneath the surface—angling the loop at 45° scoops an extra bubble of urine on the stem and can inflate counts by 50–100%!",
    distractorNotes: [
      "6.5 ×10⁶ CFU/L mistakenly applies the 0.01 mL (10 µL) invasive-urine loop multiplier instead of the 0.001 mL midstream loop.",
      "650 ×10⁶ CFU/L adds an extra factor of 10 (which would only apply if the urine had been pre-diluted 1:10 before plating with the 0.001 mL loop).",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q8 & Q52) & Michener MI905 Quantitative Urine SI Standards · CAMLPR 2025 DACUM Clinical Microbiology (SC)",
    difficulty: "applied",
  },
  {
    id: "p3m-26",
    discipline: "microbiology",
    moduleId: "mb-2",
    dacumDomain: "SC",
    dacumCode: "MB-SC",
    stem: "Four invasive or semi-invasive specimens arrive at microbiology accessioning: (1) open lung tissue biopsy, (2) transtracheal aspirate, (3) suprapubic bladder aspirate, and (4) bronchial washing. Which single specimen is EXPECTED to contain normal upper-respiratory flora, and why does a heparinized synovial (joint) fluid take immediate processing priority over sputum and wound swabs?",
    options: [
      "Suprapubic bladder aspirate normally contains skin flora; synovial fluid is processed last because heparin prevents bacterial growth",
      "Transtracheal aspirate passes through the mouth and contains oral flora; sputum is prioritized ahead of synovial fluid",
      "Lung biopsy routinely grows normal oropharyngeal streptococci; wound swabs in Amies medium expire faster than joint fluid",
      "Bronchial washing passes through the oropharynx/upper airway via bronchoscope and commonly carries contaminating normal flora; synovial fluid comes from a sterile, irreplaceable joint cavity where septic arthritis rapidly destroys cartilage",
    ],
    correctIndex: 3,
    analogyRationale:
      "Map the body's sterile barriers! A lung biopsy (surgical), transtracheal aspirate (needle directly through the neck into the lower trachea), and suprapubic aspirate (needle directly through the lower abdomen into the bladder) all BYPASS mucosal normal flora completely. By contrast, a bronchoscope travels straight down through the nose/throat—so bronchial washings frequently pick up normal oral flora! Meanwhile, sterile body fluids like CSF, blood, and synovial joint fluid always sit near the very top of microbiology triage (ahead of sputum, urine, and swabs in transport medium) because delay costs a patient their joint or their life.",
    distractorNotes: [
      "Heparin (green-top/sterile tube) prevents fibrin clotting that would otherwise trap bacteria and leukocytes inside synovial fluid—it does NOT sterilize bacteria.",
      "Swabs in Amies transport medium are stabilized for transport and always sit below sterile body fluids on the processing priority ladder.",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q3 & Q51) & Michener MI905 Specimen Triage · CAMLPR 2025 DACUM Clinical Microbiology (SC)",
    difficulty: "applied",
  },
  {
    id: "p3m-27",
    discipline: "microbiology",
    moduleId: "mb-2",
    dacumDomain: "ER",
    dacumCode: "MB-ER",
    stem: "When examining a bacterial Gram stain on a compound brightfield microscope using the 100× oil-immersion objective and standard 10× ocular eyepieces, what is the total magnification and optical role of immersion oil, and how is Selenite-F (or GN) broth classified in diagnostic stool bacteriology?",
    options: [
      "100× total magnification; immersion oil stains the bacterial capsule; Selenite-F broth is a Differential-Only agar",
      "1,000× total magnification; immersion oil matches the refractive index of glass (~1.515) to prevent light rays from bending away from the narrow objective lens; Selenite-F / GN broth is a Selective-Enrichment liquid medium suppressing normal coliforms while enhancing Salmonella/Shigella recovery",
      "400× total magnification; immersion oil cools the LED condenser bulb; Selenite-F broth is an All-Purpose Nutritive broth",
      "10,000× total magnification; immersion oil widens the wavelength of visible light; Selenite-F broth is a Selective-Differential solid agar",
    ],
    correctIndex: 1,
    analogyRationale:
      "Total magnification is simply Objective × Ocular = 100× × 10× = 1,000×! Why add oil at 100×? Light traveling from glass slide → air → glass lens bends sharply outward (refraction) like a straw looking broken in a glass of water—costing you sharpness and light. A drop of immersion oil bridges the gap with the EXACT same refractive index as glass (~1.515), guiding straight, crisp rays into the pinhole lens! And in stool culture, Selenite-F (or Gram-Negative, GN) broth acts like a VIP velvet-rope lounge: it selectively slows down abundant normal E. coli while enriching scarce Salmonella/Shigella prior to subculture—a textbook Selective-Enrichment broth.",
    distractorNotes: [
      "400× is the high-dry (40× objective × 10× ocular) magnification used for urine sediment, never the 100× oil-immersion objective.",
      "Solid media like MacConkey, XLD, and HE are Selective-Differential agars, whereas liquid Selenite-F and GN broths are Selective-Enrichment media.",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q12 & Q85) & Michener MI905 Microscopy & Media · CAMLPR 2025 DACUM Clinical Microbiology (ER)",
    difficulty: "foundational",
  },
  {
    id: "p3m-28",
    discipline: "microbiology",
    moduleId: "mb-3",
    dacumDomain: "PT",
    dacumCode: "MB-PT",
    stem: "A catalase-positive, Gram-positive coccus in clusters recovered from a superficial wound yields the following bench identification results:\n• Test Latex (anti-Staphylococcus aureus clumping factor / Protein A): Agglutination (+)\n• Negative Control Latex: Agglutination (+)\n• 4-hour and 24-hour Tube Coagulase (rabbit plasma): No clot (−)\nWhat is the correct interpretation and action?",
    options: [
      "Identify and report the isolate immediately as Staphylococcus aureus because the test latex agglutinated",
      "Repeat the latex agglutination test on the same card using expired reagents to see if clumping stops",
      "The latex agglutination test is INVALID due to non-specific auto-agglutination (positive control latex); because gold-standard 24-hour tube coagulase is negative, report as Coagulase-Negative Staphylococcus (or confirm species via MALDI-TOF) rather than S. aureus",
      "Report as Enterococcus faecalis because only streptococci cause control latex auto-agglutination",
    ],
    correctIndex: 2,
    analogyRationale:
      "The negative control circle on a latex agglutination card is your lie-detector! If the organism clumps BOTH the antibody-coated test latex AND the uncoated blank control latex, the bacteria are simply sticky/auto-agglutinating on their own—making the latex card 100% uninterpretable! You immediately rely on the definitive 4-hour/24-hour rabbit-plasma TUBE coagulase test (detecting extracellular free coagulase): with no clot even at 24 hours, it is NOT Staphylococcus aureus—identify as Coagulase-Negative Staphylococcus (CoNS) or confirm via MALDI-TOF if clinically significant.",
    distractorNotes: [
      "Never call a positive test latex valid when the negative control latex also agglutinates!",
      "Note the reverse trap too: a small percentage of MRSA strains lack clumping factor and test slide-coagulase NEGATIVE yet tube-coagulase POSITIVE—another reason tube coagulase (checked at 4 h and 24 h to avoid fibrinolysin false negatives) is the biochemical gold standard.",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q34 & Q36) & Michener MI905 Staphylococci · CAMLPR 2025 DACUM Clinical Microbiology (PT)",
    difficulty: "applied",
  },
  {
    id: "p3m-29",
    discipline: "microbiology",
    moduleId: "mb-3",
    dacumDomain: "EI",
    dacumCode: "MB-EI",
    stem: "Because many methicillin-resistant Staphylococcus aureus (MRSA) strains exhibit heteroresistance (only 1 in 10⁴ to 10⁶ cells expresses PBP2a strongly), which CLSI M100 testing practices MAXIMIZE detection of mecA- and mecC-mediated MRSA in Canadian laboratories?",
    options: [
      "Prepare a direct colony suspension from an 18–24 hour plate (never log-phase broth), incubate at 33–35°C (never >35°C), use cefoxitin (strong mecA/mecC inducer) or oxacillin salt-screen agar (6 µg/mL oxacillin + 4% NaCl read at a full 24 hours), and remember rare mecC strains test cefoxitin-resistant despite negative PBP2a/mecA assays",
      "Use a 2-hour log-phase broth suspension incubated at 37°C, read oxacillin zones early at 12 hours, and omit NaCl from oxacillin agar to speed growth",
      "Replace cefoxitin with a 10 U penicillin disk and report any isolate with a negative nitrocefin β-lactamase test as MRSA",
      "Incubate Mueller-Hinton plates at 42°C in 10% CO₂ because high temperature enhances PBP2a expression",
    ],
    correctIndex: 0,
    analogyRationale:
      "Think of heteroresistant MRSA like a crowd where only 1 person in 100,000 is wearing a bulletproof vest—if you hurry through security in 12 hours at warm 37°C using fast-growing log-phase broth, you miss the resistant subpopulation and falsely report MRSA as susceptible! CLSI M100 stacks the deck to unmask every stealth MRSA cell: (1) direct colony suspension directly from fresh colonies; (2) cooler 33–35°C (never >35°C, which suppresses mecA expression!); (3) hyperosmotic 4% NaCl + 6 µg/mL oxacillin read at a full 24 hours OR a 30 µg cefoxitin disk (a far stronger inducer of BOTH mecA and rare mecC); and (4) remember mecC encodes a variant PBP2a that can slip past standard mecA PCR/PBP2a latex—making phenotypic cefoxitin resistance your ultimate safety net!",
    distractorNotes: [
      "Higher incubation temperatures (>35°C, such as 37°C or 42°C) SUPPRESS expression of heteroresistant mecA subpopulations and cause false susceptibility.",
      "4% NaCl ENHANCES (not decreases) detection of oxacillin resistance in S. aureus, and penicillin/nitrocefin only detects β-lactamase (blaZ), NOT PBP2a-mediated MRSA.",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q7 & Q10), CLSI M100 & Michener MI905 Staphylococci · CAMLPR 2025 DACUM Clinical Microbiology (EI)",
    is2026Update: true,
    canadaUpdateNote:
      "Modern CLSI M100 guidelines highlight cefoxitin as the preferred phenotypic surrogate because it reliably induces both classic mecA and emerging mecC MRSA variants, whereas standard mecA-only PCR or older PBP2a kits can miss mecC.",
    difficulty: "applied",
  },
  {
    id: "p3m-30",
    discipline: "microbiology",
    moduleId: "mb-3",
    dacumDomain: "QA",
    dacumCode: "MB-QA",
    stem: "An alpha-hemolytic, catalase-negative Gram-positive diplococcus from sputum yields an 11 mm zone around a 5 µg Optochin (Taxo P, 6 mm) disk incubated in 5% CO₂. Under CLSI/Michener MI905 guidelines, how must this indeterminate zone be resolved, and which ATCC/reference organism pairs provide valid POSITIVE and NEGATIVE quality control for Optochin and Bile Esculin testing?",
    options: [
      "Report immediately as Streptococcus pneumoniae because any zone >6 mm is positive; QC Optochin with S. pyogenes (+) and E. faecalis (−)",
      "Report immediately as Viridans Streptococcus without further workup; QC Bile Esculin with S. pneumoniae (+) and S. agalactiae (−)",
      "Repeat the Optochin disk in an anaerobic jar; QC Optochin with S. aureus (+) and S. epidermidis (−)",
      "Perform a confirmatory 10% sodium deoxycholate Bile Solubility test (zones of 9–13 mm around a 6 mm Optochin disk are indeterminate—only ≥14 mm confirms susceptibility); QC Optochin with S. pneumoniae (+) / S. mitis (−) and Bile Esculin with E. faecalis (+) / S. pyogenes (−)",
    ],
    correctIndex: 3,
    analogyRationale:
      "Optochin (ethylhydrocupreine hydrochloride) isn't an all-or-nothing cliff at 6 mm! Because incubating in 5% CO₂ slightly shrinks Optochin zones on sheep blood agar, a 6 mm disk needs a crisp ≥14 mm clear zone to call Streptococcus pneumoniae confidently. Anything sitting in the 9–13 mm grey zone (like 11 mm here!) is INDETERMINATE—you MUST break the tie with 10% sodium deoxycholate Bile Solubility (true S. pneumoniae dissolves/flattens completely via autolysin activation, whereas Viridans streptococci stay intact!). Always pair every rapid ID reagent with verified positive and negative QC strains: Optochin (S. pneumoniae + / S. mitis −) and Bile Esculin (E. faecalis + / S. pyogenes −).",
    distractorNotes: [
      "Calling an 11 mm Optochin zone automatically positive risks misidentifying a Viridans streptococcus as S. pneumoniae, while dismissing it automatically risks missing a true pneumococcal pneumonia.",
      "S. pyogenes is Optochin-RESISTANT and Bile Esculin-NEGATIVE, so it cannot serve as a positive control for either test.",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q32, Q60 & Q67) & Michener MI905 Streptococci QC · CAMLPR 2025 DACUM Clinical Microbiology (QA)",
    difficulty: "applied",
  },
  {
    id: "p3m-31",
    discipline: "microbiology",
    moduleId: "mb-3",
    dacumDomain: "RC",
    dacumCode: "MB-RC",
    stem: "An adult arrives in a Canadian emergency department with rapidly spreading excruciating leg pain, bullae, hypotension, and septic shock (suspected necrotizing fasciitis). Deep surgical tissue and blood cultures grow large (>0.5 mm), wide-zone beta-hemolytic, catalase-negative Gram-positive cocci in chains that test PYR POSITIVE, Lancefield Group A POSITIVE, and Voges-Proskauer (VP) NEGATIVE. How is this isolate distinguished from the Streptococcus anginosus ('milleri') group, and what urgent Canadian reporting obligations apply?",
    options: [
      "S. anginosus is PYR-positive and VP-negative; report routinely to the LIS within 48 hours with no public health notification",
      "Streptococcus pyogenes (invasive Group A Strep, iGAS — large β-hemolytic, PYR+, VP−, vs. pinpoint <0.5 mm caramel-smelling VP+/PYR− S. anginosus group); immediately telephone the critical sterile-site result (clinicians combine β-lactam + clindamycin antitoxin therapy) and report under mandatory Canadian PHAC notifiable disease surveillance",
      "Streptococcus agalactiae (GBS); report only if the patient is pregnant and perform no susceptibility testing",
      "Streptococcus dysgalactiae subsp. equisimilis; advise discontinuing β-lactams immediately due to universal penicillin resistance",
    ],
    correctIndex: 1,
    analogyRationale:
      "Invasive Group A Streptococcus (iGAS — Streptococcus pyogenes causing necrotizing fasciitis or streptococcal toxic shock syndrome) is one of Canada's fastest-moving infectious emergencies, surging across Canadian provinces in recent years! Know the two Group A look-alikes cold: true S. pyogenes forms larger (>0.5 mm) beta-hemolytic colonies that are PYR-POSITIVE and VP-NEGATIVE, whereas the abscess-forming S. anginosus ('milleri') group can occasionally carry Lancefield A/C/G antigens yet forms pinpoint (<0.5 mm) butterscotch/caramel-smelling colonies that are VP-POSITIVE and PYR-NEGATIVE! Immediately phone the surgical/ICU team (they pair high-dose penicillin with clindamycin to shut down exotoxin synthesis!) and file mandatory Canadian public health iGAS notification (which triggers close-contact chemoprophylaxis and NML emm-typing!).",
    distractorNotes: [
      "S. pyogenes remains universally susceptible to penicillin, yet clindamycin is added clinically for its ribosomal protein-synthesis inhibition (shutting off superantigen toxins)—hence verifying clindamycin susceptibility is critical!",
      "Invasive sterile-site Group A Streptococcus (iGAS) is nationally notifiable across Canada under PHAC surveillance; routine pharyngitis (throat swab) is not.",
    ],
    sourceCitation:
      "PHAC Canadian Invasive Group A Streptococcal (iGAS) Surveillance Guidelines (2024–2026) & Michener MI905 · CAMLPR 2025 DACUM Clinical Microbiology (RC)",
    is2026Update: true,
    canadaUpdateNote:
      "Canada experienced record invasive Group A Streptococcus (iGAS) incidence from 2023–2026; Canadian labs prioritize immediate critical communication for sterile-site S. pyogenes, perform clindamycin/D-zone testing, and submit invasive isolates for provincial/NML emm-typing.",
    difficulty: "case",
  },
  {
    id: "p3m-32",
    discipline: "microbiology",
    moduleId: "mb-3",
    dacumDomain: "EI",
    dacumCode: "MB-EI",
    stem: "Compare three Enterococcus isolates characterized during a Canadian hospital antimicrobial stewardship review:\n• Isolate 1: Non-motile, non-pigmented, arabinose-POSITIVE, ampicillin-resistant, high-level vancomycin-resistant AND teicoplanin-resistant.\n• Isolate 2: Non-motile, non-pigmented, arabinose-NEGATIVE, ampicillin-susceptible, vancomycin-resistant but teicoplanin-susceptible.\n• Isolate 3: MOTILE, yellow-pigmented, low-level vancomycin MIC (8 µg/mL), teicoplanin-susceptible.\nWhich species and resistance-gene assignment is 100% CORRECT?",
    options: [
      "Isolate 1: E. casseliflavus (vanA); Isolate 2: E. gallinarum (mecA); Isolate 3: E. faecium (vanC)",
      "Isolate 1: E. faecalis (intrinsic vanC); Isolate 2: E. faecium (vanA); Isolate 3: E. gallinarum (vanB)",
      "Isolate 1: Enterococcus faecium (acquired plasmid vanA); Isolate 2: Enterococcus faecalis (acquired plasmid vanB); Isolate 3: Enterococcus casseliflavus (intrinsic chromosomal vanC — non-outbreak)",
      "Isolate 1: Enterococcus gallinarum (acquired vanB); Isolate 2: Enterococcus faecalis (intrinsic vanC); Isolate 3: Enterococcus faecium (acquired vanA)",
    ],
    correctIndex: 2,
    analogyRationale:
      "Crack the Enterococcus VRE code with two simple kitchen-table tricks! First, separate species: E. faecium is the 'troublemaker' (arabinose-POSITIVE and usually ampicillin-RESISTANT), E. faecalis is arabinose-NEGATIVE and usually ampicillin-SUSCEPTIBLE, E. gallinarum is MOTILE + white, and E. casseliflavus is MOTILE + YELLOW ('casseli-canary yellow')! Second, separate resistance genes: 'vanA blocks ALL glycopeptides' (high-level Vancomycin-R + Teicoplanin-R, transmissible plasmid!), 'vanB is a B-list blocker' (Vancomycin-R, Teicoplanin-S, transmissible plasmid!), and 'vanC is Chromosomal & Constitutional' (low-level intrinsic resistance in motile E. gallinarum/E. casseliflavus that does NOT jump on plasmids to cause hospital VRE outbreaks!).",
    distractorNotes: [
      "mecA causes methicillin resistance in Staphylococci, never glycopeptide resistance in Enterococci.",
      "E. faecium and E. faecalis NEVER carry intrinsic chromosomal vanC; their vancomycin resistance is acquired (vanA or vanB) and requires hospital IPAC contact isolation.",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q73), CLSI M100 & IPAC Canada VRE Standards · CAMLPR 2025 DACUM Clinical Microbiology (EI)",
    is2026Update: true,
    canadaUpdateNote:
      "2026 Canadian IPAC programs rely on molecular vanA/vanB PCR and MALDI-TOF species ID to differentiate outbreak-driving transmissible VRE (E. faecium/E. faecalis vanA/vanB) from intrinsic vanC species (E. gallinarum/E. casseliflavus).",
    difficulty: "applied",
  },
  {
    id: "p3m-33",
    discipline: "microbiology",
    moduleId: "mb-3",
    dacumDomain: "QA",
    dacumCode: "MB-QA",
    stem: "Which combination of CLSI M02/M100 Kirby-Bauer disk diffusion setup standards AND Canadian hospital blood-culture isolate archiving requirements complies with ISO 15189 / IQMH laboratory accreditation?",
    options: [
      "Pour Mueller-Hinton agar to 4 mm depth, place at most 5 disks on a 100-mm plate (12 on a 150-mm plate), include the disk diameter when measuring clear zones (using transmitted light for vancomycin/linezolid/trimethoprim), and archive significant blood culture isolates frozen at −70°C (or −80°C) for at least 1 year",
      "Pour Mueller-Hinton agar to 2 mm depth, place up to 10 disks on a 100-mm plate, subtract the 6 mm disk diameter from every zone reading, and store blood isolates on an open bench at 22°C for 1 week",
      "Use a 2.0 McFarland inoculum for faster growth, place 18 disks on a 150-mm plate, and freeze blood isolates in sterile tap water at −4°C for 1 month",
      "Measure zone radius only (half the diameter), incubate all Enterobacterales on MH-5% sheep blood agar, and discard blood isolates immediately upon LIS release",
    ],
    correctIndex: 0,
    analogyRationale:
      "Kirby-Bauer disk diffusion is a precision ruler where every millimetre changes therapy! Remember the exact CLSI numbers: 0.5 McFarland turbidity (~1.5 ×10¹¹ CFU/L), 4 mm uniform Mueller-Hinton agar depth (too thin = falsely large zones; too thick = falsely small zones), maximum 5 disks on a 100-mm plate or 12 disks on a 150-mm plate (center-to-center ≥24 mm so zones don't collide), and ALWAYS measure the full diameter INCLUDING the 6 mm disk itself! And once a significant blood culture isolate is finalized, Canadian accreditation requires preserving it in ultra-low cryoprotectant storage at −70°C (or −80°C) for at least 1 year in case of relapse, add-on MIC testing, or outbreak typing!",
    distractorNotes: [
      "Subtracting the 6 mm disk diameter falsely shrinks every measurement by 6 mm, turning susceptible bacteria into false-resistant reports!",
      "Frost-free −20°C or −4°C storage subjects bacteria to lethal freeze-thaw cycles; ultra-low −70°C to −80°C maintains long-term viability for fastidious blood isolates.",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q17, Q33 & Q39) & CLSI M02 / IQMH Canadian Accreditation · CAMLPR 2025 DACUM Clinical Microbiology (QA)",
    difficulty: "foundational",
  },
  {
    id: "p3m-34",
    discipline: "microbiology",
    moduleId: "mb-3",
    dacumDomain: "RC",
    dacumCode: "MB-RC",
    stem: "Two adult emergency patients each have two sets (4 bottles total) of blood cultures drawn:\n• Patient A grows catalase-positive, tube-coagulase-positive Gram-positive cocci in clusters (Staphylococcus aureus) in 1 of 4 bottles.\n• Patient B (immunocompetent, no prosthetic hardware) grows Staphylococcus epidermidis in 1 of 4 bottles at 38 hours.\nWhich reporting principle applies to Patient A vs. Patient B, and which primary colonial feature on SBA is MOST fundamental when initiating Streptococcal identification?",
    options: [
      "Dismiss BOTH single-bottle isolates as phlebotomy skin contaminants; colony odour is the primary Streptococcal discriminator",
      "Treat Patient B's single bottle of S. epidermidis as definite endocarditis while holding Patient A's S. aureus until a second bottle turns positive; colony size alone separates all Streptococci",
      "Report Patient A's S. aureus routinely without susceptibility testing because only 1 of 4 bottles grew; Gram reaction separates Streptococci from each other",
      "NEVER dismiss even 1 of 4 blood bottles growing Staphylococcus aureus—immediately telephone the critical result and complete full MRSA/AST workup (high mortality/endocarditis risk), whereas 1 of 4 late bottles of S. epidermidis without hardware likely reflects skin contamination; hemolysis pattern (α, β, γ) is the most important primary colonial trait for Streptococci",
    ],
    correctIndex: 3,
    analogyRationale:
      "Not all Gram-positive cocci in blood bottles carry equal weight! A single late bottle (1/4) of Staphylococcus epidermidis in a patient with zero prosthetic lines is like finding a single stray blade of grass on a doormat—most likely incomplete skin antisepsis during venipuncture (always verify if the patient has an indwelling catheter/valve before calling it a probable contaminant!). By contrast, Staphylococcus aureus in EVEN ONE blood bottle is a house fire—it is virtually NEVER a harmless contaminant and demands immediate critical telephone notification, full MRSA screening/AST, and repeat clearance blood cultures! And when moving to catalase-negative Streptococci on SBA, HEMOLYSIS (alpha, beta, or gamma) is always your very first fork in the ID tree!",
    distractorNotes: [
      "Waiting for a second bottle to turn positive before reporting S. aureus bacteremia delays life-saving antistaphylococcal therapy and risks septic shock or endocarditis.",
      "Gram reaction is identical (Gram-positive cocci) across all Streptococci; hemolysis on 5% sheep blood agar is the foundational first colonial branch point.",
    ],
    sourceCitation:
      "Microbiology CSMLS 100 Q&A (OCR Q74), CLSI M47 Blood Culture Standards & Michener MI905 · CAMLPR 2025 DACUM Clinical Microbiology (RC)",
    difficulty: "case",
  },
  {
    id: "p3m-35",
    discipline: "microbiology",
    moduleId: "mb-4",
    dacumDomain: "SF",
    dacumCode: "MB-SF",
    stem: "A technologist inadvertently opens and subcultures a 24-hour blood-culture plate on the OPEN BENCH (outside a biosafety cabinet) before noticing the large, flat, grey, non-hemolytic 'Medusa-head' colonies of non-motile, catalase-positive boxcar Gram-positive spore-forming rods suspicious for Risk Group 3 Bacillus anthracis. What is the mandatory Canadian biosafety exposure and decontamination response?",
    options: [
      "Spray the open bench with 70% ethanol, continue biochemical testing inside a fume hood, and wait 7 days for reference confirmation before notifying Occupational Health",
      "Immediately secure and tape/seal all plates inside a Class II BSC, restrict access to the bench, decontaminate work surfaces with freshly prepared sporicidal 1:10 sodium hypochlorite (~0.5% bleach, NEVER 70% alcohol), compile a log of all potentially exposed staff for immediate Occupational Health/post-exposure prophylaxis evaluation, and submit mandatory laboratory exposure notification under Canada's PHAC Human Pathogens and Toxins Act (HPTA)",
      "Autoclave all plates immediately to destroy the evidence and wash hands with alcohol-based hand rub only",
      "Leave the plates uncovered in the incubator overnight so the reference laboratory can verify motility",
    ],
    correctIndex: 1,
    analogyRationale:
      "When an unruled-out RG3 suspect like Bacillus anthracis is accidentally manipulated on the open bench, shift instantly into emergency bio-containment mode! Remember four ironclad Canadian rules: (1) Freeze & contain—tape plates shut and move them safely into a Class II BSC for Provincial Public Health Lab / NML confirmation (never destroy the isolate before referral!); (2) Kill spores properly—70% ethanol CANNOT kill Bacillus endospores, so decontaminate surfaces with fresh sporicidal 1:10 bleach (~0.5% NaOCl) with full contact time (and wash hands with soap and water); (3) Protect your teammates—list everyone in the room for immediate Occupational Health risk assessment (ciprofloxacin/doxycycline PEP if aerosolized!); and (4) Report exposure incidents promptly to PHAC as legally required under the HPTA!",
    distractorNotes: [
      "Alcohol (70% ethanol or alcohol hand rub) fails to inactivate Bacillus anthracis endospores.",
      "Waiting 7 days before initiating Occupational Health evaluation risks losing the post-exposure prophylaxis window if inhalational anthrax aerosols were created.",
    ],
    sourceCitation:
      "PHAC Canadian Biosafety Standard (3rd Ed.), Human Pathogens and Toxins Act (HPTA) & ASM/CPHLN Sentinel Exposure Guidelines · CAMLPR 2025 DACUM Clinical Microbiology (SF)",
    is2026Update: true,
    canadaUpdateNote:
      "Under Canada's Human Pathogens and Toxins Act (HPTA) and PHAC Canadian Biosafety Standard (3rd Ed.), inadvertent open-bench laboratory exposure to a suspected Risk Group 3 agent (such as B. anthracis or Brucella) triggers mandatory immediate exposure reporting, sporicidal decontamination, and Occupational Health follow-up.",
    difficulty: "case",
  },
  {
    id: "p3m-36",
    discipline: "microbiology",
    moduleId: "mb-4",
    dacumDomain: "PT",
    dacumCode: "MB-PT",
    stem: "To differentiate specialized aerobic Gram-positive bacilli on the microbiology bench, you perform a Modified Kinyoun (partial acid-fast) stain on a branching filamentous lung isolate and a Schaeffer-Fulton endospore stain on a large regular rod. Which reagent sequence and positive/negative QC pairing is ACCURATE?",
    options: [
      "Modified Kinyoun uses cold concentrated carbolfuchsin, gentle 1% aqueous H₂SO₄ decolorizer, and methylene blue counterstain (QC: Nocardia asteroides complex [+] / Streptomyces or E. coli [−]); Schaeffer-Fulton steams malachite green into spores and counterstains vegetative cells pink with safranin",
      "Modified Kinyoun boils carbolfuchsin and decolorizes harshly with 3% HCl in 95% ethanol (QC: Actinomyces israelii [+] / Nocardia [−]); Schaeffer-Fulton stains spores pink and vegetative rods green",
      "Modified Kinyoun uses crystal violet and Gram's iodine with acetone decolorizer; Schaeffer-Fulton uses India ink to visualize spores as black spheres",
      "Modified Kinyoun uses 10% potassium hydroxide (KOH) without counterstain; Schaeffer-Fulton uses Auramine-Rhodamine fluorescent dye",
    ],
    correctIndex: 0,
    analogyRationale:
      "Compare two high-yield bench stains by how tough the bacterial coat is! First, Nocardia and Rhodococcus carry shorter-chain mycolic acids than Mycobacterium tuberculosis—so standard 3% acid-alcohol strips their red dye clean off! Using the Modified Kinyoun method (cold carbolfuchsin with detergent/phenol + GENTLE 1% aqueous H₂SO₄ decolorizer + methylene blue counterstain) keeps Nocardia glowing bright pink-red while non-acid-fast look-alikes (Streptomyces, Actinomyces) turn blue! Second, bacterial endospores (Bacillus/Clostridium) have an impervious coat that ordinary room-temperature dye cannot enter—Schaeffer-Fulton uses gentle steam heat to force green malachite green inside the spore, washes the rest clean with water, and counterstains the vegetative rod body pink with safranin (green ovals inside pink rods!).",
    distractorNotes: [
      "Harsh 3% HCl acid-alcohol is for Mycobacterium tuberculosis (standard ZN/Kinyoun) and produces false-NEGATIVE smears on Nocardia!",
      "Actinomyces israelii is anaerobic and NEVER acid-fast; it cannot serve as a positive control for Modified Kinyoun staining.",
    ],
    sourceCitation:
      "Michener MI905 Aerobic Gram-Positive Bacilli & Special Staining SOPs · CAMLPR 2025 DACUM Clinical Microbiology (PT)",
    difficulty: "foundational",
  },
  {
    id: "p3m-37",
    discipline: "microbiology",
    moduleId: "mb-4",
    dacumDomain: "RC",
    dacumCode: "MB-RC",
    stem: "An immunocompromised leukemia patient with an indwelling Hickman central venous catheter develops high fever and rigors. Three of four blood culture bottles drawn from different lumens and a peripheral vein grow large, spreading, frosted-glass, beta-hemolytic, motile Gram-positive spore-forming rods (Bacillus cereus, confirmed inside a Class II BSC after ruling out B. anthracis). What reporting and therapeutic communication is REQUIRED?",
    options: [
      "Auto-suppress all three positive bottles as environmental Bacillus dust contamination without phoning the oncology ward",
      "Report Bacillus cereus routinely and assure clinicians that empiric ceftriaxone or piperacillin-tazobactam provides reliable coverage",
      "Immediately telephone the critical positive blood culture results (multiple positive sets in an immunocompromised catheterized patient signify true invasive B. cereus bacteremia, NOT contamination) and highlight that B. cereus produces β-lactamase (intrinsically resistant to penicillins and cephalosporins—vancomycin is typically required alongside line evaluation)",
      "Reject the blood cultures because Bacillus species cannot cause true bacteremia in humans",
    ],
    correctIndex: 2,
    analogyRationale:
      "Just like CoNS and diphtheroids, context transforms a 'dust bunny' into a deadly predator! While a single late bottle (1/4) of non-anthracis Bacillus in a healthy patient often reflects skin/environmental spores, 3 out of 4 positive blood bottles in a neutropenic leukemia patient with a central venous catheter is TRUE, life-threatening Bacillus cereus catheter-related sepsis! Worse, standard febrile-neutropenia β-lactam monotherapy (piperacillin-tazobactam or ceftriaxone) FAILS completely because B. cereus produces broad β-lactamases—making your urgent phone call and antimicrobial alert (empiric vancomycin!) genuinely life-saving.",
    distractorNotes: [
      "Unlike B. anthracis (which is typically penicillin-susceptible), B. cereus is almost universally resistant to penicillins and cephalosporins via β-lactamase production.",
      "Never auto-dismiss multiple positive sterile-site blood bottles of Bacillus spp. in immunocompromised or prosthetic-device patients.",
    ],
    sourceCitation:
      "Michener MI905 Bacillus Species & CLSI M45 Infrequently Isolated Bacteria · CAMLPR 2025 DACUM Clinical Microbiology (RC)",
    difficulty: "case",
  },
  {
    id: "p3m-38",
    discipline: "microbiology",
    moduleId: "mb-4",
    dacumDomain: "PR",
    dacumCode: "MB-PR",
    stem: "Four out of four blood culture bottles from a hospitalized short-bowel-syndrome patient receiving total parenteral nutrition (TPN) grow alpha-hemolytic, catalase-negative organisms that show ZERO zone of inhibition (6 mm) around a 30 µg vancomycin disk. A worried junior medical resident phones demanding to close the ward for a 'Vancomycin-Resistant Enterococcus (VRE) outbreak.' Your review reveals long, slender, non-spore-forming Gram-positive BACILLI in chains that are PYR-NEGATIVE and H₂S-NEGATIVE on TSI. How should you communicate professionally?",
    options: [
      "Agree with the resident to report VRE immediately so the patient continues high-dose vancomycin therapy",
      "Identify the isolate as Erysipelothrix rhusiopathiae and cancel IPAC involvement without reviewing TSI H₂S",
      "Refuse to discuss the Gram stain morphology with the resident until 7 days of anaerobic culture conclude",
      "Calmly share the direct Gram stain and biochemical profile identifying Lactobacillus species (a catalase-negative, PYR-negative, H₂S-negative Gram-positive bacillus with INTRINSIC vancomycin resistance), prevent an unnecessary VRE ward closure, and alert the clinical team that penicillin/ampicillin (± gentamicin) rather than vancomycin is needed for true TPN-line Lactobacillus bacteremia",
    ],
    correctIndex: 3,
    analogyRationale:
      "Here is a classic real-world hospital rescue where an MLT's calm interprofessional communication (`PR`) saves BOTH the patient AND the hospital! Several catalase-negative Gram-positive organisms—including Lactobacillus spp. (rods), Erysipelothrix (H₂S+ rods), Leuconostoc, and Pediococcus (cocci)—build their cell walls using D-Ala-D-Lac instead of D-Ala-D-Ala, making them INTRINSICALLY RESISTANT to vancomycin! Seeing 'catalase−, vancomycin-R' makes inexperienced clinicians scream 'VRE outbreak!' Simply walking the resident through the Gram stain (long slender rods, PYR−, H₂S− = Lactobacillus!) stops an unwarranted ward shutdown AND immediately gets the patient off useless vancomycin onto effective penicillin/ampicillin!",
    distractorNotes: [
      "Erysipelothrix rhusiopathiae is H₂S-POSITIVE on TSI (black stab line), whereas Lactobacillus species are H₂S-NEGATIVE.",
      "4/4 positive blood bottles in a central-line TPN/immunocompromised host represent true opportunistic bacteremia, not benign flora—requiring prompt antibiotic redirection away from vancomycin.",
    ],
    sourceCitation:
      "Michener MI905 Catalase-Negative Gram-Positive Bacilli & CLSI M100 Intrinsic Resistance Tables · CAMLPR 2025 DACUM Clinical Microbiology (PR)",
    difficulty: "case",
  },
  {
    id: "p3m-39",
    discipline: "microbiology",
    moduleId: "mb-4",
    dacumDomain: "PR",
    dacumCode: "MB-PR",
    stem: "An infectious disease physician phones the microbiology bench asking whether an immunocompromised patient's sputum culture—submitted 2 days ago strictly for 'Routine Bacterial C&S' and finalized as 'Normal upper respiratory flora'—has safely ruled out pulmonary Nocardia infection. What crucial operational limitations must the MLT professionally explain to the physician?",
    options: [
      "Confirm that routine 48-hour bacterial C&S reliably detects 100% of Nocardia species and no further specimen is needed",
      "Explain clearly that routine bacterial plates are discarded at 48 hours BEFORE slow-growing Nocardia (often requiring 3–7+ days, held up to 2–3 weeks) becomes visible, and that harsh NaOH AFB digestion kills many Nocardia strains—advise submitting a fresh deep respiratory specimen explicitly labeled 'Rule out Nocardia' for Modified Kinyoun stain and extended incubation on BCYE/SBA inside a BSC",
      "Advise ordering a viral throat swab in Universal Transport Medium because Nocardia only grows in cell culture",
      "Tell the physician that Nocardia grows exclusively in strict anaerobic jars within 18 hours",
    ],
    correctIndex: 1,
    analogyRationale:
      "Think of slow-growing Nocardia like a rare orchid planted in a fast-growing dandelion lawn: on a routine 48-hour sputum C&S, rapidly multiplying normal throat flora overgrows the plate and the plates are tossed into the biohazard bin days before Nocardia even sprouts! Worse, if the doctor simply checks 'AFB/TB culture,' the harsh NALC-NaOH chemical decontamination used to clean sputum for mycobacteria often kills delicate Nocardia too! Proactive, plain-language MLT-to-physician communication solves this hidden trap instantly: ask for a fresh lower-respiratory specimen (BAL or deep sputum) explicitly flagged 'Rule out Nocardia' so the lab sets up a Modified Kinyoun (1% H₂SO₄) smear and holds selective BCYE/SBA/Sabouraud plates (without chloramphenicol!) for 2–3 weeks!",
    distractorNotes: [
      "Nocardia is a STRICT AEROBE (not an anaerobe) and requires prolonged aerobic incubation (typically 3–14+ days) to form chalky wrinkled colonies.",
      "Do NOT use fungal media containing chloramphenicol (such as inhibitory mold agar) when trying to isolate Nocardia, because chloramphenicol inhibits Nocardia growth.",
    ],
    sourceCitation:
      "Michener MI905 Aerobic Actinomycetes (Nocardia) & Canadian Clinical Microbiology Specimen Processing Guidelines · CAMLPR 2025 DACUM Clinical Microbiology (PR)",
    is2026Update: true,
    canadaUpdateNote:
      "2026 Canadian microbiology laboratories emphasize proactive clinician-lab dialogue for slow-growing fastidious pathogens (Nocardia, Actinomyces, Cutibacterium), ensuring explicit 'Rule out Nocardia' orders trigger dedicated Modified Kinyoun smears and 14–21 day aerobic BCYE/SBA incubation.",
    difficulty: "applied",
  },
  {
    id: "p3m-40",
    discipline: "microbiology",
    moduleId: "mb-4",
    dacumDomain: "PR",
    dacumCode: "MB-PR",
    stem: "An emergency physician phones the microbiology laboratory saying: 'I just sent a regular throat swab through the pneumatic tube marked Routine Throat C&S on an unvaccinated patient with a bleeding grey pharyngeal pseudomembrane—let me know when you confirm or rule out diphtheria.' What immediate professional guidance MUST the MLT communicate?",
    options: [
      "Confirm that routine Throat C&S automatically includes Cystine-Tellurite Blood Agar and tell the physician to withhold all treatment until final culture confirmation arrives in 4 days",
      "Ask the physician to send three more throat swabs via the pneumatic tube for routine Group A Strep rapid antigen testing",
      "Clarify immediately that routine Canadian Throat C&S screens ONLY for beta-hemolytic Streptococcus pyogenes (and will MISS Corynebacterium diphtheriae), advise hand-delivering properly collected sub-pseudomembrane + nasopharyngeal swabs (NEVER via pneumatic tube!) with advance lab alert so selective CTBA/Tinsdale media are set up in a Class II BSC, and remind the team to contact Public Health and initiate diphtheria antitoxin clinically without waiting for Elek/tox PCR confirmation",
      "Inform the physician that C. diphtheriae is a Risk Group 4 agent that can only be swabbed by federal inspectors",
    ],
    correctIndex: 2,
    analogyRationale:
      "This is a legendary real-world Canadian microbiology safety catch! Routine 'Throat C&S' benches in Canada are streamlined to hunt ONLY for Group A Streptococcus (often on selective streptococcal agar that literally KILLS Corynebacterium diphtheriae!). If a physician drops a suspected diphtheria swab into the pneumatic tube labeled 'Routine Throat C&S,' two disasters happen: (1) a cracked tube in the hospital pneumatic system aerosolizes a high-consequence respiratory pathogen across hospital stations, and (2) the bench misses diphtheria completely! Your immediate, constructive phone guidance gets deep sub-pseudomembrane + nasopharyngeal swabs hand-delivered safely to a Class II BSC for CTBA/Tinsdale/Loeffler workup while ensuring urgent Public Health alerting and clinical antitoxin therapy start right away!",
    distractorNotes: [
      "C. diphtheriae is a Risk Group 2 pathogen (handled inside a Class II BSC due to droplet/aerosol hazard of respiratory specimens and toxigenicity), NOT Risk Group 4, yet suspected diphtheria specimens should NEVER be sent via pneumatic tube systems.",
      "Diphtheria antitoxin neutralizes ONLY unbound circulating exotoxin—delaying antitoxin while waiting days for reference Elek or NML tox PCR confirmation can be fatal.",
    ],
    sourceCitation:
      "PHAC Canadian Diphtheria Surveillance & Clinical Guidance (2026) & Michener MI905 Corynebacterium · CAMLPR 2025 DACUM Clinical Microbiology (PR)",
    is2026Update: true,
    canadaUpdateNote:
      "Canadian provincial public health laboratories and NML require advance notification for suspected C. diphtheriae cases (so specialized CTBA/Tinsdale media and rapid tox gene PCR/Elek referral occur without delay) and prohibit pneumatic-tube transport of high-consequence suspect specimens.",
    difficulty: "case",
  },
];
