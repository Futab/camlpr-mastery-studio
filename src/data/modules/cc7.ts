import type { StudyModule } from "@/types/portal";

export const CC7_MODULE: StudyModule = {
  id: "cc-7",
  code: "CC-7",
  discipline: "chemistry",
  order: 7,
  title: "Liver Function, Bilirubin Metabolism, Pancreas & Enzymology",
  subtitle:
    "Pre-hepatic vs. hepatic vs. obstructive jaundice, ALT/AST/ALP/GGT patterns, lipase vs. amylase.",
  status: "ready",
  releasePhase: 5,
  estimatedMinutes: 90,
  dacumDomains: ["EI", "PT", "RC"],
  dacumSummary:
    "Covers CAMLPR Clinical Chemistry DACUM Evaluation and Interpretation (EI-1, EI-2, EI-4, EI-6), Preparation and Testing (PT-1, PT-4, PT-7, PT-9), and Reporting and Communication (RC-1, RC-2, RC-3, RC-5): heme catabolism and bilirubin metabolism (lipid-soluble albumin-bound unconjugated bilirubin vs. hepatic UGT1A1 conjugation vs. water-soluble conjugated bilirubin, delta bilirubin, and intestinal urobilinogen); pre-hepatic (hemolysis), inherited hepatic (Gilbert, Crigler-Najjar, Dubin-Johnson, Rotor), acquired hepatocellular, and post-hepatic obstructive jaundice differentials; Jendrassik-Grof diazo vs. neonatal direct spectrophotometry, strict light protection, and neonatal kernicterus phototherapy; clinical enzymology kinetics (zero-order [S] >> Km vs. first-order, Michaelis-Menten Km/Vmax, substrate depletion curve detection and dilution); hepatocellular vs. cholestatic patterns (IFCC P5P-supplemented ALT/AST, AST:ALT > 2 alcoholic injury, ALP isoenzymes confirmed with GGT or 5'-nucleotidase); hepatic synthetic failure (albumin vs. PT/INR) and chilled STAT plasma ammonia (ice-water slurry, non-hemolyzed, smoke-free collection); 2026 Choosing Wisely Canada lipase-alone pancreatitis standard, macroamylase (elevated serum / normal urine amylase), LDH hemolysis and LDH-1/LDH-2 flip, and CK isoenzymes in rhabdomyolysis.",
  audioUrl: "/audio/cc-7.mp3",
  audioDurationSec: 1560,
  podcastChapters: [
    {
      index: 0,
      title: "The Bilirubin Refinery Highway: Heme Breakdown & Jaundice Subtypes",
      startSec: 0,
      analogyId: "cc7-a1",
      treeId: "cc7-tree-1",
      summary:
        "Heme to albumin-bound unconjugated bilirubin, hepatic UGT1A1 conjugation to water-soluble conjugated bilirubin, gut urobilinogen, and pre-hepatic vs. hepatic vs. obstructive jaundice urine and stool patterns.",
    },
    {
      index: 1,
      title: "Inherited Jaundice, Diazo Chemistry, Light Protection & Neonatal Kernicterus",
      startSec: 260,
      analogyId: "cc7-a1",
      treeId: "cc7-tree-1",
      summary:
        "Gilbert, Crigler-Najjar, Dubin-Johnson, Rotor, and delta bilirubin; Jendrassik-Grof caffeine accelerator vs. neonatal direct spectrophotometry; strict foil light protection and blue-light phototherapy.",
    },
    {
      index: 2,
      title: "Factory Assembly Line Kinetics: Zero-Order, Michaelis-Menten & Substrate Depletion",
      startSec: 520,
      analogyId: "cc7-a2",
      treeId: "cc7-tree-2",
      summary:
        "Zero-order vs. first-order enzyme kinetics, Michaelis-Menten Km and Vmax, cofactors and chelator traps, continuous 340 nm NADH monitoring, and catching falsely low substrate depletion via curve inspection and saline dilution.",
    },
    {
      index: 3,
      title: "Liver Injury Blueprint: ALT, AST, ALP, GGT, Synthetic Failure & Chilled Ammonia",
      startSec: 780,
      analogyId: "cc7-a2",
      treeId: "cc7-tree-1",
      summary:
        "Cytoplasmic ALT vs. mitochondrial AST (AST:ALT > 2 in alcoholic liver disease and hemolysis trap), IFCC P5P standardization, ALP confirmed by GGT or 5'-NT, albumin vs. PT/INR, and STAT ice-slurry plasma ammonia.",
    },
    {
      index: 4,
      title: "Pancreatic Fire Alarm & Tissue Isoenzymes: Choosing Wisely Lipase, Macroamylase, LDH & CK",
      startSec: 1040,
      analogyId: "cc7-a3",
      treeId: "cc7-tree-2",
      summary:
        "2026 Choosing Wisely Canada Lipase-alone standard for acute pancreatitis, Macroamylase (high serum with normal or low urine amylase), LDH-1/LDH-2 hemolysis flip, and CK-MM rhabdomyolysis vs. hs-Troponin.",
    },
    {
      index: 5,
      title: "Oral Rapid-Fire Drill: 5 Liver, Bilirubin, Kinetics & Pancreas Sprints",
      startSec: 1300,
      analogyId: "cc7-a1",
      treeId: "cc7-tree-2",
      summary:
        "Sam sprints through five high-yield Canadian SI CAMLPR bench scenarios spanning obstructive vs. pre-hepatic jaundice, substrate depletion, alcoholic AST:ALT with chilled ammonia, Choosing Wisely Lipase, and Macroamylase.",
    },
  ],
  podcastTranscript: [
    // === CHAPTER 0: The Bilirubin Refinery Highway: Heme Breakdown & Jaundice Subtypes (Turns 1-10) ===
    {
      id: "cc7-t01",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Welcome back to Clinical Chemistry Module Seven! Today we conquer four massive Canadian CAMLPR pillars: Liver Function, Bilirubin Metabolism, Clinical Enzymology, and Pancreatic Biomarkers. Grab a hot coffee and picture the liver as a huge coastal waste-refinery sitting right along a bustling shipping highway.",
    },
    {
      id: "cc7-t02",
      speaker: "Sam",
      chapterIndex: 0,
      text: "A waste-refinery highway! I love that mental picture already, Maya, because I always mix up which bilirubin enters urine, why obstructive stools turn clay-colored, and how pre-hepatic differs from hepatic jaundice. Walk me straight from heme breakdown to the toilet bowl!",
    },
    {
      id: "cc7-t03",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Every day, aging red blood cells hit one hundred twenty days and pull into splenic macrophage salvage yards. Those macrophages break heme rings into green biliverdin and yellow unconjugated bilirubin. Picture unconjugated bilirubin as oily crude grease: lipid-soluble and water-insoluble! Because crude grease cannot dissolve in blood plasma, it rides strapped onto albumin flatbed trucks straight to the liver refinery.",
    },
    {
      id: "cc7-t04",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Hold on! Because unconjugated bilirubin is oily crude grease strapped tightly onto massive albumin flatbed trucks, can it ever squeeze through the kidney glomerulus into urine?",
    },
    {
      id: "cc7-t05",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "NEVER! Etch that rule in stone for CAMLPR: unconjugated bilirubin is lipid-soluble and albumin-bound, so it NEVER crosses the glomerulus into urine! Even when a hemolytic patient glows neon yellow with a towering indirect bilirubin, urine bilirubin stays strictly NEGATIVE. Once those albumin trucks pull into the hepatocyte loading bay, our vital packaging enzyme U D P glucuronyl transferase, encoded by the U G T one A one gene, snaps water-soluble glucuronic acid tags onto the bilirubin.",
    },
    {
      id: "cc7-t06",
      speaker: "Sam",
      chapterIndex: 0,
      text: "So hepatic conjugation transforms oily crude grease into water-soluble shipping crates called conjugated or direct bilirubin, specifically monoglucuronide and diglucuronide! Where do those packaged crates travel next?",
    },
    {
      id: "cc7-t07",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Healthy hepatocytes actively pump conjugated bilirubin into tiny bile canaliculi, down the common bile duct, and straight into the small intestine alongside bile salts. Inside the gut, normal intestinal bacteria unpack those crates and reduce bilirubin into colorless urobilinogen. Roughly eighty percent oxidizes into brown stercobilin giving stool its normal rich brown color, ten to twenty percent recycles back to the liver through the enterohepatic circulation, and a small trace escapes into normal urine.",
    },
    {
      id: "cc7-t08",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Our Canadian S I adult reference sits under twenty micromoles per litre for total bilirubin and under five for direct, with visible jaundice above roughly thirty-five micromoles per litre! Remember old textbooks multiply milligrams per decilitre by seventeen point one. Compare the three traffic jams!",
    },
    {
      id: "cc7-t09",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Traffic Jam One is PRE-HEPATIC jaundice BEFORE the refinery, classically hemolytic anemia, sickle crisis, or ineffective erythropoiesis. Massive red cell destruction floods the highway with oily crude grease far faster than normal hepatocytes can conjugate it. Result: skyrocketing UNCONJUGATED bilirubin, strictly NEGATIVE urine bilirubin, normal dark brown stools, and SKY-HIGH urine urobilinogen because the healthy liver still works overtime exporting extra conjugated bile down to gut bacteria!",
    },
    {
      id: "cc7-t10",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Sky-high indirect bilirubin, strictly negative urine bilirubin, and elevated urine urobilinogen equals pre-hepatic hemolysis, paired with crashing haptoglobin and high reticulocytes! Now contrast hepatic breakdown against a post-hepatic bile duct blockade!",
    },
    // === CHAPTER 1: Inherited Jaundice, Diazo Chemistry, Light Protection & Neonatal Kernicterus (Turns 11-20) ===
    {
      id: "cc7-t11",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Traffic Jam Two is HEPATIC hepatocellular injury like acute viral hepatitis, acetaminophen overdose, or cirrhosis. Injured hepatocytes struggle with both uptake and canalicular export, so BOTH unconjugated and conjugated fractions climb, water-soluble urine bilirubin turns positive, and urine urobilinogen varies or increases because sick liver cells fail to re-clear recycled urobilinogen. Now look at Jam Three, POST-HEPATIC obstructive jaundice from a gallstone or pancreatic head tumor: the refinery packages bilirubin cleanly, yet the exit highway is bricked shut!",
    },
    {
      id: "cc7-t12",
      speaker: "Sam",
      chapterIndex: 1,
      text: "When the bile duct exit is bricked shut, water-soluble conjugated crates back up into blood and pour straight through the kidneys! That explains dark tea-colored bilirubinuria, intense itching from retained bile acids, pale clay-colored stools, and absent or zero urine urobilinogen because zero bile reaches gut bacteria!",
    },
    {
      id: "cc7-t13",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Bullseye! And during prolonged obstruction, a fourth stealth fraction forms called DELTA BILIRUBIN: conjugated bilirubin covalently welded directly onto albumin! Delta bilirubin reacts as direct bilirubin in laboratory assays, refuses to enter urine because huge albumin blocks glomerular filtration, and lingers for albumin's twenty-day half-life even AFTER a surgeon stents the blocked bile duct and urine bilirubin turns completely negative! Now let us lock in our four classic inherited bilirubin syndromes.",
    },
    {
      id: "cc7-t14",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Hit me with Gilbert, Crigler-Najjar, Dubin-Johnson, and Rotor! Give me a foolproof memory trick so I never scramble the unconjugated pair with the conjugated pair!",
    },
    {
      id: "cc7-t15",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Split them cleanly! Gilbert and Crigler-Najjar are U G T one A one conjugation defects causing UNCONJUGATED hyperbilirubinemia with negative urine bilirubin! Gilbert affects five percent of adults, is totally benign, and causes mild fasting indirect bilirubin around twenty-five to fifty micromoles per litre with normal liver enzymes. Crigler-Najjar Type One is complete U G T one A one absence risking fatal neonatal kernicterus, while Type Two is partial and responds to phenobarbital!",
    },
    {
      id: "cc7-t16",
      speaker: "Sam",
      chapterIndex: 1,
      text: "So Gilbert and Crigler-Najjar break packaging and raise unconjugated bilirubin, while Dubin-Johnson and Rotor break export or storage and raise CONJUGATED bilirubin! How do we separate Dubin-Johnson from Rotor?",
    },
    {
      id: "cc7-t17",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Easy hook: Dark pigment equals Dubin-Johnson! Both Dubin-Johnson and Rotor are benign autosomal recessive conjugated hyperbilirubinemias featuring bilirubinuria and completely normal liver enzymes. Dubin-Johnson stems from a defective canalicular export pump called M R P two or c M O A T, accumulating dark-pigmented hepatocyte lysosomes that turn the liver visibly black alongside elevated delta bilirubin. Rotor syndrome comes from defective hepatic uptake transporters with zero dark pigment! Now pause for neonatal physiologic jaundice.",
    },
    {
      id: "cc7-t18",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Newborns are born with immature U G T one A one packaging enzymes during their first three to five days of life! Why does extreme unconjugated bilirubin threaten newborn brains, and how does blue phototherapy rescue them?",
    },
    {
      id: "cc7-t19",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Lipid-soluble unconjugated bilirubin crosses an infant's immature blood-brain barrier and injures basal ganglia, causing irreversible KERNICTERUS! Blue phototherapy light near four hundred sixty nanometers photo-isomerizes skin bilirubin into water-soluble lumirubin excreted directly without conjugation! That exact light physics creates our top pre-analytical lab rule: wrap EVERY bilirubin blood tube immediately in foil or an amber sleeve, because bright fluorescent room light destroys thirty to fifty percent of bilirubin in hours!",
    },
    {
      id: "cc7-t20",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Phototherapy saves the newborn yet ruins uncovered chemistry tubes with dangerous falsely low readings! Before enzymes, contrast Jendrassik-Grof diazo chemistry against neonatal direct spectrophotometry.",
    },
    // === CHAPTER 2: Factory Assembly Line Kinetics: Zero-Order, Michaelis-Menten & Substrate Depletion (Turns 21-30) ===
    {
      id: "cc7-t21",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "In Jendrassik-Grof diazo chemistry, bilirubin reacts with diazotized sulfanilic acid forming azobilirubin, shifted blue by alkaline tartrate at six hundred nanometers to avoid hemoglobin optical overlap. Conjugated direct bilirubin reacts directly WITHOUT an accelerator, while total bilirubin needs a caffeine-sodium benzoate accelerator to free unconjugated bilirubin from albumin; indirect equals Total minus Direct! Direct spectrophotometry at four hundred fifty-four minus five hundred forty nanometers works ONLY in neonates lacking yellow carotenoids. Reject gross hemolysis since hemoglobin chemically inhibits diazo formation!",
    },
    {
      id: "cc7-t22",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Caffeine-sodium benzoate accelerates total bilirubin, alkaline tartrate shifts absorbance to six hundred nanometers, and direct spectrophotometry is strictly neonatal-only! Switching to Clinical Enzymology: why do CAMLPR questions hammer zero-order versus first-order kinetics so hard?",
    },
    {
      id: "cc7-t23",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Picture an enzyme assay as a Factory Assembly Line! Enzymes are biological catalysts lowering activation energy without shifting equilibrium. Patient enzymes are factory workers, and reagent substrate molecules are cardboard boxes on the conveyor belt. We count active workers in Canadian units per litre at thirty-seven degrees Celsius, one micromole converted per minute, or the strict S I katal in moles per second.",
    },
    {
      id: "cc7-t24",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Hold on! If I want reaction speed to count ONLY how many enzyme workers are present in the patient's serum, no worker can ever stand around idle waiting for boxes!",
    },
    {
      id: "cc7-t25",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Exactly! Flood the belt with excess substrate, ten to one hundred times the Michaelis-Menten constant K m! K m is the substrate concentration reaching half of V max, an INVERSE affinity gauge where lower K m means tighter binding. When substrate vastly exceeds K m, workers run saturated at V max: ZERO-ORDER KINETICS, where speed depends strictly on enzyme concentration!",
    },
    {
      id: "cc7-t26",
      speaker: "Sam",
      chapterIndex: 2,
      text: "So zero-order kinetics is mandatory whenever measuring enzyme activity, whereas FIRST-ORDER kinetics occurs when substrate is scarce below K m and rate climbs linearly with substrate concentration! Now unleash the Substrate Depletion Trap!",
    },
    {
      id: "cc7-t27",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Picture an acute acetaminophen hepatitis patient whose true A L T is four thousand units per litre! That army of enzyme workers devours ALL substrate boxes and N A D H during the initial lag phase BEFORE the photometer begins its read window! At three hundred forty nanometers, the curve flatlines horizontally and spits out a terrifying FALSELY LOW result like fifty units per litre!",
    },
    {
      id: "cc7-t28",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Massive fulminant liver necrosis masquerading as a benign reading because substrate ran dry early! Walk me through the exact CAMLPR P T seven bench fix!",
    },
    {
      id: "cc7-t29",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "NEVER release a substrate-depletion or non-linearity flag! Inspect the absorbance-versus-time reaction curve: you see a steep early plunge crashing into a flat plateau! Immediately DILUTE the specimen with saline, re-run inside the linear zero-order window, and multiply by the dilution factor! Also remember: apoenzyme plus cofactor equals holoenzyme; competitive inhibitors raise apparent K m with unchanged V max, while noncompetitive inhibitors lower V max with unchanged K m!",
    },
    {
      id: "cc7-t30",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Inspect the curve, dilute with saline, and multiply back! And metal ion activators like magnesium and zinc for A L P or calcium and chloride for amylase explain why chelating lavender E D T A tubes falsely crush both enzymes to near zero! Ready for the Liver Injury Blueprint!",
    },
    // === CHAPTER 3: Liver Injury Blueprint: ALT, AST, ALP, GGT, Synthetic Failure & Chilled Ammonia (Turns 31-40) ===
    {
      id: "cc7-t31",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Start the Liver Injury Blueprint with hepatocellular transaminases A L T and A S T, monitored at three hundred forty nanometers as N A D H oxidizes in coupled reactions. A L T resides almost exclusively in hepatocyte cytoplasm, making A L T far more LIVER-SPECIFIC than A S T! Acute viral, shock, or toxic hepatitis drives both ten to one hundred times normal, usually with A L T exceeding A S T.",
    },
    {
      id: "cc7-t32",
      speaker: "Sam",
      chapterIndex: 3,
      text: "A L T equals cytoplasm and liver-specific! So where does A S T live, why does alcoholic liver disease push the A S T to A L T ratio above two, and what is our twenty twenty-six I F C C standardization update?",
    },
    {
      id: "cc7-t33",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "A S T resides in BOTH cytoplasm AND mitochondria across liver, heart, skeletal muscle, and red cells! Chronic ethanol poisons liver mitochondria and depletes Vitamin B six, lowering pyridoxal five-prime phosphate or P five P, which suppresses A L T more than A S T to drive an A S T to A L T ratio GREATER THAN TWO with high G G T! Modern twenty twenty-six Canadian I F C C assays add exogenous P five P so B six deficient patients avoid artificially low readings! Also reject hemolysis: red cells carry fifteen to forty times plasma A S T!",
    },
    {
      id: "cc7-t34",
      speaker: "Sam",
      chapterIndex: 3,
      text: "A S T to A L T greater than two screams alcohol, exogenous P five P standardizes I F C C assays, and hemolysis fakes high A S T! Now flip to cholestatic biliary markers: Alkaline Phosphatase, G G T, and five-prime nucleotidase!",
    },
    {
      id: "cc7-t35",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Alkaline phosphatase works at alkaline p H nine to ten turning p-nitrophenylphosphate yellow at four hundred five nanometers using magnesium and zinc activators, so E D T A or citrate tubes wipe out A L P! Biliary obstruction elevates A L P three to ten times normal, yet A L P also rises from bone osteoblasts in growing teens, fractures, and Paget disease, plus third-trimester placenta which is uniquely HEAT-STABLE at fifty-six to sixty-five degrees Celsius!",
    },
    {
      id: "cc7-t36",
      speaker: "Sam",
      chapterIndex: 3,
      text: "So when a growing teenager, a Paget patient, or a third-trimester pregnant woman has an isolated soaring A L P, how do we definitively prove biliary versus bone or placental origin?",
    },
    {
      id: "cc7-t37",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Pair A L P with G G T or five-prime nucleotidase! Neither rises in bone disease or normal pregnancy! High A L P PLUS high G G T or five-prime nucleotidase proves hepatobiliary cholestasis; high A L P with NORMAL G G T confirms bone or placental origin! Bonus pearl: alcohol, phenytoin, and phenobarbital strongly induce microsomal G G T, making G G T a sensitive occult alcohol biomarker!",
    },
    {
      id: "cc7-t38",
      speaker: "Sam",
      chapterIndex: 3,
      text: "High A L P plus high G G T equals biliary; high A L P plus normal G G T equals bone or placenta! Now contrast true synthetic markers, albumin versus P T I N R, plus toxic plasma AMMONIA!",
    },
    {
      id: "cc7-t39",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Never forget that transaminases measure hepatocyte leakage, NOT true synthetic function! Serum ALBUMIN, thirty-five to fifty grams per litre with a long twenty-day half-life, stays normal during acute hepatitis and falls primarily in CHRONIC cirrhosis! Meanwhile, P T I N R tracks Vitamin K dependent Factor Seven with its tiny six-hour half-life, prolonging rapidly in ACUTE fulminant liver failure! Giving parenteral Vitamin K corrects prolonged P T I N R in biliary cholestasis malabsorption, yet FAILS to correct true parenchymal hepatocyte failure!",
    },
    {
      id: "cc7-t40",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Albumin tracks chronic synthesis while P T I N R tracks acute failure! Now open the Frozen Vault for plasma AMMONIA, Canadian reference eleven to thirty-two micromoles per litre, which climbs dangerously when hepatic urea cycles fail in cirrhosis, urea cycle disorders, or aspirin-linked pediatric Reye syndrome!",
    },
    // === CHAPTER 4: Pancreatic Fire Alarm & Tissue Isoenzymes: Choosing Wisely Lipase, Macroamylase, LDH & CK (Turns 41-50) ===
    {
      id: "cc7-t41",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Lock plasma ammonia inside a Frozen Vault! Draw E D T A or lithium-heparin plasma, NEVER ammonium heparin, with minimal tourniquet and zero fist clenching! Plunge the tube IMMEDIATELY into an ICE-WATER SLURRY, never bare ice cubes that lyse red cells, and spin within fifteen minutes! Room-temperature glutamine deamidation, red-cell hemolysis releasing triple plasma ammonia, and patient or phlebotomist SMOKING all drive severe FALSELY HIGH ammonia! Assay uses glutamate dehydrogenase at three hundred forty nanometers, and critical highs require immediate R C three read-back!",
    },
    {
      id: "cc7-t42",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Ice-water slurry STAT, spin within fifteen minutes, zero hemolysis, zero smoking, and E D T A or lithium heparin! Now pivot to the pancreas and our third analogy: the Pancreatic Fire Alarm!",
    },
    {
      id: "cc7-t43",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Picture acute pancreatitis as a kitchen grease fire! AMYLASE is a twitchy hallway smoke detector: it rises in two to twelve hours, clears too quickly in three to five days, and fires false alarms from salivary mumps, bowel ischemia, ectopic pregnancy, and renal failure! SERUM LIPASE, requiring colipase and bile salts, is an industrial Pancreatic Fire Alarm bolted right above the stove: superior sensitivity and specificity, rising in four to eight hours, peaking at twenty-four hours, and staying loud EIGHT TO FOURTEEN DAYS!",
    },
    {
      id: "cc7-t44",
      speaker: "Sam",
      chapterIndex: 4,
      text: "And that locks straight into our twenty twenty-six Choosing Wisely Canada update! Canadian hospital guidelines strongly recommend ordering SERUM LIPASE ALONE without routine amylase whenever evaluating suspected acute pancreatitis!",
    },
    {
      id: "cc7-t45",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Spot on! Choosing Wisely Canada eliminated routine amylase co-ordering because amylase adds zero diagnostic sensitivity while creating costly false positives. Lipase at or above three times the upper reference limit alongside classic epigastric pain anchors acute pancreatitis, even in Day-four late presenters, alcoholic pancreatitis, or hypertriglyceridemic pancreatitis above ten millimoles per litre where amylase frequently looks normal! Now unpack my favorite pancreatic exam curveball: MACROAMYLASE!",
    },
    {
      id: "cc7-t46",
      speaker: "Sam",
      chapterIndex: 4,
      text: "The Stuck Giant Sponge! Normal low-molecular-weight amylase filters freely across the glomerulus into urine, so true pancreatitis or mumps raises BOTH serum and urine amylase. In benign macroamylasemia, amylase binds tightly onto an I g G or I g A antibody, becoming far too bulky to cross the kidney glomerulus!",
    },
    {
      id: "cc7-t47",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "YES! That Stuck Giant Sponge builds up in blood, producing persistently HIGH serum amylase in a completely pain-free outpatient whose SERUM LIPASE IS NORMAL and whose URINE AMYLASE IS NORMAL OR LOW with an amylase-to-creatinine clearance ratio below one percent, confirmed if needed by polyethylene glycol precipitation! Finally, finish our enzymology toolkit with two classic tissue-spill isoenzymes: Lactate Dehydrogenase and Creatine Kinase!",
    },
    {
      id: "cc7-t48",
      speaker: "Sam",
      chapterIndex: 4,
      text: "High-sensitivity cardiac troponin completely retired both L D H and C K M B for acute myocardial infarction! What L D H and C K clinical pearls still get tested heavily on modern Canadian CAMLPR exams?",
    },
    {
      id: "cc7-t49",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Three high-yield L D H rules! First, L D H is an H and M tetramer forming five isoenzymes: L D one is heart and red cell migrating fastest toward the anode, while L D five is liver and skeletal muscle slowest near the cathode. Normally L D two exceeds L D one; a FLIPPED L D one over L D two pattern flags intravascular hemolysis or megaloblastic anemia! Second, red cells hold one hundred fifty times plasma L D H, so hemolysis ruins L D H! Third, L D five is cold-labile, so never refrigerate L D H serum long-term!",
    },
    {
      id: "cc7-t50",
      speaker: "Sam",
      chapterIndex: 4,
      text: "And Creatine Kinase is a magnesium-activated dimer: C K M M in skeletal muscle, C K M B in myocardium, and C K B B in brain! While twenty twenty-six Choosing Wisely Canada replaced C K M B with high-sensitivity troponin for acute M I, TOTAL C K remains vital for RHABDOMYOLYSIS, crush injury, and statin myopathy alongside myoglobinuria with zero red cells on microscopy! Start our five-question rapid-fire drill!",
    },
    // === CHAPTER 5: Oral Rapid-Fire Drill: 5 Liver, Bilirubin, Kinetics & Pancreas Sprints (Turns 51-60) ===
    {
      id: "cc7-t51",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Five-question CAMLPR Canadian S I sprint, no backtracking! Question One: A sixty-four-year-old presents with painless jaundice, dark tea-colored urine, pale clay stools, Total Bilirubin two hundred ten, Direct one hundred seventy-five micromoles per litre, urine bilirubin three-positive, absent urine urobilinogen, A L P five hundred twenty, and G G T four hundred ten units per litre. Classify the jaundice and explain why direct bilirubin lingers weeks after biliary stenting!",
    },
    {
      id: "cc7-t52",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Textbook POST-HEPATIC OBSTRUCTIVE JAUNDICE! Conjugated water-soluble bilirubin spills into dark urine, blocked bile causes pale clay stools and zero urobilinogen, and soaring G G T confirms biliary A L P rather than bone! Direct bilirubin lingers weeks post-stenting while urine bilirubin clears because prolonged obstruction formed DELTA BILIRUBIN covalently glued onto albumin with a twenty-day half-life!",
    },
    {
      id: "cc7-t53",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "One for one! Question Two: An acute acetaminophen overdose sample shows A S T two thousand eight hundred units per litre and prolonged I N R, yet the analyzer prints A L T as just seventy-four units per litre with a non-linearity reaction flag. Explain the kinetic trap and your exact bench action!",
    },
    {
      id: "cc7-t54",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Classic SUBSTRATE DEPLETION TRAP! Massive A L T activity devoured every drop of reagent substrate and N A D H during the initial lag phase, dropping the assay out of linear zero-order kinetics so the three hundred forty nanometer curve flatlined into a dangerously FALSELY LOW reading! Inspect the reaction curve, DILUTE with saline, re-run in the linear zero-order window, and multiply by the dilution factor!",
    },
    {
      id: "cc7-t55",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Two for two! Question Three: A confused cirrhotic patient has A S T two hundred forty, A L T ninety-two, and elevated G G T, while a STAT plasma ammonia tube arrived warm forty-five minutes post-draw from a patient who just finished smoking outside. Interpret the liver pattern and handle that ammonia specimen!",
    },
    {
      id: "cc7-t56",
      speaker: "Sam",
      chapterIndex: 5,
      text: "An A S T to A L T ratio greater than two paired with high G G T screams ALCOHOLIC LIVER DISEASE from mitochondrial injury and P five P depletion! Immediately REJECT that warm smoker's ammonia tube because cellular glutamine deamidation and cigarette smoke cause severe FALSELY HIGH ammonia; redraw smoke-free E D T A or lithium-heparin plasma straight into an ICE-WATER SLURRY and spin within fifteen minutes!",
    },
    {
      id: "cc7-t57",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Three for three! Question Four: A pain-free outpatient shows persistently elevated serum amylase three hundred ninety units per litre across three clinic visits, yet serum lipase is twenty-eight units per litre and urine amylase is low-normal. Name this benign entity and state Choosing Wisely Canada's acute pancreatitis guideline!",
    },
    {
      id: "cc7-t58",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Benign MACROAMYLASEMIA, our Stuck Giant Sponge: amylase complexed to immunoglobulin cannot cross the kidney glomerulus, keeping serum amylase high while serum lipase and urine amylase stay normal with clearance ratio below one percent! And under twenty twenty-six Choosing Wisely Canada, order SERUM LIPASE ALONE for acute pancreatitis because lipase beats amylase in sensitivity, specificity, and eight-to-fourteen-day persistence!",
    },
    {
      id: "cc7-t59",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Final buzzer beater, Question Five: A neonatal bilirubin microtube sat uncovered under bright nursery lamps for three hours, while an adult chemistry panel collected in a lavender E D T A tube prints near-zero A L P and amylase alongside mild hemolysis spiking L D H. Explain every single distortion!",
    },
    {
      id: "cc7-t60",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Bright room light photo-oxidizes neonatal bilirubin into a dangerous FALSELY LOW value risking missed kernicterus, so reject and redraw wrapped in foil! Lavender E D T A chelates magnesium, zinc, and calcium cofactors crushing A L P and amylase, while hemolysis leaks one hundred fifty times red-cell L D H forging a fake L D one over L D two flip! Reject both tubes and redraw cleanly! From the Bilirubin Refinery Highway and zero-order kinetics to chilled ammonia, Choosing Wisely Lipase, and Macroamylase, Module Seven is locked in. Bring on the decision trees and fifteen Canadian S I questions!",
    },
  ],
  analogies: [
    {
      id: "cc7-a1",
      title: "Bilirubin Metabolism, Jaundice Subtypes, Diazo Assays & Light Protection",
      metaphorTitle: "The Bilirubin Waste-Refinery Highway",
      everydayParallel:
        "Picture heme breakdown as a coastal Waste-Refinery Highway. Splenic macrophages dismantle 120-day-old RBCs into oily, water-insoluble Unconjugated Bilirubin ('crude grease') that cannot enter urine and must ride strapped onto Albumin 'flatbed trucks' to the Liver Refinery. Inside hepatocytes, the UGT1A1 packaging crew attaches water-soluble glucuronic acid tags, turning crude grease into water-soluble Conjugated Bilirubin ('shipping crates') exported via bile ducts to the gut, where bacteria unpack them into Urobilinogen (brown stercobilin in stool; trace in urine). Three roadblocks cause jaundice: Pre-hepatic hemolysis overflows crude grease (high indirect bili, ZERO urine bili, sky-high urobilinogen); Hepatic failure breaks packaging or export bays; Post-hepatic gallstone/tumor roadblocks back packaged crates into dark tea-colored urine while starving the gut (pale clay stools, ZERO urobilinogen). And bilirubin is a 'sunlight vampire' — blue light breaks it down (saving babies under phototherapy, yet ruining uncovered lab tubes!).",
      labReality:
        "Heme → biliverdin → Unconjugated Bilirubin (B1, indirect, lipid-soluble, albumin-bound, NEVER filters into urine, crosses immature infant BBB → kernicterus). Hepatic UGT1A1 conjugates B1 → Conjugated Bilirubin (B2, direct, mono-/diglucuronide, water-soluble → bilirubinuria!). Delta Bilirubin (Bδ) = conjugated bili covalently bound to albumin in prolonged obstruction/cholestasis (reacts as direct, NOT in urine, persists ~20-day albumin t½ after obstruction clears). Canadian SI reference: Total Bili <20 µmol/L (visible jaundice >34–43 µmol/L), Direct <5 µmol/L (1 mg/dL × 17.1 = µmol/L). Inherited disorders: Gilbert (~5% pop, benign AR ↓UGT1A1, intermittent indirect 25–50 µmol/L on fasting/stress); Crigler-Najjar (Type I complete AR UGT1A1 absence → severe kernicterus; Type II partial, responds to phenobarbital); Dubin-Johnson (AR MRP2/cMOAT export defect → ↑conjugated + Bδ, bilirubinuria, dark pigmented hepatocyte lysosomes); Rotor (AR SLCO1B1/1B3 uptake/storage defect → ↑conjugated, NO dark pigment). Assays: Jendrassik-Grof diazo (sulfanilic acid → azobilirubin; direct reacts without accelerator; total requires caffeine-sodium benzoate accelerator; alkaline tartrate shifts pink→blue at 600 nm reducing Hb interference; hemolysis still chemically inhibits diazo!). Direct spectrophotometry (454 nm − 540 nm Hb correction) = NEONATES ONLY (no dietary carotenoids!). Pre-analytical: wrap tubes in foil/amber sleeves immediately (UV/fluorescent light destroys 30–50% bili/hr!).",
      svgType: "liver-bilirubin-enzymes",
      keyTakeaways: [
        "Unconjugated (Indirect) Bilirubin = lipid-soluble, albumin-bound → NEVER in urine! Pre-hepatic hemolysis = ↑↑Indirect, NEGATIVE urine bilirubin, ↑↑urine urobilinogen.",
        "Post-hepatic Obstructive Jaundice = ↑↑Conjugated (Direct), DARK tea urine (bilirubinuria+), PALE clay stools, ↓/ZERO urobilinogen; prolonged obstruction forms albumin-bound Delta Bilirubin (20-day t½!).",
        "Inherited pair split: Gilbert & Crigler-Najjar = ↓UGT1A1 (Unconjugated); Dubin-Johnson (MRP2 + dark liver lysosomes) & Rotor (no pigment) = Conjugated!",
        "Jendrassik-Grof uses caffeine-benzoate accelerator for Total Bili (600 nm); Direct Spec (454/540 nm) is NEONATES ONLY; ALWAYS protect bilirubin tubes from LIGHT (foil/amber)!",
      ],
      canadaUpdate2026: {
        title: "Canadian SI Bilirubin (µmol/L), CPS Neonatal Nomograms & Strict Photodegradation Control",
        legacyNote:
          "Legacy US textbooks (Bishop, Harr, Quick Review Cards) cite conventional mg/dL cutoffs (Total <1.2 mg/dL, Direct <0.2 mg/dL, kernicterus >20 mg/dL) and older Malloy-Evelyn methanol diazo methods.",
        modernRule:
          "2026 Canadian CAMLPR and Canadian Paediatric Society (CPS) hyperbilirubinemia guidelines report exclusively in SI µmol/L (Total <20 µmol/L, Direct <5 µmol/L; conversion mg/dL × 17.1), employ Jendrassik-Grof / vanadate oxidation automated assays alongside neonatal transcutaneous screening confirmed by foil-protected serum bilirubin, and initiate blue-light phototherapy (450–470 nm → water-soluble lumirubin) using hour-specific SI nomograms.",
      },
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 19 (Liver Function & Bilirubin); Quick Review Cards & Harr Ch. 5; CAMLPR Chemistry DACUM EI-1, PT-4 & PT-9 (Feb 2025).",
    },
    {
      id: "cc7-a2",
      title: "Enzyme Kinetics, Substrate Depletion, Liver Injury Blueprint & Chilled Ammonia",
      metaphorTitle: "The Factory Assembly Line, Liver Injury Blueprint & Frozen Ammonia Vault",
      everydayParallel:
        "Picture an enzyme assay as a Factory Assembly Line: enzymes are workers, and substrate molecules are cardboard boxes. To count workers accurately (U/L), you must bury the conveyor belt in excess boxes ([S] >> Km) so every worker runs flat-out at Vmax — that is Zero-Order Kinetics, where speed depends ONLY on enzyme concentration! If an acute hepatitis patient dumps 4,000 U/L of ALT onto the line, workers chew through ALL boxes before the read window finishes, flatlining the curve into a terrifying FALSELY LOW result unless you spot the curve flag and dilute with saline! Meanwhile, the Liver Injury Blueprint pinpoints damage: ALT sits inside hepatocyte cytoplasm (liver-specific), AST lives in cytoplasm AND mitochondria (alcohol's mitochondrial punch drives AST:ALT > 2, while hemolysis leaks RBC AST), ALP guards bile ducts plus bone and placenta (confirm liver origin with GGT or 5'-NT!), Albumin vs. PT/INR track chronic vs. acute synthetic failure, and volatile Ammonia (NH₃) must be locked in an ice-water slurry immediately!",
      labReality:
        "Kinetics: Apoenzyme + Cofactor (activators: Mg²⁺ for CK/ALP, Zn²⁺ for ALP, Ca²⁺/Cl⁻ for Amylase; coenzymes: NAD⁺/NADH, P5P) = Holoenzyme. Michaelis-Menten: Km = [S] at ½ Vmax (inverse affinity: ↓Km = ↑affinity). Zero-order kinetics ([S] ≥ 10–100× Km): rate ∝ [E], independent of [S]; First-order ([S] << Km): rate ∝ [S]. 1 U = 1 µmol/min at 37°C (SI katal = mol/s; 1 U/L = 16.67 nkat/L). Substrate depletion: very high enzyme exhausts substrate during lag/early phase → non-linear flat 340 nm curve → FALSELY LOW activity → inspect curve, dilute with saline, re-run, multiply by dilution factor! Inhibitors: Competitive ↑apparent Km (same Vmax); Noncompetitive ↓Vmax (same Km). Hepatocellular: ALT (cytoplasmic, liver-specific, <35–45 U/L) vs. AST (cytoplasmic + mitochondrial, <35–40 U/L; AST:ALT > 2 = alcoholic liver disease + Vit B6/P5P depletion; hemolysis elevates AST >> ALT). Cholestatic: ALP (pH 9–10, p-NPP → 405 nm; EDTA/citrate chelators falsely CRUSH ALP!; bone ↑ in children/Paget, placental ↑ in 3rd trimester & heat-stable at 56–65°C) → confirm biliary origin with GGT (also alcohol/phenytoin/phenobarbital induced) or 5'-Nucleotidase (BOTH normal in bone/pregnancy!). Synthetic: Albumin (35–50 g/L, t½ 20d → ↓ in chronic cirrhosis) vs. PT/INR (Factor VII t½ 6h → ↑ acutely; corrects with Vit K in cholestasis, NOT parenchymal failure). Ammonia (NH₃, 11–32 µmol/L, GLDH 340 nm): EDTA or Li-heparin plasma (NEVER ammonium heparin!), NO tourniquet pumping, immediate ICE-WATER SLURRY (no bare ice cubes!), spin ≤15–30 min, NO hemolysis, NO patient/collector smoking!",
      svgType: "spectrophotometer-ise",
      keyTakeaways: [
        "Zero-Order Kinetics ([S] >> Km) makes rate strictly proportional to enzyme concentration; Substrate Depletion causes FALSELY LOW activity on massively elevated samples → inspect curve & dilute with saline!",
        "ALT = cytoplasmic & liver-specific; AST = cytoplasmic + mitochondrial (AST:ALT > 2 = alcoholic liver disease; hemolysis spikes AST >> ALT!); modern IFCC adds P5P cofactor.",
        "High ALP + High GGT (or 5'-NT) = Hepatobiliary/Cholestasis; High ALP + NORMAL GGT = Bone (kids, fractures, Paget) or Placenta (heat-stable); NEVER collect ALP in EDTA/citrate!",
        "Plasma Ammonia (11–32 µmol/L) = EDTA/Li-heparin on ICE-WATER SLURRY immediately, spin ≤15 min, zero hemolysis, zero smoking (delay/smoke/lysis → FALSE ↑NH₃!).",
      ],
      canadaUpdate2026: {
        title: "IFCC P5P-Standardized ALT/AST, AMP-Buffer ALP (U/L) & Canadian SI Ammonia (µmol/L)",
        legacyNote:
          "Older hospital methods ran ALT/AST without exogenous pyridoxal-5'-phosphate (underestimating activity in Vitamin B6–deficient alcoholic patients) and used legacy DEA-buffer ALP assays alongside mg/dL or µg/dL ammonia units.",
        modernRule:
          "2026 Canadian laboratories standardize to IFCC 37°C reference methods with exogenous P5P supplementation for ALT/AST and AMP buffer for ALP (all reported in U/L), plus strict SI plasma ammonia (11–32 µmol/L) with mandatory ice-water slurry transport and automated HIL hemolysis rejection.",
      },
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 8 (Enzymes) & Ch. 19 (Liver Function); CSCC / IFCC Enzyme Standardization; CAMLPR Chemistry DACUM EI-1, PT-4, PT-7 & PT-9 (Feb 2025).",
    },
    {
      id: "cc7-a3",
      title: "Pancreatic Lipase vs. Amylase, Macroamylase & Tissue Isoenzymes (LDH, CK)",
      metaphorTitle: "The Pancreatic Fire Alarm & The Stuck Giant Sponge (Macroamylase)",
      everydayParallel:
        "Imagine acute pancreatitis as a kitchen grease fire. Serum Amylase is a twitchy hallway smoke detector that trips quickly (2–12h) yet fires false alarms from salivary mumps, parotitis, ectopic pregnancy, or renal failure — and shuts off early (3–5 days). Serum Lipase is the dedicated industrial Pancreatic Fire Alarm right above the stove: superior sensitivity and specificity, rising in 4–8h and staying loud for 8–14 days! Now picture Macroamylase as a 'Stuck Giant Sponge': normal amylase glued onto an IgG/IgA antibody becomes far too bulky to slip through the kidney's glomerular drain, piling up in blood (persistently high serum amylase) in a pain-free outpatient whose lipase AND urine amylase stay completely normal! Finally, remember two classic tissue-spill isoenzymes: LDH (RBCs hold 100–150× plasma LDH, so hemolysis destroys LDH with a fake LDH-1 > LDH-2 flip!) and CK (CK-MM skeletal muscle remains indispensable for rhabdomyolysis even after hs-Troponin retired cardiac CK-MB!).",
      labReality:
        "Lipase (LPS, <60 U/L method-dependent; requires colipase + bile salts): rises 4–8h, peaks 24h, elevated 8–14 days. More sensitive & specific than amylase for acute pancreatitis (including alcoholic and hypertriglyceridemic pancreatitis; diagnostic cutoff ≥3× URL). 2026 Choosing Wisely Canada: order Lipase ALONE (do NOT co-order Amylase!). Amylase (AMY, 30–110 U/L; requires Ca²⁺ & Cl⁻ activators → avoid EDTA/citrate/oxalate!): P-AMY (pancreas) & S-AMY (salivary); rises 2–12h, peaks 24h, clears in 3–5d (small ~55 kDa molecule filtered into urine for 7–10d); elevated non-pancreatically in mumps/parotitis, bowel ischemia/obstruction, ectopic pregnancy, DKA, CKD, and Macroamylasemia. Macroamylase: benign Amylase–IgG/IgA complex (>200 kDa) unable to cross glomerulus → persistently ↑Serum Amylase + NORMAL Lipase + NORMAL/LOW Urine Amylase (ACCR <1%) in an asymptomatic patient (confirm via PEG precipitation). LDH (LD, 120–240 U/L): H/M tetramer (LD-1 HHHH fastest anode, heart/RBC; LD-5 MMMM slowest cathode, liver/skeletal muscle). Normal: LD-2 > LD-1 > LD-3 > LD-4 > LD-5. Flipped LD-1 > LD-2 = intravascular hemolysis, megaloblastic anemia, germ-cell tumors, or (historically) late MI. Hemolysis ruins LDH (RBCs 100–150× plasma); LD-5 is cold-labile (do NOT refrigerate long-term!). CK (30–200 U/L, Mg²⁺ + NAC thiol activated): CK-MM (>95% skeletal muscle), CK-MB (~15–20% myocardium), CK-BB (brain/GI). Retired for routine AMI (replaced by hs-cTn), yet Total CK (>5× URL, often 5,000–50,000+ U/L) is essential for rhabdomyolysis (myoglobinuria = blood+ dipstick with ZERO RBCs on microscopy + AKI/hyperkalemia risk!), crush injury, and statin myopathy.",
      svgType: "liver-bilirubin-enzymes",
      keyTakeaways: [
        "Choosing Wisely Canada (2026): Order Serum LIPASE ALONE for acute pancreatitis (rises 4–8h, persists 8–14d, higher sensitivity & specificity than Amylase — drop routine Amylase co-ordering!).",
        "Macroamylase ('Stuck Giant Sponge' = Amylase + IgG/IgA) = persistently ↑Serum Amylase + NORMAL Lipase + NORMAL/LOW Urine Amylase (ACCR <1%) in a pain-free patient!",
        "LDH: Normal LD-2 > LD-1; 'Flipped' LD-1 > LD-2 = hemolysis or megaloblastic anemia; RBCs hold 100–150× plasma LDH (reject hemolyzed LDH!) and LD-5 is cold-labile!",
        "CK-MB & LDH are retired for routine AMI (replaced by hs-Troponin), yet Total CK (CK-MM) remains critical for rhabdomyolysis, crush injury, and myopathy!",
      ],
      canadaUpdate2026: {
        title: "Choosing Wisely Canada: Lipase Alone for Acute Pancreatitis & Retirement of Cardiac CK-MB/LD",
        legacyNote:
          "Legacy CSMLS review cards and hospital order sets routinely paired Serum Amylase + Lipase for every abdominal pain workup and ordered CK-MB + LDH isoenzymes for suspected myocardial infarction.",
        modernRule:
          "Under 2026 Choosing Wisely Canada and CSCC laboratory stewardship guidelines, Serum Lipase ALONE is the sole first-line enzymatic test for acute pancreatitis (eliminating routine amylase co-ordering), while hs-Troponin replaces CK-MB and LDH for AMI — reserving Total CK strictly for skeletal muscle injury/rhabdomyolysis and LDH for hemolysis, hematologic malignancy, and body-fluid Light's criteria.",
      },
      sourceCitation:
        "Choosing Wisely Canada (CSCC / CAEP / CAGS Pancreatitis & Cardiac Stewardship); Bishop Clinical Chemistry 9th Ed. (2023), Ch. 8 (Enzymes); CSMLS Biochem 100 Q&A; CAMLPR DACUM EI-1, EI-4 & RC-5.",
    },
  ],
  decisionTrees: [
    {
      id: "cc7-tree-1",
      title: "Jaundice & Liver Panel Pattern Detective Tree",
      subtitle:
        "Screen bilirubin/ammonia pre-analytical traps, separate pre-hepatic vs. hepatic vs. obstructive jaundice, and decode ALT/AST vs. ALP/GGT patterns.",
      dacumCodes: ["EI-1", "EI-4", "PT-4", "PT-9", "RC-1", "RC-3"],
      startNodeId: "start-liver",
      nodes: {
        "start-liver": {
          id: "start-liver",
          prompt:
            "Three urgent hepatobiliary chemistry workups appear on your Canadian bench simultaneously. Which case will you evaluate first?",
          analogyHint:
            "Waste-Refinery Highway & Frozen Vault: Always catch light-exposed bilirubin or warm ammonia pre-analytical errors BEFORE interpreting jaundice or liver enzyme patterns!",
          options: [
            {
              label:
                "Pre-Analytical Integrity Alert: Uncovered neonatal bilirubin tube under fluorescent lamps OR room-temp plasma Ammonia from a smoker.",
              nextId: "step-preanalytical-liver",
              isBestPractice: true,
              feedback:
                "Top CAMLPR PT-9 instinct! Bilirubin light degradation and warm/smoky ammonia cause severe false results that directly endanger patients!",
            },
            {
              label:
                "Jaundice Fractionation Queue: Icteric serum (Total Bilirubin >85 µmol/L) paired with urinalysis bilirubin and urobilinogen.",
              nextId: "step-bili-fraction",
              isBestPractice: true,
              feedback:
                "Follow the Waste-Refinery Highway: unconjugated vs. conjugated fraction plus urine bilirubin/urobilinogen pinpoints the exact roadblock!",
            },
            {
              label:
                "Elevated Liver Enzyme Panel: Discordant ALT/AST vs. ALP/GGT elevations ± low Albumin or prolonged PT/INR.",
              nextId: "step-enzyme-pattern",
              isBestPractice: true,
              feedback:
                "Pull out the Liver Injury Blueprint to distinguish hepatocellular leakage (ALT/AST) from biliary cholestasis (ALP/GGT) or bone ALP!",
            },
          ],
        },
        "step-preanalytical-liver": {
          id: "step-preanalytical-liver",
          prompt:
            "Step 1 (Pre-Analytical Hepatobiliary Triage): Inspect specimen transport conditions and hemolysis index. Which compromised tube requires immediate intervention?",
          analogyHint:
            "Bilirubin is a 'sunlight vampire' (wrap in foil/amber!). Ammonia is a volatile gas locked in an ICE-WATER SLURRY (never bare ice, never warm, never smoky, never hemolyzed!).",
          options: [
            {
              label:
                "Neonatal heel-stick serum bilirubin microtube sat uncovered under bright overhead fluorescent lamps for 2.5 hours before reaching chemistry.",
              nextId: "term-light-bili",
              isBestPractice: true,
              feedback:
                "Critical pediatric catch! Bright fluorescent/UV light photo-degrades bilirubin by 30–50%, risking a falsely low result that misses kernicterus!",
            },
            {
              label:
                "STAT plasma Ammonia (NH₃) arrived at room temperature 45 minutes post-draw from a patient who smoked before venipuncture (or packed on bare ice cubes causing 2+ hemolysis).",
              nextId: "term-ammonia-ice",
              isBestPractice: true,
              feedback:
                "Textbook PT-9 ammonia rejection! Room-temp amino acid deamidation, cigarette smoke, and RBC hemolysis all drive massive FALSELY HIGH ammonia!",
            },
            {
              label:
                "Analyze both the light-exposed neonatal bilirubin and the warm hemolyzed ammonia anyway and add a brief footnote to avoid delaying turnaround time.",
              nextId: "term-ammonia-ice",
              isBestPractice: false,
              feedback:
                "PATIENT-SAFETY VIOLATION! Releasing photodegraded neonatal bilirubin can cause untreated kernicterus, and warm hemolyzed ammonia triggers wrongful encephalopathy treatment — REJECT and recollect!",
            },
          ],
        },
        "step-bili-fraction": {
          id: "step-bili-fraction",
          prompt:
            "Step 1 (Bilirubin Fractionation & Urinalysis Correlation): Inspect the Total/Direct bilirubin fractions (Canadian SI µmol/L), urine bilirubin, and urine urobilinogen:",
          analogyHint:
            "Unconjugated = oily albumin-bound crude grease (NEVER in urine!). Conjugated = water-soluble crates (turns urine dark tea-colored; blocked bile duct leaves clay stools & zero urobilinogen!).",
          options: [
            {
              label:
                "Total Bili 96 µmol/L, Direct 4 µmol/L (96% Unconjugated!), Urine Bilirubin NEGATIVE, Urine Urobilinogen ↑↑ (with ↓haptoglobin, ↑LDH) — OR isolated mild indirect bili 38 µmol/L after fasting with normal CBC/LFTs.",
              nextId: "term-prehepatic-gilbert",
              isBestPractice: true,
              feedback:
                "Spot on! Lipid-soluble unconjugated bilirubin cannot cross the glomerulus (negative urine bilirubin), pointing to Pre-Hepatic Hemolysis or benign Gilbert syndrome!",
            },
            {
              label:
                "Total Bili 205 µmol/L, Direct 172 µmol/L (84% Conjugated!), DARK tea-colored urine (Urine Bilirubin 3+ POSITIVE), pale clay-colored stools, Urine Urobilinogen ABSENT/↓.",
              nextId: "step-cholestatic-confirm",
              isBestPractice: true,
              feedback:
                "Water-soluble conjugated bilirubin is spilling into urine while blocked bile ducts starve the gut — now confirm biliary obstruction with ALP/GGT!",
            },
            {
              label:
                "Report '3+ Positive Urine Bilirubin' as an expected classic finding of isolated pre-hepatic hemolytic anemia.",
              nextId: "term-prehepatic-gilbert",
              isBestPractice: false,
              feedback:
                "CLASSIC CAMLPR EXAM TRAP! Unconjugated bilirubin is bound to albumin and NEVER enters urine — urine bilirubin is ALWAYS NEGATIVE in pure pre-hepatic hemolysis!",
            },
          ],
        },
        "step-enzyme-pattern": {
          id: "step-enzyme-pattern",
          prompt:
            "Step 1 (Hepatocellular vs. Cholestatic Enzyme Pattern): Compare the transaminases (ALT/AST) against Alkaline Phosphatase (ALP) and synthetic markers:",
          analogyHint:
            "ALT/AST towering = Hepatocellular injury (AST:ALT > 2 = alcohol!). ALP towering = Biliary OR Bone/Placenta → ALWAYS check GGT or 5'-NT before calling liver disease!",
          options: [
            {
              label:
                "Markedly elevated ALT (1,920 U/L) & AST (1,210 U/L) with mild ALP (acute hepatitis) — OR AST 245 U/L / ALT 92 U/L (AST:ALT > 2) with ↑GGT, ↓Albumin (26 g/L), and prolonged INR (2.1).",
              nextId: "term-hepatocellular",
              isBestPractice: true,
              feedback:
                "Classic Hepatocellular injury pattern! Separate acute viral/toxic necrosis (ALT > AST in the thousands) from alcoholic liver disease (AST:ALT > 2) and chronic synthetic failure!",
            },
            {
              label:
                "Markedly elevated ALP (460 U/L) with only mild ALT/AST — need to determine whether ALP is hepatobiliary cholestasis, bone, or placental!",
              nextId: "step-cholestatic-confirm",
              isBestPractice: true,
              feedback:
                "Smart bench move! ALP comes from liver, bone, placenta, and intestine — ALWAYS pair ALP with GGT or 5'-Nucleotidase to confirm source!",
            },
            {
              label:
                "Call urgent biliary tract obstruction solely from an isolated ALP of 385 U/L in a healthy 13-year-old adolescent without checking GGT or 5'-NT.",
              nextId: "step-cholestatic-confirm",
              isBestPractice: false,
              feedback:
                "PEDIATRIC ALP TRAP! Active bone osteoblasts physiologically triple ALP in growing children and adolescents — check GGT (normal!) before scaring the clinician!",
            },
          ],
        },
        "step-cholestatic-confirm": {
          id: "step-cholestatic-confirm",
          prompt:
            "Step 2 (ALP Source Confirmation & Conjugated Hyperbilirubinemia Split): Inspect GGT, 5'-Nucleotidase (5'-NT), and conjugated bilirubin/stool findings:",
          analogyHint:
            "High ALP + High GGT/5'-NT = Hepatobiliary obstruction! High ALP + NORMAL GGT/5'-NT = Bone or Placenta! Isolated ↑Conjugated Bili + NORMAL ALP/GGT/ALT/AST = Dubin-Johnson or Rotor!",
          options: [
            {
              label:
                "ALP ↑↑ (490 U/L) paired with markedly elevated GGT (360 U/L) & 5'-NT, ↑↑Conjugated Bilirubin, dark urine, clay stools, and zero urobilinogen (or isolated benign ↑Conjugated Bili with completely normal ALP/GGT/ALT/AST = Dubin-Johnson/Rotor).",
              nextId: "term-obstructive-biliary",
              isBestPractice: true,
              feedback:
                "Confirmed hepatobiliary cholestatic obstruction when GGT/5'-NT & ALP soar together — and remember Dubin-Johnson/Rotor if conjugated bili rises alone with normal enzymes!",
            },
            {
              label:
                "ALP ↑↑ (385 U/L) paired with completely NORMAL GGT (19 U/L), NORMAL 5'-NT, and NORMAL bilirubin (<15 µmol/L) in a growing adolescent, Paget bone patient, or 3rd-trimester pregnancy.",
              nextId: "term-nonhepatic-alp",
              isBestPractice: true,
              feedback:
                "Textbook non-hepatic ALP confirmation! Normal GGT and normal 5'-NT definitively rule out biliary obstruction and point to bone or heat-stable placental ALP!",
            },
          ],
        },
        "term-light-bili": {
          id: "term-light-bili",
          prompt: "Resolution reached: Light-Exposed Neonatal Bilirubin Rejection Protocol.",
          isTerminal: true,
          outcomeTitle: "Reject Light-Exposed Bilirubin & Recollect Foil/Amber-Protected Specimen STAT",
          outcomeAction:
            "Reject the uncovered bilirubin tube immediately (PT-9) and notify the nursery/ED for a STAT recollection wrapped in aluminum foil or placed in an amber light-blocking sleeve! Bright UV/fluorescent room light photo-isomerizes bilirubin into colorless breakdown products (dropping levels 30–50%/hr), risking a dangerous FALSELY LOW value that delays blue-light phototherapy (450–470 nm → lumirubin) and risks neonatal kernicterus! Also reject gross hemolysis (inhibits Jendrassik-Grof diazo) and remember direct spectrophotometry (454/540 nm) is valid ONLY in neonates.",
          canadaRule:
            "CAMLPR PT-9 & CPS Neonatal Hyperbilirubinemia Standard: Protect all bilirubin specimens from light immediately; report in Canadian SI µmol/L (adult Total <20 µmol/L).",
        },
        "term-ammonia-ice": {
          id: "term-ammonia-ice",
          prompt: "Resolution reached: Compromised Plasma Ammonia Rejection & Ice-Slurry Protocol.",
          isTerminal: true,
          outcomeTitle: "Reject Warm / Smoky / Hemolyzed Ammonia → Redraw on Ice-Water Slurry STAT!",
          outcomeAction:
            "Cancel the compromised specimen immediately (PT-9): room-temperature delay allows RBCs and plasma GGT to deaminate glutamine into ammonia, cigarette smoke directly contaminates tubes with NH₃, and bare ice cubes lyse RBCs (3× plasma ammonia) — ALL causing severe FALSELY HIGH ammonia! Recollect smoke-free venous blood (no fist clenching/prolonged tourniquet) into EDTA or lithium-heparin plasma (NEVER ammonium heparin!), submerge immediately in an ICE-WATER SLURRY, centrifuge within 15–30 minutes, and assay STAT via GLDH (340 nm). Execute immediate RC-3 clinician phone read-back for verified critical hyperammonemia (ref 11–32 µmol/L)!",
          canadaRule:
            "CAMLPR PT-9 & RC-3: Plasma ammonia (11–32 µmol/L) requires strict ice-water slurry transport, rapid separation, zero hemolysis, and smoke-free collection; critical highs require immediate verbal read-back.",
        },
        "term-prehepatic-gilbert": {
          id: "term-prehepatic-gilbert",
          prompt: "Resolution reached: Unconjugated Hyperbilirubinemia (Pre-Hepatic Hemolysis vs. Gilbert/Crigler-Najjar).",
          isTerminal: true,
          outcomeTitle: "Unconjugated Hyperbilirubinemia: Negative Urine Bilirubin (Hemolysis vs. ↓UGT1A1)",
          outcomeAction:
            "Because unconjugated bilirubin is lipid-soluble and tightly bound to albumin, urine bilirubin is ALWAYS NEGATIVE! Differentiate etiology using CBC/hemolysis markers: (1) Pre-hepatic Hemolysis = ↑↑Unconjugated Bili + NEGATIVE urine bili + ↑↑urine urobilinogen + ↓haptoglobin, ↑LDH, ↑reticulocytes; (2) Gilbert Syndrome (~5% population, benign AR ↓UGT1A1) = mild intermittent unconjugated bili (25–50 µmol/L during fasting/stress) with completely normal CBC and liver enzymes; (3) Crigler-Najjar (severe neonatal AR absence of UGT1A1 → kernicterus risk; Type II responds to phenobarbital).",
          canadaRule:
            "CAMLPR EI-1 & EI-4: Always correlate unconjugated hyperbilirubinemia (µmol/L) with urine bilirubin (negative), urobilinogen, and hemolysis indices (haptoglobin/LDH/retics).",
        },
        "term-hepatocellular": {
          id: "term-hepatocellular",
          prompt: "Resolution reached: Hepatocellular Injury & Synthetic Function Assessment.",
          isTerminal: true,
          outcomeTitle: "Hepatocellular Injury (ALT/AST Pattern) + Synthetic Albumin & PT/INR Evaluation",
          outcomeAction:
            "Report verified IFCC P5P-supplemented ALT & AST (U/L) after ruling out hemolysis (RBCs inflate AST >> ALT) and substrate depletion (dilute massively high samples!): (1) Acute Viral / Toxic / Ischemic Hepatitis = ALT & AST soaring 10–100× URL (usually ALT > AST; ALT is cytoplasmic & liver-specific); (2) Alcoholic Liver Disease = AST:ALT > 2 (mitochondrial AST release + Vit B6/P5P depletion) paired with ↑GGT; (3) True Hepatic Synthetic Function = ↓Albumin (<35 g/L, t½ 20d) signals CHRONIC cirrhosis, whereas prolonged PT/INR (Factor VII t½ 6h) signals ACUTE fulminant failure (does NOT correct with parenteral Vit K, unlike cholestasis!).",
          canadaRule:
            "2026 Canadian IFCC Standard (EI-1, PT-4): Modern P5P-supplemented ALT/AST assays prevent false-low suppression in Vit B6–deficient alcoholic patients; correlate with Albumin (g/L) and PT/INR.",
        },
        "term-obstructive-biliary": {
          id: "term-obstructive-biliary",
          prompt: "Resolution reached: Post-Hepatic Obstructive Cholestasis vs. Inherited Conjugated Defects.",
          isTerminal: true,
          outcomeTitle: "Confirmed Hepatobiliary Cholestasis (↑↑ALP + ↑↑GGT + ↑↑Conjugated Bili & Delta Bili)",
          outcomeAction:
            "Markedly elevated ALP paired with elevated GGT and/or 5'-Nucleotidase definitively proves hepatobiliary cholestasis/obstruction! Expect ↑↑Conjugated (Direct) Bilirubin, DARK tea-colored urine (bilirubinuria+), pale clay-colored acholic stools, and ↓/ZERO urine urobilinogen. Remember Delta Bilirubin (conjugated bili covalently bound to albumin) causes direct bilirubin to linger ~20 days even AFTER surgical relief of obstruction (while urine bili clears!). Contrast with benign inherited Dubin-Johnson (MRP2 export defect, dark-pigmented liver lysosomes, ↑delta bili) and Rotor syndrome (no dark pigment), which elevate conjugated bilirubin with completely NORMAL ALP, GGT, ALT, and AST!",
          canadaRule:
            "CAMLPR EI-1 & EI-4: Always pair elevated ALP with GGT or 5'-NT to confirm biliary origin and interpret lingering post-obstruction direct bilirubin as albumin-bound Delta Bilirubin.",
        },
        "term-nonhepatic-alp": {
          id: "term-nonhepatic-alp",
          prompt: "Resolution reached: Non-Hepatic ALP Elevation (Bone vs. Placental Origin).",
          isTerminal: true,
          outcomeTitle: "Non-Hepatic ALP Confirmed (Normal GGT & 5'-NT) — Bone Growth, Paget, or Placenta",
          outcomeAction:
            "Because GGT and 5'-Nucleotidase are completely normal alongside normal bilirubin and transaminases, hepatobiliary cholestasis is effectively ruled out! Evaluate physiologic and pathologic non-hepatic ALP sources: (1) Bone osteoblast activity (physiologically elevated 2–3× adult URL in growing children/adolescents, healing fractures, Paget disease, osteomalacia, bone metastases — heat-labile at 56°C!); (2) Placental ALP (3rd-trimester pregnancy — uniquely HEAT-STABLE at 56–65°C, matching ectopic Regan isoenzyme!). Also verify tube type: never collect ALP in EDTA/citrate/oxalate!",
          canadaRule:
            "CAMLPR EI-4 & PT-4: Apply age- and sex-specific pediatric Canadian SI reference intervals for ALP (U/L) and use GGT or 5'-NT to distinguish hepatobiliary from bone/placental sources.",
        },
      },
    },
    {
      id: "cc7-tree-2",
      title: "Enzymology Kinetics, Substrate Depletion & Pancreatitis (Lipase vs. Macroamylase) Tree",
      subtitle:
        "Troubleshoot non-linear kinetic curves and substrate depletion, apply 2026 Choosing Wisely Canada Lipase-alone stewardship, decode Macroamylase, and catch hemolysis/EDTA/CK traps.",
      dacumCodes: ["EI-1", "EI-4", "PT-4", "PT-7", "PT-9", "RC-5"],
      startNodeId: "start-enzyme-pancreas",
      nodes: {
        "start-enzyme-pancreas": {
          id: "start-enzyme-pancreas",
          prompt:
            "Three clinical enzymology and pancreatic alerts flash across your chemistry analyzer workstation. Which issue will you troubleshoot first?",
          analogyHint:
            "Factory Assembly Line vs. Pancreatic Fire Alarm: Check reaction curves for substrate depletion, prioritize Lipase over Amylase, and block EDTA/hemolysis interference!",
          options: [
            {
              label:
                "Kinetic Reaction-Curve Flag: Severe acute hepatitis sample (AST 2,340 U/L, Total Bili 220 µmol/L) prints an abnormally low ALT of 58 U/L with a 'Substrate Depletion / Non-Linearity' flag!",
              nextId: "step-kinetics-depletion",
              isBestPractice: true,
              feedback:
                "Classic CAMLPR PT-7 analytical save! Always inspect the kinetic absorbance-versus-time curve before releasing a flagged enzyme!",
            },
            {
              label:
                "Pancreatic Enzyme Queue: Acute epigastric pain test-selection consult (Lipase vs. Amylase) OR asymptomatic patient with persistently high serum Amylase and normal Lipase.",
              nextId: "step-pancreas-triage",
              isBestPractice: true,
              feedback:
                "Apply 2026 Choosing Wisely Canada stewardship (Lipase ALONE!) and screen for the Stuck Giant Sponge (Macroamylase)!",
            },
            {
              label:
                "Specimen Integrity & Isoenzyme Alert: Hemolyzed LDH/AST, lavender EDTA tube submitted for ALP/Amylase, or crush-injury Total CK vs. ED chest-pain CK-MB request.",
              nextId: "step-isoenzyme-interference",
              isBestPractice: true,
              feedback:
                "Catch cofactor-chelating tubes and RBC hemolysis leaks immediately, and apply Choosing Wisely Canada CK vs. hs-Troponin rules!",
            },
          ],
        },
        "step-kinetics-depletion": {
          id: "step-kinetics-depletion",
          prompt:
            "Step 1 (Kinetic Absorbance Curve Audit at 340 nm): Pull up the continuous spectrophotometer monitoring trace for this ALT assay:",
          analogyHint:
            "Zero-order kinetics ([S] >> Km) shows a smooth, straight linear slope during the read window. Substrate depletion plunges steeply during lag phase then flatlines horizontally!",
          options: [
            {
              label:
                "Absorbance plunges steeply during the lag phase and then sits completely FLAT across the measurement window (substrate exhausted before read window!).",
              nextId: "term-substrate-depletion",
              isBestPractice: true,
              feedback:
                "Textbook SUBSTRATE DEPLETION! Overwhelming enzyme activity consumed all NADH/substrate early — dilute with saline and re-run!",
            },
            {
              label:
                "Absorbance decreases smoothly in a perfectly straight linear slope across the entire read window ([S] >> Km zero-order plateau) with in-control QC.",
              nextId: "term-zero-order-valid",
              isBestPractice: true,
              feedback:
                "Verified zero-order kinetics! Reaction velocity is strictly proportional to enzyme concentration — valid for release!",
            },
            {
              label:
                "Override the non-linearity flag and release raw ALT = 58 U/L because the flat slope during the read window implies low enzyme activity.",
              nextId: "term-substrate-depletion",
              isBestPractice: false,
              feedback:
                "SEVERE ANALYTICAL ERROR! Releasing a substrate-depleted enzyme turns a life-threatening 4,000 U/L acute liver necrosis into a fake '58 U/L' — ALWAYS dilute and re-analyze!",
            },
          ],
        },
        "step-pancreas-triage": {
          id: "step-pancreas-triage",
          prompt:
            "Step 1 (Pancreatic Enzyme Interpretation & Stewardship): Match the clinical case and enzyme results to the proper Canadian standard:",
          analogyHint:
            "Lipase stays elevated 8–14 days & beats Amylase (Choosing Wisely Canada = Lipase ALONE!). Macroamylase = ↑Serum Amylase + NORMAL Lipase + NORMAL/LOW Urine Amylase!",
          options: [
            {
              label:
                "ED patient with 4 days of severe epigastric pain radiating to the back: clinician asks whether to order Serum Lipase alone or co-order Amylase + Lipase.",
              nextId: "term-choosing-wisely-lipase",
              isBestPractice: true,
              feedback:
                "2026 Choosing Wisely Canada gold standard! Serum Lipase ALONE detects acute pancreatitis far better and stays elevated 8–14 days (while Amylase may already be normalizing by Day 4!).",
            },
            {
              label:
                "Asymptomatic outpatient with persistently elevated Serum Amylase (430 U/L), completely NORMAL Serum Lipase (32 U/L), and NORMAL/LOW Urine Amylase (ACCR <1%) — versus mumps/parotitis salivary S-AMY elevation.",
              nextId: "term-macroamylase",
              isBestPractice: true,
              feedback:
                "Bullseye! High serum amylase + normal lipase + normal/low urine amylase = benign Macroamylasemia (IgG/IgA complex stuck in blood)!",
            },
            {
              label:
                "Routinely co-order Serum Amylase + Lipase on every abdominal pain patient and diagnose acute pancreatitis whenever Amylase is elevated even if Lipase is normal.",
              nextId: "term-choosing-wisely-lipase",
              isBestPractice: false,
              feedback:
                "CHOOSING WISELY VIOLATION! Routine amylase co-ordering adds cost and false positives (salivary, bowel, renal, macroamylase) without adding diagnostic sensitivity over Lipase alone!",
            },
          ],
        },
        "step-isoenzyme-interference": {
          id: "step-isoenzyme-interference",
          prompt:
            "Step 1 (Specimen Interference, Cofactors & Isoenzyme Audit): Which tube/hemolysis/clinical isoenzyme pattern is on your bench?",
          analogyHint:
            "Hemolysis spikes LDH (100–150× RBCs, LD-1 > LD-2 flip!) & AST. EDTA chelates Mg²⁺/Zn²⁺/Ca²⁺ (destroys ALP & Amylase!). CK-MM rules rhabdomyolysis while hs-cTn rules AMI!",
          options: [
            {
              label:
                "Moderately hemolyzed serum shows LDH = 1,040 U/L (with LD-1 > LD-2 flipped ratio) and AST = 142 U/L alongside normal ALT = 22 U/L.",
              nextId: "term-hemolysis-ldh-ast",
              isBestPractice: true,
              feedback:
                "Classic in vitro hemolysis artifact! Red blood cells burst open releasing 100–150× plasma LDH (mostly LD-1/LD-2) and 15–40× plasma AST!",
            },
            {
              label:
                "Lavender K₂EDTA plasma was accidentally poured off for Alkaline Phosphatase (reads 4 U/L!) and Amylase (reads 8 U/L!).",
              nextId: "term-chelator-trap",
              isBestPractice: true,
              feedback:
                "Brilliant pre-analytical catch! EDTA strips away essential Mg²⁺/Zn²⁺ (ALP) and Ca²⁺ (Amylase) metal activators, collapsing enzyme activity!",
            },
            {
              label:
                "Crush-injury patient has Total CK = 26,800 U/L (CK-MM) with dark urine (3+ Blood dipstick, ZERO RBCs!) — contrast with an ED chest-pain request for CK-MB + LDH instead of hs-Troponin.",
              nextId: "term-ck-rhabdo-vs-mi",
              isBestPractice: true,
              feedback:
                "Perfect 2026 Canadian distinction: Total CK (CK-MM) is vital for rhabdomyolysis/AKI, whereas Choosing Wisely Canada retired CK-MB and LDH for AMI!",
            },
          ],
        },
        "term-substrate-depletion": {
          id: "term-substrate-depletion",
          prompt: "Resolution reached: Substrate Depletion Confirmed — Mandatory Saline Dilution Protocol.",
          isTerminal: true,
          outcomeTitle: "Catch Falsely Low Substrate Depletion → Dilute with Saline & Re-Run in Zero-Order Range!",
          outcomeAction:
            "HOLD the raw 58 U/L ALT immediately! Because overwhelming hepatocyte necrosis released thousands of U/L of ALT, all reagent substrate/NADH was consumed during the lag phase, collapsing the reaction out of linear zero-order kinetics ([S] >> Km) into a flat absorbance plateau! Perform an approved automated or manual dilution (e.g., 1:10 or 1:20 in normal saline), re-analyze confirming a smooth linear ΔA/min slope inside the AMR, multiply by the dilution factor (e.g., true ALT = 4,120 U/L!), and release with delta-check verification!",
          canadaRule:
            "CAMLPR PT-7 & EI-4: Never release enzyme results flagged for substrate depletion or non-linearity; always inspect the kinetic reaction curve and dilute into the linear zero-order analytical range.",
        },
        "term-zero-order-valid": {
          id: "term-zero-order-valid",
          prompt: "Resolution reached: Valid Zero-Order Kinetic Measurement Confirmed.",
          isTerminal: true,
          outcomeTitle: "Valid Zero-Order Kinetics ([S] >> Km) — Release Verified Enzyme Activity (U/L)",
          outcomeAction:
            "Confirm reagent excess ([S] ≥ 10–100× Km) maintains constant reaction velocity (ΔA/min) strictly proportional to enzyme concentration at 37°C with QC within Westgard limits! Recall Michaelis-Menten fundamentals: Km is the substrate concentration achieving ½ Vmax (lower Km = higher affinity); 1 U = 1 µmol substrate converted/min (1 U/L = 16.67 nkat/L in strict SI); competitive inhibitors increase apparent Km (unchanged Vmax) whereas noncompetitive inhibitors decrease Vmax (unchanged Km).",
          canadaRule:
            "CAMLPR PT-4 & PT-7: Clinical enzyme assays must operate under zero-order kinetics ([S] >> Km) at controlled 37°C and pH to yield accurate Canadian U/L activity.",
        },
        "term-choosing-wisely-lipase": {
          id: "term-choosing-wisely-lipase",
          prompt: "Resolution reached: Choosing Wisely Canada Acute Pancreatitis Stewardship.",
          isTerminal: true,
          outcomeTitle: "Order Serum Lipase ALONE (Drop Routine Amylase!) — Elevated 8–14 Days",
          outcomeAction:
            "Advise the clinician per 2026 Choosing Wisely Canada guidelines to order SERUM LIPASE ALONE for suspected acute pancreatitis! Lipase (requiring colipase and bile salts) rises within 4–8 hours, peaks at 24 hours, and stays elevated 8–14 days with significantly higher clinical sensitivity and specificity than amylase (especially in Day-4 late presenters, alcoholic pancreatitis, and hypertriglyceridemia-induced pancreatitis!). Diagnosis requires Lipase ≥3× URL with compatible pain/imaging; adding Amylase adds zero sensitivity while creating false positives from salivary, GI, and renal conditions.",
          canadaRule:
            "2026 Choosing Wisely Canada & CAMLPR RC-5: Serum Lipase ALONE is the recommended first-line biomarker for acute pancreatitis; eliminate redundant routine Amylase co-ordering.",
        },
        "term-macroamylase": {
          id: "term-macroamylase",
          prompt: "Resolution reached: Benign Macroamylasemia Differentiated from Pancreatitis & Salivary Disease.",
          isTerminal: true,
          outcomeTitle: "Benign Macroamylasemia ('Stuck Giant Sponge') — High Serum Amylase / Normal Lipase & Urine Amylase",
          outcomeAction:
            "Recognize Macroamylasemia: amylase covalently/immunologically bound to IgG or IgA (>200 kDa) is too large to cross the renal glomerulus, causing persistently elevated SERUM Amylase paired with completely NORMAL Serum Lipase and NORMAL or LOW Urine Amylase (Amylase-to-Creatinine Clearance Ratio ACCR <1%) in a pain-free patient! Confirm via PEG precipitation (or gel filtration) if requested, preventing unnecessary abdominal imaging or ERCP! (Contrast with mumps/parotitis salivary S-AMY elevation, where urine amylase IS elevated alongside normal lipase!)",
          canadaRule:
            "CAMLPR EI-4 & RC-5: Correlate isolated persistent hyperamylasemia with normal Lipase and low/normal Urine Amylase (ACCR <1%) to identify benign Macroamylasemia.",
        },
        "term-hemolysis-ldh-ast": {
          id: "term-hemolysis-ldh-ast",
          prompt: "Resolution reached: In Vitro Hemolysis Artifact on LDH & AST Caught.",
          isTerminal: true,
          outcomeTitle: "Reject Hemolyzed LDH & AST — RBCs Release 100–150× LDH (Fake LD-1 > LD-2 Flip!)",
          outcomeAction:
            "Reject the hemolyzed specimen for LDH and AST (PT-9) and request a clean non-hemolyzed redraw! RBCs hold ~100–150× plasma LDH (predominantly LD-1/LD-2) and ~15–40× plasma AST, so in vitro hemolysis mimics intravascular hemolysis by creating a massive false ↑LDH, a 'flipped' LD-1 > LD-2 ratio, and an isolated false ↑AST (while ALT stays nearly normal!). Also remember: if true in vivo hemolysis is suspected, pair non-hemolyzed LDH with haptoglobin (↓), unconjugated bilirubin (↑), and reticulocytes, and NEVER refrigerate LDH serum long-term because hepatic/skeletal LD-5 is cold-labile!",
          canadaRule:
            "CAMLPR PT-9 & EI-4: Enforce analyzer HIL hemolysis index cutoffs for LDH and AST; avoid cold storage prior to LDH isoenzyme analysis to preserve cold-labile LD-5.",
        },
        "term-chelator-trap": {
          id: "term-chelator-trap",
          prompt: "Resolution reached: Anticoagulant Metal-Chelator Interference on ALP & Amylase.",
          isTerminal: true,
          outcomeTitle: "Reject EDTA / Citrate / Oxalate Plasma for ALP & Amylase → Recollect Serum or Li-Heparin!",
          outcomeAction:
            "Cancel the falsely crushed ALP and Amylase results immediately (PT-9)! EDTA, sodium citrate, and potassium oxalate chelate essential divalent metal activators — specifically Mg²⁺ and Zn²⁺ required by Alkaline Phosphatase and Ca²⁺ required by Amylase (which also needs Cl⁻) — irreversibly suppressing enzymatic activity toward zero! Recollect in a serum separator (gold/red) or lithium-heparin (mint-green) tube per instrument SOP. (Also check for accidental EDTA cross-contamination whenever you see absurdly low ALP + critical low Ca²⁺ + critical high K⁺!)",
          canadaRule:
            "CAMLPR PT-1 & PT-9: Never assay ALP or Amylase on EDTA, citrate, or oxalate plasma; recognize divalent-cation chelation as a hallmark pre-analytical contamination pattern.",
        },
        "term-ck-rhabdo-vs-mi": {
          id: "term-ck-rhabdo-vs-mi",
          prompt: "Resolution reached: Rhabdomyolysis Critical Total CK vs. Choosing Wisely AMI Stewardship.",
          isTerminal: true,
          outcomeTitle: "Report Critical Rhabdomyolysis CK-MM Immediately · Direct AMI Requests to hs-Troponin!",
          outcomeAction:
            "1) Crush Injury / Rhabdomyolysis: Verify QC/dilution on Total CK = 26,800 U/L (predominantly skeletal CK-MM) and alert the clinician promptly (RC-3) — correlate with dark myoglobinuria (3+ Blood dipstick with ZERO RBCs on microscopy!), serum creatinine/eGFR (acute tubular necrosis risk!), and STAT K⁺ (life-threatening hyperkalemia from lysed myocytes!). 2) ED Chest Pain Request: Under 2026 Choosing Wisely Canada, politely redirect legacy CK-MB and LDH cardiac orders to serial high-sensitivity cardiac Troponin (hs-cTnI/T in ng/L), which completely replaced CK-MB and LDH for AMI!",
          canadaRule:
            "2026 Choosing Wisely Canada & CAMLPR RC-3/RC-5: Total CK (CK-MM) remains vital for rhabdomyolysis/myopathy; serial hs-Troponin replaces obsolete CK-MB and LDH for AMI.",
        },
      },
    },
  ],
  cheatSheet: [
    {
      category: "Bilirubin Metabolism & Jaundice Differential (Canadian SI)",
      rule: "Heme → Unconjugated Bili (B1, indirect, lipid-soluble, albumin-bound → NEVER in urine!) → Hepatic UGT1A1 → Conjugated Bili (B2, direct, water-soluble → urine+) → gut bacterial Urobilinogen (brown stool). Pre-hepatic (hemolysis): ↑↑Indirect, Urine Bili NEG, ↑↑Urobilinogen. Hepatic (hepatitis): ↑Both, Urine Bili +, Variable Urobilinogen. Post-hepatic (obstructive): ↑↑Direct, DARK tea urine (Bili+), PALE clay stools, ↓/ZERO Urobilinogen.",
      siValue: "Total Bili <20 µmol/L · Direct <5 µmol/L",
      examTrap:
        "Unconjugated bilirubin NEVER crosses the glomerulus — if a question shows isolated hemolytic anemia with 'positive urine bilirubin', that option is ALWAYS a trap!",
    },
    {
      category: "Inherited Bilirubin Syndromes & Delta Bilirubin",
      rule: "Unconjugated (↓UGT1A1): Gilbert (~5% pop, benign AR, mild 25–50 µmol/L on fasting/stress, normal LFTs) & Crigler-Najjar (Type I complete AR absence → severe kernicterus; Type II partial, responds to phenobarbital). Conjugated (normal LFTs, bilirubinuria+): Dubin-Johnson (AR MRP2/cMOAT export defect, dark pigmented hepatocyte lysosomes, ↑Delta Bili) & Rotor (AR SLCO1B1/1B3 uptake defect, NO dark pigment). Delta Bilirubin = conjugated bili covalently bound to albumin (reacts as Direct, NOT in urine, persists ~20-day albumin t½ after obstruction clears!).",
      siValue: "Gilbert 25–50 µmol/L · 1 mg/dL = 17.1 µmol/L",
      examTrap:
        "Direct bilirubin staying elevated 1–2 weeks AFTER successful gallstone stenting (while urine bilirubin turns negative!) is normal albumin-bound DELTA BILIRUBIN — not recurrent blockage!",
    },
    {
      category: "Bilirubin Methods, Light Protection & Neonatal Phototherapy",
      rule: "Jendrassik-Grof (Diazo): Bilirubin + diazotized sulfanilic acid → azobilirubin. Direct reacts directly in water; Total requires caffeine-sodium benzoate accelerator; alkaline tartrate shifts pink→blue at 600 nm (minimizing Hb optical overlap; gross hemolysis still chemically inhibits diazo!). Indirect = Total − Direct. Direct Spectrophotometry (454 nm − 540 nm Hb correction) = NEONATES ONLY (no dietary carotenoids!). Phototherapy (450–470 nm) converts lipid-soluble B1 → water-soluble lumirubin to prevent kernicterus.",
      siValue: "Diazo 600 nm · Neonatal Spec 454 / 540 nm",
      examTrap:
        "UV/fluorescent room light photo-degrades bilirubin by 30–50%/hr! ALWAYS wrap bilirubin tubes in foil or amber sleeves — uncovered neonatal tubes yield dangerous FALSELY LOW results!",
    },
    {
      category: "Enzyme Kinetics: Zero-Order, Michaelis-Menten & Substrate Depletion",
      rule: "Holoenzyme = Apoenzyme + Cofactor (activators: Mg²⁺ CK/ALP, Zn²⁺ ALP, Ca²⁺/Cl⁻ Amylase; coenzymes: NADH, P5P). Km = [S] at ½ Vmax (↓Km = ↑affinity). Zero-Order Kinetics ([S] >> Km, ≥10–100× Km): velocity independent of [S], strictly ∝ [E] (mandatory for measuring U/L at 37°C; 1 U/L = 16.67 nkat/L). First-Order ([S] << Km): rate ∝ [S]. Competitive inhibitor ↑apparent Km (same Vmax); Noncompetitive ↓Vmax (same Km).",
      siValue: "[S] >> Km · 37°C · 1 U/L = 16.67 nkat/L",
      examTrap:
        "SUBSTRATE DEPLETION TRAP: Massively elevated enzyme (e.g., ALT 4,000 U/L) exhausts reagent substrate during lag phase → flat absorbance curve → FALSELY LOW printed value! Inspect curve, DILUTE with saline, multiply by dilution factor!",
    },
    {
      category: "Hepatocellular Enzymes: ALT vs. AST, Alcoholic Ratio & IFCC P5P",
      rule: "Measured kinetically via NADH → NAD⁺ decrease at 340 nm (ALT coupled with LD; AST coupled with MDH). ALT = cytoplasmic & LIVER-SPECIFIC (acute viral/toxic hepatitis: both 10–100× URL, ALT > AST). AST = cytoplasmic + mitochondrial (liver, heart, skeletal muscle, RBCs). Alcoholic liver disease = AST:ALT > 2 (mitochondrial damage + Vit B6/P5P deficiency) + ↑GGT. Modern IFCC assays supplement exogenous P5P cofactor.",
      siValue: "ALT <35–45 U/L · AST <35–40 U/L",
      examTrap:
        "RBCs contain ~15–40× plasma AST (far more than ALT!) — in vitro hemolysis causes a disproportionate FALSE ↑AST! Always check HIL hemolysis index before interpreting an AST:ALT > 2 ratio!",
      is2026Update: true,
    },
    {
      category: "Cholestatic Panel (ALP, GGT, 5'-NT) & Hepatic Synthetic Markers",
      rule: "ALP (pH 9–10, p-NPP → 405 nm, Mg²⁺/Zn²⁺ activated): highest (>3–10× URL) in biliary obstruction/cholestasis and Paget bone disease; physiologically ↑ in growing children/adolescents & 3rd-trimester pregnancy (placental ALP is HEAT-STABLE at 56–65°C!). Confirm biliary origin with GGT (also induced by alcohol, phenytoin, phenobarbital) or 5'-Nucleotidase (BOTH normal in bone/pregnancy!). Synthetic failure: ↓Albumin (t½ 20d) = CHRONIC cirrhosis; ↑PT/INR (Factor VII t½ 6h) = ACUTE failure (Vit K corrects cholestasis, NOT parenchymal failure).",
      siValue: "ALP 35–120 U/L · GGT <50 U/L · Alb 35–50 g/L",
      examTrap:
        "NEVER collect ALP (or Amylase!) in lavender EDTA, citrate, or oxalate tubes — divalent cation chelation (Mg²⁺/Zn²⁺/Ca²⁺) crushes enzyme activity toward zero!",
    },
    {
      category: "Plasma Ammonia (NH₃): Urea Cycle & Strict Pre-Analytical Vault",
      rule: "Ammonia (from amino acid deamination/gut bacteria) is detoxified to urea in hepatocyte urea cycle. Skyrockets in cirrhosis/hepatic encephalopathy, fulminant liver failure, pediatric Reye syndrome, and urea cycle defects. Measured enzymatically via GLDH (NADPH decrease at 340 nm). Collect EDTA or Li-heparin plasma (NEVER ammonium heparin!), minimal tourniquet/no fist clenching, submerge IMMEDIATELY in ICE-WATER SLURRY, spin ≤15–30 min.",
      siValue: "Ammonia (NH₃) 11–32 µmol/L (Ice Slurry STAT)",
      examTrap:
        "FALSE ↑NH₃ triggers: (1) room-temp delay (cellular glutamine deamidation), (2) patient or phlebotomist SMOKING, (3) HEMOLYSIS (RBCs have 3× plasma NH₃), and (4) bare ice cubes causing RBC lysis! Always use an ice-water slurry!",
    },
    {
      category: "Pancreatitis (Choosing Wisely Lipase), Macroamylase, LDH & CK",
      rule: "Lipase (colipase + bile salts; rises 4–8h, peaks 24h, persists 8–14d; diagnostic ≥3× URL) is MORE sensitive & specific than Amylase (rises 2–12h, clears 3–5d; also salivary/bowel/ectopic/CKD). 2026 Choosing Wisely Canada: order LIPASE ALONE! Macroamylase (Amylase + IgG/IgA >200 kDa) = ↑Serum Amylase + NORMAL Lipase + NORMAL/LOW Urine Amylase (ACCR <1%). LDH: normal LD-2 > LD-1; flipped LD-1 > LD-2 = hemolysis/megaloblastic anemia (RBCs 100–150× plasma LDH; LD-5 cold-labile!). CK: CK-MM (>95% skeletal muscle) vital for rhabdomyolysis; hs-Troponin replaces CK-MB/LD for AMI.",
      siValue: "Lipase <60 U/L · AMY 30–110 · LDH 120–240 · CK 30–200 U/L",
      examTrap:
        "Do NOT co-order Amylase with Lipase for acute pancreatitis, do NOT refrigerate LDH serum long-term (destroys cold-labile LD-5!), and reject hemolyzed LDH (fake LD-1 > LD-2 flip)!",
      is2026Update: true,
    },
  ],
  questions: [
    {
      id: "cc7-q01",
      discipline: "chemistry",
      moduleId: "cc-7",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "A 29-year-old patient with an acute hemolytic crisis presents with scleral icterus. Verified non-hemolyzed, light-protected Canadian SI chemistry and urinalysis results are: Total Bilirubin = 94 µmol/L (ref <20), Direct (Conjugated) Bilirubin = 4 µmol/L (ref <5), ALT = 24 U/L, ALP = 72 U/L, and Haptoglobin <0.08 g/L. Which urinalysis pattern and biochemical mechanism BEST match this pre-hepatic jaundice?",
      options: [
        "Urine bilirubin 3+ positive and absent urine urobilinogen because lipid-soluble unconjugated bilirubin filters freely across the glomerulus",
        "Urine bilirubin NEGATIVE and markedly INCREASED urine urobilinogen because albumin-bound unconjugated bilirubin cannot cross the glomerulus while the healthy liver conjugates extra bilirubin into the gut",
        "Urine bilirubin 2+ positive and markedly increased urine urobilinogen because splenic macrophages conjugate bilirubin before releasing it into plasma",
        "Urine bilirubin NEGATIVE and absent urine urobilinogen because hemoglobin breakdown suppresses hepatocyte UGT1A1 conjugation completely",
      ],
      correctIndex: 1,
      analogyRationale:
        "The Bilirubin Waste-Refinery Highway! Unconjugated (indirect) bilirubin is oily, lipid-soluble 'crude grease' riding strapped tightly onto huge Albumin flatbed trucks — so it can NEVER squeeze through the kidney glomerulus into urine (Urine Bilirubin is STRICTLY NEGATIVE!). Meanwhile, the healthy Liver Refinery works overtime conjugating a huge share of that excess heme load and exporting extra bile into the intestine, where gut bacteria convert it into tons of urobilinogen — driving urine urobilinogen SKY-HIGH!",
      distractorNotes: [
        "Option A describes post-hepatic obstructive jaundice (positive urine bilirubin + absent urobilinogen) and wrongly claims lipid-soluble unconjugated bilirubin filters into urine.",
        "Option C wrongly places conjugation in splenic macrophages — conjugation occurs exclusively inside hepatocytes via UGT1A1, and unconjugated bilirubin cannot produce positive urine bilirubin.",
        "Option D wrongly claims hemolysis shuts down UGT1A1 and drops urobilinogen — pre-hepatic hemolysis markedly INCREASES intestinal and urinary urobilinogen!",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 19 (Bilirubin Metabolism & Prehepatic Jaundice); Quick Review Cards p. 107; CAMLPR Chemistry DACUM EI-1 (Feb 2025).",
      difficulty: "foundational",
    },
    {
      id: "cc7-q02",
      discipline: "chemistry",
      moduleId: "cc-7",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "A 66-year-old man presents with painless jaundice, pruritus, dark tea-colored urine, and pale clay-colored stools. Canadian SI results show: Total Bilirubin = 218 µmol/L, Direct Bilirubin = 186 µmol/L, Urine Bilirubin = 3+ positive, Urine Urobilinogen = absent/undetectable, ALP = 540 U/L, and GGT = 425 U/L. Ten days AFTER successful surgical biliary stenting restores normal brown stools and clears urine bilirubin to negative, his serum Direct Bilirubin still reads 48 µmol/L. What is the original diagnosis and why does Direct Bilirubin linger?",
      options: [
        "Pre-hepatic jaundice; lingering direct bilirubin reflects ongoing splenic red cell hemolysis",
        "Gilbert syndrome; lingering direct bilirubin reflects slow UGT1A1 enzyme regeneration",
        "Post-hepatic obstructive jaundice; lingering direct bilirubin reflects DELTA BILIRUBIN (conjugated bilirubin covalently bound to albumin, reacting as direct, unable to filter into urine, and clearing with albumin's ~20-day half-life)",
        "Acute viral hepatitis; lingering direct bilirubin reflects bacterial conversion of intestinal urobilinogen back into serum direct bilirubin",
      ],
      correctIndex: 2,
      analogyRationale:
        "Highway Blockade + The Delta Bilirubin Velcro Effect! A bricked-shut bile duct (gallstone or pancreatic head tumor) backs water-soluble conjugated crates straight into blood and dark tea-colored urine (3+ bilirubinuria) while starving the gut (pale clay-colored acholic stools + zero urobilinogen) and skyrocketing biliary ALP + GGT! During prolonged obstruction, conjugated bilirubin covalently welds onto albumin forming DELTA BILIRUBIN — it reacts in the direct diazo assay, CANNOT enter urine (explaining why urine bilirubin clears first!), and hangs around for albumin's ~20-day half-life even after the stent opens the duct!",
      distractorNotes: [
        "Option A contradicts every lab value — pre-hepatic hemolysis raises unconjugated bilirubin with negative urine bilirubin and high urobilinogen.",
        "Option B misidentifies Gilbert syndrome, which is benign mild unconjugated hyperbilirubinemia (25–50 µmol/L) with completely normal ALP/GGT and negative urine bilirubin.",
        "Option D confuses acute hepatocellular hepatitis (towering ALT/AST) with biliary obstruction and invents an incorrect mechanism for lingering direct bilirubin.",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 19 (Posthepatic Obstruction & Delta Bilirubin); CSMLS Biochem 100 Q&A #91; CAMLPR Chemistry DACUM EI-1 & EI-4.",
      difficulty: "case",
    },
    {
      id: "cc7-q03",
      discipline: "chemistry",
      moduleId: "cc-7",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "Which pairing accurately distinguishes the four classic inherited disorders of bilirubin metabolism by biochemical defect and predominant bilirubin fraction?",
      options: [
        "Gilbert (mild ↓UGT1A1) & Crigler-Najjar (severe/absent UGT1A1) cause UNCONJUGATED hyperbilirubinemia; Dubin-Johnson (canalicular MRP2/cMOAT export defect with dark-pigmented hepatocyte lysosomes) & Rotor (SLCO1B1/1B3 uptake defect, no dark pigment) cause CONJUGATED hyperbilirubinemia",
        "Gilbert & Dubin-Johnson cause UNCONJUGATED hyperbilirubinemia due to hemolysis; Crigler-Najjar & Rotor cause CONJUGATED hyperbilirubinemia due to gallstones",
        "Crigler-Najjar Type I is the most common benign adult jaundice (5% of population), whereas Gilbert syndrome causes fatal neonatal kernicterus from complete UGT1A1 absence",
        "Rotor syndrome produces intensely black-pigmented hepatocyte lysosomes and zero urine bilirubin, whereas Dubin-Johnson produces exclusively unconjugated bilirubin",
      ],
      correctIndex: 0,
      analogyRationale:
        "Split the 4 Inherited Bilirubin Syndromes cleanly in half! Packaging-bay UGT1A1 defects = UNCONJUGATED (Gilbert = common 5% benign mild fasting jaundice at 25–50 µmol/L; Crigler-Najjar Type I = rare complete absence → severe neonatal kernicterus, Type II = partial/phenobarbital-responsive). Export/storage defects = CONJUGATED with bilirubinuria & normal LFTs (Dark pigment = Dubin-Johnson via MRP2/cMOAT + elevated delta bili; Rotor = SLCO1B1/1B3 uptake defect with NO dark pigment!).",
      distractorNotes: [
        "Option B mixes up the two pairs (Dubin-Johnson is conjugated, Crigler-Najjar is unconjugated) and falsely attributes inherited enzyme/transporter defects to hemolysis or gallstones.",
        "Option C completely reverses Gilbert syndrome (common ~5% benign adult unconjugated jaundice) and Crigler-Najjar Type I (rare severe neonatal complete UGT1A1 deficiency).",
        "Option D reverses Dubin-Johnson (dark pigmented hepatocyte lysosomes, conjugated with bilirubinuria) and Rotor (no dark pigment, conjugated).",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 19 (Table 19.1: Gilbert, Crigler-Najjar, Dubin-Johnson & Rotor Syndromes); Harr Ch. 5 Q56 & Q60; CAMLPR DACUM EI-1.",
      difficulty: "foundational",
    },
    {
      id: "cc7-q04",
      discipline: "chemistry",
      moduleId: "cc-7",
      dacumDomain: "PT",
      dacumCode: "PT-4",
      stem: "Which analytical statement accurately contrasts the Jendrassik-Grof diazo reference method for serum bilirubin against direct spectrophotometric bilirubinometry?",
      options: [
        "In Jendrassik-Grof, conjugated bilirubin requires caffeine-sodium benzoate accelerator while unconjugated bilirubin reacts directly in plain water; direct spectrophotometry is preferred in elderly adults",
        "In Jendrassik-Grof, both direct and total bilirubin are measured at 340 nm using NADH oxidation; direct spectrophotometry measures blue azobilirubin at 600 nm",
        "Direct spectrophotometry corrects for hemoglobin at 600 nm and is unaffected by dietary beta-carotene in adult serum",
        "In Jendrassik-Grof, conjugated (direct) bilirubin reacts with diazotized sulfanilic acid without an accelerator, whereas Total Bilirubin requires caffeine-sodium benzoate accelerator and alkaline tartrate to form blue azobilirubin measured at ~600 nm; direct spectrophotometry (454 nm − 540 nm) is valid ONLY in neonates who lack interfering dietary carotenoids",
      ],
      correctIndex: 3,
      analogyRationale:
        "Diazo Chemistry vs. Neonatal Bilirubinometer! In the gold-standard Jendrassik-Grof assay, water-soluble Conjugated (Direct) Bilirubin reacts directly with diazotized sulfanilic acid in aqueous buffer, whereas lipid-soluble Unconjugated Bilirubin must first be pried loose from albumin using a caffeine-sodium benzoate accelerator to measure Total Bilirubin (Indirect = Total − Direct!). Adding alkaline tartrate shifts pink azobilirubin to blue measured at ~600 nm (avoiding hemoglobin optical overlap, though hemolysis still chemically inhibits the diazo reaction!). Direct spectrophotometry (454 nm bilirubin peak minus 540 nm oxyhemoglobin correction) works ONLY in neonates because adults ingest yellow carotenoids (carrots/greens) that absorb near 454 nm!",
      distractorNotes: [
        "Option A reverses which fraction requires the caffeine-benzoate accelerator (unconjugated needs it, conjugated reacts directly) and wrongly recommends direct spec for adults.",
        "Option B confuses diazo bilirubin colorimetry (600 nm azobilirubin) with coupled enzymatic transaminase kinetics (340 nm NADH).",
        "Option C ignores the classic carotenoid interference that restricts direct spectrophotometry strictly to neonates (and uses 454/540 nm, not 600 nm).",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 19 (Bilirubin Methods: Jendrassik-Grof & Direct Spectrophotometry); Quick Review Cards p. 105; CAMLPR Chemistry DACUM PT-4.",
      difficulty: "foundational",
    },
    {
      id: "cc7-q05",
      discipline: "chemistry",
      moduleId: "cc-7",
      dacumDomain: "PT",
      dacumCode: "PT-9",
      stem: "A 3-day-old jaundiced newborn has a capillary heel-stick serum bilirubin collected in a clear, unwrapped microtube that sits under bright nursery fluorescent lamps for 2.5 hours before arriving in the core laboratory, and the serum also exhibits 3+ gross hemolysis. Why must the MLT reject this specimen and request a foil-wrapped, non-hemolyzed recollection STAT?",
      options: [
        "UV/blue light photo-oxidizes/isomerizes bilirubin causing a dangerous FALSELY LOW result (up to 30–50% loss, risking missed neonatal kernicterus), and hemoglobin chemically inhibits the Jendrassik-Grof diazo reaction",
        "Fluorescent light converts unconjugated bilirubin into delta bilirubin causing a falsely high conjugated result, while hemolysis stabilizes total bilirubin",
        "Room light only affects adult conjugated bilirubin after 24 hours, so neonatal bilirubin tubes never require foil wrapping when analyzed by diazo chemistry",
        "Blue phototherapy light works by binding bilirubin permanently to albumin, so room light falsely doubles measured neonatal unconjugated bilirubin",
      ],
      correctIndex: 0,
      analogyRationale:
        "Sunlight Vampire Physics! Blue/UV light (~450–470 nm) photo-isomerizes lipid-soluble unconjugated bilirubin into water-soluble lumirubin — which is life-saving inside a newborn's skin under phototherapy lamps (preventing lipid-soluble bilirubin from crossing the immature blood-brain barrier and causing irreversible basal ganglia KERNICTERUS!), yet catastrophic inside an unwrapped lab tube! Exposure to bright nursery/lab lighting destroys 30–50% of bilirubin within hours, creating a dangerously FALSELY LOW reading that could withhold urgent phototherapy or exchange transfusion — compounded by gross hemolysis chemically inhibiting diazo azobilirubin formation! Reject and redraw STAT wrapped in aluminum foil or an amber light-blocking sleeve!",
      distractorNotes: [
        "Option B invents a non-existent light-to-delta-bilirubin conversion and wrongly claims hemolysis stabilizes diazo bilirubin.",
        "Option C dangerously understates photodegradation speed — bilirubin drops significantly within 1–2 hours of bright fluorescent/sunlight exposure!",
        "Option D reverses both phototherapy physiology (lumirubin is water-soluble and excreted, NOT bound to albumin) and the direction of light error (light DECREASES measured bilirubin!).",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 1 (Specimen Handling) & Ch. 19/30 (Neonatal Jaundice); Quick Review Cards p. 22 & 105; CAMLPR Chemistry DACUM PT-9 & RC-3.",
      difficulty: "applied",
    },
    {
      id: "cc7-q06",
      discipline: "chemistry",
      moduleId: "cc-7",
      dacumDomain: "PT",
      dacumCode: "PT-4",
      stem: "To accurately quantify an enzyme's catalytic activity in Canadian units per litre (U/L) on a clinical chemistry analyzer using continuous kinetic monitoring, which Michaelis-Menten kinetic condition MUST be maintained, and what does the constant Km represent?",
      options: [
        "First-order kinetics ([S] << Km) so reaction rate depends on substrate concentration; Km equals the maximum reaction velocity Vmax",
        "Zero-order kinetics ([S] << Km) where enzyme concentration is in huge excess over substrate; higher Km indicates tighter binding affinity",
        "Zero-order kinetics ([S] >> Km, typically 10–100× Km) so the enzyme is saturated at Vmax and reaction rate is strictly proportional to enzyme concentration; Km is the substrate concentration at ½ Vmax (inverse measure of affinity)",
        "Equilibrium endpoint kinetics where the enzyme shifts the thermodynamic equilibrium constant toward product; competitive inhibitors lower Vmax without altering Km",
      ],
      correctIndex: 2,
      analogyRationale:
        "The Factory Assembly Line! To count how many enzyme workers are inside a patient's serum (1 U = 1 µmol substrate converted per minute at 37°C; strict SI katal = mol/s, 1 U/L = 16.67 nkat/L), you must flood the conveyor belt with massive excess substrate ([S] >> Km, ≥10–100× Km) so every worker runs flat-out at Vmax — that is ZERO-ORDER KINETICS, where reaction rate is independent of [S] and strictly proportional to [E]! Remember Km = substrate concentration yielding exactly ½ Vmax, acting as an INVERSE measure of affinity (lower Km = tighter binding!).",
      distractorNotes: [
        "Option A confuses first-order kinetics (used to measure substrate concentration, not enzyme activity!) with zero-order kinetics and misdefines Km as Vmax.",
        "Option B contradicts the definition of zero-order kinetics (requires [S] >> Km, not [S] << Km) and reverses affinity (lower Km = higher affinity!).",
        "Option D gets two fundamental enzymology rules backwards: enzymes lower activation energy WITHOUT altering equilibrium, and COMPETITIVE inhibitors raise apparent Km (unchanged Vmax), whereas NONCOMPETITIVE inhibitors lower Vmax!",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 8 (Enzyme Kinetics & Michaelis-Menten Principles); CAMLPR Chemistry DACUM PT-4.",
      difficulty: "foundational",
    },
    {
      id: "cc7-q07",
      discipline: "chemistry",
      moduleId: "cc-7",
      dacumDomain: "PT",
      dacumCode: "PT-7",
      stem: "A patient admitted with severe acetaminophen hepatotoxicity has verified AST = 3,120 U/L, INR = 2.4, and Total Bilirubin = 148 µmol/L, yet the automated chemistry analyzer prints ALT = 68 U/L accompanied by a 'Substrate Depletion / Non-Linear Reaction' flag. Inspecting the 340 nm kinetic trace reveals a steep absorbance plunge during the initial lag phase followed by a completely flat line across the measurement window. What caused this discrepancy and what is the required MLT bench action?",
      options: [
        "Acetaminophen selectively destroys cytoplasmic ALT while sparing mitochondrial AST; release ALT = 68 U/L as verified",
        "Massive ALT activity exhausted all reagent substrate/NADH prior to the read window, dropping the assay out of zero-order kinetics and generating a FALSELY LOW result; DILUTE the specimen with saline, re-run within the linear zero-order range, and multiply by the dilution factor",
        "High bilirubin at 148 µmol/L accelerated the zero-order slope to infinity; add exogenous bilirubin blanking reagent and divide the result by two",
        "The cuvette lamp drifted downward; recalibrate the ALT assay using a lower calibrator setpoint without diluting the patient sample",
      ],
      correctIndex: 1,
      analogyRationale:
        "The Substrate Depletion Trap! When severe acute liver necrosis dumps thousands of U/L of ALT onto the Factory Assembly Line, that massive army of enzyme workers chews through EVERY substrate/NADH box during the initial lag phase BEFORE the photometer begins reading ΔA/min! The 340 nm trace flatlines horizontally during the read window, tricking the algorithm into printing a dangerously FALSELY LOW result (68 U/L instead of ~4,200 U/L!). Under CAMLPR PT-7, NEVER release a substrate-depleted flag — dilute the sample with saline (e.g., 1:10 or 1:20), verify a smooth linear zero-order slope, and multiply by the dilution factor!",
      distractorNotes: [
        "Option A misses a classic catastrophic analytical failure — acetaminophen necrosis causes massive ALT elevation (often exceeding AST!), never a benign 68 U/L!",
        "Option C fabricates a nonexistent bilirubin blanking math rule that would never restore depleted NADH substrate.",
        "Option D wrongly blames calibration when QC is fine and the patient's own reaction curve clearly exhibits substrate exhaustion!",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 8 (Kinetic Assays & Substrate Depletion); CAMLPR Chemistry DACUM PT-7 & EI-4 (Feb 2025).",
      difficulty: "case",
    },
    {
      id: "cc7-q08",
      discipline: "chemistry",
      moduleId: "cc-7",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "A 51-year-old man with chronic heavy alcohol intake presents with hepatomegaly. Verified non-hemolyzed Canadian SI results obtained on modern IFCC-standardized assays are: AST = 238 U/L (ref <38), ALT = 84 U/L (ref <42), GGT = 390 U/L (ref <50), and ALP = 132 U/L. Why does alcoholic liver injury classically produce an AST:ALT ratio > 2, and why do 2026 IFCC-standardized ALT/AST reagents include exogenous pyridoxal-5'-phosphate (P5P)?",
      options: [
        "ALT resides inside hepatocyte mitochondria while AST is strictly cytoplasmic; P5P prevents hemolysis inside the sample tube",
        "Alcohol selectively induces bile canalicular ALT synthesis; P5P converts AST into alkaline phosphatase at 37°C",
        "AST is exclusively liver-specific whereas ALT derives mainly from skeletal muscle; P5P acts as an EDTA chelator",
        "Alcohol selectively injures hepatocyte mitochondria (releasing abundant mitochondrial AST) and causes Vitamin B6 (P5P) deficiency which depresses cytoplasmic liver-specific ALT more than AST; IFCC reagents add exogenous P5P so B6-deficient patients do not yield falsely low transaminase activity",
      ],
      correctIndex: 3,
      analogyRationale:
        "Liver Injury Blueprint + 2026 IFCC P5P Update! ALT sits exclusively in hepatocyte cytoplasm (making ALT the most liver-specific transaminase, typically > AST in acute viral hepatitis), whereas AST lives in BOTH cytoplasm AND mitochondria (plus heart, muscle, and RBCs). Chronic ethanol poisons liver mitochondria (spilling mitochondrial AST) AND depletes Vitamin B6 / pyridoxal-5'-phosphate (P5P) coenzyme — suppressing ALT even harder than AST and driving AST:ALT > 2 (paired with ethanol-induced ↑GGT)! Modern 2026 Canadian IFCC assays supplement exogenous P5P directly in the reagent so malnourished/alcoholic patients get accurate, standardized U/L measurements rather than falsely suppressed readings!",
      distractorNotes: [
        "Option A swaps the subcellular locations of ALT (cytoplasmic) and AST (cytoplasmic + mitochondrial) and misstates P5P's role.",
        "Option B invents fictitious biochemistry — alcohol induces microsomal GGT (not ALT), and P5P is a transaminase coenzyme, never an ALP converter.",
        "Option C gets tissue specificity completely backwards — ALT is far more liver-specific than widely distributed AST!",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 8 & Ch. 19 (AST/ALT Isoenzymes, Alcoholic Liver Disease & IFCC P5P Standardization); CAMLPR DACUM EI-1 & PT-4.",
      is2026Update: true,
      canadaUpdateNote:
        "Modern 2026 Canadian clinical chemistry laboratories follow IFCC 37°C reference methods supplemented with exogenous pyridoxal-5'-phosphate (P5P) to eliminate false-low ALT/AST suppression in Vitamin B6–deficient patients.",
      difficulty: "applied",
    },
    {
      id: "cc7-q09",
      discipline: "chemistry",
      moduleId: "cc-7",
      dacumDomain: "EI",
      dacumCode: "EI-4",
      stem: "Two outpatients present with isolated elevated serum Alkaline Phosphatase (ALP): Patient A (a 58-year-old woman with RUQ discomfort) has ALP = 465 U/L, GGT = 342 U/L, and elevated 5'-Nucleotidase; Patient B (a 34-year-old woman at 34 weeks gestation) has ALP = 310 U/L, GGT = 16 U/L, normal 5'-Nucleotidase, normal ALT/AST/Bilirubin, and her ALP activity retains >90% activity after 10 minutes at 56°C. How should these two ALP patterns be interpreted?",
      options: [
        "Patient A's elevated GGT and 5'-Nucleotidase confirm hepatobiliary/cholestatic ALP origin; Patient B's normal GGT/5'-NT and heat-stable ALP confirm benign physiological 3rd-trimester PLACENTAL ALP (similarly, growing children or Paget bone disease raise heat-labile bone ALP with normal GGT)",
        "Patient A has Paget disease of bone because GGT is specific for osteoblasts; Patient B has acute gallstone obstruction requiring urgent surgery",
        "Both Patient A and Patient B have acute viral hepatitis because ALP is the earliest and most specific marker of hepatocyte necrosis",
        "Patient B's heat stability at 56°C proves bone osteoblast ALP, because bone ALP is the most heat-stable human ALP isoenzyme",
      ],
      correctIndex: 0,
      analogyRationale:
        "ALP Tissue Detective — GGT & 5'-NT Always Break the Tie! Because ALP lives in biliary canaliculi, bone osteoblasts, placenta, and intestine, an isolated high ALP NEVER proves liver disease by itself! Pair ALP with GGT or 5'-Nucleotidase (neither rises in bone disease or pregnancy!): Patient A (↑ALP + ↑GGT + ↑5'-NT) = confirmed hepatobiliary cholestasis! Patient B (↑ALP + normal GGT/5'-NT + heat-stable at 56–65°C at 34 weeks) = benign physiological 3rd-trimester PLACENTAL ALP (matching heat-stable Regan isoenzyme)! Remember heat stability from most to least stable: Placental (Regan) > Intestinal > Liver > Bone (most heat-labile!).",
      distractorNotes: [
        "Option B gets GGT's tissue specificity completely backwards — GGT is strictly hepatobiliary/microsomal and stays NORMAL in bone disease and pregnancy!",
        "Option C confuses cholestatic ALP with hepatocellular transaminases (ALT/AST).",
        "Option D reverses ALP thermal stability — BONE ALP is the MOST heat-labile isoenzyme (inactivated at 56°C), whereas PLACENTAL ALP is the MOST heat-stable!",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 8 (ALP Isoenzymes, GGT & 5'-Nucleotidase); Quick Review Cards p. 99; CAMLPR Chemistry DACUM EI-4.",
      difficulty: "applied",
    },
    {
      id: "cc7-q10",
      discipline: "chemistry",
      moduleId: "cc-7",
      dacumDomain: "PT",
      dacumCode: "PT-9",
      stem: "An Emergency Department nurse collects a STAT venous plasma Ammonia (Canadian SI ref: 11–32 µmol/L) for a disoriented cirrhotic patient suspected of hepatic encephalopathy. The lithium-heparin tube sits on the ward counter at room temperature for 50 minutes before transport, arrives visibly hemolyzed (2+), and the requisition notes the patient finished a cigarette 15 minutes before phlebotomy. What is the analytical effect of these variables and the required MLT action?",
      options: [
        "Room-temperature delay and smoking cause falsely LOW ammonia via evaporation; analyze immediately and double the result",
        "Room-temperature cellular glutamine deamidation, RBC hemolysis (3× plasma NH₃), and tobacco smoke ALL cause severe FALSELY HIGH ammonia; REJECT the specimen and recollect smoke-free EDTA or Li-heparin plasma submerged immediately in an ICE-WATER SLURRY, spinning within 15–30 minutes",
        "Collect the replacement specimen in an ammonium-heparin tube packed in dry bare ice cubes so whole blood freezes solid during transport",
        "Heparin and EDTA invalidate the GLDH enzymatic assay; recollect clotted serum in a plain red-top tube and allow 60 minutes for complete clot retraction at room temperature",
      ],
      correctIndex: 1,
      analogyRationale:
        "The Frozen Ammonia Vault! Plasma Ammonia (NH₃, 11–32 µmol/L) is one of the most pre-analytically fragile analytes in clinical chemistry! Leaving blood warm lets RBCs and plasma GGT deaminate glutamine/amino acids into extra NH₃ within minutes, RBC lysis releases 3× intracellular ammonia, and cigarette smoke contaminates blood/air directly with exogenous ammonia — EVERY SINGLE ONE drives massive FALSELY HIGH ammonia! Reject under PT-9 and redraw smoke-free EDTA or lithium/sodium heparin plasma (NEVER ammonium heparin!) with minimal tourniquet/no fist clenching, chill immediately in an ICE-WATER SLURRY (never bare ice cubes that lyse RBCs!), spin within 15–30 minutes, assay via GLDH (340 nm), and phone verified critical highs with RC-3 read-back!",
      distractorNotes: [
        "Option A reverses the direction of error — delay, hemolysis, and smoking all falsely INCREASE plasma ammonia!",
        "Option C commits two classic fatal traps: AMMONIUM heparin directly adds exogenous NH₄⁺ to the sample, and bare ice cubes freeze/lyse red blood cells!",
        "Option D requires 60 minutes of warm clotting, which destroys ammonia accuracy via massive in vitro cellular deamidation — plasma chilled on ice slurry is mandatory!",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 19 (Tests Measuring Nitrogen Metabolism — Ammonia); Quick Review Cards p. 22; CAMLPR Chemistry DACUM PT-9 & RC-3.",
      difficulty: "applied",
    },
    {
      id: "cc7-q11",
      discipline: "chemistry",
      moduleId: "cc-7",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "Two hospitalized liver patients are evaluated for hepatic synthetic capacity. Patient X (48 hours post-massive toxic liver injury) has normal Serum Albumin = 41 g/L (ref 35–50) yet a critically prolonged PT/INR = 2.9 that FAILS to correct after parenteral Vitamin K administration. Patient Y (8-year history of alcoholic cirrhosis) has Serum Albumin = 24 g/L, PT/INR = 1.7, and Ammonia = 98 µmol/L. Which biochemical explanation accounts for the divergence between Albumin and PT/INR in acute versus chronic liver failure?",
      options: [
        "Albumin has a 6-hour half-life making it the earliest marker of acute liver failure, whereas coagulation Factor VII has a 20-day half-life",
        "Prolonged PT/INR that FAILS to correct after parenteral Vitamin K confirms extrahepatic biliary obstruction rather than parenchymal hepatocyte failure",
        "Albumin has a long ~20-day half-life (so it stays normal in 48-hour acute failure and falls mainly in CHRONIC cirrhosis), whereas Vitamin K–dependent Factor VII has a short ~6-hour half-life causing rapid PT/INR prolongation in ACUTE parenchymal failure that does NOT correct with parenteral Vitamin K",
        "Hepatocytes do not synthesize albumin or coagulation factors; both abnormalities stem strictly from glomerular protein loss",
      ],
      correctIndex: 2,
      analogyRationale:
        "True Liver Synthesis: Acute Clock (PT/INR) vs. Chronic Calendar (Albumin)! Aminotransferases (ALT/AST) only tell you hepatocytes are LEAKING — they don't measure true synthetic capacity! Albumin (35–50 g/L) carries a ~20-day half-life, so in 48-hour acute fulminant failure Albumin still looks normal (41 g/L), whereas in chronic cirrhosis Albumin steadily drops (24 g/L)! By contrast, hepatic Factor VII carries a tiny ~6-hour half-life, causing PT/INR to shoot up within 24–48 hours of acute liver failure! And remember the classic Vitamin K response test: in biliary cholestasis (malabsorption of fat-soluble Vit K), parenteral Vit K rapidly corrects PT/INR; in severe parenchymal hepatocyte failure (Patient X), damaged cells cannot manufacture factors even when given Vit K!",
      distractorNotes: [
        "Option A swaps the exact half-lives of Albumin (~20 days) and Factor VII (~6 hours)!",
        "Option B reverses the Vitamin K correction test — biliary cholestasis CORRECTS with parenteral Vitamin K, whereas parenchymal liver failure FAILS to correct!",
        "Option D ignores basic hepatic physiology — the liver is the sole site of albumin synthesis and produces almost all coagulation factors (except vWF/Factor VIII endothelial production).",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 19 (Tests Measuring Hepatic Synthetic Ability); CAMLPR Chemistry DACUM EI-1 & EI-4.",
      difficulty: "case",
    },
    {
      id: "cc7-q12",
      discipline: "chemistry",
      moduleId: "cc-7",
      dacumDomain: "RC",
      dacumCode: "RC-5",
      stem: "A 46-year-old patient arrives at a Canadian Emergency Department on Day 4 of severe epigastric pain radiating to the back after binge alcohol intake. The resident asks whether to order BOTH Serum Amylase and Serum Lipase to rule out acute pancreatitis. Under 2026 Choosing Wisely Canada laboratory stewardship guidelines, what is the evidence-based recommendation and kinetic rationale?",
      options: [
        "Order Serum LIPASE ALONE (do NOT co-order Amylase): Lipase has higher sensitivity and specificity for acute pancreatitis (including alcoholic pancreatitis), rises within 4–8 hours, and remains elevated 8–14 days, whereas Amylase normalizes in 3–5 days and causes frequent non-pancreatic false positives",
        "Order Serum AMYLASE ALONE because Amylase stays elevated 14–21 days and is strictly specific to pancreatic acinar cells",
        "Always co-order BOTH Serum Amylase and Serum Lipase plus Acid Phosphatase because acute pancreatitis cannot be diagnosed unless all three exceed 10× URL simultaneously",
        "Order Urine Amylase instead of Serum Lipase because Lipase does not rise until 72 hours after pain onset",
      ],
      correctIndex: 0,
      analogyRationale:
        "The Pancreatic Fire Alarm + 2026 Choosing Wisely Canada! Serum Lipase (requiring colipase + bile salts) is the undisputed Canadian first-line test for acute pancreatitis: it rises within 4–8h, peaks at 24h, and stays elevated 8–14 DAYS (catching Day-4 late presenters and alcoholic/hypertriglyceridemic pancreatitis where Amylase has already normalized or stayed deceptively low!). Choosing Wisely Canada explicitly recommends ordering LIPASE ALONE — dropping routine Amylase co-ordering eliminates non-pancreatic false alarms (salivary mumps, bowel ischemia, ectopic pregnancy, renal insufficiency, macroamylase) and saves healthcare resources!",
      distractorNotes: [
        "Option B gets both kinetics and tissue specificity backwards — Amylase clears rapidly in 3–5 days and comes from salivary glands and multiple non-pancreatic tissues!",
        "Option C violates Choosing Wisely Canada stewardship AND includes obsolete Acid Phosphatase (prostatic enzyme, NOT a liver or pancreatic test — classic CSMLS Biochem 100 Q&A #98/99 trap!).",
        "Option D misstates Lipase kinetics — Lipase rises rapidly within 4–8 hours (not 72 hours) and is the definitive serum biomarker.",
      ],
      sourceCitation:
        "Choosing Wisely Canada (CAEP / CAGS / CSCC Acute Pancreatitis Recommendations); Bishop Clinical Chemistry 9th Ed. (2023), Ch. 8 (Lipase & Amylase); CAMLPR DACUM RC-5 & EI-4.",
      is2026Update: true,
      canadaUpdateNote:
        "Choosing Wisely Canada recommends ordering Serum Lipase ALONE rather than co-ordering Amylase and Lipase for the diagnosis of suspected acute pancreatitis.",
      difficulty: "applied",
    },
    {
      id: "cc7-q13",
      discipline: "chemistry",
      moduleId: "cc-7",
      dacumDomain: "EI",
      dacumCode: "EI-4",
      stem: "An asymptomatic 57-year-old outpatient with zero abdominal pain, normal abdominal ultrasound, and normal renal function (eGFR 96 mL/min/1.73m²) exhibits persistently elevated Serum Amylase across three visits: Serum Amylase = 445 U/L (ref 30–110), Serum Lipase = 31 U/L (ref <60), and 24-hour Urine Amylase = LOW-NORMAL with an Amylase-to-Creatinine Clearance Ratio (ACCR) of 0.4% (ref 1–4%). Which benign laboratory entity explains this pattern?",
      options: [
        "Acute necrotizing hemorrhagic pancreatitis in its recovery phase",
        "Acute epidemic mumps parotitis releasing excess low-molecular-weight salivary S-amylase",
        "Chronic renal failure blocking tubular secretion of both lipase and creatinine",
        "Macroamylasemia: circulating Amylase complexed with IgG or IgA (>200 kDa) is too large to cross the renal glomerulus, causing persistently elevated Serum Amylase with NORMAL Lipase and NORMAL/LOW Urine Amylase",
      ],
      correctIndex: 3,
      analogyRationale:
        "The Stuck Giant Sponge (Macroamylase)! Normal amylase (~55 kDa) slips right through the kidney glomerulus into urine — so true acute pancreatitis AND salivary mumps both elevate URINE amylase alongside serum amylase! In benign Macroamylasemia, normal amylase binds an IgG or IgA immunoglobulin forming a massive >200 kDa complex that gets STUCK in the bloodstream: serum amylase stays persistently elevated, the patient has ZERO pain, Serum Lipase is NORMAL, and Urine Amylase is NORMAL or LOW (ACCR <1%)! Confirming macroamylase (via PEG precipitation or gel filtration) spares the patient needless invasive workups!",
      distractorNotes: [
        "Option A contradicts the painless clinical presentation, normal ultrasound, normal Lipase (which persists 8–14d in pancreatitis!), and low-normal urine amylase.",
        "Option B misses the urine amylase clue — salivary S-amylase is small (~55 kDa) and filters freely into urine, elevating urine amylase (ACCR normal/high, NOT <1%)!",
        "Option C is excluded directly by the patient's completely normal eGFR of 96 mL/min/1.73m².",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 8 (Amylase & Macroenzymes); CAMLPR Chemistry DACUM EI-4 & RC-5.",
      difficulty: "case",
    },
    {
      id: "cc7-q14",
      discipline: "chemistry",
      moduleId: "cc-7",
      dacumDomain: "PT",
      dacumCode: "PT-9",
      stem: "During a busy evening shift, two compromised chemistry tubes reach your analyzer: Tube 1 is a lavender K₂EDTA plasma sample accidentally submitted for Alkaline Phosphatase and Amylase (reading 3 U/L and 7 U/L respectively); Tube 2 is a 2+ hemolyzed serum tube showing LDH = 1,120 U/L (electrophoresis LD-1 > LD-2 flip) and AST = 136 U/L with normal ALT = 21 U/L. Which biochemical mechanisms explain BOTH distortions?",
      options: [
        "EDTA stimulates excess ALP/Amylase leading to substrate depletion; hemolysis selectively destroys LD-5 at room temperature",
        "EDTA chelates essential divalent metal activators (Mg²⁺/Zn²⁺ for ALP and Ca²⁺ for Amylase) collapsing their activity toward zero; in vitro hemolysis ruptures RBCs releasing ~100–150× plasma LDH (creating a fake LD-1 > LD-2 flip) and ~15–40× plasma AST",
        "EDTA oxidizes NADH at 340 nm causing falsely high ALP; hemolysis drops serum LDH because hemoglobin binds LD-1 irreversibly",
        "Amylase requires potassium ions neutralized by K₂EDTA; LDH isoenzymes are unaffected by hemolysis because red blood cells lack lactate dehydrogenase",
      ],
      correctIndex: 1,
      analogyRationale:
        "Two Must-Know Pre-Analytical Enzyme Traps! Tube 1: Alkaline Phosphatase requires Mg²⁺ and Zn²⁺ activators, while Amylase requires Ca²⁺ (and Cl⁻) — submitting lavender EDTA (or citrate/oxalate!) plasma chelates those divalent cations and CRUSHES both enzymes toward zero! (Never accept EDTA/citrate/oxalate for ALP or Amylase!) Tube 2: Red blood cells are bursting with intracellular enzymes — ~100–150× plasma LDH (dominated by heart/RBC LD-1 & LD-2, forging a fake 'flipped' LD-1 > LD-2 pattern!) and ~15–40× plasma AST (with minimal ALT)! Reject BOTH compromised tubes under PT-9 and recollect clean non-hemolyzed serum or Li-heparin plasma (and remember: NEVER refrigerate LDH serum long-term because hepatic/skeletal LD-5 is cold-labile!).",
      distractorNotes: [
        "Option A reverses EDTA's mechanism (it chelates metal activators rather than stimulating enzymes) and misstates LD-5 stability (LD-5 is COLD-labile when refrigerated, NOT room-temp labile!).",
        "Option C gets both directions wrong — EDTA falsely DECREASES ALP, and hemolysis massively INCREASES LDH!",
        "Option D ignores the massive intracellular concentration of LDH inside human erythrocytes (~100–150× plasma!).",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 8 (ALP, Amylase, LDH & AST Pre-Analytical Variables); CSMLS Biochem 100 Q&A; CAMLPR Chemistry DACUM PT-1 & PT-9.",
      difficulty: "applied",
    },
    {
      id: "cc7-q15",
      discipline: "chemistry",
      moduleId: "cc-7",
      dacumDomain: "RC",
      dacumCode: "RC-3",
      stem: "A 38-year-old construction worker rescued after a 6-hour leg crush injury arrives in the Emergency Department passing dark reddish-brown urine (urinalysis dipstick 3+ Blood, yet ZERO RBCs on microscopy). Verified diluted chemistry results reveal Total CK = 28,400 U/L (predominantly CK-MM), Creatinine = 215 µmol/L, and K⁺ = 6.3 mmol/L. Meanwhile, in the next bay, a physician orders CK-MB and LDH isoenzymes on a routine chest-pain patient to diagnose acute MI. What is the MLT's immediate clinical and stewardship action?",
      options: [
        "Report Total CK = 28,400 U/L routinely next morning because CK-MM is benign, and run CK-MB + LDH as the 2026 Canadian gold standard for the chest-pain patient",
        "Reject the crush-injury urinalysis as a false-positive blood dipstick caused by ascorbic acid and cancel the Total CK",
        "Execute IMMEDIATE RC-3 critical clinician read-back on the crush-injury patient's critical K⁺ (6.3 mmol/L) and extreme Total CK (28,400 U/L — severe rhabdomyolysis with myoglobinuria and AKI risk!), while guiding the chest-pain order per 2026 Choosing Wisely Canada to serial hs-Troponin (which replaced obsolete CK-MB and LDH for AMI)",
        "Perform CK isoenzyme electrophoresis to rule out brain CK-BB before phoning the critical potassium of 6.3 mmol/L",
      ],
      correctIndex: 2,
      analogyRationale:
        "Rhabdomyolysis Critical Save + 2026 Choosing Wisely Canada CK Stewardship! Crushed skeletal muscle dumps oceans of CK-MM (28,400 U/L), intracellular K⁺ (critical 6.3 mmol/L — immediate cardiac arrest risk!), and nephrotoxic myoglobin (producing classic 3+ Blood dipstick with ZERO RBCs on microscopy and rising creatinine 215 µmol/L!). Immediate RC-3 closed-loop verbal read-back saves the patient's heart and kidneys! Simultaneously, under 2026 Choosing Wisely Canada, serial high-sensitivity cardiac Troponin (hs-cTnI/T in ng/L) has COMPLETELY retired obsolete CK-MB and LDH isoenzymes for routine AMI — preserving Total CK specifically where it shines: rhabdomyolysis, crush injury, and severe myopathy!",
      distractorNotes: [
        "Option A delays life-saving critical K⁺ / rhabdomyolysis notification AND promotes obsolete CK-MB/LDH cardiac testing retired under Choosing Wisely Canada.",
        "Option B misinterprets classic myoglobinuria (peroxidase activity of myoglobin triggers blood-positive dipstick with zero RBCs; Vitamin C causes false-NEGATIVE, not false-positive blood!).",
        "Option D dangerously delays urgent critical K⁺ (6.3 mmol/L) communication for an unnecessary CK-BB electrophoresis.",
      ],
      sourceCitation:
        "Choosing Wisely Canada (CSCC Cardiac Marker Stewardship); Bishop Clinical Chemistry 9th Ed. (2023), Ch. 8 (Creatine Kinase) & Ch. 20; CAMLPR Chemistry DACUM RC-3 & RC-5 (Feb 2025).",
      is2026Update: true,
      canadaUpdateNote:
        "Under 2026 Choosing Wisely Canada guidelines, hs-Troponin completely replaces CK-MB and LDH for acute MI, while Total CK (CK-MM) remains an essential urgent biomarker for rhabdomyolysis and skeletal myopathy.",
      difficulty: "case",
    },
  ],
  sources: [
    "CAMLPR Clinical Chemistry Competency Profile & DACUM Table (Feb 2025): EI-1, EI-2, EI-4, EI-6, PT-1, PT-4, PT-7, PT-9, RC-1, RC-2, RC-3, RC-5",
    "Bishop ML, Fody EP, Van Siclen C, Mistler JM, Moy M. Clinical Chemistry: Principles, Techniques, and Correlations, 9th Ed. (2023), Ch. 1 (Specimen Handling), Ch. 8 (Enzymes), Ch. 19 (Liver Function) & Ch. 30 (Pediatric Clinical Chemistry)",
    "Choosing Wisely Canada & Canadian Society of Clinical Chemists (CSCC): Lipase-Alone Recommendation for Acute Pancreatitis & Retirement of Obsolete CK-MB / LDH for Routine AMI",
    "IFCC / CSCC Enzyme Reference Standardization (37°C Exogenous P5P-Supplemented ALT/AST & AMP-Buffer ALP in Canadian U/L) & Canadian Paediatric Society (CPS) Neonatal Hyperbilirubinemia SI (µmol/L) Guidelines",
    "Biochemistry CSMLS 100 Q&A (OCR Core Bank), Polansky Quick Review Cards for Medical Laboratory Science (2014) & Harr Medical Laboratory Science Review (Ch. 5: Clinical Chemistry)",
  ],
};
