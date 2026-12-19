import type { StudyModule } from "@/types/portal";

export const CC5_MODULE: StudyModule = {
  id: "cc-5",
  code: "CC-5",
  discipline: "chemistry",
  order: 5,
  title: "Carbohydrates, Diabetes Canada (SI), Lipids, Cardiac Biomarkers & Proteins",
  subtitle:
    "Diabetes Canada SI diagnostic cutoffs, HbA1c pitfalls, hexokinase vs. glucose oxidase, CCS non-fasting lipids & Friedewald SI math, hs-Troponin AMI kinetics, BNP, and total protein/albumin methods.",
  status: "ready",
  releasePhase: 4,
  estimatedMinutes: 95,
  dacumDomains: ["EI", "PT", "RC"],
  dacumSummary:
    "Covers CAMLPR Clinical Chemistry DACUM Evaluation and Interpretation (EI-1, EI-2, EI-4, EI-6), Preparation and Testing (PT-1, PT-4, PT-7, PT-9), and Reporting and Communication (RC-1, RC-2, RC-3, RC-5): Diabetes Canada SI diagnostic and prediabetes cutoffs, two-step gestational diabetes screening, DKA vs. HHS and β-hydroxybutyrate vs. nitroprusside ketone traps, hypoglycemia and C-peptide workup, HbA1c RBC-lifespan pitfalls and fructosamine backup, hexokinase reference method vs. glucose oxidase interferences, lipoprotein classes and 4°C chylomicron cream layer, CCS 2026 non-fasting lipids and Canadian SI Friedewald math (TG ÷ 2.2, invalid if TG ≥4.5 mmol/L, Non-HDL-C, ApoB, Lp(a)), high-sensitivity cardiac troponin (hs-cTnI/T) kinetics and 0h/1h–3h serial delta replacing obsolete CK-MB/LD, hemolysis and biotin assay traps, BNP vs. NT-proBNP heart failure triage, Biuret total protein, BCG/BCP albumin, prealbumin, acute-phase reactants, and serum protein electrophoresis (SPEP) with IFE referral.",
  audioUrl: "/audio/cc-5.mp3",
  audioDurationSec: 1410,
  podcastChapters: [
    {
      index: 0,
      title: "Fuel Delivery Gauge: Diabetes Canada SI, GDM, DKA/HHS, HbA1c & Glucose Methods",
      startSec: 0,
      analogyId: "cc5-a1",
      treeId: "cc5-tree-1",
      summary:
        "Diabetes Canada SI cutoffs (FPG ≥7.0, 2h OGTT ≥11.1, HbA1c ≥6.5%, prediabetes), 2-step GDM (50g/75g), DKA vs. HHS and β-hydroxybutyrate, HbA1c RBC-lifespan pitfalls, glycolysis, and hexokinase vs. glucose oxidase.",
    },
    {
      index: 1,
      title: "Highway Freight Trucks: Lipoproteins, CCS Non-Fasting Lipids & Friedewald SI",
      startSec: 260,
      analogyId: "cc5-a2",
      treeId: "cc5-tree-2",
      summary:
        "Chylomicrons (creamy 4°C top layer, ApoB-48), VLDL, LDL, HDL, Lp(a), CCS 2026 non-fasting default, Canadian SI Friedewald LDL = TC − HDL − (TG ÷ 2.2) invalid if TG ≥4.5 mmol/L, Non-HDL-C, and ApoB.",
    },
    {
      index: 2,
      title: "Heart-Wall Plumbing Alarm: hs-Troponin AMI Kinetics, Serial Delta & BNP",
      startSec: 560,
      analogyId: "cc5-a3",
      treeId: "cc5-tree-2",
      summary:
        "hs-cTnI/T 1–3h rise, 12–24h peak, 7–10d elevation, serial 0h/1h–3h delta vs. flat CKD injury replacing CK-MB/LD, hemolysis/biotin false-low traps, BNP vs. NT-proBNP (sacubitril/valsartan trap), and hs-CRP.",
    },
    {
      index: 3,
      title: "Building Blocks & Transport Taxis: Biuret, BCG/BCP, Prealbumin, APRs & SPEP",
      startSec: 860,
      analogyId: "cc5-a3",
      treeId: "cc5-tree-1",
      summary:
        "Total protein Biuret (alkaline Cu²⁺, 540 nm) vs. Kjeldahl, plasma vs. serum fibrinogen, BCG vs. BCP albumin traps, prealbumin, positive/negative acute-phase reactants, and SPEP pH 8.6 patterns plus IFE reflex.",
    },
    {
      index: 4,
      title: "Oral Rapid-Fire Drill: 5 Diabetes, Lipid, Troponin & Protein Sprints",
      startSec: 1140,
      analogyId: "cc5-a1",
      treeId: "cc5-tree-2",
      summary:
        "Sam sprints through five high-yield CAMLPR Canadian SI bench cases spanning Diabetes Canada cutoffs, HbA1c pitfalls, Friedewald SI math, hs-Troponin delta and biotin traps, and SPEP M-spike reflex.",
    },
  ],
  podcastTranscript: [
    // === CHAPTER 0: Fuel Delivery Gauge: Diabetes Canada SI, GDM, DKA/HHS, HbA1c & Glucose Methods (Turns 1-12) ===
    {
      id: "cc5-t1",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Welcome back to Clinical Chemistry Module Five! Today we conquer four exam pillars: Carbohydrates and Diabetes Canada S I diagnostics, Lipids and Canadian Cardiovascular Society guidelines, High-Sensitivity Cardiac Biomarkers, and Plasma Proteins with Electrophoresis.",
    },
    {
      id: "cc5-t2",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Pure core hospital chemistry, Maya! I still mix up Canadian diabetes cutoffs with American milligrams per deciliter, and Friedewald math trips me up. What is our first analogy?",
    },
    {
      id: "cc5-t3",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Picture carbohydrate homeostasis as your car Fuel Delivery Gauge! Glucose is high-octane gasoline cruising through the bloodstream. Insulin from pancreatic beta cells is the fuel nozzle key unlocking muscle and fat cell doors so glucose moves inside and drops plasma levels. Meanwhile, glucagon from alpha cells, epinephrine, cortisol, and growth hormone act as emergency reserve generators breaking down liver glycogen and driving gluconeogenesis to raise blood glucose whenever the tank drops too low!",
    },
    {
      id: "cc5-t4",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Insulin unlocks fuel doors to drop glucose, and counter-regulatory hormones raise it back up! Lock in the exact Diabetes Canada S I diagnostic cutoffs!",
    },
    {
      id: "cc5-t5",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Memorize four Canadian S I thresholds for non-pregnant adults! Fasting Plasma Glucose, after an eight-hour fast, at or above SEVEN POINT ZERO millimoles per liter. Two-hour seventy-five gram Oral Glucose Tolerance Test at or above ELEVEN POINT ONE. Random plasma glucose at or above ELEVEN POINT ONE with classic symptoms like polyuria and polydipsia. And Hemoglobin A one c at or above SIX POINT FIVE percent!",
    },
    {
      id: "cc5-t6",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Seven point zero fasting, eleven point one two-hour or symptomatic random, and six point five percent H b A one c! Wait, are Canadian prediabetes numbers different from American textbooks?",
    },
    {
      id: "cc5-t7",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Sharp catch! Diabetes Canada sets Impaired Fasting Glucose at SIX POINT ONE to SIX POINT NINE millimoles per liter, Impaired Glucose Tolerance at SEVEN POINT EIGHT to ELEVEN POINT ZERO, and prediabetes H b A one c at SIX POINT ZERO to SIX POINT FOUR percent! American guidelines start lower at five point six and five point seven, so stick strictly to Diabetes Canada, and confirm asymptomatic diagnoses on another day!",
    },
    {
      id: "cc5-t8",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Six point one fasting and six point zero percent A one c for Canadian prediabetes! How does Gestational Diabetes screening run at twenty-four to twenty-eight weeks?",
    },
    {
      id: "cc5-t9",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Diabetes Canada prefers the Two-Step pathway and NEVER uses H b A one c for gestational diabetes! Step One is a non-fasting fifty-gram Glucose Challenge Test at one hour: under seven point eight is normal; eleven point one or higher confirms gestational diabetes immediately; seven point eight to eleven point zero reflexes to Step Two, a fasting seventy-five gram O G T T, where ANY SINGLE value hitting fasting five point three, one-hour ten point six, or two-hour nine point zero confirms gestational diabetes!",
    },
    {
      id: "cc5-t10",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Fifty-gram screen first, then seventy-five gram O G T T cutoffs five point three, ten point six, and nine point zero! Now contrast D K A, H H S, and critical hypoglycemia!",
    },
    {
      id: "cc5-t11",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "In D K A, classic in Type One diabetes, absent insulin triggers uncontrolled lipolysis and ketoacid buildup, driving High Anion Gap Metabolic Acidosis with arterial p H under seven point three zero, low bicarbonate, and high blood beta-hydroxybutyrate. Huge trap: urine nitroprusside strips detect ONLY acetoacetate and acetone, NOT beta-hydroxybutyrate, so quantitative blood beta-hydroxybutyrate wins! In H H S, classic in older Type Two patients with residual insulin blocking ketosis, glucose skyrockets at or above thirty-three point three with osmolality at or above three hundred twenty millimoles per kilogram and minimal ketones! For critical hypoglycemia below two point five with Whipple's triad, verify prompt centrifugation first, phone immediate read-back, and check C-peptide: HIGH in endogenous insulinoma, UNDETECTABLE in surreptitious exogenous insulin!",
    },
    {
      id: "cc5-t12",
      speaker: "Sam",
      chapterIndex: 0,
      text: "C-peptide splits insulinoma from exogenous insulin! Before lipids, hit our three glucose bench traps: H b A one c pitfalls, glycolysis tubes, and hexokinase versus glucose oxidase!",
    },
    // === CHAPTER 1: Highway Freight Trucks: Lipoproteins, CCS Non-Fasting Lipids & Friedewald SI (Turns 13-24) ===
    {
      id: "cc5-t13",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Picture H b A one c as a ninety-day trip odometer: glucose binds the N-terminal valine of hemoglobin beta chains across a one-hundred-twenty-day red cell life, averaging two to three months of sugar. Shortened red cell survival, like hemolysis, blood loss, or transfusion, causes FALSELY LOW H b A one c; prolonged survival in iron or B-twelve deficiency causes FALSELY HIGH H b A one c! When unreliable, switch to serum FRUCTOSAMINE for two to three weeks of glycated albumin! Pre-analytically, unspun whole blood drops five to seven percent glucose hourly; sodium fluoride blocks enolase slowly over one to four hours, so spin gel tubes within thirty minutes!",
    },
    {
      id: "cc5-t14",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Short red cell life drops A one c, pivot to fructosamine, and spin fast! Why is hexokinase the glucose reference method over glucose oxidase?",
    },
    {
      id: "cc5-t15",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "HEXOKINASE is our gold-standard reference method: hexokinase phosphorylates glucose using A T P and magnesium, then G six P D oxidizes glucose-six-phosphate while generating N A D P H, measured cleanly as rising ultraviolet absorbance at three hundred forty nanometers! GLUCOSE OXIDASE reacts specifically with beta-D-glucose to produce hydrogen peroxide, yet its coupled peroxidase Trinder chromogen suffers FALSE-LOW interference from strong reducing agents like mega-dose Vitamin C, uric acid, glutathione, and bilirubin! Also remember point-of-care glucose oxidase strips can err in severe hypoxia, and lock in this newborn recall: galactosemia produces a NEGATIVE glucose oxidase urine dipstick paired with a POSITIVE copper-reduction Clinitest!",
    },
    {
      id: "cc5-t16",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Hexokinase at three hundred forty nanometers wins for specificity, while glucose oxidase peroxidase drops with Vitamin C! Now roll onto the highway for Lipids!",
    },
    {
      id: "cc5-t17",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Because oil and water never mix, plasma packs lipids inside protein-wrapped Highway Freight Trucks called lipoproteins! Remember the density seesaw: MORE triglyceride cargo means BIGGER and LIGHTER; MORE protein shell means SMALLER and DENSER! Meet all four main trucks from lightest to heaviest!",
    },
    {
      id: "cc5-t18",
      speaker: "Sam",
      chapterIndex: 1,
      text: "More triglycerides means big and buoyant; more protein means compact and dense! Start with the biggest dietary freight liner!",
    },
    {
      id: "cc5-t19",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "First are CHYLOMICRONS: giant, ultra-light intestinal tankers carrying nearly ninety percent exogenous dietary triglycerides, tagged with Apo B forty-eight plus Apo C two to activate lipoprotein lipase! They stay at the ORIGIN on electrophoresis, and at four degrees Celsius overnight they float straight to the top as a thick CREAMY LAYER over clear infranatant! Second is V L D L, wearing Apo B one hundred, hauling liver-made endogenous triglycerides in the pre-beta band and clouding the entire plasma column uniformly with no floating cream cap!",
    },
    {
      id: "cc5-t20",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Chylomicrons wear Apo B forty-eight and float a cream cap at four degrees; V L D L wears Apo B one hundred and clouds the whole tube! Now contrast L D L, H D L, and Lipoprotein little a!",
    },
    {
      id: "cc5-t21",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Third is L D L, carrying a single atherogenic Apo B one hundred badge in the beta band: the main cholesterol delivery truck depositing plaque inside arterial walls while leaving plasma visually clear! Fourth is H D L, the smallest, densest recycling truck wearing Apo A one in the alpha band to activate L C A T and haul excess cholesterol back to the liver in reverse cholesterol transport! And know Lipoprotein little a, an L D L particle covalently linked to plasminogen-like Apo little a that drives both plaque and thrombosis: Canadian Cardiovascular Society guidelines recommend testing it ONCE in every adult's lifetime!",
    },
    {
      id: "cc5-t22",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Love that once-in-a-lifetime Lipoprotein little a rule! Now hit the huge twenty twenty-six Canada Update on non-fasting lipids and Canadian S I Friedewald L D L math!",
    },
    {
      id: "cc5-t23",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Under modern Canadian Cardiovascular Society guidelines, NON-FASTING lipid screening is the routine Canadian default because total cholesterol, H D L, Non-H D L, and Apo B barely shift after meals! Reserve fasting draws for triglycerides above FOUR POINT FIVE millimoles per liter! Now lock in Canadian S I Friedewald: L D L equals Total Cholesterol minus H D L minus Triglycerides DIVIDED BY TWO POINT TWO! Never divide Canadian S I triglycerides by American factor five!",
    },
    {
      id: "cc5-t24",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Total Cholesterol minus H D L minus Triglycerides divided by TWO POINT TWO! What happens the instant triglycerides hit FOUR POINT FIVE millimoles per liter?",
    },
    // === CHAPTER 2: Heart-Wall Plumbing Alarm: hs-Troponin AMI Kinetics, Serial Delta & BNP (Turns 25-36) ===
    {
      id: "cc5-t25",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Hit the brakes! At triglycerides FOUR POINT FIVE millimoles per liter or higher, or with chylomicrons or Type Three dysbetalipoproteinemia, Friedewald falsely UNDERESTIMATES L D L! Suppress calculated L D L, report NON-H D L CHOLESTEROL, simply Total Cholesterol minus H D L, or Apo B or direct L D L, and advise a fasting repeat! Flag triglycerides over TEN millimoles per liter for acute pancreatitis risk, and remember enzymatic triglyceride assays need glycerol blanking so endogenous free glycerol does not falsely boost results!",
    },
    {
      id: "cc5-t26",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Friedewald stops at four point five, Non-H D L and Apo B stay rock-solid non-fasting, and triglycerides over ten warn of pancreatitis! Now wire our Heart-Wall Plumbing Alarm!",
    },
    {
      id: "cc5-t27",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Picture heart muscle cells as pressurized bathroom tiles around coronary pipes! Inside those fibers sits the Troponin complex: Troponin C binds calcium, Troponin I inhibits actin-myosin sliding, and Troponin T binds tropomyosin. Cardiac isoforms c T n I and c T n T are virtually one hundred percent cardiac-specific! When coronary ischemia cracks heart tiles, high-sensitivity cardiac troponin leaks into blood, tripping our Heart-Wall Plumbing Alarm!",
    },
    {
      id: "cc5-t28",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Give me the exact high-sensitivity troponin kinetic clock and the Canadian twenty twenty-six reporting rules!",
    },
    {
      id: "cc5-t29",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "High-sensitivity cardiac troponin rises rapidly within ONE TO THREE HOURS of myocardial injury, peaks around TWELVE TO TWENTY-FOUR HOURS, and stays elevated for SEVEN TO TEN DAYS! Across twenty twenty-six Canadian laboratories, we report whole-number NANOGRAMS PER LITER instead of decimal nanograms per milliliter to prevent dangerous decimal reading errors, interpreted against SEX-SPECIFIC ninety-ninth percentile upper reference limits, where female thresholds sit significantly lower than male thresholds!",
    },
    {
      id: "cc5-t30",
      speaker: "Sam",
      chapterIndex: 2,
      text: "One to three hour rise, twelve to twenty-four peak, seven to ten days elevated, whole-number nanograms per liter! Why is the serial zero-hour to one-or-three-hour delta critical?",
    },
    {
      id: "cc5-t31",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Because ONE elevated troponin alone never automatically proves an acute heart attack! Under the Fourth Universal Definition of Myocardial Infarction, acute M I requires at least one troponin above the sex-specific ninety-ninth percentile PLUS a significant acute RISE OR FALL delta across serial zero-hour and one-to-three-hour draws, paired with ischemic symptoms or E C G changes! By contrast, a Stage Four chronic kidney disease patient sitting flat at forty-six then forty-eight nanograms per liter with less than twenty percent change shows CHRONIC stable myocardial injury, NOT acute coronary plaque rupture!",
    },
    {
      id: "cc5-t32",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Rising or falling delta equals acute injury; flat plateau in kidney disease equals chronic injury! And what happened to C K M B, myoglobin, and L D isoenzymes?",
    },
    {
      id: "cc5-t33",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Huge twenty twenty-six Canada Update! Under Choosing Wisely Canada, C K M B, total C K, myoglobin, and L D isoenzymes are OBSOLETE for routine acute M I workups because high-sensitivity troponin beats them in speed and specificity! Still recognize legacy trivia: myoglobin rises fast in one to three hours with zero cardiac specificity, C K M B rises in four to six hours and clears in two to three days, and L D one over L D two was the historic late flip. Now guard two deadly troponin traps!",
    },
    {
      id: "cc5-t34",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Deadly traps that could hide a real heart attack? Tell me both!",
    },
    {
      id: "cc5-t35",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Trap One is HEMOLYSIS: red cell proteases degrade cardiac Troponin T, causing a FALSELY LOW high-sensitivity Troponin T! Reject grossly hemolyzed Troponin T samples immediately! Trap Two is HIGH-DOSE BIOTIN, Vitamin B seven supplements: excess biotin floods streptavidin-biotin sandwich immunoassays causing a FALSELY LOW troponin, risking a missed heart attack! Conversely, fibrin microclots, heterophile antibodies, or macrotroponin cause false positives. Now check our ventricular stretch alarm: B N P and N T pro B N P!",
    },
    {
      id: "cc5-t36",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Hemolysis and high-dose biotin cause falsely LOW troponin T! How do B N P and N T pro B N P separate heart failure from lung disease in a dyspneic patient?",
    },
    // === CHAPTER 3: Building Blocks & Transport Taxis: Biuret, BCG/BCP, Prealbumin, APRs & SPEP (Turns 37-48) ===
    {
      id: "cc5-t37",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Stretched, fluid-overloaded cardiac ventricles cleave pro B N P one-to-one into active hormone B N P, with a short twenty-minute half-life, and inactive fragment N T pro B N P, with a longer one-to-two-hour half-life and greater renal clearance. Both carry superb NEGATIVE predictive value to RULE OUT acute congestive heart failure in breathless emergency patients! Two bench traps: active B N P requires a plastic lavender E D T A tube because glass and serum rapidly degrade it; and sacubitril-valsartan, Entresto, blocks neprilysin breakdown of active B N P, causing FALSELY HIGH B N P while N T pro B N P stays completely accurate! Also recall high-sensitivity C R P cardiovascular risk: under one milligram per liter low, one to three average, over three high, and over ten acute systemic infection!",
    },
    {
      id: "cc5-t38",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Entresto falsely lifts B N P so track N T pro B N P instead! Now shift to our fourth pillar: Plasma Proteins as Building Blocks and Transport Taxis!",
    },
    {
      id: "cc5-t39",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Plasma proteins are the body's structural bricks, oncotic sponges, immune guards, and transport taxis! Normal Canadian S I Total Protein runs SIXTY TO EIGHTY grams per liter, measured routinely by the BIURET reaction: in alkaline solution, CUPRIC copper two-plus ions bind AT LEAST TWO PEPTIDE BONDS in tripeptides or larger proteins to form a violet complex read at five hundred forty nanometers! Biuret ignores free amino acids and dipeptides!",
    },
    {
      id: "cc5-t40",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Biuret equals alkaline cupric ions plus two or more peptide bonds turning violet at five hundred forty nanometers! Where do Kjeldahl, refractometry, and plasma versus serum fit?",
    },
    {
      id: "cc5-t41",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "KJELDAHL is the classic reference method multiplying measured nitrogen by six point two five, while refractometry suffers false elevation from lipemia, bilirubin, or high glucose. Catch two pre-analytical traps: PLASMA total protein runs THREE TO FIVE GRAMS PER LITER HIGHER than serum because plasma retains fibrinogen, and prolonged tourniquet stasis falsely concentrates proteins upward!",
    },
    {
      id: "cc5-t42",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Plasma beats serum by three to five grams per liter from fibrinogen! Now climb inside our star transport taxi: Albumin!",
    },
    {
      id: "cc5-t43",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Synthesized solely by the liver with a twenty-day half-life, ALBUMIN normally runs THIRTY-FIVE TO FIFTY grams per liter, supplying over half of plasma protein and roughly eighty percent of plasma oncotic pressure so fluid stays inside blood vessels rather than leaking out as pitting edema! Albumin also acts as our universal taxi ferrying unconjugated bilirubin, calcium, fatty acids, and acidic drugs. We measure it with two dye-binding methods carrying opposite flaws: Bromocresol Green, B C G, cross-reacts slowly with globulins and OVERESTIMATES low albumin below twenty-five grams per liter; Bromocresol Purple, B C P, is more specific yet UNDERESTIMATES albumin in hemodialysis renal failure patients as uremic toxins compete for binding!",
    },
    {
      id: "cc5-t44",
      speaker: "Sam",
      chapterIndex: 3,
      text: "B C G overestimates low albumin; B C P underestimates in hemodialysis! Now hit Prealbumin and Positive versus Negative Acute-Phase Reactants!",
    },
    {
      id: "cc5-t45",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "PREALBUMIN, or transthyretin, migrates ahead of albumin, carries thyroxine and retinol-binding protein, and has a tiny TWO-DAY half-life, making it our sharpest acute nutritional marker! Because it is a NEGATIVE Acute-Phase Reactant, pair it with C R P! Remember P A T R for Negative Acute-Phase Reactants that DROP in inflammation: Prealbumin, Albumin, Transferrin, which rises in iron deficiency yet falls in inflammation, and Retinol-Binding Protein!",
    },
    {
      id: "cc5-t46",
      speaker: "Sam",
      chapterIndex: 3,
      text: "P A T R drops in inflammation: Prealbumin, Albumin, Transferrin, Retinol-Binding Protein! Now name Positive Acute-Phase Reactants and their classic clinical paradoxes!",
    },
    {
      id: "cc5-t47",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Positive Acute-Phase Reactants surging in inflammation include C R P, jumping up to one-thousand-fold, alpha-one antitrypsin, haptoglobin, ceruloplasmin, fibrinogen, and ferritin! Lock in three exam classics: alpha-one antitrypsin deficiency drives early emphysema, cirrhosis, and a flat alpha-one band; HAPTOGLOBIN plunges near zero in intravascular hemolysis binding free hemoglobin; and CERULOPLASMIN plunges in Wilson disease causing copper overload and Kayser-Fleischer rings!",
    },
    {
      id: "cc5-t48",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Haptoglobin plunges in intravascular hemolysis, ceruloplasmin plunges in Wilson disease, and alpha-one antitrypsin deficiency flattens alpha-one! Finish strong with Serum Protein Electrophoresis!",
    },
    // === CHAPTER 4: Oral Rapid-Fire Drill: 5 Diabetes, Lipid, Troponin & Protein Sprints (Turns 49-60) ===
    {
      id: "cc5-t49",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "At alkaline p H eight point six, negatively charged serum proteins migrate toward the positive ANODE in five classic bands: tall sharp Albumin first, then alpha-one, alpha-two, beta, and broad gamma near the cathode! Memorize five patterns: a narrow church-spire M-SPIKE screams Multiple Myeloma needing reflex Immunofixation Electrophoresis and Serum Free Light Chains, AFTER confirming clotted SERUM because plasma fibrinogen makes a fake spike between beta and gamma! Broad, wide-based gamma elevation reflects polyclonal inflammation or autoimmune disease! Nephrotic Syndrome shows plummeting albumin with towering ALPHA-TWO macroglobulin! Cirrhosis shows low albumin with BETA-GAMMA BRIDGING from polyclonal I g A! Acute inflammation boosts alpha-one and alpha-two! Buckle up, Sam: five-question rapid-fire Canadian bench drill!",
    },
    {
      id: "cc5-t50",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Locked and loaded, Maya! Five Canadian S I sprints, no backtracking, start the clock!",
    },
    {
      id: "cc5-t51",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Question One, Diabetes Canada S I plus A one c trap! A patient with hereditary spherocytosis and active hemolysis has verified fasting plasma glucose ten point six millimoles per liter, yet H b A one c reads five point zero percent! Explain why and pick the best replacement!",
    },
    {
      id: "cc5-t52",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Fasting glucose ten point six blows past Diabetes Canada's seven point zero cutoff! Active hemolysis slashes red cell lifespan far below one hundred twenty days, yielding a FALSELY LOW H b A one c! Never dismiss that hyperglycemia: switch to serum FRUCTOSAMINE tracking two to three weeks of glycated albumin!",
    },
    {
      id: "cc5-t53",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Bullseye! Question Two, Canadian S I Friedewald! A non-fasting panel shows Total Cholesterol six point one zero, H D L one point one zero, and Triglycerides three point three zero millimoles per liter. Calculate L D L and Non-H D L, and say what changes if Triglycerides were six point six zero!",
    },
    {
      id: "cc5-t54",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Non-fasting is valid under Canadian Cardiovascular Society rules! Since three point three zero sits under four point five, divide by TWO POINT TWO: three point three zero divided by two point two equals one point five zero! Subtract from total cholesterol: six point one zero minus one point one zero minus one point five zero equals L D L THREE POINT FIVE ZERO, and Non-H D L is FIVE POINT ZERO ZERO! At six point six zero, Friedewald is INVALID at or above four point five, so suppress L D L, report Non-H D L or Apo B, and advise a fasting repeat!",
    },
    {
      id: "cc5-t55",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Two for two! Question Three, Heart-Wall Plumbing Alarm! An E D chest-pain patient jumps from zero-hour high-sensitivity troponin I eighteen to one hundred forty-two nanograms per liter at two hours, while a Stage Four kidney patient sits flat at forty-five then forty-seven. Classify both, and name two FALSE-LOW troponin T traps!",
    },
    {
      id: "cc5-t56",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Patient One's rising delta confirms acute myocardial injury or acute M I with zero need for obsolete C K M B or L D! Patient Two's flat plateau signals chronic myocardial injury from chronic kidney disease! And the two deadly FALSE-LOW troponin T traps are IN VITRO HEMOLYSIS degrading troponin T and HIGH-DOSE BIOTIN saturating streptavidin-biotin sandwich immunoassays!",
    },
    {
      id: "cc5-t57",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Three for three! Question Four! Why can urine nitroprusside ketone strips darken from one-plus to three-plus WHILE a D K A patient is recovering on insulin, and which heart-failure marker stays accurate on sacubitril-valsartan?",
    },
    {
      id: "cc5-t58",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Nitroprusside strips detect ONLY acetoacetate and acetone, missing beta-hydroxybutyrate! During D K A recovery, predominant beta-hydroxybutyrate converts back to acetoacetate, darkening urine strips even while true blood beta-hydroxybutyrate falls! And on neprilysin inhibitor sacubitril-valsartan, active B N P is falsely elevated, so monitor N T pro B N P instead!",
    },
    {
      id: "cc5-t59",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Final buzzer beater, Question Five! A protein electrophoresis tracing shows a sharp narrow spike sitting between beta and gamma with normal Total Protein seventy-two and Albumin forty-one grams per liter. What sample error must you rule out FIRST before referring for Immunofixation Electrophoresis?",
    },
    {
      id: "cc5-t60",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Rule out accidental PLASMA instead of SERUM! Plasma contains fibrinogen, raising Biuret total protein by three to five grams per liter and forging a crisp fake M-spike between beta and gamma! Once clotted serum is verified, a genuine monoclonal spike triggers reflex Immunofixation Electrophoresis and Serum Free Light Chains under CAMLPR R C five! From Diabetes Canada S I and hexokinase to Canadian Friedewald math, high-sensitivity troponin deltas, and Biuret plus S P E P, Module Five is completely locked in. Bring on the decision trees and mastery quiz!",
    },
  ],
  analogies: [
    {
      id: "cc5-a1",
      title: "Diabetes Canada SI Cutoffs, GDM, DKA vs. HHS, HbA1c Pitfalls & Glucose Methods",
      metaphorTitle: "The Fuel Delivery Gauge & 90-Day Trip Odometer",
      everydayParallel:
        "Think of blood glucose as high-octane gasoline measured on your car's Fuel Delivery Gauge: Insulin is the pump nozzle unlocking cellular fuel tanks to lower plasma glucose, while Glucagon, Epinephrine, Cortisol, and Growth Hormone are emergency reserve generators pushing glucose back up. Meanwhile, HbA1c acts like a 90-day trip odometer tracking average sugar exposure across a red cell's 120-day life — smash the car early in hemolytic anemia and the odometer reads falsely low even if the engine ran blazing hot!",
      labReality:
        "Diabetes Canada SI diagnostic criteria (non-pregnant adults): FPG ≥7.0 mmol/L (≥8h fast), 2h 75g OGTT ≥11.1 mmol/L, Random ≥11.1 mmol/L + classic symptoms, or HbA1c ≥6.5% (confirm on another day if asymptomatic). Canadian Prediabetes: IFG 6.1–6.9 mmol/L, IGT 7.8–11.0 mmol/L, HbA1c 6.0–6.4%. Preferred 2-step GDM (24–28 wk, never HbA1c!): 50g non-fasting GCT (<7.8 normal; ≥11.1 immediate GDM; 7.8–11.0 → 75g fasting OGTT where ANY 1 value ≥5.3 fasting, ≥10.6 1h, or ≥9.0 2h = GDM). DKA (Type 1): high AG acidosis, pH <7.30, ↑β-hydroxybutyrate (missed by nitroprusside strips!). HHS (Type 2): Glucose ≥33.3 mmol/L, Osm ≥320 mmol/kg, minimal ketones. Hypoglycemia (<2.5 mmol/L critical): C-peptide ↑ in insulinoma vs. ↓ in exogenous insulin. HbA1c (N-terminal valine β-chain): ↓ in hemolysis/blood loss/transfusion, ↑ in Fe/B12 deficiency → switch to Fructosamine (2–3 wk glycated albumin). Unspun blood loses 5–7% glucose/hr (NaF blocks enolase slowly over 1–4h → spin ≤30 min!). Reference method = Hexokinase (ATP/Mg²⁺ → G6PD → NADPH ↑A at 340 nm) vs. Glucose Oxidase (β-D-glucose; Trinder peroxidase suffers negative interference from Vit C, uric acid, bilirubin; newborn galactosemia = −dipstick / +Clinitest).",
      svgType: "diabetes-lipids-cardiac",
      keyTakeaways: [
        "Diabetes Canada SI: FPG ≥7.0 mmol/L · 2h 75g OGTT ≥11.1 mmol/L · Random ≥11.1 + symptoms · HbA1c ≥6.5% (Prediabetes: IFG 6.1–6.9, HbA1c 6.0–6.4%).",
        "2-Step GDM (no HbA1c!): 50g GCT ≥11.1 = GDM; 7.8–11.0 → 75g OGTT (ANY 1 of ≥5.3 / ≥10.6 / ≥9.0 = GDM).",
        "Shortened RBC life (hemolysis, transfusion, HbSS) → FALSELY LOW HbA1c! Switch to Fructosamine (2–3 wk).",
        "Hexokinase (340 nm NADPH) = reference method; Glucose Oxidase Trinder suffers FALSE-LOW from Vit C/bilirubin/uric acid; blood β-hydroxybutyrate beats urine nitroprusside strips in DKA!",
      ],
      canadaUpdate2026: {
        title: "Diabetes Canada SI Diagnostic & Prediabetes Cutoffs vs. US ADA Guidelines",
        legacyNote:
          "US textbooks (Bishop 9th Ed., Harr, Polansky) print mg/dL thresholds (FPG ≥126, OGTT ≥200 mg/dL) and US ADA prediabetes cutoffs (FPG 5.6–6.9 mmol/L, HbA1c 5.7–6.4%) alongside legacy urine nitroprusside ketone monitoring.",
        modernRule:
          "2026 Canadian CAMLPR strictly follows Diabetes Canada SI Clinical Practice Guidelines: Diabetes at FPG ≥7.0 mmol/L, 2h 75g OGTT ≥11.1 mmol/L, or HbA1c ≥6.5%; Canadian Prediabetes at IFG 6.1–6.9 mmol/L and HbA1c 6.0–6.4%; two-step GDM (50g GCT → 75g OGTT 5.3/10.6/9.0); and quantitative blood β-hydroxybutyrate over urine nitroprusside strips for DKA management.",
      },
      sourceCitation:
        "Diabetes Canada Clinical Practice Guidelines (SI); Bishop Clinical Chemistry 9th Ed. (2023), Ch. 9 (Carbohydrates); CAMLPR Chemistry DACUM EI-1, EI-4 & PT-4 (Feb 2025).",
    },
    {
      id: "cc5-a2",
      title: "Lipoprotein Freight Trucks, CCS 2026 Non-Fasting Lipids & Canadian SI Friedewald Math",
      metaphorTitle: "Highway Freight Trucks & The 4°C Floating Cream Layer",
      everydayParallel:
        "Because oil and water refuse to mix, plasma wraps triglycerides and cholesterol inside protein-coated Highway Freight Trucks. The more greasy triglyceride cargo a truck hauls, the larger and lighter it floats: Chylomicrons are giant dietary tankers that float straight to the top of refrigerated plasma as a thick cream layer; VLDL trucks cloud the whole tube uniformly; LDL trucks deliver cholesterol directly into artery walls; and tiny, protein-dense HDL recycling trucks haul excess cholesterol back to the liver!",
      labReality:
        "Lipoproteins by density/electrophoresis: Chylomicrons (<0.95 g/mL, ~85–90% exogenous TG, ApoB-48, origin, 4°C creamy top layer over clear infranatant = Type I); VLDL (endogenous liver TG, ApoB-100, pre-β, uniform plasma turbidity); LDL (~50% cholesterol esters, atherogenic, 1 ApoB-100 per particle, β band); HDL (smallest/densest ~50% protein, reverse cholesterol transport, ApoA-I activating LCAT, α band); Lp(a) (LDL + plasminogen-like Apo(a) → pro-atherogenic/thrombotic, CCS once-in-lifetime screen). Canadian SI Friedewald Equation: LDL-C = TC − HDL-C − (TG ÷ 2.2) [mmol/L]. INVALID when TG ≥4.5 mmol/L (underestimates LDL!), or with chylomicrons / Type III dysbetalipoproteinemia → report Non-HDL-C (TC − HDL), ApoB, or Direct LDL, and repeat fasting! TG >10.0 mmol/L carries high acute pancreatitis risk. Enzymatic TG assays require glycerol blanking to avoid false ↑TG from endogenous free glycerol.",
      svgType: "diabetes-lipids-cardiac",
      keyTakeaways: [
        "Chylomicrons = ApoB-48, exogenous TG, origin, 4°C creamy floating top layer · VLDL = ApoB-100, liver TG, pre-β, uniform turbidity.",
        "Canadian SI Friedewald: LDL-C = TC − HDL-C − (TG ÷ 2.2) — NEVER divide SI mmol/L triglycerides by US factor 5!",
        "TG ≥4.5 mmol/L invalidates Friedewald! Suppress calculated LDL-C → use Non-HDL-C (TC − HDL) or ApoB + order 10–12h fasting repeat (TG >10 = pancreatitis risk!).",
        "CCS 2026 Default: Non-fasting lipid screening for routine risk assessment + once-in-a-lifetime Lp(a) measurement!",
      ],
      canadaUpdate2026: {
        title: "CCS Non-Fasting Lipid Default & Canadian SI Friedewald (TG ÷ 2.2, Cutoff 4.5 mmol/L)",
        legacyNote:
          "Legacy US textbooks mandate 12-hour fasting for every routine lipid panel and teach the conventional mg/dL Friedewald equation LDL = TC − HDL − (TG ÷ 5) invalid at TG ≥400 mg/dL.",
        modernRule:
          "2026 Canadian Cardiovascular Society (CCS) guidelines endorse NON-FASTING lipid panels as the routine screening standard (reserving fasting panels when history of or current TG >4.5 mmol/L), apply Canadian SI Friedewald LDL = TC − HDL − (TG ÷ 2.2) strictly below TG 4.5 mmol/L, prioritize Non-HDL-C and ApoB when TG ≥4.5 mmol/L, and recommend measuring Lp(a) once per adult lifetime.",
      },
      sourceCitation:
        "Canadian Cardiovascular Society (CCS) Dyslipidemia Guidelines; Bishop Clinical Chemistry 9th Ed. (2023), Ch. 10 (Lipids and Lipoproteins); CAMLPR Chemistry DACUM EI-1, EI-4 & PT-9.",
    },
    {
      id: "cc5-a3",
      title: "Heart-Wall Plumbing Alarm (hs-Troponin/BNP) & Building Blocks / Transport Taxis (Proteins)",
      metaphorTitle: "The Heart-Wall Plumbing Alarm & Spectrophotometric Protein Taxis",
      everydayParallel:
        "Picture cardiac myocytes as tiled walls around coronary pipes: when ischemia cracks a tile, high-sensitivity Troponin trips the Heart-Wall Plumbing Alarm within 1–3 hours, while BNP/NT-proBNP sounds a separate stretch alarm whenever fluid-overloaded ventricles bulge! Meanwhile, plasma proteins are the city's structural bricks and transport taxis: Biuret spectrophotometry hugs peptide bonds in violet light (540 nm), BCG/BCP dyes tag Albumin's oncotic sponge, and pH 8.6 electrophoresis lines all five protein families up from anode to cathode so any rogue myeloma 'church-spire' stands out immediately!",
      labReality:
        "hs-cTnI / hs-cTnT (ng/L, sex-specific 99th percentile URLs): rises 1–3h, peaks 12–24h, elevated 7–10d. Acute MI requires >99th URL + acute 0h/1h–3h serial delta (rise/fall); flat elevated plateau = chronic injury (CKD/HF). Traps: in vitro hemolysis and high-dose Biotin (Vit B7) cause FALSE-LOW hs-cTnT! BNP (EDTA plastic plasma, t½ ~20 min) & NT-proBNP (serum/plasma, t½ ~1–2h) rule OUT acute CHF; sacubitril/valsartan (Entresto) falsely raises BNP → use NT-proBNP! hs-CRP CV risk: <1 low, 1–3 avg, >3 high (>10 acute infection). Proteins: Total Protein (60–80 g/L) via Biuret (alkaline Cu²⁺ + ≥2 peptide bonds → violet 540 nm; Kjeldahl ref N × 6.25; plasma 3–5 g/L > serum due to fibrinogen). Albumin (35–50 g/L, ~80% oncotic pressure, t½ 20d): BCG overestimates at low Alb (<25 g/L), BCP underestimates in hemodialysis. Prealbumin/transthyretin (~2d t½, acute nutrition, negative APR). Positive APRs: CRP, AAT (↓ in emphysema/cirrhosis), Haptoglobin (↓ in intravascular hemolysis), Ceruloplasmin (↓ in Wilson disease), Fibrinogen. Negative APRs ('PATR'): Prealbumin, Albumin, Transferrin, RBP. SPEP (pH 8.6, 5 bands: Alb, α1, α2, β, γ): Myeloma M-spike → verify serum (NOT plasma fibrinogen β–γ spike!) + reflex IFE & Free Light Chains; Nephrotic = ↓↓Alb / ↑↑α2; Cirrhosis = β–γ bridging.",
      svgType: "spectrophotometer-ise",
      keyTakeaways: [
        "hs-cTnI/T (ng/L, sex-specific 99th URL) rises 1–3h, peaks 12–24h, persists 7–10d; acute MI needs 0h/1h–3h serial DELTA (flat = chronic CKD/HF); hemolysis & high-dose biotin cause FALSE-LOW hs-cTnT!",
        "BNP/NT-proBNP rule OUT acute heart failure; Entresto (sacubitril/valsartan) falsely elevates BNP → order NT-proBNP!",
        "Total Protein = Biuret (alkaline Cu²⁺ + ≥2 peptide bonds, 540 nm; plasma 3–5 g/L > serum); Albumin = BCG (overestimates low Alb) vs. BCP (underestimates in hemodialysis).",
        "Negative APRs = 'PATR' (Prealbumin, Albumin, Transferrin, RBP); SPEP M-spike → rule out plasma fibrinogen artifact first, then reflex IFE!",
      ],
      canadaUpdate2026: {
        title: "hs-Troponin Replacing Obsolete CK-MB, Myoglobin & LD Isoenzymes (Choosing Wisely Canada)",
        legacyNote:
          "Older review books and legacy CSMLS recalls emphasize ordering CK-MB, total CK, myoglobin, AST, and LD-1/LD-2 flipped isoenzyme ratios alongside troponin in acute chest pain panels.",
        modernRule:
          "Under Choosing Wisely Canada, CSCC, and the 4th Universal Definition of MI (2026), high-sensitivity cardiac troponin (hs-cTnI or hs-cTnT) in whole-number ng/L with sex-specific 99th percentile URLs and serial 0h/1h–3h delta algorithms completely replaces CK-MB, myoglobin, and LD isoenzymes for routine AMI diagnosis.",
      },
      sourceCitation:
        "Choosing Wisely Canada & CSCC hs-cTn Recommendations; Bishop Clinical Chemistry 9th Ed. (2023), Ch. 6 (Proteins) & Ch. 20 (Cardiac Function); CAMLPR DACUM EI-1, PT-4 & RC-5.",
    },
  ],
  decisionTrees: [
    {
      id: "cc5-tree-1",
      title: "Diabetes Canada SI Diagnosis, HbA1c Discordance & Hypoglycemia Triage Tree",
      subtitle:
        "Apply Diabetes Canada SI diagnostic & GDM cutoffs, resolve HbA1c RBC-lifespan mismatches, and triage critical DKA/HHS and hypoglycemia specimens.",
      dacumCodes: ["EI-1", "EI-4", "PT-4", "PT-9", "RC-1", "RC-3"],
      startNodeId: "start-carb",
      nodes: {
        "start-carb": {
          id: "start-carb",
          prompt:
            "Three carbohydrate and glycemic chemistry alerts appear on your Canadian bench simultaneously. Which patient scenario will you triage first?",
          analogyHint:
            "Fuel Delivery Gauge & 90-Day Odometer: Match outpatient Diabetes Canada SI screens, discordant HbA1c cases, and STAT emergency critical glucoses to the right clinical pathway!",
          options: [
            {
              label:
                "Outpatient Diabetes / Gestational Diabetes Screening Queue (FPG, 75g OGTT, HbA1c, or 26-week pregnant 50g GCT).",
              nextId: "step-dm-screen",
              isBestPractice: true,
              feedback:
                "Great start — apply Diabetes Canada SI cutoffs (distinct from US ADA values!) and keep pregnancy strictly off HbA1c!",
            },
            {
              label:
                "Discordant Glycemic Profile: Verified FPG = 10.6 mmol/L (hexokinase, spun in 20 min), yet HbA1c = 5.0%!",
              nextId: "step-hba1c-discord",
              isBestPractice: true,
              feedback:
                "Classic CAMLPR EI-4 delta/plausibility catch! Whenever verified plasma glucose clashes with HbA1c, inspect RBC lifespan and hemoglobin variants!",
            },
            {
              label:
                "STAT Emergency Critical Glucose Queue: Extreme hyperglycemia (>25 mmol/L) OR critical low glucose (2.1 mmol/L).",
              nextId: "step-acute-glyc",
              isBestPractice: true,
              feedback:
                "Urgent triage! Verify pre-analytical specimen stability (glycolysis delay!) and distinguish DKA vs. HHS or true critical hypoglycemia immediately!",
            },
          ],
        },
        "step-dm-screen": {
          id: "step-dm-screen",
          prompt:
            "Step 1 (Outpatient Diabetes Canada SI Evaluation): Which patient profile and cutoff pattern is on your requisition?",
          analogyHint:
            "Diabetes Canada SI: Diabetes = FPG ≥7.0, 2h OGTT ≥11.1, HbA1c ≥6.5% (Prediabetes = FPG 6.1–6.9, HbA1c 6.0–6.4%). GDM 2-Step = 50g GCT → 75g OGTT (5.3 / 10.6 / 9.0)!",
          options: [
            {
              label:
                "Asymptomatic non-pregnant adult with FPG 7.4 mmol/L (≥7.0), 2h 75g OGTT 11.8 mmol/L (≥11.1), or HbA1c 6.8% (≥6.5%).",
              nextId: "term-dm-confirm",
              isBestPractice: true,
              feedback:
                "Meets Diabetes Canada SI diagnostic criteria — requires confirmatory repeat test on another day if asymptomatic!",
            },
            {
              label:
                "Pregnant patient at 26 weeks gestation after non-fasting 50g Glucose Challenge Test (GCT): 1h glucose is 9.2 mmol/L (7.8–11.0) OR 11.4 mmol/L (≥11.1).",
              nextId: "term-gdm-pathway",
              isBestPractice: true,
              feedback:
                "Exact Diabetes Canada 2-Step GDM pathway! 7.8–11.0 reflexes to fasting 75g OGTT; ≥11.1 is immediately diagnostic of GDM!",
            },
            {
              label:
                "Asymptomatic adult with FPG 6.4 mmol/L and HbA1c 6.2% — diagnose full Diabetes Mellitus right away.",
              nextId: "term-dm-confirm",
              isBestPractice: false,
              feedback:
                "CANADIAN CUTOFF TRAP! In Diabetes Canada SI, FPG 6.1–6.9 mmol/L is Impaired Fasting Glucose and HbA1c 6.0–6.4% is Prediabetes — NOT full Diabetes Mellitus (≥7.0 / ≥6.5%)!",
            },
          ],
        },
        "step-hba1c-discord": {
          id: "step-hba1c-discord",
          prompt:
            "Step 1 (HbA1c vs. Plasma Glucose Mismatch): You inspect the patient's CBC, reticulocyte count, haptoglobin, ferritin, and transfusion history (EI-4). What explains the discordance?",
          analogyHint:
            "90-Day Trip Odometer: Shortened RBC lifespan (hemolysis, blood loss, transfusion, HbSS) cuts sugar exposure → FALSELY LOW HbA1c! Prolonged RBC survival (Fe/B12 deficiency) → FALSELY HIGH HbA1c!",
          options: [
            {
              label:
                "Patient has active hemolytic anemia (↑reticulocytes, ↓haptoglobin), recent RBC transfusion, or homozygous HbSS shortening red cell survival well below 120 days.",
              nextId: "term-hba1c-fructosamine",
              isBestPractice: true,
              feedback:
                "Textbook shortened-RBC-lifespan HbA1c pitfall! Young reticulocytes have not lived long enough to accumulate glycation — switch to Fructosamine!",
            },
            {
              label:
                "Patient has severe untreated iron-deficiency anemia (prolonged RBC survival) yielding a falsely HIGH HbA1c of 7.1% despite verified normal FPG 4.9 mmol/L.",
              nextId: "term-hba1c-fructosamine",
              isBestPractice: true,
              feedback:
                "Sharp catch! Older circulating red cells accumulate extra glycation, falsely inflating HbA1c — flag limitation and correlate with plasma glucose / fructosamine!",
            },
            {
              label:
                "Dismiss the verified hexokinase FPG of 10.6 mmol/L as analyzer error and report HbA1c 5.0% as proof of excellent glycemic control.",
              nextId: "term-hba1c-fructosamine",
              isBestPractice: false,
              feedback:
                "DANGEROUS DIAGNOSTIC MISS! Never dismiss verified hyperglycemia because of a low HbA1c — active hemolysis or transfusion invalidates HbA1c completely!",
            },
          ],
        },
        "step-acute-glyc": {
          id: "step-acute-glyc",
          prompt:
            "Step 1 (STAT Emergency Glucose Triage): Inspect specimen spin time, anion gap, blood pH, ketones, and osmolality. Which critical presentation is on your screen?",
          analogyHint:
            "DKA = ↑AG + pH <7.30 + ↑β-hydroxybutyrate; HHS = Gluc ≥33.3 + Osm ≥320 + minimal ketones; Critical Low <2.5 = rule out room-temp glycolysis FIRST, then phone RC-3!",
          options: [
            {
              label:
                "DKA (Glucose 27.8 mmol/L, pH 7.16, HCO₃⁻ 11 mmol/L, AG 27, ↑β-hydroxybutyrate) OR HHS (Type 2, Glucose 43.5 mmol/L, Osm 348 mmol/kg, pH 7.36, trace ketones).",
              nextId: "term-dka-hhs",
              isBestPractice: true,
              feedback:
                "Verified critical hyperglycemia (>25.0 mmol/L)! Trigger immediate RC-3 clinician phone read-back and use blood β-hydroxybutyrate (not urine nitroprusside strips) for DKA!",
            },
            {
              label:
                "Symptomatic patient with freshly spun (15 min) plasma glucose = 2.1 mmol/L (critical <2.5 mmol/L!); clinician orders Insulin + C-peptide workup.",
              nextId: "term-hypoglycemia-cpep",
              isBestPractice: true,
              feedback:
                "True life-threatening critical hypoglycemia! Drop everything for immediate RC-3 phone read-back, then use C-peptide to separate insulinoma from exogenous insulin!",
            },
            {
              label:
                "Unspun plain red-top tube from an asymptomatic outpatient sat 5 hours at room temperature (WBC 52 ×10⁹/L) yielding glucose 2.0 mmol/L — call critical hypoglycemia without checking spin time.",
              nextId: "term-hypoglycemia-cpep",
              isBestPractice: false,
              feedback:
                "PRE-ANALYTICAL GLYCOLYSIS TRAP! Unseparated blood loses 5–7% glucose/hr (even faster with leukocytosis!) — check collection-to-spin time before phoning fake critical hypoglycemia!",
            },
          ],
        },
        "term-dm-confirm": {
          id: "term-dm-confirm",
          prompt: "Resolution reached: Diabetes Canada SI Diagnostic & Prediabetes Classification.",
          isTerminal: true,
          outcomeTitle: "Apply Diabetes Canada SI Thresholds & Confirm Asymptomatic Results",
          outcomeAction:
            "Verify exact Diabetes Canada SI diagnostic thresholds: FPG ≥7.0 mmol/L, 2h 75g OGTT ≥11.1 mmol/L, Random ≥11.1 mmol/L with classic symptoms, or HbA1c ≥6.5%. Classify FPG 6.1–6.9 mmol/L (IFG), 2h OGTT 7.8–11.0 mmol/L (IGT), and HbA1c 6.0–6.4% as Prediabetes (NOT diabetes!). In asymptomatic patients, a confirmatory test on a separate day (or two simultaneous tests above cutoff) is required before finalizing a Diabetes Mellitus diagnosis.",
          canadaRule:
            "2026 Diabetes Canada SI Guidelines (EI-1): Prediabetes starts at FPG 6.1 mmol/L and HbA1c 6.0% (distinct from US ADA 5.6 mmol/L and 5.7%); all Canadian reports use mmol/L.",
        },
        "term-gdm-pathway": {
          id: "term-gdm-pathway",
          prompt: "Resolution reached: Diabetes Canada Two-Step Gestational Diabetes Pathway.",
          isTerminal: true,
          outcomeTitle: "2-Step GDM Screening (50g GCT → 75g Fasting OGTT; Never Use HbA1c!)",
          outcomeAction:
            "At 24–28 weeks gestation, interpret the non-fasting 50g Glucose Challenge Test (1h plasma glucose): <7.8 mmol/L = normal; ≥11.1 mmol/L = immediately diagnostic of GDM (skip 75g OGTT!); 7.8–11.0 mmol/L = reflex to Step 2 fasting 75g OGTT. In the 75g OGTT, GDM is diagnosed if ANY SINGLE value meets or exceeds: Fasting ≥5.3 mmol/L, 1-hour ≥10.6 mmol/L, or 2-hour ≥9.0 mmol/L. Never use HbA1c to diagnose GDM.",
          canadaRule:
            "Diabetes Canada GDM Standard (EI-1 & RC-5): Two-step 50g GCT → 75g OGTT (5.3 / 10.6 / 9.0 mmol/L) is the preferred Canadian protocol; ensure grey-top/rapid-spin processing to prevent false-low glycolysis.",
        },
        "term-hba1c-fructosamine": {
          id: "term-hba1c-fructosamine",
          prompt: "Resolution reached: HbA1c RBC-Lifespan/Variant Pitfall Workup.",
          isTerminal: true,
          outcomeTitle: "Flag Unreliable HbA1c & Recommend Fructosamine (2–3 Weeks) or Serial Glucose",
          outcomeAction:
            "Append an interpretive comment per LIS SOP warning that shortened RBC survival (hemolysis, acute bleeding, transfusion, HbSS) causes FALSELY LOW HbA1c and prolonged survival (iron/B12 deficiency) causes FALSELY HIGH HbA1c (while Hb variants can interfere with cation-exchange HPLC). Recommend Serum Fructosamine (glycated serum proteins/albumin reflecting 2–3 weeks of glycemic control — valid provided serum albumin ≥30 g/L) or serial capillary/plasma glucose monitoring.",
          canadaRule:
            "CAMLPR EI-4 & PT-4: Always correlate HbA1c with CBC/hemolysis status and method limitations (ion-exchange HPLC vs. boronate affinity); never release a discordant HbA1c unflagged.",
        },
        "term-dka-hhs": {
          id: "term-dka-hhs",
          prompt: "Resolution reached: Critical Hyperglycemia (DKA vs. HHS) Emergency Protocol.",
          isTerminal: true,
          outcomeTitle: "Critical Glucose (>25.0 mmol/L) — Phone Read-Back (RC-3) & Blood β-Hydroxybutyrate",
          outcomeAction:
            "Verify analyzer QC and immediately telephone the critical glucose (>25.0 mmol/L), arterial pH, K⁺, and bicarbonate to the ED/ICU with mandatory closed-loop read-back (2 unique IDs, analyte, exact SI value, recipient name, date/time in LIS). For DKA (high AG, pH <7.30), prioritize quantitative blood β-hydroxybutyrate over urine nitroprusside strips (nitroprusside misses β-hydroxybutyrate and paradoxically darkens during recovery!). For HHS (Type 2, glucose ≥33.3 mmol/L, effective Osm ≥320 mmol/kg, minimal ketones), pair with Canadian SI Osmolality = 2[Na⁺] + Glucose + Urea.",
          canadaRule:
            "CAMLPR RC-3 & Diabetes Canada DKA Standard: Critical hyperglycemia requires immediate verbal read-back; blood β-hydroxybutyrate is the definitive ketone test in DKA.",
        },
        "term-hypoglycemia-cpep": {
          id: "term-hypoglycemia-cpep",
          prompt: "Resolution reached: Critical Hypoglycemia Verification & C-Peptide Differentiation.",
          isTerminal: true,
          outcomeTitle: "Rule Out Room-Temp Glycolysis First → Phone Verified <2.5 mmol/L & Check C-Peptide",
          outcomeAction:
            "First confirm the specimen was spun/separated promptly (≤30–60 min) or preserved properly (unspun whole blood drops 5–7% glucose/hr — even faster with leukocytosis; NaF inhibits enolase slowly over 1–4h!). If pre-analytical glycolysis caused a fake low in an asymptomatic outpatient, reject and recollect rather than phoning a false panic! If truly verified <2.5 mmol/L (Whipple's triad), execute IMMEDIATE RC-3 clinician phone read-back! To differentiate etiology: ↑Insulin + ↑C-peptide = endogenous Insulinoma; ↑Insulin + ↓/undetectable C-peptide = exogenous injected insulin!",
          canadaRule:
            "CAMLPR PT-9, EI-4 & RC-3: Verify prompt serum/plasma separation to exclude in vitro glycolysis before reporting critical hypoglycemia (<2.5 mmol/L); execute immediate read-back on all verified criticals.",
        },
      },
    },
    {
      id: "cc5-tree-2",
      title: "Lipid Friedewald SI Validity & Acute Chest Pain hs-Troponin Delta Tree",
      subtitle:
        "Validate CCS 2026 non-fasting lipids & Friedewald SI cutoff (TG ≥4.5 mmol/L), and triage serial 0h/1h–3h hs-cTn deltas, hemolysis/biotin traps, and BNP vs. NT-proBNP.",
      dacumCodes: ["EI-1", "EI-4", "EI-6", "PT-4", "PT-9", "RC-3"],
      startNodeId: "start-lipid-cardiac",
      nodes: {
        "start-lipid-cardiac": {
          id: "start-lipid-cardiac",
          prompt:
            "Two cardiovascular chemistry workflows flash on your Canadian bench simultaneously. Which triage lane will you run?",
          analogyHint:
            "Highway Freight Trucks vs. Heart-Wall Plumbing Alarm: Protect Friedewald math from TG ≥4.5 mmol/L, and protect chest-pain patients from missed hs-cTn deltas or biotin/hemolysis traps!",
          options: [
            {
              label:
                "Outpatient Lipid Queue: Non-fasting lipid panel (TC, HDL-C, TG in mmol/L) — verify Friedewald SI validity & plasma lipemia.",
              nextId: "step-lipid-tg",
              isBestPractice: true,
              feedback:
                "Smart check! CCS 2026 allows routine non-fasting lipids, so the decisive gatekeeper is checking whether TG ≥4.5 mmol/L!",
            },
            {
              label:
                "ED STAT Cardiac Queue: High-sensitivity cardiac Troponin (hs-cTnI / hs-cTnT) & Acute Dyspnea BNP / NT-proBNP.",
              nextId: "step-hstn-integrity",
              isBestPractice: true,
              feedback:
                "Run immediate specimen integrity and interference screening (hemolysis, biotin, tube type) before interpreting serial hs-cTn deltas!",
            },
          ],
        },
        "step-lipid-tg": {
          id: "step-lipid-tg",
          prompt:
            "Step 1 (CCS Non-Fasting Lipid & Friedewald Gatekeeper): Inspect the Triglyceride value (mmol/L) and plasma appearance before releasing calculated LDL-C:",
          analogyHint:
            "Canadian SI Friedewald = TC − HDL − (TG ÷ 2.2), ONLY valid when TG <4.5 mmol/L! At TG ≥4.5 mmol/L, suppress Friedewald and use Non-HDL-C or ApoB!",
          options: [
            {
              label:
                "Non-fasting panel with clear plasma: TC 5.60 mmol/L, HDL-C 1.20 mmol/L, TG 2.64 mmol/L (<4.5 mmol/L).",
              nextId: "term-friedewald-valid",
              isBestPractice: true,
              feedback:
                "100% valid under CCS 2026! Plug into Canadian SI Friedewald: 5.60 − 1.20 − (2.64 ÷ 2.2) = 5.60 − 1.20 − 1.20 = 3.20 mmol/L!",
            },
            {
              label:
                "Non-fasting panel with milky turbid plasma (or creamy 4°C floating top layer = chylomicrons!): TC 7.40 mmol/L, HDL-C 0.90 mmol/L, TG 6.80 mmol/L (≥4.5 mmol/L!).",
              nextId: "term-friedewald-invalid",
              isBestPractice: true,
              feedback:
                "Critical catch! TG ≥4.5 mmol/L (and chylomicrons) invalidate Friedewald — suppress calculated LDL-C and pivot to Non-HDL-C / ApoB / fasting repeat!",
            },
            {
              label:
                "Calculate LDL using TC − HDL − (TG ÷ 5), OR release Friedewald calculated LDL-C when TG is 6.80 mmol/L anyway.",
              nextId: "term-friedewald-invalid",
              isBestPractice: false,
              feedback:
                "DOUBLE EXAM TRAP! Never divide Canadian SI mmol/L TG by US factor 5 (use ÷ 2.2!), and NEVER release Friedewald LDL when TG ≥4.5 mmol/L because it severely underestimates true LDL!",
            },
          ],
        },
        "step-hstn-integrity": {
          id: "step-hstn-integrity",
          prompt:
            "Step 1 (Cardiac Biomarker Integrity & Assay Trap Check): Inspect the tube for hemolysis, medication/supplement interferences, and specimen type before interpreting:",
          analogyHint:
            "Hemolysis & high-dose Biotin (Vit B7) cause FALSE-LOW hs-cTnT! Sacubitril/valsartan (Entresto) causes FALSE-HIGH BNP (use NT-proBNP instead)!",
          options: [
            {
              label:
                "Non-hemolyzed Li-heparin plasma (HI = 0), no high-dose biotin supplement, QC verified in control → Proceed to serial 0h / 1h–3h hs-cTn delta evaluation.",
              nextId: "step-hstn-delta",
              isBestPractice: true,
              feedback:
                "Specimen integrity verified cleanly! Now evaluate serial hs-cTn values (ng/L) against sex-specific 99th percentile URLs and acute delta rules!",
            },
            {
              label:
                "3+ grossly hemolyzed specimen on hs-cTnT, OR patient takes 10 mg/day Biotin supplement on streptavidin-biotin hs-cTnT, OR heart-failure patient on sacubitril/valsartan (Entresto) ordered for BNP.",
              nextId: "term-cardiac-interference",
              isBestPractice: true,
              feedback:
                "Life-saving analytical catch! Releasing hemolyzed/biotin-suppressed hs-cTnT risks discharging an active AMI, and Entresto invalidates BNP!",
            },
            {
              label:
                "Release a grossly hemolyzed hs-cTnT of 9 ng/L immediately so the ED physician can discharge a chest-pain patient faster.",
              nextId: "term-cardiac-interference",
              isBestPractice: false,
              feedback:
                "CRITICAL PATIENT-SAFETY VIOLATION! RBC proteases degrade cTnT in hemolyzed samples, producing a FALSELY LOW hs-cTnT that can mask a fatal AMI — reject and redraw STAT!",
            },
          ],
        },
        "step-hstn-delta": {
          id: "step-hstn-delta",
          prompt:
            "Step 2 (Serial hs-cTn Delta Interpretation in ng/L): Compare 0-hour and 1h–3h verified results against sex-specific 99th percentile URLs (e.g., female 16 ng/L, male 34 ng/L):",
          analogyHint:
            "Acute MI = >99th URL + significant RISING/FALLING serial delta (replaces CK-MB/LD!). Chronic CKD/HF = elevated >99th URL with FLAT plateau (<20% change)!",
          options: [
            {
              label:
                "Chest-pain patient: 0h hs-cTnI = 18 ng/L → 2h hs-cTnI = 142 ng/L (exceeds sex-specific 99th URL with dramatic acute rising delta!).",
              nextId: "term-ami-acute",
              isBestPractice: true,
              feedback:
                "Classic acute myocardial injury / AMI kinetic rise (1–3h onset)! Report urgently — zero need for legacy CK-MB or LD isoenzymes!",
            },
            {
              label:
                "Stage 4 CKD patient with dyspnea: 0h hs-cTnT = 46 ng/L → 3h hs-cTnT = 48 ng/L (elevated >99th URL, yet FLAT delta <20% and non-ischemic ECG); pair with NT-proBNP.",
              nextId: "term-chronic-injury",
              isBestPractice: true,
              feedback:
                "Textbook chronic stable myocardial injury in CKD (flat elevated hs-cTn without acute delta)! Pair with NT-proBNP to assess acute heart failure!",
            },
            {
              label:
                "Automatically reflex-add legacy CK-MB, Myoglobin, and LD-1/LD-2 isoenzymes onto the 2-hour rising hs-cTnI sample to confirm AMI.",
              nextId: "term-ami-acute",
              isBestPractice: false,
              feedback:
                "2026 CANADA UPDATE TRAP! Choosing Wisely Canada retired CK-MB, myoglobin, and LD isoenzymes — serial hs-cTnI/T delta is the sole AMI gold standard!",
            },
          ],
        },
        "term-friedewald-valid": {
          id: "term-friedewald-valid",
          prompt: "Resolution reached: Valid CCS Non-Fasting Lipid Panel & Canadian SI Friedewald.",
          isTerminal: true,
          outcomeTitle: "Release Valid Non-Fasting Lipid Panel (LDL-C = 3.20 · Non-HDL-C = 4.40 mmol/L)",
          outcomeAction:
            "Because TG is 2.64 mmol/L (<4.5 mmol/L) in clear plasma, Canadian SI Friedewald is completely valid even non-fasting: LDL-C = 5.60 − 1.20 − (2.64 ÷ 2.2) = 3.20 mmol/L! Also report Non-HDL-C = TC − HDL-C = 4.40 mmol/L per CCS guidelines (and consider once-in-a-lifetime Lp(a) risk stratification if never measured).",
          canadaRule:
            "2026 CCS Dyslipidemia Guidelines (EI-1): Non-fasting lipid screening is the Canadian default; SI Friedewald uses TG ÷ 2.2 strictly when TG <4.5 mmol/L.",
        },
        "term-friedewald-invalid": {
          id: "term-friedewald-invalid",
          prompt: "Resolution reached: Friedewald Invalid (TG ≥4.5 mmol/L) — CCS Alternative Protocol.",
          isTerminal: true,
          outcomeTitle: "Suppress Friedewald LDL-C (TG ≥4.5 mmol/L) → Report Non-HDL-C / ApoB & Advise Fasting",
          outcomeAction:
            "Suppress calculated Friedewald LDL-C with LIS comment ('Unable to calculate LDL-C: TG ≥4.5 mmol/L — Friedewald invalid'). Report Non-HDL-C (TC − HDL-C = 6.50 mmol/L), offer direct ApoB or direct homogeneous LDL-C per SOP, and recommend a 10–12h fasting lipid panel. Note plasma appearance (creamy 4°C floating top layer = ApoB-48 chylomicrons; uniform turbidity = ApoB-100 VLDL). If TG exceeds 10.0 mmol/L, flag promptly for acute pancreatitis risk!",
          canadaRule:
            "2026 CCS Guidelines & CAMLPR EI-4: Never release Friedewald LDL-C when TG ≥4.5 mmol/L (or with chylomicrons/Type III dysbetalipoproteinemia); pivot to Non-HDL-C, ApoB, and fasting repeat.",
        },
        "term-cardiac-interference": {
          id: "term-cardiac-interference",
          prompt: "Resolution reached: Cardiac Biomarker Analytical / Pre-Analytical Interference Caught.",
          isTerminal: true,
          outcomeTitle: "Reject Hemolyzed hs-cTnT · Flag Biotin False-Low · Use NT-proBNP on Entresto!",
          outcomeAction:
            "1) Hemolysis (hs-cTnT): Cancel/reject grossly hemolyzed specimens (RBC proteases degrade cTnT → false-LOW!) and phone ED immediately for STAT non-hemolyzed redraw (PT-9). 2) High-dose Biotin (Vit B7 ≥5–10 mg/day): Interferes with streptavidin-biotin sandwich immunoassays causing false-LOW hs-cTnT → notify clinician, hold supplement 48–72h, or test on a biotin-resistant assay! 3) Heart failure on sacubitril/valsartan (Entresto): Neprilysin inhibition falsely elevates active BNP (which also requires plastic EDTA plasma) → order NT-proBNP instead!",
          canadaRule:
            "CAMLPR PT-4, PT-9 & Health Canada Biotin Advisory: Never release hemolysis- or biotin-compromised troponins; prefer NT-proBNP over BNP in patients taking sacubitril/valsartan.",
        },
        "term-ami-acute": {
          id: "term-ami-acute",
          prompt: "Resolution reached: Acute Myocardial Infarction / Acute Injury (Serial hs-cTn Delta).",
          isTerminal: true,
          outcomeTitle: "Confirmed Acute hs-cTn Delta (18 → 142 ng/L) — Urgent Release & RC-3 Critical Call",
          outcomeAction:
            "Release the verified serial hs-cTnI results in whole-number ng/L immediately and execute institutional critical/panic cardiac notification with closed-loop read-back (RC-3) per hospital SOP! Recall kinetics: hs-cTn rises within 1–3h, peaks at 12–24h, and stays elevated 7–10 days. Do NOT add obsolete CK-MB, myoglobin, or LD isoenzymes — serial hs-cTn delta is the definitive 2026 Canadian standard.",
          canadaRule:
            "2026 Choosing Wisely Canada & 4th Universal Definition of MI (EI-1, RC-3): Serial 0h/1h–3h hs-cTn delta above sex-specific 99th URL confirms acute myocardial injury/AMI and completely replaces CK-MB/LD.",
        },
        "term-chronic-injury": {
          id: "term-chronic-injury",
          prompt: "Resolution reached: Chronic Stable Myocardial Injury (CKD) & NT-proBNP Heart Failure Rule-Out.",
          isTerminal: true,
          outcomeTitle: "Flat Elevated hs-cTn (No Delta) = Chronic Injury (CKD/HF) — Correlate with NT-proBNP",
          outcomeAction:
            "An elevated hs-cTnT above the 99th percentile URL that stays flat across serial draws (46 → 48 ng/L, <20% change) without ischemic ECG changes represents CHRONIC stable myocardial injury (classic in Stage 4–5 CKD, chronic HF, or LVH), NOT acute coronary plaque rupture! Correlate with NT-proBNP (or EDTA-plasma BNP if not on Entresto), which provides high negative predictive value to rule OUT acute decompensated congestive heart failure in dyspneic patients.",
          canadaRule:
            "CAMLPR EI-1 & EI-4 (CSCC hs-cTn Guidelines): Always evaluate serial 0h/1h–3h delta before equating an elevated baseline hs-cTn in CKD with acute MI.",
        },
      },
    },
  ],
  cheatSheet: [
    {
      category: "Diabetes Canada SI Diagnostic & Prediabetes Cutoffs",
      rule: "Diabetes Mellitus (non-pregnant adults; confirm on another day if asymptomatic): FPG ≥7.0 mmol/L (≥8h fast) · 2h 75g OGTT ≥11.1 mmol/L · Random ≥11.1 mmol/L + classic symptoms · HbA1c ≥6.5%. Canadian Prediabetes: IFG = 6.1–6.9 mmol/L · IGT (2h OGTT) = 7.8–11.0 mmol/L · HbA1c = 6.0–6.4%.",
      siValue: "DM: FPG ≥7.0 · OGTT ≥11.1 · HbA1c ≥6.5%",
      examTrap:
        "Diabetes Canada Prediabetes starts at FPG 6.1 mmol/L and HbA1c 6.0% — NOT US ADA thresholds (5.6 mmol/L and 5.7%)! Never confuse mg/dL (126/200) on CAMLPR!",
      is2026Update: true,
    },
    {
      category: "Gestational Diabetes (GDM), DKA vs. HHS & C-Peptide",
      rule: "Preferred 2-Step GDM (24–28 wk; NO HbA1c!): 50g non-fasting GCT → <7.8 normal, ≥11.1 immediate GDM, 7.8–11.0 → fasting 75g OGTT (ANY 1 value ≥5.3 fasting, ≥10.6 1h, ≥9.0 2h = GDM). DKA (Type 1): high AG acidosis, pH <7.30, ↑blood β-hydroxybutyrate. HHS (Type 2): Glucose ≥33.3 mmol/L, Osm ≥320 mmol/kg, minimal ketones. Hypoglycemia (<2.5 critical): Insulinoma = ↑Insulin + ↑C-peptide; Exogenous insulin = ↑Insulin + ↓/undetectable C-peptide.",
      siValue: "GDM 75g: ≥5.3 / 10.6 / 9.0 · Crit Gluc <2.5 / >25",
      examTrap:
        "Urine nitroprusside strips detect ONLY acetoacetate & acetone (NOT β-hydroxybutyrate!) — urine strips can paradoxically darken from 1+ to 3+ DURING DKA recovery as β-hydroxybutyrate converts to acetoacetate!",
    },
    {
      category: "HbA1c Pitfalls, Glycolysis & Hexokinase vs. Glucose Oxidase",
      rule: "HbA1c (glucose on N-terminal valine of β-chain; 2–3 mo avg): Shortened RBC lifespan (hemolysis, blood loss, transfusion, HbSS) → FALSE ↓HbA1c! Prolonged RBC survival (Fe/B12 def) → FALSE ↑HbA1c! Backup = Fructosamine (2–3 wk glycated albumin). Unspun blood loses 5–7% glucose/hr (NaF inhibits enolase slowly over 1–4h → spin ≤30 min!). Reference = Hexokinase (ATP/Mg²⁺ → G6PD → NADPH at 340 nm). Glucose Oxidase reacts with β-D-glucose.",
      siValue: "Hexokinase 340 nm · Glycolysis −5 to −7%/hr",
      examTrap:
        "Glucose Oxidase + Peroxidase (Trinder) suffers FALSE-LOW interference from Vitamin C, uric acid, and bilirubin! Newborn Galactosemia = NEGATIVE glucose oxidase dipstick + POSITIVE copper-reduction Clinitest!",
    },
    {
      category: "Lipoprotein Freight Trucks & 4°C Standing Plasma Test",
      rule: "Chylomicrons: lightest, ~85–90% exogenous dietary TG, ApoB-48 (+ ApoC-II activating LPL), origin on electrophoresis → 4°C overnight creamy floating TOP layer over clear infranatant (Type I). VLDL: endogenous liver TG, ApoB-100, pre-β → uniformly turbid/milky plasma throughout. LDL: ~50% cholesterol esters, atherogenic, 1 ApoB-100/particle, β band. HDL: smallest/densest, reverse transport, ApoA-I (activates LCAT), α band. Lp(a): LDL + Apo(a) (once-in-lifetime CCS screen).",
      siValue: "Chylo (Origin, Cream) · VLDL (Pre-β, Turbid) · LDL (β) · HDL (α)",
      examTrap:
        "Creamy top layer + CLEAR infranatant = Chylomicrons alone (Type I); creamy top layer + TURBID infranatant = Chylomicrons + VLDL (Type V); uniform turbidity with NO cream layer = VLDL alone!",
    },
    {
      category: "CCS 2026 Non-Fasting Lipids & Canadian SI Friedewald Math",
      rule: "CCS endorses NON-FASTING lipid panels as the routine Canadian default (reserve 10–12h fasting if history of or current TG >4.5 mmol/L). Canadian SI Friedewald: LDL-C = TC − HDL-C − (TG ÷ 2.2) [all mmol/L]. INVALID when TG ≥4.5 mmol/L (or chylomicrons / Type III dysbetalipoproteinemia) → suppress calculated LDL-C and report Non-HDL-C (TC − HDL) or ApoB or Direct LDL! TG >10.0 mmol/L = acute pancreatitis risk!",
      siValue: "LDL = TC − HDL − (TG ÷ 2.2) · Invalid if TG ≥4.5",
      examTrap:
        "NEVER divide Canadian SI mmol/L triglycerides by US factor 5 (÷ 2.2 only!), and NEVER release Friedewald LDL when TG ≥4.5 mmol/L — it severely underestimates true atherogenic LDL!",
      is2026Update: true,
    },
    {
      category: "hs-Troponin AMI Kinetics, Serial Delta & Assay Traps",
      rule: "High-sensitivity cardiac Troponin (hs-cTnI / hs-cTnT, reported in whole-number ng/L with sex-specific 99th percentile URLs) is the SOLE 2026 AMI gold standard (replaces CK-MB, myoglobin, LD-1/LD-2!). Kinetics: rises 1–3h, peaks 12–24h, elevated 7–10d. Acute MI = >99th URL + acute 0h/1h–3h serial rise/fall DELTA. Flat elevated hs-cTn (<20% change) = chronic myocardial injury (CKD, chronic HF, LVH).",
      siValue: "Rises 1–3h · Peaks 12–24h · 7–10d · ng/L",
      examTrap:
        "DEADLY FALSE-LOW TRAPS on hs-cTnT: (1) In vitro HEMOLYSIS (RBC proteases cleave cTnT — reject grossly hemolyzed samples!) and (2) High-dose BIOTIN (Vit B7 supplements interfering with streptavidin-biotin assays)!",
      is2026Update: true,
    },
    {
      category: "BNP vs. NT-proBNP (Ventricular Stretch) & hs-CRP",
      rule: "Released by stretched ventricular myocytes in volume overload: proBNP splits 1:1 into active BNP (t½ ~20 min; requires plastic lavender EDTA plasma!) + inactive NT-proBNP (t½ ~1–2h; serum or plasma; higher renal clearance). High Negative Predictive Value to RULE OUT acute CHF in dyspneic ED patients. hs-CRP CV risk: <1.0 mg/L low, 1.0–3.0 average, >3.0 high (>10 mg/L = acute infection/inflammation, repeat when well).",
      siValue: "BNP = EDTA plastic · hs-CRP <1 / 1–3 / >3 mg/L",
      examTrap:
        "Heart-failure patients taking sacubitril/valsartan (Entresto, neprilysin inhibitor) have FALSELY ELEVATED active BNP — ALWAYS monitor NT-proBNP instead!",
    },
    {
      category: "Total Protein (Biuret), Albumin (BCG/BCP), APRs & SPEP",
      rule: "Total Protein (60–80 g/L): Biuret (alkaline Cu²⁺ + ≥2 peptide bonds → violet 540 nm; Kjeldahl ref N × 6.25; plasma 3–5 g/L > serum due to fibrinogen!). Albumin (35–50 g/L, ~80% oncotic pressure, t½ 20d): BCG overestimates low Alb (<25 g/L); BCP underestimates in hemodialysis. Prealbumin/transthyretin (~2d t½, acute nutrition, negative APR). Positive APRs: CRP, AAT (↓ in emphysema/cirrhosis), Haptoglobin (↓ in hemolysis!), Ceruloplasmin (↓ in Wilson!), Fibrinogen. Negative APRs ('PATR'): Prealbumin, Albumin, Transferrin, RBP. SPEP (pH 8.6): Alb, α1, α2, β, γ.",
      siValue: "TP 60–80 g/L · Alb 35–50 g/L · Biuret 540 nm",
      examTrap:
        "SPEP sharp spike between β & γ = check if PLASMA (fibrinogen!) was accidentally run instead of SERUM before calling a Myeloma M-spike! True M-spike → reflex IFE; Nephrotic = ↓↓Alb + ↑↑α2; Cirrhosis = β–γ bridging!",
    },
  ],
  questions: [
    {
      id: "cc5-q1",
      discipline: "chemistry",
      moduleId: "cc-5",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "An asymptomatic 52-year-old Canadian outpatient undergoes routine diabetes screening using properly processed venous specimens: Fasting Plasma Glucose (FPG, 10-hour fast) = 6.5 mmol/L and HbA1c = 6.2% (normal CBC, no hemoglobinopathy). According to current Diabetes Canada SI Clinical Practice Guidelines, how are these results classified, and what are the diagnostic thresholds for Diabetes Mellitus?",
      options: [
        "Normal glycemia; Diabetes Canada requires FPG ≥7.8 mmol/L or HbA1c ≥7.0% to diagnose Diabetes Mellitus",
        "Prediabetes (Impaired Fasting Glucose 6.1–6.9 mmol/L and prediabetes HbA1c 6.0–6.4%); Diabetes Mellitus requires FPG ≥7.0 mmol/L, 2h 75g OGTT ≥11.1 mmol/L, or HbA1c ≥6.5%",
        "Confirmed Diabetes Mellitus because both FPG ≥6.1 mmol/L and HbA1c ≥6.0% exceed Canadian diagnostic cutoffs",
        "Prediabetes only on HbA1c because Canadian Impaired Fasting Glucose begins at 5.6 mmol/L while FPG 6.5 mmol/L already diagnoses Diabetes Mellitus",
      ],
      correctIndex: 1,
      analogyRationale:
        "Fuel Delivery Gauge (Diabetes Canada SI Update)! Lock in the exact Canadian thresholds: Diabetes Mellitus is diagnosed at FPG ≥7.0 mmol/L, 2h 75g OGTT ≥11.1 mmol/L, Random ≥11.1 mmol/L with classic symptoms, or HbA1c ≥6.5% (confirmed on another day if asymptomatic). Canadian Prediabetes sits at IFG 6.1–6.9 mmol/L, IGT 7.8–11.0 mmol/L, and HbA1c 6.0–6.4% — higher than US ADA starting points (5.6 mmol/L and 5.7%)! So FPG 6.5 mmol/L and HbA1c 6.2% sit squarely in Canadian Prediabetes!",
      distractorNotes: [
        "Option A sets every Diabetes Canada cutoff too high — 7.8 mmol/L is the start of Impaired Glucose Tolerance on a 2h OGTT, not the FPG diabetes cutoff (≥7.0 mmol/L), and HbA1c diabetes starts at ≥6.5%.",
        "Option C confuses Canadian prediabetes lower limits (6.1 mmol/L and 6.0%) with full Diabetes Mellitus diagnostic cutoffs (≥7.0 mmol/L and ≥6.5%).",
        "Option D mixes US ADA prediabetes IFG (5.6 mmol/L) with an invented diabetes cutoff of 6.5 mmol/L.",
      ],
      sourceCitation:
        "Diabetes Canada Clinical Practice Guidelines (Diagnosis & Classification in SI Units); Bishop Clinical Chemistry 9th Ed. (2023), Ch. 9; CAMLPR DACUM EI-1.",
      is2026Update: true,
      canadaUpdateNote:
        "Diabetes Canada SI cutoffs: Diabetes = FPG ≥7.0, 2h OGTT ≥11.1, HbA1c ≥6.5%; Canadian Prediabetes = IFG 6.1–6.9 mmol/L and HbA1c 6.0–6.4% (distinct from US ADA 5.6 / 5.7%).",
      difficulty: "foundational",
    },
    {
      id: "cc5-q2",
      discipline: "chemistry",
      moduleId: "cc-5",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "A pregnant woman at 26 weeks gestation completes Diabetes Canada's preferred two-step screening for Gestational Diabetes Mellitus (GDM). Her non-fasting 50g Glucose Challenge Test (GCT) 1-hour plasma glucose is 9.4 mmol/L. She returns for a fasting 75g OGTT showing: Fasting = 5.5 mmol/L, 1-hour = 10.2 mmol/L, and 2-hour = 8.4 mmol/L. What is the correct interpretation?",
      options: [
        "Diagnostic of Gestational Diabetes Mellitus — the 50g GCT (7.8–11.0 mmol/L) properly triggered the 75g OGTT, and ANY SINGLE value meeting/exceeding ≥5.3 (fasting), ≥10.6 (1h), or ≥9.0 (2h) mmol/L confirms GDM",
        "Normal pregnancy screen — GDM requires at least TWO of the three 75g OGTT values to exceed thresholds",
        "Indeterminate — repeat an HbA1c immediately because HbA1c ≥6.5% is the preferred diagnostic test for GDM at 26 weeks",
        "The 75g OGTT was unnecessary because any 50g GCT value ≥7.8 mmol/L already diagnoses GDM immediately",
      ],
      correctIndex: 0,
      analogyRationale:
        "Diabetes Canada Two-Step GDM Rule! Step 1 (50g non-fasting GCT at 1h): <7.8 mmol/L = normal; 7.8–11.0 mmol/L (here 9.4!) = reflex to Step 2 fasting 75g OGTT; ≥11.1 mmol/L = immediate GDM without needing the 75g OGTT. In Step 2 (75g OGTT), meeting or exceeding ANY ONE of Fasting ≥5.3, 1h ≥10.6, or 2h ≥9.0 mmol/L diagnoses GDM! Here, Fasting = 5.5 mmol/L exceeds 5.3 mmol/L → GDM is confirmed!",
      distractorNotes: [
        "Option B applies an outdated 100g 3-hour OGTT 'two-abnormal-values' rule rather than Diabetes Canada's modern 75g OGTT 'any one abnormal value' rule.",
        "Option C is a major trap — HbA1c is NOT used to diagnose gestational diabetes (physiologic RBC turnover changes in pregnancy make it unreliable for acute 24–28 week GDM screening).",
        "Option D confuses the Step 1 reflex threshold (7.8 mmol/L) with the immediate diagnostic threshold (≥11.1 mmol/L).",
      ],
      sourceCitation:
        "Diabetes Canada Clinical Practice Guidelines (Diabetes and Pregnancy); Bishop Clinical Chemistry 9th Ed. (2023), Ch. 9; CAMLPR DACUM EI-1.",
      difficulty: "case",
    },
    {
      id: "cc5-q3",
      discipline: "chemistry",
      moduleId: "cc-5",
      dacumDomain: "EI",
      dacumCode: "EI-4",
      stem: "A 22-year-old patient with Type 1 diabetes is admitted in severe Diabetic Ketoacidosis (DKA: glucose 29.4 mmol/L, arterial pH 7.14, HCO₃⁻ 10 mmol/L, Anion Gap 28 mmol/L). Twelve hours after starting intravenous insulin and fluids, his arterial pH improves to 7.34 and quantitative blood β-hydroxybutyrate drops dramatically from 7.2 to 2.1 mmol/L — yet a bedside urine nitroprusside ketone strip paradoxically jumps from 1+ to 3+! Which biochemical mechanism explains this apparent contradiction?",
      options: [
        "Intravenous insulin directly reacts with sodium nitroprusside reagent pads to produce a false-positive purple color",
        "The patient has progressed from DKA into Hyperosmolar Hyperglycemic State (HHS), which generates massive urine acetone",
        "Urine nitroprusside strips detect ONLY acetoacetate and acetone (NOT β-hydroxybutyrate); as insulin resolves acidosis, predominant β-hydroxybutyrate oxidizes back into acetoacetate, causing urine strips to darken during recovery",
        "Blood β-hydroxybutyrate enzymatic assays suffer severe negative interference from rising plasma bicarbonate during insulin therapy",
      ],
      correctIndex: 2,
      analogyRationale:
        "Classic Canadian DKA Bench Trap! During severe DKA, high cellular NADH/NAD⁺ ratios force ketone equilibrium heavily toward β-hydroxybutyrate (often >75–85% of total ketones!). Nitroprusside reagent strips (and Acetest tablets) react ONLY with acetoacetate (strongly) and acetone (weakly), completely ignoring β-hydroxybutyrate! As insulin reverses DKA, β-hydroxybutyrate converts back into acetoacetate before clearing — making urine strips look paradoxically WORSE (1+ → 3+) right when the patient is recovering! That is why Diabetes Canada prioritizes quantitative blood β-hydroxybutyrate!",
      distractorNotes: [
        "Option A is chemically false — insulin does not react with nitroprusside pads.",
        "Option B misunderstands HHS — HHS occurs mainly in Type 2 DM with extreme glucose (≥33.3 mmol/L), high osmolality (≥320 mmol/kg), and MINIMAL/ABSENT ketones.",
        "Option D is false — enzymatic β-hydroxybutyrate dehydrogenase accurately reflects true declining ketone burden.",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 9 (Ketone Bodies & DKA); Diabetes Canada DKA Clinical Guidelines; CAMLPR DACUM EI-4 & PT-4.",
      difficulty: "case",
    },
    {
      id: "cc5-q4",
      discipline: "chemistry",
      moduleId: "cc-5",
      dacumDomain: "EI",
      dacumCode: "EI-4",
      stem: "A 46-year-old man with Type 2 diabetes and hereditary spherocytosis (chronic hemolytic anemia: Hb 94 g/L, reticulocytes 14%, haptoglobin <0.08 g/L, serum albumin 42 g/L) has verified hexokinase fasting plasma glucoses of 10.4 and 11.2 mmol/L over the past two months, yet his HbA1c reads an unexpectedly normal 5.0%. What caused the discordant HbA1c, and which laboratory test best assesses his recent glycemic control?",
      options: [
        "Hereditary spherocytosis prolongs red blood cell lifespan past 180 days, causing falsely high HbA1c; order a 50g Glucose Challenge Test",
        "Elevated plasma haptoglobin binds directly to glycated hemoglobin inside the HPLC column; switch to a urine Clinitest",
        "High serum albumin competitively inhibits hexokinase at 340 nm, making the fasting glucoses falsely elevated; trust the HbA1c of 5.0%",
        "Shortened red blood cell lifespan from active hemolysis reduces glucose exposure time, causing a FALSELY LOW HbA1c; assess 2–3 week glycemic control with serum Fructosamine (glycated albumin)",
      ],
      correctIndex: 3,
      analogyRationale:
        "90-Day Trip Odometer Pitfall! HbA1c measures non-enzymatic glucose attachment to the N-terminal valine of hemoglobin β-chains accumulated across a normal 120-day red cell lifespan. Active hemolysis (hereditary spherocytosis, warm AIHA, HbSS), acute blood loss, or recent transfusion slash RBC lifespan, yielding a FALSELY LOW HbA1c despite severe hyperglycemia! (Conversely, untreated iron or B12 deficiency prolongs RBC lifespan → falsely HIGH HbA1c.) With normal serum albumin (42 g/L), Serum Fructosamine (glycated serum proteins/albumin) reliably tracks the past 2–3 weeks of glycemic control!",
      distractorNotes: [
        "Option A reverses pathophysiology — hemolysis SHORTENS RBC lifespan (causing falsely LOW HbA1c, not high), and a 50g GCT is for gestational diabetes screening.",
        "Option B ignores that haptoglobin is near-zero (<0.08 g/L) in hemolysis and Clinitest is a nonspecific urine reducing-sugar test.",
        "Option C wrongly dismisses verified hexokinase hyperglycemia (albumin 42 g/L is completely normal and does not inhibit hexokinase!).",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 9 (Glycated Hemoglobin & Fructosamine); Diabetes Canada Guidelines; CAMLPR DACUM EI-4.",
      difficulty: "case",
    },
    {
      id: "cc5-q5",
      discipline: "chemistry",
      moduleId: "cc-5",
      dacumDomain: "PT",
      dacumCode: "PT-4",
      stem: "Why is the Hexokinase / Glucose-6-Phosphate Dehydrogenase (G6PD) assay considered the clinical chemistry reference method for plasma glucose rather than the Glucose Oxidase / Peroxidase (Trinder) colorimetric method, and what happens if whole blood sits unseparated at room temperature for 4 hours?",
      options: [
        "Hexokinase coupled to G6PD measures NADPH increase at 340 nm with superior specificity, whereas Glucose Oxidase/Peroxidase suffers FALSE-LOW interference from strong reducing agents (Vitamin C, uric acid, bilirubin); unseparated blood loses ~5–7% glucose/hour via cellular glycolysis",
        "Hexokinase requires oxygen electrodes unaffected by red cells, whereas Glucose Oxidase measures NADPH at 540 nm; unseparated blood gains ~5–7% glucose/hour from RBC release",
        "Hexokinase reacts nonspecifically with galactose and lactose like Clinitest, whereas Glucose Oxidase is the reference method; sodium fluoride stops glycolysis instantaneously within 30 seconds",
        "Hexokinase measures cupric ion chelation at 540 nm, whereas Glucose Oxidase blocks enolase; unseparated blood keeps glucose stable for 24 hours at room temperature",
      ],
      correctIndex: 0,
      analogyRationale:
        "Bench Methodology Goldmine! In the Hexokinase Reference Method, Hexokinase (requiring ATP and Mg²⁺) phosphorylates glucose to G6P, then G6PD oxidizes G6P while reducing NADP⁺ to NADPH, measured precisely as rising UV absorbance at 340 nm! By contrast, Glucose Oxidase (specific for β-D-glucose) makes H₂O₂; in the coupled Peroxidase/Trinder step, strong reducing agents (ascorbic acid/Vitamin C, uric acid, bilirubin, glutathione) compete for H₂O₂ and cause FALSELY LOW glucose! Pre-analytically, unspun blood drops ~5–7% glucose/hr from glycolysis (and grey-top NaF inhibits enolase slowly over 1–4 hours, so spinning SST/heparin tubes within 30 minutes is ideal!).",
      distractorNotes: [
        "Option B mixes up both wavelengths/methods AND reverses glycolysis (living RBCs/WBCs CONSUME glucose, dropping it 5–7%/hr!).",
        "Option C mischaracterizes hexokinase (it is highly specific, NOT a nonspecific copper-reduction test) and repeats the classic NaF myth (NaF takes 1–4 hours to fully block enolase!).",
        "Option D confuses Hexokinase with the Biuret total protein method (cupric ions at 540 nm) and ignores room-temp glycolysis.",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 9 (Methods of Glucose Determination & Specimen Stability); CAMLPR DACUM PT-4 & PT-9.",
      difficulty: "applied",
    },
    {
      id: "cc5-q6",
      discipline: "chemistry",
      moduleId: "cc-5",
      dacumDomain: "RC",
      dacumCode: "RC-3",
      stem: "A 33-year-old nurse arrives in the Emergency Department diaphoretic and confused. A promptly spun (12-minute) lithium-heparin plasma specimen yields a verified hexokinase glucose of 2.1 mmol/L (critical <2.5 mmol/L; analyzer QC in control). Paired blood collected during the episode reveals markedly elevated serum Insulin alongside UNDETECTABLE C-peptide. What is the mandatory immediate reporting action AND the clinical interpretation?",
      options: [
        "Hold the glucose result until C-peptide finishes repeating tomorrow; undetectable C-peptide confirms an endogenous pancreatic beta-cell insulinoma",
        "IMMEDIATELY telephone the verified critical glucose (2.1 mmol/L) to the ED physician with mandatory closed-loop read-back and LIS documentation (RC-3); high Insulin with undetectable C-peptide indicates surreptitious EXOGENOUS insulin administration",
        "Reject the glucose of 2.1 mmol/L automatically as room-temperature glycolysis because it was collected in lithium-heparin rather than grey-top NaF; high Insulin + undetectable C-peptide confirms reactive post-prandial hypoglycemia",
        "Post the glucose 2.1 mmol/L electronically to the EMR without phoning because the patient is already in the Emergency Department; undetectable C-peptide confirms Type 2 diabetes",
      ],
      correctIndex: 1,
      analogyRationale:
        "CAMLPR RC-3 + C-Peptide Detective! First, the specimen was spun cleanly within 12 minutes in a symptomatic patient (Whipple's triad!) — verified critical hypoglycemia (<2.5 mmol/L) risks seizures and coma, demanding IMMEDIATE telephone notification with closed-loop read-back (2 unique IDs, analyte, exact SI value, recipient name, date/time in LIS)! Second, endogenous proinsulin splits 1:1 into Insulin + C-peptide inside beta cells: Insulinoma yields ↑Insulin + ↑C-peptide, whereas commercial injected insulin contains NO C-peptide, suppressing endogenous secretion → ↑Insulin + ↓/undetectable C-peptide!",
      distractorNotes: [
        "Option A delays a life-threatening critical glucose notification AND reverses C-peptide physiology (insulinoma has HIGH C-peptide, not undetectable!).",
        "Option C wrongly rejects a freshly spun 12-minute plasma specimen (glycolysis is minimal when separated promptly!) and misinterprets undetectable C-peptide.",
        "Option D violates mandatory Canadian accreditation and CAMLPR RC-3 rules — electronic posting NEVER substitutes for immediate verbal read-back on critical values!",
      ],
      sourceCitation:
        "CAMLPR Clinical Chemistry DACUM RC-3 & EI-1 (Feb 2025); Bishop Clinical Chemistry 9th Ed. (2023), Ch. 9 (Hypoglycemia & C-Peptide); ISO 15189:2022.",
      difficulty: "case",
    },
    {
      id: "cc5-q7",
      discipline: "chemistry",
      moduleId: "cc-5",
      dacumDomain: "PT",
      dacumCode: "PT-9",
      stem: "A fasting EDTA plasma specimen from a patient with severe hypertriglyceridemia (TG 19.4 mmol/L) is left undisturbed in a refrigerator at 4°C overnight. The next morning, the technologist observes a thick, opaque CREAMY LAYER floating strictly at the top above a CRYSTAL-CLEAR infranatant. Which lipoprotein particle, primary structural apolipoprotein, and electrophoretic position explain this classic bench finding?",
      options: [
        "VLDL carrying endogenous liver triglycerides; ApoB-100; pre-beta region",
        "LDL carrying cholesteryl esters; ApoB-100; beta region",
        "Chylomicrons carrying exogenous dietary triglycerides; ApoB-48; remain at the origin",
        "HDL mediating reverse cholesterol transport; ApoA-I; alpha region",
      ],
      correctIndex: 2,
      analogyRationale:
        "Highway Freight Trucks — The 4°C Floating Cream Test! Chylomicrons are the largest, lowest-density (<0.95 g/mL) lipoprotein tankers, stuffed ~85–90% with exogenous dietary triglycerides and tagged with ApoB-48 (plus ApoC-II to activate lipoprotein lipase). Because they are so buoyant and huge, they stay at the ORIGIN on electrophoresis and float straight to the surface at 4°C as a thick creamy top cap! Clear infranatant proves pure hyperchylomicronemia (Fredrickson Type I, e.g., LPL or ApoC-II deficiency) — whereas VLDL clouds the entire infranatant uniformly!",
      distractorNotes: [
        "Option A (VLDL, ApoB-100, pre-β) produces UNIFORM turbidity throughout the plasma column with NO distinct floating cream layer.",
        "Option B (LDL, ApoB-100, β) is too small to scatter visible light, so even marked hypercholesterolemia leaves plasma crystal clear!",
        "Option D (HDL, ApoA-I, α) is the smallest, densest lipoprotein and never causes turbidity or a floating cream layer.",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 10 (Lipids and Lipoproteins: Standing Plasma Test & Apolipoproteins); CAMLPR DACUM PT-9 & EI-1.",
      difficulty: "applied",
    },
    {
      id: "cc5-q8",
      discipline: "chemistry",
      moduleId: "cc-5",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "A 55-year-old Canadian patient has a routine NON-FASTING lipid panel analyzed in SI units: Total Cholesterol = 6.10 mmol/L, HDL-Cholesterol = 1.10 mmol/L, and Triglycerides = 3.30 mmol/L (clear plasma). Under current Canadian Cardiovascular Society (CCS) guidelines, what are the calculated LDL-Cholesterol (Canadian SI Friedewald) and Non-HDL-Cholesterol?",
      options: [
        "Calculated LDL-C = 4.34 mmol/L; Non-HDL-C = 5.00 mmol/L (using TG ÷ 5)",
        "Calculated LDL-C cannot be reported because the patient was non-fasting; reject and recollect after a 12-hour fast",
        "Calculated LDL-C = 3.50 mmol/L; Non-HDL-C = 2.80 mmol/L",
        "Calculated LDL-C = 3.50 mmol/L; Non-HDL-C = 5.00 mmol/L (non-fasting screening is valid under CCS guidelines since TG <4.5 mmol/L)",
      ],
      correctIndex: 3,
      analogyRationale:
        "CCS 2026 Non-Fasting & Canadian SI Friedewald Math! First, CCS guidelines endorse NON-FASTING lipid panels as the routine Canadian default, and TG 3.30 mmol/L is safely below the 4.5 mmol/L Friedewald cutoff! Second, apply Canadian SI Friedewald using ÷ 2.2 (NEVER ÷ 5!): VLDL estimate = 3.30 ÷ 2.2 = 1.50 mmol/L. Then LDL-C = TC − HDL − (TG ÷ 2.2) = 6.10 − 1.10 − 1.50 = 3.50 mmol/L! Finally, Non-HDL-C = TC − HDL-C = 6.10 − 1.10 = 5.00 mmol/L!",
      distractorNotes: [
        "Option A applies the US mg/dL division factor (3.30 ÷ 5 = 0.66 → 4.34 mmol/L) to Canadian SI values — a classic CAMLPR unit trap!",
        "Option B enforces the obsolete mandatory 12-hour fasting rule that CCS replaced with routine non-fasting screening when TG ≤4.5 mmol/L.",
        "Option C nails LDL-C (3.50 mmol/L) but miscalculates Non-HDL-C by subtracting TG instead of just HDL-C (Non-HDL-C = TC − HDL-C = 5.00 mmol/L).",
      ],
      sourceCitation:
        "Canadian Cardiovascular Society (CCS) Dyslipidemia Guidelines; Bishop Clinical Chemistry 9th Ed. (2023), Ch. 10; CAMLPR DACUM EI-1.",
      is2026Update: true,
      canadaUpdateNote:
        "CCS 2026: Non-fasting lipid panels are standard in Canada; SI Friedewald uses LDL = TC − HDL − (TG ÷ 2.2) when TG <4.5 mmol/L, alongside Non-HDL-C = TC − HDL.",
      difficulty: "applied",
    },
    {
      id: "cc5-q9",
      discipline: "chemistry",
      moduleId: "cc-5",
      dacumDomain: "EI",
      dacumCode: "EI-4",
      stem: "A non-fasting Canadian outpatient lipid panel returns markedly lipemic plasma with: Total Cholesterol = 7.40 mmol/L, HDL-Cholesterol = 0.90 mmol/L, and Triglycerides = 6.60 mmol/L. What is the correct laboratory reporting action for LDL-Cholesterol under CCS guidelines?",
      options: [
        "Suppress calculated Friedewald LDL-C because TG ≥4.5 mmol/L invalidates Friedewald (falsely underestimates LDL); report Non-HDL-C (6.50 mmol/L) and/or ApoB / direct LDL-C, and recommend a 10–12 hour fasting repeat panel",
        "Calculate and release Friedewald LDL-C as 3.50 mmol/L using TG ÷ 2.2 because Friedewald remains valid up to TG 10.0 mmol/L",
        "Dilute the serum 1:2 with saline, divide Triglycerides by 2, and report the adjusted Friedewald LDL-C",
        "Cancel the entire lipid panel including Total Cholesterol and HDL-Cholesterol because Non-HDL-C is also invalid whenever TG ≥4.5 mmol/L",
      ],
      correctIndex: 0,
      analogyRationale:
        "Friedewald Emergency Brake (TG ≥4.5 mmol/L)! Above 4.5 mmol/L triglycerides (or when chylomicrons / Type III dysbetalipoproteinemia are present), the assumed VLDL TG-to-cholesterol ratio of 2.2 breaks down, causing Friedewald to falsely UNDERESTIMATE true LDL-C! Under CCS 2026 guidelines, suppress calculated LDL-C, report Non-HDL-C (TC − HDL = 7.40 − 0.90 = 6.50 mmol/L — completely valid even non-fasting and at high TG!) and/or direct ApoB or direct homogeneous LDL-C, and recommend a 10–12h fasting repeat! (Remember: if TG exceeds 10.0 mmol/L, flag acute pancreatitis risk!)",
      distractorNotes: [
        "Option B misstates the Friedewald limit — 4.5 mmol/L is the cutoff for Friedewald invalidity (10.0 mmol/L is the threshold where severe acute pancreatitis risk surges!).",
        "Option C invents an invalid mathematical fudge that cannot correct distorted chylomicron/VLDL ratios.",
        "Option D throws away Non-HDL-C (6.50 mmol/L), which is specifically endorsed by CCS because it stays accurate regardless of fasting status or elevated TG!",
      ],
      sourceCitation:
        "Canadian Cardiovascular Society (CCS) Dyslipidemia Guidelines; Bishop Clinical Chemistry 9th Ed. (2023), Ch. 10; CAMLPR DACUM EI-4.",
      is2026Update: true,
      canadaUpdateNote:
        "CCS 2026: Suppress Friedewald LDL-C whenever TG ≥4.5 mmol/L; report Non-HDL-C (TC − HDL) or ApoB and request a fasting lipid panel.",
      difficulty: "case",
    },
    {
      id: "cc5-q10",
      discipline: "chemistry",
      moduleId: "cc-5",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "Two 68-year-old men are evaluated simultaneously in a Canadian Emergency Department with non-hemolyzed specimens (male 99th percentile URL: hs-cTnI 34 ng/L, hs-cTnT 19 ng/L). Patient A (crushing substernal chest pain for 2 hours) shows 0h hs-cTnI = 16 ng/L → 2h hs-cTnI = 138 ng/L. Patient B (Stage 4 chronic kidney disease, non-ischemic ECG) shows 0h hs-cTnT = 44 ng/L → 3h hs-cTnT = 46 ng/L. How are these serial patterns interpreted under 2026 Canadian standards?",
      options: [
        "Patient B has a confirmed acute MI because his 0-hour troponin started above the 99th percentile, while Patient A requires CK-MB and LD-1/LD-2 to confirm MI",
        "Patient A demonstrates an acute rising hs-cTn delta (>99th percentile URL) consistent with Acute Myocardial Infarction (replacing obsolete CK-MB/myoglobin/LD), whereas Patient B's flat elevated plateau (<20% delta) indicates chronic stable myocardial injury in CKD",
        "Both patients have confirmed acute myocardial infarction because both have values above the 99th percentile URL",
        "Patient A cannot have an acute MI at 2 hours because cardiac troponin never rises until 6–12 hours after chest pain onset",
      ],
      correctIndex: 1,
      analogyRationale:
        "Heart-Wall Plumbing Alarm — Serial Delta Rules (2026 Canada Update)! High-sensitivity cardiac troponin rises within 1–3 hours of myocardial injury, peaks at 12–24 hours, and remains elevated for 7–10 days. Under the 4th Universal Definition of MI and Choosing Wisely Canada, Acute MI requires >99th sex-specific percentile URL PLUS an acute rising/falling serial delta (Patient A: 16 → 138 ng/L!) — completely replacing legacy CK-MB, myoglobin, and LD isoenzymes! Conversely, Patient B's elevated yet FLAT hs-cTnT (44 → 46 ng/L, <20% change) is classic chronic stable myocardial injury seen in CKD or chronic heart failure!",
      distractorNotes: [
        "Option A confuses a static CKD baseline elevation with acute MI and wrongly revives obsolete CK-MB/LD testing retired by Choosing Wisely Canada.",
        "Option C ignores the essential serial delta criterion separating acute myocardial injury from chronic stable CKD elevation.",
        "Option D cites the outdated 6–12 hour rise window of legacy conventional troponin assays — modern high-sensitivity troponin (ng/L) rises within 1–3 hours!",
      ],
      sourceCitation:
        "4th Universal Definition of MI; Choosing Wisely Canada & CSCC hs-cTn Guidelines; Bishop Clinical Chemistry 9th Ed. (2023), Ch. 20; CAMLPR DACUM EI-1.",
      is2026Update: true,
      canadaUpdateNote:
        "2026 Canada Standard: Serial 0h/1h–3h hs-cTn (ng/L, sex-specific 99th URL) completely replaces obsolete CK-MB, myoglobin, and LD isoenzymes for AMI diagnosis.",
      difficulty: "case",
    },
    {
      id: "cc5-q11",
      discipline: "chemistry",
      moduleId: "cc-5",
      dacumDomain: "PT",
      dacumCode: "PT-4",
      stem: "A 61-year-old woman presents to a Canadian Emergency Department with classic ischemic chest pain and ST-segment depression, yet her initial high-sensitivity cardiac Troponin T (hs-cTnT) run on a streptavidin-biotin sandwich immunoassay returns an unexpectedly normal 8 ng/L (female 99th percentile URL 14 ng/L). Medication review reveals she takes 10 mg/day over-the-counter Biotin (Vitamin B7) for hair health, AND the phlebotomy note flags 3+ hemolysis on the tube. How do BOTH high-dose Biotin and in vitro Hemolysis affect hs-cTnT?",
      options: [
        "Both high-dose biotin and hemolysis cause FALSELY HIGH hs-cTnT, so a reading of 8 ng/L definitively rules out myocardial infarction",
        "High-dose biotin causes falsely HIGH hs-cTnT while hemolysis has zero impact on Troponin T",
        "BOTH high-dose biotin (saturating streptavidin-biotin capture sites in sandwich immunoassays) and in vitro hemolysis (RBC proteases degrading cTnT) cause FALSELY LOW hs-cTnT — risking a missed acute MI!",
        "Hemolysis causes falsely high hs-cTnT from red cell troponin leakage, while biotin only interferes with spectrophotometric Biuret total protein",
      ],
      correctIndex: 2,
      analogyRationale:
        "Two Deadly False-LOW hs-cTnT Traps! First, RBCs do NOT contain cardiac troponin — instead, hemolysis releases intracellular proteases that cleave cardiac Troponin T, driving a FALSELY LOW hs-cTnT! Second, mega-dose Biotin (Vitamin B7, 5–10+ mg/day) floods streptavidin-coated capture beads in sandwich immunoassays, blocking the biotinylated antibody-troponin sandwich from binding and creating a FALSELY LOW hs-cTnT (while competitive immunoassays like Free T4 can turn falsely HIGH!). Either trap can mask a lethal AMI — reject hemolyzed hs-cTnT tubes and alert the clinician about biotin interference immediately!",
      distractorNotes: [
        "Option A reverses the direction of BOTH interferences — releasing a false-low 8 ng/L here could fatally discharge an active AMI patient!",
        "Option B reverses biotin's sandwich-immunoassay direction (sandwich = false LOW; competitive = false HIGH) and misses hemolysis proteolytic degradation of cTnT.",
        "Option D invents nonexistent cardiac troponin inside red blood cells and confuses immunoassays with colorimetric Biuret chemistry.",
      ],
      sourceCitation:
        "Health Canada / FDA Biotin Immunoassay Safety Advisory; Bishop Clinical Chemistry 9th Ed. (2023), Ch. 20 (Cardiac Troponin Interferences); CAMLPR DACUM PT-4 & PT-9.",
      difficulty: "case",
    },
    {
      id: "cc5-q12",
      discipline: "chemistry",
      moduleId: "cc-5",
      dacumDomain: "EI",
      dacumCode: "EI-4",
      stem: "A 74-year-old man with chronic heart failure managed on sacubitril/valsartan (Entresto, a neprilysin inhibitor/ARB) visits the Emergency Department with worsening shortness of breath. The physician wants a natriuretic peptide assay to help evaluate acute decompensated heart failure versus a COPD flare. Which biomarker should be ordered, why, and what specimen tube is required if active BNP is tested?",
      options: [
        "Order active BNP in a glass red-top serum tube because sacubitril selectively increases NT-proBNP degradation",
        "Order hs-CRP because levels >10 mg/L specifically diagnose acute congestive heart failure over COPD",
        "Order either BNP or NT-proBNP interchangeably because sacubitril has no effect on either peptide, and both are stable in plain serum for 48 hours",
        "Order NT-proBNP because neprilysin inhibition by sacubitril blocks breakdown of active BNP (causing falsely elevated BNP) while NT-proBNP remains accurate; if active BNP is tested in other patients, it requires a plastic EDTA plasma tube",
      ],
      correctIndex: 3,
      analogyRationale:
        "Ventricular Stretch Alarm + Entresto Trap! Ventricular myocytes cleave proBNP 1:1 into active BNP (half-life ~20 min, degraded by neprilysin, unstable in glass/serum → requires plastic lavender EDTA plasma!) and inactive NT-proBNP (half-life ~1–2h, NOT cleaved by neprilysin, stable in serum or plasma). Both have superb negative predictive value to rule OUT acute CHF! Because sacubitril inhibits neprilysin, active BNP rises artifactually as a drug effect — leaving NT-proBNP as the accurate heart-failure monitor!",
      distractorNotes: [
        "Option A reverses neprilysin pharmacology AND chooses the worst container for BNP (glass/serum rapidly activates kallikrein degradation of active BNP!).",
        "Option B misapplies hs-CRP — >10 mg/L reflects acute infection/systemic inflammation (not specific CHF) and hs-CRP <1 / 1–3 / >3 mg/L is for chronic cardiovascular risk stratification.",
        "Option C misses both the sacubitril/valsartan BNP elevation trap and BNP's strict plastic EDTA plasma stability requirement.",
      ],
      sourceCitation:
        "CCS Heart Failure Guidelines; Bishop Clinical Chemistry 9th Ed. (2023), Ch. 20 (Natriuretic Peptides); CAMLPR DACUM EI-4 & PT-4.",
      difficulty: "applied",
    },
    {
      id: "cc5-q13",
      discipline: "chemistry",
      moduleId: "cc-5",
      dacumDomain: "PT",
      dacumCode: "PT-4",
      stem: "Which statement accurately pairs the clinical chemistry principles and analytical pitfalls of Total Protein and Albumin measurement in Canadian SI units?",
      options: [
        "Biuret Total Protein (60–80 g/L) uses alkaline cupric (Cu²⁺) ions binding ≥2 peptide bonds (violet at 540 nm; plasma reads 3–5 g/L higher than serum due to fibrinogen); BCG Albumin (35–50 g/L) slightly overestimates at low albumin (<25 g/L), whereas BCP underestimates in hemodialysis patients",
        "Biuret Total Protein uses acidic cuprous (Cu⁺) ions reacting with free single amino acids at 340 nm; serum reads 3–5 g/L higher than plasma because clotting releases fibrinogen",
        "Kjeldahl is the routine high-throughput automated method on hospital chemistry analyzers, while Biuret requires acid digestion and multiplication of nitrogen by 6.25",
        "BCG Albumin underestimates low albumin due to globulin interference, whereas BCP Albumin overestimates in chronic renal failure patients on hemodialysis",
      ],
      correctIndex: 0,
      analogyRationale:
        "Building Blocks & Transport Taxis Methodology! Lock in every detail: Biuret uses ALKALINE CUPRIC (Cu²⁺) ions chelating at least TWO peptide bonds (tripeptides and larger — never free amino acids or dipeptides!) forming a violet complex at ~540 nm! Plasma Total Protein runs 3–5 g/L higher than serum because plasma retains fibrinogen (~2–4 g/L) consumed during clotting! For Albumin (35–50 g/L, ~80% of plasma oncotic pressure): Bromocresol Green (BCG) cross-reacts slowly with α/β globulins and OVERESTIMATES low albumin (<25 g/L), while Bromocresol Purple (BCP) is more specific yet UNDERESTIMATES in hemodialysis/uremic patients (CMPF toxins compete for binding)!",
      distractorNotes: [
        "Option B gets four facts backwards: Biuret uses ALKALINE CUPRIC (Cu²⁺, NOT acidic Cu⁺), ignores free amino acids, reads at 540 nm (not 340 nm), and PLASMA (not serum!) contains fibrinogen.",
        "Option C swaps Kjeldahl (the labor-intensive reference nitrogen × 6.25 method) with Biuret (the routine automated hospital method).",
        "Option D reverses the exact clinical biases of BCG (overestimates low albumin) and BCP (underestimates in hemodialysis).",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 6 (Proteins: Biuret, Kjeldahl, BCG & BCP Methods); CAMLPR DACUM PT-4.",
      difficulty: "foundational",
    },
    {
      id: "cc5-q14",
      discipline: "chemistry",
      moduleId: "cc-5",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "A hospitalized patient with acute bacterial pneumonia and severe systemic inflammation has markedly elevated C-Reactive Protein (CRP 185 mg/L). Which combination accurately pairs a NEGATIVE acute-phase reactant (which drops during inflammation) with the two POSITIVE acute-phase reactants that paradoxically PLUMMET in intravascular hemolysis and Wilson's disease, respectively?",
      options: [
        "Negative APR: Fibrinogen · Drops in hemolysis: Transferrin · Drops in Wilson's disease: Prealbumin",
        "Negative APR: Prealbumin (transthyretin) and Transferrin · Drops in intravascular hemolysis: Haptoglobin · Drops in Wilson's disease: Ceruloplasmin",
        "Negative APR: Alpha-1 Antitrypsin · Drops in intravascular hemolysis: Ceruloplasmin · Drops in Wilson's disease: Haptoglobin",
        "Negative APR: C-Reactive Protein · Drops in intravascular hemolysis: Albumin · Drops in Wilson's disease: Alpha-2 Macroglobulin",
      ],
      correctIndex: 1,
      analogyRationale:
        "Acute-Phase Reactants — 'PATR' Drops & Two Famous Paradoxes! Remember 'PATR' for Negative Acute-Phase Reactants that FALL during inflammation: Prealbumin (transthyretin, ~2-day half-life nutritional gauge — always pair with CRP!), Albumin, Transferrin (iron taxi — rises in iron deficiency, falls in inflammation!), and Retinol-Binding Protein! Positive APRs RISE in inflammation (CRP, α1-antitrypsin, fibrinogen, ferritin, haptoglobin, ceruloplasmin) — EXCEPT for two huge exam paradoxes: Haptoglobin binds free Hb and PLUMMETS near zero in intravascular hemolysis, while copper-carrying Ceruloplasmin PLUMMETS in autosomal recessive Wilson's disease!",
      distractorNotes: [
        "Option A wrongly calls fibrinogen a negative APR (fibrinogen is a classic POSITIVE APR driving ↑ESR!) and scrambles the two disease markers.",
        "Option C wrongly calls α1-antitrypsin a negative APR (it is a positive APR whose genetic deficiency causes emphysema/cirrhosis!) and swaps haptoglobin with ceruloplasmin.",
        "Option D wrongly calls CRP a negative APR (CRP is the quintessential fast-rising POSITIVE APR!).",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 6 (Plasma Proteins & Acute-Phase Reactants); CAMLPR DACUM EI-1.",
      difficulty: "applied",
    },
    {
      id: "cc5-q15",
      discipline: "chemistry",
      moduleId: "cc-5",
      dacumDomain: "RC",
      dacumCode: "RC-5",
      stem: "Two Serum Protein Electrophoresis (SPEP, pH 8.6) densitometer tracings arrive on your review screen. Tracing 1 (Total Protein 74 g/L, Albumin 42 g/L) shows a crisp, narrow spike sitting strictly between the beta and gamma bands on a specimen collected in a mint-green lithium-heparin tube. Tracing 2 (verified clotted serum; Total Protein 106 g/L, Albumin 30 g/L) shows a tall, narrow 'church-spire' spike in the gamma region. What is the correct laboratory evaluation and referral action under CAMLPR RC-5?",
      options: [
        "Report both Tracing 1 and Tracing 2 immediately as confirmed Multiple Myeloma without additional testing",
        "Classify Tracing 1 as Nephrotic Syndrome (↑↑α2-macroglobulin) and Tracing 2 as Cirrhosis (polyclonal β–γ bridging)",
        "Reject Tracing 1 as a plasma FIBRINOGEN artifact (recollect clotted SERUM!), and refer/reflex Tracing 2 for Immunofixation Electrophoresis (IFE) and Serum Free Light Chains to confirm and type the monoclonal M-protein",
        "Acidify both specimens to pH 4.2 and re-run electrophoresis because immunoglobulins only migrate toward the anode in acidic buffer",
      ],
      correctIndex: 2,
      analogyRationale:
        "SPEP Detective + CAMLPR RC-5 Reflex Referral! On pH 8.6 alkaline SPEP (5 bands from anode to cathode: Albumin, α1, α2, β, γ), Tracing 1 is the classic pre-analytical trap: PLASMA (mint-green Li-heparin!) still contains FIBRINOGEN, which migrates as a sharp fake M-spike right between β and γ (and bumps Biuret TP by 3–5 g/L)! Reject and recollect true clotted SERUM! Tracing 2 (confirmed serum, inverted A/G ratio: TP 106 g/L, Alb 30 g/L, tall narrow γ 'church-spire') is a true suspected Monoclonal Gammopathy / Multiple Myeloma → under CAMLPR RC-5, initiate reflex Immunofixation Electrophoresis (IFE) + Serum Free Light Chains (κ/λ) and refer to pathology/hematopathology!",
      distractorNotes: [
        "Option A misses the plasma fibrinogen artifact in Tracing 1 AND skips mandatory IFE confirmation/typing in Tracing 2 (SPEP alone cannot identify heavy/light chain class!).",
        "Option B mixes up the other two high-yield SPEP patterns — Nephrotic Syndrome shows ↓↓Albumin + towering ↑↑α2-globulin (giant α2-macroglobulin), while Cirrhosis shows ↓Albumin + polyclonal β–γ bridging (IgA)!",
        "Option D is electrophoretically invalid — routine SPEP runs at alkaline pH 8.6 so proteins carry net negative charge.",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 6 (Serum Protein Electrophoresis & Immunofixation); CAMLPR DACUM RC-5 & PT-9 (Feb 2025).",
      difficulty: "case",
    },
  ],
  sources: [
    "CAMLPR Clinical Chemistry Competency Profile & DACUM Table (Feb 2025): EI-1, EI-2, EI-4, EI-6, PT-1, PT-4, PT-7, PT-9, RC-1, RC-2, RC-3, RC-5",
    "Bishop ML, Fody EP, Van Siclen C, Mistler JM, Moy M. Clinical Chemistry: Principles, Techniques, and Correlations, 9th Ed. (2023), Ch. 6 (Proteins and Heme), Ch. 9 (Carbohydrates), Ch. 10 (Lipids and Lipoproteins) & Ch. 20 (Cardiac Function)",
    "Diabetes Canada Clinical Practice Guidelines (Canadian SI Diagnostic & Prediabetes Cutoffs, 2-Step GDM, DKA Blood β-Hydroxybutyrate)",
    "Canadian Cardiovascular Society (CCS) Dyslipidemia & Heart Failure Guidelines (Non-Fasting Lipid Default, SI Friedewald TG ÷ 2.2 / Cutoff 4.5 mmol/L, Non-HDL-C, ApoB, Lp(a), NT-proBNP vs. BNP)",
    "Choosing Wisely Canada, CSCC & 4th Universal Definition of Myocardial Infarction (hs-cTnI/T in ng/L, Sex-Specific 99th Percentile URLs, Serial 0h/1h–3h Delta Replacing Obsolete CK-MB/Myoglobin/LD)",
    "Health Canada / FDA Biotin Immunoassay Safety Advisory & The Michener Institute ML7111 Clinical Chemistry Review Topic Checklist",
  ],
};
