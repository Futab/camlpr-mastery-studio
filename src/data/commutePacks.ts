import type { CommutePack } from "@/types/portal";

export const COMMUTE_PACKS: CommutePack[] = [
  // ============================================================================
  // PACK 1: rf-si — Canadian SI Numbers, Cutoffs & Bench Math Rapid-Fire
  // ============================================================================
  {
    id: "rf-si",
    badge: "Commute Drill #1 · SI & Lab Math",
    title: "Canadian SI Numbers, Cutoffs & Bench Math Rapid-Fire",
    subtitle:
      "Rapid-fire oral drill covering Canadian SI reference cutoffs, critical values, osmolality, anion gap, Friedewald LDL, nRBC & RhIG math.",
    focusTags: [
      "Canadian SI Cutoffs",
      "Critical Panic Values",
      "Osmolal & Anion Gap",
      "Friedewald LDL",
      "nRBC & RPI Math",
      "RhIG & Urine CFU/L",
    ],
    audioUrl: "/audio/rf-si.mp3",
    audioDurationSec: 720,
    podcastChapters: [
      {
        index: 0,
        title: "Electrolytes, Glucose, Calcium & Chemistry Critical Panic Bells",
        startSec: 0,
        summary:
          "Rapid-fire Canadian SI reference intervals and critical panic thresholds for Na⁺, K⁺, Cl⁻, HCO₃⁻, fasting glucose, diabetes cutoffs, total calcium, urea, creatinine, and neonatal bilirubin.",
      },
      {
        index: 1,
        title: "Canadian SI Chemistry Formulas: Osmolality, Anion Gap, Friedewald & Dilutions",
        startSec: 180,
        summary:
          "Zero-divisor SI serum osmolality and osmolal gap (>10 mmol/kg), anion gap (8–16 mmol/L), Canadian SI Friedewald LDL (TG ÷ 2.2 when TG < 4.5 mmol/L), out-of-linearity dilution factors, and molarity.",
      },
      {
        index: 2,
        title: "Hematology & Coagulation SI Cutoffs, MCHC Alarm & nRBC / RPI Math",
        startSec: 360,
        summary:
          "Hb in g/L, Hct in L/L, MCV, MCHC (>365 g/L alarm), WBC/PLT criticals, sodium citrate PLT ×1.1, INR/aPTT/fibrinogen cutoffs, corrected WBC for nRBCs, and Reticulocyte Production Index.",
      },
      {
        index: 3,
        title: "Canadian RhIG Kleihauer-Betke Math, Urine Calibrated Loops & Lightning Round",
        startSec: 540,
        summary:
          "300 µg (1500 IU) RhIG vial rounding rules within 72 hours, 0.001 mL vs. 0.01 mL urine loop SI reporting (×10⁶ CFU/L), CLSI order of draw, and a final four-question lightning drill.",
      },
    ],
    podcastTranscript: [
      // CHAPTER 0: Electrolytes, Glucose, Calcium & Chemistry Critical Panic Bells (Turns 01-08)
      {
        id: "rfsi-t01",
        speaker: "Dr. Maya",
        chapterIndex: 0,
        text: "Welcome to Commute Drill One, your twelve minute Canadian S I numbers and bench math rapid fire! I am Dr. Maya with Sam. Think of Canadian reference ranges like highway speed limits posted in kilometres instead of miles. Today we lock your dashboard permanently onto Canadian S I!",
      },
      {
        id: "rfsi-t02",
        speaker: "Sam",
        chapterIndex: 0,
        text: "Earbuds in, coffee ready, let us roll Maya! Switching old textbook habits to millimoles per litre, micromoles per litre, and grams per litre is huge for Prometric. Fire the rapid questions so commuters can shout the answers right alongside me!",
      },
      {
        id: "rfsi-t03",
        speaker: "Dr. Maya",
        chapterIndex: 0,
        text: "First up, the big two electrolytes running every heart and neuron: serum Sodium and Potassium! Give me the adult Canadian S I ranges and exact critical panic bells.",
      },
      {
        id: "rfsi-t04",
        speaker: "Sam",
        chapterIndex: 0,
        text: "Sodium runs one hundred thirty six to one hundred forty five millimoles per litre, critical below one hundred twenty or above one hundred sixty! Potassium runs three point five to five point one, with cardiac panic bells below two point eight or above six point two!",
      },
      {
        id: "rfsi-t05",
        speaker: "Dr. Maya",
        chapterIndex: 0,
        text: "Spot on! Picture Potassium as a high voltage power line with almost zero safety margin. Next set: Chloride, Bicarbonate, Fasting Glucose, plus the three Diabetes Canada diagnostic cutoffs for fasting glucose, random glucose, and Hemoglobin A one c!",
      },
      {
        id: "rfsi-t06",
        speaker: "Sam",
        chapterIndex: 0,
        text: "Chloride is ninety eight to one hundred seven, and Bicarbonate is twenty two to twenty nine millimoles per litre, critical below ten or above forty. Fasting Glucose runs three point nine to five point five, critical below two point five or above twenty five point zero! Diabetes Canada cutoffs are fasting seven point zero or higher, random eleven point one with symptoms, or Hemoglobin A one c six point five percent or higher!",
      },
      {
        id: "rfsi-t07",
        speaker: "Dr. Maya",
        chapterIndex: 0,
        text: "Awesome recall! Now clear the next four chemistry staples that trip up American-unit readers: Total Calcium, Urea, adult Creatinine, Total Bilirubin with the newborn kernicterus panic bell, plus Serum Total Protein and Albumin units in Canada!",
      },
      {
        id: "rfsi-t08",
        speaker: "Sam",
        chapterIndex: 0,
        text: "Total Calcium is two point one five to two point five five millimoles per litre, critical below one point five zero or above three point two five. Urea runs two point five to seven point eight. Adult Creatinine switches to micromoles per litre: sixty two to one hundred fifteen in men, forty four to ninety seven in women. Total Bilirubin is three to seventeen micromoles per litre, neonate panic over two hundred fifty six, and Canada reports Total Protein and Albumin in grams per litre, roughly thirty five to fifty for Albumin!",
      },
      // CHAPTER 1: Canadian SI Chemistry Formulas (Turns 09-16)
      {
        id: "rfsi-t09",
        speaker: "Dr. Maya",
        chapterIndex: 1,
        text: "Chapter Two, bench math made simple! Start with Canadian S I Serum Osmolality. Old American books divided glucose by eighteen and B U N by two point eight. Why is Canada's formula such a gift?",
      },
      {
        id: "rfsi-t10",
        speaker: "Sam",
        chapterIndex: 1,
        text: "Every analyte is already in millimoles per litre, so there are zero divisors! Calculated Osmolality simply equals two times Sodium, plus Glucose, plus Urea! Normal serum osmolality sits at two hundred seventy five to two hundred ninety five millimoles per kilogram.",
      },
      {
        id: "rfsi-t11",
        speaker: "Dr. Maya",
        chapterIndex: 1,
        text: "Test it live! Measured osmolality is three hundred twenty two millimoles per kilogram, Sodium one hundred forty, Glucose six point zero, and Urea five point zero. Calculate the Osmolal Gap and name the emergency!",
      },
      {
        id: "rfsi-t12",
        speaker: "Sam",
        chapterIndex: 1,
        text: "Two times one hundred forty is two hundred eighty, plus six plus five equals two hundred ninety one. Subtract from three hundred twenty two and the Osmolal Gap is thirty one! Anything above ten screams toxic alcohol like methanol or ethylene glycol!",
      },
      {
        id: "rfsi-t13",
        speaker: "Dr. Maya",
        chapterIndex: 1,
        text: "Think of the Anion Gap like balancing a cash register: if positive Sodium exceeds measured negative Chloride plus Bicarbonate by too much, hidden unmeasured acids like ketones or lactate stole the difference! Give me the Anion Gap range and the Canadian S I Friedewald L D L equation with its exact Triglyceride ceiling!",
      },
      {
        id: "rfsi-t14",
        speaker: "Sam",
        chapterIndex: 1,
        text: "Anion Gap equals Sodium minus the sum of Chloride and Bicarbonate, with a normal window of eight to sixteen millimoles per litre. Canadian Friedewald L D L equals Total Cholesterol minus H D L minus Triglycerides divided by two point two, NEVER the American divide by five! And it is valid ONLY when Triglycerides are below four point five millimoles per litre!",
      },
      {
        id: "rfsi-t15",
        speaker: "Dr. Maya",
        chapterIndex: 1,
        text: "Quick dilution and molarity sprint! You mix one millilitre of high-glucose serum with four millilitres of saline; the diluted reading is twelve point four. Give true glucose and the molarity mass formula!",
      },
      {
        id: "rfsi-t16",
        speaker: "Sam",
        chapterIndex: 1,
        text: "One serum plus four saline equals FIVE millilitres total, a one-in-five dilution, NOT four! Multiply twelve point four by five to get sixty two point zero millimoles per litre, critical hyperglycemia! And molarity grams equal Molarity times Molecular Weight times Volume in litres!",
      },
      // CHAPTER 2: Hematology & Coagulation SI Benchmarks & Math (Turns 17-24)
      {
        id: "rfsi-t17",
        speaker: "Dr. Maya",
        chapterIndex: 2,
        text: "Chapter Three: Hematology and Coagulation! Canada reports Hemoglobin and M C H C in grams per litre, Hematocrit in litres per litre, and Red Cell counts in times ten to the twelve per litre. Fire off Hemoglobin, Hematocrit, Red Cell count, M C V, M C H, and M C H C!",
      },
      {
        id: "rfsi-t18",
        speaker: "Sam",
        chapterIndex: 2,
        text: "Hemoglobin is one hundred thirty five to one hundred seventy five grams per litre in men, one hundred twenty to one hundred sixty in women, critical below seventy! Hematocrit is zero point four zero to zero point five two litres per litre in men, zero point three six to zero point four six in women. Red cells run four point five to five point nine in men and four point zero to five point two in women, times ten to the twelve per litre. M C V is eighty to one hundred femtolitres, M C H is twenty seven to thirty three picograms, and M C H C is three hundred twenty to three hundred sixty grams per litre!",
      },
      {
        id: "rfsi-t19",
        speaker: "Dr. Maya",
        chapterIndex: 2,
        text: "Remember that physiology ceiling: red cells cannot pack hemoglobin above three hundred sixty five grams per litre, so high M C H C flags cold agglutinins, lipemia, hemolysis, or spherocytes! Now fire White Cells, Platelets, Reticulocytes, and our three Coagulation guardrails!",
      },
      {
        id: "rfsi-t20",
        speaker: "Sam",
        chapterIndex: 2,
        text: "White cells run four point zero to eleven point zero times ten to the nine per litre, critical below one point five or above fifty. Platelets run one hundred fifty to four hundred, critical below twenty or above one thousand. Reticulocytes run zero point five to two point zero percent, or twenty five to one hundred times ten to the nine per litre absolute. Normal I N R is zero point eight to one point two, warfarin two point zero to three point zero, panic above five point zero. Normal a P T T is twenty five to thirty five seconds, critical over one hundred, and Fibrinogen is two point zero to four point zero grams per litre, critical below one point zero!",
      },
      {
        id: "rfsi-t21",
        speaker: "Dr. Maya",
        chapterIndex: 2,
        text: "Like clockwork! Now three Hematology bench formulas. First: automated white count reads twenty four point zero, and you count twenty nucleated red cells per one hundred white cells. Correct it!",
      },
      {
        id: "rfsi-t22",
        speaker: "Sam",
        chapterIndex: 2,
        text: "Nucleated red cells sneak through the white cell turnstile wearing a nucleus disguise! Multiply uncorrected white count by one hundred and divide by one hundred plus n R B Cs. Twenty four hundred divided by one hundred twenty equals twenty point zero times ten to the nine per litre!",
      },
      {
        id: "rfsi-t23",
        speaker: "Dr. Maya",
        chapterIndex: 2,
        text: "Second: E D T A platelet clumps force a light-blue Sodium Citrate redraw reading one hundred eighty. What multiplier applies? Third: calculate R P I for nine percent retics, hematocrit zero point two five, maturation factor two point zero!",
      },
      {
        id: "rfsi-t24",
        speaker: "Sam",
        chapterIndex: 2,
        text: "Citrate dilutes nine-to-one, so multiply citrate platelets by one point one: one hundred eighty becomes one hundred ninety eight! For R P I, nine times zero point two five divided by zero point four five gives five point zero percent corrected retics; divide by two point zero equals an R P I of two point five, an active marrow response!",
      },
      // CHAPTER 3: RhIG Math, Urine Loops & Lightning Final Round (Turns 25-32)
      {
        id: "rfsi-t25",
        speaker: "Dr. Maya",
        chapterIndex: 3,
        text: "Chapter Four: Canadian R h I G math, calibrated urine loops, and our lightning round! Picture each standard three hundred microgram, fifteen hundred international unit R h I G vial as a truck hauling thirty millilitres of fetal whole blood or fifteen millilitres of packed red cells within seventy two hours.",
      },
      {
        id: "rfsi-t26",
        speaker: "Sam",
        chapterIndex: 3,
        text: "Hit me with the Kleihauer-Betke rounding rule because that decimal cutoff catches people every year!",
      },
      {
        id: "rfsi-t27",
        speaker: "Dr. Maya",
        chapterIndex: 3,
        text: "Step One: multiply percent fetal cells by fifty for millilitres of fetal whole blood. Step Two: divide by thirty millilitres per vial. Step Three: decimal below zero point five, round DOWN plus one vial; decimal zero point five or higher, round UP plus one vial! Run one point two percent and zero point seven percent!",
      },
      {
        id: "rfsi-t28",
        speaker: "Sam",
        chapterIndex: 3,
        text: "One point two times fifty equals sixty millilitres, divided by thirty is two point zero, add one safety vial equals THREE vials! Zero point seven times fifty is thirty five millilitres, divided by thirty is one point one seven, round down to one plus one equals TWO vials! Always give within seventy two hours!",
      },
      {
        id: "rfsi-t29",
        speaker: "Dr. Maya",
        chapterIndex: 3,
        text: "Now Microbiology urine math! A zero point zero zero one millilitre calibrated loop grows eighty five pure E coli colonies. Report in Canadian S I, and contrast with a zero point zero one millilitre loop!",
      },
      {
        id: "rfsi-t30",
        speaker: "Sam",
        chapterIndex: 3,
        text: "With a zero point zero zero one millilitre loop, one colony equals one times ten to the six C F U per litre, so eighty five colonies is eighty five times ten to the six C F U per litre! With the larger zero point zero one loop, one colony equals zero point one times ten to the six!",
      },
      {
        id: "rfsi-t31",
        speaker: "Dr. Maya",
        chapterIndex: 3,
        text: "Final lightning buzzer! One: recite C L S I Order of Draw! Two: arterial p H and p C O two ranges! Three: Friedewald Triglyceride ceiling! Four: Hemoglobin critical panic bell!",
      },
      {
        id: "rfsi-t32",
        speaker: "Sam",
        chapterIndex: 3,
        text: "One: Blood Culture, Light Blue Citrate, Red or S S T, Green Heparin, Lavender E D T A, Grey Fluoride Oxalate! Two: p H seven point three five to seven point four five, p C O two thirty five to forty five millimetres of mercury! Three: Triglycerides at or above four point five! Four: Hemoglobin below seventy grams per litre! Replay this drill twice this week and Canadian S I becomes pure muscle memory!",
      },
    ],
    flashcards: [
      {
        prompt: "Canadian SI Na⁺ & K⁺ ranges + critical panic values",
        answer: "Na⁺: 136–145 mmol/L (crit < 120 or > 160). K⁺: 3.5–5.1 mmol/L (crit < 2.8 or > 6.2).",
        trap: "EDTA contamination or hemolysis causes falsely elevated K⁺ — always verify sample integrity before reporting critical hyperkalemia.",
      },
      {
        prompt: "Fasting Glucose, Diabetes cutoff, Total Ca²⁺ & Neonatal Bilirubin (SI)",
        answer: "Glucose: 3.9–5.5 mmol/L (crit < 2.5 or > 25.0; DM fasting ≥ 7.0). Ca²⁺: 2.15–2.55 mmol/L (crit < 1.50 or > 3.25). Neonate Bili crit > 256 µmol/L.",
        trap: "US books quote 70–100 mg/dL glucose and 15 mg/dL bilirubin — CAMLPR tests strictly in mmol/L and µmol/L.",
      },
      {
        prompt: "Canadian SI Serum Osmolality formula, normal range & Osmolal Gap cutoff",
        answer: "Calc Osm = 2(Na) + Glucose + Urea (all in mmol/L). Normal: 275–295 mmol/kg. Osmolal Gap > 10 mmol/kg → toxic alcohol (methanol/ethylene glycol).",
        trap: "Do NOT divide Glucose by 18 or Urea by 2.8 — those are US mg/dL conversion factors!",
      },
      {
        prompt: "Anion Gap (without K⁺) & Arterial Blood Gas reference intervals",
        answer: "Anion Gap = Na − (Cl + HCO₃) = 8–16 mmol/L. ABG: pH 7.35–7.45, pCO₂ 35–45 mmHg, HCO₃⁻ 22–29 mmol/L (crit < 10 or > 40).",
        trap: "High Anion Gap metabolic acidosis (MUDPILES: methanol, uremia, DKA, lactic acidosis, ethylene glycol, salicylates) vs. normal-gap diarrhea/RTA.",
      },
      {
        prompt: "Canadian SI Friedewald LDL Cholesterol formula & TG limit",
        answer: "LDL = TC − HDL − (TG ÷ 2.2), valid ONLY when TG < 4.5 mmol/L.",
        trap: "Never use the US formula (TG ÷ 5; limit 400 mg/dL). Above 4.5 mmol/L TG, order direct LDL or non-HDL cholesterol.",
      },
      {
        prompt: "Out-of-linearity Dilution Factor & Molarity Mass formulas",
        answer: "DF = Total Volume ÷ Sample Volume (e.g., 1 mL serum + 4 mL saline = 5 mL → 1:5 DF). Mass (g) = Molarity (mol/L) × MW (g/mol) × Volume (L).",
        trap: "1 part serum + 4 parts diluent is a 1:5 dilution (multiply by 5), NEVER 1:4!",
      },
      {
        prompt: "Hematology SI Core Cutoffs & MCHC Physiological Roof",
        answer: "Hb: M 135–175 / F 120–160 g/L (crit < 70). Hct: M 0.40–0.52 / F 0.36–0.46 L/L. MCV 80–100 fL. MCHC 320–360 g/L.",
        trap: "MCHC > 365 g/L is a mandatory red flag — check cold agglutinins (warm 37°C), lipemia/hemolysis (saline replace), or spherocytes.",
      },
      {
        prompt: "Corrected WBC (nRBC), Citrate PLT Correction & RPI Math",
        answer: "Corr WBC = WBC × 100 ÷ (100 + nRBCs). Citrate PLT = PLT × 1.1. RPI = [Retic% × (Hct ÷ 0.45)] ÷ Maturation Factor (≥ 2.0–3.0 = adequate marrow).",
        trap: "Forgetting the ×1.1 factor on a light-blue sodium citrate redraw under-reports platelets by 10%.",
      },
      {
        prompt: "Coagulation SI Ranges & Critical Values (PT/INR, aPTT, Fibrinogen)",
        answer: "PT 11–14 s · INR 0.8–1.2 (warfarin 2.0–3.0; crit > 5.0). aPTT 25–35 s (crit > 100 s). Fibrinogen 2.0–4.0 g/L (crit < 1.0 g/L).",
        trap: "Fibrinogen < 1.0 g/L + elevated D-dimer + prolonged PT/aPTT + falling PLT screams overt DIC!",
      },
      {
        prompt: "Canadian RhIG Kleihauer-Betke Math & Calibrated Urine Loop (SI)",
        answer: "RhIG (300 µg / 1500 IU within 72h): (% × 50) ÷ 30; decimal < 0.5 round DOWN + 1; ≥ 0.5 round UP + 1. Urine 0.001 mL loop: 1 colony = 1 ×10⁶ CFU/L.",
        trap: "Never skip the mandatory +1 safety margin vial on RhIG calculations, and check loop size (0.01 mL loop → 1 colony = 0.1 ×10⁶ CFU/L).",
      },
    ],
  },

  // ============================================================================
  // PACK 2: rf-safety — Canadian Safety, WHMIS 2015, PHAC CL1–3 & CSA Z902
  // ============================================================================
  {
    id: "rf-safety",
    badge: "Commute Drill #2 · Safety & CSA Z902",
    title: "Canadian Safety, WHMIS 2015, PHAC CL1–3 & CSA Z902 Rapid-Fire",
    subtitle:
      "High-speed recall on WHMIS 2015 GHS pictograms, Class II BSC airflow, TDG UN 2814/3373, RG3 stop-signs, CSA Z902 96h & 14d/28d irradiation, CBS 7-day PR platelets & TTISS.",
    focusTags: [
      "WHMIS 2015 / GHS",
      "Class II Type A2 BSC",
      "TDG UN 2814 / 3373",
      "PHAC RG3 Stop-Signs",
      "CSA Z902 96h & 14d/28d",
      "CBS 7-Day PR PLT & TTISS",
    ],
    audioUrl: "/audio/rf-safety.mp3",
    audioDurationSec: 720,
    podcastChapters: [
      {
        index: 0,
        title: "WHMIS 2015 GHS Pictograms, 16-Section SDS & CCOHS Exposure First Aid",
        startSec: 0,
        summary:
          "WHMIS 2015 red-bordered diamond pictograms (including Canada's retained Biohazard symbol), Danger vs. Warning, Category 1 severity, 16-section SDS, CCOHS needlestick first aid, acid-to-water, and fire classes.",
      },
      {
        index: 1,
        title: "PHAC Containment Levels 1–3, Class II Type A2 BSC Airflow & Autoclave QC",
        startSec: 180,
        summary:
          "PHAC Canadian Biosafety Standard (3rd Ed.) CL1–CL4, Class II Type A2 BSC 70% recirc / 30% HEPA exhaust (0.3 µm, 99.97%), personnel + product + environment protection, zero Bunsen burners, and Geobacillus stearothermophilus autoclave control.",
      },
      {
        index: 2,
        title: "PHAC RG3 Sentinel Stop-Signs & Transport Canada TDG UN 2814 vs. UN 3373",
        startSec: 360,
        summary:
          "Instant bench stop-signs for B. anthracis, Brucella, Francisella tularensis, Burkholderia mallei/pseudomallei, and M. tuberculosis; seal in BSC, zero open-bench MALDI-TOF, PHL/NML alert; TDG Cat A (UN 2814, P620) vs. Cat B (UN 3373, P650).",
      },
      {
        index: 3,
        title: "CSA Z902 96h Validity, 14d/28d Irradiated RBCs, CBS 7-Day PR Platelets & TTISS",
        startSec: 540,
        summary:
          "Zero-tolerance Blood Bank positive ID, 96-hour specimen validity, 14d post-irradiation or 28d from collection RBC expiry, CBS INTERCEPT 7-day PR platelets (no extra irradiation), plasma/cryo storage, and Canadian TTISS hemovigilance.",
      },
    ],
    podcastTranscript: [
      // CHAPTER 0: WHMIS 2015 GHS, SDS, Needlestick & Chemical Safety (Turns 01-08)
      {
        id: "rfsaf-t01",
        speaker: "Dr. Maya",
        chapterIndex: 0,
        text: "Welcome to Commute Drill Two! Today we lock down Canadian Lab Safety, W H M I S twenty fifteen, P H A C biosafety, Transport Canada shipping, and C S A Z nine oh two transfusion rules. Think of lab safety like airport runway air traffic control: one missed stop sign can injure a colleague or cost a patient their life, which is why C A M L P R tests safety heavily across every discipline!",
      },
      {
        id: "rfsaf-t02",
        speaker: "Sam",
        chapterIndex: 0,
        text: "And safety is where older recall files carry sneaky traps! I saw legacy W H M I S nineteen eighty eight Class F labels in an old study sheet, and older American blood bank books quote totally different expiry dates. Let us blast through the exact twenty twenty six Canadian rules!",
      },
      {
        id: "rfsaf-t03",
        speaker: "Dr. Maya",
        chapterIndex: 0,
        text: "First rapid shot: contrast modern W H M I S twenty fifteen aligned with G H S against legacy W H M I S nineteen eighty eight! Give me the pictogram shape, the Safety Data Sheet section count, the two signal words, and which numeric category means the HIGHEST danger!",
      },
      {
        id: "rfsaf-t04",
        speaker: "Sam",
        chapterIndex: 0,
        text: "Legacy W H M I S nineteen eighty eight used black circles and letter classes A through F with nine-section M S D S sheets, all obsolete! Modern W H M I S twenty fifteen uses red-bordered diamond pictograms, keeps Canada's Biohazardous Infectious Materials diamond, uses sixteen-section S D S sheets, only two signal words meaning Danger for severe and Warning for less severe, and Category ONE is always the most hazardous!",
      },
      {
        id: "rfsaf-t05",
        speaker: "Dr. Maya",
        chapterIndex: 0,
        text: "Spot on! Remember Category One equals Number One Emergency! Next scenario: a technologist suffers a percutaneous needlestick while capping a tube. Under C C O H S Canadian guidelines, what are the immediate do's and the two famous DON'Ts?",
      },
      {
        id: "rfsaf-t06",
        speaker: "Sam",
        chapterIndex: 0,
        text: "Wash the site immediately and gently with soap and running water, encourage gentle natural bleeding only, and report immediately to Occupational Health for timely H I V, Hepatitis B, and Hepatitis C risk assessment and post-exposure prophylaxis! NEVER aggressively squeeze or milk the wound, and NEVER pour caustic bleach or antiseptics onto it, because tissue damage drives viruses deeper!",
      },
      {
        id: "rfsaf-t07",
        speaker: "Dr. Maya",
        chapterIndex: 0,
        text: "Gold standard answer! Wrap up chemical and fire safety in one breath: how do we dilute concentrated acid, how long do we flush eyes at an eyewash station, and what are the four fire classes plus the extinguisher acronym?",
      },
      {
        id: "rfsaf-t08",
        speaker: "Sam",
        chapterIndex: 0,
        text: "Always add Acid to Water so heat dissipates safely, never water into concentrated acid! Flush chemical eye splashes for at least fifteen continuous minutes! Fire Class A is ordinary paper or wood, Class B is flammable liquids like acetone or alcohol, Class C is energized electrical equipment, Class D is combustible metals, and every extinguisher uses P A S S: Pull, Aim, Squeeze, Sweep!",
      },
      // CHAPTER 1: PHAC Containment Levels 1-3, Class II Type A2 BSC & Autoclave (Turns 09-16)
      {
        id: "rfsaf-t09",
        speaker: "Dr. Maya",
        chapterIndex: 1,
        text: "Chapter Two, stepping into the Microbiology biosafety suite under the Public Health Agency of Canada Canadian Biosafety Standard Third Edition! Give me the quick apartment-security analogy separating Containment Levels One, Two, Three, and Four.",
      },
      {
        id: "rfsaf-t10",
        speaker: "Sam",
        chapterIndex: 1,
        text: "Containment Level One is an unlocked porch for harmless teaching microbes like Bacillus subtilis. Level Two is standard hospital microbiology for bloodborne and enteric pathogens like Staph, Salmonella, and Hepatitis B, using lab coats, gloves, and a Biosafety Cabinet for aerosols. Level Three is an inward negative-pressure vault for airborne Risk Group Three agents like M tuberculosis, Brucella, and Anthrax. And Level Four is the maximum spacesuit bunker at the National Microbiology Laboratory in Winnipeg for Ebola!",
      },
      {
        id: "rfsaf-t11",
        speaker: "Dr. Maya",
        chapterIndex: 1,
        text: "Now zoom right into the workhorse of every Canadian clinical lab: the Class Two Type A Two Biosafety Cabinet! Give me the exact airflow split, the H E P A filter specification, and who or what it protects!",
      },
      {
        id: "rfsaf-t12",
        speaker: "Sam",
        chapterIndex: 1,
        text: "Think of a Class Two Type A Two B S C like a triple-shield air curtain! It recirculates seventy percent of air back down over the work deck through a supply H E P A filter and exhausts thirty percent through an exhaust H E P A filter rated at zero point three micrometres capturing ninety nine point nine seven percent of particles! That protects all three: the personnel, the patient specimen, AND the environment!",
      },
      {
        id: "rfsaf-t13",
        speaker: "Dr. Maya",
        chapterIndex: 1,
        text: "Watch the classic C A M L P R decoy here! How does a horizontal laminar flow clean bench differ from a Class Two B S C, and why are open-flame Bunsen burners strictly banned inside a Biosafety Cabinet?",
      },
      {
        id: "rfsaf-t14",
        speaker: "Sam",
        chapterIndex: 1,
        text: "A horizontal clean bench protects ONLY the sterile product by blowing filtered air straight outward into your face, so NEVER work with infectious clinical specimens in one! And open Bunsen burners inside a B S C create rising heat turbulence that breaks the protective air curtain, scorches the overhead H E P A filter, and risks explosion if alcohol is nearby. Use disposable plastic loops or micro-incinerators instead, and certify the cabinet annually or whenever it is moved!",
      },
      {
        id: "rfsaf-t15",
        speaker: "Dr. Maya",
        chapterIndex: 1,
        text: "Before we hit Risk Group Three red alerts, nail steam autoclave sterilization parameters and the updated twenty twenty six taxonomy name of the biological spore indicator!",
      },
      {
        id: "rfsaf-t16",
        speaker: "Sam",
        chapterIndex: 1,
        text: "Standard gravity steam autoclaving runs at one hundred twenty one degrees Celsius under fifteen pounds per square inch for at least fifteen to thirty minutes depending on load volume. And the biological spore strip is Geobacillus stearothermophilus, updated from the legacy name Bacillus stearothermophilus!",
      },
      // CHAPTER 2: RG3 Sentinel Stop-Signs & Transport Canada TDG (Turns 17-24)
      {
        id: "rfsaf-t17",
        speaker: "Dr. Maya",
        chapterIndex: 2,
        text: "Chapter Three, red flashing lights on the bench! A frontline Canadian M L T is a sentinel gatekeeper, NOT a Risk Group Three reference hunter. Name the top four bacterial Risk Group Three stop-signs that make you freeze immediately!",
      },
      {
        id: "rfsaf-t18",
        speaker: "Sam",
        chapterIndex: 2,
        text: "One: Bacillus anthracis, large boxcar Gram-positive rods that are non-hemolytic, non-motile, catalase-positive with ground-glass Medusa-head colonies! Two: Brucella species, tiny faint fine-sand Gram-negative coccobacilli that grow slowly and turn rapid urease positive! Three: Francisella tularensis, tiny faint Gram-negative coccobacilli requiring cysteine on Chocolate agar and testing oxidase negative! Four: Burkholderia mallei or pseudomallei, bipolar safety-pin Gram-negative rods resistant to polymyxin and gentamicin!",
      },
      {
        id: "rfsaf-t19",
        speaker: "Dr. Maya",
        chapterIndex: 2,
        text: "Add slow bipolar Yersinia pestis, Mycobacterium tuberculosis, and filamentous dimorphic fungi like Coccidioides or Histoplasma to that watch list! Now, Sam, you spot fine-sand coccobacilli on a blood culture Gram stain. What are the EXACT mandatory steps, and what tempting modern shortcut must you NEVER run?",
      },
      {
        id: "rfsaf-t20",
        speaker: "Sam",
        chapterIndex: 2,
        text: "STOP all open-bench manipulation instantly! NEVER sniff the plate, NEVER run open-bench M A L D I T O F mass spec or automated Vitek cards because they generate aerosols and can misidentify Brucella or Francisella! Tape the plates closed inside a certified Class Two B S C, alert the supervisor, medical microbiologist, and provincial Public Health Laboratory immediately, and arrange referral to the provincial lab or N M L Winnipeg!",
      },
      {
        id: "rfsaf-t21",
        speaker: "Dr. Maya",
        chapterIndex: 2,
        text: "Now let us put that sealed suspect Brucella or Anthrax culture into a courier box under Transport Canada Transportation of Dangerous Goods regulations! Contrast Category A against Category B shipping by U N number, packing instruction, and shipper rules!",
      },
      {
        id: "rfsaf-t22",
        speaker: "Sam",
        chapterIndex: 2,
        text: "Picture Category A as an armored cash truck for high-consequence infectious cultures! Category A affecting humans is U N twenty eight fourteen, or U N twenty nine hundred for animals, requiring certified P six twenty triple packaging, a Class six point two infectious diamond label, a twenty four hour emergency number, and a legally T D G-certified shipper!",
      },
      {
        id: "rfsaf-t23",
        speaker: "Dr. Maya",
        chapterIndex: 2,
        text: "And what about routine clinical patient specimens heading down the highway to a reference lab for chemistry, hepatitis, or standard stool culture?",
      },
      {
        id: "rfsaf-t24",
        speaker: "Sam",
        chapterIndex: 2,
        text: "Those ship as Biological Substance Category B, U N thirty three seventy three, using P six fifty triple packaging! Always remember the three protective layers: a leak-proof primary tube, absorbent material inside a leak-proof secondary container, and a rigid outer box marked with the U N thirty three seventy three diamond!",
      },
      // CHAPTER 3: CSA Z902, CBS 7-Day PR Platelets & TTISS (Turns 25-32)
      {
        id: "rfsaf-t25",
        speaker: "Dr. Maya",
        chapterIndex: 3,
        text: "Chapter Four, closing strong in Transfusion Medicine under Canadian C S A Z nine oh two and Canadian Blood Services twenty twenty six standards! Start at the front door: specimen labeling and the famous ninety six hour clock!",
      },
      {
        id: "rfsaf-t26",
        speaker: "Sam",
        chapterIndex: 3,
        text: "Zero tolerance on patient ID! Every Blood Bank tube needs at least two unique independent identifiers matching the requisition identically, plus collection date, time, and collector identity. NEVER let anyone walk down to fix or relabel a Wrong Blood in Tube, reject and redraw! And under C S A Z nine oh two, a pre-transfusion specimen stays valid for NINETY SIX HOURS, meaning four days, if the patient was transfused or pregnant within the past three months or history is unknown, replacing the old American seventy two hour rule! Keep recipient plasma and donor segments seven days post transfusion!",
      },
      {
        id: "rfsaf-t27",
        speaker: "Dr. Maya",
        chapterIndex: 3,
        text: "Now nail the single biggest Canada versus United States blood component trap on the entire C A M L P R exam! Standard additive red cells store at one to six degrees Celsius for forty two days, and ship at one to ten degrees Celsius. Once we gamma-irradiate a red cell unit to prevent fatal transfusion-associated graft-versus-host disease, what is the EXACT Canadian C S A Z nine oh two expiry?",
      },
      {
        id: "rfsaf-t28",
        speaker: "Sam",
        chapterIndex: 3,
        text: "Burn this sentence into memory: FOURTEEN DAYS post irradiation OR TWENTY EIGHT DAYS from collection, WHICHEVER COMES FIRST! Never fall for the older American textbook answer of twenty eight days post irradiation! Also remember irradiation leaks potassium out of red cells, so wash or use fresh units for neonates and intrauterine transfusions!",
      },
      {
        id: "rfsaf-t29",
        speaker: "Dr. Maya",
        chapterIndex: 3,
        text: "Brilliant! Now hit the other twenty twenty six Canadian Blood Services game-changer: Pathogen-Reduced Platelets, plus Frozen Plasma and Cryoprecipitate storage rules!",
      },
      {
        id: "rfsaf-t30",
        speaker: "Sam",
        chapterIndex: 3,
        text: "Canadian Blood Services supplies one hundred percent INTERCEPT pathogen-reduced platelets treated with amotosalen and U V A light! They store at twenty to twenty four degrees Celsius with continuous gentle agitation for SEVEN DAYS, and because the photochemical process already inactivates donor T-lymphocytes, they require NO additional gamma irradiation! Frozen Plasma stores at or below minus eighteen degrees Celsius for one year, lasts five days thawed at one to six degrees, and uses male-predominant donors to prevent T R A L I. Thawed Cryoprecipitate stays at room temperature, twenty to twenty four degrees, and must be infused within four to six hours!",
      },
      {
        id: "rfsaf-t31",
        speaker: "Dr. Maya",
        chapterIndex: 3,
        text: "Last call before we wrap! A patient develops sudden chills, back pain, fever, and pink urine ten minutes into a red cell transfusion. Give me the immediate bedside-to-bench reflex and name the national Canadian hemovigilance surveillance network!",
      },
      {
        id: "rfsaf-t32",
        speaker: "Sam",
        chapterIndex: 3,
        text: "STOP the transfusion immediately, keep the I V line open with zero point nine percent normal saline, alert the physician, recheck every clerical label at the bedside and lab, and run post-transfusion D A T, visual hemolysis check, repeat A B O, and culture if sepsis is suspected! Report severe or fatal adverse reactions to Canadian Blood Services or Hema-Quebec and into T T I S S, Canada's Transfusion Transmitted Injuries Surveillance System! Safety and C S A Z nine oh two locked down!",
      },
    ],
    flashcards: [
      {
        prompt: "WHMIS 2015 / GHS vs. Legacy WHMIS 1988",
        answer: "Red-bordered diamond pictograms (Canada retains Biohazard), 16-section SDS, 2 signal words (Danger / Warning), Hazard Classes & Categories (Category 1 = MOST severe).",
        trap: "Reject legacy WHMIS 1988 answers referencing Class A–F letters, circular borders, or 9-section MSDS sheets!",
      },
      {
        prompt: "CCOHS Needlestick First Aid & Chemical/Fire Safety",
        answer: "Wash gently with soap & water; report immediately to Occ Health for HIV/HBV/HCV PEP assessment. Acid into Water; 15-min eyewash; Fire A/B/C/D + PASS.",
        trap: "NEVER aggressively squeeze/milk a needlestick or apply caustic bleach — tissue trauma increases viral uptake.",
      },
      {
        prompt: "Class II Type A2 Biosafety Cabinet (BSC) Specs",
        answer: "70% recirculated / 30% exhausted via 0.3 µm HEPA filters (99.97% efficiency). Protects personnel, product/specimen, AND environment. Certify annually or if moved.",
        trap: "NEVER use Bunsen burners inside a BSC (breaks laminar flow, damages HEPA, fire risk), and never confuse a horizontal clean bench with a BSC.",
      },
      {
        prompt: "PHAC Containment Levels (CL1–CL4) & Autoclave Spore QC",
        answer: "CL1 minimal; CL2 routine hospital micro; CL3 inward negative pressure for RG3 aerosols; CL4 NML Winnipeg. Autoclave: 121°C, 15 psi, 15–30 min; indicator = Geobacillus stearothermophilus.",
        trap: "Legacy exam files still say Bacillus stearothermophilus — 2026 Canadian taxonomy uses Geobacillus stearothermophilus.",
      },
      {
        prompt: "PHAC RG3 Sentinel Stop-Signs in Frontline Labs",
        answer: "B. anthracis (non-hemolytic, non-motile, cat+ GP boxcars), Brucella (fine-sand GN coccobacilli, rapid urease+), F. tularensis (ox−, cysteine-req), B. mallei/pseudomallei (bipolar, polymyxin-R).",
        trap: "STOP open-bench testing immediately! Never sniff plates, ZERO MALDI-TOF or Vitek — tape plates in Class II BSC and notify Provincial PHL / NML Winnipeg.",
      },
      {
        prompt: "Transport Canada TDG Category A vs. Category B",
        answer: "Cat A: UN 2814 (human) / UN 2900 (animal), P620 triple packaging + Class 6.2 diamond + certified TDG shipper. Cat B: UN 3373 routine clinical specimens, P650 triple packaging.",
        trap: "Suspect RG3 cultures (e.g., B. anthracis, Brucella) MUST ship Category A (UN 2814), NEVER Category B (UN 3373).",
      },
      {
        prompt: "CSA Z902 Blood Bank Positive ID & 96-Hour Specimen Validity",
        answer: "2 unique independent IDs + collector ID + date/time; zero-tolerance relabeling ban. Pre-tx specimen valid 96 hours (4 days) if transfused/pregnant within 3 months (or unknown). Retain 7 days post-tx.",
        trap: "Do NOT pick legacy US 72-hour validity! Canada CSA Z902 enforces 96 hours (4 days).",
      },
      {
        prompt: "CSA Z902 Irradiated RBC Expiry (2026 Canada vs. US)",
        answer: "14 days post-irradiation OR 28 days from original collection, WHICHEVER COMES FIRST (stored 1–6°C; shipped 1–10°C).",
        trap: "Harmening 2012 US AABB says 28 days post-irradiation — Canadian CSA Z902 is strictly 14d post-irradiation / 28d from collection!",
      },
      {
        prompt: "CBS 7-Day Pathogen-Reduced (PR) Platelets & Plasma/Cryo Storage",
        answer: "CBS INTERCEPT (amotosalen + UVA) platelets: 20–24°C continuous agitation, 7-day shelf life, NO extra irradiation needed! FP ≤ −18°C (thawed 1–6°C, 5d, male-predominant). Cryo thawed 20–24°C, 4–6 h.",
        trap: "Never refrigerate platelets or thawed cryoprecipitate, and do not re-irradiate CBS pathogen-reduced platelets for TA-GVHD.",
      },
      {
        prompt: "Acute Transfusion Reaction Reflex & Canadian TTISS",
        answer: "STOP transfusion immediately → keep IV open with 0.9% NS → notify MD → clerical recheck → post-tx DAT + visual hemolysis check + repeat ABO → report severe reactions to CBS/TTISS.",
        trap: "TTISS (Transfusion Transmitted Injuries Surveillance System) is Canada's national hemovigilance network — do not confuse with US FDA/MedWatch.",
      },
    ],
  },

  // ============================================================================
  // PACK 3: rf-traps — Top 25 CAMLPR Exam Traps, 2026 Patches & Prometric Pacing
  // ============================================================================
  {
    id: "rf-traps",
    badge: "Commute Drill #3 · Top 25 Exam Traps",
    title: "Top 25 CAMLPR Exam Traps, 2026 Canada Patches & Prometric Pacing",
    subtitle:
      "Clear the classic CAMLPR decoys across all 4 disciplines: EDTA K+/Ca2+, Vitamin C dipstick, APL <20% blasts, DOACs/Lupus, Daratumumab DTT + K-neg, Kidd DHTR, MALDI-TOF misIDs & No-Backtrack strategy.",
    focusTags: [
      "EDTA & Vitamin C Traps",
      "APL <20% & DOACs",
      "Daratumumab DTT & Kidd",
      "MALDI-TOF & Taxonomy",
      "2026 Canada Patches",
      "Prometric No-Backtrack",
    ],
    audioUrl: "/audio/rf-traps.mp3",
    audioDurationSec: 720,
    podcastChapters: [
      {
        index: 0,
        title: "Traps 1–7: Clinical Chemistry & Urinalysis Decoys",
        startSec: 0,
        summary:
          "EDTA K⁺/Ca²⁺/ALP contamination, hemolysis vs. unspun glycolysis, Vitamin C 4-pad dipstick false negatives, hemoglobinuria vs. myoglobinuria, Bence Jones & alkaline urine protein, indirect ISE pseudohyponatremia, and Canadian SI / hs-cTn updates.",
      },
      {
        index: 1,
        title: "Traps 8–14: Hematology & Hemostasis Decoys",
        startSec: 180,
        summary:
          "WHO 2022 APL/AML <20% blasts & STAT ATRA/DIC escalation, EDTA platelet clumping (citrate ×1.1), cold agglutinin MCHC >365 g/L, CLL 22% albumin smudge prep, DOAC interference on PT/aPTT/Lupus, Lupus thrombosis paradox, and short-draw citrate / Hct >0.55 L/L.",
      },
      {
        index: 2,
        title: "Traps 15–20: Transfusion Medicine & 2026 CSA Z902 Decoys",
        startSec: 360,
        summary:
          "Daratumumab/Isatuximab 0.2M DTT + mandatory K-negative RBCs, Kidd (Jkᵃ/Jkᵇ) evanescent DHTR & lifelong antibody honor, homozygous dosage rule-outs, Bombay (Oh) phenotype, 2026 CSA Z902 timelines, and WBIT / O-positive emergency conservation.",
      },
      {
        index: 3,
        title: "Traps 21–25: Microbiology Decoys & Prometric No-Backtrack Game Plan",
        startSec: 540,
        summary:
          "MALDI-TOF misIDs (E. coli/Shigella, S. pneumoniae/S. mitis) & RG3 safety, 2026 taxonomy updates, MRSA cefoxitin & inducible clindamycin D-test, blood/urine/Haemophilus traps, and the 60-minute Prometric No-Backtrack 3-step protocol.",
      },
    ],
    podcastTranscript: [
      // CHAPTER 0: Traps 1-7: Clinical Chemistry & Urinalysis Decoys (Turns 01-08)
      {
        id: "rftrp-t01",
        speaker: "Dr. Maya",
        chapterIndex: 0,
        text: "Welcome to Commute Drill Three, our rapid-fire sweep of the Top Twenty Five C A M L P R Exam Traps across all four core disciplines plus your Prometric No-Backtrack game plan! Think of this drill as walking the exam trail with a metal detector so every decoy clicks harmlessly before January twenty fifth!",
      },
      {
        id: "rftrp-t02",
        speaker: "Sam",
        chapterIndex: 0,
        text: "I love this format, Maya! Every single trap we neutralize today is one more free point on Prometric. Let us knock down Traps One through Seven in Clinical Chemistry and Urinalysis right out of the gate! Hit me with Trap One and Trap Two: tube contamination and delayed separation.",
      },
      {
        id: "rftrp-t03",
        speaker: "Dr. Maya",
        chapterIndex: 0,
        text: "Trap One: Potassium spikes to nine point four while Total Calcium crashes to zero point nine and A L P plummets in a calm outpatient! Trap Two: unspun whole blood sits four hours at room temperature, or serum arrives visibly pink. Call both!",
      },
      {
        id: "rftrp-t04",
        speaker: "Sam",
        chapterIndex: 0,
        text: "Trap One is Potassium E D T A contamination from wrong draw order or pouring lavender into serum, dumping Potassium while chelating Calcium, Magnesium, and Zinc-dependent A L P! Trap Two: unspun delay drops Glucose five to seven percent per hour via glycolysis, while hemolysis spikes Potassium, L D, A S T, Magnesium, and Phosphate! Reject and recollect!",
      },
      {
        id: "rftrp-t05",
        speaker: "Dr. Maya",
        chapterIndex: 0,
        text: "Smash Urinalysis Traps Three, Four, and Five! Name the four pads jammed falsely negative by Vitamin C, separate smooth three-plus blood with zero red cells, and name the protein and nitrite blind spots!",
      },
      {
        id: "rftrp-t06",
        speaker: "Sam",
        chapterIndex: 0,
        text: "Trap Three: Vitamin C causes false negatives on Blood, Glucose, Bilirubin, and Nitrite! Trap Four: smooth blood with zero red cells means intravascular HEMOGLOBINURIA with pink plasma and crashed haptoglobin, OR MYOGLOBINURIA with crystal-clear plasma and massive C K! Trap Five: the protein pad sees albumin only, missing Bence Jones light chains while alkaline p H above eight causes false positives, and Enterococcus lacks nitrate reductase so nitrite stays negative!",
      },
      {
        id: "rftrp-t07",
        speaker: "Dr. Maya",
        chapterIndex: 0,
        text: "Clear Traps Six and Seven: milky lipemic serum reads Sodium one hundred twenty four on the main analyzer, and an old recall asks for C K M B or American Friedewald. Give the Canadian fixes!",
      },
      {
        id: "rftrp-t08",
        speaker: "Sam",
        chapterIndex: 0,
        text: "Trap Six: severe lipemia or myeloma hyperproteinemia causes pseudohyponatremia on INDIRECT I S E via water displacement; fix it with DIRECT I S E! Trap Seven: high-sensitivity troponin replaces obsolete C K M B and L D, Canadian Osmolality adds two Sodium plus Glucose plus Urea with zero divisors, and Friedewald divides Triglycerides by two point two only below four point five!",
      },
      // CHAPTER 1: Traps 8-14: Hematology & Hemostasis Decoys (Turns 09-16)
      {
        id: "rftrp-t09",
        speaker: "Dr. Maya",
        chapterIndex: 1,
        text: "Chapter Two: Traps Eight through Fourteen in Hematology and Hemostasis! Trap Eight is a huge twenty twenty six W H O patch: a patient has LOW white cells, twelve percent bilobed hypergranular promyelocytes with Auer-rod bundles called faggot cells, and Fibrinogen zero point six. An old book demands twenty percent blasts. Your call?",
      },
      {
        id: "rftrp-t10",
        speaker: "Sam",
        chapterIndex: 1,
        text: "NEVER wait for twenty percent blasts or morning! Under W H O twenty twenty two genetics-first rules, defining fusions like P M L R A R A fifteen seventeen, eight twenty one, inversion sixteen, and N P M one diagnose A P L or A M L even BELOW twenty percent blasts! Suspected A P L with D I C is a STAT verbal critical call so the doctor starts empiric A T R A immediately before F I S H or P C R returns!",
      },
      {
        id: "rftrp-t11",
        speaker: "Dr. Maya",
        chapterIndex: 1,
        text: "Rapid fire Traps Nine, Ten, and Eleven: platelet count thirty two with zero bleeding, impossible M C H C three hundred ninety five, and an elderly C L L smear full of crushed smudge cells!",
      },
      {
        id: "rftrp-t12",
        speaker: "Sam",
        chapterIndex: 1,
        text: "Trap Nine: check the smear for E D T A platelet clumps or satellitism, redraw in light-blue Sodium Citrate, and multiply platelets by one point one! Trap Ten: M C H C above three hundred sixty five screams cold agglutinins, warm at thirty seven degrees Celsius and rerun! Trap Eleven: add one drop of twenty two percent bovine albumin bubble wrap to four or five drops of blood to preserve C L L lymphocytes!",
      },
      {
        id: "rftrp-t13",
        speaker: "Dr. Maya",
        chapterIndex: 1,
        text: "Clear Hemostasis Traps Twelve, Thirteen, and Fourteen: how do apixaban, rivaroxaban, and dabigatran sabotage coagulation testing, what is the Lupus Anticoagulant clinical paradox, and why do short-draw blue tubes fail?",
      },
      {
        id: "rftrp-t14",
        speaker: "Sam",
        chapterIndex: 1,
        text: "Trap Twelve: D O A C drugs prolong P T and a P T T and cause FALSE-POSITIVE Lupus Anticoagulant screens and skewed factor assays, so verify drug history and use chromogenic anti-Ten-a or thrombin time! Trap Thirteen: Lupus Anticoagulant prolongs a P T T in vitro without correcting on one-to-one mixing, yet causes THROMBOSIS and recurrent miscarriage in vivo, NOT bleeding!",
      },
      {
        id: "rftrp-t15",
        speaker: "Dr. Maya",
        chapterIndex: 1,
        text: "That Lupus paradox catches half the room every sitting: prolonged clotting time in the glass tube, dangerous clots inside the patient! Now wrap up Hemostasis with Trap Fourteen on short-draw citrate tubes and severe polycythemia!",
      },
      {
        id: "rftrp-t16",
        speaker: "Sam",
        chapterIndex: 1,
        text: "An underfilled light-blue citrate tube or polycythemia with Hematocrit above zero point five five litres per litre leaves excess liquid citrate binding too much Calcium, falsely PROLONGING P T and a P T T! Reject short draws and adjust citrate downward above zero point five five!",
      },
      // CHAPTER 2: Traps 15-20: Transfusion Medicine & 2026 CSA Z902 Decoys (Turns 17-24)
      {
        id: "rftrp-t17",
        speaker: "Dr. Maya",
        chapterIndex: 2,
        text: "Chapter Three: Traps Fifteen through Twenty in Transfusion Medicine! Trap Fifteen: a Multiple Myeloma patient on Daratumumab or Isatuximab shows panreactivity at A H G with a NEGATIVE autocontrol! How do we clear it, and what red cell rule applies afterward?",
      },
      {
        id: "rftrp-t18",
        speaker: "Sam",
        chapterIndex: 2,
        text: "Anti-C D thirty eight drugs bind C D thirty eight on reagent cells while patient cells shed it! Treat panel cells with zero point two molar D T T to denature C D thirty eight and clear the fog. Huge safety trap: D T T ALSO destroys Kell antigens on panel cells, so unless proven Kell-positive pre-therapy, Canada mandates issuing KELL-NEGATIVE red cells!",
      },
      {
        id: "rftrp-t19",
        speaker: "Dr. Maya",
        chapterIndex: 2,
        text: "Clear Traps Sixteen and Seventeen: why is Kidd the ninja of delayed hemolytic transfusion reactions, and what is our homozygous dosage rule-out chant?",
      },
      {
        id: "rftrp-t20",
        speaker: "Sam",
        chapterIndex: 2,
        text: "Trap Sixteen: Kidd anti-J k a and anti-J k b fade below detection, then surge five to ten days post transfusion causing Delayed Hemolytic Transfusion Reaction with falling hemoglobin, rising bilirubin, and mixed-field positive D A T! Honor historical clinically significant antibodies FOR LIFE! Trap Seventeen: Kidds Must Eat Rh plus Duffy! Never cross out heterozygous antigens on zero cells for Rh C, c, E, e, Kidd, Duffy, or M N S!",
      },
      {
        id: "rftrp-t21",
        speaker: "Dr. Maya",
        chapterIndex: 2,
        text: "Knock out Traps Eighteen, Nineteen, and Twenty: a Group O forward type reacts four-plus with every Group O screening cell; an old recall quotes US timelines; and trauma needs uncrossmatched blood for a sixty-year-old male!",
      },
      {
        id: "rftrp-t22",
        speaker: "Sam",
        chapterIndex: 2,
        text: "Trap Eighteen: Bombay phenotype, h h, makes potent anti-H reacting with all Group O cells; only another Bombay donor from Canadian Blood Services Rare Blood is compatible! Trap Nineteen: under C S A Z nine oh two, irradiated red cells expire fourteen days post irradiation or twenty eight days from collection whichever comes first, specimens last ninety six hours, and C B S seven-day pathogen-reduced platelets need NO extra irradiation!",
      },
      {
        id: "rftrp-t23",
        speaker: "Dr. Maya",
        chapterIndex: 2,
        text: "And wrap Transfusion Medicine with Trap Twenty, combining zero-tolerance Wrong Blood in Tube clerical safety with Canada's smart emergency Group O-negative conservation policy!",
      },
      {
        id: "rftrp-t24",
        speaker: "Sam",
        chapterIndex: 2,
        text: "NEVER relabel a Wrong Blood in Tube, always reject and redraw! In emergency uncrossmatched release, reserve Group O Rh-negative Kell-negative red cells for females aged forty five or younger and pediatrics, while issuing Group O Rh-POSITIVE to males and females over forty five!",
      },
      // CHAPTER 3: Traps 21-25: Microbiology & Prometric No-Backtrack Strategy (Turns 25-32)
      {
        id: "rftrp-t25",
        speaker: "Dr. Maya",
        chapterIndex: 3,
        text: "Final chapter, Traps Twenty One through Twenty Five! Trap Twenty One: which two famous Microbiology pairs can M A L D I T O F NOT separate cleanly, and when is M A L D I T O F strictly banned?",
      },
      {
        id: "rftrp-t26",
        speaker: "Sam",
        chapterIndex: 3,
        text: "M A L D I T O F cannot cleanly separate E coli from Shigella, so verify lactose, motility, indole, and serology, nor Strep pneumoniae from the Strep mitis group, so confirm with optochin or bile solubility! And NEVER run suspect Risk Group Three agents like Brucella, Francisella, or Anthrax on an open-bench M A L D I T O F!",
      },
      {
        id: "rftrp-t27",
        speaker: "Dr. Maya",
        chapterIndex: 3,
        text: "Burst through Traps Twenty Two, Twenty Three, and Twenty Four: twenty twenty six taxonomy updates, M R S A plus inducible clindamycin D-test, and blood, urine, and Haemophilus traps!",
      },
      {
        id: "rftrp-t28",
        speaker: "Sam",
        chapterIndex: 3,
        text: "Trap Twenty Two: Clostridioides difficile, order Enterobacterales, Klebsiella aerogenes, Cutibacterium acnes, and Geobacillus stearothermophilus! Trap Twenty Three: detect mec-A M R S A with CEFOXITIN, and a flattened D-zone next to erythromycin means report clindamycin RESISTANT! Trap Twenty Four: Staph epidermidis in one of two blood culture sets signals skin contamination, urine unrefrigerated over two hours overgrows, and Haemophilus X and V strips suffer carryover so verify with delta A L A porphyrin!",
      },
      {
        id: "rftrp-t29",
        speaker: "Dr. Maya",
        chapterIndex: 3,
        text: "Trap Twenty Five, your exam-day mindset! Prometric C A M L P R runs about sixty questions in sixty minutes per field, sixty percent theory and forty percent bench, safety, and quality, ONE question at a time with ZERO BACKTRACKING! How do we beat No-Backtrack nerves?",
      },
      {
        id: "rftrp-t30",
        speaker: "Sam",
        chapterIndex: 3,
        text: "Treat every question like a bowling frame: once submitted, that frame is closed and your only job is throwing a clean strike on the next lane! Give us the sixty-second three-step attack!",
      },
      {
        id: "rftrp-t31",
        speaker: "Dr. Maya",
        chapterIndex: 3,
        text: "First fifteen seconds: read the LAST sentence first, then scan Canadian S I units, age, and safety red flags like R G three, A P L, or W B I T. Next thirty seconds: kill two obvious decoys like US units, W H M I S nineteen eighty eight, or wait-until-morning answers. Final fifteen seconds: pick the safest Canadian option, submit at sixty seconds, exhale once, and reset completely blank!",
      },
      {
        id: "rftrp-t32",
        speaker: "Sam",
        chapterIndex: 3,
        text: "Twenty five exam traps neutralized and all four core Canadian disciplines unified! Every commute replay turns these modern Canadian patches into instant reflex. You have put in the midnight study hours, you own the analogies and decision trees, and you are walking into Prometric calm, sharp, and ready to pass!",
      },
    ],
    flashcards: [
      {
        prompt: "Trap #1–2: EDTA Contamination vs. Hemolysis vs. Delayed Separation",
        answer: "EDTA: K⁺ ↑↑, Ca²⁺ ↓↓, Mg²⁺/ALP ↓↓. Hemolysis: K⁺, LD, AST, Mg²⁺, PO₄ ↑ (pink serum). Unspun delay: Glucose drops ~5–7%/hr (glycolysis) & K⁺ leaks.",
        trap: "Never report critical hyperkalemia or hypocalcemia without checking draw order, sample color, and calcium/ALP pairing.",
      },
      {
        prompt: "Trap #3–4: Vitamin C 4-Pad Jammer & Smooth Dipstick Blood (0 RBCs)",
        answer: "Vitamin C → false-negative Blood, Glucose, Bilirubin & Nitrite. Smooth blood + 0 RBCs: pink plasma + ↓↓ haptoglobin = Hemoglobinuria; clear plasma + ↑↑ CK = Myoglobinuria.",
        trap: "Dilute/alkaline urine also lyses RBCs into ghost cells — inspect SG, pH, plasma color, CK, and the ascorbic acid pad.",
      },
      {
        prompt: "Trap #5–7: Bence Jones Protein, Indirect ISE & Canadian SI/hs-cTn",
        answer: "Dipstick misses light chains (needs SSA/SPEP/IFE); alkaline pH > 8 = false+ protein; Enterococcus = nitrite−. Lipemia/myeloma → indirect ISE pseudohyponatremia (fix: Direct ISE). hs-cTn replaces CK-MB/LD.",
        trap: "Never use US Friedewald (TG ÷ 5) or US Osmolality divisors on CAMLPR — use Canadian TG ÷ 2.2 (< 4.5 mmol/L) and 2(Na) + Glu + Urea.",
      },
      {
        prompt: "Trap #8: WHO 2022 APL < 20% Blasts & STAT ATRA Escalation",
        answer: "PML::RARA t(15;17) (and t(8;21), inv(16), NPM1) diagnoses APL/AML even < 20% blasts! Hypergranular promyelocytes + faggot cells + DIC → STAT verbal MD call for immediate empiric ATRA.",
        trap: "APL frequently presents with a LOW or normal WBC — waiting for morning or FISH/PCR risks fatal intracranial DIC hemorrhage!",
      },
      {
        prompt: "Trap #9–11: EDTA Clumping, Cold Agglutinins & CLL Smudge Cells",
        answer: "EDTA PLT clumps/satellitism → Sodium Citrate redraw × 1.1. Cold agglutinin (MCHC > 365 g/L) → warm 37°C 15–30 min & rerun. CLL smudge cells → 1 drop 22% bovine albumin + 4–5 drops blood.",
        trap: "Never release an MCHC > 365 g/L or critical thrombocytopenia without checking the peripheral smear first.",
      },
      {
        prompt: "Trap #12–14: DOAC Coag Interference, Lupus Paradox & Short-Draw Citrate",
        answer: "DOACs prolong PT/aPTT and cause FALSE-POSITIVE Lupus Anticoagulant. Lupus prolongs aPTT in vitro (no mix correction) but causes THROMBOSIS in vivo. Short-draw blue tube or Hct > 0.55 L/L falsely prolongs PT/aPTT.",
        trap: "Check anti-Xa/TT and med list before diagnosing Lupus Anticoagulant; adjust citrate downward when Hct > 0.55 L/L.",
      },
      {
        prompt: "Trap #15: Daratumumab / Isatuximab (Anti-CD38) DTT + K-Negative Rule",
        answer: "Panreactive IAT at AHG + NEGATIVE autocontrol in Multiple Myeloma → treat panel RBCs with 0.2M DTT to denature CD38. Because DTT destroys Kell, issue K-negative RBCs unless known K+ pre-therapy!",
        trap: "Always perform baseline extended phenotyping/genotyping BEFORE the patient's very first anti-CD38 dose.",
      },
      {
        prompt: "Trap #16–20: Kidd DHTR, Dosage, Bombay (Oh), CSA Z902 & O-Pos Conservation",
        answer: "Kidd (Jkᵃ/Jkᵇ) fades → DHTR (MF DAT+); honor historical Abs for life! Homozygous rule-out only: Rh C/c/E/e, Kidd, Duffy, MNS. Bombay reacts with all O cells. O-pos emergency RBCs for males & females > 45 yrs.",
        trap: "Never relabel WBIT, and always apply Canada's 14d post-irradiation / 28d from collection RBC rule & 96-hour specimen validity.",
      },
      {
        prompt: "Trap #21–24: MALDI-TOF MisIDs, 2026 Taxonomy & MRSA / D-Test",
        answer: "MALDI-TOF confuses E. coli/Shigella & S. pneumoniae/S. mitis; NEVER run suspect RG3! 2026 names: Clostridioides, Enterobacterales, K. aerogenes, C. acnes, G. stearothermophilus. Cefoxitin detects mecA MRSA; D-zone = Clindamycin R.",
        trap: "1/2 blood culture sets growing S. epidermidis = likely skin contaminant; urine > 2h unrefrigerated = overgrowth; Haemophilus X/V carryover → verify with ALA.",
      },
      {
        prompt: "Trap #25: Authentic Prometric CAMLPR 60-Min No-Backtrack Protocol",
        answer: "60 Qs / 60 min per discipline (~60% theory, ~40% bench/safety/QA), 1 question at a time, ZERO backtracking. 15s last sentence + SI/safety scan → 30s cut 2 decoys → 15s commit & reset clean!",
        trap: "Spending 3 minutes agonizing over 1 tough item steals time from 3 easy ones — commit cleanly at 60s and never carry mental baggage forward.",
      },
    ],
  },
];
