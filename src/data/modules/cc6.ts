import type { StudyModule } from "@/types/portal";

export const CC6_MODULE: StudyModule = {
  id: "cc-6",
  code: "CC-6",
  discipline: "chemistry",
  order: 6,
  title: "Renal Function, Urinalysis Dipstick Chemistry & MediaLab Urine Microscopy",
  subtitle:
    "Creatinine/eGFR (CKD-EPI 2021), pre-renal vs. intrinsic vs. post-renal azotemia, urinalysis physical/chemical dipstick interference traps, and MediaLab cast, cell, and crystal microscopic identification.",
  status: "ready",
  releasePhase: 4,
  estimatedMinutes: 95,
  dacumDomains: ["SC", "PT", "EI"],
  dacumSummary:
    "Covers CAMLPR Clinical Chemistry DACUM Specimen Collection (SC-1, SC-4, SC-7, SC-9), Preparation and Testing (PT-3, PT-4, PT-5, PT-7, PT-8, PT-9, PT-10), and Evaluation and Interpretation (EI-1, EI-2, EI-3, EI-4, EI-6): glomerular filtration and tubular reabsorption physiology, Jaffe alkaline picrate interferents vs. IDMS-traceable enzymatic creatinine, 2026 Canadian race-free CKD-EPI 2021 eGFR and Cystatin C, Diabetes Canada Urine ACR (mg/mmol) screening, Canadian SI molar Urea:Creatinine azotemia triage (pre-renal vs. intrinsic vs. post-renal), CLSI GP16-A3 urinalysis specimen stability and physical/chemical dipstick interference traps (refractometer vs. ionic strip SG, ascorbic acid, alkaline protein, Bence Jones light chains, ketones, hemoglobinuria vs. myoglobinuria, nitrite and leukocyte esterase), and complete MediaLab urine sediment microscopy (uromodulin casts, cellular elements, parasites, acid/alkaline/abnormal crystals, solubility/staining bench confirmations, and automated digital flow-imaging reflex confirmation).",
  audioUrl: "/audio/cc-6.mp3",
  audioDurationSec: 1410,
  podcastChapters: [
    {
      index: 0,
      title: "Kitchen Colander & Water Plant: Creatinine, CKD-EPI 2021 eGFR & Azotemia",
      startSec: 0,
      analogyId: "cc6-a1",
      treeId: "cc6-tree-1",
      summary:
        "Glomerular sieve vs. tubular recycling belt, Jaffe alkaline picrate interferents vs. IDMS enzymatic creatinine, 2026 Canada race-free CKD-EPI 2021 eGFR, Cystatin C, Urine ACR (mg/mmol), and Canadian SI molar Urea:Creatinine pre-renal vs. intrinsic vs. post-renal azotemia.",
    },
    {
      index: 1,
      title: "Dipstick Chemistry Color Traps: Refractometer vs. Strip SG, Vitamin C & Blood/Nitrite",
      startSec: 260,
      analogyId: "cc6-a2",
      treeId: "cc6-tree-1",
      summary:
        "Two-hour urinalysis stability rules, refractometer total solids vs. ionic dipstick specific gravity (X-ray contrast dye trap), Vitamin C 4-pad false negatives, alkaline pH >8 false-positive protein vs. Bence Jones misses, ketone beta-hydroxybutyrate trap, hemoglobinuria vs. myoglobinuria, and Enterococcus negative nitrite.",
    },
    {
      index: 2,
      title: "MediaLab Pipe Molds & Cells: Casts, Dysmorphic RBCs, Oval Fat Bodies & Parasites",
      startSec: 560,
      analogyId: "cc6-a3",
      treeId: "cc6-tree-2",
      summary:
        "Uromodulin cast matrix (Hyaline, RBC/dysmorphic RBCs, WBC, RTE, Granular, Waxy/Broad, Fatty/Oval Fat Bodies Maltese cross), epithelial/glitter/ghost cells, yeast vs. RBCs, MediaLab urine parasites, and 2026 automated digital urine microscopy confirmation rules.",
    },
    {
      index: 3,
      title: "Acid vs. Alkaline Gemstones: MediaLab Crystals, Solubility Tests & Artifacts",
      startSec: 860,
      analogyId: "cc6-a3",
      treeId: "cc6-tree-2",
      summary:
        "Sorting MediaLab crystals by urine pH: Acid (uric acid, calcium oxalate dihydrate/monohydrate, amorphous urates), Abnormal (cystine non-polarizing hexagonal + nitroprusside, tyrosine, leucine, cholesterol, bilirubin, sulfonamide), Alkaline (triple phosphate coffin lids, amorphous phosphates, ammonium biurate thorny apples), and solubility/stain confirmations.",
    },
    {
      index: 4,
      title: "Oral Rapid-Fire Drill: 5 Renal Azotemia, Dipstick Trap & Microscopy Sprints",
      startSec: 1140,
      analogyId: "cc6-a1",
      treeId: "cc6-tree-2",
      summary:
        "Sam sprints through five rapid-fire CAMLPR bench cases covering Canadian SI pre-renal azotemia and CKD-EPI 2021, X-ray dye refractometer vs. strip SG, myoglobinuria vs. Vitamin C and Enterococcus, MediaLab cast localization, and cystine vs. alkaline crystals plus solubility reagents.",
    },
  ],
  podcastTranscript: [
    // === CHAPTER 0: Kitchen Colander & Water Plant: Creatinine, CKD-EPI 2021 eGFR & Azotemia (Turns 1-12) ===
    {
      id: "cc6-t1",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Welcome back to Clinical Chemistry Module Six! Today we conquer Renal Function Biochemistry, Urinalysis Dipstick Chemistry Traps, and complete MediaLab Urine Sediment Microscopy.",
    },
    {
      id: "cc6-t2",
      speaker: "Sam",
      chapterIndex: 0,
      text: "I have been waiting for this one, Maya! Between race-free e G F R, dipstick traps, and telling waxy casts from fibers or cystine from uric acid, urine questions always tripped me up!",
    },
    {
      id: "cc6-t3",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Picture each nephron as a Kitchen Colander feeding a Water-Treatment Recycling Belt! The GLOMERULUS is a negatively charged colander: it freely lets water, electrolytes, glucose, urea, and creatinine pour into filtrate while blocking red blood cells and large negatively charged albumin!",
    },
    {
      id: "cc6-t4",
      speaker: "Sam",
      chapterIndex: 0,
      text: "So when red cells or heavy albumin spill into urine, the colander mesh itself is damaged! What happens down the recycling belt?",
    },
    {
      id: "cc6-t5",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "The renal tubules are the recycling belt! Proximal tubules reclaim nearly all filtered glucose up to a renal threshold near ten millimoles per liter, plus amino acids, water, and sodium. The Loop of Henle builds the concentration gradient, while distal tubules and collecting ducts fine-tune acid-base balance and secrete uromodulin, the glue that molds casts!",
    },
    {
      id: "cc6-t6",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Colander up front, recycling belt behind! Now how do we measure filtration with creatinine, and why did Canadian labs leave Jaffe behind?",
    },
    {
      id: "cc6-t7",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Creatinine comes steadily from muscle creatine phosphate, normally sixty to one hundred ten micromoles per liter in men and forty five to ninety in women, freely filtered and NEVER reabsorbed! Legacy JAFFE alkaline picrate at five hundred twenty nanometers suffers POSITIVE interference from non-creatinine chromogens like acetoacetate ketones in D K A, glucose, cephalosporins, protein, and ascorbate, plus NEGATIVE interference from bilirubin!",
    },
    {
      id: "cc6-t8",
      speaker: "Sam",
      chapterIndex: 0,
      text: "So D K A ketones can create a fake-high Jaffe creatinine! And enzymatic creatinine fixes that completely?",
    },
    {
      id: "cc6-t9",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Yes! Modern Canadian analyzers run I D M S-traceable ENZYMATIC creatinine using creatininase, creatinase, and sarcosine oxidase, eliminating ketone and drug interference! Now lock in a major twenty twenty six Canada Update: Canadian provincial labs adopted the race-free C K D E P I twenty twenty one e G F R equation! Legacy M D R D and twenty oh nine formulas used a Black race multiplier that overestimated G F R and delayed nephrology care. Today C K D E P I twenty twenty one uses ONLY creatinine, age, and sex: normal is ninety or higher, chronic kidney disease below sixty, and failure below fifteen milliliters per minute per one point seven three square meters!",
    },
    {
      id: "cc6-t10",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Zero race coefficients on C K D E P I twenty twenty one! What about classic twenty four hour Creatinine Clearance calculations, and what if a patient has very low or extreme muscle mass, like an amputee or bodybuilder?",
    },
    {
      id: "cc6-t11",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Twenty four hour Creatinine Clearance multiplies urine creatinine by urine volume per minute, divided by plasma creatinine and normalized for body surface area, though timing errors plague twenty four hour jugs! For extreme muscle mass, use CYSTATIN C: produced steadily by all nucleated cells, unaffected by muscle mass, sex, or diet, and rising earlier than creatinine in acute kidney injury. Also memorize Urine Albumin-to-Creatinine Ratio, or Urine A C R, in Canadian S I milligrams per millimole on a spot first-morning void: Diabetes Canada screens diabetic nephropathy at a persistent threshold of two point zero milligrams per millimole or higher, with K D I G O stage A two from three to thirty and A three above thirty, catching early glomerular leaks long before routine dipsticks turn positive!",
    },
    {
      id: "cc6-t12",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Spot Urine A C R in milligrams per millimole catches early diabetic damage! Now teach me Canadian S I Urea and the Urea-to-Creatinine azotemia ratio!",
    },
    // === CHAPTER 1: Dipstick Chemistry Color Traps: Refractometer vs. Strip SG, Vitamin C & Blood/Nitrite (Turns 13-24) ===
    {
      id: "cc6-t13",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Canada reports serum UREA in millimoles per liter, roughly two point five to eight point zero, measured by urease coupled to glutamate dehydrogenase at three hundred forty nanometers, NEVER American B U N! Convert Creatinine from micromoles to millimoles by dividing by one thousand: normal molar Urea-to-Creatinine ratio is forty to eighty! In PRE-RENAL azotemia like dehydration, heart failure, shock, or G I bleeding, slow tubular flow drives passive urea reabsorption while creatinine escapes reabsorption, shooting Urea up and pushing the molar ratio ABOVE ONE HUNDRED!",
    },
    {
      id: "cc6-t14",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Pre-renal equals high Urea and molar ratio above one hundred! How do intrinsic renal, post-renal, and liver failure differ?",
    },
    {
      id: "cc6-t15",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "In INTRINSIC renal disease like acute tubular necrosis or glomerulonephritis, damaged nephrons retain BOTH wastes proportionally, keeping the ratio NORMAL between forty and eighty! In POST-RENAL blockage like a kidney stone or enlarged prostate, back-pressure elevates BOTH Urea and Creatinine WITH a high ratio above one hundred! Meanwhile severe liver failure breaks the urea cycle, dropping Urea and the ratio below forty! Bonus note: uric acid, measured by uricase, rises in gout, tumor lysis chemotherapy, and Lesch-Nyhan syndrome!",
    },
    {
      id: "cc6-t16",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Crystal clear! Now take us to the urinalysis bench for Dipstick Color Traps! First, what are the C L S I and MediaLab specimen stability rules?",
    },
    {
      id: "cc6-t17",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "First morning midstream clean-catch urine is gold standard because concentrated acidic urine preserves cells and casts. Analyze fresh within TWO HOURS or refrigerate at two to eight degrees Celsius! Warm delays past two hours cause bacterial overgrowth consuming glucose, urea-splitting ammonia driving p H above seven, dilute low specific gravity below one point zero one zero plus alkaline p H lysing casts, white cells, and red cells, room light photo-oxidizing bilirubin to biliverdin, and ketone evaporation!",
    },
    {
      id: "cc6-t18",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Two hours fresh or chill at two to eight degrees! Hit me with Color Trap One: why do refractometers and dipsticks disagree on Specific Gravity?",
    },
    {
      id: "cc6-t19",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Normal specific gravity spans one point zero zero five to one point zero three zero, and fixed one point zero one zero is ISOSTHENURIA, signaling lost tubular concentrating ability! Now compare methods: an optical REFRACTOMETER measures ALL dissolved solids, including heavy non-ionic glucose, protein, and intravenous radiographic X-ray contrast dye, which rocket refractometer readings past one point zero four zero! Meanwhile the REAGENT STRIP polyelectrolyte pad detects IONIC solutes ONLY and ignores glucose and X-ray dye! So Refractometer one point zero four eight versus Dipstick one point zero one five screams radiographic contrast dye or massive glucosuria!",
    },
    {
      id: "cc6-t20",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Refractometer weighs X-ray dye and sugar; dipstick only senses charged ions! Now tell me about Color Trap Two: the Vitamin C jammer!",
    },
    {
      id: "cc6-t21",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "High-dose Vitamin C, or ascorbic acid, is a powerful reducing agent that jams peroxide and diazo chemistry, causing FALSE NEGATIVES on FOUR pads: BLOOD, GLUCOSE, BILIRUBIN, and NITRITE! Modern Canadian strips often add an ascorbate alert pad or iodate scavenger. Remember also that glucose oxidase strips detect ONLY glucose, missing galactose or lactose, and sodium nitroprusside ketone pads detect ACETOACETATE and acetone while MISSING beta-hydroxybutyrate, the dominant D K A ketone! That is why modern Canadian labs track D K A with blood beta-hydroxybutyrate!",
    },
    {
      id: "cc6-t22",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Vitamin C jams Blood, Glucose, Bilirubin, and Nitrite, and nitroprusside misses beta-hydroxybutyrate! What about Protein, Blood, Bilirubin, and Nitrite traps?",
    },
    {
      id: "cc6-t23",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "First, PROTEIN uses tetrabromophenol blue to detect ALBUMIN: highly buffered ALKALINE urine with p H above eight or prolonged dipping causes a classic FALSE POSITIVE, while BENCE JONES myeloma light chains are MISSED completely and require urine protein electrophoresis, immunofixation, or serum free light chains! Second, BLOOD uses heme pseudoperoxidase: SPECKLED green means intact red cells, while UNIFORM smooth green-blue means lysed red cells, HEMOGLOBINURIA, or MYOGLOBINURIA! Separate them fast: intravascular hemoglobinuria turns plasma PINK-RED with crashed haptoglobin, whereas rhabdomyolysis myoglobinuria leaves plasma CRYSTAL CLEAR with sky-high serum creatine kinase! Watch also for false-positive blood from oxidizing bleach detergents or microbial peroxidases, and false-negative blood from high-dose Vitamin C or unmixed sediment!",
    },
    {
      id: "cc6-t24",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Pink plasma plus low haptoglobin equals hemoglobinuria; clear plasma plus massive C K equals myoglobinuria! And Gram-positive pathogens like Enterococcus or Staphylococcus saprophyticus lack nitrate reductase, giving NEGATIVE nitrite even with strong POSITIVE leukocyte esterase and pyuria, just like bladder dwell times under four hours! Plus leukocyte esterase still detects lysed neutrophils in dilute alkaline urine, conjugated bilirubin makes amber yellow-foam urine that fades in light, and urobilinogen is reported normal rather than negative, spiking with negative bilirubin in hemolysis!",
    },
    // === CHAPTER 2: MediaLab Pipe Molds & Cells: Casts, Dysmorphic RBCs, Oval Fat Bodies & Parasites (Turns 25-36) ===
    {
      id: "cc6-t25",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Spotless dipstick mastery! Now slide to the microscope for Chapter Two, grounded page by page in MediaLab The Urine Microscopic! Standardization eliminates variability between technologists: mix urine gently, spin a fixed volume in a conical tube, decant to a standardized volume like zero point five or one point zero milliliter, load a single-plane standardized chamber slide without air bubbles or overflow, and view under SUBDUED brightfield light using constant fine focus! Scan LOW power, one hundred times, across ten fields to count casts, then switch to HIGH power, four hundred times, to identify casts, cells, crystals, bacteria, yeast, and parasites!",
    },
    {
      id: "cc6-t26",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Dim the light so clear casts do not disappear, scan at one hundred times, identify at four hundred times! Give me the Pipe Mold analogy for casts!",
    },
    {
      id: "cc6-t27",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Every urinary cast is a gelatin PIPE MOLD cast inside narrow distal convoluted tubules or wide collecting ducts! Its matrix is UROMODULIN, formerly Tamm-Horsfall glycoprotein, secreted by the ascending Loop of Henle and distal tubule. Memorize MediaLab's FOUR cast triggers: increased plasma protein, acidic p H, urinary stasis, and high specific gravity! Whatever sits inside that tubule freezes into the mold like a liquid kidney biopsy!",
    },
    {
      id: "cc6-t28",
      speaker: "Sam",
      chapterIndex: 2,
      text: "A liquid biopsy poured straight from the pipes! Walk me through every MediaLab cast from normal to end-stage renal failure!",
    },
    {
      id: "cc6-t29",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "HYALINE CASTS contain pure uromodulin, clear with rounded ends and a refractive index matching urine, so bright light hides them unless you subdue light or use phase-contrast! Zero to two per low power field is normal, rising with heavy exercise, fever, diuretics, or congestive heart failure; a tapered tail forms a cylindroid. Now, ALL CELLULAR CASTS ARE ALWAYS ABNORMAL! RED BLOOD CELL CASTS appear yellow or reddish-brown with visible red cell outlines, proving bleeding inside the nephron: classic GLOMERULONEPHRITIS, paired with gnarled DYSMORPHIC red cells!",
    },
    {
      id: "cc6-t30",
      speaker: "Sam",
      chapterIndex: 2,
      text: "R B C casts plus dysmorphic R B Cs equal Glomerulonephritis! Now separate White Blood Cell casts from Renal Tubular Epithelial casts!",
    },
    {
      id: "cc6-t31",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "WHITE BLOOD CELL CASTS enclose segmented neutrophils and signal upper urinary tract PYELONEPHRITIS or interstitial nephritis, separating kidney infection from lower bladder cystitis! RENAL TUBULAR EPITHELIAL CELL CASTS contain larger cuboidal cells with a SINGLE ROUND ECCENTRIC NUCLEUS, sometimes in neat rows of sloughed lining, proving ACUTE TUBULAR NECROSIS, heavy-metal or drug nephrotoxicity, or renal graft rejection! Use Sternheimer-Malbin or toluidine blue supravital stain or phase-contrast when degenerating casts blur together!",
    },
    {
      id: "cc6-t32",
      speaker: "Sam",
      chapterIndex: 2,
      text: "W B C casts equal Pyelonephritis; R T E casts with eccentric nuclei equal Acute Tubular Necrosis! What happens as casts degenerate in stasis?",
    },
    {
      id: "cc6-t33",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Degraded cells and protein form GRANULAR CASTS: occasional fine ones can be benign, while abundant coarse muddy-brown granular casts scream acute tubular necrosis! Prolonged stasis smooths them into WAXY CASTS: highly refractile, sharp edges, SQUARED-OFF ends, and side cracks, signaling CHRONIC RENAL FAILURE and allograft rejection! Giant cylinders two to six times normal width molded in dilated collecting ducts are BROAD CASTS or renal failure casts of END-STAGE RENAL DISEASE! Finally, FATTY CASTS and lipid-packed R T E cells called OVAL FAT BODIES stain bright red-orange with SUDAN THREE and flash MALTESE CROSSES under POLARIZED LIGHT for cholesterol esters, pairing with heavy proteinuria in NEPHROTIC SYNDROME!",
    },
    {
      id: "cc6-t34",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Polarized Maltese Cross equals Nephrotic Syndrome; Broad Waxy squared-off casts equal End-Stage Renal Disease! Give me the quick MediaLab rundown on loose cells and yeast!",
    },
    {
      id: "cc6-t35",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "SQUAMOUS epithelial cells are huge, flat with folded edges and small central nuclei, indicating skin or vaginal contamination; TRANSITIONAL urothelial cells are medium, round, polyhedral, or caudate with central nuclei from renal pelvis, ureters, or bladder; R T E cells carry that signature ECCENTRIC round nucleus signaling acute tubular injury or graft rejection! White blood cells are mostly segmented neutrophils forming clumps inside inflammatory mucus, swelling into sparkling GLITTER CELLS with Brownian granule motion in dilute alkaline urine, while HANSEL STAIN turns EOSINOPHILS red in drug-induced allergic interstitial nephritis! Red cells lack nuclei, crenate in concentrated urine, or lyse into empty GHOST CELLS enhanced by phase-contrast in dilute alkaline urine, still counted as R B Cs! Separate look-alike Candida YEAST from R B Cs three ways: look for BUDDING or pseudohyphae, check negative blood dipstick, and add dilute ACETIC ACID which lyses R B Cs while sparing yeast!",
    },
    {
      id: "cc6-t36",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Acetic acid lyses R B Cs and spares budding yeast! MediaLab also covers three parasites: Trichomonas vaginalis confirmed ONLY by active jerky MOTILITY on fresh urine under thirty minutes; Enterobius pinworm ovoid eggs with ONE FLATTENED SIDE; and Schistosoma haematobium elongated eggs with a delicate TERMINAL SPINE linked to bladder cancer! Plus twenty twenty six Canada Update under CAMLPR E I three: automated digital flow-imaging analyzers standardize routine counts, yet manual brightfield, phase-contrast, or polarized confirmation stays mandatory for pathologic casts, dysmorphic R B Cs, abnormal crystals, Trichomonas motility, and dipstick discrepancies!",
    },
    // === CHAPTER 3: Acid vs. Alkaline Gemstones: MediaLab Crystals, Solubility Tests & Artifacts (Turns 37-48) ===
    {
      id: "cc6-t37",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "You nailed every parasite and the automated digital reflex rule! Welcome to Chapter Three: Gemstones of the Urine Sediment! First commandment from MediaLab: NEVER name a crystal before checking URINE p H! Sorting by ACID versus ALKALINE immediately cuts your suspects in half!",
    },
    {
      id: "cc6-t38",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Check urine p H first every single time! Open the ACID jewel box: what are our normal acid crystals?",
    },
    {
      id: "cc6-t39",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Three normal ACID crystals! First, AMORPHOUS URATES: yellow-red brick-dust granules forming pink sediment that dissolve with gentle HEAT or dilute SODIUM HYDROXIDE! Second, URIC ACID: yellow-brown RHOMBOIDS, ROSETTES, rectangles, or hexagonal plates that are STRONGLY BIREFRINGENT under polarized light! Third, CALCIUM OXALATE in acid to neutral urine: dihydrate looks like shiny square ENVELOPES, while monohydrate forms OVALS and DUMBBELLS, an urgent toxicology clue in ETHYLENE GLYCOL antifreeze poisoning!",
    },
    {
      id: "cc6-t40",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Pink amorphous urates, strongly polarizing rhomboid or rosette uric acid, and envelope or dumbbell calcium oxalate! Now open the ALKALINE jewel box!",
    },
    {
      id: "cc6-t41",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Five normal ALKALINE crystals! Exam superstar is TRIPLE PHOSPHATE, magnesium ammonium phosphate: colorless four-to-six-sided COFFIN LIDS linked to alkaline urea-splitting Proteus infections! AMORPHOUS PHOSPHATES form white chalky granules insoluble in heat that dissolve cleanly in dilute ACETIC ACID! CALCIUM PHOSPHATE forms flat rectangles or rosettes; CALCIUM CARBONATE forms tiny dumbbells that BUBBLE carbon dioxide with acetic acid; and AMMONIUM BIURATE forms dark yellow-brown spiky spheres called THORNY APPLES in aged alkaline urine!",
    },
    {
      id: "cc6-t42",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Coffin-lid triple phosphate, acetic-soluble amorphous phosphates, bubbling calcium carbonate, and thorny-apple ammonium biurate! Now open the vault for ABNORMAL crystals!",
    },
    {
      id: "cc6-t43",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Virtually ALL abnormal crystals appear in ACID to neutral urine and require chemical confirmation plus supervisor or pathologist review! First is CYSTINE: colorless, refractile even-sided HEXAGONAL PLATES causing recurrent stones in cystinuria! Here is CAMLPR's favorite trap: separate hexagonal CYSTINE from rare hexagonal URIC ACID two ways: CYSTINE DOES NOT POLARIZE LIGHT whereas uric acid strongly polarizes, AND cystine gives a RED reaction with CYANIDE-NITROPRUSSIDE!",
    },
    {
      id: "cc6-t44",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Colorless hexagonal plates, NO polarization, RED nitroprusside equals Cystine! Now give me the liver-disease twins plus Cholesterol, Bilirubin, and Drug crystals!",
    },
    {
      id: "cc6-t45",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Meet the severe liver disease twins! TYROSINE forms fine silky NEEDLES in SHEAVES or BUNDLES soluble in alkali or dilute acid: MediaLab warns NEVER confuse tyrosine with intravenous X-RAY CONTRAST DYE needles, which spike refractometer specific gravity above one point zero three five! Tyrosine's partner is LEUCINE: yellow-brown concentric spheres with radiating bands looking like WAGON WHEELS, soluble in hot alcohol and alkali!",
    },
    {
      id: "cc6-t46",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Tyrosine equals silky needle sheaves; Leucine equals yellow-brown wagon wheels! What about Cholesterol, Bilirubin, and Sulfonamide?",
    },
    {
      id: "cc6-t47",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "CHOLESTEROL forms flat colorless glass plates with a NOTCHED CORNER showing a STAINED-GLASS polarized effect in refrigerated nephrotic urine alongside heavy protein and oval fat bodies! BILIRUBIN forms GOLD-ORANGE clumped needles in dark orange-brown urine with high conjugated bilirubin! And SULFONAMIDE or high-dose AMPICILLIN form eccentric sheaves of wheat, so always check patient medications!",
    },
    {
      id: "cc6-t48",
      speaker: "Sam",
      chapterIndex: 3,
      text: "And for MediaLab look-alike bench confirmations and non-reportable artifacts: dilute SODIUM HYDROXIDE dissolves amorphous urates while dilute ACETIC ACID dissolves amorphous phosphates so hidden bacteria remain clearly visible! Dilute IODINE stains contaminant STARCH granules from glove or talcum powder BLUE-BLACK while true urinary crystals stay unstained; SUDAN THREE stains catheter oil or neutral fat droplets bright RED-ORANGE while sparing red blood cells; and we NEVER report non-pathologic external artifacts like colorless refractile air bubbles, long blunt striated clothing or diaper FIBERS mimicking waxy casts, or pointed ribbon-like longitudinal MUCOUS THREADS mimicking hyaline casts!",
    },
    // === CHAPTER 4: Oral Rapid-Fire Drill: 5 Renal Azotemia, Dipstick Trap & Microscopy Sprints (Turns 49-60) ===
    {
      id: "cc6-t49",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Pure exam gold, Sam! Remember true U T I pairs bacteria WITH white blood cells, whereas bacteria alone signals an unrefrigerated specimen past two hours! Now lock everything into muscle memory with our five-question oral rapid-fire drill!",
    },
    {
      id: "cc6-t50",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Condenser dimmed, zero backtracking! Fire away, Maya!",
    },
    {
      id: "cc6-t51",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Question One! A dehydrated inpatient has Urea twenty one point zero millimoles per liter and Creatinine one hundred twenty micromoles per liter. Calculate the Canadian S I molar ratio, name the azotemia type, plus the twenty twenty six race-free e G F R equation and diabetic nephropathy screening ratio!",
    },
    {
      id: "cc6-t52",
      speaker: "Sam",
      chapterIndex: 4,
      text: "One hundred twenty micromoles equals zero point one two zero millimoles per liter! Twenty one divided by zero point one two zero equals ONE HUNDRED SEVENTY FIVE, over one hundred: PRE-RENAL AZOTEMIA from sluggish tubular urea reabsorption! Twenty twenty six Canadian e G F R uses race-free C K D E P I twenty twenty one, and Diabetes Canada screens nephropathy using spot Urine A C R in milligrams per millimole with persistent cutoff two point zero or higher!",
    },
    {
      id: "cc6-t53",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "One for one! Question Two! Patient A post-C T angiogram shows Refractometer specific gravity one point zero four eight yet Dipstick one point zero one five. Patient B has p H eight point five with two-plus dipstick protein; Patient C has myeloma bone pain with negative dipstick protein. Solve all three!",
    },
    {
      id: "cc6-t54",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Patient A has non-ionic RADIOGRAPHIC X-RAY CONTRAST DYE: refractometers weigh all solids while ionic dipsticks ignore contrast! Patient B has a FALSE-POSITIVE protein caused by alkaline p H above eight overpowering the indicator buffer! Patient C is the BENCE JONES light-chain miss: albumin pads miss myeloma light chains, requiring urine protein electrophoresis, immunofixation, or serum free light chains!",
    },
    {
      id: "cc6-t55",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Two for two! Question Three! A crush-injury patient shows smooth uniform three-plus dipstick blood, zero R B Cs, CRYSTAL CLEAR plasma, and serum C K twenty eight thousand units per liter. Name the condition, contrast with hemolysis, list the four Vitamin C false-negative pads, and explain negative nitrite in Enterococcus U T I!",
    },
    {
      id: "cc6-t56",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Clear plasma plus massive C K plus smooth positive blood equals MYOGLOBINURIA from rhabdomyolysis, whereas hemoglobinuria turns plasma PINK-RED and crashes haptoglobin! High-dose Vitamin C causes false negatives on Blood, Glucose, Bilirubin, and Nitrite! And Gram-positive Enterococcus lacks nitrate reductase, giving negative nitrite despite positive leukocyte esterase and pyuria!",
    },
    {
      id: "cc6-t57",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Three for three! Question Four, Cast Lightning Round! Name the pathology for R B C casts with dysmorphic R B Cs; W B C casts; R T E casts; Broad Waxy squared-off casts; and Fatty casts or Oval Fat Bodies with polarized Maltese Crosses!",
    },
    {
      id: "cc6-t58",
      speaker: "Sam",
      chapterIndex: 4,
      text: "R B C casts equal GLOMERULONEPHRITIS! W B C casts equal PYELONEPHRITIS or interstitial nephritis! R T E casts equal ACUTE TUBULAR NECROSIS or graft rejection! Broad Waxy casts equal CHRONIC RENAL FAILURE and END-STAGE RENAL DISEASE! And Fatty casts or Oval Fat Bodies with polarized Maltese Crosses equal NEPHROTIC SYNDROME!",
    },
    {
      id: "cc6-t59",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Final buzzer beater, Question Five! Acid urine p H five point five shows colorless hexagonal plates that do NOT polarize and turn red with nitroprusside, while alkaline urine p H eight shows coffin lids and thorny apples. Name all three crystals plus the MediaLab reagents for urates, phosphates, starch, and fat!",
    },
    {
      id: "cc6-t60",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Non-polarizing acid hexagonal plates turning red with cyanide-nitroprusside are abnormal CYSTINE crystals, distinct from strongly polarizing uric acid and requiring supervisor verification! Alkaline coffin lids are TRIPLE PHOSPHATE, and dark spiky thorny apples are AMMONIUM BIURATE! For MediaLab reagents: dilute SODIUM HYDROXIDE dissolves amorphous urates, dilute ACETIC ACID dissolves amorphous phosphates and lyses R B Cs while sparing yeast, dilute IODINE stains starch granules blue-black, and SUDAN THREE stains neutral fat bright red-orange! From the Kitchen Colander and race-free C K D E P I twenty twenty one to Vitamin C jammers, pipe-mold casts, and p H-sorted gemstones, Module Six is completely locked in. Bring on the interactive decision trees and mastery quiz!",
    },
  ],
  analogies: [
    {
      id: "cc6-a1",
      title: "Glomerular Filtration, Creatinine/eGFR (CKD-EPI 2021), Urine ACR & Azotemia",
      metaphorTitle: "The Kitchen Colander & Water-Treatment Plant Recycling Belt",
      everydayParallel:
        "Picture each nephron as a fine Kitchen Colander (the glomerulus) draining into a long Water-Treatment Plant Recycling Belt (the renal tubules). Healthy colander mesh lets water, salts, glucose, urea, and creatinine pass freely while blocking red blood cells and large negatively charged albumin! Along the recycling belt, nearly 100% of glucose is rescued (up to ~10 mmol/L), while water and urea can be reabsorbed whenever flow slows down — yet creatinine rides straight to the exit without ever being reabsorbed. If incoming water pressure drops (pre-renal dehydration), sluggish flow recycles extra urea while creatinine keeps exiting, spiking the Urea:Creatinine ratio; if the colander and belt themselves break (intrinsic renal damage), BOTH urea and creatinine pile up proportionally!",
      labReality:
        "Creatinine (ref ~60–110 µmol/L men, ~45–90 µmol/L women) is freely filtered and NOT reabsorbed. Legacy Jaffe alkaline picrate (~520 nm) suffers positive interference from non-creatinine chromogens (acetoacetate/ketones in DKA, glucose, cephalosporins, protein, ascorbate) and negative interference from bilirubin; modern Canadian analyzers use IDMS-traceable enzymatic creatinine. Urea (ref 2.5–8.0 mmol/L, urease/GLDH at 340 nm) vs. Creatinine Canadian SI molar ratio = Urea (mmol/L) ÷ [Creatinine (µmol/L) ÷ 1,000] (normal ~40–80): Pre-renal >100 (↑Urea, normal/mild ↑Cr); Intrinsic renal 40–80 (↑↑Urea AND ↑↑Cr proportionally); Post-renal >100 (↑↑Urea AND ↑↑Cr from back-diffusion); Liver failure <40 (↓Urea). Cystatin C tracks GFR independent of muscle mass. Diabetes Canada screens diabetic nephropathy using spot Urine ACR (mg/mmol; persistent threshold ≥2.0 mg/mmol; KDIGO A2 3–30, A3 >30).",
      svgType: "renal-urine-sediment",
      keyTakeaways: [
        "Canadian SI Molar Urea:Creatinine Ratio = Urea (mmol/L) ÷ (Cr µmol/L ÷ 1000): Normal 40–80 · Pre-renal >100 · Intrinsic 40–80 (both ↑) · Post-renal >100 (both ↑) · Liver failure <40.",
        "Jaffe alkaline picrate traps: Positive interference from DKA acetoacetate ketones, glucose & cephalosporins; Negative interference from bilirubin → Enzymatic creatinine solves it!",
        "Diabetes Canada Urine ACR (mg/mmol) detects early glomerular albumin leak (≥2.0 mg/mmol persistent; KDIGO A2 3–30 mg/mmol) long before routine dipstick protein turns positive.",
        "Cystatin C is muscle-mass independent and rises earlier than creatinine in acute kidney injury (AKI); Uric acid (uricase) rises in gout, tumor lysis & Lesch-Nyhan syndrome.",
      ],
      canadaUpdate2026: {
        title: "CKD-EPI 2021 Race-Free eGFR Adopted Across Canadian Provincial Labs",
        legacyNote:
          "Older US/Bishop textbook equations (MDRD and CKD-EPI 2009) multiplied Black patients by a race coefficient (×1.212 or ×1.159), artificially overestimating eGFR and delaying nephrology referral and kidney transplantation.",
        modernRule:
          "Under CSN/CSCC and 2026 Canadian provincial laboratory standards, all routine labs compute race-free CKD-EPI 2021 eGFR (mL/min/1.73 m²) using ONLY IDMS-traceable serum creatinine, age, and sex (CKD <60 mL/min/1.73 m² sustained ≥3 months; Stage G5 <15), paired with spot Urine ACR (mg/mmol).",
      },
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 7 (NPN Compounds) & Ch. 21 (Renal Function); CSN/CSCC CKD-EPI 2021 Canadian Guidance; Diabetes Canada Clinical Practice Guidelines; CAMLPR DACUM EI-1 & PT-4.",
    },
    {
      id: "cc6-a2",
      title: "Urinalysis Physical & Chemical Dipstick Principles & Interference Traps",
      metaphorTitle: "Color-Coded Airport Scanners & The Vitamin C Signal Jammer",
      everydayParallel:
        "Treat a urinalysis reagent strip like a row of specialized airport scanners — each one has a blind spot! The Refractometer weighs EVERY suitcase passing through (salts, sugar, and giant X-ray contrast trunks), whereas the Dipstick Specific Gravity scanner only beeps for charged metal ions and completely ignores sugar or X-ray dye! High-dose Vitamin C acts like an electronic signal jammer that turns FOUR scanner lights falsely OFF (Blood, Glucose, Bilirubin, Nitrite). Highly alkaline urine (pH >8) fools the albumin Protein scanner into a false alarm, while multiple myeloma light-chain luggage slips right past it unseen!",
      labReality:
        "CLSI GP16-A3: First morning clean-catch is specimen of choice; analyze within 2 hours or refrigerate at 2–8°C (warm delay → bacterial glycolysis ↓glucose, urea-splitting ↑pH >7, dilute SG <1.010/alkaline pH lyses casts/RBCs/WBCs, light photo-oxidizes bilirubin → biliverdin!). Specific Gravity: normal 1.005–1.030; fixed 1.010 = isosthenuria (ESRD). Refractometer detects ALL solids (X-ray dye/glucose spike SG >1.035–1.050); Ionic strip detects electrolytes ONLY! Protein (tetrabromophenol blue): detects albumin; alkaline pH >8 = false (+); Bence Jones light chains = false (−) (confirm via UPEP/IFE/SFLC). Glucose (GOX/POD): glucose-specific (misses galactose/lactose). Ketones (nitroprusside): detects acetoacetate/acetone, MISSES β-hydroxybutyrate! Blood (pseudoperoxidase): speckled = intact RBCs; smooth uniform = lysed RBCs, hemoglobinuria (pink plasma, ↓↓haptoglobin), or myoglobinuria (clear plasma, ↑↑CK). Nitrite (Griess): needs Gram-negative rods + ≥4 h bladder dwell — Gram-positive Enterococcus/S. saprophyticus = (−) Nitrite despite (+) Leukocyte Esterase (which detects both intact & lysed neutrophils!).",
      svgType: "renal-urine-sediment",
      keyTakeaways: [
        "Refractometer SG 1.048 vs. Dipstick SG 1.015 = Non-ionic radiographic X-ray contrast dye (or massive glucosuria) — dipstick reads IONIC solutes only!",
        "Vitamin C (Ascorbic Acid) 4-Pad False-Negative Super-Trap: Blood, Glucose, Bilirubin & Nitrite (strong reducing agent neutralizes peroxidase/diazo pads!).",
        "Smooth (+) Blood + 0 RBCs/HPF: Check plasma color & CK → Pink plasma + ↓↓Haptoglobin = Hemoglobinuria; Clear plasma + ↑↑CK = Myoglobinuria!",
        "Alkaline pH >8.0 = False (+) Dipstick Protein; Bence Jones myeloma light chains = False (−) Dipstick Protein; Enterococcus UTI = (−) Nitrite + (+) Leukocyte Esterase!",
      ],
      canadaUpdate2026: {
        title: "Enzymatic Creatinine, Blood β-Hydroxybutyrate & Vitamin C-Protected Strips",
        legacyNote:
          "Older review books emphasized uncompensated Jaffe creatinine, manual sulfosalicylic acid (SSA) turbidity, copper-reduction Clinitest tablets, and urine nitroprusside strips alone to track DKA recovery.",
        modernRule:
          "In 2026 Canadian hospital labs, IDMS-traceable enzymatic creatinine replaces uncompensated Jaffe; quantitative blood β-hydroxybutyrate tracks DKA accurately without the nitroprusside β-HB blind spot; UPEP/IFE/SFLC replace routine SSA for Bence Jones protein; and modern reflectance strips incorporate ascorbate alert pads or iodate scavengers.",
      },
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 21 (Urinalysis); MediaLab The Urine Microscopic (CLSI GP16-A3); CAMLPR DACUM SC-4, PT-4, EI-4 & EI-6.",
    },
    {
      id: "cc6-a3",
      title: "MediaLab Urine Sediment Microscopy: Casts, Cells, Crystals & Artifacts",
      metaphorTitle: "Pipe Molds from the Plumbing & pH-Sorted Gemstones",
      everydayParallel:
        "Urinary casts are gelatin Pipe Molds cast inside the kidney's distal tubules (narrow) and collecting ducts (broad) using uromodulin glue — whatever leaks into the pipe gets frozen inside the mold as a liquid kidney biopsy! Red cells stuck in the mold prove glomerular bleeding; white cells prove an upper kidney infection; sloughed tubular cells prove acute tubular necrosis; fat droplets flashing Maltese crosses prove nephrotic syndrome; and giant smooth cracked broad waxy pipes prove end-stage renal stasis! Meanwhile, urinary crystals are Gemstones sorted into two locked drawers by pH (Acid vs. Alkaline) — always check the pH tag before naming any stone!",
      labReality:
        "Standardize spin/decant volume (0.5–1.0 mL), view with subdued brightfield light + fine focus; scan 100× LPF (casts) & identify 400× HPF; use Sternheimer-Malbin/0.5% toluidine blue, phase-contrast (hyaline casts/ghost cells), and polarized light (Maltese cross/crystals). Cast matrix = uromodulin (promoted by ↑protein, ↓pH, stasis, ↑SG): Hyaline (0–2/LPF normal, exercise/fever/CHF), RBC casts + dysmorphic RBCs (Glomerulonephritis), WBC casts (Pyelonephritis/interstitial nephritis), RTE casts [eccentric nucleus] + muddy-brown granular (ATN/graft rejection), Waxy [squared-off/cracked] & Broad [2–6× collecting ducts] (CRF/ESRD), Fatty/Oval Fat Bodies [Maltese cross, Sudan III red-orange] (Nephrotic Syndrome). Acid crystals: Amorphous urates (NaOH/heat soluble), Uric acid (rhomboids/rosettes, polarizes!), Ca oxalate (dihydrate envelopes; monohydrate dumbbells → ethylene glycol!). Abnormal acid/neutral crystals (confirm & escalate!): Cystine (hexagonal plates, NON-polarizing, red nitroprusside!), Tyrosine (silky needle sheaves — liver; distinguish from X-ray dye SG >1.035), Leucine (wagon wheels — liver), Cholesterol (notched plate, stained-glass polarized), Bilirubin (gold-orange needles), Sulfonamide (eccentric sheaves). Alkaline crystals: Triple phosphate (coffin lids), Amorphous phosphates (acetic acid soluble), Ca carbonate (bubbles w/ acetic acid), Ammonium biurate (thorny apples). Look-alikes: Acetic acid lyses RBCs (spares yeast); Iodine stains starch blue-black; Hansel stain highlights eosinophils; Trichomonas requires fresh motility (<30 min)!",
      svgType: "renal-urine-sediment",
      keyTakeaways: [
        "Cast Localization: RBC = Glomerulonephritis · WBC = Pyelonephritis · RTE = ATN · Fatty/Maltese Cross = Nephrotic · Broad/Waxy = ESRD · Hyaline 0–2/LPF = Normal/Exercise.",
        "Hexagonal Crystal Trap: Cystine (cystinuria) = colorless even hexagons, DOES NOT polarize, RED cyanide-nitroprusside · Uric Acid = strongly BIREFRINGENT (polarizes!).",
        "MediaLab Bench Reagents: Dilute NaOH dissolves amorphous urates · Dilute Acetic Acid dissolves amorphous phosphates & lyses RBCs (leaves yeast!) · Iodine = starch blue-black · Sudan III = fat red-orange · Hansel = eosinophils.",
        "Never report artifacts (air bubbles, oil droplets, blunt striated clothing fibers, pointed mucous strands); parasites: Trichomonas (motile <30 min!), Enterobius (flattened-side ovum), Schistosoma haematobium (terminal spine!).",
      ],
      canadaUpdate2026: {
        title: "Automated Digital Urine Microscopy Flow Analyzers with Manual Confirmation Rules",
        legacyNote:
          "Legacy workflows manually spun, decanted, and examined every routine urine under brightfield microscopy, creating high inter-operator variability and slower turnaround.",
        modernRule:
          "2026 Canadian core laboratories pair automated chemistry with digital flow-imaging or fluorescence flow-cytometry microscopy analyzers (e.g., Iris iQ200, Sysmex UF-5000) under CAMLPR EI-3 (evaluating digital morphology & image quality). However, strict manual reflex confirmation (subdued brightfield, phase-contrast, polarized light, solubility/stains) remains MANDATORY for pathologic casts, dysmorphic RBCs, abnormal crystals (cystine/tyrosine/leucine), Trichomonas motility, and dipstick-microscopic discrepancies!",
      },
      sourceCitation:
        "MediaLab The Urine Microscopic: Microscopic Analysis of Urine Sediment (Betty Smith & Kathleen Ann Foster; CLSI GP16-A3); CAMLPR Clinical Chemistry DACUM PT-3, PT-8, PT-10 & EI-3.",
    },
  ],
  decisionTrees: [
    {
      id: "cc6-tree-1",
      title: "Urinalysis Dipstick vs. Microscopic Discrepancy Resolution Tree",
      subtitle:
        "Resolve high-stakes physical, chemical, and microscopic urinalysis discordances (Blood vs. 0 RBCs, Refractometer vs. Strip SG, Alkaline/Bence Jones Protein, Vitamin C & Enterococcus Nitrite).",
      dacumCodes: ["SC-4", "PT-4", "PT-7", "EI-1", "EI-4", "EI-6"],
      startNodeId: "start-discrepancy",
      nodes: {
        "start-discrepancy": {
          id: "start-discrepancy",
          prompt:
            "Your automated urinalysis middleware holds a specimen for a dipstick-vs.-microscopic or physical-chemical discrepancy (MediaLab Rule: never release conflicting results without resolution!). Which bench discrepancy flagged?",
          analogyHint:
            "Airport Security Scanners: Ask what each pad actually detects — ionic vs. total solids, heme vs. intact RBCs, albumin vs. light chains, or Gram-negative nitrate reductase!",
          options: [
            {
              label:
                "Blood Pad Discrepancy: Dipstick Blood is 3+ with 0–1 RBCs/HPF on microscopy (OR opposite: 40 RBCs/HPF with Negative Blood, Glucose & Nitrite!).",
              nextId: "blood-zero-rbc",
              isBestPractice: true,
              feedback:
                "High-yield reflex! Check dipstick pattern (smooth vs. speckled), urine SG/pH, plasma color/CK, and the Vitamin C (ascorbic acid) pad!",
            },
            {
              label:
                "Specific Gravity or Protein Discrepancy: Refractometer SG 1.048 vs. Dipstick SG 1.015 — OR Dipstick Protein 2+ with pH 8.5 / Negative Protein in suspected Myeloma.",
              nextId: "sg-protein-trap",
              isBestPractice: true,
              feedback:
                "Classic chemistry method-limitation check (PT-4)! Compare total-solids refractometry vs. ionic strip SG, and albumin-specific indicator dye vs. alkaline pH / Bence Jones light chains!",
            },
            {
              label:
                "UTI Discrepancy: Positive Leukocyte Esterase (3+) and 3+ Bacteria on microscopy with NEGATIVE Nitrite — OR Positive LE with 0 intact WBCs/HPF.",
              nextId: "uti-nitrite-le",
              isBestPractice: true,
              feedback:
                "Classic UTI correlation workflow! Evaluate organism type (Gram-positive vs. Gram-negative), bladder dwell time, specimen age (>2 h), and dilute/alkaline WBC lysis!",
            },
          ],
        },
        "blood-zero-rbc": {
          id: "blood-zero-rbc",
          prompt:
            "Inspect the dipstick Blood pattern, urine SG/pH, patient plasma color, serum CK, and Vitamin C pad (EI-4). What pattern do you uncover?",
          analogyHint:
            "Uniform smooth green + 0 RBCs = free Hemoglobin (pink plasma, ↓↓Haptoglobin) OR Myoglobin (clear plasma, ↑↑CK) OR lysed ghost RBCs in dilute/alkaline urine! Vitamin C jams 4 pads falsely negative!",
          options: [
            {
              label:
                "Dipstick Blood is smooth uniform 3+ with 0 RBCs/HPF in normal-concentration acid urine (SG 1.020, pH 6.0) — inspect plasma color, haptoglobin, and serum CK.",
              nextId: "term-hb-myo",
              isBestPractice: true,
              feedback:
                "Spot on! Free heme (hemoglobinuria or myoglobinuria) triggers uniform pseudoperoxidase color without intact red cells — plasma color and CK separate them instantly!",
            },
            {
              label:
                "Either urine is very dilute (SG 1.004) & alkaline (pH 8.0) showing pale empty ghost-cell rings — OR microscopy shows 40 intact RBCs/HPF while Blood/Glucose/Nitrite are Negative and Vitamin C is Positive!",
              nextId: "term-lysed-ascorbate",
              isBestPractice: true,
              feedback:
                "Brilliant catch! Dilute/alkaline urine lyses RBCs into ghost cells (releasing free Hb onto the pad), while high-dose ascorbic acid causes 4-pad false negatives!",
            },
            {
              label:
                "Override the 3+ Blood pad to Negative automatically because zero intact RBCs were visible at 400× brightfield.",
              nextId: "term-hb-myo",
              isBestPractice: false,
              feedback:
                "DANGEROUS CLINICAL MISS! Deleting a verified 3+ uniform blood result misses life-threatening intravascular hemolysis or rhabdomyolysis myoglobinuria!",
            },
          ],
        },
        "sg-protein-trap": {
          id: "sg-protein-trap",
          prompt:
            "Inspect the paired physical-chemical values and clinical notes (PT-4 & EI-4). Which discrepancy matches your specimen?",
          analogyHint:
            "Refractometer weighs ALL solids (X-ray dye & glucose!), while dipstick SG measures IONIC solutes only! Alkaline pH >8 causes false (+) protein, while myeloma Bence Jones light chains slip past the albumin pad!",
          options: [
            {
              label:
                "Refractometer SG reads 1.048 (>1.035) while Ionic Dipstick SG reads 1.015 in a patient who just had IV CT angiography (or shows massive 4+ glucosuria).",
              nextId: "term-refractometer-dye",
              isBestPractice: true,
              feedback:
                "Exact method-principle catch! Non-ionic radiographic contrast media (or massive glucose) spikes optical refractive index while leaving the ionic polyelectrolyte pad unaffected!",
            },
            {
              label:
                "Either fresh urine has highly buffered alkaline pH 8.5 with unexpected 2+ Dipstick Protein — OR a 68-year-old with bone pain and hypercalcemia has Negative/Trace Dipstick Protein despite heavy urinary light chains.",
              nextId: "term-protein-trap",
              isBestPractice: true,
              feedback:
                "Textbook tetrabromophenol blue limitations! Alkaline pH >8 overwhelms the acid buffer (false +), while Bence Jones κ/λ light chains evade the albumin-specific pad (false −)!",
            },
            {
              label:
                "Discard the reagent strip lot as defective because dipstick SG is supposed to read >1.040 whenever IV X-ray contrast dye is present.",
              nextId: "term-refractometer-dye",
              isBestPractice: false,
              feedback:
                "METHOD PRINCIPLE TRAP! Reagent strips measure IONIC solutes only — ignoring non-ionic X-ray contrast dye is normal, expected dipstick physics, NOT a defective lot!",
            },
          ],
        },
        "uti-nitrite-le": {
          id: "uti-nitrite-le",
          prompt:
            "Inspect specimen collection timestamp (<2 hours vs. >2 hours unrefrigerated), WBC count, urine SG/pH, and Gram morphology/culture context (SC-4 & EI-1). What do you find?",
          analogyHint:
            "Nitrite requires Gram-NEGATIVE rods + ≥4 hours bladder dwell! Gram-positive Enterococcus gives (−) Nitrite + (+) LE! Dilute/alkaline urine lyses WBCs yet still leaves (+) LE; >2h room-temp delay grows bacteria with 0 WBCs!",
          options: [
            {
              label:
                "Fresh clean-catch specimen (<1 h): Leukocyte Esterase 3+, >50 WBCs/HPF, 3+ bacteria (e.g., Gram-positive Enterococcus or S. saprophyticus, or frequent voiding <4 h dwell), Nitrite Negative.",
              nextId: "term-gram-pos-uti",
              isBestPractice: true,
              feedback:
                "Exact MediaLab Table 5 correlation! Negative nitrite NEVER rules out UTI — Gram-positive uropathogens and short bladder incubation routinely produce (−) nitrite with (+) LE!",
            },
            {
              label:
                "Either Positive LE with 0 intact WBCs/HPF in dilute SG 1.005 / pH 8.0 urine (lysed neutrophils!) — OR unrefrigerated 5-hour-old urine with 4+ bacteria, pH 8.5, and 0 WBCs/HPF.",
              nextId: "term-lysed-ascorbate",
              isBestPractice: true,
              feedback:
                "Sharp pre-analytical detective work! Lysed WBCs still trigger LE in hypotonic alkaline urine, whereas bacteria without WBCs in a >2h warm sample means pre-analytical overgrowth!",
            },
            {
              label:
                "Suppress the microscopic bacteria and >50 WBCs/HPF because true urinary tract infections always produce a positive nitrite pad.",
              nextId: "term-gram-pos-uti",
              isBestPractice: false,
              feedback:
                "CLASSIC EXAM TRAP! Enterococcus, Staphylococcus saprophyticus, yeast, and short bladder retention (<4 h) all cause clinically real UTIs with NEGATIVE dipstick nitrite!",
            },
          ],
        },
        "term-hb-myo": {
          id: "term-hb-myo",
          prompt: "Resolution reached: Hemoglobinuria vs. Myoglobinuria differentiation.",
          isTerminal: true,
          outcomeTitle: "Uniform (+) Blood with 0 RBCs — Separate Hemoglobinuria vs. Myoglobinuria!",
          outcomeAction:
            "Repeat strip to confirm uniform (non-speckled) pseudoperoxidase reaction and rule out oxidizing bleach contamination or microbial peroxidases. Correlate immediately with patient blood work: (1) Intravascular Hemoglobinuria (AHTR, PNH, G6PD, MAHA) shows PINK-RED hemolyzed plasma and markedly DECREASED serum haptoglobin; (2) Rhabdomyolysis Myoglobinuria (crush injury, statins, extreme exertion) shows CLEAR normal-colored plasma (17 kDa myoglobin clears rapidly without binding haptoglobin) and massively ELEVATED serum CK (>10,000 U/L) with high acute kidney injury risk!",
          canadaRule:
            "CAMLPR EI-1 & EI-4: Never suppress a verified uniform (+) blood dipstick with 0 RBCs/HPF — correlate plasma color, haptoglobin, and serum CK immediately to distinguish hemoglobinuria from nephrotoxic myoglobinuria.",
        },
        "term-lysed-ascorbate": {
          id: "term-lysed-ascorbate",
          prompt: "Resolution reached: Pre-analytical cell lysis, >2-hour delay, or Vitamin C interference resolved.",
          isTerminal: true,
          outcomeTitle: "Pre-Analytical Stability (2-Hour / SG / pH Lysis) or Vitamin C 4-Pad Interference",
          outcomeAction:
            "Take targeted corrective action: (1) Dilute (SG <1.010) / alkaline (pH >7.0) lysis explains (+) Blood with empty ghost RBCs (count visible ghost membranes as RBCs!) and (+) LE with few intact WBCs — correlate and document; (2) Unrefrigerated urine >2 hours with bacteria, ↑pH >8.0, and 0 WBCs represents pre-analytical overgrowth — REJECT and recollect a fresh clean-catch specimen (refrigerate at 2–8°C if delay >2 h!); (3) High-dose Vitamin C (ascorbic acid) causes FALSE NEGATIVES on Blood, Glucose, Bilirubin, and Nitrite — append ascorbate interference comment per SOP and recollect after holding Vitamin C supplements!",
          canadaRule:
            "CLSI GP16-A3 & CAMLPR SC-4 / EI-4: Examine urine within 2 hours or store at 2–8°C; flag ascorbic acid 4-pad reducing interference (Blood, Glucose, Bilirubin, Nitrite) rather than releasing false-negative screens.",
        },
        "term-refractometer-dye": {
          id: "term-refractometer-dye",
          prompt: "Resolution reached: Refractometer vs. Ionic Dipstick Specific Gravity discrepancy.",
          isTerminal: true,
          outcomeTitle: "Refractometer (All Solids) vs. Ionic Dipstick SG — X-Ray Contrast Dye / Glucosuria",
          outcomeAction:
            "Confirm that the patient recently received intravenous radiographic contrast media (or has severe glucosuria/proteinuria). Because the optical refractometer measures ALL dissolved solids (including heavy non-ionic contrast dye, spiking SG >1.035–1.050) whereas the reagent strip polyelectrolyte pad measures ONLY ionic solutes (1.015), report the physiologic ionic SG / osmometry result per institutional SOP and watch carefully under microscopy so needle-like radiographic dye crystals are NOT misidentified as pathologic tyrosine crystals!",
          canadaRule:
            "CAMLPR PT-4 & EI-4 (MediaLab & Bishop Ch. 21): Refractometer SG >1.035 paired with normal ionic dipstick SG identifies non-ionic radiographic contrast media (which also precipitates tyrosine-like needle crystals).",
        },
        "term-protein-trap": {
          id: "term-protein-trap",
          prompt: "Resolution reached: Dipstick protein interference / Bence Jones light-chain limitation.",
          isTerminal: true,
          outcomeTitle: "Alkaline pH >8.0 False-Positive Protein vs. Bence Jones Myeloma Blind Spot",
          outcomeAction:
            "Apply method-limitation troubleshooting (PT-4): (1) For unexpected (+) dipstick protein in highly buffered alkaline urine (pH >8.0), verify specimen freshness (rule out old urea-splitting specimen!) and confirm proteinuria quantitatively (spot Urine Protein:Creatinine Ratio or Urine ACR in mg/mmol) rather than reporting an alkaline indicator artifact; (2) For suspected multiple myeloma with Negative/Trace dipstick protein, remember tetrabromophenol blue primarily detects ALBUMIN and misses Bence Jones κ/λ light chains — recommend Urine Protein Electrophoresis (UPEP) with Immunofixation (IFE) and Serum Free Light Chains!",
          canadaRule:
            "2026 Canada Standard (CAMLPR PT-4 & EI-6): Confirm suspected non-albumin myeloma proteinuria (Bence Jones light chains) with UPEP/IFE and Serum Free Light Chains; screen diabetic nephropathy with quantitative Urine ACR (mg/mmol).",
        },
        "term-gram-pos-uti": {
          id: "term-gram-pos-uti",
          prompt: "Resolution reached: Negative Nitrite with Positive Leukocyte Esterase & Bacteriuria correlated.",
          isTerminal: true,
          outcomeTitle: "Expected (−) Nitrite UTI — Gram-Positive Pathogen (Enterococcus) or <4-Hour Dwell",
          outcomeAction:
            "Correlate and report the positive Leukocyte Esterase, elevated WBCs, and bacteriuria cleanly! As emphasized in MediaLab Table 5 and Bishop Ch. 21, a negative Griess nitrite reaction does NOT contradict bacterial UTI when the pathogen lacks nitrate reductase (classic: Gram-positive Enterococcus spp., Staphylococcus saprophyticus, Streptococcus, or Candida yeast), when bladder dwell time was <4 hours (frequency/dysuria), when dietary nitrate is absent, or when high-dose Vitamin C is present. Ensure sterile midstream urine culture was ordered if clinically indicated.",
          canadaRule:
            "MediaLab Table 5 & CAMLPR EI-1: Positive Leukocyte Esterase + pyuria + bacteriuria with Negative Nitrite is clinically concordant for Gram-positive UTIs (Enterococcus / S. saprophyticus) or <4-hour bladder incubation.",
        },
      },
    },
    {
      id: "cc6-tree-2",
      title: "MediaLab Urine Casts, Cells & Acid/Alkaline Crystal Identification Tree",
      subtitle:
        "Follow MediaLab manual confirmation workflows from automated digital microscopy flags to exact cast localization, pH-sorted acid/alkaline/abnormal crystals, solubility bench tests, and parasites.",
      dacumCodes: ["PT-3", "PT-5", "PT-8", "PT-10", "EI-1", "EI-3"],
      startNodeId: "start-micro",
      nodes: {
        "start-micro": {
          id: "start-micro",
          prompt:
            "Your automated digital urine microscopy analyzer (CAMLPR EI-3) flags abnormal sediment particles triggering mandatory manual confirmation (subdued brightfield light, fine focus, 100× LPF scan + 400× HPF ID). Which category is flagged?",
          analogyHint:
            "Pipe Molds & Gemstones: Scan low power (100×) for casts; ALWAYS check urine pH first before naming crystals; use MediaLab chemical solubility/stains for look-alikes!",
          options: [
            {
              label:
                "Cylindrical Casts & Pathologic Cells (Hyaline, RBC, WBC, RTE, Granular, Waxy/Broad, or refractile Fatty Casts / Oval Fat Bodies).",
              nextId: "triage-casts",
              isBestPractice: true,
              feedback:
                "Drop the condenser / subdue brightfield light, scan 10 fields at 100× LPF, and inspect cellular inclusions at 400× HPF (with phase-contrast or polarized light as needed)!",
            },
            {
              label:
                "Crystalline Structures — FIRST check the reagent strip Urine pH before attempting morphological identification!",
              nextId: "triage-crystals-ph",
              isBestPractice: true,
              feedback:
                "MediaLab Golden Rule! Checking Urine pH (Acid <7.0 vs. Alkaline >7.0) immediately eliminates half the crystal candidates!",
            },
            {
              label:
                "Ambiguous Look-Alikes, Parasites, or Potential Artifacts (RBCs vs. Yeast, Amorphous Debris vs. Bacteria, Starch vs. Crystals, Fat vs. RBCs, Fibers/Mucus, or Motile Organisms).",
              nextId: "triage-lookalikes",
              isBestPractice: true,
              feedback:
                "MediaLab Bench Toolbox! Simple drop reagents (acetic acid, NaOH, iodine, Sudan III, Hansel stain) and fresh motility checks resolve every look-alike cleanly!",
            },
          ],
        },
        "triage-casts": {
          id: "triage-casts",
          prompt:
            "Examine the cylindrical uromodulin casts at 400× HPF (plus polarized light / supravital stain) and correlate with dipstick blood, leukocyte esterase, and protein (PT-3 & PT-8). What cast profile do you confirm?",
          analogyHint:
            "Cellular casts = active acute injury (RBC = Glomerulonephritis, WBC = Pyelonephritis, RTE = ATN); Polarized Maltese Cross = Nephrotic; Squared-off Cracked Waxy/Broad (2–6× wide) = ESRD!",
          options: [
            {
              label:
                "Cellular Casts: Reddish-brown RBC Casts (+ dysmorphic RBCs), OR WBC Casts (+ segmented neutrophils/bacteria), OR RTE Cell Casts (single eccentric round nucleus / muddy-brown granular casts).",
              nextId: "term-nephritic-pyelo",
              isBestPractice: true,
              feedback:
                "Every cellular cast is ALWAYS abnormal and pinpoints the exact nephron site of active renal injury!",
            },
            {
              label:
                "Lipid or Degenerative Stasis Casts: Refractile Fatty Casts / Oval Fat Bodies showing Maltese Crosses under polarized light (+ 4+ protein) — OR smooth sharp-edged squared-off Waxy & Broad Casts (2–6× wide).",
              nextId: "term-nephrotic-esrd",
              isBestPractice: true,
              feedback:
                "Polarized light confirms cholesterol-ester Maltese crosses (Nephrotic Syndrome), while broad waxy casts localize extreme stasis to dilated collecting ducts (ESRD)!",
            },
            {
              label:
                "Long ribbon-like strands with pointed split ends (mucous threads) OR wide blunt striated fibers from diaper/clothing lint — report them as hyaline and waxy casts.",
              nextId: "term-lookalikes-parasites",
              isBestPractice: false,
              feedback:
                "CLASSIC ARTIFACT TRAP! Mucous threads (pointed/split ends) and fibers (blunt ends, striations, longer/wider than casts) are NON-CAST artifacts — NEVER report them as casts!",
            },
          ],
        },
        "triage-crystals-ph": {
          id: "triage-crystals-ph",
          prompt:
            "You checked Urine pH first! Now evaluate crystal morphology at 400× HPF, polarized light birefringence, refractometer SG, and medication/liver history:",
          analogyHint:
            "Acid Normal = Uric acid (polarizes!), Ca Oxalate (envelopes/dumbbells), Amorphous urates · Alkaline Normal = Triple Phosphate (coffin lids), Amorphous phosphates, Ammonium biurate (thorny apples) · Abnormal (acid/neutral) = Cystine (hexagonal, NO polarization!), Tyrosine, Leucine, Cholesterol, Bilirubin, Sulfa!",
          options: [
            {
              label:
                "Normal pH-Matched Crystals: ACID (pH 5.5) = birefringent yellow-brown rhomboids/rosettes (Uric acid), envelopes/dumbbells (Ca oxalate), or pink amorphous urates; ALKALINE (pH 8.0) = colorless coffin lids (Triple phosphate), white amorphous phosphates, or brown thorny apples (Ammonium biurate).",
              nextId: "term-normal-crystals",
              isBestPractice: true,
              feedback:
                "Clean pH-sorted identification! Just watch closely for abundant monohydrate oval/dumbbell Ca oxalate in unexplained high-AG metabolic acidosis (ethylene glycol poisoning!).",
            },
            {
              label:
                "Abnormal Pathologic Crystals (Acid/Neutral pH): Colorless even-sided hexagonal plates that DO NOT polarize (Cystine), silky needle sheaves (Tyrosine), yellow-brown wagon wheels (Leucine), notched glass plates (Cholesterol), gold-orange needles (Bilirubin), or eccentric drug sheaves (Sulfonamide).",
              nextId: "term-abnormal-crystals",
              isBestPractice: true,
              feedback:
                "Critical MediaLab escalation! Abnormal crystals require confirmatory chemical/polarized testing and supervisor or pathologist verification before release!",
            },
            {
              label:
                "Auto-release suspected Cystine hexagonal plates or Tyrosine needle sheaves directly from the digital screen without checking polarized light, nitroprusside, refractometer SG, or supervisor review.",
              nextId: "term-abnormal-crystals",
              isBestPractice: false,
              feedback:
                "QUALITY BREACH! Hexagonal uric acid (polarizes!) mimics cystine, and IV X-ray contrast dye needles (SG >1.035!) mimic tyrosine — ALWAYS confirm manually and verify with a supervisor!",
            },
          ],
        },
        "triage-lookalikes": {
          id: "triage-lookalikes",
          prompt:
            "Apply the exact MediaLab look-alike bench test or fresh-specimen parasite/artifact check (PT-3 & PT-8). Which finding do you need to confirm?",
          analogyHint:
            "Acetic acid = dissolves amorphous phosphates & lyses RBCs (spares yeast!) · NaOH = dissolves amorphous urates · Iodine = stains starch blue-black · Sudan III = stains fat red-orange · Trichomonas = MUST see motility <30 min!",
          options: [
            {
              label:
                "Distinguish RBCs vs. Yeast (add dilute acetic acid), Bacteria vs. Amorphous Debris (NaOH for urates / acetic acid for phosphates), Fat vs. RBCs (Sudan III), Starch vs. Crystals (dilute iodine), or Eosinophils vs. Neutrophils (Hansel stain).",
              nextId: "term-lookalikes-parasites",
              isBestPractice: true,
              feedback:
                "100% MediaLab textbook mastery! Every single one of those classic bench look-alikes resolves decisively in under 60 seconds with the right drop reagent!",
            },
            {
              label:
                "Suspected Urinary Parasite or Contaminant: Check jerky flagellated motility in fresh (<30 min) urine (Trichomonas vaginalis), flattened-side ovoid ovum (Enterobius), terminal-spine ovum (Schistosoma haematobium), or exclude fibers/air bubbles/oil droplets.",
              nextId: "term-lookalikes-parasites",
              isBestPractice: true,
              feedback:
                "Exact MediaLab parasite & artifact standard! Remember motility deteriorates after 30 minutes — non-motile cells resemble WBCs/epithelial cells and CANNOT be called Trichomonas!",
            },
            {
              label:
                "Use dilute iodine to dissolve amorphous phosphates and Sudan III to stain cornstarch glove powder blue-black.",
              nextId: "term-lookalikes-parasites",
              isBestPractice: false,
              feedback:
                "REAGENTS SWAPPED! Dilute ACETIC ACID dissolves amorphous phosphates, DILUTE IODINE stains starch blue-black, and SUDAN THREE stains neutral fat droplets bright red-orange!",
            },
          ],
        },
        "term-nephritic-pyelo": {
          id: "term-nephritic-pyelo",
          prompt: "Resolution reached: Active cellular cast renal localization confirmed.",
          isTerminal: true,
          outcomeTitle: "Cellular Cast Localization: Glomerulonephritis (RBC), Pyelonephritis (WBC) & ATN (RTE)",
          outcomeAction:
            "Quantitate casts per 100× LPF (average of 10 fields) and confirm cellular identity at 400× HPF (using Sternheimer-Malbin / 0.5% toluidine blue or phase-contrast if degenerating): (1) RBC Casts (visible RBC outlines inside yellow-brown matrix) + dysmorphic RBCs = Glomerulonephritis; (2) WBC Casts (segmented neutrophils) + bacteria = Upper UTI Pyelonephritis / interstitial nephritis; (3) RTE Cell Casts (larger cuboidal cells with single eccentric round nucleus, sometimes in rows) + coarse muddy-brown granular casts = Acute Tubular Necrosis (ATN) / nephrotoxicity / renal allograft rejection!",
          canadaRule:
            "MediaLab & CAMLPR PT-8 / EI-1: All cellular casts originate in the distal nephron and are ALWAYS clinically abnormal — correlate with blood, LE, protein, and serum creatinine/eGFR before reporting.",
        },
        "term-nephrotic-esrd": {
          id: "term-nephrotic-esrd",
          prompt: "Resolution reached: Nephrotic Syndrome (Fatty/Maltese Cross) vs. Chronic Renal Failure / ESRD (Waxy/Broad).",
          isTerminal: true,
          outcomeTitle: "Nephrotic Syndrome (Maltese Cross) vs. Chronic Renal Failure / ESRD (Broad Waxy Casts)",
          outcomeAction:
            "Confirm with polarized microscopy and dipstick correlation: (1) Fatty Casts & Oval Fat Bodies (lipid-laden RTE cells) display classic MALTESE CROSSES under polarized light (cholesterol esters), stain bright red-orange with Sudan III (neutral fats), and correlate with heavy dipstick proteinuria (3+ to 4+) in NEPHROTIC SYNDROME; (2) Smooth, highly refractile, sharp-edged, squared-off, notched WAXY CASTS indicate chronic tubular stasis (chronic renal failure / allograft rejection), and BROAD CASTS (2–6× wide, molded in dilated collecting ducts) signify extreme stasis in END-STAGE RENAL DISEASE!",
          canadaRule:
            "MediaLab & CAMLPR PT-3 / EI-3: Automated digital flow analyzers flag pathologic fatty, waxy, and broad casts for mandatory manual brightfield and polarized-light verification.",
        },
        "term-normal-crystals": {
          id: "term-normal-crystals",
          prompt: "Resolution reached: Normal Acid vs. Alkaline urinary crystals identified.",
          isTerminal: true,
          outcomeTitle: "pH-Sorted Normal Crystals (Acid vs. Alkaline) & Ethylene Glycol Alert",
          outcomeAction:
            "Correlate strictly with urine pH before reporting: ACID urine (<7.0) holds amorphous urates (pink/yellow-red granules, heat/NaOH soluble), uric acid (yellow-brown rhomboids/rosettes, strongly birefringent under polarized light!), and calcium oxalate (dihydrate square envelopes; monohydrate ovals/dumbbells — ALERT clinician urgently if abundant monohydrate Ca oxalate appears alongside High Anion Gap & High SI Osmolal Gap for ETHYLENE GLYCOL poisoning!). ALKALINE urine (>7.0) holds triple phosphate (colorless 4–6 sided coffin lids, urea-splitting Proteus link), amorphous phosphates (white, acetic acid soluble), calcium phosphate (flat plates/prisms), calcium carbonate (bubbles with acetic acid), and ammonium biurate (dark yellow-brown thorny apples in aged urine)!",
          canadaRule:
            "MediaLab & CAMLPR PT-8 / EI-4: Always correlate crystal identity with urine pH; abundant calcium oxalate monohydrate crystals in unexplained metabolic acidosis are a high-priority ethylene glycol toxicology alert.",
        },
        "term-abnormal-crystals": {
          id: "term-abnormal-crystals",
          prompt: "Resolution reached: Abnormal pathologic crystals confirmed and escalated.",
          isTerminal: true,
          outcomeTitle: "Abnormal Pathologic Crystals — Confirm Chemically/Polarized & Escalate to Supervisor!",
          outcomeAction:
            "Verify every abnormal crystal (all occur predominantly in acid/neutral urine) with confirmatory tests and supervisor/pathologist review before LIS release: (1) CYSTINE (cystinuria): colorless even hexagonal plates, DOES NOT polarize (rules out polarizing hexagonal uric acid!), RED cyanide-nitroprusside reaction; (2) TYROSINE (severe liver disease): silky needle sheaves, soluble in alkali/dilute acid — ALWAYS rule out IV X-ray contrast dye needles (refractometer SG >1.035!); (3) LEUCINE (liver disease): yellow-brown concentric wagon wheels, soluble in hot alcohol/alkali; (4) CHOLESTEROL (refrigerated nephrotic urine): notched glass plates with stained-glass polarization + heavy protein/oval fat bodies; (5) BILIRUBIN: gold-orange needles + positive dipstick bilirubin; (6) SULFONAMIDE / AMPICILLIN: eccentric sheaves — confirm medication history!",
          canadaRule:
            "MediaLab Abnormal Crystals Rule & CAMLPR PT-8 / RC-5: Never auto-release abnormal crystals (cystine, tyrosine, leucine, cholesterol, bilirubin, drug) without confirmatory solubility/polarized/chemical checks and supervisor or pathologist verification.",
        },
        "term-lookalikes-parasites": {
          id: "term-lookalikes-parasites",
          prompt: "Resolution reached: MediaLab look-alike reagent confirmations, parasites & artifact exclusion complete.",
          isTerminal: true,
          outcomeTitle: "MediaLab Look-Alike Bench Confirmations, Parasites & Artifact Exclusion",
          outcomeAction:
            "Apply exact MediaLab differentiators: (1) Yeast vs. RBCs: budding/pseudohyphae, negative blood dipstick, AND dilute acetic acid lyses RBCs while leaving yeast intact; (2) Bacteria vs. Amorphous Debris: dilute NaOH dissolves amorphous urates & dilute acetic acid dissolves amorphous phosphates while bacteria remain (true UTI pairs bacteria WITH WBCs!); (3) Fat vs. RBCs: Sudan III stains neutral fat bright red-orange; (4) Starch vs. Crystals: dilute iodine stains starch granules blue-black; (5) Eosinophils (drug allergic nephritis): Hansel stain stains granules red; (6) Parasites: Trichomonas vaginalis requires active MOTILITY in fresh (<30 min) urine; Enterobius vermicularis shows ovoid egg with one flattened side; Schistosoma haematobium shows elongated egg with delicate terminal spine (bladder cancer link). NEVER report artifacts (air bubbles, catheter oil droplets, blunt striated clothing fibers, pointed mucous threads)!",
          canadaRule:
            "MediaLab & CAMLPR PT-3 / PT-8: Confirm look-alikes with targeted solubility/stain reagents, require active motility (<30 min) to report Trichomonas vaginalis, and strictly exclude non-reportable external artifacts.",
        },
      },
    },
  ],
  cheatSheet: [
    {
      category: "Canadian SI Renal Panel, Creatinine Assays & CKD-EPI 2021 eGFR",
      rule: "Serum Creatinine (ref: M 60–110 µmol/L, F 45–90 µmol/L): freely filtered, NOT reabsorbed. Legacy Jaffe alkaline picrate (~520 nm) suffers positive interference (DKA acetoacetate/ketones, glucose, cephalosporins, protein, ascorbate) & negative interference (bilirubin). Modern Canadian labs run IDMS-traceable ENZYMATIC creatinine + race-free CKD-EPI 2021 eGFR (creatinine, age, sex ONLY; normal ≥90, CKD <60, Stage G5 <15 mL/min/1.73 m²). Cystatin C tracks GFR independent of muscle mass.",
      siValue: "Cr: M 60–110 · F 45–90 µmol/L · CKD <60 mL/min/1.73 m²",
      examTrap:
        "2026 Canada Update: NEVER apply legacy MDRD or CKD-EPI 2009 Black race multipliers! And suspect Jaffe acetoacetate false-↑ creatinine whenever a DKA patient's creatinine drops rapidly as ketones clear!",
      is2026Update: true,
    },
    {
      category: "Canadian SI Molar Urea:Cr Ratio (Azotemia) & Urine ACR (mg/mmol)",
      rule: "Serum Urea (ref 2.5–8.0 mmol/L, urease/GLDH 340 nm — Canada reports Urea, NOT US BUN!). Molar Ratio = Urea (mmol/L) ÷ [Cr (µmol/L) ÷ 1,000] (Normal 40–80). Pre-renal (dehydration, CHF, GI bleed): ↑↑Urea, normal/mild ↑Cr → Ratio >100! Intrinsic Renal (ATN, GN): BOTH ↑ proportionally → Normal Ratio 40–80! Post-renal (stone, BPH): BOTH ↑ WITH Ratio >100! Severe Liver Failure: ↓Urea → Ratio <40! Urine ACR (spot first morning): Diabetes Canada screens diabetic nephropathy at persistent ≥2.0 mg/mmol (KDIGO A2 3–30, A3 >30).",
      siValue: "Urea 2.5–8.0 mmol/L · Molar Urea:Cr 40–80 · ACR ≥2.0 mg/mmol",
      examTrap:
        "Don't use US BUN:Cr cutoffs (10–20) with Canadian SI units! Convert µmol/L Cr to mmol/L (÷1,000) first: normal SI molar ratio is 40–80 and Pre-renal is >100! Routine dipstick protein misses early Urine ACR (3–30 mg/mmol)!",
      is2026Update: true,
    },
    {
      category: "Urinalysis 2-Hour Stability & Refractometer vs. Dipstick SG Trap",
      rule: "First morning midstream clean-catch is specimen of choice (CLSI GP16-A3). Analyze within 2 hours or refrigerate at 2–8°C! Unrefrigerated >2 h → bacterial overgrowth ↓glucose, urea-splitting ↑pH >7, dilute SG <1.010 / alkaline pH lyses casts/RBCs/WBCs, light oxidizes bilirubin → biliverdin, ketones evaporate. Specific Gravity: normal 1.005–1.030; fixed 1.010 = isosthenuria (ESRD). Refractometer measures ALL dissolved solids (glucose, protein, IV X-ray contrast dye); Reagent Strip measures IONIC solutes ONLY!",
      siValue: "Analyze ≤2 h or 2–8°C · SG 1.005–1.030 · Isosthenuria 1.010",
      examTrap:
        "Refractometer SG 1.048 vs. Dipstick SG 1.015 = Non-ionic radiographic X-ray contrast media (or massive glucosuria) — NOT a defective reagent strip!",
    },
    {
      category: "Dipstick Chemistry Traps: Vitamin C, Alkaline Protein, Bence Jones & Ketones",
      rule: "Ascorbic Acid (Vitamin C) = strong reducing agent causing FALSE NEGATIVES on 4 pads: Blood, Glucose, Bilirubin, Nitrite! Protein (tetrabromophenol blue) detects ALBUMIN: alkaline pH >8.0 causes FALSE (+), while myeloma Bence Jones κ/λ light chains cause FALSE (−) (confirm via UPEP/IFE/SFLC!). Glucose (GOX/POD, renal threshold ~10 mmol/L) detects ONLY glucose (misses galactose/lactose). Ketones (nitroprusside) detects acetoacetate & weakly acetone — MISSES β-hydroxybutyrate (dominant in DKA → measure blood β-HB!).",
      siValue: "Vitamin C → False (−) Blood · Gluc · Bili · Nitrite",
      examTrap:
        "During DKA recovery, β-hydroxybutyrate converts back to acetoacetate so urine nitroprusside ketones paradoxically look WORSE even as the patient gets better — monitor blood β-hydroxybutyrate!",
    },
    {
      category: "Blood (Hb vs. Myoglobin), Bilirubin/Urobilinogen & Nitrite/LE UTI Traps",
      rule: "Blood (pseudoperoxidase): Speckled = intact RBCs; Uniform smooth = lysed RBCs, Hemoglobinuria (PINK plasma, ↓↓haptoglobin), or Myoglobinuria (CLEAR plasma, ↑↑↑CK!). Bilirubin (diazo): conjugated only (amber urine, yellow foam; light-sensitive!). Urobilinogen (Ehrlich): report 'normal', NEVER 'negative' (↑↑urobilinogen + (−) bilirubin = hemolysis). Nitrite (Griess): needs Gram-negative rods + ≥4 h bladder dwell. Leukocyte Esterase: detects intact OR lysed neutrophils (misses lymphocytes).",
      siValue: "Myoglobin = Clear Plasma + ↑↑CK · Hb = Pink Plasma + ↓↓Hapto",
      examTrap:
        "Gram-positive UTIs (Enterococcus, S. saprophyticus) & yeast lack nitrate reductase → NEGATIVE Nitrite despite raging (+) Leukocyte Esterase & pyuria! Dilute alkaline urine lyses WBCs yet still leaves (+) LE!",
    },
    {
      category: "MediaLab Pipe Mold Casts (Uromodulin Matrix) & Renal Localization",
      rule: "Matrix = uromodulin (Tamm-Horsfall) molded in DCT (narrow) & collecting ducts (broad, 2–6×); promoted by ↑protein, ↓pH, stasis, ↑SG. Scan 100× LPF (subdued light/phase contrast), ID 400× HPF. Hyaline (0–2/LPF normal; exercise/fever/diuretics/CHF). Cellular casts ALWAYS abnormal: RBC casts (+ dysmorphic RBCs) = Glomerulonephritis; WBC casts = Pyelonephritis/interstitial nephritis; RTE casts (eccentric single nucleus) + muddy-brown granular = ATN/graft rejection! Waxy (smooth, sharp squared-off cracked) & Broad = CRF/ESRD! Fatty casts / Oval Fat Bodies (polarized Maltese cross, Sudan III red-orange, ↑↑protein) = Nephrotic Syndrome!",
      siValue: "Scan 100× LPF (Casts) · ID 400× HPF · Subdued Light!",
      examTrap:
        "Hyaline casts have nearly the same refractive index as urine and disappear under bright illumination — ALWAYS dim the light or use phase contrast, and NEVER confuse pointed mucous threads or blunt striated fibers with casts!",
    },
    {
      category: "MediaLab Cells, Parasites & 2026 Automated Digital Microscopy Reflexes",
      rule: "Epithelial cells: Squamous (large flat folded edges = contamination) · Transitional/urothelial (central nucleus, round/caudate = pelvis/ureter/bladder) · RTE (single ECCENTRIC round nucleus = tubular damage!). WBCs: segmented neutrophils (Glitter cells = Brownian motion in dilute alkaline urine; Hansel stain = red eosinophils in allergic nephritis). RBCs: crenated (hypertonic) or empty Ghost cells (lysed in dilute/alkaline — count as RBCs!). Yeast (Candida) = budding/pseudohyphae. Parasites: Trichomonas (MUST see jerky motility <30 min!), Enterobius (flattened-side egg), S. haematobium (terminal spine → bladder CA). 2026 Canada: Automated digital flow-imaging (Iris/Sysmex, EI-3) requires manual confirmation for pathologic casts, dysmorphic RBCs, abnormal crystals & motility!",
      siValue: "Trichomonas Motility <30 min · Hansel = Eosinophils",
      examTrap:
        "Bacteria WITHOUT WBCs in urine microscopy = old unrefrigerated (>2 h) bacterial overgrowth, NOT active UTI! Non-motile round cells in old urine CANNOT be reported as Trichomonas vaginalis!",
      is2026Update: true,
    },
    {
      category: "MediaLab Acid, Alkaline & Abnormal Crystals + Solubility/Stain Toolbox",
      rule: "ALWAYS CHECK URINE pH FIRST! Acid (<7): Amorphous urates (pink; dissolve in heat/dilute NaOH), Uric acid (yellow-brown rhomboids/rosettes, POLARIZES!), Ca oxalate (dihydrate envelopes; monohydrate dumbbells → ethylene glycol!). Alkaline (>7): Triple phosphate (colorless coffin lids → Proteus!), Amorphous phosphates (white; dissolve in dilute acetic acid!), Ca carbonate (bubbles w/ acetic acid), Ammonium biurate (brown thorny apples). Abnormal (acid/neutral — confirm & escalate!): Cystine (even colorless hexagons, NO polarization, RED nitroprusside!), Tyrosine (silky needle sheaves — liver; check SG ≤1.035 vs. X-ray dye!), Leucine (yellow wagon wheels — liver), Cholesterol (notched glass plate, stained-glass polarized), Bilirubin (gold-orange needles), Sulfonamide (eccentric sheaves). Reagents: Acetic acid lyses RBCs (spares yeast); Iodine stains starch blue-black; Sudan III stains fat red-orange!",
      siValue: "Cystine = Hexagonal + NO Polarize + RED Nitroprusside!",
      examTrap:
        "Hexagonal Uric Acid STRONGLY POLARIZES light, whereas Cystine DOES NOT polarize and reacts RED with cyanide-nitroprusside! Radiographic contrast needles mimic Tyrosine but spike refractometer SG >1.035!",
    },
  ],
  questions: [
    {
      id: "cc6-q1",
      discipline: "chemistry",
      moduleId: "cc-6",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "A 52-year-old Black female outpatient in Ontario has a verified IDMS-traceable enzymatic serum creatinine of 128 µmol/L. Under 2026 Canadian provincial laboratory standards (CSN/CSCC), which eGFR equation should the LIS automatically apply, and which alternative endogenous biomarker is best if a patient has markedly abnormal skeletal muscle mass (e.g., severe sarcopenia or limb amputation)?",
      options: [
        "MDRD equation with a 1.212 Black race multiplier; serum urea measured by urease/GLDH",
        "CKD-EPI 2009 equation with a 1.159 Black race multiplier; random urinary specific gravity",
        "Race-free CKD-EPI 2021 equation using only creatinine, age, and sex; serum Cystatin C (unaffected by muscle mass, sex, or diet)",
        "Cockcroft-Gault equation using ideal body weight without age; uncompensated Jaffe alkaline picrate creatinine",
      ],
      correctIndex: 2,
      analogyRationale:
        "Kitchen Colander + 2026 Canada Update! Across Canadian provincial laboratories, the race-free CKD-EPI 2021 equation replaced legacy MDRD and CKD-EPI 2009 formulas because Black race multipliers artificially overestimated eGFR and delayed nephrology referral and kidney transplant access. CKD-EPI 2021 uses ONLY IDMS-traceable creatinine, age, and sex! When skeletal muscle mass is extreme or depleted (skewing creatinine production), Cystatin C — a low-molecular-weight protein produced steadily by all nucleated cells — estimates GFR independently of muscle mass and rises earlier in acute kidney injury!",
      distractorNotes: [
        "Option A uses the obsolete MDRD equation with a deprecated race coefficient, and serum urea is heavily confounded by hydration, GI bleeding, and dietary protein rather than muscle mass independence.",
        "Option B retains the legacy CKD-EPI 2009 race coefficient removed under 2026 Canadian standards, and urine specific gravity measures tubular concentration rather than GFR.",
        "Option D misstates Cockcroft-Gault (which requires age and estimates creatinine clearance, not standardized eGFR) and relies on interference-prone uncompensated Jaffe creatinine.",
      ],
      sourceCitation:
        "CSN/CSCC 2026 Canadian CKD-EPI 2021 Implementation Guidance; Bishop Clinical Chemistry 9th Ed. (2023), Ch. 21 (CKD-EPI & Cystatin C); CAMLPR DACUM EI-1.",
      is2026Update: true,
      canadaUpdateNote:
        "Canadian provincial labs adopted the race-free CKD-EPI 2021 eGFR equation (mL/min/1.73 m²) using IDMS-traceable creatinine, age, and sex only, with Cystatin C as a muscle-mass-independent adjunct.",
      difficulty: "applied",
    },
    {
      id: "cc6-q2",
      discipline: "chemistry",
      moduleId: "cc-6",
      dacumDomain: "PT",
      dacumCode: "PT-4",
      stem: "A patient presenting in severe diabetic ketoacidosis (DKA) with markedly elevated serum acetoacetate and glucose (29.4 mmol/L) has a serum creatinine measured at 182 µmol/L on a legacy alkaline picrate (Jaffe) assay, yet the same specimen measures 94 µmol/L (normal) on a modern Canadian IDMS-traceable enzymatic creatinine method. What explains this dramatic method discrepancy?",
      options: [
        "Non-creatinine chromogens such as acetoacetate (ketones), glucose, and cephalosporins positively interfere with the Jaffe alkaline picrate reaction, whereas enzymatic creatinine (creatininase/sarcosine oxidase) eliminates this interference",
        "Enzymatic creatinine assays are inhibited by hyperglycemia and therefore falsely underestimate true creatinine in DKA",
        "Bilirubin causes strong positive interference on Jaffe assays, making DKA specimens read artificially elevated",
        "High serum glucose precipitates alkaline picrate out of solution, increasing light transmission at 520 nm",
      ],
      correctIndex: 0,
      analogyRationale:
        "Jaffe Color-Trap vs. Modern Enzymatic Precision! The classic Jaffe reaction combines creatinine with picric acid in alkaline solution to form a red-orange Janovski complex (~520 nm), but it is notoriously non-specific: acetoacetate ketones (sky-high in DKA!), glucose, cephalosporins, protein, and ascorbate all react as non-creatinine chromogens causing FALSE POSITIVE elevation (while bilirubin causes NEGATIVE interference). IDMS-traceable enzymatic creatinine (creatininase → creatinase → sarcosine oxidase → peroxidase) eliminates acetoacetate and cephalosporin interference, which is why modern Canadian core labs standardize on enzymatic creatinine!",
      distractorNotes: [
        "Option B reverses assay specificity — enzymatic creatinine provides the accurate true value (94 µmol/L) in DKA, whereas Jaffe suffers massive positive acetoacetate interference.",
        "Option C reverses the direction of bilirubin interference on Jaffe assays — bilirubin causes NEGATIVE (not positive) interference on Jaffe alkaline picrate.",
        "Option D describes a nonsensical mechanism — increased light transmission would lower absorbance, not falsely raise creatinine.",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 7 (Creatinine: Jaffe vs. Enzymatic Methods); CAMLPR Chemistry DACUM PT-4 & EI-4.",
      is2026Update: true,
      canadaUpdateNote:
        "2026 Canadian hospital laboratories predominantly use IDMS-traceable enzymatic creatinine assays to eliminate Jaffe non-creatinine chromogen interference (acetoacetate, cephalosporins, glucose, bilirubin) and ensure accurate CKD-EPI 2021 eGFR.",
      difficulty: "applied",
    },
    {
      id: "cc6-q3",
      discipline: "chemistry",
      moduleId: "cc-6",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "An 81-year-old nursing-home resident admitted after 4 days of poor fluid intake and hypotension has verified Canadian SI chemistry results: Serum Urea 22.0 mmol/L (ref 2.5–8.0) and Enzymatic Creatinine 115 µmol/L (ref 60–110). What is the patient's Canadian SI molar Urea:Creatinine ratio (Urea in mmol/L ÷ Creatinine in mmol/L), and which azotemia category and mechanism does it indicate?",
      options: [
        "Molar ratio = 19.1; intrinsic renal azotemia caused by acute tubular necrosis preventing excretion of both urea and creatinine equally",
        "Molar ratio = 191 (>100); pre-renal azotemia caused by reduced renal perfusion slowing tubular flow and increasing passive tubular urea reabsorption while creatinine is not reabsorbed",
        "Molar ratio = 52 (normal 40–80); post-renal obstructive azotemia caused by a ureteral calculus",
        "Molar ratio = 0.19; decreased hepatic urea synthesis caused by fulminant liver cirrhosis",
      ],
      correctIndex: 1,
      analogyRationale:
        "Water-Treatment Plant Recycling Belt (Canadian SI Math)! First convert Creatinine from µmol/L to mmol/L by dividing by 1,000: 115 µmol/L = 0.115 mmol/L. Now compute the Canadian SI molar Urea:Creatinine ratio: 22.0 ÷ 0.115 = 191 (normal SI molar ratio is ~40–80; >100 = elevated!). In pre-renal dehydration/hypotension, reduced renal perfusion slows filtrate flow down the tubules, giving passive urea extra time to be reabsorbed back into blood while creatinine is NEVER reabsorbed — sending Urea soaring disproportionately above Creatinine!",
      distractorNotes: [
        "Option A drops a decimal place (dividing by 100 instead of 1,000) and misclassifies disproportionate urea elevation as intrinsic renal disease (intrinsic renal shows BOTH urea and creatinine rising proportionally with a normal 40–80 ratio).",
        "Option C miscalculates the ratio (52 instead of 191) and misstates post-renal obstruction (post-renal typically elevates BOTH creatinine and urea markedly WITH a high ratio >100).",
        "Option D forgets to convert µmol/L to mmol/L (22 / 115 = 0.19 mmol/µmol, which is actually 191 molar!) and misattributes high urea (22.0 mmol/L) to liver failure (which causes LOW urea and ratio <40!).",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 7 (Azotemia & Urea:Creatinine Ratio); Canadian SI Clinical Chemistry Standards; CAMLPR DACUM EI-1.",
      difficulty: "case",
    },
    {
      id: "cc6-q4",
      discipline: "chemistry",
      moduleId: "cc-6",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "Under Diabetes Canada and KDIGO guidelines, which laboratory test, specimen type, and Canadian SI cutoff are recommended for annual screening of early diabetic nephropathy (moderately increased albuminuria), and why is a standard urine dipstick protein pad inadequate?",
      options: [
        "24-hour timed urine total protein (g/d); standard dipsticks only detect globulins and miss albumin completely",
        "Random serum urea concentration (mmol/L); standard dipsticks are blocked by dietary protein intake",
        "First-morning urine specific gravity by refractometer; standard dipsticks only measure sodium chloride",
        "Spot (ideally first-morning) Urine Albumin-to-Creatinine Ratio (Urine ACR, mg/mmol; Diabetes Canada persistent threshold ≥2.0 mg/mmol, KDIGO A2 3–30 mg/mmol); routine dipstick protein pads miss low-level albuminuria below ~150–300 mg/L",
      ],
      correctIndex: 3,
      analogyRationale:
        "Kitchen Colander Early Leak Detector (2026 Canada Standard)! Early diabetic glomerular injury leaks tiny amounts of albumin (historically called 'microalbuminuria', now 'moderately increased albuminuria') long before total urine protein reaches the ~150–300 mg/L detection floor of routine tetrabromophenol blue dipsticks! Diabetes Canada recommends a convenient spot (preferably first-morning) Urine Albumin-to-Creatinine Ratio (Urine ACR) in Canadian SI units of mg/mmol (dividing by urine creatinine corrects for hydration!), with persistent ACR ≥2.0 mg/mmol (confirmed on 2 of 3 specimens over 3–6 months; KDIGO A2 3–30 mg/mmol, A3 >30 mg/mmol) triggering early kidney-protective therapy!",
      distractorNotes: [
        "Option A uses an error-prone 24-hour urine collection instead of spot Urine ACR and reverses dipstick specificity (dipsticks primarily detect ALBUMIN, not globulins!).",
        "Option B confuses late-stage azotemia (serum urea) with early glomerular nephropathy screening.",
        "Option C confuses tubular concentrating function (specific gravity) with glomerular albumin leak screening.",
      ],
      sourceCitation:
        "Diabetes Canada Clinical Practice Guidelines (Chronic Kidney Disease in Diabetes); KDIGO CKD Guidelines; Bishop 9th Ed., Ch. 21; CAMLPR DACUM EI-1.",
      is2026Update: true,
      canadaUpdateNote:
        "Diabetes Canada screens diabetic nephropathy using spot Urine ACR in Canadian SI units (mg/mmol; persistent threshold ≥2.0 mg/mmol; KDIGO A2 3.0–30.0 mg/mmol, A3 >30.0 mg/mmol), replacing obsolete 24-hour microalbumin collections.",
      difficulty: "foundational",
    },
    {
      id: "cc6-q5",
      discipline: "chemistry",
      moduleId: "cc-6",
      dacumDomain: "SC",
      dacumCode: "SC-4",
      stem: "A routine outpatient urine specimen collected in a clean, unpreserved container sits on a sunny clinic reception counter at room temperature for 5 hours before reaching the laboratory. According to CLSI GP16-A3 and MediaLab standards, what is the maximum room-temperature stability window for unpreserved urinalysis, and which pattern of pre-analytical deterioration is expected in this 5-hour specimen?",
      options: [
        "Maximum 2 hours (refrigerate at 2–8°C if delayed); bacterial proliferation causes ↓glucose, urea-splitting ↑pH, lysis of RBCs/WBCs/casts, photo-oxidation of bilirubin (false −), and volatilization of ketones",
        "Maximum 8 hours at room temperature; bacterial proliferation causes ↑glucose, ↓pH to 4.5, and artificial formation of RBC casts",
        "Maximum 24 hours at room temperature; only specific gravity drops while cells, casts, and bilirubin remain completely stable",
        "Maximum 30 minutes even if refrigerated; cooling urine at 2–8°C immediately lyses all red blood cells and white blood cells",
      ],
      correctIndex: 0,
      analogyRationale:
        "2-Hour Urinalysis Clock (MediaLab & CLSI GP16-A3)! Fresh first-morning clean-catch urine must be analyzed within TWO HOURS of collection or refrigerated at 2–8°C (unless chemically preserved). Sitting unpreserved at room temperature in sunlight for 5 hours triggers classic multi-analyte decay: multiplying bacteria consume glucose (false ↓glucose) and split urea into ammonia (↑pH >7.0–8.5); alkaline pH (especially with dilute SG <1.010) LYSES casts, WBCs, and RBCs; light photo-oxidizes conjugated bilirubin into biliverdin (false − bilirubin) and degrades urobilinogen; and volatile ketones evaporate!",
      distractorNotes: [
        "Option B dramatically overstates room-temperature stability (8 h vs. 2 h), reverses glucose/pH shifts, and wrongly claims RBC casts form in vitro (casts form ONLY in renal tubules!).",
        "Option C ignores rapid cellular lysis, bacterial overgrowth, and light-induced bilirubin oxidation past 2 hours.",
        "Option D confuses Trichomonas motility loss (30 min) with routine urinalysis stability (2 h) and falsely claims refrigeration lyses cells (refrigeration preserves cells/casts, though it can precipitate amorphous urates/phosphates).",
      ],
      sourceCitation:
        "MediaLab The Urine Microscopic (Specimen Collection & Storage, CLSI GP16-A3); Bishop 9th Ed., Ch. 21; CAMLPR DACUM SC-4 & SC-7.",
      difficulty: "applied",
    },
    {
      id: "cc6-q6",
      discipline: "chemistry",
      moduleId: "cc-6",
      dacumDomain: "EI",
      dacumCode: "EI-4",
      stem: "A 66-year-old inpatient undergoes an abdominal CT scan with intravenous iodinated contrast media. Two hours later, routine urinalysis yields: Optical Refractometer Specific Gravity = 1.048, Reagent Strip Specific Gravity = 1.015, pH 6.0, Glucose Negative, Protein Negative, and abundant colorless needle-like crystals in the sediment. What explains the wide gap between the two specific gravity readings?",
      options: [
        "The patient has isosthenuria (fixed SG 1.010), which selectively damages refractometer prisms",
        "The reagent strip specific gravity pad has expired and failed to react with sodium and chloride ions",
        "The optical refractometer measures ALL dissolved solids (including heavy non-ionic radiographic contrast dye, spiking SG >1.035), whereas the reagent strip polyelectrolyte pad measures IONIC solutes only",
        "Radiographic contrast dye chelates urinary electrolytes, forcing the reagent strip to read artificially low while true urine density is 1.048",
      ],
      correctIndex: 2,
      analogyRationale:
        "Refractometer vs. Ionic Strip Scanner! An optical refractometer measures total refractive index from EVERY dissolved solute — ionic salts PLUS heavy non-ionic molecules like intravenous radiographic X-ray contrast media, glucose, and protein (rocketing refractometer SG >1.035–1.050!). By contrast, the dipstick specific gravity pad relies on pKa shifts of a polyelectrolyte in response to IONIC solutes ONLY, completely ignoring non-ionic contrast dye and glucose! Bonus MediaLab alert: radiographic dye also precipitates needle-like crystals that mimic pathologic tyrosine — checking refractometer SG >1.035 prevents a false liver-disease crystal call!",
      distractorNotes: [
        "Option A confuses isosthenuria (fixed SG at 1.010 in ESRD due to lost tubular concentrating/diluting ability) with high-density contrast interference.",
        "Option B wrongly blames a defective strip lot when the 1.015 reading is exact expected ionic strip behavior.",
        "Option D invents electrolyte chelation by contrast dye — ionic electrolytes remain intact (SG 1.015), while non-ionic contrast artificially inflates refractive index to 1.048.",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 21 (Specific Gravity: Refractometer vs. Dipstick); MediaLab The Urine Microscopic (Tyrosine vs. X-Ray Dye, SG >1.035); CAMLPR DACUM EI-4 & PT-4.",
      difficulty: "case",
    },
    {
      id: "cc6-q7",
      discipline: "chemistry",
      moduleId: "cc-6",
      dacumDomain: "EI",
      dacumCode: "EI-4",
      stem: "Two patient urinalysis reports require method-limitation review: Specimen 1 has a fresh alkaline pH of 8.5 with unexpected 2+ dipstick protein (zero casts, quantitative urine protein normal); Specimen 2 comes from a 70-year-old with lytic bone lesions and suspected multiple myeloma, showing Negative dipstick protein despite high urinary monoclonal kappa light chains. Which analytical property of the reagent strip protein pad explains BOTH findings?",
      options: [
        "The protein pad detects only immunoglobulins and reacts falsely positive in strongly acidic urine below pH 5.0",
        "The protein error of indicators (tetrabromophenol blue) primarily detects ALBUMIN: highly buffered alkaline urine (pH >8.0) overwhelms the acid buffer causing a FALSE POSITIVE, whereas Bence Jones immunoglobulin light chains are MISSED (FALSE NEGATIVE)",
        "The protein pad uses a diazo reaction that reacts equally with albumin and Bence Jones light chains but is inhibited by high calcium",
        "Alkaline urine precipitates albumin out of solution before dipping, while myeloma light chains only react after refrigeration",
      ],
      correctIndex: 1,
      analogyRationale:
        "Albumin-Only Protein Scanner! Reagent strip protein pads use the 'protein error of indicators' (tetrabromophenol blue buffered to acid pH ~3): amino groups on ALBUMIN bind the indicator and shift it yellow → blue-green. Two classic CAMLPR traps follow immediately: (1) Highly buffered ALKALINE urine (pH >8.0, or prolonged dipping leaching out the citrate buffer) overwhelms the acid buffer and turns the indicator blue-green WITHOUT protein = FALSE POSITIVE! (2) Globulins and BENCE JONES protein (monoclonal κ/λ immunoglobulin light chains in multiple myeloma) react poorly or NOT AT ALL = FALSE NEGATIVE! Confirm suspected myeloma light chains via Urine Protein Electrophoresis (UPEP), Immunofixation (IFE), and Serum Free Light Chains!",
      distractorNotes: [
        "Option A reverses both specificity (pad detects ALBUMIN, not immunoglobulins!) and pH interference (alkaline pH >8.0, not acid pH <5.0, causes false positives!).",
        "Option C confuses the bilirubin diazo pad with the protein error of indicators and wrongly claims equal sensitivity to Bence Jones protein.",
        "Option D reverses the direction of alkaline interference and invents a refrigeration requirement for light chains.",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 6 & Ch. 21 (Urinalysis Protein Reagent Strip Limitations); CAMLPR DACUM PT-4, EI-4 & EI-6.",
      difficulty: "applied",
    },
    {
      id: "cc6-q8",
      discipline: "chemistry",
      moduleId: "cc-6",
      dacumDomain: "PT",
      dacumCode: "PT-4",
      stem: "A patient taking 4,000 mg/day of over-the-counter Vitamin C (ascorbic acid) submits a urine specimen that shows numerous RBCs on microscopy and elevated serum glucose (15.2 mmol/L), yet multiple dipstick pads read unexpectedly Negative. Which FOUR dipstick pads are classically susceptible to FALSE-NEGATIVE interference by high-dose ascorbic acid, and which ketone body is missed by standard nitroprusside ketone strips in DKA?",
      options: [
        "Protein, pH, Specific Gravity, and Ketones; nitroprusside strips miss acetone",
        "Leukocyte Esterase, Protein, Specific Gravity, and Urobilinogen; nitroprusside strips miss acetoacetate",
        "Blood, Protein, Ketones, and pH; nitroprusside strips miss pyruvic acid",
        "Blood, Glucose, Bilirubin, and Nitrite; nitroprusside ketone strips miss β-hydroxybutyrate (the predominant ketone in severe DKA)",
      ],
      correctIndex: 3,
      analogyRationale:
        "The Vitamin C Signal Jammer + DKA Ketone Blind Spot! High-dose ascorbic acid (Vitamin C) is a potent reducing agent that scavenges H₂O₂ and disrupts diazo/Griess coupling, triggering classic FALSE NEGATIVES on FOUR dipstick pads: BLOOD, GLUCOSE, BILIRUBIN, and NITRITE! Meanwhile, standard sodium nitroprusside (Legal's reaction) ketone pads detect ACETOACETATE (strongly) and acetone (weakly), completely MISSING β-hydroxybutyrate — which dominates in severe DKA and causes urine strips to underestimate initial DKA and appear paradoxically stronger during recovery as β-HB converts back to acetoacetate!",
      distractorNotes: [
        "Option A lists non-redox pads unaffected by ascorbate (pH, SG, protein) and misstates nitroprusside specificity (nitroprusside detects acetoacetate/acetone, NOT β-hydroxybutyrate!).",
        "Option B misses Blood, Glucose, Bilirubin, and Nitrite and wrongly states nitroprusside misses acetoacetate (acetoacetate is actually nitroprusside's PRIMARY target!).",
        "Option C includes Protein and pH instead of Glucose, Bilirubin, and Nitrite, and names pyruvic acid instead of β-hydroxybutyrate.",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 9 (Ketones) & Ch. 21 (Urinalysis Interferences); CAMLPR Chemistry DACUM PT-4 & EI-6.",
      difficulty: "applied",
    },
    {
      id: "cc6-q9",
      discipline: "chemistry",
      moduleId: "cc-6",
      dacumDomain: "EI",
      dacumCode: "EI-4",
      stem: "A 29-year-old marathon runner collapses with severe muscle pain and passes dark reddish-brown urine. Urinalysis reveals: Dipstick Blood = 3+ (smooth, uniform green-blue color), pH 6.0, Specific Gravity 1.022, and Microscopy = 0–1 RBCs/HPF with zero ghost cells. Paired blood tests reveal CRYSTAL CLEAR (non-hemolyzed) plasma, normal serum haptoglobin, and a serum Creatine Kinase (CK) of 34,500 U/L. What is the cause of the dipstick-vs.-microscopic blood discrepancy?",
      options: [
        "Myoglobinuria from acute rhabdomyolysis — small myoglobin (17 kDa) triggers heme pseudoperoxidase on the dipstick without intact RBCs and clears rapidly without binding haptoglobin, leaving plasma crystal clear alongside massively elevated CK",
        "Intravascular hemoglobinuria from acute hemolytic transfusion reaction — free hemoglobin clears so rapidly that plasma stays clear and haptoglobin stays normal",
        "In vitro RBC lysis in dilute alkaline urine creating invisible ghost cells",
        "False-positive dipstick blood caused by high-dose ascorbic acid supplementation",
      ],
      correctIndex: 0,
      analogyRationale:
        "Smooth Uniform Blood Pad + Clear Plasma + Sky-High CK = MYOGLOBINURIA! The blood pad detects pseudoperoxidase activity of the heme ring — speckled green means intact RBCs, whereas smooth uniform green-blue means lysed RBCs, free hemoglobin, OR myoglobin! Because urine is concentrated and acidic (SG 1.022, pH 6.0) with zero ghost cells, in vitro RBC lysis is excluded. Now check plasma color and CK: free hemoglobin binds haptoglobin (↓↓haptoglobin) and stains plasma PINK-RED (intravascular hemolysis!), whereas tiny monomeric myoglobin (17 kDa) from muscle breakdown (rhabdomyolysis) passes straight through the glomerulus leaving plasma CRYSTAL CLEAR alongside a massive serum CK spike (34,500 U/L)!",
      distractorNotes: [
        "Option B reverses hemoglobinuria vs. myoglobinuria physiology — intravascular hemoglobinuria depletes haptoglobin (↓↓) and produces visibly PINK-RED hemolyzed plasma!",
        "Option C contradicts the concentrated acidic urine (SG 1.022, pH 6.0) and absence of ghost cells (in vitro lysis occurs in dilute SG <1.010 and alkaline pH >7.0).",
        "Option D reverses Vitamin C's effect — ascorbic acid causes FALSE NEGATIVES, never false positives, on the blood pad!",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 21 (Urinalysis Blood Pad: Hematuria vs. Hemoglobinuria vs. Myoglobinuria); CAMLPR DACUM EI-1 & EI-4.",
      difficulty: "case",
    },
    {
      id: "cc6-q10",
      discipline: "chemistry",
      moduleId: "cc-6",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "A 24-year-old woman with burning urination and urinary frequency submits a fresh midstream clean-catch urine analyzed within 30 minutes: Leukocyte Esterase = 3+, Nitrite = Negative, Microscopy = >60 WBCs/HPF (segmented neutrophils in clumps) and 3+ Gram-positive cocci (later cultured as >100 ×10⁶ CFU/L Enterococcus faecalis). Why is the Nitrite dipstick Negative despite a confirmed bacterial UTI, and how does Leukocyte Esterase behave if neutrophils lyse in dilute alkaline urine?",
      options: [
        "Enterococcus converts nitrite into protein, masking the reaction; Leukocyte Esterase turns falsely negative as soon as neutrophils lyse",
        "All true urinary tract infections must be Nitrite-positive, so the negative nitrite proves specimen contamination; Leukocyte Esterase detects only lymphocytes",
        "Gram-positive uropathogens like Enterococcus (and S. saprophyticus) lack nitrate reductase enzyme (and frequent voiding <4 hours also prevents nitrate reduction); Leukocyte Esterase STILL reacts POSITIVELY after neutrophil lysis because released esterase remains active in urine",
        "Griess nitrite pads only detect yeast and parasites; Leukocyte Esterase reacts exclusively with red blood cell membranes",
      ],
      correctIndex: 2,
      analogyRationale:
        "MediaLab Table 5 UTI Correlation! The Griess nitrite pad relies on Gram-NEGATIVE enteric bacilli (e.g., E. coli, Klebsiella, Proteus) possessing nitrate reductase AND sitting in the bladder for ≥4 hours to convert dietary nitrate → nitrite. Gram-POSITIVE uropathogens (Enterococcus spp., Staphylococcus saprophyticus, Streptococcus) and yeast lack nitrate reductase, yielding an EXPECTED NEGATIVE nitrite despite heavy pyuria and 3+ Leukocyte Esterase (and frequent voiding <4 h dwell causes the same result!). Bonus key rule: Leukocyte Esterase detects enzyme released from BOTH intact AND lysed granulocytes/neutrophils (never lymphocytes!), explaining (+) LE with few visible WBCs in dilute/alkaline urine!",
      distractorNotes: [
        "Option A invents nitrite-to-protein conversion and wrongly states lysed neutrophils turn LE negative (released esterase remains active after lysis!).",
        "Option B falls for the classic 'negative nitrite rules out UTI' exam trap and misidentifies the target cell of LE (granulocytes/neutrophils, NOT lymphocytes!).",
        "Option D completely reverses both nitrite (Gram-negative bacteria, not yeast/parasites!) and leukocyte esterase (neutrophil esterase, not RBC membranes!).",
      ],
      sourceCitation:
        "MediaLab The Urine Microscopic (Table 5: Correlation of Microscopic & Reagent Strip Results); Bishop 9th Ed., Ch. 21 (Nitrite & Leukocyte Esterase); CAMLPR DACUM EI-1.",
      difficulty: "applied",
    },
    {
      id: "cc6-q11",
      discipline: "chemistry",
      moduleId: "cc-6",
      dacumDomain: "PT",
      dacumCode: "PT-8",
      stem: "Two weeks after a streptococcal throat infection, a 14-year-old boy presents with periorbital edema, hypertension, and smoky tea-colored urine. Urinalysis shows 3+ Blood, 2+ Protein, and manual 400× brightfield microscopy reveals yellow-brown cylindrical uromodulin structures enclosing clearly identifiable red blood cell outlines alongside abundant gnarled, blebbed (dysmorphic) RBCs. Which cast type and renal pathology do these findings confirm?",
      options: [
        "White blood cell (WBC) casts — acute bacterial pyelonephritis",
        "Red blood cell (RBC) casts with dysmorphic RBCs — acute glomerulonephritis (bleeding into the nephron)",
        "Hyaline casts — benign post-exercise physiologic dehydration",
        "Renal tubular epithelial (RTE) cell casts — lower urinary tract bladder cystitis",
      ],
      correctIndex: 1,
      analogyRationale:
        "MediaLab Pipe Mold Biopsy! All cellular casts originate in the distal tubules and are ALWAYS abnormal. Red blood cell casts — yellow to reddish-brown uromodulin cylinders with distinct RBC outlines visible in at least one area — prove bleeding INSIDE the nephron itself, and pairing them with dysmorphic RBCs (deformed while squeezing through damaged glomerular capillaries!) is the pathognomonic hallmark of acute GLOMERULONEPHRITIS (here post-streptococcal)!",
      distractorNotes: [
        "Option A pairs WBC casts with pyelonephritis (correct pairing for WBC casts, but this patient has RBC casts + dysmorphic RBCs + post-streptococcal nephritic syndrome!).",
        "Option C describes pure translucent uromodulin hyaline casts (0–2/LPF normal, rising with exercise/fever/diuretics), NOT pigmented RBC-filled casts.",
        "Option D confuses RTE casts (which signify Acute Tubular Necrosis / renal graft rejection, NEVER lower bladder cystitis — casts do not form in the bladder!).",
      ],
      sourceCitation:
        "MediaLab The Urine Microscopic (Casts: Red Cell Casts & Table 1 Clinical Significance); Bishop 9th Ed., Ch. 21; CAMLPR DACUM PT-8 & EI-1.",
      difficulty: "case",
    },
    {
      id: "cc6-q12",
      discipline: "chemistry",
      moduleId: "cc-6",
      dacumDomain: "PT",
      dacumCode: "PT-3",
      stem: "A patient with severe edema, hypoalbuminemia (19 g/L), hyperlipidemia, and 4+ urine dipstick protein has urine sediment examined under brightfield and polarized light microscopy. You observe highly refractile oil-droplet casts and lipid-laden RTE cells (oval fat bodies) that produce classic 'Maltese cross' formations under polarized light and stain bright red-orange with Sudan III. Which condition does this match, and how do waxy/broad casts differ clinically?",
      options: [
        "Nephrotic syndrome (heavy proteinuria & degenerative tubular lipid absorption); whereas smooth, sharp-edged squared-off waxy casts and broad casts (2–6× wide from dilated collecting ducts) indicate extreme stasis in Chronic Renal Failure / End-Stage Renal Disease",
        "Benign strenuous exercise proteinuria; whereas waxy casts are normal findings in concentrated first-morning urine",
        "Acute lower bladder cystitis; whereas broad casts are formed exclusively in the urethra from squamous epithelium",
        "Uncomplicated pre-renal dehydration; whereas Maltese crosses under polarized light specifically identify uric acid crystals",
      ],
      correctIndex: 0,
      analogyRationale:
        "MediaLab Polarized Light Gold! In NEPHROTIC SYNDROME, massive glomerular membrane damage leaks heavy protein (4+ dipstick) and plasma lipids into the filtrate; RTE cells absorb lipid droplets to become OVAL FAT BODIES and embed into FATTY CASTS. Neutral fats stain bright red-orange with SUDAN III, while cholesterol esters produce iconic MALTESE CROSSES under polarized light! Contrast that with WAXY CASTS (smooth, highly refractile, sharp edges, squared-off cracked ends — final degeneration of granular casts) and BROAD CASTS (2–6× wider, molded in dilated collecting ducts), which scream extreme stasis in CHRONIC RENAL FAILURE and END-STAGE RENAL DISEASE!",
      distractorNotes: [
        "Option B dangerously dismisses nephrotic fatty casts and ESRD waxy casts as normal/benign (only 0–2/LPF hyaline casts are normal!).",
        "Option C falsely places casts in the bladder/urethra — casts form exclusively in the distal convoluted tubules and collecting ducts!",
        "Option D confuses cholesterol-ester Maltese crosses with pleomorphic birefringent uric acid crystals.",
      ],
      sourceCitation:
        "MediaLab The Urine Microscopic (Fatty Casts, Oval Fat Bodies, Waxy Casts & Broad Casts); CAMLPR DACUM PT-3, PT-8 & EI-1.",
      difficulty: "foundational",
    },
    {
      id: "cc6-q13",
      discipline: "chemistry",
      moduleId: "cc-6",
      dacumDomain: "PT",
      dacumCode: "PT-8",
      stem: "A 19-year-old man with recurrent kidney stones submits an acidic urine (pH 5.5) whose manual sediment reveals numerous colorless, refractile, even-sided hexagonal plates, some stacked in pairs. Under polarized light the hexagonal plates do NOT polarize, and confirmatory testing yields a bright red color with the cyanide-nitroprusside reaction. What crystal is confirmed, how is it distinguished from hexagonal uric acid, and what reporting protocol applies?",
      options: [
        "Triple phosphate crystal; distinguished from uric acid by alkaline pH; auto-release immediately without review",
        "Cholesterol crystal; distinguished by a notched glass-plate corner; auto-release as a normal dietary variant",
        "Hexagonal uric acid crystal; distinguished by non-polarization and red nitroprusside color; report as normal acid sediment",
        "Abnormal Cystine crystal (cystinuria); distinguished from hexagonal uric acid because cystine DOES NOT polarize light (uric acid strongly polarizes!) and reacts red with cyanide-nitroprusside; verify with supervisor/pathologist before reporting",
      ],
      correctIndex: 3,
      analogyRationale:
        "MediaLab's Ultimate Hexagonal Crystal Showdown! CYSTINE crystals — colorless, refractile, even-sided hexagonal plates appearing in ACID urine — signify inherited CYSTINURIA (defective proximal tubular reabsorption of dibasic amino acids causing lifelong stone formation!). Because rare URIC ACID crystals can also adopt hexagonal shapes in acid urine, MediaLab teaches TWO decisive tiebreakers: (1) CYSTINE DOES NOT POLARIZE LIGHT, whereas uric acid is strongly birefringent under polarized light; (2) Cystine turns bright RED in the cyanide-nitroprusside reaction! And because cystine is a clinically significant ABNORMAL crystal, confirm chemically and escalate to a supervisor or pathologist before releasing!",
      distractorNotes: [
        "Option A confuses acidic hexagonal cystine with alkaline 4–6 sided coffin-lid triple phosphate crystals.",
        "Option B describes rectangular notched-corner cholesterol plates (which exhibit a stained-glass polarized effect, NOT non-polarizing hexagons!).",
        "Option C swaps the defining polarization and nitroprusside properties — uric acid STRONGLY polarizes light and does NOT give a positive cyanide-nitroprusside reaction!",
      ],
      sourceCitation:
        "MediaLab The Urine Microscopic (Abnormal Crystals: Cystine vs. Hexagonal Uric Acid); CAMLPR DACUM PT-8 & RC-5.",
      difficulty: "case",
    },
    {
      id: "cc6-q14",
      discipline: "chemistry",
      moduleId: "cc-6",
      dacumDomain: "PT",
      dacumCode: "PT-8",
      stem: "Which pairing correctly matches MediaLab urinary crystal morphology, expected urine pH, and classic clinical association?",
      options: [
        "Triple phosphate ('coffin lids') — Acid urine (pH 5.0) — severe liver cirrhosis; Tyrosine (silky needle sheaves) — Alkaline urine (pH 8.5) — Proteus UTI",
        "Triple phosphate ('coffin lids') & Ammonium biurate ('thorny apples') — Alkaline urine (pH >7.0); Calcium oxalate monohydrate (ovals/dumbbells) — Acid/neutral urine (ethylene glycol poisoning clue!); Tyrosine (silky needle sheaves) & Leucine (yellow-brown 'wagon wheels') — Acid urine (severe liver disease)",
        "Ammonium biurate ('thorny apples') — Acid urine (pH 5.0) — cystinuria; Leucine ('wagon wheels') — Alkaline urine (pH 8.5) — normal post-exercise variant",
        "Calcium oxalate dihydrate ('envelopes') — Strictly alkaline urine (pH 8.5) — rhabdomyolysis; Bilirubin (colorless hexagons) — Alkaline urine — chronic kidney disease",
      ],
      correctIndex: 1,
      analogyRationale:
        "pH-Sorted Gemstone Vault (MediaLab Tables 3 & 4)! Always anchor crystals to urine pH: ALKALINE urine (pH >7.0) hosts colorless coffin-lid TRIPLE PHOSPHATE (struvite — linked to urea-splitting Proteus UTI!), white amorphous phosphates, and dark yellow-brown thorny-apple AMMONIUM BIURATE (classic in aged alkaline urine!). ACID/NEUTRAL urine hosts CALCIUM OXALATE (dihydrate square envelopes; monohydrate ovals/dumbbells — urgent toxicology clue in ethylene glycol antifreeze poisoning!), yellow-brown polarizing URIC ACID (rhomboids/rosettes), and the ABNORMAL liver-disease amino acid twins TYROSINE (silky needle sheaves) and LEUCINE (yellow-brown concentric wagon wheels)!",
      distractorNotes: [
        "Option A swaps both the urine pH and clinical associations of triple phosphate (alkaline, Proteus UTI) and tyrosine (acid, severe liver disease).",
        "Option C assigns alkaline ammonium biurate to acid urine/cystinuria and downgrades abnormal acid liver-disease leucine wagon wheels to a benign alkaline finding.",
        "Option D misassigns acid/neutral calcium oxalate envelopes to strictly alkaline urine and confuses gold-orange needle-like bilirubin crystals with colorless hexagonal cystine.",
      ],
      sourceCitation:
        "MediaLab The Urine Microscopic (Table 3 Normal Crystals by pH & Table 4 Abnormal Crystals); CAMLPR DACUM PT-8 & EI-1.",
      difficulty: "foundational",
    },
    {
      id: "cc6-q15",
      discipline: "chemistry",
      moduleId: "cc-6",
      dacumDomain: "EI",
      dacumCode: "EI-3",
      stem: "In a 2026 Canadian core lab using an automated digital urine flow-imaging analyzer, a specimen is flagged for 'unclassified sediment particles / possible yeast vs. RBCs, heavy amorphous debris masking bacteria, and possible crystals vs. starch.' Which combination of MediaLab manual confirmation rules and bench reagents is completely accurate?",
      options: [
        "Release the automated digital classification directly without manual microscopy because digital analyzers eliminate all manual confirmation rules; use Sudan III to stain starch blue-black",
        "Add dilute acetic acid to dissolve amorphous urates and lyse yeast while preserving RBCs; report non-motile round cells in a 4-hour-old urine as Trichomonas vaginalis",
        "Perform manual confirmation (subdued brightfield/phase-contrast) as mandated for flagged anomalies: dilute acetic acid lyses RBCs (leaving budding yeast!) AND dissolves amorphous phosphates; dilute NaOH dissolves amorphous urates (unmasking bacteria!); dilute iodine stains contaminant starch granules blue-black; and active motility (<30 min fresh urine) is required to confirm Trichomonas vaginalis",
        "Add dilute NaOH to stain eosinophils red and dissolve calcium oxalate; add dilute iodine to dissolve amorphous phosphates and confirm broad waxy casts",
      ],
      correctIndex: 2,
      analogyRationale:
        "2026 Automated Digital Reflexes + Complete MediaLab Bench Reagent Kit! Under CAMLPR EI-3 and MediaLab standards, automated digital flow-imaging analyzers boost speed and standardization, yet manual microscopic confirmation remains MANDATORY for flagged unclassified particles, pathologic casts, abnormal crystals, dysmorphic RBCs, and motile organisms! Lock in every MediaLab bench reagent: (1) Dilute ACETIC ACID lyses RBCs (leaving budding yeast intact!) AND dissolves alkaline amorphous phosphates (leaving bacteria!); (2) Dilute NaOH dissolves acidic amorphous urates (leaving bacteria!); (3) Dilute IODINE stains contaminant starch/talcum granules blue-black (crystals do not!); (4) SUDAN III stains neutral fat red-orange; (5) HANSEL STAIN highlights eosinophils; and (6) TRICHOMONAS VAGINALIS requires confirming active jerky MOTILITY on fresh (<30 min) urine!",
      distractorNotes: [
        "Option A violates both MediaLab intro guidelines and CAMLPR EI-3/PT-3 (automated systems have particle classes requiring manual confirmation!) AND swaps Sudan III (neutral fat) with iodine (starch!).",
        "Option B reverses BOTH acetic acid actions (acetic acid dissolves amorphous PHOSPHATES — not urates — and lyses RBCs — not yeast!) AND wrongly reports non-motile cells in 4-hour-old urine as Trichomonas!",
        "Option D confuses Hansel stain (eosinophils), NaOH (amorphous urates), and iodine (starch granules).",
      ],
      sourceCitation:
        "MediaLab The Urine Microscopic (Automation Intro, Parasites & Distinguishing Similar Elements); CAMLPR Chemistry DACUM EI-3, PT-3 & PT-8.",
      is2026Update: true,
      canadaUpdateNote:
        "Under CAMLPR EI-3 and 2026 Canadian urinalysis SOPs, automated digital urine flow-imaging analyzers standardize routine counts but require strict manual microscopy and chemical/stain confirmation for flagged abnormal particles.",
      difficulty: "applied",
    },
  ],
  sources: [
    "CAMLPR Clinical Chemistry Competency Profile & DACUM Table (Feb 2025): SC-1, SC-4, SC-7, SC-9, PT-3, PT-4, PT-5, PT-7, PT-8, PT-9, PT-10, EI-1, EI-2, EI-3, EI-4, EI-6",
    "MediaLab: The Urine Microscopic — Microscopic Analysis of Urine Sediment (Betty Smith, MT(ASCP) & Kathleen Ann Foster, MS, MT(ASCP) SM; CLSI GP16-A3 Urinalysis Guideline)",
    "Bishop ML, Fody EP, Van Siclen C, Mistler JM, Moy M. Clinical Chemistry: Principles, Techniques, and Correlations, 9th Ed. (2023), Ch. 7 (Nonprotein Nitrogen Compounds) & Ch. 21 (Renal Function & Urinalysis)",
    "Canadian Society of Nephrology (CSN) / Canadian Society of Clinical Chemists (CSCC): Pan-Canadian Implementation of Race-Free CKD-EPI 2021 eGFR & IDMS-Traceable Enzymatic Creatinine",
    "Diabetes Canada Clinical Practice Guidelines & KDIGO CKD Guidelines (Spot Urine Albumin-to-Creatinine Ratio mg/mmol Screening)",
    "The Michener Institute ML7111 Clinical Chemistry National Certification Review Topic Checklist (Nonprotein Nitrogen Compounds, Renal Function Tests & Urinalysis)",
  ],
};
