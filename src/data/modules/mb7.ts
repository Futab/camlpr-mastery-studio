import type { StudyModule } from "@/types/portal";

export const MB7_MODULE: StudyModule = {
  id: "mb-7",
  code: "MB-7",
  discipline: "microbiology",
  order: 7,
  title: "Obligate Anaerobes & CLSI M100 Antimicrobial Susceptibility Testing",
  subtitle:
    "Anaerobic transport, BBE/KVLB, C. difficile GDH+toxin/NAAT, C. perfringens, Kirby-Bauer/MIC/0.5 McFarland.",
  status: "ready",
  releasePhase: 5,
  estimatedMinutes: 90,
  dacumDomains: ["SC", "PT", "EI", "QA"],
  dacumSummary:
    "Maps directly to CAMLPR Clinical Microbiology DACUM (Feb 2025) Specimen Collection (SC-1, SC-4, SC-7, SC-9: strict rejection of normal-flora swabs/sputum/voided urine, syringe/PRAS anaerobic transport within 20 minutes without refrigeration, and Bristol 5–7 C. difficile stool criteria), Preparation & Testing (PT-3, PT-5, PT-6, PT-10, PT-39: PRAS BBA, BBE, KVLB, PEA/CNA, Thioglycollate redox boiling, aerotolerance plates, Kirby-Bauer disk diffusion, broth microdilution MIC, E-test, and nitrocefin beta-lactamase), Evaluation & Interpretation (EI-1, EI-2, EI-5, EI-6: B. fragilis R-R-R disks, C. perfringens double-zone/Nagler/reverse CAMP, 2026 Canadian AMMI 2-step C. difficile algorithm, MRSA Cefoxitin, D-zone clindamycin, VRE, and 2026 CLSI M100 SDD & Colistin BMD rules), and Quality Assurance (QA-1, QA-2, QA-4, QA-6: Eh indicator troubleshooting, catalyst rejuvenation, 0.5 McFarland, 4 mm MHA/pH/divalent cation/CO₂ QC, and CLSI ATCC reference strains). Grounded in Michener Institute MI905 Module 2 Unit 3 and Module 8 Units 1–4 (2023), CLSI M100 (2024–2026), AMMI Canada, and PHAC standards.",
  audioUrl: "/audio/mb-7.mp3",
  audioDurationSec: 1560,
  podcastChapters: [
    {
      index: 0,
      title:
        "The Oxygen-Free Vault: Why Anaerobes Die in Air, Specimen Rejection & Transport Rules",
      startSec: 0,
      analogyId: "mb7-a1",
      treeId: "mb7-tree-1",
      summary:
        "Absence of catalase, peroxidase, and SOD; redox potential Eh (healthy tissue +150 mV vs. abscess −420 mV); strict anaerobic specimen rejection (throat, sputum, voided urine, vaginal/superficial swabs) vs. deep aspirates, tissue biopsies, sterile fluids, and suprapubic urine; ≤20 min delivery and DO NOT refrigerate rule.",
    },
    {
      index: 1,
      title:
        "Primary Anaerobic Media Buffet: PRAS BBA, BBE, KVLB, PEA, Thioglycollate & Jar QA",
      startSec: 260,
      analogyId: "mb7-a1",
      treeId: "mb7-tree-1",
      summary:
        "Direct Gram stain with 1:5 carbol fuchsin; PRAS BBA supplements (Vitamin K, hemin, yeast extract, laked blood, L-cysteine); BBE (>20% bile + black esculin), KVLB (brick-red UV fluorescence), PEA/CNA, Thioglycollate (0.05–0.1% agar, resazurin E₀ −42 mV vs. methylene blue −11 mV, boil ONCE 10 min); GasPak catalyst rejuvenation (160°C × 2 h), 48 h incubation, and aerotolerance testing.",
    },
    {
      index: 2,
      title:
        "Anaerobic GNB & Cocci Rogues' Gallery: Bacteroides R-R-R, Prevotella UV, Fusobacterium & Peptostreptococcus",
      startSec: 520,
      analogyId: "mb7-a2",
      treeId: "mb7-tree-1",
      summary:
        "Bacteroides fragilis group (#1 clinical anaerobic GNB, BBE black, special-potency disks Kanamycin 1000 µg R / Vancomycin 5 µg R / Colistin 10 µg R, nitrocefin beta-lactamase, metronidazole); Prevotella & Porphyromonas (brick-red UV fluorescence, Porphyromonas Vanc-S); Fusobacterium (pointed ends, K-S/V-R/C-S); Peptostreptococcus anaerobius (SPS-sensitive 12–18 mm) & Veillonella.",
    },
    {
      index: 3,
      title:
        "Clostridia, Actinomyces & 2026 Canadian Clostridioides difficile Two-Step Algorithm",
      startSec: 780,
      analogyId: "mb7-a2",
      treeId: "mb7-tree-1",
      summary:
        "Clostridium perfringens (boxcar GPB, rare spores, double-zone target hemolysis, Egg Yolk Agar lecithinase+/lipase−, Nagler antitoxin inhibition+, reverse CAMP+); Clostridioides difficile (2026 Canadian AMMI 2-step GDH + Toxin A/B EIA with NAAT reflex, strict Bristol 5–7 stool, never test-of-cure); C. tetani (terminal drumstick spores); C. botulinum (preformed toxin PHAC alert); Actinomyces israelii (sulfur granules, molar-tooth colonies) & Cutibacterium acnes.",
    },
    {
      index: 4,
      title:
        "CLSI M100 AST Precision: 0.5 McFarland, 4 mm MHA, MIC/MBC, QC Strains & 2026 Breakpoints",
      startSec: 1040,
      analogyId: "mb7-a3",
      treeId: "mb7-tree-2",
      summary:
        "0.5 McFarland inoculum (1.5 × 10⁸ CFU/mL), MHA 4 mm depth, pH 7.2–7.4, divalent cations Ca²⁺/Mg²⁺ for P. aeruginosa aminoglycosides, ambient air 35°C (never CO₂ for routine Kirby-Bauer!), heavy vs. light inoculum & thick vs. thin agar error directions, MIC (mg/L) vs. zone inverse relationship, E-test, MBC (99.9% kill), nitrocefin, and ATCC QC strains.",
    },
    {
      index: 5,
      title:
        "MRSA Cefoxitin, D-Zone, Colistin BMD Mandate & Rapid-Fire Oral CAMLPR Drill",
      startSec: 1300,
      analogyId: "mb7-a3",
      treeId: "mb7-tree-2",
      summary:
        "30 µg Cefoxitin MRSA mecA screen, inducible clindamycin D-zone flattening (report R!), VRE screening, 2026 CLSI M100 SDD category, revised aminoglycoside/piperacillin-tazobactam breakpoints, Colistin broth microdilution only (I/R, never disk!), and Sam's 5-question rapid-fire oral CAMLPR drill.",
    },
  ],
  podcastTranscript: [
    // ==================== CHAPTER 0 (10 turns) ====================
    {
      id: "mb7-t01",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Welcome to Clinical Microbiology Module Seven! I am Dr. Maya, joined by Sam to tackle two absolute powerhouses of the CAMLPR exam: Obligate Anaerobes and C L S I M one hundred Antimicrobial Susceptibility Testing. Everything today ties straight into Michener M I nine zero five, Canadian AMMI guidance, and modern twenty twenty-six breakpoints.",
    },
    {
      id: "mb7-t02",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Maya, I love pairing anaerobes with susceptibility testing because both punish sloppy bench technique instantly! Let us start inside the Oxygen-Free Vault. Why does plain room air kill obligate anaerobes so rapidly when facultative bugs like E. coli barely blink?",
    },
    {
      id: "mb7-t03",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Think of oxygen respiration like running a blast furnace that throws off toxic sparks called superoxide radicals and hydrogen peroxide. Aerobes and facultative anaerobes carry fire extinguishers named superoxide dismutase, catalase, and peroxidase to neutralize those sparks. Obligate anaerobes lack those protective enzymes, so oxygen radicals shred their D N A, lipids, and vital metabolic enzymes!",
    },
    {
      id: "mb7-t04",
      speaker: "Sam",
      chapterIndex: 0,
      text: "And Michener Module Two Unit Three connects that straight to redox potential, or E h, measured in millivolts! Healthy oxygenated tissue sits around positive one hundred fifty millivolts, whereas an abscess plunges down to minus four hundred twenty millivolts. Most anaerobes stop growing above minus one hundred millivolts, right?",
    },
    {
      id: "mb7-t05",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Spot on, Sam! Some strict anaerobes will not budge if E h rises above minus three hundred millivolts. That explains why anaerobic infections love necrotic tissue, poor diabetic circulation, deep abscesses, and polymicrobic wounds where aerobic partners burn up oxygen and drop the local redox potential into the vault zone.",
    },
    {
      id: "mb7-t06",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Now let us guard the front door of the Oxygen-Free Vault: specimen rejection! Remember ninety-nine percent of normal intestinal bacteria are anaerobes, and the mouth, genital tract, and skin are loaded with them. Which specimens MUST a Canadian technologist reject for routine anaerobic culture?",
    },
    {
      id: "mb7-t07",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Reject anything that passes through normal anaerobic flora or sits exposed to open air! That means throat or nasopharyngeal swabs, expectorated sputum, routine bronchoscopic washings without a protected double-catheter brush, voided or catheterized urine, vaginal or cervical swabs, superficial skin ulcer swabs, and routine stool unless specifically ordered for C. difficile, botulism, or C. perfringens food poisoning.",
    },
    {
      id: "mb7-t08",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Wait, before hitting reject in the computer, Michener Module Eight Unit Three emphasizes one critical Canadian communication step: always notify the submitting physician first! And what specimens ARE golden ticket acceptables for anaerobic culture?",
    },
    {
      id: "mb7-t09",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Deep abscess aspirates collected by needle and syringe with all air bubbles expelled, surgical tissue biopsies, sterile body fluids like C S F, pleural, peritoneal, and synovial fluid, blood cultures, transtracheal or direct lung aspirates, and for urine, ONLY a suprapubic bladder puncture! Never ordinary dry swabs because they dry out and trap air.",
    },
    {
      id: "mb7-t10",
      speaker: "Sam",
      chapterIndex: 0,
      text: "And transport rules! Michener states specimens should reach the lab within twenty minutes, transported in a gassed-out oxygen-free vial, a P R A S tube, or an anaerobic double-tube system. And NEVER refrigerate an anaerobic specimen! Why does cold storage sabotage anaerobes?",
    },
    // ==================== CHAPTER 1 (10 turns) ====================
    {
      id: "mb7-t11",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Two devastating reasons, Sam! First, basic gas physics: cold liquids dissolve significantly MORE molecular oxygen than room-temperature liquids, poisoning the specimen. Second, cold temperatures directly kill sensitive obligate anaerobes. Always hold and transport anaerobic specimens at room temperature, and never put fresh anaerobic plates into the fridge unless sealed in oxygen-impermeable Mylar bags!",
    },
    {
      id: "mb7-t12",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Awesome! Once a deep abscess aspirate arrives on our bench, we note macroscopic clues right away: foul fetid odour, gas, pus, necrotic tissue, or yellow sulfur granules. Then we make a direct Gram stain. Wait, what is the Michener secret weapon for staining faint anaerobic Gram-negative rods?",
    },
    {
      id: "mb7-t13",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Swap out standard safranin for one-to-five diluted carbol fuchsin counterstain, and consider methanol fixation instead of harsh flame heat! Anaerobic Gram-negative bacilli like Bacteroides and Fusobacterium stain very faintly with safranin. Even better, your direct Gram stain acts as a built-in quality check: every morphotype seen on smear should appear on your aerobic or anaerobic plates!",
    },
    {
      id: "mb7-t14",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Now walk us down the Primary Anaerobic Media Buffet! First up is enriched non-selective P R A S Brucella Blood Agar, meaning Pre-Reduced and Anaerobically Sterilized. What vital growth supplements make B B A work for picky anaerobes?",
    },
    {
      id: "mb7-t15",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Four classic Michener supplements: Vitamin K, hemin, yeast extract for B vitamins, and laked or whole blood, paired with reducing agents like L-cysteine hydrochloride! Now layer your selective trays so fast facultative aerobes cannot smother slow anaerobes. First, B B E, Bacteroides Bile Esculin agar, with twenty percent bile and gentamicin: Bacteroides fragilis tolerates high bile and hydrolyzes esculin jet-black!",
    },
    {
      id: "mb7-t16",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Next tray is K V L B, Kanamycin-Vancomycin Laked Blood agar! Vancomycin blocks Gram-positive organisms, kanamycin knocks out facultative Gram-negative rods, and the lysed laked red blood cells release extra hemin so Prevotella and Porphyromonas glow brick-red under long-wave U V light and develop dark pigment early! And what about Gram-positive anaerobes?",
    },
    {
      id: "mb7-t17",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Pair K V L B with anaerobic Phenylethyl Alcohol agar, P E A, or C N A to block facultative Gram-negative swarmers while allowing Gram-positive anaerobes to flourish! Always inoculate aerobic MacConkey and carbon dioxide blood or chocolate agar in parallel because anaerobic wounds are usually polymicrobic, plus a backup enriched Thioglycollate or Cooked Meat Glucose broth inoculated right to the bottom!",
    },
    {
      id: "mb7-t18",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Let us nail Thioglycollate broth Q A straight from Michener Module Two Unit Three! It contains sodium thioglycollate as a reducing agent, zero point zero five to zero point one percent agar to stop oxygen convection currents, and resazurin as the redox indicator. Why is resazurin preferred over methylene blue, and what if the pink top band gets too deep?",
    },
    {
      id: "mb7-t19",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Resazurin flips colour at a lower standard redox potential of minus forty-two millivolts, pink or red in oxygen and colourless anaerobically, compared with methylene blue at minus eleven millivolts, blue in oxygen and colourless anaerobically. If the pink band exceeds one centimetre or one-third of the tube, loosen the cap, boil ONCE for ten minutes to drive out oxygen, cool rapidly, and use that day. NEVER boil twice!",
    },
    {
      id: "mb7-t20",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Now check our GasPak anaerobic jar at forty-eight hours at thirty-five degrees Celsius! Remember, never open a standard jar before forty-eight hours unless you use a glove box, Biobag, or V P I roll tube! Suppose the methylene blue indicator strip is still bright BLUE inside the jar. What failed, and what is our next move?",
    },
    // ==================== CHAPTER 2 (10 turns) ====================
    {
      id: "mb7-t21",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "A blue methylene blue strip or pink resazurin strip screams oxygen leak or failed anaerobiosis! Inspect the jar for cracks or a dry rubber O-ring gasket, verify the gas-generating envelope activated, and suspect an inactivated palladium catalyst poisoned by moisture or hydrogen sulfide. Remember Michener catalyst rejuvenation: bake palladium pellets at one hundred sixty degrees Celsius for two hours and store with desiccant!",
    },
    {
      id: "mb7-t22",
      speaker: "Sam",
      chapterIndex: 2,
      text: "And when our jar strip IS properly colourless and colonies appear on anaerobic B B A, we MUST run an Aerotolerance Test before calling anything an obligate anaerobe! Walk us through setting up aerotolerance.",
    },
    {
      id: "mb7-t23",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Subculture each distinct colony onto two plates: an enriched anaerobic B B A incubated anaerobically and a chocolate or sheep blood agar plate incubated in five percent carbon dioxide. If it grows ONLY on the anaerobic plate, you have a true obligate anaerobe! Heavy anaerobic growth with slight carbon dioxide growth signals an aerotolerant anaerobe, while equal growth on both means a facultative anaerobe.",
    },
    {
      id: "mb7-t24",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Brilliant! Now let us walk through our Anaerobic Rogues Gallery, starting with the undisputed heavyweight champion of clinical anaerobic Gram-negative bacilli: the Bacteroides fragilis group! How do we nail B. fragilis on a Canadian Level Two bench?",
    },
    {
      id: "mb7-t25",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Bacteroides fragilis is a pale, pleomorphic, often bipolar Gram-negative rod causing abdominal sepsis, deep abscesses, and bacteremia. First, it grows luxuriantly on B B E agar in twenty percent bile and turns the medium black via esculin hydrolysis! Second, check the three special-potency identification disks: Kanamycin one thousand micrograms, Vancomycin five micrograms, and Colistin ten micrograms. Memorize this chant: B. fragilis is R, R, R!",
    },
    {
      id: "mb7-t26",
      speaker: "Sam",
      chapterIndex: 2,
      text: "B. fragilis is R, R, R: resistant to Kanamycin, Vancomycin, and Colistin, plus B B E black! Wait, remember those special-potency disks are ONLY for presumptive identification, NEVER for reporting patient therapy! And why is B. fragilis famous on the antibiotic stewardship front?",
    },
    {
      id: "mb7-t27",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Unlike most other anaerobes that stay penicillin-susceptible, almost all Bacteroides fragilis isolates produce potent beta-lactamase! You can verify beta-lactamase rapidly using a chromogenic nitrocefin disk that turns red. Clinically, metronidazole, carbapenems, or beta-lactamase inhibitor combinations like piperacillin-tazobactam remain the workhorse treatments for B. fragilis infections.",
    },
    {
      id: "mb7-t28",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Now compare B. fragilis against the other anaerobic Gram-negative rods in Michener Module Eight Unit Four: Prevotella, Porphyromonas, and Fusobacterium! How do bile, U V fluorescence, and the K, V, C disks split them apart?",
    },
    {
      id: "mb7-t29",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Prevotella and Porphyromonas are bile-inhibited, so zero growth on B B E, and many produce brown-black pigmented colonies with brick-red fluorescence under long-wave U V light on K V L B! Watch the cool exam quirk: Porphyromonas is a Gram-negative coccobacillus that is surprisingly Vancomycin SUSCEPTIBLE! Meanwhile, Fusobacterium species look like slender Gram-negative rods with pointed tapered ends, form speckled breadcrumb colonies, and test Kanamycin S, Vancomycin R, Colistin S!",
    },
    {
      id: "mb7-t30",
      speaker: "Sam",
      chapterIndex: 2,
      text: "What about anaerobic cocci? They are the second largest group isolated clinically! How do we separate Peptostreptococcus anaerobius from Peptostreptococcus asaccharolyticus and tiny Veillonella?",
    },
    // ==================== CHAPTER 3 (10 turns) ====================
    {
      id: "mb7-t31",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Easy three-step split! Tiny Gram-negative anaerobic cocci are Veillonella, though always verify with special-potency disks because Gram-positive cocci easily over-decolourize! For anaerobic Gram-positive cocci, run two simple Level Two tests: Peptostreptococcus anaerobius shows a classic twelve-to-eighteen millimetre inhibition zone around a sodium polyanethol sulfonate, or S P S, disk, while Peptostreptococcus asaccharolyticus is uniquely Spot Indole positive!",
    },
    {
      id: "mb7-t32",
      speaker: "Sam",
      chapterIndex: 3,
      text: "S P S sensitive equals Peptostreptococcus anaerobius! Now bring out the heavy-hitting spore-forming Gram-positive rods, starting with Clostridium perfringens! Picture a diabetic patient with crepitant gas gangrene and necrotic muscle tissue. What does our direct Gram stain and sheep blood agar reveal?",
    },
    {
      id: "mb7-t33",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Direct Gram stain reveals large, broad, rectangular boxcar-shaped Gram-positive rods, and here is the favourite exam trap: spores are RARELY seen in clinical tissue smears or routine agar! On anaerobic sheep blood agar, C. perfringens displays an unmistakable double zone of beta-hemolysis, also called target hemolysis: a sharp inner clear zone from theta-toxin surrounded by a wider fuzzy outer zone from alpha-toxin lecithinase!",
    },
    {
      id: "mb7-t34",
      speaker: "Sam",
      chapterIndex: 3,
      text: "And Michener Module Eight Unit Four gives us two awesome confirmatory tests for Clostridium perfringens: Egg Yolk Agar with Nagler inhibition, and the Reverse CAMP test! Break down both reactions so nobody mixes them up.",
    },
    {
      id: "mb7-t35",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "On Egg Yolk Agar, C. perfringens is lecithinase POSITIVE, forming an opaque white precipitate around the colony, and lipase NEGATIVE, meaning no iridescent pearly oil-slick sheen. In the Nagler test, we smear specific C. perfringens alpha-antitoxin on half the Egg Yolk plate and streak across both halves: the antitoxin completely neutralizes and inhibits the white opacity on its half! In Reverse CAMP, streak C. perfringens perpendicular to Group B Streptococcus to get a sharp arrowhead of synergistic hemolysis!",
    },
    {
      id: "mb7-t36",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Now let us spotlight a HUGE twenty twenty-six Canadian update: Clostridioides difficile, formerly Clostridium difficile! First, remember the taxonomy rename to Clostridioides difficile. Second, walk us through the twenty twenty-six Canadian AMMI two-step testing algorithm and strict stool rejection criteria!",
    },
    {
      id: "mb7-t37",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Every Canadian hospital bench enforces strict pre-analytical stewardship for C. difficile! ONLY test unformed watery or loose stools scoring Bristol Stool Scale five through seven that conform to the container! Reject formed stools immediately, NEVER perform a test-of-cure after treatment because shedding persists, and avoid routine testing in infants under one to two years who carry toxigenic strains asymptomatically!",
    },
    {
      id: "mb7-t38",
      speaker: "Sam",
      chapterIndex: 3,
      text: "And for the twenty twenty-six Canadian two-step algorithm: Step One runs a combined glutamate dehydrogenase, G D H, enzyme immunoassay plus a Toxin A and B enzyme immunoassay! If both are negative, report Negative. If both are positive, report active C. difficile infection! What happens when G D H is POSITIVE but Toxin A and B is NEGATIVE?",
    },
    {
      id: "mb7-t39",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Discordant G D H positive, Toxin negative automatically reflexes to Step Two: a nucleic acid amplification test, N A A T or P C R, targeting the tcdB toxin gene! Why not run stand-alone P C R on every stool? Because P C R alone detects asymptomatic colonized carriers and causes massive over-treatment! Pairing G D H and Toxin E I A with reflex N A A T maximizes sensitivity while flagging true toxin-mediated pseudomembranous colitis. Also note legacy C C F A agar yields yellow ground-glass colonies with a horse-stable odour.",
    },
    {
      id: "mb7-t40",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Before we shift to susceptibility testing, give us the lightning round on Clostridium tetani, Clostridium botulinum, Actinomyces israelii, and renamed Cutibacterium acnes!",
    },
    // ==================== CHAPTER 4 (10 turns) ====================
    {
      id: "mb7-t41",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Clostridium tetani has round terminal drumstick spores, swarms as a gossamer thin film on blood agar, and secretes tetanospasmin causing spastic lockjaw: prevent with toxoid active immunity, treat acutely with antitoxin passive immunity! Clostridium botulinum has oval subterminal spores and causes descending flaccid paralysis via preformed neurotoxin in poorly canned low-acid food: boil fifteen minutes to destroy toxin, autoclave at one hundred twenty-one degrees Celsius for fifteen minutes to kill spores, watch infant botulism from honey, and trigger an urgent P H A C public health alert! Actinomyces israelii forms non-acid-fast branching Gram-positive rods, yellow sulfur granules on draining-sinus gauze, and seven-day white molar-tooth colonies. And old Propionibacterium acnes is now Cutibacterium acnes, a catalase-positive skin contaminant in blood or C S F!",
    },
    {
      id: "mb7-t42",
      speaker: "Sam",
      chapterIndex: 4,
      text: "What a crisp synthesis! Now let us cross the lab to Part Two of Module Seven: C L S I M one hundred Antimicrobial Susceptibility Testing! Picture Kirby-Bauer disk diffusion like a precision rifle range where every single millimeter matters. Let us standardize the shooter first: the zero point five McFarland standard!",
    },
    {
      id: "mb7-t43",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "A zero point five McFarland turbidity standard equals approximately one point five times ten to the eight colony-forming units per millilitre, verified using a calibrated turbidimeter or Wickerham lined card! Inoculate the Mueller-Hinton plate within fifteen minutes of adjusting suspension density, and apply disks within fifteen minutes of swabbing. What happens if your inoculum is too heavy versus too light?",
    },
    {
      id: "mb7-t44",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Think of an army charging a castle moat! Too heavy an inoculum, greater than zero point five McFarland, overwhelms the diffusing antibiotic and produces falsely SMALL zones, causing FALSE RESISTANCE! Too light an inoculum gives the drug an unfair head start and produces falsely LARGE zones, causing dangerous FALSE SUSCEPTIBILITY!",
    },
    {
      id: "mb7-t45",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Exact same logic governs Mueller-Hinton agar depth, strictly four millimetres! If a plate is poured TOO THICK, over four millimetres, antibiotic diffuses downward into deep agar instead of sideways, leaving falsely SMALL zones and FALSE RESISTANCE! If a plate is TOO THIN, under four millimetres, drug spreads rapidly sideways, creating falsely LARGE zones and FALSE SUSCEPTIBILITY!",
    },
    {
      id: "mb7-t46",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Now nail the two chemical variables inside Mueller-Hinton agar: p H and divalent cations! Standard M H A p H must sit strictly between seven point two and seven point four. Why is incubating a routine Enterobacterales or Staphylococcus Kirby-Bauer plate inside a five percent carbon dioxide incubator a catastrophic rookie mistake?",
    },
    {
      id: "mb7-t47",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Carbon dioxide dissolves into the agar surface to form carbonic acid, dropping the p H below seven point two! Acidic p H cripples aminoglycosides and macrolides like erythromycin, causing falsely small zones and false resistance, while artificially boosting tetracyclines! Routine Kirby-Bauer plates MUST incubate in AMBIENT AIR at thirty-five degrees Celsius for sixteen to eighteen hours! Only fastidious bugs like Streptococcus pneumoniae or Streptococcus pyogenes use Mueller-Hinton with five percent sheep blood in carbon dioxide!",
    },
    {
      id: "mb7-t48",
      speaker: "Sam",
      chapterIndex: 4,
      text: "And what about calcium and magnesium divalent cations in Mueller-Hinton agar? When weekly Pseudomonas aeruginosa A T C C twenty-seven eight fifty-three quality control shows aminoglycoside zones shrinking below range, what is the prime suspect?",
    },
    {
      id: "mb7-t49",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "EXCESS calcium or magnesium cations! High divalent cations stabilize the outer membrane of Pseudomonas aeruginosa and block gentamicin or tobramycin entry, producing falsely small zones and FALSE RESISTANCE, whereas deficient cations produce falsely large zones and FALSE SUSCEPTIBILITY! Always remember our core C L S I Q C quartet: E. coli A T C C twenty-five nine twenty-two, S. aureus A T C C twenty-five nine twenty-three for disk diffusion and twenty-nine two thirteen for M I C broth dilution, and P. aeruginosa A T C C twenty-seven eight fifty-three!",
    },
    {
      id: "mb7-t50",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Let us connect Kirby-Bauer to quantitative M I C and M B C testing! Both Kirby-Bauer and gradient E-test strips create an antimicrobial gradient in agar, yet M I C reports the exact lowest drug concentration in Canadian S I milligrams per litre that completely inhibits visible growth! How does M I C relate to zone diameter, what is M B C, and when do clinicians desperately need an M I C?",
    },
    // ==================== CHAPTER 5 (10 turns) ====================
    {
      id: "mb7-t51",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "They move in opposite directions! The HIGHER the M I C, the SMALLER the zone of inhibition; the LOWER the M I C, the LARGER the zone! M B C, Minimum Bactericidal Concentration, is the lowest concentration achieving ninety-nine point nine percent bacterial kill on subculture. Quantitative M I C is vital for life-threatening deep infections like bacterial meningitis, infective endocarditis, osteomyelitis, and bacteremia. And remember: NEVER run standard Kirby-Bauer on obligate anaerobes because their slow variable growth invalidates zone breakpoints!",
    },
    {
      id: "mb7-t52",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Now spotlight our top resistance screens and twenty twenty-six C L S I M one hundred updates! First: thirty-microgram Cefoxitin disk is the gold-standard screen for mecA-mediated M R S A, outperforming oxacillin! Second: in the Inducible Clindamycin D-Zone test, fifteen-microgram erythromycin sits beside two-microgram clindamycin; flattening of the clindamycin zone into a capital D means report Clindamycin RESISTANT! Third: what are the three must-know twenty twenty-six C L S I M one hundred rules?",
    },
    {
      id: "mb7-t53",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "First, Susceptible-Dose Dependent, S D D, such as cefepime for Enterobacterales, tells clinicians the isolate CAN be treated ONLY using higher doses or extended infusions! Second, C L S I revised Enterobacterales and P. aeruginosa aminoglycoside and piperacillin-tazobactam breakpoints downward to stop clinical failures. Third, Colistin susceptibility MUST be tested by BROTH MICRODILUTION ONLY! Disk diffusion and E-test are invalid because giant cationic colistin molecules barely diffuse through agar, and C L S I removed the Susceptible category entirely so Colistin reports Intermediate or Resistant ONLY!",
    },
    {
      id: "mb7-t54",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Oh, that Colistin broth microdilution rule is pure CAMLPR gold! Also remember Kirby-Bauer reading rules: include the six-millimetre disk in your total zone diameter, put a maximum of six disks on a one hundred millimetre plate or twelve on a one fifty millimetre plate, ignore thin Proteus swarming veils, and read trimethoprim-sulfamethoxazole at eighty percent inhibition! Ready for our five-question rapid-fire oral drill, Maya? Hit me with Question One!",
    },
    {
      id: "mb7-t55",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Question One! A surgical nurse collects a deep abdominal abscess aspirate in a capped syringe, expels the air, and places it in the ward refrigerator at four degrees Celsius while waiting for courier pickup. Accept and culture, or intervene?",
    },
    {
      id: "mb7-t56",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Intervene immediately and notify the physician! Anaerobes must NEVER be refrigerated because oxygen dissolves more readily in cold liquid and cold directly kills fastidious anaerobes! Specimens belong at room temperature in an oxygen-free transport vial and delivered within twenty minutes! Hit me with Question Two!",
    },
    {
      id: "mb7-t57",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Question Two! An anaerobic wound culture grows a pale Gram-negative bacillus on B B E agar with jet-black esculin hydrolysis. Special-potency identification disks show zero zone around Kanamycin, Vancomycin, and Colistin. Name the organism, its beta-lactamase screen, and preferred empiric drug!",
    },
    {
      id: "mb7-t58",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Bacteroides fragilis group! B B E black in twenty percent bile plus R, R, R on K, V, C disks nails it! Screen beta-lactamase with a nitrocefin disk turning red, and treat with metronidazole rather than penicillin! Question Three and Question Four together, Maya!",
    },
    {
      id: "mb7-t59",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Question Three: A hospitalized patient with watery Bristol six diarrhea tests G D H positive and Toxin A and B negative by E I A. Next step under twenty twenty-six Canadian AMMI rules? And Question Four: On Kirby-Bauer Q C, your S. aureus A T C C twenty-five nine twenty-three zones are uniformly four millimetres TOO SMALL across every drug, and a student admits pouring six-millimetre-thick Mueller-Hinton plates. Cause and direction of error?",
    },
    {
      id: "mb7-t60",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Question Three: Reflex immediately to N A A T or P C R for the Clostridioides difficile tcdB gene, never test formed stools, and never run test-of-cure! Question Four: Thick six-millimetre agar above the four-millimetre standard slows sideways diffusion, creating falsely small zones and FALSE RESISTANCE! And for Question Five bonus: if someone asks for a Colistin Kirby-Bauer disk on carbapenem-resistant Klebsiella, say NO, C L S I mandates broth microdilution ONLY with Intermediate or Resistant breakpoints! What a module, Maya. See everyone in Module Eight!",
    },
  ],
  analogies: [
    {
      id: "mb7-a1",
      title:
        "The Oxygen-Free Vault: Anaerobic Specimen Rejection, Transport, Redox Potential & Primary Media",
      metaphorTitle:
        "Guarding the Oxygen-Free Vault: Reject Normal Flora, Never Chill the Airlock & Read the Redox Strip",
      everydayParallel:
        "Imagine obligate anaerobes as deep-sea divers living inside a sealed, oxygen-free submarine vault. Open the hatch to room air—or chill the water in a fridge where extra oxygen dissolves—and toxic oxygen sparks fry their circuits because they carry zero fire extinguishers (no catalase, peroxidase, or SOD)! Guarding the vault starts at the front door: reject specimens soaked in normal-flora air (sputum, throat swabs, voided urine, vaginal or superficial skin swabs) and accept ONLY sealed deep aspirates, tissue biopsies, sterile fluids, or suprapubic urine delivered at room temperature within 20 minutes. Inside the vault, serve a selective media buffet (PRAS BBA, black BBE, glowing KVLB, PEA/CNA, and Thioglycollate broth) and watch the methylene blue or resazurin oxygen alarm—if the strip turns blue or pink, the airlock leaked or the palladium catalyst failed!",
      labReality:
        "Obligate anaerobes lack superoxide dismutase (SOD), catalase, and peroxidase, suffering lethal oxidative damage at positive redox potentials (Eh > −100 mV inhibits most anaerobes; strict anaerobes require < −300 mV; healthy tissue = +150 mV vs. colon −250 mV vs. abscess −420 mV). REJECT throat/nasopharyngeal swabs, expectorated sputum, routine bronchial washings, voided/catheterized urine, vaginal/cervical swabs, superficial skin/ulcer swabs, and routine feces (contact submitting clinician before rejecting!). ACCEPT needle-syringe aspirates (air expelled!), surgical biopsies, sterile body fluids, blood cultures, transtracheal aspirates, and suprapubic urine. Deliver ≤20 min at ROOM TEMPERATURE in gassed-out N₂/CO₂ or PRAS vials—DO NOT REFRIGERATE (cold increases dissolved O₂ and kills sensitive anaerobes!). Direct Gram stain uses 1:5 diluted carbol fuchsin counterstain (better than safranin for pale anaerobic GNBs!) and methanol fixation. Primary plates: PRAS Brucella Blood Agar (BBA + Vitamin K, hemin, yeast extract, laked blood, L-cysteine), BBE (>20% bile + esculin → black B. fragilis), KVLB (Kanamycin + Vancomycin + Laked Blood → selects Bacteroides/Prevotella brick-red UV fluorescence), PEA/CNA (inhibits facultative GNBs, recovers GP anaerobes), paired with aerobic MAC + CO₂ SBA/CHOC and enriched Thioglycollate (0.05–0.1% agar prevents convection currents; resazurin E₀ = −42 mV [pink in O₂, colourless anaerobic] vs. methylene blue E₀ = −11 mV [blue in O₂, colourless anaerobic]; if oxidized pink band >1 cm or >1/3 down tube, loosen cap and boil ONCE for 10 min, cool, use same day—NEVER boil twice!). Incubate GasPak/evacuation-replacement jars (85% N₂, 10% H₂, 5% CO₂) at 35°C for 48 h before opening; rejuvenate poisoned palladium catalyst at 160°C × 2 h and store with desiccant. Always confirm anaerobes via Aerotolerance Test (CHOC/SBA in CO₂ vs. BBA anaerobic)!",
      svgType: "anaerobes-ast-clsi",
      keyTakeaways: [
        "Strict Specimen Rejection: REJECT throat/NP swabs, sputum, voided/catheterized urine, vaginal/cervical swabs, superficial skin swabs; ACCEPT deep aspirates (air expelled!), tissue biopsies, sterile fluids, blood, transtracheal & suprapubic urine!",
        "Transport & Cold Trap: Deliver ≤20 min in gassed-out O₂-free/PRAS vial at ROOM TEMPERATURE—NEVER refrigerate (cold dissolves more O₂ and kills sensitive anaerobes)! Direct Gram stain: 1:5 carbol fuchsin counterstain!",
        "Primary Media Buffet: PRAS BBA (Vit K + Hemin + Yeast Extract + L-cysteine), BBE (>20% bile + black esculin = B. fragilis), KVLB (selects Bacteroides/Prevotella brick-red UV), PEA/CNA (blocks facultative GNBs, recovers GP anaerobes), Enriched Thioglycollate & Cooked Meat broths!",
        "Redox Indicators & Boiling QA: Resazurin (E₀ −42 mV; pink/red in O₂ → colourless) preferred over Methylene Blue (E₀ −11 mV; blue in O₂ → colourless). Oxidized Thio band >1 cm (>1/3) → loosen cap & boil ONCE × 10 min (never twice!).",
        "Jar QA & Aerotolerance: Hold jars 48 h at 35°C before opening (unless Biobag/Glove Box/VPI); blue/pink jar strip = O₂ leak or dead palladium catalyst (rejuvenate 160°C × 2 h). Always subculture to CHOC in CO₂ vs. BBA anaerobic for Aerotolerance!",
      ],
      canadaUpdate2026: {
        title:
          "2026 Canadian Anaerobic Lab Modernization: MALDI-TOF MS, Cutibacterium acnes Rename & Pre-Analytical Rejection",
        legacyNote:
          "Older MI905 workflows relied heavily on slow 24–48 h PRAS biochemical panels, API 20A strips, and ether/chloroform gas-liquid chromatography (GLC), and classified skin flora diphtheroids as Propionibacterium acnes.",
        modernRule:
          "In 2026 Canadian hospital laboratories, MALDI-TOF MS rapidly identifies purified obligate anaerobes straight from anaerobic BBA colonies in minutes—replacing routine GLC—while strict LIS-enforced pre-analytical rejection prevents wasted workup of normal-flora swabs or refrigerated specimens. Note updated taxonomy: Propionibacterium acnes is now Cutibacterium acnes (and Clostridium difficile is Clostridioides difficile).",
      },
      sourceCitation:
        "Michener MI905 Module 2 Unit 3 (pp. 5–10) & Module 8 Units 1–3 (2023); ANAEROBIC_BACTERIA.pdf; CAMLPR SC-1, SC-4, PT-5, QA-2.",
    },
    {
      id: "mb7-a2",
      title:
        "The Anaerobic Rogues' Gallery: B. fragilis (R-R-R), C. perfringens, C. difficile (2026 2-Step), C. tetani/botulinum & Actinomyces",
      metaphorTitle:
        "Wanted Posters on the Anaerobic Wall: The R-R-R Outlaw, Double-Target Boxcar, Two-Key Stool Lock & Molar-Tooth Miner",
      everydayParallel:
        "Picture six notorious anaerobic wanted posters pinned above your Canadian bench. Poster 1 is Bacteroides fragilis—the 'R-R-R Outlaw' swimming in 20% black bile and shrugging off Kanamycin, Vancomycin, and Colistin ID disks! Poster 2 is Clostridium perfringens—a broad boxcar tank leaving a double-ring bull's-eye on blood agar that freezes dead when alpha-antitoxin hits half an Egg Yolk plate (Nagler)! Poster 3 is Clostridioides difficile—guarded by a 2026 Canadian Two-Key Lock (GDH + Toxin A/B EIA, turning the NAAT/PCR backup key ONLY on discordant GDH+/Toxin− watery Bristol 5–7 stools!). Poster 4 & 5 are the neurotoxin twins: C. tetani (drumstick spastic lockjaw) and C. botulinum (canned-food flaccid paralysis PHAC emergency!). Poster 6 is Actinomyces israelii—mining slow 7-day 'molar-tooth' colonies and yellow sulfur granules!",
      labReality:
        "Bacteroides fragilis group (#1 clinical anaerobic GNB, pale pleomorphic/bipolar): grows on BBE (>20% bile + black esculin), grows on KVLB, special-potency ID disks = Kanamycin 1000 µg R, Vancomycin 5 µg R, Colistin 10 µg R ('R-R-R'); β-lactamase positive (nitrocefin red → penicillin-R; treat w/ metronidazole/carbapenem). Prevotella/Porphyromonas: bile-negative, brick-red long-wave UV fluorescence & dark pigment on KVLB (Porphyromonas uniquely Vancomycin-S!). Fusobacterium: tapered/pointed GNBs, speckled/breadcrumb colonies, K-S / V-R / C-S. Peptostreptococcus anaerobius: anaerobic GPC uniquely SPS disk SENSITIVE (12–18 mm); P. asaccharolyticus = Spot Indole+; Veillonella = tiny anaerobic GNC. Clostridium perfringens: large boxcar GPBs (spores rarely seen in clinical tissue!), double-zone ('target') β-hemolysis on SBA (inner theta + outer alpha lecithinase), Egg Yolk Agar lecithinase(+) opaque white / lipase(−), Nagler antitoxin inhibition(+), Reverse CAMP(+) arrowhead with GBS! Clostridioides difficile (renamed from Clostridium difficile): pseudomembranous colitis; CCFA yellow ground-glass colonies + horse-stable odour + chartreuse UV; 2026 Canadian AMMI 2-Step Algorithm = GDH EIA + Toxin A/B EIA → reflex NAAT/PCR (tcdB) ONLY for discordant GDH+/Toxin−; STRICT Bristol 5–7 watery stool only, NEVER test-of-cure! C. tetani (round terminal drumstick spores, delicate swarming film; toxoid active vs. TIG passive immunity) & C. botulinum (oval subterminal spores; preformed toxin destroyed by boiling 15 min vs. spores autoclaved 121°C × 15 min; infant botulism from honey; PHAC alert!). Actinomyces israelii: branching non-acid-fast GPBs, yellow 'sulfur granules' in sinus gauze, 7-day white 'molar-tooth' colonies!",
      svgType: "culture-media-buffet",
      keyTakeaways: [
        "Bacteroides fragilis Group: #1 clinical anaerobic GNB; BBE BLACK (>20% bile + esculin); K 1000 µg R / V 5 µg R / C 10 µg R ('B. fragilis is R-R-R!'); nitrocefin β-lactamase+ → metronidazole!",
        "Other GNB & Anaerobic Cocci: Prevotella/Porphyromonas = brick-red UV on KVLB, bile(−) (Porphyromonas = Vanc-S!); Fusobacterium = pointed ends, K-S/V-R/C-S; Peptostreptococcus anaerobius = SPS disk SENSITIVE (12–18 mm)!",
        "Clostridium perfringens: Large boxcar GPBs (spores RARELY seen!), double-zone target β-hemolysis on SBA, Egg Yolk Agar Lecithinase(+)/Lipase(−), Nagler antitoxin inhibition(+), Reverse CAMP(+) arrowhead with GBS!",
        "Clostridioides difficile (2026 Canadian AMMI): GDH EIA + Toxin A/B EIA → reflex NAAT/PCR for discordant GDH+/Toxin−! ONLY watery Bristol 5–7 stools; REJECT formed stools; NEVER perform Test-of-Cure!",
        "C. tetani, C. botulinum & Actinomyces: C. tetani = terminal drumstick spores (toxoid active / TIG passive); C. botulinum = preformed toxin (boil 15 min) vs. spores (121°C × 15 min) [PHAC alert!]; Actinomyces israelii = non-acid-fast branching GPB, sulfur granules on gauze, 7-day molar-tooth colonies!",
      ],
      canadaUpdate2026: {
        title:
          "2026 Clostridioides difficile Taxonomy, AMMI Canada 2-Step GDH+Toxin/NAAT Algorithm & Strict Stool Stewardship",
        legacyNote:
          "Legacy texts named the organism Clostridium difficile, tested stools via single-target CCFA culture or toxin-only EIA (low sensitivity), or used stand-alone PCR (causing over-diagnosis of asymptomatic colonization).",
        modernRule:
          "Canadian laboratories report Clostridioides difficile using the AMMI Canada 2-step algorithm: simultaneous GDH EIA + Toxin A/B EIA with reflex NAAT/PCR (tcdB) ONLY for discordant GDH(+)/Toxin(−) specimens. Testing is strictly restricted to unformed liquid stools (Bristol Stool Scale 5–7), formed stools and repeat test-of-cure orders are rejected, and routine testing in infants <1–2 years is avoided!",
      },
      sourceCitation:
        "Michener MI905 Module 8 Unit 1 (pp. 9–17) & Unit 4 (pp. 7–21); AMMI Canada C. difficile Clinical Practice Guidelines; PHAC Botulism Reference Service; CAMLPR SC-4, PT-6, EI-1.",
    },
    {
      id: "mb7-a3",
      title:
        "The Precision Rifle Range: CLSI M100 Kirby-Bauer Standardization, MIC/MBC, QC Strains & 2026 Breakpoints",
      metaphorTitle:
        "Calibrating the AST Rifle Range: 0.5 McFarland Army, 4 mm Target Board, Air-Only Wind & 2026 Colistin Rule",
      everydayParallel:
        "Treat CLSI M100 Kirby-Bauer disk diffusion like an Olympic rifle range where changing ONE variable shifts every shot off target! Your bacterial 'army' MUST be strictly 0.5 McFarland (1.5 × 10⁸ CFU/mL)—too heavy an army overwhelms the drug (falsely small zones = False Resistance!), while too light an army folds too easily (falsely large zones = False Susceptible!). Your Mueller-Hinton target board MUST be exactly 4 mm thick (too thick >4 mm sinks the drug downward = False R; too thin <4 mm spreads drug wildly sideways = False S!) at pH 7.2–7.4 in ambient air at 35°C—never put routine plates in CO₂ because carbonic acid ruins aminoglycosides and macrolides! When stakes are highest (meningitis, endocarditis, or Colistin!), swap qualitative disks for quantitative MIC broth microdilution measured in Canadian SI mg/L!",
      labReality:
        "Kirby-Bauer Standardization (CLSI M02/M100): Direct colony suspension matched to 0.5 McFarland (1.5 × 10⁸ CFU/mL) by densitometer/Wickerham card; inoculate MHA within 15 min, place disks within 15 min (max 12 disks / 150 mm plate or 5–6 disks / 100 mm plate). MHA depth = 4 mm (>4 mm = False R; <4 mm = False S); pH = 7.2–7.4 (pH <7.2 degrades aminoglycosides/macrolides → False R, enhances tetracyclines); divalent cations Ca²⁺/Mg²⁺ (excess lowers P. aeruginosa aminoglycoside zones → False R; deficiency → False S); thymidine excess antagonizes TMP-SMX. Incubate routine isolates in AMBIENT AIR (NEVER CO₂!) at 35°C × 16–18 h (use MHA + 5% sheep blood in 5% CO₂ ONLY for fastidious streptococci; HTM for H. influenzae). Measure full diameter INCLUDING 6 mm disk; ignore thin Proteus swarming veil; read TMP-SMX at 80% inhibition. Quantitative MIC (Canadian SI mg/L = µg/mL) = lowest concentration inhibiting visible growth (broth microdilution or gradient E-test; inversely proportional to zone: higher MIC = smaller zone; required for meningitis, endocarditis, osteomyelitis, bacteremia). MBC = lowest concentration killing ≥99.9% (3-log₁₀) on subculture. Nitrocefin (Cefinase) disk turns red = β-lactamase+. CLSI QC strains: E. coli ATCC 25922, S. aureus ATCC 25923 (disk) / 29213 (MIC), P. aeruginosa ATCC 27853, E. coli ATCC 35218. Key resistance screens: MRSA = 30 µg Cefoxitin (≤21 mm → report all β-lactams R except ceftaroline); Inducible Clindamycin D-Zone (15 µg Erythromycin + 2 µg Clindamycin 15–26 mm apart → flattening into 'D' = report Clindamycin RESISTANT!); VRE = 6 mg/L vancomycin screen + MIC/PCR (vanA/vanB). Never run Kirby-Bauer on obligate anaerobes!",
      svgType: "anaerobes-ast-clsi",
      keyTakeaways: [
        "0.5 McFarland & 4 mm MHA Error Matrix: Heavy inoculum (>0.5 McF) OR thick agar (>4 mm) → Falsely SMALL zones (False R)! Light inoculum (<0.5 McF) OR thin agar (<4 mm) → Falsely LARGE zones (False S)!",
        "Atmosphere, pH & Cations: Routine MHA MUST incubate in AMBIENT AIR at 35°C (CO₂ forms carbonic acid → pH <7.2 → False R for aminoglycosides & macrolides!). Excess Ca²⁺/Mg²⁺ → False R for P. aeruginosa aminoglycosides!",
        "MIC, E-test, MBC & Reading Rules: Higher MIC (mg/L) = Smaller Kirby-Bauer zone! MIC required for meningitis/endocarditis; MBC = ≥99.9% kill; include 6 mm disk in zone; ignore Proteus swarming veil; read TMP-SMX at 80%; NEVER run Kirby-Bauer on obligate anaerobes!",
        "CLSI QC Strains & Resistance Screens: E. coli ATCC 25922, S. aureus ATCC 25923 (disk) / 29213 (MIC), P. aeruginosa ATCC 27853. MRSA = 30 µg Cefoxitin (≤21 mm); D-Zone flattening next to Erythromycin = report Clindamycin RESISTANT; Nitrocefin red = β-lactamase+!",
        "2026 CLSI M100 Breakpoints: SDD = Susceptible-Dose Dependent (higher dose/extended infusion, e.g., cefepime in Enterobacterales); revised P. aeruginosa/Enterobacterales aminoglycoside & pip-tazo breakpoints; Colistin = BROTH MICRODILUTION ONLY (I ≤2 mg/L, R ≥4 mg/L—NO 'S', NEVER disk diffusion!)",
      ],
      canadaUpdate2026: {
        title:
          "2024–2026 CLSI M100 SDD Category, Revised Aminoglycoside/Pip-Tazo Breakpoints & Colistin Broth Microdilution Mandate",
        legacyNote:
          "Older susceptibility guides treated breakpoints as binary S/I/R, used higher aminoglycoside and piperacillin-tazobactam breakpoints for Enterobacterales and P. aeruginosa, and allowed colistin disk diffusion or 'Susceptible' colistin reporting.",
        modernRule:
          "Modern CLSI M100 (2024–2026) adopted by Canadian laboratories enforces: (1) Susceptible-Dose Dependent (SDD) reporting (e.g., cefepime for Enterobacterales), signalling clinical efficacy ONLY with maximized/extended-infusion dosing; (2) tightened Enterobacterales and P. aeruginosa aminoglycoside & piperacillin-tazobactam breakpoints; and (3) Colistin/Polymyxin B testing by BROTH MICRODILUTION ONLY (disk diffusion and E-test are INVALID!), with NO 'Susceptible' category—only Intermediate (≤2 mg/L) or Resistant (≥4 mg/L)!",
      },
      sourceCitation:
        "CLSI M100 (2024–2026) & M02/M07 AST Performance Standards; Elsevier/Harr Clinical Laboratory Science Review (Microbiology AST); Michener MI905 Module 8 Unit 4 (p. 21); CAMLPR PT-39, EI-5, QA-2, QA-4.",
    },
  ],
  decisionTrees: [
    {
      id: "mb7-tree-1",
      title:
        "Anaerobic Specimen Rejection, Aerotolerance & Identification Tree",
      subtitle:
        "Stepwise MI905 & 2026 Canadian AMMI bench workflow covering specimen triage, GasPak QA, aerotolerance, BBE/KVLB/K-V-C disks, C. perfringens, C. difficile 2-step testing, and Actinomyces.",
      dacumCodes: ["SC-1", "SC-4", "PT-5", "PT-6", "EI-1", "QA-2"],
      startNodeId: "start",
      nodes: {
        start: {
          id: "start",
          prompt:
            "A clinical specimen arrives at the Canadian Microbiology accessioning bench with a request for anaerobic testing. Inspect the source, transport conditions, and clinical request:",
          analogyHint:
            "Guard the Oxygen-Free Vault door first! Check for normal-flora contamination, cold storage sabotage, or watery Bristol 5–7 stool for C. difficile.",
          options: [
            {
              label:
                "Deep surgical abdominal abscess aspirate (needle/syringe, air expelled, transferred into gassed-out PRAS vial at room temperature, delivered in 15 min) — foul odour on opening.",
              nextId: "anaerobe-culture",
              isBestPractice: true,
              feedback:
                "Gold-standard anaerobic specimen! Perform direct Gram stain (1:5 carbol fuchsin counterstain) and inoculate PRAS BBA, BBE, KVLB, PEA, Thioglycollate, plus aerobic MAC & CO₂ SBA.",
            },
            {
              label:
                "Expectorated sputum, voided midstream urine, vaginal swab, superficial skin ulcer swab, OR a deep abscess syringe refrigerated at 4°C for 4 hours.",
              nextId: "terminal-reject-specimen",
              isBestPractice: true,
              feedback:
                "Pre-analytical vault breach! Normal-flora sites cannot be interpreted anaerobically, and refrigeration dissolves toxic O₂ and kills sensitive anaerobes—contact the physician before rejecting!",
            },
            {
              label:
                "Unformed watery stool (Bristol Stool Scale 6, conforms to container) from a hospitalized patient with antibiotic-associated diarrhea requesting Clostridioides difficile testing.",
              nextId: "terminal-cdiff-algo",
              isBestPractice: true,
              feedback:
                "Acceptable Bristol 5–7 watery stool! Route immediately into the 2026 Canadian AMMI 2-step GDH + Toxin A/B EIA with reflex NAAT/PCR algorithm (never routine anaerobic wound culture!).",
            },
            {
              label:
                "Plate the expectorated sputum and voided urine onto BBE and KVLB anyway, and chill the deep abscess syringe at 4°C overnight until morning shift.",
              nextId: "start",
              isBestPractice: false,
              feedback:
                "DOUBLE PRE-ANALYTICAL TRAP! Normal oral/urogenital flora render sputum and voided urine useless for anaerobic culture, and refrigerating an abscess aspirate increases dissolved O₂ and kills obligate anaerobes! Choose the proper triage pathway.",
            },
          ],
        },
        "anaerobe-culture": {
          id: "anaerobe-culture",
          prompt:
            "After 48 hours of incubation at 35°C in a GasPak jar, you inspect the redox indicator strip and perform an Aerotolerance Test (subculture to CHOC in CO₂ vs. PRAS BBA anaerobic). What do you find?",
          analogyHint:
            "Check the Methylene Blue/Resazurin alarm FIRST! Colourless = anaerobic vault intact. Growth on BBA anaerobic ONLY = confirmed obligate anaerobe!",
          options: [
            {
              label:
                "Methylene blue strip is COLOURLESS (anaerobic OK); Aerotolerance = growth ONLY on anaerobic BBA (NO growth on CHOC in CO₂); Gram stain shows Gram-NEGATIVE bacilli.",
              nextId: "gnb-id",
              isBestPractice: true,
              feedback:
                "Confirmed obligate anaerobic Gram-negative bacillus! Proceed to BBE (20% bile), KVLB UV fluorescence, and special-potency K-V-C disks.",
            },
            {
              label:
                "Methylene blue strip is COLOURLESS (anaerobic OK); Aerotolerance = growth ONLY on anaerobic BBA (or slight CO₂ aerotolerant); Gram stain shows Gram-POSITIVE bacilli or cocci.",
              nextId: "gpb-gpc-id",
              isBestPractice: true,
              feedback:
                "Confirmed obligate/aerotolerant anaerobic Gram-positive isolate! Separate C. perfringens, Actinomyces israelii, and Peptostreptococcus anaerobius next.",
            },
            {
              label:
                "Methylene blue strip is BRIGHT BLUE (or resazurin PINK) at 48 hours, with NO anaerobic growth despite abundant mixed morphotypes on the direct Gram stain — report 'No Anaerobes Isolated' immediately.",
              nextId: "anaerobe-culture",
              isBestPractice: false,
              feedback:
                "ANAEROBIC JAR QA FAILURE TRAP! A blue methylene blue strip proves an O₂ leak (cracked jar/gasket) or poisoned palladium catalyst (must rejuvenate at 160°C × 2 h & store with desiccant)! NEVER report negative—subculture from Thioglycollate/Cooked Meat backup broth into a verified anaerobic jar!",
            },
          ],
        },
        "gnb-id": {
          id: "gnb-id",
          prompt:
            "Inspect your obligate anaerobic Gram-negative bacillus on BBE (20% bile + esculin), KVLB (long-wave UV lamp), and special-potency identification disks (Kanamycin 1000 µg, Vancomycin 5 µg, Colistin 10 µg):",
          analogyHint:
            "Remember the chant: 'B. fragilis is R-R-R' + BBE black! Compare against brick-red UV Prevotella/Porphyromonas and pointed K-S/V-R/C-S Fusobacterium!",
          options: [
            {
              label:
                "Pale pleomorphic/bipolar GNB; luxuriant growth on BBE with JET-BLACK esculin hydrolysis (>20% bile tolerant); K 1000 µg = R, V 5 µg = R, C 10 µg = R ('R-R-R').",
              nextId: "terminal-bfragilis",
              isBestPractice: true,
              feedback:
                "Textbook Bacteroides fragilis group—the #1 clinical anaerobic GNB! Check nitrocefin beta-lactamase!",
            },
            {
              label:
                "NO growth on BBE (bile inhibited); either (a) dark pigmented coccobacilli with BRICK-RED long-wave UV fluorescence on KVLB (Porphyromonas = Vanc-S!) OR (b) slender GNBs with pointed tapered ends, speckled colonies, K = S, V = R, C = S.",
              nextId: "terminal-prevotella-fuso",
              isBestPractice: true,
              feedback:
                "Clean Level II separation of Prevotella/Porphyromonas (brick-red UV) vs. Fusobacterium (pointed ends, K-S/V-R/C-S)!",
            },
            {
              label:
                "Report 'Resistant to Kanamycin, Vancomycin, and Colistin' on the patient's clinical AST report directly from the K-V-C identification disks.",
              nextId: "gnb-id",
              isBestPractice: false,
              feedback:
                "CRITICAL AST TRAP! Special-potency K 1000 µg, V 5 µg, and C 10 µg disks are strictly for presumptive IDENTIFICATION—NEVER report them as therapeutic antimicrobial susceptibility results!",
            },
          ],
        },
        "gpb-gpc-id": {
          id: "gpb-gpc-id",
          prompt:
            "Examine the Gram stain morphology, colony architecture, hemolysis, and rapid bench tests of your anaerobic Gram-positive isolate:",
          analogyHint:
            "Match each wanted poster: Boxcar double-zone + Nagler = C. perfringens; Molar-tooth/sulfur granules = Actinomyces; SPS-sensitive GPC = Peptostreptococcus anaerobius!",
          options: [
            {
              label:
                "Large broad 'boxcar' Gram-positive rods (spores NOT seen on direct smear), DOUBLE ZONE ('target') of beta-hemolysis on SBA, Egg Yolk Agar Lecithinase(+) opaque white / Lipase(−), Nagler antitoxin inhibition(+), Reverse CAMP(+) arrowhead with GBS.",
              nextId: "terminal-cperfringens",
              isBestPractice: true,
              feedback:
                "Unmistakable Clostridium perfringens! Call critical gas gangrene / bacteremia alert immediately!",
            },
            {
              label:
                "Either (a) branching filamentous NON-acid-fast Gram-positive rods from sinus-tract gauze with yellow 'sulfur granules' forming 7-day white 'molar-tooth' colonies OR (b) anaerobic Gram-positive cocci showing a 15 mm zone around an SPS disk.",
              nextId: "terminal-actino-pepto",
              isBestPractice: true,
              feedback:
                "Exact Level II confirmation of Actinomyces israelii (molar-tooth/sulfur granules) or Peptostreptococcus anaerobius (SPS-sensitive 12–18 mm)!",
            },
          ],
        },
        "terminal-reject-specimen": {
          id: "terminal-reject-specimen",
          prompt: "Anaerobic pre-analytical rejection workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "Reject Inappropriate or Refrigerated Anaerobic Specimen — Notify Clinician First!",
          outcomeAction:
            "Per Michener MI905 Module 8 Units 2–3, ALWAYS contact the submitting physician BEFORE discarding or rejecting an unacceptable specimen! Reject throat/NP swabs, expectorated sputum, routine bronchial washings, voided/catheterized urine, vaginal/cervical swabs, and superficial skin swabs for anaerobic culture (process aerobically only if appropriate) because abundant normal anaerobic flora confound interpretation. Educate collection staff: collect deep aspirates (air expelled!), biopsies, sterile fluids, or suprapubic urine, transport at ROOM TEMPERATURE in an O₂-free/PRAS vial within 20 minutes, and NEVER refrigerate (cold dissolves more O₂ and kills fastidious anaerobes)!",
          canadaRule:
            "Michener MI905 Module 8 Unit 2 (pp. 5–10) & Unit 3 (p. 5); CAMLPR SC-1, SC-4, SC-7.",
        },
        "terminal-cdiff-algo": {
          id: "terminal-cdiff-algo",
          prompt: "2026 Canadian AMMI Clostridioides difficile workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "Clostridioides difficile — 2026 Canadian AMMI 2-Step GDH + Toxin A/B EIA with Reflex NAAT/PCR",
          outcomeAction:
            "Accept ONLY unformed watery stools (Bristol Stool Scale 5–7, conforms to container); strictly REJECT formed stools and NEVER perform test-of-cure after treatment (and avoid routine testing in infants <1–2 years). Execute the 2026 Canadian 2-step algorithm: Step 1 = simultaneous GDH EIA + Toxin A/B EIA. If GDH(−)/Toxin(−) → Report Negative; if GDH(+)/Toxin(+) → Report Positive (active CDI, initiate Contact Precautions w/ soap-and-water hand hygiene & sporicidal disinfection!); if DISCORDANT GDH(+)/Toxin(−) → Reflex to Step 2 NAAT/PCR (tcdB gene) and report with clinical correlation guidance (distinguishes active CDI from asymptomatic colonization!).",
          canadaRule:
            "AMMI Canada Clostridioides difficile Guidelines & PHAC IPC Standards (2026 Taxonomy Update); CAMLPR SC-4, PT-10, EI-1.",
        },
        "terminal-bfragilis": {
          id: "terminal-bfragilis",
          prompt: "Bacteroides fragilis group identification workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "Bacteroides fragilis Group — BBE Black (>20% Bile+), K-R / V-R / C-R ('R-R-R') & Nitrocefin β-Lactamase",
          outcomeAction:
            "Confirm pure anaerobic culture (MALDI-TOF MS in modern Canadian labs or Level II BBE black + R-R-R special-potency ID disks). Screen beta-lactamase using a chromogenic nitrocefin (Cefinase) disk (turns red = positive; nearly all B. fragilis produce beta-lactamase and are penicillin-resistant!). Do NOT run Kirby-Bauer disk diffusion (invalid for anaerobes); for sterile-site/bacteremia/refractory infections requiring formal AST, refer for CLSI M11 agar/broth microdilution. Metronidazole, carbapenems, or piperacillin-tazobactam are reliable clinical agents.",
          canadaRule:
            "Michener MI905 Module 8 Unit 1 (p. 13) & Unit 4 (pp. 12–14, 21); CLSI M11 Anaerobic AST; CAMLPR PT-6, EI-1, EI-5.",
        },
        "terminal-prevotella-fuso": {
          id: "terminal-prevotella-fuso",
          prompt: "Bile-negative anaerobic GNB identification workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "Prevotella / Porphyromonas (Brick-Red UV, Bile−) vs. Fusobacterium (Pointed Ends, K-S/V-R/C-S)",
          outcomeAction:
            "Separate bile-negative anaerobic GNBs cleanly: (1) Prevotella & Porphyromonas grow as dark brown-black colonies with brick-red long-wave UV fluorescence on KVLB—distinguish by Vancomycin 5 µg disk (Prevotella = Vanc-R, grows on KVLB; Porphyromonas = uniquely Vanc-S and inhibited by KVLB vancomycin!). Screen Prevotella with nitrocefin (frequent β-lactamase producer). (2) Fusobacterium species (e.g., F. nucleatum breadcrumb colonies; F. necrophorum Lemierre syndrome) show classic pointed/tapered Gram-negative rods and test Kanamycin-S, Vancomycin-R, Colistin-S (contrast B. fragilis R-R-R!). Confirm species via MALDI-TOF MS.",
          canadaRule:
            "Michener MI905 Module 8 Unit 4 (pp. 12–14, Table 3); CAMLPR PT-6, EI-1.",
        },
        "terminal-cperfringens": {
          id: "terminal-cperfringens",
          prompt: "Clostridium perfringens identification & urgent escalation complete.",
          isTerminal: true,
          outcomeTitle:
            "Clostridium perfringens — Boxcar GPB, Double-Zone Hemolysis, Nagler(+) & Reverse CAMP(+)",
          outcomeAction:
            "Urgently telephone the clinician if isolated from deep tissue/wound (gas gangrene / myonecrosis—especially in diabetic or ischemic limbs!) or blood culture (massive intravascular hemolysis!). Confirm using Michener's classic 4-point triad: (1) Large broad boxcar GPBs (spores RARELY seen!), (2) Double-zone ('target') β-hemolysis on SBA (inner theta + outer alpha lecithinase), (3) Egg Yolk Agar Lecithinase(+)/Lipase(−) with specific alpha-antitoxin inhibition on the Nagler half-plate, and (4) Reverse CAMP(+) arrowhead hemolysis perpendicular to Group B Streptococcus (S. agalactiae)!",
          canadaRule:
            "Michener MI905 Module 8 Unit 1 (p. 11) & Unit 4 (pp. 16–18, Table 4); CAMLPR PT-6, EI-1, EI-2.",
        },
        "terminal-actino-pepto": {
          id: "terminal-actino-pepto",
          prompt: "Anaerobic non-spore GPB / GPC identification workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "Actinomyces israelii (Sulfur Granules / Molar-Tooth) vs. Peptostreptococcus anaerobius (SPS-S)",
          outcomeAction:
            "For Actinomyces israelii: inspect sinus-tract gauze for pinpoint yellow 'sulfur granules', crush between slides (radiating branching non-acid-fast Gram-positive filaments with clubs—distinguishing it from aerobic partially acid-fast Nocardia!), and hold anaerobic enriched plates ≥7–14 days for heaped white 'molar-tooth' colonies. For anaerobic Gram-positive cocci: SPS disk zone 12–18 mm = Peptostreptococcus anaerobius; Spot Indole(+) blue = P. asaccharolyticus. Contrast with skin contaminant Cutibacterium acnes (formerly Propionibacterium acnes—catalase+, indole+, diphtheroid GPBs in single blood/CSF sets!).",
          canadaRule:
            "Michener MI905 Module 8 Unit 1 (p. 12) & Unit 4 (pp. 15, 18); 2026 Cutibacterium acnes Taxonomy; CAMLPR PT-6, EI-1.",
        },
      },
    },
    {
      id: "mb7-tree-2",
      title:
        "CLSI M100 AST QC Failure & Resistance Interpretation Troubleshooting Tree",
      subtitle:
        "Systematic Canadian bench troubleshooting for Kirby-Bauer QC shifts (0.5 McFarland, 4 mm MHA, pH/CO₂, Ca²⁺/Mg²⁺), MRSA Cefoxitin, D-zone, VRE, SDD, and 2026 Colistin BMD rules.",
      dacumCodes: ["PT-39", "EI-5", "EI-6", "QA-1", "QA-2", "QA-4"],
      startNodeId: "start",
      nodes: {
        start: {
          id: "start",
          prompt:
            "Select the Antimicrobial Susceptibility Testing (AST) challenge occurring on your Canadian Microbiology bench today:",
          analogyHint:
            "Determine whether you are troubleshooting a CLSI ATCC Quality Control shift, interpreting a Gram-positive resistance screen (MRSA/D-zone/VRE), or applying 2026 CLSI M100 Gram-negative rules!",
          options: [
            {
              label:
                "Weekly CLSI Kirby-Bauer QC Failure: Reference strains (S. aureus ATCC 25923, E. coli ATCC 25922, or P. aeruginosa ATCC 27853) fall outside acceptable mm zone ranges.",
              nextId: "qc-troubleshoot",
              isBestPractice: true,
              feedback:
                "STOP and hold patient AST reports until QC root cause is identified and corrected! Check direction of shift (False R vs. False S) and affected drug classes.",
            },
            {
              label:
                "Gram-Positive Resistance Screen: Staphylococcus aureus showing reduced Cefoxitin zone or Erythromycin-R/Clindamycin-S phenotype, OR Enterococcus faecium growing on 6 mg/L vancomycin screen agar.",
              nextId: "gpc-resistance",
              isBestPractice: true,
              feedback:
                "Apply CLSI M100 Cefoxitin MRSA, Inducible Clindamycin D-Zone, and VRE confirmation criteria!",
            },
            {
              label:
                "2026 CLSI M100 Gram-Negative & Reading Challenges: Physician requests Colistin Kirby-Bauer disk on carbapenem-resistant Klebsiella, Enterobacterales Cefepime reads SDD, OR Proteus swarms across the MHA zone.",
              nextId: "clsi-2026-rules",
              isBestPractice: true,
              feedback:
                "Navigate modern 2026 CLSI M100 breakpoints (Colistin BMD mandate, SDD dosing) and Kirby-Bauer reading rules!",
            },
          ],
        },
        "qc-troubleshoot": {
          id: "qc-troubleshoot",
          prompt:
            "Examine the pattern of your out-of-range Kirby-Bauer QC results across your ATCC strains and drug panels. Which failure signature appears?",
          analogyHint:
            "Falsely SMALL zones = False R (heavy inoculum, thick >4 mm MHA, expired disks, acidic pH/CO₂, excess Ca²⁺/Mg²⁺). Falsely LARGE zones = False S (light inoculum, thin <4 mm MHA, low Ca²⁺/Mg²⁺)!",
          options: [
            {
              label:
                "Zones are TOO SMALL (below lower QC limit → False R): either uniformly across all drugs (heavy >0.5 McFarland inoculum OR thick >4 mm MHA), only for 2–3 drugs (expired/moisture-damaged disks), only for macrolides/aminoglycosides (incubated in 5% CO₂ → low pH!), OR only P. aeruginosa ATCC 27853 aminoglycosides (excess Ca²⁺/Mg²⁺).",
              nextId: "terminal-qc-false-r",
              isBestPractice: true,
              feedback:
                "Systematic False-Resistance shift diagnosed! Isolate the exact variable (inoculum, 4 mm depth, disk potency, ambient air vs. CO₂, or cation content) and repeat QC.",
            },
            {
              label:
                "Zones are TOO LARGE (above upper QC limit → False S): uniformly across all drugs (light <0.5 McFarland inoculum OR thin <4 mm MHA) OR specifically enlarged P. aeruginosa ATCC 27853 aminoglycoside zones (deficient Ca²⁺/Mg²⁺).",
              nextId: "terminal-qc-false-s",
              isBestPractice: true,
              feedback:
                "Dangerous False-Susceptible shift diagnosed! Re-standardize 0.5 McFarland by turbidimeter and verify 4 mm MHA depth and cation balance before releasing any patient AST!",
            },
            {
              label:
                "Release today's patient susceptibility reports anyway because only 3 of the 12 disks on the S. aureus ATCC 25923 QC plate fell 4 mm below range.",
              nextId: "qc-troubleshoot",
              isBestPractice: false,
              feedback:
                "MAJOR QA VIOLATION TRAP! Three disks falling below QC range strongly signals deteriorated/outdated disks (lost potency from improper freezer/desiccant storage) or an analytical error—patient results for out-of-control agents MUST be held, investigated, and repeated after corrective action!",
            },
          ],
        },
        "gpc-resistance": {
          id: "gpc-resistance",
          prompt:
            "Inspect the specific Gram-positive resistance screen reactions on your Mueller-Hinton plate:",
          analogyHint:
            "Cefoxitin 30 µg ≤21 mm = MRSA; flattened clindamycin zone next to erythromycin = D-Zone Positive (report Clindamycin R!); 6 mg/L vancomycin screen = VRE!",
          options: [
            {
              label:
                "Staphylococcus aureus isolate tested with a 30 µg CEFOXITIN disk shows a zone diameter of 17 mm (≤21 mm; measured including the 6 mm disk).",
              nextId: "terminal-mrsa-cefoxitin",
              isBestPractice: true,
              feedback:
                "Confirmed mecA/mecC-mediated MRSA! Cefoxitin is a far stronger inducer of PBP2a than oxacillin.",
            },
            {
              label:
                "Staphylococcus aureus is Erythromycin-RESISTANT and Clindamycin-SUSCEPTIBLE; on double-disk diffusion (15 µg Erythromycin + 2 µg Clindamycin 15–26 mm apart), the clindamycin zone FLATTENS into a capital 'D' adjacent to erythromycin — OR Enterococcus faecium grows on 6 mg/L vancomycin screen agar (MIC ≥32 mg/L).",
              nextId: "terminal-dzone-vre",
              isBestPractice: true,
              feedback:
                "Inducible erm clindamycin resistance (D-Zone Positive → report Clindamycin RESISTANT!) or VRE (vanA/vanB) detected!",
            },
            {
              label:
                "On a positive D-zone test (flattened clindamycin zone adjacent to erythromycin), report Clindamycin as SUSCEPTIBLE because the measured diameter on the opposite side is 24 mm.",
              nextId: "gpc-resistance",
              isBestPractice: false,
              feedback:
                "CLASSIC CAMLPR EXAM TRAP! Any flattening (D-shape) of the clindamycin zone next to erythromycin proves inducible MLSB (erm) resistance—CLSI M100 mandates reporting the isolate as CLINDAMYCIN RESISTANT to prevent clinical treatment failure!",
            },
          ],
        },
        "clsi-2026-rules": {
          id: "clsi-2026-rules",
          prompt:
            "Select the 2026 CLSI M100 Gram-negative AST or reading-rule scenario confronting your bench:",
          analogyHint:
            "Colistin = Broth Microdilution ONLY (never disk/E-test, I or R only!); SDD = higher-dose/extended infusion; ignore thin Proteus swarming veil!",
          options: [
            {
              label:
                "ICU physician requests Colistin susceptibility on a pan-resistant Klebsiella pneumoniae; a colleague suggests placing a 10 µg Colistin Kirby-Bauer disk or E-test strip on MHA.",
              nextId: "terminal-colistin-bmd",
              isBestPractice: true,
              feedback:
                "STOP the Colistin disk/E-test! Giant cationic polymyxins diffuse poorly in agar—CLSI M100 mandates Broth Microdilution ONLY with I/R breakpoints!",
            },
            {
              label:
                "Enterobacterales blood isolate yields Cefepime MIC = 4 mg/L (Susceptible-Dose Dependent, SDD), OR Proteus mirabilis forms a thin swarming veil inside a crisp 24 mm meropenem inhibition zone, OR clinician asks why meningitis needs an MIC.",
              nextId: "terminal-sdd-swarming",
              isBestPractice: true,
              feedback:
                "Correctly applies 2026 CLSI SDD dosing interpretation, Proteus swarming reading rules, and quantitative MIC clinical indications!",
            },
          ],
        },
        "terminal-qc-false-r": {
          id: "terminal-qc-false-r",
          prompt: "False-Resistance Kirby-Bauer QC troubleshooting complete.",
          isTerminal: true,
          outcomeTitle:
            "Systematic False-Resistance QC Shift — Correct Inoculum, 4 mm MHA, Disks, Ambient Air or Cations",
          outcomeAction:
            "Hold patient AST reports for affected drugs and systematically pinpoint the cause of falsely SMALL zones: (1) All drugs too small → inoculum >0.5 McFarland (re-verify 1.5 × 10⁸ CFU/mL on calibrated densitometer) OR MHA poured >4 mm thick; (2) Only 2–3 drugs too small → expired or moisture-degraded antibiotic disks (check storage at −20°C / 4°C working stock with active desiccant!); (3) Macrolides & aminoglycosides too small → plate mistakenly incubated in 5% CO₂ (acidic pH <7.2 destroys activity—incubate routine MHA in AMBIENT AIR at 35°C × 16–18 h!); (4) Only P. aeruginosa ATCC 27853 aminoglycosides too small → EXCESS Ca²⁺/Mg²⁺ in MHA lot! Document corrective action and re-pass QC before releasing patient results.",
          canadaRule:
            "CLSI M02/M100 QC Troubleshooting Tables; Elsevier/Harr AST QC; CAMLPR PT-39, QA-2, QA-4.",
        },
        "terminal-qc-false-s": {
          id: "terminal-qc-false-s",
          prompt: "False-Susceptible Kirby-Bauer QC troubleshooting complete.",
          isTerminal: true,
          outcomeTitle:
            "Systematic False-Susceptible QC Shift — Correct Light Inoculum, Thin <4 mm MHA or Low Cations",
          outcomeAction:
            "NEVER release patient AST when QC zones exceed the upper limit—False Susceptibility can result in fatal clinical treatment failure! Investigate: (1) All zones too large → inoculum TOO LIGHT (<0.5 McFarland; vortex standard, verify on densitometer, inoculate within 15 min) OR MHA poured TOO THIN (<4 mm depth causes excessive lateral drug spread); (2) P. aeruginosa ATCC 27853 aminoglycoside zones too large → DEFICIENT Ca²⁺/Mg²⁺ cations in MHA lot; (3) Tetracycline/methicillin zones too large → acidic MHA pH (<7.2). Replace faulty lot/inoculum, re-verify QC within range, and document in QA log.",
          canadaRule:
            "CLSI M02/M100 QC Troubleshooting Tables; CAMLPR PT-39, QA-2, QA-4.",
        },
        "terminal-mrsa-cefoxitin": {
          id: "terminal-mrsa-cefoxitin",
          prompt: "MRSA Cefoxitin confirmation & reporting complete.",
          isTerminal: true,
          outcomeTitle:
            "MRSA Confirmed (30 µg Cefoxitin ≤21 mm) — Report All β-Lactams Resistant & Alert IPC",
          outcomeAction:
            "A 30 µg Cefoxitin zone ≤21 mm (including the 6 mm disk) confirms mecA/mecC-mediated methicillin-resistant Staphylococcus aureus (PBP2a production; superior to oxacillin disk diffusion for detecting heteroresistant MRSA!). Report oxacillin/cloxacillin, cefazolin, and ALL β-lactams RESISTANT (except anti-MRSA ceftaroline if specifically tested), regardless of individual in vitro zones! Evaluate vancomycin MIC (remember disk diffusion is INVALID for vancomycin in S. aureus—use MIC broth microdilution or E-test!), linezolid, daptomycin, and doxycycline/TMP-SMX, and notify Canadian hospital IPC for Contact Precautions.",
          canadaRule:
            "CLSI M100 Staphylococcus Table 2C (Cefoxitin Screen); Canadian IPC MRSA Standards; CAMLPR PT-39, EI-5.",
        },
        "terminal-dzone-vre": {
          id: "terminal-dzone-vre",
          prompt: "D-Zone clindamycin & VRE confirmation complete.",
          isTerminal: true,
          outcomeTitle:
            "Inducible Clindamycin Resistance (D-Zone Positive → Report R!) & VRE Confirmation",
          outcomeAction:
            "For a positive D-zone test (flattening of the 2 µg clindamycin zone adjacent to the 15 µg erythromycin disk), CLSI M100 mandates reporting the isolate as CLINDAMYCIN RESISTANT (inducible erm methylase causes treatment failure on clindamycin therapy; a comment may note clindamycin may still be effective in minor non-severe skin infections if institutional policy permits, but the categorical report MUST be R!). For Enterococcus growing on 6 mg/L vancomycin screen agar (≥1 colony = screen positive), confirm vancomycin MIC (≥32 mg/L = Resistant), distinguish intrinsic low-level vanC (E. gallinarum/E. casseliflavus, motile) from acquired vanA/vanB VRE (E. faecium/E. faecalis), and notify Canadian hospital IPC!",
          canadaRule:
            "CLSI M100 D-Zone & VRE Screening Standards; Micro 100 Q&A; CAMLPR PT-39, EI-5.",
        },
        "terminal-colistin-bmd": {
          id: "terminal-colistin-bmd",
          prompt: "2026 CLSI M100 Colistin AST stewardship complete.",
          isTerminal: true,
          outcomeTitle:
            "2026 CLSI M100 Mandate: Colistin Broth Microdilution ONLY — Intermediate (≤2 mg/L) or Resistant (≥4 mg/L)",
          outcomeAction:
            "Refuse Colistin or Polymyxin B Kirby-Bauer disk diffusion AND gradient E-test strips! Large positively charged polymyxin molecules bind agar polymers and diffuse poorly, producing unacceptably high very major errors (false susceptibility!). Per 2024–2026 CLSI M100, ONLY reference Broth Microdilution (BMD) [or CLSI-validated Colistin Broth Disk Elution / Agar Test] is acceptable—refer to provincial PHL/reference lab if BMD is unavailable in-house! Critically, CLSI eliminated the 'Susceptible' category for Colistin completely due to limited clinical efficacy and nephrotoxicity: report ONLY Intermediate (≤2 mg/L) or Resistant (≥4 mg/L)!",
          canadaRule:
            "CLSI M100 (2024–2026) Colistin/Polymyxin B Guidelines (Enterobacterales, P. aeruginosa, Acinetobacter); CAMLPR PT-39, EI-5.",
        },
        "terminal-sdd-swarming": {
          id: "terminal-sdd-swarming",
          prompt: "2026 CLSI SDD, reading rules & quantitative MIC review complete.",
          isTerminal: true,
          outcomeTitle:
            "CLSI M100 SDD Interpretation, Proteus Swarming Rule & Quantitative MIC Indications",
          outcomeAction:
            "(1) Susceptible-Dose Dependent (SDD) — e.g., Enterobacterales cefepime MIC 4–8 mg/L — tells clinicians the drug is clinically effective ONLY when maximized higher doses or extended infusions are administered (NOT standard low dosing!); also apply 2024–2026 revised Enterobacterales/P. aeruginosa aminoglycoside & piperacillin-tazobactam breakpoints. (2) Kirby-Bauer Reading Rules: ALWAYS measure total diameter INCLUDING the 6 mm disk; IGNORE the thin translucent swarming veil of Proteus inside an obvious clear zone of inhibition; read TMP-SMX at 80% inhibition (ignore faint inner haze). (3) Quantitative MIC (mg/L) is superior to qualitative S/I/R for serious deep infections (meningitis, endocarditis, osteomyelitis, bacteremia) where achievable CSF/serum drug levels matter—and remember, NEVER run Kirby-Bauer on obligate anaerobes!",
          canadaRule:
            "CLSI M100 (2024–2026) SDD & Reading Rules; Elsevier/Harr AST Review; CAMLPR PT-39, EI-5, EI-6.",
        },
      },
    },
  ],
  cheatSheet: [
    {
      category: "Anaerobic Specimen Rejection & Transport (≤20 min, NO Cold!)",
      rule: "REJECT normal-flora/air-exposed sources: throat/NP swabs, expectorated sputum, routine bronchial washings, voided/catheterized urine, vaginal/cervical swabs, superficial skin/ulcer swabs, routine stool (notify physician before rejecting!). ACCEPT ONLY deep aspirates (needle/syringe, air expelled!), tissue biopsies, sterile body fluids, blood, transtracheal aspirates, and suprapubic bladder puncture. Transport in gassed-out N₂/CO₂ or PRAS vial at ROOM TEMPERATURE within ≤20 min!",
      siValue: "Delivery ≤20 min | Hold @ 20–25°C (NEVER 4°C!) | Direct Gram: 1:5 Carbol Fuchsin",
      examTrap:
        "NEVER refrigerate anaerobic specimens! Cold liquids dissolve MORE toxic molecular O₂ and directly kill sensitive obligate anaerobes! Avoid ordinary dry swabs (drying + O₂ + low volume).",
    },
    {
      category: "Anaerobic Media, Redox Potential (Eh), Indicators & Jar QA",
      rule: "Obligate anaerobes lack SOD, catalase & peroxidase (inhibited Eh > −100 mV; abscess = −420 mV). Primary set: PRAS Brucella Blood Agar (Vit K, hemin, yeast extract, laked blood, L-cysteine), BBE (>20% bile + esculin), KVLB (Kanamycin + Vancomycin + Laked Blood), PEA/CNA (GP anaerobes), Enriched Thioglycollate (0.05–0.1% agar stops convection currents), plus aerobic MAC & CO₂ SBA/CHOC. Incubate 35°C × 48 h before opening jars (85% N₂, 10% H₂, 5% CO₂). Run Aerotolerance Test (CHOC in CO₂ vs. BBA anaerobic) on every suspect colony!",
      siValue: "Resazurin E₀ = −42 mV (Pink→Clear) | Methylene Blue E₀ = −11 mV (Blue→Clear)",
      examTrap:
        "Oxidized pink band in Thioglycollate >1 cm (>1/3 tube)? Loosen cap & boil ONCE × 10 min, cool rapidly, use same day—NEVER boil twice! Blue GasPak strip = O₂ leak or dead palladium catalyst (rejuvenate 160°C × 2 h)!",
    },
    {
      category: "Anaerobic GNB ID Matrix: BBE, KVLB UV & K-V-C Disks ('R-R-R')",
      rule: "Bacteroides fragilis group (#1 clinical anaerobic GNB, pale pleomorphic/bipolar): BBE JET-BLACK (>20% bile+), KVLB growth, special-potency disks Kanamycin 1000 µg = R, Vancomycin 5 µg = R, Colistin 10 µg = R ('R-R-R!'), nitrocefin β-lactamase+ → metronidazole! Prevotella & Porphyromonas: BBE(−), dark pigment & BRICK-RED long-wave UV fluorescence on KVLB (Porphyromonas = uniquely Vanc-S!). Fusobacterium: pointed/tapered GNBs, breadcrumb colonies, K-S / V-R / C-S!",
      siValue: "B. fragilis: BBE(+) >20% Bile | K 1000 µg R • V 5 µg R • C 10 µg R",
      examTrap:
        "Special-potency K-V-C disks are strictly for presumptive IDENTIFICATION—NEVER report them as therapeutic AST! And Porphyromonas is a Gram-negative rod that tests Vancomycin SUSCEPTIBLE!",
    },
    {
      category: "Clostridium spp.: C. perfringens, C. tetani & C. botulinum",
      rule: "C. perfringens (gas gangrene, reheated-meat enterotoxin): large broad 'boxcar' GPBs (spores RARELY seen!), DOUBLE ZONE ('target') β-hemolysis on SBA (inner theta + outer alpha lecithinase), Egg Yolk Agar Lecithinase(+)/Lipase(−), Nagler alpha-antitoxin inhibition(+), Reverse CAMP(+) arrowhead with GBS! C. tetani: round terminal 'drumstick' spores, delicate swarming film, spastic lockjaw (toxoid active / TIG passive). C. botulinum: oval subterminal spores, flaccid paralysis via preformed neurotoxin (boil 15 min) vs. spores (autoclave 121°C × 15 min); infant botulism from honey → PHAC emergency!",
      siValue: "Botulinum Toxin Inactivation: Boil 15 min | Spore Kill: 121°C × 15 min",
      examTrap:
        "Do NOT expect spores on a direct Gram stain of C. perfringens gas gangrene—boxcar GPBs WITHOUT visible spores + double-zone hemolysis + Nagler(+) is the classic exam combo!",
    },
    {
      category: "Clostridioides difficile — 2026 Canadian AMMI 2-Step Algorithm",
      rule: "Renamed from Clostridium difficile! Causes antibiotic-associated pseudomembranous colitis (Toxins A & B; legacy CCFA agar = yellow ground-glass colonies, horse-stable odour, chartreuse UV). 2026 Canadian AMMI 2-Step Algorithm: Step 1 = GDH EIA + Toxin A/B EIA simultaneously → GDH−/Toxin− = Negative; GDH+/Toxin+ = Active CDI Positive; DISCORDANT GDH+/Toxin− → Step 2 Reflex NAAT/PCR (tcdB gene) with clinical correlation!",
      siValue: "Accept ONLY Bristol Stool Scale 5–7 (Watery/Liquid) | 0% Test-of-Cure",
      examTrap:
        "REJECT formed stools, NEVER perform Test-of-Cure after therapy, avoid routine testing in infants <1–2 yr, and NEVER rely on stand-alone PCR without clinical/toxin triage (over-diagnoses asymptomatic carriers)!",
      is2026Update: true,
    },
    {
      category: "Non-Spore GPBs & Anaerobic Cocci: Actinomyces, Cutibacterium & Peptostreptococcus",
      rule: "Actinomyces israelii: branching filamentous NON-acid-fast GPBs (unlike aerobic partially acid-fast Nocardia!), cervicofacial/thoracic/abdominal draining sinuses—submit sinus GAUZE for pinpoint yellow 'sulfur granules'—slow 7-day heaped white 'molar-tooth' colonies! Cutibacterium acnes (formerly Propionibacterium acnes): catalase+, indole+ pleomorphic diphtheroid GPBs (skin normal flora contaminating single blood/CSF cultures!). Peptostreptococcus anaerobius: anaerobic GPC uniquely SPS disk SENSITIVE (12–18 mm); P. asaccharolyticus = Spot Indole+; Veillonella = tiny anaerobic GNC!",
      siValue: "P. anaerobius SPS Zone: 12–18 mm | Actinomyces Molar-Tooth: ~7 Days",
      examTrap:
        "2026 Taxonomy: Propionibacterium acnes → Cutibacterium acnes! Anaerobic Gram-positive cocci easily over-decolourize and mimic Gram-negative Veillonella—verify with Vancomycin/special-potency disks!",
      is2026Update: true,
    },
    {
      category: "CLSI M100 Kirby-Bauer Standardization: 0.5 McFarland, 4 mm MHA & CO₂ Trap",
      rule: "Inoculum = 0.5 McFarland (1.5 × 10⁸ CFU/mL; turbidimeter/Wickerham card; plate ≤15 min, disks ≤15 min). MHA depth = 4 mm, pH 7.2–7.4, controlled Ca²⁺/Mg²⁺ & low thymidine. Max 12 disks / 150 mm plate (5–6 / 100 mm). Incubate routine Enterobacterales, Staph & Pseudomonas in AMBIENT AIR (NEVER CO₂!) at 35°C × 16–18 h (MHA + 5% sheep blood + CO₂ ONLY for fastidious streptococci!). Measure full zone INCLUDING 6 mm disk; ignore thin Proteus swarming veil; read TMP-SMX at 80%!",
      siValue: "0.5 McFarland = 1.5 × 10⁸ CFU/mL | MHA Depth = 4 mm | pH 7.2–7.4 | 35°C Air",
      examTrap:
        "Heavy inoculum OR thick MHA (>4 mm) OR CO₂ incubation (acidic pH→ruins aminoglycosides/macrolides!) OR high Ca²⁺/Mg²⁺ (P. aeruginosa) = FALSE RESISTANCE! Light inoculum OR thin MHA (<4 mm) = FALSE SUSCEPTIBLE!",
    },
    {
      category: "MIC/MBC, ATCC QC Strains, MRSA Cefoxitin, D-Zone & 2026 CLSI M100 Updates",
      rule: "MIC (mg/L) = lowest concentration inhibiting visible growth (higher MIC = smaller disk zone; essential for meningitis/endocarditis/bacteremia; NEVER run Kirby-Bauer on obligate anaerobes!). MBC = ≥99.9% kill. Nitrocefin red = β-lactamase+. QC Strains: E. coli ATCC 25922, S. aureus ATCC 25923 (disk) / 29213 (MIC), P. aeruginosa ATCC 27853. MRSA = 30 µg Cefoxitin (≤21 mm); D-Zone flattening next to Erythromycin = report Clindamycin RESISTANT; VRE = 6 mg/L vancomycin screen. 2026 CLSI: SDD (higher-dose/extended-infusion cefepime), revised aminoglycoside/pip-tazo breakpoints, Colistin BROTH MICRODILUTION ONLY (I ≤2 mg/L, R ≥4 mg/L—NO 'S'!)",
      siValue: "Cefoxitin MRSA ≤21 mm | Colistin BMD ONLY: I ≤2 mg/L, R ≥4 mg/L (No 'S')",
      examTrap:
        "NEVER run Colistin Kirby-Bauer disk diffusion or E-test (huge cationic molecule fails to diffuse → catastrophic false S!), and NEVER report Clindamycin S when the D-zone flattens next to Erythromycin!",
      is2026Update: true,
    },
  ],
  questions: [
    {
      id: "mb7-q01",
      discipline: "microbiology",
      moduleId: "mb-7",
      dacumDomain: "SC",
      dacumCode: "SC-4",
      stem: "Four clinical specimens arrive simultaneously at a Canadian hospital microbiology laboratory requesting anaerobic culture:\n1. Expectorated sputum in a sterile screw-cap container\n2. Voided midstream urine delivered at 4°C\n3. Deep surgical hepatic abscess aspirate drawn by needle/syringe (air expelled), injected into a gassed-out oxygen-free vial, kept at room temperature, and delivered in 15 minutes\n4. Deep pelvic wound aspirate collected in a syringe and refrigerated at 4°C for 3 hours before transport\nWhich specimen is ACCEPTABLE for anaerobic culture, AND why must anaerobic specimens NEVER be refrigerated?",
      options: [
        "Specimen 3 ONLY is acceptable (contact clinicians before rejecting Specimens 1, 2, and 4); anaerobic specimens must NEVER be refrigerated because oxygen dissolves more readily in cold liquids AND cold temperatures directly kill sensitive obligate anaerobes",
        "Specimens 3 and 4 are both acceptable because refrigeration at 4°C slows aerobic overgrowth and preserves obligate anaerobes for up to 24 hours",
        "Specimens 1, 2, and 3 are acceptable as long as all three are plated onto BBE and KVLB within 2 hours of collection",
        "Specimen 2 is the gold-standard urinary anaerobic specimen because midstream urine bypasses all vaginal and fecal flora",
      ],
      correctIndex: 0,
      analogyRationale:
        "Guarding the Oxygen-Free Vault! Per Michener MI905 Module 8 Units 2–3, Specimen 3 is the textbook gold-standard anaerobic specimen: deep sterile-site aspirate with air expelled, injected into an O₂-free gassed-out or PRAS vial, held at ROOM TEMPERATURE, and delivered within 20 minutes! Specimens 1 (sputum — heavy oral anaerobes) and 2 (voided urine — fecal/genital anaerobes; ONLY suprapubic bladder puncture is acceptable for urinary anaerobic culture!) MUST be rejected (after notifying the clinician!). Specimen 4 was sabotaged by refrigeration: cold increases oxygen solubility in fluid and directly kills fastidious anaerobes!",
      distractorNotes: [
        "Refrigeration at 4°C is strictly contraindicated for anaerobic specimens (unlike routine aerobic urine!) because cold liquid absorbs MORE molecular O₂ and kills sensitive anaerobes.",
        "Expectorated sputum and voided/catheterized urine are heavily contaminated with normal oral/genital/fecal anaerobes and are ALWAYS rejected for anaerobic culture.",
        "Voided and catheterized urine are always contaminated by urogenital/perineal anaerobes—the ONLY acceptable urine specimen for anaerobic culture is a suprapubic bladder puncture!",
      ],
      sourceCitation:
        "Michener MI905 Module 8 Unit 2 (pp. 5–10, Appendices A–B) & Unit 3 (p. 5); CAMLPR SC-1, SC-4, SC-7.",
      difficulty: "foundational",
    },
    {
      id: "mb7-q02",
      discipline: "microbiology",
      moduleId: "mb-7",
      dacumDomain: "PT",
      dacumCode: "PT-5",
      stem: "Before inoculating a deep wound aspirate into backup enriched Thioglycollate broth (containing sodium thioglycollate, 0.075% agar, Vitamin K, hemin, and resazurin redox indicator), a technologist observes a bright PINK oxidized layer extending more than 2 cm (nearly half-way down the tube). According to Michener MI905 Module 2 Unit 3 and Module 8 Unit 3, why is resazurin preferred over methylene blue, AND what is the correct QA action for this tube?",
      options: [
        "Resazurin has a higher standard redox potential (E₀ = +150 mV) than methylene blue; tighten the cap completely and boil the tube twice for 15 minutes to sterilize dissolved oxygen",
        "Resazurin turns blue in oxygen; refrigerate the tube overnight at 4°C so the agar precipitates oxygen out of the upper layer",
        "Resazurin has a lower standard redox potential (E₀ = −42 mV vs. methylene blue −11 mV, detecting lower oxygen levels; pink/red in O₂ → colourless anaerobically); loosen the screw cap, boil ONCE for 10 minutes to drive off O₂, cool rapidly, tighten cap, and use within one day (NEVER boil twice—destroys heat-labile ingredients!)",
        "Use the tube immediately without boiling because the 0.075% agar neutralizes all dissolved molecular oxygen at the bottom",
      ],
      correctIndex: 2,
      analogyRationale:
        "Redox Indicator & Boiling QA! Michener MI905 Module 2 Unit 3 explains that resazurin (E₀ = −42 mV; pink/red above E₀, colourless below E₀) is preferred over methylene blue (E₀ = −11 mV; blue above E₀, colourless below E₀) because it signals oxygen contamination at a lower (more sensitive) Eh! The tiny 0.05–0.1% agar prevents convection currents from dragging air down the broth. When the oxidized pink band exceeds 1 cm (or >1/3 of the tube), loosen the cap, boil ONCE for 10 min to expel dissolved O₂, cool rapidly to room temperature, and use that same day (discard if unused; NEVER boil twice because heat destroys labile growth factors!).",
      distractorNotes: [
        "Resazurin has a LOWER (more negative, −42 mV) E₀ than methylene blue (−11 mV), caps must be LOOSENED during boiling (tight caps explode/trap air!), and boiling twice destroys heat-labile nutrients.",
        "Resazurin is pink/red in oxygen (methylene blue is blue!), and refrigerating broth dissolves MORE oxygen into the fluid!",
        "The small agar concentration retards convection currents, but once oxygen has already diffused halfway down the tube (pink >1 cm or >1/3), the redox potential is too high for strict anaerobes without boiling.",
      ],
      sourceCitation:
        "Michener MI905 Module 2 Unit 3 (pp. 6–10) & Module 8 Unit 3 (p. 6); CAMLPR PT-5, QA-2.",
      difficulty: "applied",
    },
    {
      id: "mb7-q03",
      discipline: "microbiology",
      moduleId: "mb-7",
      dacumDomain: "QA",
      dacumCode: "QA-2",
      stem: "A deep abdominal abscess direct Gram stain (1:5 carbol fuchsin counterstain) shows abundant pale pleomorphic Gram-negative rods and large boxcar Gram-positive rods. After 48 hours at 35°C in a GasPak anaerobic jar, NO colonies grow on PRAS BBA, BBE, or KVLB, AND the methylene blue indicator strip inside the jar is BRIGHT BLUE. What most likely failed, how is the jar catalyst restored, AND what immediate recovery step should the technologist take?",
      options: [
        "The anaerobic atmosphere succeeded (blue = reduced state); report 'No Anaerobes Isolated' because the bacteria seen on direct smear were non-viable",
        "Anaerobiosis FAILED due to an O₂ leak (cracked jar/gasket) or poisoned palladium catalyst (inactivated by moisture/H₂S; rejuvenate catalyst by baking at 160°C for 2 hours and storing with desiccant!); NEVER report negative—subculture the enriched Thioglycollate / Cooked Meat backup broth to fresh PRAS plates inside a verified anaerobic system!",
        "The plates were incubated too long (48 hours instead of 12 hours), causing autolysis of obligate anaerobes; subculture the aerobic MacConkey plate anaerobically",
        "Methylene blue turns blue only when excess CO₂ builds up; replace the palladium catalyst by autoclaving it in distilled water at 121°C",
      ],
      correctIndex: 1,
      analogyRationale:
        "GasPak Vault Alarm! Both methylene blue (blue in O₂ → colourless anaerobic) and resazurin (pink/red in O₂ → colourless anaerobic) MUST be COLOURLESS when an anaerobic jar is working! A bright blue strip + zero anaerobic growth despite abundant organisms on direct Gram stain is a classic GasPak failure: check for jar cracks, dry O-ring seals, unactivated gas envelopes, and poisoned palladium catalysts (which convert 2H₂ + O₂ → 2H₂O and are rejuvenated by dry heating at 160°C for 2 h and storing with desiccant!). Because we always inoculate a backup Thioglycollate or Cooked Meat broth, subculture the broth into a verified anaerobic jar/glove box rather than issuing a false-negative report!",
      distractorNotes: [
        "Blue is the OXIDIZED (oxygen-present) state of methylene blue—anaerobic conditions make it COLOURLESS! Releasing 'No Anaerobes Isolated' after an indicator failure is a major QA error.",
        "48 hours at 35°C is the standard minimum incubation before opening an anaerobic jar (opening earlier kills slow growers!), and MacConkey agar does not support obligate anaerobes.",
        "Autoclaving palladium pellets in water INACTIVATES them with moisture! Palladium catalysts require dry-heat rejuvenation at 160°C for 2 hours and storage with desiccant.",
      ],
      sourceCitation:
        "Michener MI905 Module 8 Unit 3 (pp. 8–9) & Unit 4 (pp. 7–8, 11); CAMLPR QA-2, QA-4, PT-5.",
      difficulty: "case",
    },
    {
      id: "mb7-q04",
      discipline: "microbiology",
      moduleId: "mb-7",
      dacumDomain: "PT",
      dacumCode: "PT-6",
      stem: "A polymicrobic surgical abscess aspirate is inoculated onto a primary anaerobic plate battery (PRAS BBA, BBE, KVLB, and PEA) plus aerobic MacConkey and CO₂ SBA. Which matching of primary anaerobic medium, selective mechanism, and target pathogen recovery is COMPLETELY ACCURATE?",
      options: [
        "BBE contains 5% sodium chloride and selects Clostridium perfringens as bright yellow mannitol-fermenting colonies; KVLB selects anaerobic Gram-positive cocci via vancomycin",
        "PEA inhibits Gram-positive anaerobes while stimulating swarming facultative Proteus; PRAS BBA omits Vitamin K and hemin to suppress Bacteroides",
        "KVLB uses colistin and nalidixic acid to isolate Actinomyces israelii; BBE turns bright pink when Fusobacterium hydrolyzes lactose",
        "PRAS BBA (enriched w/ Vitamin K, hemin, yeast extract, laked blood, L-cysteine) supports all anaerobes; BBE (>20% bile + gentamicin + esculin) selects Bacteroides fragilis as black colonies; KVLB (Kanamycin + Vancomycin + Laked Blood) selects Bacteroides & accelerates Prevotella brick-red UV fluorescence; PEA/CNA inhibits facultative GNBs so Gram-positive anaerobes grow cleanly",
      ],
      correctIndex: 3,
      analogyRationale:
        "Primary Anaerobic Media Buffet Mastery! Polymicrobic abscesses require complementary non-selective and selective trays: (1) PRAS Brucella Blood Agar (BBA + Vit K, hemin, yeast extract, laked blood, L-cysteine) grows the broadest spectrum; (2) BBE (Bacteroides Bile Esculin: >20% bile + gentamicin + esculin + ferric ammonium citrate) uniquely selects the B. fragilis group as grey-black colonies with dark halos; (3) KVLB (Kanamycin kills facultative GNBs, Vancomycin kills Gram-positives, Laked blood supplies free hemin!) selects Bacteroides and brings out early pigment and brick-red UV fluorescence in Prevotella; (4) PEA (or CNA) inhibits rapid facultative GNBs (and swarming Proteus!) so Gram-positive anaerobes (Clostridium, Peptostreptococcus, Actinomyces) aren't overgrown!",
      distractorNotes: [
        "BBE contains >20% bile + esculin (for B. fragilis, not C. perfringens!), and KVLB's vancomycin INHIBITS Gram-positive cocci!",
        "PEA inhibits facultative Gram-negative swarmers while supporting Gram-positive anaerobes (opposite of what this option claims!), and PRAS BBA REQUIRES Vitamin K and hemin!",
        "Colistin-nalidixic acid is CNA (for Gram-positives), not KVLB, and Fusobacterium is inhibited by 20% bile on BBE!",
      ],
      sourceCitation:
        "Michener MI905 Module 2 Unit 3 (pp. 7–8), Module 8 Unit 3 (pp. 5–6) & Unit 4 (p. 11); CAMLPR PT-5, PT-6.",
      difficulty: "foundational",
    },
    {
      id: "mb7-q05",
      discipline: "microbiology",
      moduleId: "mb-7",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "A blood culture anaerobic bottle from a patient with perforated diverticulitis flags positive at 30 hours. Direct Gram stain (1:5 carbol fuchsin) shows pale pleomorphic, slightly bipolar Gram-negative rods. Aerotolerance confirms growth ONLY on anaerobic BBA (no growth on CHOC in CO₂). On selective/ID media, the isolate grows luxuriantly on BBE agar turning the medium JET-BLACK (>20% bile tolerant), grows on KVLB with no UV fluorescence, shows NO zone around Kanamycin 1000 µg, Vancomycin 5 µg, and Colistin 10 µg identification disks, and turns a nitrocefin (Cefinase) disk bright RED. Which identification and therapeutic takeaway is CORRECT?",
      options: [
        "Bacteroides fragilis group ('R-R-R' on K-V-C disks + BBE black >20% bile+); nitrocefin(+) confirms beta-lactamase production (penicillin-resistant) → metronidazole, carbapenems, or piperacillin-tazobactam are reliable empiric agents (do NOT report K-V-C ID disks as patient AST!)",
        "Fusobacterium nucleatum (always BBE black and K-R/V-R/C-R); treat empirically with Penicillin G monotherapy because beta-lactamase is absent",
        "Porphyromonas gingivalis (BBE black, Vancomycin-resistant, non-fluorescent); report Kanamycin, Vancomycin, and Colistin as Resistant on the clinical AST chart",
        "Prevotella melaninogenica (grows in 20% bile with black esculin hydrolysis and no UV fluorescence); nitrocefin red proves susceptibility to ampicillin",
      ],
      correctIndex: 0,
      analogyRationale:
        "The 'R-R-R' Outlaw (Bacteroides fragilis Group)! B. fragilis is the #1 clinical anaerobic GNB in abdominal sepsis and bacteremia. Its signature bench fingerprint is unmistakable: BBE jet-black (>20% bile tolerance + esculin hydrolysis) + special-potency identification disks Kanamycin 1000 µg = R, Vancomycin 5 µg = R, Colistin 10 µg = R ('B. fragilis is R-R-R!'). Nearly all B. fragilis isolates produce β-lactamase (nitrocefin red = positive → resistant to penicillin/ampicillin!), making metronidazole, carbapenems, or piperacillin-tazobactam the classic empiric therapies. Always remember K-V-C disks are strictly for ID—never report them as patient AST!",
      distractorNotes: [
        "Fusobacterium species are slender rods with pointed ends that test Kanamycin-S, Vancomycin-R, Colistin-S (NOT R-R-R!) and typically fail to grow black on BBE.",
        "Porphyromonas is bile-inhibited (no growth on BBE), glows brick-red under UV light, and is uniquely VANCOMYCIN-SUSCEPTIBLE—plus K-V-C disks are never reported as patient AST!",
        "Prevotella is inhibited by 20% bile (no BBE growth), glows brick-red under UV light, and a red nitrocefin disk indicates β-lactamase RESISTANCE to ampicillin/penicillin, not susceptibility!",
      ],
      sourceCitation:
        "Michener MI905 Module 8 Unit 1 (p. 13) & Unit 4 (pp. 12–14, 21, Table 3); CAMLPR PT-6, EI-1, EI-5.",
      difficulty: "case",
    },
    {
      id: "mb7-q06",
      discipline: "microbiology",
      moduleId: "mb-7",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "A 66-year-old diabetic patient presents to a Canadian emergency department with rapidly spreading necrotic foot cellulitis, palpable subcutaneous gas (crepitus), and intravascular hemolysis. Deep surgical tissue Gram stain shows large, broad, rectangular 'boxcar' Gram-positive rods with NO visible spores and scarce leukocytes. At 24 hours on anaerobic 5% Sheep Blood Agar, large flat colonies display a distinct DOUBLE ZONE ('target') of beta-hemolysis. Which confirmatory bench reaction profile definitively identifies this organism?",
      options: [
        "Clostridium tetani: Egg Yolk Agar Lipase(+), Nagler inhibition(−), Reverse CAMP(−), and round terminal drumstick spores dominating the direct wound smear",
        "Actinomyces israelii: Catalase(+), Egg Yolk Agar Lecithinase(−), yellow sulfur granules, and molar-tooth colonies at 24 hours",
        "Clostridium perfringens: Egg Yolk Agar Lecithinase(+) opaque white precipitate / Lipase(−), Nagler reaction POSITIVE (specific C. perfringens alpha-antitoxin inhibits opacity on half the EYA plate), and Reverse CAMP POSITIVE (arrowhead synergistic hemolysis perpendicular to Group B Streptococcus)",
        "Clostridioides difficile: BBE jet-black colonies, K-R/V-R/C-R disks, and Reverse CAMP(+) perpendicular to Staphylococcus aureus",
      ],
      correctIndex: 2,
      analogyRationale:
        "Double-Target Boxcar Tank (Clostridium perfringens)! In ischemic/diabetic gas gangrene (myonecrosis), C. perfringens classically appears as large broad boxcar Gram-positive rods WITHOUT visible spores on direct tissue smears, rapidly ferments muscle glycogen producing crepitant gas, and forms an iconic double zone of β-hemolysis on SBA (sharp inner clear zone from theta-toxin + wider fuzzy outer partial zone from alpha-toxin lecithinase!). Michener MI905 Module 8 Unit 4 nails the two confirmatory tests: (1) Egg Yolk Agar = Lecithinase(+) opaque white precipitate / Lipase(−) with Nagler(+) inhibition by specific alpha-antitoxin smeared on half the plate; (2) Reverse CAMP(+) arrowhead hemolysis perpendicular to Group B Streptococcus (S. agalactiae)!",
      distractorNotes: [
        "C. tetani produces round terminal drumstick spores, spreads as a delicate swarming film without double-zone hemolysis, and is lecithinase/Nagler negative.",
        "Actinomyces israelii is a thin branching non-spore-forming rod taking ~7 days (not 24 h) to form molar-tooth colonies and is catalase-negative.",
        "Clostridioides difficile causes pseudomembranous colitis from stool (not crepitant gas gangrene with double-zone hemolysis), is not BBE black, and Reverse CAMP uses Group B Streptococcus (S. agalactiae), not S. aureus!",
      ],
      sourceCitation:
        "Michener MI905 Module 8 Unit 1 (p. 11) & Unit 4 (pp. 16–18, Table 4); CAMLPR PT-6, EI-1, EI-2.",
      difficulty: "case",
    },
    {
      id: "mb7-q07",
      discipline: "microbiology",
      moduleId: "mb-7",
      dacumDomain: "EI",
      dacumCode: "EI-2",
      stem: "A hospitalized patient on broad-spectrum clindamycin develops profuse watery diarrhea (Bristol Stool Scale 6). Under the 2026 Canadian AMMI two-step Clostridioides difficile (formerly Clostridium difficile) testing algorithm, the laboratory performs simultaneous GDH EIA and Toxin A/B EIA: results return GDH POSITIVE and Toxin A/B NEGATIVE. A second specimen arrives from another patient—a FORMED stool (Bristol 2) ordered as a 'test-of-cure' after completing oral vancomycin. What is the CORRECT action for BOTH specimens?",
      options: [
        "Report Patient 1 as C. difficile Negative (no further testing needed because Toxin EIA alone has 99% sensitivity); test Patient 2's formed stool by NAAT/PCR to confirm microbiological cure",
        "Reflex Patient 1's discordant GDH(+)/Toxin(−) watery stool to Step 2 NAAT/PCR (tcdB gene) to detect toxigenic C. difficile (with clinical correlation for active CDI vs. colonization); REJECT Patient 2's formed stool because ONLY unformed stools (Bristol 5–7) are tested and Test-of-Cure is NEVER indicated!",
        "Culture both stools on CCFA agar for 7 days and release preliminary C. difficile Positive reports on both patients immediately",
        "Report Patient 1 as definitive active pseudomembranous colitis from GDH alone because GDH exclusively detects Toxin B; accept Patient 2 only if refrigerated for 48 hours",
      ],
      correctIndex: 1,
      analogyRationale:
        "2026 Canadian AMMI Clostridioides difficile Two-Key Lock! GDH (glutamate dehydrogenase) is a highly sensitive screening antigen present in BOTH toxigenic and non-toxigenic C. difficile, while Toxin A/B EIA is highly specific for free toxin but less sensitive (~60–80%). Therefore: GDH(−)/Toxin(−) = Negative; GDH(+)/Toxin(+) = Active CDI Positive; and DISCORDANT GDH(+)/Toxin(−) MUST reflex to Step 2 NAAT/PCR (tcdB) to resolve whether a toxigenic strain is present (requiring clinical correlation because PCR can also detect colonization!). Equally crucial for Canadian stewardship: accept ONLY unformed liquid stools (Bristol 5–7), strictly REJECT formed stools (Bristol 1–4), NEVER perform Test-of-Cure (shedding persists after clinical recovery!), and avoid routine testing in infants <1–2 years!",
      distractorNotes: [
        "Toxin A/B EIA has modest sensitivity alone—a GDH(+)/Toxin(−) discordance MUST reflex to NAAT/PCR! And formed stools + test-of-cure orders are strictly rejected across Canada.",
        "Routine clinical diagnostics do NOT wait 7 days for CCFA toxigenic culture before reporting, and formed test-of-cure stools are never processed.",
        "GDH is a common metabolic enzyme present in non-toxigenic C. difficile too—it does NOT prove toxin production on its own!",
      ],
      sourceCitation:
        "AMMI Canada Clostridioides difficile Clinical Practice Guidelines; Michener MI905 Module 8 Unit 1 (p. 11) & Unit 4 (p. 18); CAMLPR SC-4, PT-10, EI-2.",
      is2026Update: true,
      canadaUpdateNote:
        "2026 Canadian standard enforces Clostridioides difficile nomenclature, the 2-step GDH + Toxin A/B EIA with reflex NAAT/PCR algorithm, strict Bristol 5–7 stool acceptance, and zero Test-of-Cure testing.",
      difficulty: "case",
    },
    {
      id: "mb7-q08",
      discipline: "microbiology",
      moduleId: "mb-7",
      dacumDomain: "SC",
      dacumCode: "SC-9",
      stem: "Compare the two classic neurotoxin-producing obligate anaerobic Clostridia covered in Michener MI905 Module 8 Unit 1 and Canadian PHAC surveillance: Clostridium tetani and Clostridium botulinum. Which statement accurately pairs their spore morphology, clinical syndrome, thermal inactivation, and public health / immunologic management?",
      options: [
        "C. tetani forms oval subterminal spores causing descending flaccid paralysis; C. botulinum forms round terminal drumstick spores causing spastic lockjaw (risus sardonicus)",
        "Adult foodborne botulism is an invasive intestinal infection requiring viable spore multiplication; boiling home-canned food for 15 minutes destroys C. botulinum spores completely",
        "Acute generalized tetanus is treated exclusively with tetanus toxoid vaccine (artificial active immunity) because preformed antitoxin antibodies are ineffective once symptoms appear",
        "C. tetani forms round terminal 'drumstick' spores causing spastic paralysis via tetanospasmin (prevented by toxoid active immunity; treated acutely with antitoxin/TIG passive immunity); C. botulinum forms oval subterminal spores causing descending flaccid paralysis via preformed neurotoxin (inactivated by boiling 15 min, whereas spores require autoclaving 121°C × 15 min; infant botulism arises from ingested honey spores; urgent PHAC / Botulism Reference Service alert!)",
      ],
      correctIndex: 3,
      analogyRationale:
        "The Neurotoxin Twins! (1) Clostridium tetani: round TERMINAL 'drumstick' spores, delicate swarming film on SBA; tetanospasmin blocks inhibitory glycine/GABA in the CNS → unopposed spastic paralysis (trismus/lockjaw, risus sardonicus). Prevention = tetanus toxoid (artificial active immunity); acute treatment = preformed tetanus immune globulin/antitoxin (artificial passive immunity) + toxoid! (2) Clostridium botulinum: oval SUBTERMINAL spores; adult foodborne botulism is an INTOXICATION from ingesting preformed odourless/tasteless neurotoxin in improperly canned low-acid foods (blocks acetylcholine → descending flaccid paralysis & respiratory arrest!). Boiling 15 min destroys the heat-labile TOXIN, whereas killing the heat-resistant SPORES requires steam under pressure at 121°C for ≥15 min! Infant botulism occurs when ingested spores (e.g., honey) colonize the immature infant gut—any suspected botulism is a PHAC Nationally Notifiable Emergency requiring immediate notification of the Botulism Reference Service for Canada!",
      distractorNotes: [
        "Reverses spore locations AND paralysis types! C. tetani = terminal drumstick spores + SPASTIC paralysis; C. botulinum = subterminal oval spores + FLACCID paralysis!",
        "Adult foodborne botulism is a preformed-toxin INTOXICATION (infant botulism is spore colonization!), and boiling at 100°C destroys the toxin ONLY—killing C. botulinum spores requires autoclaving at 121°C for 15 min!",
        "Once acute tetanus toxin is spreading, there is no time to wait for toxoid-induced antibodies—preformed antitoxin/TIG (artificial PASSIVE immunity) must be injected immediately to neutralize unbound toxin!",
      ],
      sourceCitation:
        "Michener MI905 Module 8 Unit 1 (pp. 9–11); ANAEROBIC_BACTERIA.pdf; PHAC Botulism Reference Service for Canada; CAMLPR SC-9, EI-1.",
      difficulty: "foundational",
    },
    {
      id: "mb7-q09",
      discipline: "microbiology",
      moduleId: "mb-7",
      dacumDomain: "PT",
      dacumCode: "PT-6",
      stem: "A patient develops a chronic cervicofacial abscess with multiple draining sinus tracts weeks after dental extraction. Following Michener MI905 Module 8 Units 1–4, the lab receives sinus-tract gauze containing pinpoint yellow granules. Crushed Gram stain reveals radiating, branching filamentous Gram-positive rods with clubbed tips that are NON-acid-fast by modified Kinyoun stain, growing after 7 days anaerobically as heaped white 'molar-tooth' colonies. How do you identify this pathogen, AND how do you distinguish it from skin contaminant Cutibacterium acnes and anaerobic coccus Peptostreptococcus anaerobius?",
      options: [
        "Actinomyces israelii (endogenous oral flora; non-acid-fast branching GPBs, sulfur granules, 7-day molar-tooth colonies—unlike aerobic partially acid-fast Nocardia!); Cutibacterium acnes (formerly Propionibacterium acnes) is a catalase-positive, indole-positive pleomorphic diphtheroid skin contaminant in blood/CSF, while Peptostreptococcus anaerobius is an anaerobic Gram-positive coccus uniquely SENSITIVE to an SPS disk (12–18 mm zone)!",
        "Nocardia asteroides (strict obligate anaerobe forming yellow sulfur granules and molar-tooth colonies); Peptostreptococcus anaerobius is uniquely identified by growing black on BBE agar",
        "Cutibacterium acnes (causes lumpy-jaw sulfur granules and molar-tooth colonies); Actinomyces israelii is a strongly catalase-positive strict aerobe sensitive to SPS disks",
        "Veillonella parvula (branching Gram-positive filaments forming sulfur granules); Peptostreptococcus anaerobius is Spot Indole positive and SPS resistant",
      ],
      correctIndex: 0,
      analogyRationale:
        "Molar-Tooth Miner vs. Skin Contaminant vs. SPS Coccus! Actinomyces israelii is an endogenous oral anaerobe causing cervicofacial, thoracic, and abdominal actinomycosis with draining sinus tracts—submit gauze dressings in a sterile container to catch yellow 'sulfur granules' (micro-colonies of non-acid-fast radiating branching Gram-positive filaments with clubs; hold enriched anaerobic plates ≥7 days for white 'molar-tooth' colonies!). Never confuse it with Nocardia (aerobic, partially acid-fast!). Meanwhile, 2026 taxonomy renamed Propionibacterium acnes → Cutibacterium acnes (catalase+, indole+ pleomorphic diphtheroid skin flora contaminating single blood/CSF bottles), and among anaerobic Gram-positive cocci, Peptostreptococcus anaerobius is uniquely SPS disk SENSITIVE (12–18 mm zone, whereas P. asaccharolyticus is Spot Indole+)!",
      distractorNotes: [
        "Nocardia is an AEROBIC partially acid-fast branching GPB (not an obligate anaerobe!), and BBE black growth identifies B. fragilis, not Peptostreptococcus.",
        "Reverses Actinomyces israelii and Cutibacterium acnes! Actinomyces is anaerobic, catalase-negative (except A. viscosus), and forms molar-tooth colonies/sulfur granules.",
        "Veillonella is a tiny anaerobic Gram-NEGATIVE coccus, and Spot Indole(+) identifies P. asaccharolyticus whereas P. anaerobius is SPS SENSITIVE (12–18 mm)!",
      ],
      sourceCitation:
        "Michener MI905 Module 8 Unit 1 (p. 12), Unit 2 (p. 6) & Unit 4 (pp. 15, 18); 2026 Cutibacterium acnes Taxonomy; CAMLPR SC-4, PT-6, EI-1.",
      is2026Update: true,
      canadaUpdateNote:
        "Modern 2026 Canadian laboratories report Propionibacterium acnes under its updated genus name, Cutibacterium acnes.",
      difficulty: "applied",
    },
    {
      id: "mb7-q10",
      discipline: "microbiology",
      moduleId: "mb-7",
      dacumDomain: "QA",
      dacumCode: "QA-4",
      stem: "A technologist preparing a CLSI M100 Kirby-Bauer disk diffusion assay on an Escherichia coli urine isolate accidentally makes TWO technical mistakes on separate plates:\n• Plate A: Inoculum adjusted to a heavy 2.0 McFarland turbidity (instead of 0.5 McFarland) on standard 4 mm Mueller-Hinton agar.\n• Plate B: Standard 0.5 McFarland inoculum (1.5 × 10⁸ CFU/mL) swabbed onto a Mueller-Hinton plate poured only 2 mm thick (instead of 4 mm).\nWhat directional zone error occurs on Plate A versus Plate B?",
      options: [
        "Plate A (heavy inoculum): Falsely LARGE zones → False Susceptible; Plate B (thin 2 mm agar): Falsely SMALL zones → False Resistance",
        "Both Plate A and Plate B produce Falsely SMALL zones (False Resistance) because any deviation from CLSI M02 shrinks disk zones",
        "Plate A (heavy >0.5 McFarland inoculum): Falsely SMALL zones → FALSE RESISTANCE (excess bacteria overwhelm diffusing drug); Plate B (thin <4 mm MHA): Falsely LARGE zones → FALSE SUSCEPTIBILITY (drug spreads excessively sideways across thin agar instead of diffusing downward!)",
        "Neither mistake alters zone diameters as long as the plates are incubated at 35°C in ambient air for 18 hours",
      ],
      correctIndex: 2,
      analogyRationale:
        "Calibrating the AST Rifle Range! Remember the golden symmetry of Kirby-Bauer error directions: (1) Inoculum MUST equal 0.5 McFarland (1.5 × 10⁸ CFU/mL)—TOO HEAVY (>0.5 McF) overwhelms the antibiotic gradient → Falsely SMALL zones (**False Resistance**), while TOO LIGHT (<0.5 McF) → Falsely LARGE zones (**False Susceptible**)! (2) Mueller-Hinton agar depth MUST equal **4 mm**—TOO THICK (>4 mm) lets drug sink downward away from the surface → Falsely SMALL zones (**False Resistance**), while TOO THIN (<4 mm, like Plate B's 2 mm!) forces drug laterally across the surface → Falsely LARGE zones (**False Susceptible**)! Notice that BOTH errors invalidate the test and require immediate repeat under standardized CLSI M02 conditions!",
      distractorNotes: [
        "Exact opposite of physical diffusion and inoculum biology! Heavy inoculum shrinks zones (False R) and thin agar widens zones (False S).",
        "Thin agar (<4 mm) produces falsely LARGE zones (False S), not falsely small zones—only thick agar (>4 mm) and heavy inoculum shrink zones.",
        "Inoculum density (0.5 McFarland) and agar depth (4 mm) are two of the most critical determinants of zone diameter in CLSI M02 disk diffusion.",
      ],
      sourceCitation:
        "CLSI M02/M100 Disk Diffusion Standards; Elsevier & Harr Microbiology AST Review; CAMLPR PT-39, QA-2, QA-4.",
      difficulty: "foundational",
    },
    {
      id: "mb7-q11",
      discipline: "microbiology",
      moduleId: "mb-7",
      dacumDomain: "QA",
      dacumCode: "QA-2",
      stem: "During weekly CLSI M100 Kirby-Bauer QC review, a Canadian microbiology lab uncovers two distinct anomalies on newly received Mueller-Hinton agar plates:\n• Anomaly 1: A trainee accidentally incubated routine S. aureus ATCC 25923 and E. coli ATCC 25922 MHA plates in the 5% CO₂ incubator (instead of ambient air) at 35°C—aminoglycoside and macrolide (erythromycin) zones fell below QC range.\n• Anomaly 2: On properly incubated ambient-air plates, ONLY Pseudomonas aeruginosa ATCC 27853 showed gentamicin and tobramycin zones 4 mm TOO SMALL (below QC range), while β-lactam zones remained in range.\nWhat physicochemical mechanism explains Anomaly 1 AND Anomaly 2?",
      options: [
        "Anomaly 1: CO₂ raises agar pH above 8.0, activating aminoglycosides; Anomaly 2: Deficient Ca²⁺ and Mg²⁺ cations in MHA shrink P. aeruginosa aminoglycoside zones",
        "Anomaly 1: 5% CO₂ forms carbonic acid on the MHA surface, lowering pH below 7.2–7.4 and degrading aminoglycoside/macrolide activity (False Resistance; routine MHA MUST incubate in AMBIENT AIR!); Anomaly 2: EXCESS divalent cations (Ca²⁺/Mg²⁺) in MHA stabilize the P. aeruginosa outer membrane and block aminoglycoside uptake (False Resistance)!",
        "Anomaly 1: Ambient air is only for Streptococcus pneumoniae, whereas routine Enterobacterales require 5% CO₂; Anomaly 2: Excess thymidine specifically inhibits P. aeruginosa gentamicin zones",
        "Both anomalies are caused solely by an inoculum lighter than 0.5 McFarland and require no media investigation",
      ],
      correctIndex: 1,
      analogyRationale:
        "Atmosphere pH & Cation QC Mastery! Two of the highest-yield CLSI M100 operational questions on any Canadian MLT exam: (1) Routine Kirby-Bauer MHA (pH 7.2–7.4) for Enterobacterales, Staphylococcus, and Pseudomonas MUST incubate in AMBIENT AIR at 35°C (16–18 h)—putting it in 5% CO₂ dissolves carbonic acid into the agar, dropping pH <7.2 and crippling aminoglycosides & macrolides (False R) while falsely boosting tetracyclines! (CO₂ + MHA with 5% sheep blood is reserved strictly for fastidious streptococci like S. pneumoniae and S. pyogenes!) (2) Divalent cations Ca²⁺ and Mg²⁺ directly modulate aminoglycoside entry into P. aeruginosa: EXCESS Ca²⁺/Mg²⁺ shrinks P. aeruginosa ATCC 27853 aminoglycoside zones (False R), whereas DEFICIENT Ca²⁺/Mg²⁺ enlarges them (False S)! (Excess thymidine instead antagonizes TMP-SMX, monitored with E. faecalis ATCC 29212!)",
      distractorNotes: [
        "CO₂ LOWERS (acidifies) agar pH—it does not raise pH—and DEFICIENT Ca²⁺/Mg²⁺ causes falsely LARGE (False S) P. aeruginosa aminoglycoside zones, not small ones!",
        "Reverses fastidious vs. routine incubation! S. pneumoniae/S. pyogenes use MHA + 5% sheep blood in 5% CO₂, whereas Enterobacterales/Staph/Pseudomonas require AMBIENT AIR; thymidine affects TMP-SMX, not gentamicin.",
        "A light inoculum (<0.5 McFarland) produces uniformly LARGE zones across all drugs, not selectively small aminoglycoside/macrolide zones!",
      ],
      sourceCitation:
        "CLSI M02/M100 Quality Control Troubleshooting; Micro 100 Q&A (Q59); Elsevier/Harr AST Review; CAMLPR PT-39, QA-2, QA-4.",
      difficulty: "applied",
    },
    {
      id: "mb7-q12",
      discipline: "microbiology",
      moduleId: "mb-7",
      dacumDomain: "PT",
      dacumCode: "PT-39",
      stem: "A Canadian laboratory receives two AST consultations: (1) a CSF isolate of Streptococcus pneumoniae from a patient with acute bacterial meningitis requiring quantitative antimicrobial susceptibility data, and (2) an obligate anaerobic Bacteroides fragilis blood isolate where a resident asks for a rapid Kirby-Bauer disk diffusion panel. Which statement accurately describes MIC/MBC principles, gradient E-test vs. Kirby-Bauer, and anaerobic AST?",
      options: [
        "MIC (Canadian SI mg/L) is the lowest concentration inhibiting visible growth and is INVERSELY related to Kirby-Bauer zone size (higher MIC = smaller zone; both E-test and Kirby-Bauer establish an antibiotic gradient in agar); quantitative MIC is essential for bacterial meningitis/endocarditis, MBC represents ≥99.9% kill on subculture, and standard Kirby-Bauer is INVALID for obligate anaerobes (refer for CLSI M11 agar/broth dilution)!",
        "The higher the MIC of an antibiotic, the LARGER the Kirby-Bauer zone of inhibition; quantitative MIC is primarily reserved for uncomplicated outpatient cystitis",
        "MBC is always lower than MIC because bactericidal killing requires less drug than inhibiting visible growth; Kirby-Bauer on MHA is the CLSI gold standard for Bacteroides fragilis",
        "E-test strips and Kirby-Bauer disks both generate strictly qualitative S/I/R results without measuring MIC, and obligate anaerobes require 16-hour ambient-air Kirby-Bauer",
      ],
      correctIndex: 0,
      analogyRationale:
        "Quantitative MIC, E-test, MBC & Anaerobic AST Rule! Grounded directly in Elsevier/Harr AST review and Michener MI905 Module 8 Unit 4 (p. 21): (1) Both E-test and Kirby-Bauer establish an antibiotic concentration gradient diffusing through agar, EXCEPT E-test yields a direct quantitative MIC (elliptical intersection on the strip in Canadian SI mg/L = µg/mL) whereas Kirby-Bauer yields qualitative mm zones (S/I/SDD/R). (2) MIC and disk zone diameter are INVERSELY proportional: HIGHER MIC = SMALLER zone (more resistant); LOWER MIC = LARGER zone (more susceptible)! (3) Quantitative MIC is clinically vital in serious deep-seated infections (bacterial meningitis, infective endocarditis, osteomyelitis, bacteremia) where achievable CSF/serum levels guide precise dosing. (4) MBC (Minimum Bactericidal Concentration) is always ≥ MIC and represents ≥99.9% (3-log₁₀) kill upon subculture. (5) Standard Kirby-Bauer is INVALID for obligate anaerobes due to slow, variable growth rates—use CLSI M11 reference broth/agar dilution!",
      distractorNotes: [
        "Reverses the inverse MIC/zone relationship (higher MIC = SMALLER zone, not larger!) and picks uncomplicated UTI instead of meningitis/endocarditis for quantitative MIC.",
        "MBC is always equal to or HIGHER than MIC (killing 99.9% requires at least as much drug as inhibiting growth), and Kirby-Bauer is strictly invalid for obligate anaerobes!",
        "Gradient E-test strips produce a quantitative MIC (mg/L), and obligate anaerobes cannot grow in ambient air or be tested by standard Kirby-Bauer!",
      ],
      sourceCitation:
        "Elsevier Clinical Laboratory Science Review (AST Q83–86); Harr AST (Q22–23); Michener MI905 Module 8 Unit 4 (p. 21); CAMLPR PT-39, EI-5.",
      difficulty: "foundational",
    },
    {
      id: "mb7-q13",
      discipline: "microbiology",
      moduleId: "mb-7",
      dacumDomain: "EI",
      dacumCode: "EI-5",
      stem: "A wound abscess grows catalase-positive, coagulase-positive Staphylococcus aureus. On CLSI M100 disk diffusion (MHA, 0.5 McFarland, ambient air 35°C), the 30 µg CEFOXITIN zone diameter is 16 mm (≤21 mm), Erythromycin 15 µg is Resistant (8 mm), and Clindamycin 2 µg shows a 24 mm zone—EXCEPT the edge of the clindamycin zone facing the adjacent erythromycin disk (18 mm edge-to-edge) is distinctly FLATTENED into the shape of a capital letter 'D'. How MUST the technologist interpret and report BOTH findings?",
      options: [
        "Report as Methicillin-Susceptible S. aureus (MSSA) because oxacillin was not tested, and report Clindamycin as SUSCEPTIBLE because the vertical diameter measures 24 mm",
        "Report as MRSA based on Cefoxitin ≤21 mm, and report Clindamycin as SUSCEPTIBLE because erythromycin resistance does not affect lincosamides",
        "Repeat using a 1 µg oxacillin disk before calling MRSA, and withhold Clindamycin reporting until a broth MBC is completed",
        "Report as MRSA (30 µg Cefoxitin ≤21 mm is the CLSI gold-standard screen for mecA/mecC-mediated resistance → report ALL β-lactams Resistant except anti-MRSA ceftaroline!) AND report Clindamycin as RESISTANT (positive D-zone test proves inducible erm MLSB resistance causing clinical treatment failure!)",
      ],
      correctIndex: 3,
      analogyRationale:
        "Two Non-Negotiable Staph Resistance Traps (Micro 100 Q1 & Q16 + Harr Q54)! (1) Cefoxitin (30 µg disk, ≤21 mm = MRSA; ≥22 mm = MSSA) is a dramatically better inducer of the mecA gene (PBP2a) than oxacillin and detects heteroresistant MRSA reliably—once Cefoxitin flags MRSA, report oxacillin/cloxacillin, cefazolin, and all standard β-lactams RESISTANT (except anti-MRSA ceftaroline) and trigger Canadian IPC Contact Precautions! (2) Inducible Clindamycin D-Zone Test: erythromycin (15 µg) induces the erm methylase gene, causing the adjacent clindamycin (2 µg) zone to flatten into a capital 'D'—CLSI M100 strictly mandates reporting Clindamycin as RESISTANT so the patient does not suffer treatment failure on clindamycin!",
      distractorNotes: [
        "30 µg Cefoxitin IS the preferred CLSI disk screen for mecA MRSA (oxacillin disk diffusion is no longer recommended for S. aureus!), and flattening of the clindamycin zone ALWAYS overrides the 24 mm vertical diameter!",
        "Erythromycin directly induces erm-encoded ribosomal methylation conferring cross-resistance to clindamycin—reporting Clindamycin S on a positive D-zone causes treatment failure!",
        "Cefoxitin 30 µg outperforms oxacillin disk testing for mecA detection, and a positive D-zone immediately mandates reporting Clindamycin RESISTANT without needing an MBC!",
      ],
      sourceCitation:
        "CLSI M100 Table 2C (Staphylococcus Cefoxitin & D-Zone); Micro 100 Q&A (Q1, Q16); Harr Review (Q54); CAMLPR PT-39, EI-5.",
      difficulty: "case",
    },
    {
      id: "mb7-q14",
      discipline: "microbiology",
      moduleId: "mb-7",
      dacumDomain: "QA",
      dacumCode: "QA-1",
      stem: "A technologist performs weekly Kirby-Bauer QC using Staphylococcus aureus ATCC 25923 (Cefoxitin acceptable range 23–29 mm; lab reads 19 mm alongside two other outdated disks falling below range), and simultaneously reads a patient's Enterobacterales MHA plate showing Proteus mirabilis swarming in a thin translucent veil across an otherwise sharp 24 mm meropenem zone. Which set of CLSI M100 QC and reading rules is COMPLETELY CORRECT?",
      options: [
        "S. aureus ATCC 25923 is ONLY for MIC broth dilution (use ATCC 29213 for disk diffusion); measure the inner edge of the Proteus swarming veil as the zone boundary, and subtract the 6 mm disk diameter from all readings",
        "S. aureus ATCC 25923 is the correct disk diffusion QC strain (ATCC 29213 = MIC; E. coli ATCC 25922 & P. aeruginosa ATCC 27853 = GNB QC); 3 disks falling below QC range strongly signals expired/moisture-degraded disks with low potency (HOLD affected patient reports & replace cartridges!); always INCLUDE the 6 mm disk diameter when measuring zones (max 6 disks / 100 mm plate or 12 / 150 mm), IGNORE the thin Proteus swarming veil inside the clear zone, and read TMP-SMX at 80% inhibition!",
        "Release patient Cefoxitin results because a 19 mm QC reading is close enough to 23 mm; place up to 12 disks on a 100 mm plate, and declare any Proteus swarming plate invalid requiring a 0.05 McFarland dilution",
        "Discard the S. aureus ATCC 25923 stock because Cefoxitin should never be tested on S. aureus QC, and read Proteus zones using 5% sheep blood MHA in CO₂",
      ],
      correctIndex: 1,
      analogyRationale:
        "CLSI M100 QC Strains, Disk Potency & Reading Rules (Elsevier Q87, Harr Q24, Micro 100 Q17 & Q33)! Memorize every high-yield operational detail here: (1) QC Strains: S. aureus ATCC 25923 (Kirby-Bauer disk diffusion) vs. ATCC 29213 (broth microdilution MIC); E. coli ATCC 25922; P. aeruginosa ATCC 27853! (2) When 3 specific disks shrink below QC range while other disks stay in range, outdated/moisture-damaged disks have lost antibiotic potency (organism grows closer to the disk!)—HOLD affected patient reports, replace disk cartridges, check −20°C freezer/desiccant storage, and re-pass QC! (3) Reading Rules: ALWAYS include the 6 mm paper disk in the measured diameter, place max 5–6 disks on a 100 mm plate (12 on 150 mm), IGNORE the faint translucent swarming veil of Proteus inside an obvious clear inhibition zone, and read TMP-SMX at 80% inhibition!",
      distractorNotes: [
        "Reverses ATCC 25923 (disk diffusion!) and ATCC 29213 (MIC broth dilution!), wrongly measures swarming veil instead of ignoring it, and wrongly subtracts the 6 mm disk!",
        "19 mm is 4 mm out of QC range (23–29 mm)—patient results MUST be held! Putting 12 disks on a tiny 100 mm plate causes overlapping zones (max 5–6 on 100 mm), and diluting to 0.05 McFarland destroys standardization!",
        "Cefoxitin IS routinely QC-tested on S. aureus ATCC 25923 (23–29 mm), and Proteus is tested on plain MHA in ambient air (not sheep blood MHA in CO₂!).",
      ],
      sourceCitation:
        "CLSI M02/M100 QC & Reading Standards; Elsevier (Q87), Harr (Q24), Micro 100 Q&A (Q17, Q33); CAMLPR PT-39, QA-1, QA-2.",
      difficulty: "applied",
    },
    {
      id: "mb7-q15",
      discipline: "microbiology",
      moduleId: "mb-7",
      dacumDomain: "EI",
      dacumCode: "EI-5",
      stem: "A Canadian tertiary-care ICU manages two multidrug-resistant Gram-negative bacteremias under 2024–2026 CLSI M100 AST standards:\n• Case 1: Enterobacter cloacae blood isolate yields Cefepime MIC = 4 mg/L, categorized as SDD (Susceptible-Dose Dependent).\n• Case 2: Carbapenem-resistant Klebsiella pneumoniae requires Colistin testing, and a junior technologist asks to place a 10 µg Colistin disk on Mueller-Hinton agar and report 'Susceptible' if the zone is ≥14 mm.\nWhat is the ACCURATE 2026 CLSI M100 interpretation for BOTH cases?",
      options: [
        "Case 1: SDD means the drug is completely resistant and contraindicated at any dose; Case 2: Colistin disk diffusion is the CLSI reference method and zones ≥14 mm are reported 'Susceptible'",
        "Case 1: SDD indicates standard low-dose oral therapy is optimal; Case 2: Gradient E-test strips are the CLSI-approved gold standard for Colistin and report Susceptible (≤2 mg/L), Intermediate (4 mg/L), or Resistant (≥8 mg/L)",
        "Case 1: SDD (Susceptible-Dose Dependent) indicates clinical efficacy depends on using higher doses and/or extended-infusion regimens (alongside 2024–2026 revised Enterobacterales/P. aeruginosa aminoglycoside & piperacillin-tazobactam breakpoints); Case 2: Colistin MUST be tested by BROTH MICRODILUTION ONLY (disk diffusion & E-test are INVALID due to poor agar diffusion of large cationic polymyxins!), and CLSI eliminated the 'Susceptible' category—report ONLY Intermediate (≤2 mg/L) or Resistant (≥4 mg/L)!",
        "Case 1: SDD applies exclusively to obligate anaerobes; Case 2: Colistin breakpoints were retired from CLSI M100 because all Klebsiella species are intrinsically resistant to polymyxins",
      ],
      correctIndex: 2,
      analogyRationale:
        "2024–2026 CLSI M100 Landmark Updates! Every modern Canadian MLT candidate MUST know these three updates cold: (1) **SDD (Susceptible-Dose Dependent)** — prominently used for cefepime in Enterobacterales (MIC 4–8 mg/L) — is NOT simple resistance and NOT standard low-dose susceptibility: it explicitly signals to clinicians and pharmacists that clinical success requires maximized higher dosing and/or extended infusions! (2) **Revised Breakpoints**: CLSI M100 tightened aminoglycoside (gentamicin, tobramycin, amikacin) and piperacillin-tazobactam breakpoints for Enterobacterales and P. aeruginosa to prevent pharmacokinetic treatment failures. (3) **Colistin / Polymyxin B Mandate**: NEVER run Kirby-Bauer disk diffusion or gradient E-test strips (giant cationic polymyxins stick to agar and diffuse poorly, causing dangerous false susceptibility!)—CLSI mandates **Broth Microdilution (BMD)** [or validated CBDE/CAT] ONLY, AND eliminated the 'Susceptible' category completely, reporting ONLY **Intermediate (≤2 mg/L)** or **Resistant (≥4 mg/L)**!",
      distractorNotes: [
        "SDD means treatable with maximized higher/extended-infusion dosing (not completely contraindicated!), and Colistin disk diffusion is strictly INVALID under CLSI M100!",
        "SDD requires HIGHER/extended-infusion dosing (never low-dose standard therapy!), and gradient E-test strips are also INVALID for Colistin—plus there is NO 'Susceptible' category for Colistin!",
        "SDD is an active aerobic/facultative CLSI M100 category (e.g., cefepime in Enterobacterales), and Klebsiella is NOT intrinsically polymyxin-resistant (Proteus, Morganella, Providencia, and Serratia are!).",
      ],
      sourceCitation:
        "CLSI M100 Performance Standards for Antimicrobial Susceptibility Testing (34th–36th Editions, 2024–2026: SDD, Revised Aminoglycoside/Pip-Tazo Breakpoints & Colistin BMD); CAMLPR PT-39, EI-5.",
      is2026Update: true,
      canadaUpdateNote:
        "2024–2026 CLSI M100 updates adopted across Canadian laboratories: SDD dosing guidance, lowered Enterobacterales/P. aeruginosa aminoglycoside & piperacillin-tazobactam breakpoints, and mandatory Colistin broth microdilution with I (≤2 mg/L) / R (≥4 mg/L) breakpoints ONLY.",
      difficulty: "case",
    },
  ],
  sources: [
    "The Michener Institute of Education at UHN — MI905 Tutorials in Microbiology, Module 2 Unit 3: Anaerobic Culture Media (2023)",
    "The Michener Institute of Education at UHN — MI905 Tutorials in Microbiology, Module 8 Unit 1: Anaerobes (2023)",
    "The Michener Institute of Education at UHN — MI905 Tutorials in Microbiology, Module 8 Unit 2: Collection and Transport of Specimens for Anaerobic Cultures (2023)",
    "The Michener Institute of Education at UHN — MI905 Tutorials in Microbiology, Module 8 Unit 3: Processing and Set-up of Anaerobic Specimens (2023)",
    "The Michener Institute of Education at UHN — MI905 Tutorials in Microbiology, Module 8 Unit 4: Diagnostics and Reporting of Anaerobic Specimens (2023)",
    "CLSI M100 (2024–2026), M02 (Disk Diffusion), M07 (Broth Microdilution) & M11 (Anaerobic AST) Performance Standards for Antimicrobial Susceptibility Testing",
    "Association of Medical Microbiology and Infectious Disease (AMMI) Canada — Clostridioides difficile Infection Clinical Practice Guidelines & Two-Step Diagnostic Algorithm",
    "Public Health Agency of Canada (PHAC) — Botulism Reference Service for Canada & Infection Prevention and Control Guidelines",
    "CAMLPR Medical Laboratory Technologist Fields-of-Practice Competency Profile & DACUM — Clinical Microbiology (Feb 2025)",
    "Elsevier's Medical Laboratory Science Examination Review & Harr's Medical Laboratory Science Review (Clinical Microbiology AST & Anaerobes)",
  ],
};
