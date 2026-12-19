import type { StudyModule } from "@/types/portal";

export const MB8_MODULE: StudyModule = {
  id: "mb-8",
  code: "MB-8",
  discipline: "microbiology",
  order: 8,
  title: "Mycobacteriology (MTBC & NTM) & Clinical Mycology",
  subtitle:
    "CL3 TB biosafety, NALC-NaOH, Auramine/ZN, MGIT/LJ, GeneXpert; Candida auris IPC, Cryptococcus, dimorphics.",
  status: "ready",
  releasePhase: 5,
  estimatedMinutes: 90,
  dacumDomains: ["SF", "PT", "EI", "RC"],
  dacumSummary:
    "Maps directly to CAMLPR Clinical Microbiology DACUM (Feb 2025) Safety & Biosafety (SF-1, SF-2, SF-4, SF-6), Preparation & Testing (PT-2, PT-5, PT-6, PT-10), Evaluation & Interpretation (EI-1, EI-2, EI-5, EI-6), and Reporting & Communication (RC-1, RC-3, RC-5, RC-7), integrated with Michener Institute MI905 Module 4 Units 1–2 (Cryptococcus & Candida Species 2023), PHAC Canadian Biosafety Standard (CL3 TB & Risk Group 3 Dimorphics), Canadian Tuberculosis Standards (8th Ed.), PHAC CNISP Candida auris IPC Guidance, CLSI M48 / M27 / M38 / M60, and Elsevier / Harr Mycobacteriology & Clinical Mycology.",
  audioUrl: "/audio/mb-8.mp3",
  audioDurationSec: 1560,
  podcastChapters: [
    {
      index: 0,
      title:
        "The CL3 Negative-Pressure TB Vault, Mycolic Acids, NALC-NaOH & AFB Staining",
      startSec: 0,
      analogyId: "mb8-a1",
      treeId: "mb8-tree-1",
      summary:
        "Mycolic acid waxy cell wall (Mycobacterium vs. Nocardia vs. Corynebacterium), PHAC CL3 negative-pressure TB biosafety (HEPA exhaust, N95/PAPR, Class II BSC, sealed centrifuge safety cups), NALC-NaOH sputum digestion-decontamination timing and buffer neutralization, and Auramine-Rhodamine fluorescent screening confirmed by Ziehl-Neelsen or Kinyoun carbolfuchsin.",
    },
    {
      index: 1,
      title:
        "MGIT 960 & LJ Culture, MTBC Classic Triad, GeneXpert MTB/RIF & Runyon NTM",
      startSec: 260,
      analogyId: "mb8-a1",
      treeId: "mb8-tree-1",
      summary:
        "Dual-medium AFB culture pairing automated liquid MGIT 960 (1–2 weeks, PANTA cocktail) with solid Löwenstein-Jensen (malachite green, dry buff cauliflower MTBC in 3–6 weeks), classic MTBC triad (Niacin+, Nitrate+, 68°C Catalase−), 2026 GeneXpert MTB/RIF (2 h rpoB detection + cure-monitoring caveat), non-cultivatable M. leprae, and Runyon NTM Groups I–IV.",
    },
    {
      index: 2,
      title:
        "Clinical Yeasts: Aerobic Blood Culture Trap, Candida albicans, N. glabratus & C. auris IPC",
      startSec: 520,
      analogyId: "mb8-a2",
      treeId: "mb8-tree-2",
      summary:
        "Obligate aerobic yeast blood culture trap (anaerobic bottle failure), Candida albicans Germ Tube (37°C × 2–3 h, no base constriction), Cornmeal/Dalmau terminal chlamydospores, CHROMagar green, C. dubliniensis 42°C distinction, Nakaseomyces glabratus (formerly C. glabrata) azole resistance, and the 2026 Canadian Candida auris IPC emergency.",
    },
    {
      index: 3,
      title:
        "Cryptococcus neoformans & Vancouver Island C. gattii: CrAg LFA, Urease, Birdseed & CGB",
      startSec: 780,
      analogyId: "mb8-a2",
      treeId: "mb8-tree-2",
      summary:
        "Michener MI905 Module 4 Unit 1 Cryptococcus CSF workup: pigeon-dropping C. neoformans vs. Vancouver Island tree-endemic C. gattii, CrAg lateral flow gold standard replacing insensitive India Ink halos, Christensen Urease positivity, Birdseed/Niger Seed phenoloxidase brown-black colonies, cycloheximide inhibition trap, and CGB blue differentiation.",
    },
    {
      index: 4,
      title:
        "KOH/Calcofluor, Aspergillus vs. Mucorales Emergency, Dermatophytes & Thermal Dimorphics",
      startSec: 1040,
      analogyId: "mb8-a3",
      treeId: "mb8-tree-2",
      summary:
        "10–20% KOH and Calcofluor White chitin fluorescence, Aspergillus fumigatus (45° septate hyphae) vs. Mucorales (90° broad pauciseptate DKA emergency — mince tissue, never grind!), dermatophytes (Trichophyton, Microsporum, Epidermophyton + DTM red), and thermal dimorphics (Histoplasma, NW Ontario Blastomyces, Sporothrix, and Coccidioides CL3 BSC stop-sign).",
    },
    {
      index: 5,
      title:
        "2026 Canadian TB & Mycology Biosafety Wrap-Up & 5-Question Rapid-Fire Oral Drill",
      startSec: 1300,
      analogyId: "mb8-a3",
      treeId: "mb8-tree-2",
      summary:
        "Modern 2026 Canadian shift to GeneXpert MTB/RIF, MALDI-TOF MS, molecular sequencing, and PHAC/CNISP notifiable pathogen reporting, followed by Sam's 5-question rapid-fire oral CAMLPR drill covering every Mycobacteriology and Clinical Mycology exam trap.",
    },
  ],
  podcastTranscript: [
    // ==================== CHAPTER 0 (10 turns) ====================
    {
      id: "mb8-t01",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Welcome back to Clinical Microbiology Module Eight! I am Dr. Maya, here with Sam for one of the highest-stakes biosafety and diagnostic benches in any Canadian hospital laboratory: Mycobacteriology and Clinical Mycology. From negative-pressure tuberculosis containment to twenty twenty-six Candida auris outbreaks, let us make every stain, culture, and hazard rule second nature.",
    },
    {
      id: "mb8-t02",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Maya, this module always makes exam candidates sweat because one slip on the tuberculosis or dimorphic fungi bench is not just a missed grade, it is a real laboratory-acquired infection! Let us start with our first big analogy: the Containment Level Three Negative-Pressure TB Vault. Why do mycobacteria refuse a routine Gram stain?",
    },
    {
      id: "mb8-t03",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Picture a vault wrapped in thick waterproof candle wax! Mycobacteria pack their cell walls with ultra-long-chain mycolic acids. Ordinary water-based Gram dyes simply bead off that waxy armour, leaving mycobacteria unstained or faintly ghostly. That same lipid shield makes them slow growers, hardy against drying, and resistant to ordinary disinfectants, requiring specialized acid-fast staining!",
    },
    {
      id: "mb8-t04",
      speaker: "Sam",
      chapterIndex: 0,
      text: "And remember the mycolic acid chain-length ladder from Harr and Elsevier! Mycobacterium carries the longest chains, making it strongly acid-fast with harsh three percent acid-alcohol. Nocardia carries medium chains, making those beaded branching Gram-positive filaments partially acid-fast using modified Kinyoun with gentle one percent sulfuric acid. Corynebacterium has the shortest chains and stays completely non-acid-fast!",
    },
    {
      id: "mb8-t05",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Brilliant chain-length anchor, Sam! Now lock in Public Health Agency of Canada biosafety rules for propagating Mycobacterium tuberculosis complex. Under the Canadian Biosafety Standard, culturing and manipulating M tuberculosis requires Containment Level Three: inward negative airflow so aerosols never drift into hallways, HEPA exhaust filtration, fit-tested N ninety-five respirators or PAPRs, and certified Class Two biosafety cabinets!",
    },
    {
      id: "mb8-t06",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Do not forget the classic CAMLPR centrifugation safety question! Whenever you spin sputum or mycobacterial tubes to concentrate acid-fast bacilli, you must use sealed aerosol-tight centrifuge safety cups or sealed rotors, and you must load AND open those sealed cups strictly inside the Class Two biosafety cabinet. Never pop a tube open on the open bench!",
    },
    {
      id: "mb8-t07",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Exactly right! Now walk through sputum processing before we even touch a slide or broth. Sputum is loaded with thick sticky mucus and fast-growing oral bacteria that would overgrow slow tuberculosis in twenty-four hours. That is why we run N A L C sodium hydroxide digestion and decontamination: two distinct chemicals doing two distinct jobs.",
    },
    {
      id: "mb8-t08",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Let me split those two jobs cleanly! N-acetyl-L-cysteine, or N A L C, is the mucolytic agent that breaks disulfide bonds to liquefy thick sputum mucus and free trapped bacilli. Two percent sodium hydroxide is the harsh alkaline decontaminant that kills fast-growing normal respiratory flora while waxy mycobacteria survive, as long as we watch the clock!",
    },
    {
      id: "mb8-t09",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Watch the clock like a hawk! Limit sodium hydroxide exposure strictly to fifteen minutes, then immediately neutralize with pH six point eight phosphate buffer and centrifuge. Leave sodium hydroxide on too long and it kills the tuberculosis too, causing false-negative cultures! And remember: normally sterile fluids like cerebrospinal or pleural fluid skip sodium hydroxide decontamination completely.",
    },
    {
      id: "mb8-t10",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Now onto acid-fast staining! Why do Canadian TB reference labs screen primary smears with Auramine-Rhodamine fluorescence first instead of Ziehl-Neelsen? Because glowing bright yellow-orange bacilli pop against a dark field so you can scan fast at low power, two hundred fifty times magnification, then confirm positives with hot Ziehl-Neelsen or cold Kinyoun carbolfuchsin under oil immersion!",
    },

    // ==================== CHAPTER 1 (10 turns) ====================
    {
      id: "mb8-t11",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Spot on! Auramine-Rhodamine is faster and more sensitive for screening, and classic carbolfuchsin methods confirm those red bacilli against a methylene blue counterstain: Ziehl-Neelsen uses heat steaming to drive primary dye through mycolic wax, whereas Kinyoun uses higher phenol concentration cold without heat. After staining, we always inoculate BOTH a liquid and a solid mycobacterial culture medium!",
    },
    {
      id: "mb8-t12",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Why double up with both liquid and solid media? Automated liquid M G I T nine sixty tubes contain enriched Middlebrook seven H nine broth plus a PANTA antibiotic cocktail that blocks contaminating bacteria and fungi, plus an oxygen-sensitive fluorescent sensor that flags growth in just one to two weeks, way faster than old egg slants!",
    },
    {
      id: "mb8-t13",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Yes! M G I T nine sixty cuts turnaround time dramatically, while pairing it with solid Lowenstein-Jensen egg-based slants or Middlebrook agar lets us verify colony morphology, spot mixed N T M infections, and catch rare strains that miss broth. Remember malachite green inside Lowenstein-Jensen slants inhibits contaminating flora while giving classic rough, dry, buff cauliflower tuberculosis colonies in three to six weeks!",
    },
    {
      id: "mb8-t14",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Hold cultures for six to eight weeks before signing out negative, and check for serpentine cording on smear! Wait, Maya: what if an immigrant patient has a chronic skin biopsy that is strongly positive on acid-fast smear, yet ZERO colonies grow on any broth or slant after eight full weeks?",
    },
    {
      id: "mb8-t15",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Classic Harr exam gem: Mycobacterium leprae! The agent of Hansen disease stains acid-fast in slit-skin smears yet cannot be cultivated on any artificial laboratory medium. Meanwhile, for culturable Mycobacterium tuberculosis complex, remember the legendary classic biochemical triad: Niacin POSITIVE, Nitrate reduction POSITIVE, and sixty-eight degrees Celsius Heat-Stable Catalase NEGATIVE!",
    },
    {
      id: "mb8-t16",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Niacin positive, nitrate positive, heat-stable catalase negative equals classic Mycobacterium tuberculosis, whereas Mycobacterium bovis is niacin negative, nitrate negative, and naturally resistant to pyrazinamide! Now update us for twenty twenty-six Canadian practice: how has rapid molecular GeneXpert M T B R I F changed our pulmonary TB workflow?",
    },
    {
      id: "mb8-t17",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "GeneXpert M T B R I F is a game-changer! Directly from sputum inside a closed cartridge within two hours, real-time P C R detects Mycobacterium tuberculosis complex D N A AND screens the rpoB gene for rifampin resistance, our key surrogate marker for multidrug-resistant tuberculosis! That drives instant airborne isolation, public health notification, and rapid therapy!",
    },
    {
      id: "mb8-t18",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Wait, give us the huge twenty twenty-six GeneXpert exam trap! Can a clinician order repeat GeneXpert sputum testing after two months of TB therapy to prove the patient is cured? NO! Nucleic acid amplification detects dead, nonviable bacterial D N A for months, so smear and culture remain mandatory to monitor cure and run full drug susceptibility!",
    },
    {
      id: "mb8-t19",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Pure gold! Now let us cruise through the four Runyon groups of Nontuberculous Mycobacteria, or N T M, even though modern Canadian reference labs identify them via MALDI-TOF or gene sequencing. Group One Photochromogens turn bright yellow ONLY after light exposure: think Mycobacterium kansasii with classic red crossbars and Mycobacterium marinum causing thirty-degree-Celsius aquarium finger granulomas!",
    },
    {
      id: "mb8-t20",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Group Two Scotochromogens make yellow-orange pigment even in the dark, led by Mycobacterium gordonae, the famous tap-water contaminant! Group Three Nonphotochromogens stay buff regardless of light, starring Mycobacterium avium complex, or M A C, in H I V and chronic lung disease! And Group Four Rapid Growers pop up in under seven days: fortuitum, chelonae, and notoriously multidrug-resistant Mycobacterium abscessus!",
    },

    // ==================== CHAPTER 2 (10 turns) ====================
    {
      id: "mb8-t21",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Now let us swing over to Clinical Mycology, grounded directly in Michener M I nine zero five Module Four Units One and Two plus twenty twenty-six Canadian surveillance! First, hit that famous blood culture operational trap from our clinical case bank: an anaerobic blood culture bottle suspected to hold Candida albicans shows no growth after five days. What happened?",
    },
    {
      id: "mb8-t22",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Never sign that patient out negative! Clinically important yeasts like Candida albicans require oxygen for vigorous bloodstream recovery and routinely fail to grow inside strictly anaerobic blood culture bottles! The proper bench action is to collect or inoculate an aerobic blood culture bottle, or a dedicated mycolytic fungal bottle, because yeasts are aerobic oxygen lovers!",
    },
    {
      id: "mb8-t23",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Yes! Always verify aerobic bottle collection whenever candidemia is suspected. Now picture the Candida family on our mycology bench. Roughly eighty percent of healthy humans carry Candida in the gut, and Candida albicans drives most mucocutaneous thrush, vaginitis, and invasive nosocomial bloodstream infections. How do we identify Candida albicans rapidly in just two to three hours?",
    },
    {
      id: "mb8-t24",
      speaker: "Sam",
      chapterIndex: 2,
      text: "The Germ Tube test! Suspend a light yeast inoculum in half a millilitre of serum and incubate at thirty-seven degrees Celsius for strictly two to three hours. Under microscopy, a true Candida albicans germ tube sprouts straight out of the mother yeast cell with parallel sides and NO constriction at the base, like a tiny garden hose!",
    },
    {
      id: "mb8-t25",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Watch two giant germ tube traps! Incubate past three hours and Candida tropicalis starts sprouting pseudohyphae that fool hurried eyes, except pseudohyphae ALWAYS show a pinched constriction right at the neck! Second, Candida dubliniensis is also germ-tube positive from H I V oral thrush, yet grows poorly at forty-two degrees Celsius and develops fluconazole resistance!",
    },
    {
      id: "mb8-t26",
      speaker: "Sam",
      chapterIndex: 2,
      text: "And confirm Candida albicans morphology on Cornmeal Tween eighty agar using the Dalmau coverslip technique, or on Oxgall bile agar! You see pseudohyphae, clusters of budding blastoconidia, and unmistakable large, round, thick-walled terminal chlamydospores! Plus on chromogenic CHROMagar Candida, Candida albicans lights up bright emerald green so you can spot mixed yeast infections instantly!",
    },
    {
      id: "mb8-t27",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Now spotlight a huge twenty twenty-six taxonomy and antifungal stewardship update! Old Torulopsis glabrata became Candida glabrata, and modern fungal taxonomy renames it Nakaseomyces glabratus! On cornmeal agar, it produces tiny oval budding blastoconidia ONLY with ZERO pseudohyphae! Clinically, it carries intrinsic reduced susceptibility to fluconazole, so clinicians often start echinocandins for severe bloodstream disease!",
    },
    {
      id: "mb8-t28",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Do not forget Candida krusei, renamed Pichia kudriavzevii, which is completely intrinsically resistant to fluconazole! Now sound every Canadian hospital alarm bell for twenty twenty-six: Candida auris! Why is Candida auris treated like a five-alarm Infection Prevention and Control emergency across Canada right now?",
    },
    {
      id: "mb8-t29",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Candida auris is the nightmare hospital super-yeast! It is frequently multidrug-resistant across azoles, amphotericin B, and even echinocandins, colonizes patient axilla and groin skin for months, and clings stubbornly to hospital bedrails and equipment. Worse still, older commercial biochemical cards routinely misidentify Candida auris as Candida haemulonii, Candida famata, Candida sake, or Rhodotorula!",
    },
    {
      id: "mb8-t30",
      speaker: "Sam",
      chapterIndex: 2,
      text: "So whenever an unusual Candida haemulonii pops off an older card, Canadian labs MUST confirm via updated MALDI-TOF mass spectrometry or ribosomal sequencing! Confirming Candida auris triggers immediate Contact Precautions in a private room, sporicidal or hydrogen-peroxide disinfection because routine quaternary ammonium wipes FAIL, antifungal susceptibility testing, colonization screening, and provincial Public Health notification!",
    },

    // ==================== CHAPTER 3 (10 turns) ====================
    {
      id: "mb8-t31",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Every single Canadian hospital technologist needs that Candida auris protocol wired into muscle memory! Now flip to Michener M I nine zero five Module Four Unit One for our second powerhouse yeast: Cryptococcus neoformans and its famous Canadian West Coast cousin, Cryptococcus gattii. Picture a yeast wearing a giant slippery winter parka!",
    },
    {
      id: "mb8-t32",
      speaker: "Sam",
      chapterIndex: 3,
      text: "That giant slippery parka is its thick mucopolysaccharide capsule, which blocks macrophage phagocytosis and makes colonies look creamy and drippingly mucoid on Sabouraud agar! Compare their natural habitats for the exam: Cryptococcus neoformans thrives worldwide in aged pigeon and bird droppings, attacking immunocompromised hosts like advanced H I V patients with subacute meningitis.",
    },
    {
      id: "mb8-t33",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "And where does Cryptococcus gattii make huge Canadian headlines? Originally linked with tropical Eucalyptus trees, Cryptococcus gattii became established right here in Canada on Vancouver Island and coastal British Columbia around Douglas fir and coastal cedar trees! Crucially, unlike C neoformans, Cryptococcus gattii frequently causes serious pulmonary nodules and meningitis in healthy, immunocompetent Canadians!",
    },
    {
      id: "mb8-t34",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Let us run the cerebrospinal fluid diagnostic bench! For decades, textbooks loved the India Ink wet prep, where carbon particles cannot penetrate the thick capsule, creating a glowing clear halo around narrow-based budding yeast cells. Wait: if India Ink comes back negative on a suspected cryptococcal meningitis C S F, can we rule it out?",
    },
    {
      id: "mb8-t35",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Absolutely NOT! India Ink sensitivity sits around fifty to sixty percent and lymphocytes or red cells can mimic yeast halos. In twenty twenty-six Canadian laboratories, the undisputed gold standard is the Cryptococcal Antigen lateral flow assay, or C r A g L F A, on C S F and serum! Sensitivity tops ninety-five percent, delivering results in ten minutes!",
    },
    {
      id: "mb8-t36",
      speaker: "Sam",
      chapterIndex: 3,
      text: "And remember two neat antigen quality caveats from Michener Unit One! First, ultra-high fungal burdens can trigger a false-negative prozone hook effect, fixed by diluting the specimen. Second, older latex agglutination tests needed pronase pretreatment to prevent rheumatoid factor false positives, which modern lateral flow dipsticks dramatically minimize!",
    },
    {
      id: "mb8-t37",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Now catch a massive culture media trap! When you inoculate C S F sediment for fungal culture, NEVER rely solely on Mycosel or Mycobiotic agar containing cycloheximide! Why? Because cycloheximide actively INHIBITS Cryptococcus neoformans, along with Aspergillus and Mucorales! Always pair selective plates with cycloheximide-free Sabouraud dextrose agar or brain heart infusion agar!",
    },
    {
      id: "mb8-t38",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Once mucoid cream yeast colonies appear at thirty-seven degrees Celsius, hit them with three classic bench checks! First, Cornmeal agar shows narrow-based round budding yeasts with NO true pseudohyphae. Second, Christensen Urea turns bright pink: Cryptococcus is UREASE POSITIVE, immediately separating it from urease-negative Candida species!",
    },
    {
      id: "mb8-t39",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Third, streak Birdseed agar, also called Niger Seed or Guizotia abyssinica agar! Cryptococcus neoformans and C gattii express phenoloxidase, also called laccase, which converts caffeic acid in birdseed into dark melanin, turning colonies rich brown-black while Candida stays plain white! You can even run a rapid caffeic acid disk test right on the bench!",
    },
    {
      id: "mb8-t40",
      speaker: "Sam",
      chapterIndex: 3,
      text: "And the final Canadian clincher to split Vancouver Island Cryptococcus gattii from C neoformans: Canavanine-Glycine-Bromothymol Blue agar, or C G B! Cryptococcus gattii resists canavanine and utilizes glycine to release ammonia, flipping the agar vivid cobalt BLUE, whereas Cryptococcus neoformans leaves C G B unchanged yellow-green! Remember systemic therapy relies on amphotericin B plus flucytosine followed by fluconazole!",
    },

    // ==================== CHAPTER 4 (10 turns) ====================
    {
      id: "mb8-t41",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Now let us tackle molds, dermatophytes, and our high-hazard thermal dimorphic fungi! Start with direct microscopy of skin scrapings, nails, hair, or deep tissue. Ten to twenty percent potassium hydroxide, or K O H, dissolves human keratin and debris while leaving fungal chitin walls intact. Pair it with Calcofluor White fluorescent dye, which binds cell-wall chitin and glows brilliant blue-white under ultraviolet light!",
    },
    {
      id: "mb8-t42",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Calcofluor White spots hyphae ten times faster than plain K O H! Now compare the two biggest invasive hyaline molds on every hospital bench: Aspergillus fumigatus versus the Mucorales group, like Rhizopus and Mucor. Tell me the angle and septation rule that literally saves lives in the emergency room!",
    },
    {
      id: "mb8-t43",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Picture neat forty-five-degree tree branches versus wide messy ninety-degree plumbing pipes! Aspergillus fumigatus forms uniform, narrow, SEPTATE hyphae branching dichotomously at sharp forty-five-degree acute angles, with a swollen vesicle topped by a single uniseriate row of phialides over the upper two-thirds and blue-green spores growing even at forty-five degrees Celsius!",
    },
    {
      id: "mb8-t44",
      speaker: "Sam",
      chapterIndex: 4,
      text: "By contrast, Mucorales like Rhizopus and Mucor form broad, twisted, ribbon-like PAUCISEPTATE or aseptate hyphae branching at wide ninety-degree right angles! In a patient with diabetic ketoacidosis and a black necrotic nasal or palatal eschar, seeing broad ninety-degree ribbon hyphae is a STAT rhino-orbital-cerebral mucormycosis emergency requiring an immediate critical call to surgery and infectious diseases!",
    },
    {
      id: "mb8-t45",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "AND lock in the number-one pre-analytical tissue processing trap for Mucorales! NEVER grind or homogenize biopsy tissue in a tissue grinder when fungal mucormycosis is on the differential! Because Mucorales hyphae lack regular cross-walls, mechanical grinding shreds them like burst water balloons and kills culture viability. Always MINCE tissue gently with a sterile scalpel!",
    },
    {
      id: "mb8-t46",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Quick microscopy split inside Mucorales: fast cotton-candy lid-lifter Rhizopus anchors its sporangiophores with root-like nodal rhizoids directly underneath, whereas Mucor has ZERO rhizoids! Now give us the lightning memory trick for the three dermatophyte genera that turn Dermatophyte Test Medium bright RED via alkaline metabolites!",
    },
    {
      id: "mb8-t47",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Use the body-site and macroconidia grid! Trichophyton hits ALL three sites, skin, hair, and nails, showing abundant teardrop microconidia and rare smooth pencil-shaped macroconidia. Microsporum hits skin and hair, NOT nails, showing spindle-shaped rough thick-walled echinulate macroconidia. And Epidermophyton floccosum hits skin and nails, NOT hair, forming smooth club-shaped beaver-tail macroconidia in clusters with ZERO microconidia!",
    },
    {
      id: "mb8-t48",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Now shift into high-alert biosafety gear for the four classic Thermal Dimorphic Fungi! Remember the rhyme: Mold in the Cold at twenty-five degrees Celsius, Yeast in the Heat at thirty-seven degrees Celsius! Hit our Canadian endemic star first: Blastomyces dermatitidis, famous right around Northwestern Ontario, Kenora, Thunder Bay, and Manitoba!",
    },
    {
      id: "mb8-t49",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Blastomyces loves moist soil and rotting wood near rivers: at twenty-five degrees it grows mold with oval lollipop microconidia, while at thirty-seven degrees in tissue it forms large thick doubly-refractile yeasts with iconic single BROAD-BASED BUDDING! Compare Histoplasma capsulatum from bird or bat caves in the St Lawrence Valley: twenty-five-degree tuberculate sunburst macroconidia, and tiny intracellular yeasts stuffed inside macrophages! Plus Sporothrix schenckii from rose thorns: flowerette conidia and cigar-shaped yeasts!",
    },
    {
      id: "mb8-t50",
      speaker: "Sam",
      chapterIndex: 4,
      text: "And NOW hit the biggest biosafety stop-sign in all of Clinical Mycology: Coccidioides immitis and posadasii in travelers from Arizona or Mexico! In tissue you see giant spherules packed with endospores, but on a twenty-five-degree plate it makes tiny airborne barrel-shaped arthroconidia! NEVER open a suspect plate on an open bench, NEVER do a slide culture, tape it shut inside a Class Two B S C, use screw-cap slants instead of plates, and refer immediately to a Containment Level Three reference lab!",
    },

    // ==================== CHAPTER 5 (10 turns) ====================
    {
      id: "mb8-t51",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Before our five-question rapid-fire oral drill, let us nail the twenty twenty-six Canadian modernization picture! Today, provincial reference laboratories replace slow risky biochemical TB batteries and hazardous dimorphic thermal mold-to-yeast conversions with rapid GeneXpert M T B R I F, updated MALDI-TOF mass spectrometry, urinary and serum fungal antigen E I As, and I T S ribosomal or whole-genome sequencing!",
    },
    {
      id: "mb8-t52",
      speaker: "Sam",
      chapterIndex: 5,
      text: "That protects technologists from aerosol hazards while cutting turnaround times from weeks down to hours! Alright Maya, I am locked in and ready to pass the CAMLPR oral bench gauntlet. Fire away with five rapid-fire questions covering every mycobacteriology and mycology trap!",
    },
    {
      id: "mb8-t53",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Question One! A technologist decontaminates sputum using N A L C with two percent sodium hydroxide, gets pulled away to answer phones for forty-five minutes before adding phosphate buffer, and opens the centrifuge cup on the open bench. Name BOTH critical errors!",
    },
    {
      id: "mb8-t54",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Error one: leaving two percent sodium hydroxide on for forty-five minutes instead of fifteen minutes before pH six point eight buffer neutralization kills the mycobacteria, risking false-negative cultures! Error two: sealed centrifuge safety cups MUST be loaded and opened strictly inside a certified Class Two biosafety cabinet to prevent infectious tuberculosis aerosols!",
    },
    {
      id: "mb8-t55",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Nailed both! Question Two: An aquarium hobbyist cuts his finger cleaning a fish tank. A skin biopsy grows acid-fast bacilli optimally at thirty degrees Celsius, turns bright yellow ONLY after exposure to light, and tests nitrate negative. Name the Runyon group and exact species!",
    },
    {
      id: "mb8-t56",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Runyon Group One Photochromogen, Mycobacterium marinum! Yellow pigment triggered strictly by light plus optimal cutaneous growth at thirty degrees Celsius with fish-tank exposure separates it cleanly from thirty-seven-degree Mycobacterium kansasii and tap-water scotochromogen Mycobacterium gordonae!",
    },
    {
      id: "mb8-t57",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Question Three! An I C U patient transferred from abroad grows a yeast from urine that an older commercial card calls Candida haemulonii, yet MALDI-TOF confirms Candida auris. Give me the three non-negotiable twenty twenty-six Canadian hospital actions!",
    },
    {
      id: "mb8-t58",
      speaker: "Sam",
      chapterIndex: 5,
      text: "First, notify the clinician and Infection Prevention and Control immediately for strict Contact Precautions in a private room and colonization screening! Second, mandate sporicidal or hydrogen-peroxide environmental disinfection because standard quaternary ammonium cleaners fail against Candida auris! Third, run antifungal susceptibility testing and notify provincial Public Health and C N I S P!",
    },
    {
      id: "mb8-t59",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Question Four and Question Five combo! Four: A Vancouver Island resident has C S F negative by India Ink, positive by C r A g lateral flow, urease positive, brown-black on Birdseed agar, and bright cobalt BLUE on C G B agar. Five: A diabetic ketoacidosis sinus biopsy shows broad ninety-degree pauciseptate hyphae. Give me the organism, tissue prep rule, and immediate action!",
    },
    {
      id: "mb8-t60",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Question Four is Vancouver Island endemic Cryptococcus gattii, proving C r A g lateral flow crushes insensitive India Ink and C G B blue splits gattii from neoformans! Question Five is a STAT Mucorales rhino-orbital-cerebral emergency: gently MINCE tissue with a scalpel, NEVER grind it, and telephone the surgeon and infectious diseases team immediately! What an awesome module, Maya. See everyone in Module Nine!",
    },
  ],
  analogies: [
    {
      id: "mb8-a1",
      title:
        "CL3 Negative-Pressure TB Vault — Mycobacteriology Biosafety, NALC-NaOH, Staining, Culture & NTM",
      metaphorTitle:
        "The Wax-Armoured CL3 Negative-Pressure Vault: Digestion Timer, Glow-in-the-Dark Screen & Runyon Colour Wheel",
      everydayParallel:
        "Picture Mycobacterium tuberculosis locked inside a high-security bank vault under inward negative air suction: air rushes IN through HEPA filters and never leaks out into the hall, staff suit up in N95/PAPR respirators, and every sealed centrifuge safety cup is opened strictly inside the Class II BSC airlock! Because TB wears a thick waterproof candle-wax coat of mycolic acids, regular Gram stain rolls right off. Before culture, we wash thick sputum with NALC (liquid Drano for mucus) plus 2% NaOH (bleach-style weed killer for fast flora) on a strict 15-minute kitchen timer so we don't kill TB too! Then we switch off the lights for bright glowing Auramine-Rhodamine fluorescent screening, confirm red rods with Ziehl-Neelsen/Kinyoun, drop it into speedy liquid MGIT 960 + malachite-green LJ slants, run 2-hour GeneXpert rpoB radar, and spin the Runyon NTM Colour Wheel (light-triggered yellow, always-yellow, plain buff, and <7-day speedsters)!",
      labReality:
        "Longest-chain mycolic acids render Mycobacterium strongly acid-fast (vs. intermediate-chain partially acid-fast Nocardia requiring modified Kinyoun + 1% H₂SO₄, and short-chain non-acid-fast Corynebacterium). PHAC Canadian Biosafety Standard mandates CL3 containment (negative airflow, HEPA exhaust, N95/PAPR, Class II BSC, sealed centrifuge safety cups loaded/opened ONLY inside BSC) for propagating MTBC. Sputum processing uses NALC (mucolytic) + 2% NaOH (decontaminant) for strictly 15 min, then pH 6.8 phosphate buffer neutralization and centrifugation (sterile sites like CSF/pleural fluid skip NaOH!). Primary screen: Auramine-Rhodamine fluorescent stain (250× scan, 400× confirm — fastest, highest sensitivity) confirmed by Ziehl-Neelsen (hot carbolfuchsin) or Kinyoun (cold high-phenol carbolfuchsin), 3% acid-alcohol decolorizer, methylene blue counterstain (1000×). Dual culture: liquid MGIT 960 (Middlebrook 7H9 + PANTA + O₂-quenched fluorophore; 1–2 weeks) + solid Löwenstein-Jensen (malachite green inhibits contaminants; rough dry buff cauliflower MTBC colonies with serpentine cording in 3–6 weeks; hold 6–8 weeks; note non-cultivatable M. leprae). Classic M. tuberculosis triad: Niacin(+), Nitrate(+), 68°C Heat-Stable Catalase(−). 2026 GeneXpert MTB/RIF detects MTBC DNA + rpoB rifampin resistance in 2 h (do NOT use for treatment-cure monitoring — detects dead DNA!). Runyon NTM: Group I Photochromogens (M. kansasii red crossbars; M. marinum 30°C aquarium), Group II Scotochromogens (M. gordonae tap-water contaminant), Group III Nonphotochromogens (MAC: M. avium complex), Group IV Rapid Growers (<7 d: M. fortuitum, M. abscessus MDR, M. chelonae).",
      svgType: "biosafety-levels",
      keyTakeaways: [
        "PHAC CL3 TB Biosafety: Negative airflow, HEPA exhaust, N95/PAPR, certified Class II BSC, and aerosol-tight sealed centrifuge safety cups loaded & opened STRICTLY inside the BSC!",
        "NALC-NaOH Digestion-Decontamination: NALC liquefies sputum mucin + 2% NaOH kills contaminating flora — strictly 15 min + pH 6.8 phosphate buffer neutralization (over-exposure kills AFB!). Sterile fluids (CSF/pleural) SKIP NaOH!",
        "Staining Hierarchy: Auramine-Rhodamine fluorescent (fastest, most sensitive low-power 250× screen) confirmed by Ziehl-Neelsen (hot) or Kinyoun (cold) carbolfuchsin (3% acid-alcohol, methylene blue). Nocardia = modified Kinyoun + 1% H₂SO₄!",
        "Culture + MTBC Classic ID + GeneXpert: Liquid MGIT 960 (1–2 wk) + Solid LJ (malachite green; buff cauliflower 3–6 wk). M. tuberculosis = Niacin(+), Nitrate(+), 68°C Catalase(−). GeneXpert MTB/RIF = 2 h MTBC + rpoB rifampin-R (never for cure monitoring!).",
        "Runyon NTM Wheel: I Photochromogen (M. kansasii, M. marinum 30°C fish tank), II Scotochromogen (M. gordonae tap water), III Nonphotochromogen (MAC), IV Rapid Growers <7 d (M. fortuitum, M. abscessus, M. chelonae). Smear+/No growth @ 8 wk = M. leprae!",
      ],
      canadaUpdate2026: {
        title:
          "2026 Canadian TB Standards: GeneXpert MTB/RIF, MALDI-TOF/WGS Replacing Legacy Biochemicals & PHAC CL3",
        legacyNote:
          "Older mycobacteriology benches relied on slow 6-to-8-week LJ subcultures and manual toxic biochemical tubes (niacin strips, nitrate, Tween 80, catalase) for MTBC/NTM identification.",
        modernRule:
          "Under 2026 Canadian Tuberculosis Standards (8th Ed.) and PHAC Canadian Biosafety Standard, direct sputum NAAT (GeneXpert MTB/RIF) delivers 2-hour MTBC + rpoB rifampin-resistance screening (always paired with MGIT + solid culture for full DST and cure monitoring), MALDI-TOF MS / hsp65-rpoB sequencing / WGS replaces legacy biochemical batteries, MTBC propagation requires CL3 containment, and all active TB cases are mandatorily reportable to provincial Public Health!",
      },
      sourceCitation:
        "PHAC Canadian Biosafety Standard (3rd Ed., CL3); Canadian Tuberculosis Standards (8th Ed.); CLSI M48; Elsevier & Harr Mycobacteriology; CAMLPR SF-1, SF-2, PT-5, PT-6, EI-1, RC-7.",
    },
    {
      id: "mb8-a2",
      title:
        "Clinical Yeasts — Candida albicans, Nakaseomyces glabratus, 2026 Candida auris IPC & Cryptococcus",
      metaphorTitle:
        "The Oxygen-Hungry Yeast Club: Hose-Neck Germ Tubes, Super-Sticky C. auris & Parka-Wrapped Cryptococcus",
      everydayParallel:
        "Think of clinical yeasts as oxygen-loving nightclub VIPs: trap Candida albicans inside an airless anaerobic blood culture bottle and it refuses to show up at all—you MUST give it an aerobic or fungal bottle! Once on the bench, Candida albicans proves its ID in 2–3 hours at 37°C by shooting out a smooth garden-hose Germ Tube with NO pinch at the neck (unlike constricted C. tropicalis!), growing round thick-walled terminal chlamydospores on Cornmeal agar and glowing emerald green on CHROMagar. Tiny Nakaseomyces glabratus skips pseudohyphae completely and shrugs off fluconazole. Meanwhile, 2026 hospital super-villain Candida auris disguises itself as C. haemulonii on older cards, clings to skin and rails, laughs at routine quat wipes, and demands MALDI-TOF, sporicidal bleach/H₂O₂, and immediate IPC lockdown! Across the room sits Cryptococcus wrapped in a thick mucopolysaccharide winter parka: rapid CrAg lateral flow spots its coat far better than fuzzy India Ink halos, Urease flashes hot pink, Birdseed agar paints it brown-black, and Vancouver Island's own C. gattii flips CGB agar electric cobalt blue!",
      labReality:
        "Yeasts require aerobic conditions for reliable blood culture recovery (anaerobic bottles fail to grow C. albicans → use aerobic or dedicated fungal bottles). Candida albicans: Germ Tube(+) in serum at 37°C × 2–3 h with parallel walls and NO constriction at base (vs. C. tropicalis constricted pseudohyphae; C. dubliniensis is also germ-tube+ but grows poorly at 42–45°C and resists fluconazole); Cornmeal-Tween 80 (Dalmau) / Oxgall agar = pseudohyphae + blastoconidia + round thick-walled terminal chlamydospores; CHROMagar Candida = emerald green. Candida glabrata (2026 taxonomy: Nakaseomyces glabratus; formerly Torulopsis glabrata): tiny blastoconidia ONLY, NO pseudohyphae, germ tube(−), intrinsic reduced azole susceptibility. Candida auris (2026 Canadian IPC emergency): MDR yeast persisting on skin/surfaces, misidentified by legacy biochemical cards as C. haemulonii / C. famata / C. sake / Rhodotorula → requires updated MALDI-TOF MS or ITS/D1-D2 sequencing, immediate Contact Precautions (single room), sporicidal / hydrogen-peroxide / chlorine disinfection (quats FAIL!), CLSI M27/M60 AST, colonization screening, and provincial Public Health / PHAC CNISP notification. Cryptococcus neoformans (aged pigeon droppings; opportunistic meningitis) & C. gattii (endemic Vancouver Island / coastal BC trees; infects immunocompetent hosts): thick capsule, narrow-based budding, NO pseudohyphae, CrAg lateral flow assay (gold standard, >95% sensitivity vs. ~50–60% India Ink halo; watch prozone hook!), Christensen Urease(+), Birdseed/Niger Seed Agar brown-black colonies (phenoloxidase/laccase), inhibited by cycloheximide (NEVER rely solely on Mycosel!), and CGB agar cobalt BLUE = C. gattii (vs. unchanged yellow-green = C. neoformans).",
      svgType: "myco-tb-fungi",
      keyTakeaways: [
        "Obligate Aerobic Blood Culture Rule: Candida albicans fails to grow in strictly anaerobic blood culture bottles — always ensure aerobic or dedicated fungal bottles are collected/incubated!",
        "Candida albicans Fingerprint: Germ Tube(+) at 37°C × 2–3 h with NO base constriction + Cornmeal/Oxgall terminal chlamydospores + CHROMagar emerald green (vs. C. dubliniensis poor growth @ 42°C; C. tropicalis constricted base!).",
        "Nakaseomyces glabratus (formerly C. glabrata): Tiny blastoconidia ONLY, NO pseudohyphae, germ tube(−), intrinsic reduced susceptibility to azoles (echinocandins preferred for severe candidemia; C. krusei [Pichia kudriavzevii] intrinsically fluconazole-R).",
        "2026 Candida auris Canadian IPC Alert: Mis-ID'd on legacy cards as C. haemulonii → confirm via MALDI-TOF MS / sequencing! Immediate Contact Precautions, sporicidal/H₂O₂ disinfection (quats FAIL!), CLSI AST, screening, & Public Health / CNISP reporting!",
        "Cryptococcus neoformans vs. Vancouver Island C. gattii: CrAg LFA gold standard (crushes insensitive India Ink!), Urease(+), Birdseed brown-black (phenoloxidase), INHIBITED by cycloheximide (avoid Mycosel alone!), CGB cobalt BLUE = C. gattii!",
      ],
      canadaUpdate2026: {
        title:
          "2026 Canadian Candida auris IPC Emergency, Nakaseomyces glabratus Taxonomy & Vancouver Island C. gattii CrAg LFA",
        legacyNote:
          "Older MI905 modules focused on India Ink / latex agglutination for Cryptococcus, listed C. glabrata without modern taxonomy, and predated hospital Candida auris transmission in Canada.",
        modernRule:
          "In 2026 Canadian hospitals, CrAg lateral flow assay replaces India Ink as the gold-standard CSF/serum cryptococcal test (with C. gattii endemic surveillance on Vancouver Island/BC via CGB/MALDI-TOF), Candida glabrata is updated to Nakaseomyces glabratus, and suspected Candida auris (often miscalled C. haemulonii on older panels) mandates updated MALDI-TOF MS confirmation, immediate Contact Precautions, sporicidal/H₂O₂ disinfection, and mandatory PHAC CNISP / provincial Public Health notification!",
      },
      sourceCitation:
        "Michener MI905 Module 4 Unit 1 (Cryptococcus, 2023) & Unit 2 (Candida, 2023); PHAC CNISP Candida auris IPC Guidance; CLSI M27/M60; BC CDC Cryptococcus gattii Surveillance; CAMLPR PT-6, EI-1, RC-3, RC-7.",
    },
    {
      id: "mb8-a3",
      title:
        "Molds, Dermatophytes & Thermal Dimorphic Fungi (25°C Mold / 37°C Yeast)",
      metaphorTitle:
        "45° Pruning Shears vs. 90° Burst Pipes, Red DTM Hairdressers & the Coccidioides BSC Stop-Sign",
      everydayParallel:
        "Walk onto the filamentous mycology bench with three vivid snapshots! First, dissolve skin keratin in 10–20% KOH and light up chitin walls neon blue-white with Calcofluor White. Second, inspect invasive tissue hyphae like emergency plumbers: Aspergillus fumigatus builds neat narrow SEPTATE 45° tree branches with dandelion-head vesicles, whereas Mucorales (Rhizopus/Mucor) lay wide twisted 90° PAUCISEPTATE water pipes through DKA sinuses—NEVER put that biopsy in a tissue grinder (it bursts the pipes and kills the fungus!); gently MINCE with a scalpel and call surgery STAT! Third, meet the four shape-shifting Thermal Dimorphic spies ('Mold in the Cold 25°C, Yeast in the Heat 37°C'): St. Lawrence Histoplasma (tiny macrophage stowaways / sunburst macroconidia), Northwestern Ontario Blastomyces (thick broad-based figure-of-8 buds / lollipops), rose-thorn Sporothrix (cigar yeasts / flowerettes), and Southwest traveler Coccidioides—wearing a flashing red BSC STOP-SIGN because its tiny barrel-shaped arthroconidia launch lethal airborne clouds the instant anyone cracks a plate on the open bench!",
      labReality:
        "Direct exams: 10–20% KOH dissolves keratin; Calcofluor White binds β-1,3/β-1,4 chitin/cellulose for high-sensitivity UV fluorescence. Tissue processing: gently MINCE biopsy tissue with a sterile scalpel when Mucorales are suspected—NEVER grind/homogenize (shears broad aseptate hyphae and causes false-negative cultures!). Always pair cycloheximide-free SDA/BHI with selective plates. Hyaline Molds: Aspergillus fumigatus = narrow uniform septate hyphae branching at 45° acute angles, swollen vesicle with uniseriate phialides on upper half/two-thirds, grows at 45°C, blue-green conidia; Mucorales (Rhizopus = nodal rhizoids directly beneath sporangiophores; Mucor = NO rhizoids) = broad ribbon-like pauciseptate/aseptate hyphae branching at 90° right angles → STAT rhino-orbital-cerebral emergency in DKA/immunocompromised hosts! Dermatophytes (DTM turns RED via alkaline metabolites): Trichophyton (skin, hair, nails; teardrop microconidia, rare pencil macroconidia), Microsporum (skin & hair ONLY; thick-walled rough spindle echinulate macroconidia), Epidermophyton floccosum (skin & nails ONLY; smooth club/beaver-tail macroconidia in clusters, NO microconidia). Thermal Dimorphic Fungi (25°C Mold / 37°C Tissue Yeast): Histoplasma capsulatum (tuberculate macroconidia / tiny 2–4 µm intracellular yeasts in macrophages), Blastomyces dermatitidis (endemic Northwestern Ontario / Manitoba / Great Lakes; lollipop microconidia / large 8–15 µm thick-walled broad-based budding yeast), Sporothrix schenckii (rose gardener's lymphocutaneous disease; flowerette conidia / cigar-shaped yeasts), and Coccidioides immitis/posadasii (PHAC Risk Group 3 / CL3 hazard: alternating barrel-shaped arthroconidia separated by empty disjunctor cells / giant tissue spherules filled with endospores — NEVER open outside certified Class II BSC, NEVER perform slide culture, use screw-cap slants, tape shut & refer to PHL/CL3!).",
      svgType: "myco-tb-fungi",
      keyTakeaways: [
        "Direct Exam & Tissue Prep QA: 10–20% KOH dissolves keratin; Calcofluor White binds fungal chitin under UV. For suspected Mucorales tissue, GENTLY MINCE with scalpel — NEVER grind (grinding shears aseptate hyphae and kills viability!).",
        "Aspergillus vs. Mucorales STAT Split: Aspergillus fumigatus = narrow uniform SEPTATE 45° acute-angle hyphae + uniseriate vesicle (grows @ 45°C); Mucorales (Rhizopus nodal rhizoids / Mucor no rhizoids) = broad 90° PAUCISEPTATE ribbon hyphae → STAT DKA rhino-orbital-cerebral call!",
        "Dermatophyte Site & Conidia Grid (DTM turns RED): Trichophyton (skin/hair/nails; teardrops), Microsporum (skin/hair ONLY; rough spindle macroconidia), Epidermophyton (skin/nails ONLY; smooth beaver-tail clubs, ZERO microconidia!).",
        "Thermal Dimorphics ('Mold in Cold 25°C, Yeast in Heat 37°C'): Histoplasma (tuberculate macroconidia / tiny intracellular macrophage yeasts); Blastomyces [NW Ontario/Manitoba!] (lollipop microconidia / broad-based budding thick-walled yeast); Sporothrix (flowerettes / cigar yeasts).",
        "Coccidioides CL3 BSC Stop-Sign: Alternating barrel-shaped arthroconidia (tissue = spherules w/ endospores) = EXTREME inhalation LAI hazard! NEVER open plate on open bench, NEVER do slide culture, use screw-cap slants, tape plate inside Class II BSC & refer to PHL/CL3!",
      ],
      canadaUpdate2026: {
        title:
          "2026 Canadian Endemic Dimorphic Surveillance, Coccidioides CL3 Safety & Molecular/Antigen Identification",
        legacyNote:
          "Legacy mycology benches routinely grew suspect dimorphics on open Petri dishes, set up hazardous slide cultures, and attempted 25°C-to-37°C mold-to-yeast thermal conversion in routine CL2 labs.",
        modernRule:
          "Under 2026 Canadian Biosafety Standard & provincial PHL guidelines, Blastomyces dermatitidis (hyperendemic in Northwestern Ontario/Manitoba/Quebec) and travel-associated Coccidioides (PHAC Risk Group 3) must be cultured on screw-cap slants (never open Petri plates), manipulated strictly inside certified Class II BSCs with ZERO slide cultures on suspected Coccidioides, and confirmed via MALDI-TOF MS, ITS sequencing, or urine/serum fungal antigen EIAs rather than risky thermal conversion!",
      },
      sourceCitation:
        "PHAC Canadian Biosafety Standard (Risk Group 3 Fungi); Public Health Ontario Blastomycosis & Dimorphic Mycology Guidance; CLSI M54 / M38; Elsevier & Harr Mycology; CAMLPR SF-1, SF-2, PT-5, EI-1, RC-3.",
    },
  ],
  decisionTrees: [
    {
      id: "mb8-tree-1",
      title:
        "AFB Sputum Processing (NALC-NaOH), CL3 Biosafety, Staining, GeneXpert & MTBC vs. Runyon NTM Tree",
      subtitle:
        "Stepwise Canadian Mycobacteriology workflow from specimen triage and NALC-NaOH timing through Auramine/ZN grading, CL3 containment, 2-hour GeneXpert MTB/RIF, MGIT/LJ culture, and Runyon NTM differentiation.",
      dacumCodes: ["SF-1", "SF-2", "PT-5", "PT-6", "EI-1", "RC-7"],
      startNodeId: "start",
      nodes: {
        start: {
          id: "start",
          prompt:
            "A patient with 4 weeks of cough, night sweats, weight loss, and a right upper-lobe cavitary lesion submits three early-morning sputum specimens (plus an external sterile pleural fluid) for AFB workup. Working inside a certified Class II BSC with N95/PAPR and negative-pressure airflow, how do you prepare these specimens?",
          analogyHint:
            "Remember the NALC-NaOH Kitchen Timer! Non-sterile sputum needs liquefaction + decontamination; sterile body fluids do NOT!",
          options: [
            {
              label:
                "Digest & decontaminate sputum with NALC (liquefies mucin) + 2% NaOH (kills fast respiratory flora) for strictly 15 min, neutralize immediately with pH 6.8 phosphate buffer, centrifuge in sealed aerosol-tight safety cups (loaded & opened ONLY inside BSC!); concentrate sterile pleural fluid WITHOUT NaOH.",
              nextId: "stain-naat",
              isBestPractice: true,
              feedback:
                "100% compliant PHAC biosafety & NALC-NaOH QA! Timely buffer neutralization preserves viable AFB, and skipping NaOH on sterile pleural fluid maximizes recovery.",
            },
            {
              label:
                "Incubate sputum in 4% NaOH for 45 minutes to guarantee zero bacterial contamination, then open the centrifuge buckets on the main bench to inspect the pellet.",
              nextId: "start",
              isBestPractice: false,
              feedback:
                "DOUBLE CRITICAL FAILURE! Excess NaOH exposure (>15–20 min) kills fragile mycobacteria causing false-negative cultures, AND opening TB centrifuge cups outside a Class II BSC creates a massive infectious aerosol exposure!",
            },
            {
              label:
                "Run 2% NaOH decontamination on the normally sterile pleural fluid while plating raw un-decontaminated sputum directly onto blood agar.",
              nextId: "start",
              isBestPractice: false,
              feedback:
                "BACKWARDS PRE-ANALYTICAL TRAP! Normally sterile fluids (CSF, pleural, joint) have no normal flora so harsh NaOH kills low-burden AFB unnecessarily, while raw sputum overgrows rapidly with normal flora!",
            },
          ],
        },
        "stain-naat": {
          id: "stain-naat",
          prompt:
            "Your concentrated sputum sediment is ready for primary microscopy, rapid 2026 molecular testing, and dual-medium AFB culture inoculation. Which testing combination follows Canadian Tuberculosis Standards?",
          analogyHint:
            "Switch off the lights for Auramine-Rhodamine screening, confirm with carbolfuchsin, launch 2-hour GeneXpert radar, and inoculate BOTH liquid MGIT 960 and solid LJ!",
          options: [
            {
              label:
                "Screen smear by Auramine-Rhodamine fluorescence (250× scan, 400× confirm — bright yellow-orange rods) confirmed by Ziehl-Neelsen/Kinyoun (red rods, blue background, 1000×); run direct GeneXpert MTB/RIF (2 h MTBC + rpoB); inoculate BOTH liquid MGIT 960 (+ PANTA) AND solid LJ slant (malachite green).",
              nextId: "culture-result",
              isBestPractice: true,
              feedback:
                "Gold-standard 2026 Canadian TB bench workflow! High-sensitivity fluorescent screen + 2-hour molecular rpoB + dual liquid/solid culture.",
            },
            {
              label:
                "Rely solely on routine Gram stain and GeneXpert MTB/RIF without setting up AFB culture, since PCR replaces all culture and susceptibility testing.",
              nextId: "stain-naat",
              isBestPractice: false,
              feedback:
                "DIAGNOSTIC TRAP! Mycobacteria do not stain reliably by Gram stain (mycolic acid wax!), AND culture remains mandatory even with GeneXpert because PCR misses ~30–50% of smear-negative TB, detects dead DNA (cannot monitor cure!), and cannot replace full phenotypic/genotypic DST!",
            },
            {
              label:
                "Direct smear shows delicate, beaded, branching Gram-positive filaments that fail 3% acid-alcohol ZN but stain bright pink with Modified Kinyoun (1% H₂SO₄ decolorizer)!",
              nextId: "terminal-nocardia",
              isBestPractice: true,
              feedback:
                "Sharp morphological eye! Intermediate-chain mycolic acids = partially acid-fast branching Nocardia species (exits Mycobacterium pathway!).",
            },
          ],
        },
        "culture-result": {
          id: "culture-result",
          prompt:
            "Follow the combined GeneXpert, MGIT 960 (1–2 weeks), and solid Löwenstein-Jensen / Middlebrook (3–6 weeks, held 6–8 weeks) outcomes. Which pattern develops?",
          analogyHint:
            "Separate MTBC (GeneXpert+, buff dry cauliflower, CL3!) from Runyon NTM Colour Wheel (I–IV) and non-cultivatable cutaneous AFB!",
          options: [
            {
              label:
                "GeneXpert MTB/RIF POSITIVE for MTBC DNA + rpoB mutation DETECTED (2 h)! MGIT flags Day 11 (serpentine cording!); LJ grows rough, dry, buff 'cauliflower' colonies at 4 weeks (Niacin+, Nitrate+, 68°C Catalase−).",
              nextId: "terminal-mtbc-mdr",
              isBestPractice: true,
              feedback:
                "Critical MDR-TB / Rifampin-Resistant MTBC alert! Enforce strict CL3 propagation, airborne isolation, clinician STAT call, and mandatory Canadian Public Health reporting!",
            },
            {
              label:
                "GeneXpert MTBC NEGATIVE; AFB smear positive; culture grows mycobacterial colonies — classify using pigmentation, growth rate (<7 d vs. slow), and incubation temperature (Runyon NTM Groups I–IV)!",
              nextId: "ntm-runyon",
              isBestPractice: true,
              feedback:
                "Proceed to the Runyon NTM Colour Wheel & 2026 MALDI-TOF/molecular identification branch!",
            },
            {
              label:
                "Cutaneous slit-skin biopsy from a patient with hypopigmented anesthetic skin lesions is strongly AFB smear-POSITIVE, yet GeneXpert MTBC is negative and ZERO colonies grow after 8 full weeks on MGIT & LJ.",
              nextId: "terminal-leprae",
              isBestPractice: true,
              feedback:
                "Textbook non-cultivatable AFB: suspect Mycobacterium leprae (Hansen disease)!",
            },
          ],
        },
        "ntm-runyon": {
          id: "ntm-runyon",
          prompt:
            "Inspect the NTM isolate's growth speed, incubation temperature, and colony pigment in the dark vs. after light exposure (confirming by 2026 MALDI-TOF MS / hsp65-rpoB sequencing):",
          analogyHint:
            "Group I = yellow ONLY after light; Group II = yellow in dark too; Group III = buff always; Group IV = grows in <7 days!",
          options: [
            {
              label:
                "Slow grower (>7 d), Group I PHOTOCHROMOGEN (buff in dark → bright YELLOW after light): either 37°C pulmonary with beaded 'red crossbars' (M. kansasii) OR 30°C cutaneous aquarium finger granuloma, nitrate(−) (M. marinum).",
              nextId: "terminal-ntm-photo",
              isBestPractice: true,
              feedback:
                "Group I Photochromogens nailed! Always add a 30°C slant/plate for cutaneous AFB biopsies so M. marinum is never missed!",
            },
            {
              label:
                "Slow grower (>7 d): either Group II SCOTOCHROMOGEN yellow-orange in dark AND light (M. gordonae tap-water contaminant!) OR Group III NONPHOTOCHROMOGEN buff regardless of light (MAC — M. avium complex, niacin−, nitrate−).",
              nextId: "terminal-ntm-scoto-mac",
              isBestPractice: true,
              feedback:
                "Clean separation of tap-water contaminant M. gordonae (Group II) from clinically critical MAC (Group III)!",
            },
            {
              label:
                "Group IV RAPID GROWER: visible colonies in <7 days (often beaded Gram-positive rods on routine blood agar; grows on MacConkey w/o crystal violet; 3-day arylsulfatase+): M. fortuitum, M. chelonae, or MDR M. abscessus!",
              nextId: "terminal-ntm-rapid",
              isBestPractice: true,
              feedback:
                "Group IV Rapidly Growing NTM! Remember M. abscessus carries inducible erm(41) macrolide & multidrug resistance — requires dedicated CLSI broth microdilution DST!",
            },
          ],
        },
        "terminal-nocardia": {
          id: "terminal-nocardia",
          prompt: "Partially acid-fast aerobic actinomycete branch complete.",
          isTerminal: true,
          outcomeTitle:
            "Nocardia Species — Partially Acid-Fast Branching GPR (Modified Kinyoun + 1% H₂SO₄)",
          outcomeAction:
            "Recognize the intermediate mycolic acid signature: delicate, beaded, branching Gram-positive filaments that decolorize with harsh 3% acid-alcohol (ZN-negative) yet retain carbolfuchsin with gentle Modified Kinyoun (1% H₂SO₄)! Produces chalky-white/orange earthy-smelling colonies with aerial hyphae. Identify to species level via MALDI-TOF MS / 16S sequencing (critical because N. farcinica vs. N. nova vs. N. brasiliensis have distinct AST profiles — TMP-SMX remains cornerstone empiric therapy; alert clinician for CNS dissemination in immunocompromised patients!).",
          canadaRule:
            "Elsevier & Harr Mycobacteriology/Actinomycetes; CLSI M24; CAMLPR PT-5, EI-1, RC-3.",
        },
        "terminal-mtbc-mdr": {
          id: "terminal-mtbc-mdr",
          prompt: "MTBC / Rifampin-Resistant TB CL3 & Public Health workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "Mycobacterium tuberculosis Complex (rpoB Rifampin-Resistant Alert) — CL3 & Mandatory PHAC Reporting",
          outcomeAction:
            "IMMEDIATELY telephone the clinician and hospital IPC (Airborne Isolation room + N95 respirators!) AND submit mandatory provincial Public Health notification! Keep all culture propagation strictly inside PHAC CL3 containment (negative airflow, HEPA exhaust, N95/PAPR, Class II BSC, sealed centrifuge safety cups!). Forward isolate to the provincial PHL / NML Winnipeg for full 1st- and 2nd-line phenotypic MGIT DST and WGS (isoniazid katG/inhA, fluoroquinolones, bedaquiline). CRITICAL CAVEAT: Remind clinicians NEVER to use repeat GeneXpert PCR to monitor therapy cure (detects dead DNA) — use serial AFB smears & cultures!",
          canadaRule:
            "PHAC Canadian Biosafety Standard (CL3); Canadian Tuberculosis Standards (8th Ed.); CAMLPR SF-1, SF-2, RC-3, RC-7.",
        },
        "terminal-leprae": {
          id: "terminal-leprae",
          prompt: "Non-cultivatable cutaneous AFB evaluation complete.",
          isTerminal: true,
          outcomeTitle:
            "Suspect Mycobacterium leprae (Hansen Disease) — Non-Cultivatable AFB",
          outcomeAction:
            "Correlate positive Fite-Faraco / modified Ziehl-Neelsen AFB slit-skin smear (globi of bacilli inside macrophages) with complete absence of growth on MGIT/LJ/Middlebrook after 8 weeks. M. leprae CANNOT be cultured in vitro on artificial media. Refer biopsy/DNA to the National Microbiology Laboratory (NML Winnipeg) or provincial reference lab for M. leprae-specific PCR (RLEP target) and coordinate Infectious Diseases consultation + Canadian Public Health reporting.",
          canadaRule:
            "Elsevier & Harr Mycobacteriology; PHAC Nationally Notifiable Diseases (Leprosy); CAMLPR EI-1, RC-7.",
        },
        "terminal-ntm-photo": {
          id: "terminal-ntm-photo",
          prompt: "Runyon Group I Photochromogen differentiation complete.",
          isTerminal: true,
          outcomeTitle:
            "Runyon Group I Photochromogens: M. kansasii (37°C) vs. M. marinum (30°C Aquarium)",
          outcomeAction:
            "Confirm species via 2026 MALDI-TOF MS or hsp65/rpoB sequencing! M. kansasii (pulmonary TB-like cavitary disease; large banded bacilli with 'red crossbars'; grows at 37°C; nitrate+, strong catalase+) vs. M. marinum (cutaneous 'fish-tank/swimming-pool granuloma' on hands/fingers; grows optimally at 30°C and poorly at 37°C; nitrate−, heat-stable catalase−, Tween 80+). Always include a 30°C solid slant/plate for every cutaneous/extremity AFB specimen!",
          canadaRule:
            "Canadian Tuberculosis Standards (8th Ed., NTM Chapter); CLSI M24/M48; CAMLPR PT-5, PT-6, EI-1.",
        },
        "terminal-ntm-scoto-mac": {
          id: "terminal-ntm-scoto-mac",
          prompt: "Runyon Group II & III NTM evaluation complete.",
          isTerminal: true,
          outcomeTitle:
            "Group II Scotochromogens (M. gordonae Contaminant) vs. Group III MAC (M. avium Complex)",
          outcomeAction:
            "Identify definitively via MALDI-TOF MS / molecular probes! Group II M. gordonae ('tap-water bacillus', yellow-orange in dark & light) is almost always an environmental/water contaminant — investigate laboratory water/reagent QC if multiple specimens turn positive! Group III Nonphotochromogen MAC (M. avium / M. intracellulare, buff smooth/transparent colonies, niacin−, nitrate−) is the #1 pathogenic NTM in Canada (bronchiectasis, Lady Windermere syndrome, disseminated HIV if CD4 <50 × 10⁶/L) — correlate repeated isolation with clinical/radiologic criteria and test macrolide (clarithromycin) susceptibility per CLSI M24!",
          canadaRule:
            "Canadian Tuberculosis Standards (8th Ed., NTM); CLSI M24; CAMLPR EI-1, EI-5, EI-6.",
        },
        "terminal-ntm-rapid": {
          id: "terminal-ntm-rapid",
          prompt: "Runyon Group IV Rapidly Growing NTM workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "Runyon Group IV Rapid Growers (<7 d): M. fortuitum, M. chelonae & MDR M. abscessus",
          outcomeAction:
            "Recognize rapid-growing NTM (<7 days, often misread initially as beaded diphtheroid Gram-positive rods on routine sheep blood agar!; grows on MacConkey without crystal violet; 3-day arylsulfatase+). Speciate to subspecies level via MALDI-TOF MS + rpoB/erm(41) sequencing (crucial to separate M. abscessus subsp. abscessus — carrying inducible erm(41) clarithromycin resistance and severe multidrug resistance — from M. fortuitum and M. chelonae!). Perform CLSI M24 broth microdilution AST (amikacin, cefoxitin, imipenem, linezolid, clarithromycin with 14-day inducible read!).",
          canadaRule:
            "CLSI M24 Susceptibility Testing of Mycobacteria; Canadian Reference Lab NTM Guidance; CAMLPR PT-6, EI-5.",
        },
      },
    },
    {
      id: "mb8-tree-2",
      title:
        "Clinical Mycology Identification & Biosafety Tree (Yeasts, C. auris IPC, Cryptococcus, Molds & Dimorphics)",
      subtitle:
        "Integrated MI905 & 2026 Canadian mycology bench algorithm covering aerobic blood bottles, Candida albicans vs. C. auris IPC, Cryptococcus CrAg/CGB, Aspergillus vs. Mucorales tissue mincing, and the Coccidioides BSC stop-sign.",
      dacumCodes: ["SF-1", "SF-2", "PT-5", "PT-6", "EI-1", "RC-3", "RC-7"],
      startNodeId: "start",
      nodes: {
        start: {
          id: "start",
          prompt:
            "You receive a high-priority specimen on the Canadian Clinical Mycology bench. Choose the clinical presentation and direct exam finding to route your workup safely:",
          analogyHint:
            "Split Yeasts (blood/CSF/mucocutaneous) from Filamentous Molds (DKA sinus/skin/pulmonary) and High-Hazard Dimorphics!",
          options: [
            {
              label:
                "Yeast Workup: Blood culture (check aerobic bottle!), ICU urine/axilla-groin yeast, or meningitis CSF (CrAg LFA + cycloheximide-free culture).",
              nextId: "yeast-branch",
              isBestPractice: true,
              feedback:
                "Enter the Clinical Yeast branch — remember aerobic bottles for Candida and CrAg LFA gold standard for Cryptococcus!",
            },
            {
              label:
                "Hyaline Mold or Dermatophyte Workup: 10–20% KOH / Calcofluor White on DKA necrotic sinus biopsy, BAL, or skin/hair/nail scrapings.",
              nextId: "mold-branch",
              isBestPractice: true,
              feedback:
                "Check hyphae width, septation, branching angle (45° vs. 90°), and NEVER grind Mucorales tissue!",
            },
            {
              label:
                "Endemic / Travel Thermal Dimorphic Workup: Pulmonary or skin lesion from Northwestern Ontario, St. Lawrence Valley, rose thorn, or Arizona travel — fluffy mold at 25°C!",
              nextId: "dimorphic-branch",
              isBestPractice: true,
              feedback:
                "BIOSAFETY ALERT! Move immediately to a certified Class II BSC — NEVER open an unknown fluffy mold plate on the open bench!",
            },
          ],
        },
        "yeast-branch": {
          id: "yeast-branch",
          prompt:
            "Evaluate your yeast isolate's specimen rule, Germ Tube (37°C × 2–3 h), Cornmeal agar, Urease, Birdseed/CGB, and MALDI-TOF MS profile:",
          analogyHint:
            "Watch for: (1) Anaerobic-only blood bottle trap & C. albicans vs. N. glabratus, (2) C. auris mis-ID on legacy cards, (3) CrAg LFA + Urease+ Birdseed black + CGB blue Cryptococcus!",
          options: [
            {
              label:
                "Anaerobic blood bottle negative at 5 d (switch to aerobic/fungal bottle!); OR aerobic yeast: C. albicans (Germ Tube+ NO base constriction, Cornmeal terminal chlamydospores, CHROMagar green) vs. Nakaseomyces glabratus [formerly C. glabrata] (tiny blastoconidia ONLY, NO pseudohyphae, reduced azole susceptibility).",
              nextId: "terminal-candida-yeasts",
              isBestPractice: true,
              feedback:
                "Nailed the obligate aerobic blood-culture trap, C. albicans confirmation, and Nakaseomyces glabratus azole stewardship!",
            },
            {
              label:
                "ICU transfer patient: yeast from urine/skin grows at 42°C, older biochemical card misidentifies it as 'Candida haemulonii', updated MALDI-TOF MS identifies CANDIDA AURIS (fluconazole MIC 64 mg/L)!",
              nextId: "terminal-candida-auris",
              isBestPractice: true,
              feedback:
                "2026 CANADIAN HOSPITAL IPC EMERGENCY! Activate immediate Contact Precautions, sporicidal/H₂O₂ disinfection, and Public Health reporting!",
            },
            {
              label:
                "CSF from meningitis patient (or Vancouver Island resident!): CrAg Lateral Flow POSITIVE (even if India Ink negative!), cycloheximide-free culture Urease(+), Birdseed/Niger Seed BROWN-BLACK (phenoloxidase+), CGB cobalt BLUE = C. gattii (yellow-green = C. neoformans).",
              nextId: "terminal-cryptococcus",
              isBestPractice: true,
              feedback:
                "Textbook Canadian Cryptococcus workflow! CrAg LFA gold standard, cycloheximide-free media, Urease+, Birdseed black, and CGB blue for Vancouver Island C. gattii!",
            },
            {
              label:
                "Culture suspected Cryptococcus CSF strictly on cycloheximide-containing Mycosel agar and rule out meningitis because India Ink showed no halos.",
              nextId: "yeast-branch",
              isBestPractice: false,
              feedback:
                "DOUBLE MYCOLOGY TRAP! Cycloheximide actively INHIBITS Cryptococcus species causing false-negative cultures, AND India Ink misses 40–50% of cases (CrAg LFA >95% is the gold standard!).",
            },
          ],
        },
        "mold-branch": {
          id: "mold-branch",
          prompt:
            "Examine your Calcofluor White / 10–20% KOH direct mount and culture morphology carefully:",
          analogyHint:
            "90° broad ribbon pauciseptate = Mucorales STAT DKA emergency (MINCE, never grind!); 45° narrow septate = Aspergillus; Skin/hair/nails + DTM red = Dermatophyte!",
          options: [
            {
              label:
                "DKA sinus biopsy shows BROAD, ribbon-like, PAUCISEPTATE/aseptate hyphae branching at 90° right angles (fast lid-lifter growth: Rhizopus nodal rhizoids vs. Mucor no rhizoids)!",
              nextId: "terminal-mucorales",
              isBestPractice: true,
              feedback:
                "STAT RHINO-ORBITAL-CEREBRAL MUCORMYCOSIS EMERGENCY! Gently MINCE tissue (NEVER grind!) and telephone surgery/ID immediately!",
            },
            {
              label:
                "BAL shows NARROW uniform SEPTATE 45° hyphae + 45°C blue-green uniseriate vesicle (Aspergillus fumigatus); OR skin/hair/nails turn DTM RED (Trichophyton all 3 sites/teardrops; Microsporum skin-hair/rough spindles; Epidermophyton skin-nails/smooth beaver-tail clubs, NO microconidia).",
              nextId: "terminal-aspergillus-dermatophyte",
              isBestPractice: true,
              feedback:
                "Clean separation of invasive 45° septate Aspergillus fumigatus and alkaline-red DTM dermatophyte genera!",
            },
            {
              label:
                "Place the DKA necrotic sinus biopsy into a mechanical tissue grinder and homogenize vigorously for 3 minutes before plating so fungal hyphae disperse evenly.",
              nextId: "mold-branch",
              isBestPractice: false,
              feedback:
                "CATASTROPHIC PRE-ANALYTICAL ERROR! Grinding shears fragile broad aseptate Mucorales hyphae and destroys culture viability — ALWAYS mince tissue gently with a sterile scalpel!",
            },
          ],
        },
        "dimorphic-branch": {
          id: "dimorphic-branch",
          prompt:
            "Inside a certified Class II BSC (using screw-cap slants — NEVER open Petri plates!), correlate geographic history with direct 37°C tissue yeast morphology and 25°C mold structures:",
          analogyHint:
            "NW Ontario = Blastomyces broad-based bud; St. Lawrence = Histoplasma intracellular; Rose thorn = Sporothrix cigar; Arizona/SW US = Coccidioides CL3 BSC STOP-SIGN!",
          options: [
            {
              label:
                "Arizona / Southwest US travel: tissue shows giant SPHERULES packed with endospores; 25°C white mold shows alternating thick-walled BARREL-SHAPED ARTHROCONIDIA separated by empty disjunctor cells!",
              nextId: "terminal-coccidioides",
              isBestPractice: true,
              feedback:
                "EXTREME CL3 LAB-ACQUIRED INHALATION HAZARD! STOP immediately — tape plate inside Class II BSC, ZERO slide culture, and refer to provincial PHL / CL3!",
            },
            {
              label:
                "Canadian endemic / occupational dimorphics: NW Ontario/Manitoba Blastomyces (thick-walled BROAD-BASED budding yeast / lollipop microconidia), St. Lawrence Histoplasma (tiny intracellular macrophage yeasts / tuberculate macroconidia), or rose-thorn Sporothrix (cigar yeasts / flowerettes).",
              nextId: "terminal-endemic-dimorphic",
              isBestPractice: true,
              feedback:
                "All three classic dimorphic fingerprints nailed! Keep all 25°C mold manipulations inside Class II BSC and confirm via molecular/antigen/MALDI-TOF rather than hazardous thermal conversion.",
            },
            {
              label:
                "Set up an open-bench cellophane tape prep and Riddell slide culture on the fluffy white 25°C mold from the Arizona traveler to photograph the barrel-shaped arthroconidia.",
              nextId: "dimorphic-branch",
              isBestPractice: false,
              feedback:
                "EXTREME BIOSAFETY VIOLATION! Coccidioides arthroconidia are the #1 fungal laboratory-acquired inhalation pathogen (PHAC Risk Group 3) — NEVER open outside a Class II BSC and NEVER perform a slide culture!",
            },
          ],
        },
        "terminal-candida-yeasts": {
          id: "terminal-candida-yeasts",
          prompt: "Candida albicans, Nakaseomyces glabratus & aerobic blood bottle rule complete.",
          isTerminal: true,
          outcomeTitle:
            "Candida albicans & Nakaseomyces glabratus — Aerobic Blood Bottle Rule, Germ Tube & Azole Stewardship",
          outcomeAction:
            "Always ensure aerobic (or dedicated mycolytic/fungal) blood culture bottles are collected and incubated when candidemia is suspected — strictly anaerobic bottles fail to support yeast recovery! Confirm C. albicans rapidly via Germ Tube (serum at 37°C × 2–3 h, parallel walls with NO base constriction — distinguish from constricted C. tropicalis and 42°C-poor C. dubliniensis), Cornmeal-Tween 80 / Oxgall round thick-walled terminal chlamydospores, CHROMagar emerald green, or MALDI-TOF MS. For Nakaseomyces glabratus (formerly Candida glabrata: tiny blastoconidia ONLY, ZERO pseudohyphae, Germ Tube−, Urease−), alert clinicians to intrinsic reduced fluconazole susceptibility (echinocandins preferred for candidemia; C. krusei [Pichia kudriavzevii] is intrinsically fluconazole-R) and perform CLSI M27/M60 AST on all sterile-site isolates!",
          canadaRule:
            "Michener MI905 Module 4 Unit 2 (Candida, 2023); 2026 CLSI M27/M60 Nomenclature; CAMLPR PT-5, PT-6, EI-1, EI-5.",
        },
        "terminal-candida-auris": {
          id: "terminal-candida-auris",
          prompt: "2026 Canadian Candida auris IPC emergency protocol complete.",
          isTerminal: true,
          outcomeTitle:
            "2026 IPC EMERGENCY — Confirmed Candida auris (MALDI-TOF, Contact Isolation & Sporicidal Cleaning)",
          outcomeAction:
            "IMMEDIATELY notify the attending clinician and hospital Infection Prevention & Control (IPC) for strict single-room Contact Precautions and patient colonization screening (bilateral axilla/groin swabs)! Ensure environmental services switch to sporicidal / hydrogen-peroxide / chlorine-based disinfectants (standard quaternary ammonium compounds FAIL against C. auris!). Never trust older biochemical panels calling 'C. haemulonii / C. famata / C. sake' — confirm by updated MALDI-TOF MS or ITS/D1-D2 sequencing, perform CLSI M27/M60 antifungal susceptibility testing (high fluconazole/MDR rates!), and submit mandatory provincial Public Health / PHAC CNISP notification!",
          canadaRule:
            "PHAC & Provincial IPC Guidance for Candida auris; CNISP Surveillance; CAMLPR SF-4, EI-6, RC-3, RC-7.",
        },
        "terminal-cryptococcus": {
          id: "terminal-cryptococcus",
          prompt: "Cryptococcus neoformans / C. gattii CSF workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "Cryptococcus neoformans vs. Vancouver Island C. gattii (CrAg LFA, Urease+, Birdseed Black, CGB Blue)",
          outcomeAction:
            "Report CSF/serum Cryptococcal Antigen (CrAg) lateral flow assay STAT (gold standard >95% sensitivity — never rule out cryptococcosis on a negative India Ink halo; dilute if ultra-high-titer prozone suspected!). Culture CSF sediment on cycloheximide-FREE SDA/BHI (cycloheximide in Mycosel inhibits Cryptococcus!). Confirm via Christensen Urease(+), Birdseed/Niger Seed Agar brown-black phenoloxidase colonies, MALDI-TOF MS, and CGB agar (cobalt BLUE = C. gattii endemic to Vancouver Island / coastal BC; unchanged yellow-green = C. neoformans). Systemic therapy: liposomal amphotericin B + flucytosine induction followed by fluconazole!",
          canadaRule:
            "Michener MI905 Module 4 Unit 1 (Cryptococcus, 2023); BC CDC C. gattii Surveillance; CAMLPR PT-6, EI-1, RC-3.",
        },
        "terminal-mucorales": {
          id: "terminal-mucorales",
          prompt: "STAT Mucorales emergency & tissue mincing protocol complete.",
          isTerminal: true,
          outcomeTitle:
            "STAT EMERGENCY — Invasive Mucorales (90° Broad Pauciseptate Hyphae — MINCE, Never Grind!)",
          outcomeAction:
            "IMMEDIATELY telephone the surgical and Infectious Diseases teams with the STAT direct KOH/Calcofluor White finding of broad, ribbon-like, pauciseptate/aseptate 90°-branching hyphae (classic rhino-orbital-cerebral mucormycosis in DKA — requires urgent surgical debridement + IV liposomal amphotericin B; voriconazole is INACTIVE against Mucorales!). Process biopsy tissue by gently MINCING with a sterile scalpel onto cycloheximide-free SDA/BHI (NEVER grind/homogenize!). Differentiate fast lid-lifter colonies microscopically: Rhizopus = nodal rhizoids directly beneath sporangiophores; Mucor = NO rhizoids.",
          canadaRule:
            "CLSI M54 Direct Examination & Tissue Processing; Canadian Invasive Mycology Critical Value Policy; CAMLPR PT-5, EI-1, RC-3.",
        },
        "terminal-aspergillus-dermatophyte": {
          id: "terminal-aspergillus-dermatophyte",
          prompt: "Aspergillus fumigatus & dermatophyte workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "Aspergillus fumigatus (45° Septate / Uniseriate Vesicle) & Dermatophytes (DTM Red: T / M / E)",
          outcomeAction:
            "For invasive BAL/lung specimens: report narrow uniform 45° acute-angle septate hyphae promptly (pair with galactomannan antigen) and confirm A. fumigatus on cycloheximide-free SDA (smoky blue-green @ 45°C, swollen vesicle with uniseriate phialides on upper two-thirds; voriconazole/isavuconazole first-line). For keratinized skin/hair/nails (10–20% KOH + Calcofluor White chitin glow; alkaline RED Dermatophyte Test Medium): separate Trichophyton (skin/hair/nails; teardrops, rare pencils), Microsporum (skin/hair ONLY; rough thick-walled echinulate spindles, Wood's lamp+), and Epidermophyton floccosum (skin/nails ONLY; smooth beaver-tail clubs in clusters, ZERO microconidia!).",
          canadaRule:
            "Elsevier & Harr Clinical Mycology; CLSI M38 / M54; CAMLPR PT-5, PT-6, EI-1, RC-3.",
        },
        "terminal-coccidioides": {
          id: "terminal-coccidioides",
          prompt: "Coccidioides CL3 biosafety stop-sign complete.",
          isTerminal: true,
          outcomeTitle:
            "CL3 BIOSAFETY STOP-SIGN — Suspect Coccidioides immitis / posadasii (Tape Plate & Refer!)",
          outcomeAction:
            "STOP IMMEDIATELY! Alternating thick-walled barrel-shaped arthroconidia separated by empty disjunctor cells (tissue = giant 20–80 µm spherules filled with endospores) represent the #1 fungal laboratory-acquired inhalation hazard (PHAC Risk Group 3 / CL3!). NEVER open the plate outside a certified Class II BSC, NEVER perform a slide culture, tape/seal the Petri dish shut immediately (always use screw-cap slants when dimorphics are suspected!), notify your Biosafety Officer / Supervisor for exposure assessment if any open-bench manipulation occurred, and ship under TDG Class 6.2 Category A packaging to the provincial PHL / CL3 reference lab for molecular/MALDI-TOF confirmation!",
          canadaRule:
            "PHAC Canadian Biosafety Standard (Risk Group 3 / CL3); TDG Category A; CAMLPR SF-1, SF-2, SF-6, RC-7.",
        },
        "terminal-endemic-dimorphic": {
          id: "terminal-endemic-dimorphic",
          prompt: "Canadian endemic & occupational dimorphic evaluation complete.",
          isTerminal: true,
          outcomeTitle:
            "Thermal Dimorphic Fungi (25°C Mold / 37°C Yeast): Blastomyces, Histoplasma & Sporothrix",
          outcomeAction:
            "Perform ALL 25°C mold manipulations strictly inside a certified Class II BSC using screw-cap slants! Confirm via modern molecular (ITS sequencing / PCR), MALDI-TOF MS, or urine/serum fungal antigen EIA (replacing risky 37°C thermal conversion!): Blastomyces dermatitidis (endemic Northwestern Ontario / Manitoba / Great Lakes — large thick-walled broad-based budding yeast / 25°C lollipop microconidia; reportable in Ontario/Manitoba!), Histoplasma capsulatum (St. Lawrence Valley — tiny 2–4 µm intracellular macrophage yeasts / 25°C tuberculate macroconidia), Sporothrix schenckii (rose-thorn lymphocutaneous nodules — cigar-shaped yeasts / flowerette conidia).",
          canadaRule:
            "Public Health Ontario Blastomycosis Surveillance; PHAC Canadian Biosafety Standard; CAMLPR SF-2, EI-1, RC-7.",
        },
      },
    },
  ],
  cheatSheet: [
    {
      category: "PHAC CL3 TB Biosafety & NALC-NaOH Sputum Processing",
      rule: "Propagating M. tuberculosis complex (MTBC) requires PHAC CL3 containment: inward negative airflow, HEPA exhaust, N95/PAPR, certified Class II BSC, and aerosol-tight sealed centrifuge safety cups loaded & opened STRICTLY inside the BSC! Sputum processing = NALC (mucolytic liquefies mucus) + 2% NaOH (kills fast-growing contaminating flora) for strictly 15 min → neutralize immediately with pH 6.8 phosphate buffer → concentrate!",
      siValue: "2% NaOH × 15 min max | Neutralize: pH 6.8 Buffer | Sterile Fluid: NO NaOH",
      examTrap:
        "Leaving 2% NaOH on sputum for 30–45 min kills mycobacteria too (false-negative culture!), and running NaOH on normally sterile CSF/pleural fluid destroys low-burden AFB!",
      is2026Update: true,
    },
    {
      category: "Mycolic Acid Ladder & Acid-Fast Staining (Auramine vs. ZN/Kinyoun)",
      rule: "Mycolic acid chain length: Mycobacterium (longest → strongly acid-fast with 3% acid-alcohol) > Nocardia (intermediate → partially acid-fast with Modified Kinyoun + 1% H₂SO₄!) > Corynebacterium (shortest → non-acid-fast). Primary AFB screen = Auramine-Rhodamine fluorescent stain (bright yellow-orange on dark field; fast 250× low-power scan, 400× confirm, highest sensitivity!), confirmed by Ziehl-Neelsen (hot carbolfuchsin) or Kinyoun (cold high-phenol carbolfuchsin) with methylene blue counterstain (1000×).",
      siValue: "Auramine Screen: 250× / 400× | ZN/Kinyoun: 1000× Oil | Nocardia: 1% H₂SO₄",
      examTrap:
        "Never expect MTBC to stain well on routine Gram stain! Conversely, delicate beaded branching Gram-positive filaments that fail 3% acid-alcohol ZN yet turn pink on 1% H₂SO₄ Modified Kinyoun are Nocardia!",
    },
    {
      category: "AFB Culture (MGIT 960 + LJ), MTBC Classic Triad & 2026 GeneXpert",
      rule: "Always pair liquid MGIT 960 (Middlebrook 7H9 + PANTA antimicrobial cocktail + O₂-quenched fluorescence; 1–2 wk!) with solid Löwenstein-Jensen (malachite green inhibits contaminants; rough dry buff 'cauliflower' MTBC with serpentine cording in 3–6 wk; hold 6–8 wk). Classic M. tuberculosis triad = Niacin(+), Nitrate(+), 68°C Heat-Stable Catalase(−) [M. bovis = niacin−/nitrate−/PZA-R]. 2026 GeneXpert MTB/RIF detects MTBC DNA + rpoB rifampin resistance directly from sputum in 2 hours!",
      siValue: "GeneXpert: 2 h (rpoB) | MGIT 960: 1–2 wk | LJ Hold: 6–8 wk",
      examTrap:
        "NEVER use GeneXpert MTB/RIF to monitor TB treatment cure — PCR detects nonviable dead DNA for months! Culture remains mandatory for cure monitoring & full DST. Smear(+) skin biopsy with ZERO growth at 8 wk = M. leprae!",
      is2026Update: true,
    },
    {
      category: "Runyon NTM Classification (Groups I–IV)",
      rule: "Group I Photochromogens (yellow ONLY after light): M. kansasii (37°C, beaded 'red crossbars', nitrate+) & M. marinum (30°C cutaneous fish-tank/aquarium granuloma, nitrate−). Group II Scotochromogens (yellow-orange in dark & light): M. gordonae (classic tap-water lab contaminant!). Group III Nonphotochromogens (buff always): MAC (M. avium complex, niacin−, nitrate−; HIV/bronchiectasis). Group IV Rapid Growers (<7 d; MacConkey w/o CV+; 3-day arylsulfatase+): M. fortuitum, M. chelonae, & notoriously MDR M. abscessus (inducible erm41)!",
      siValue: "M. marinum: 30°C | Group IV Rapid Growers: <7 d | MAC: HIV CD4 <50 × 10⁶/L",
      examTrap:
        "Always add a 30°C solid slant/plate for cutaneous/extremity AFB biopsies — incubating strictly at 37°C misses M. marinum! Modern Canadian labs confirm NTM via MALDI-TOF MS / hsp65-rpoB sequencing.",
    },
    {
      category: "Clinical Yeasts: Aerobic Blood Trap, C. albicans & Nakaseomyces glabratus",
      rule: "Yeasts like Candida albicans FAIL to grow in strictly anaerobic blood culture bottles — always collect/incubate aerobic (or dedicated mycolytic) bottles! Candida albicans: Germ Tube(+) in serum at 37°C × 2–3 h with parallel sides and NO constriction at base + Cornmeal-Tween 80 / Oxgall round thick-walled terminal chlamydospores + CHROMagar emerald green. Candida glabrata → 2026 Nakaseomyces glabratus: tiny blastoconidia ONLY, NO pseudohyphae, reduced azole susceptibility (echinocandins preferred; C. krusei [Pichia kudriavzevii] intrinsically fluconazole-R).",
      siValue: "Germ Tube: 37°C × 2–3 h | Blastoconidia: 2.5–6 µm",
      examTrap:
        "Reading Germ Tube past 3 h lets C. tropicalis form constricted pseudohyphae (false-positive germ tube!). Also C. dubliniensis is germ-tube(+) but grows poorly at 42–45°C and resists fluconazole!",
      is2026Update: true,
    },
    {
      category: "2026 Candida auris IPC Emergency & Cryptococcus (CrAg / C. gattii)",
      rule: "Candida auris (2026 Canadian IPC Emergency): MDR yeast surviving on skin/surfaces, mis-ID'd by legacy cards as C. haemulonii/C. famata → confirm by updated MALDI-TOF MS / sequencing! Immediate Contact Precautions, sporicidal/H₂O₂ disinfection (quats FAIL!), CLSI AST, axilla/groin screening, & Public Health / CNISP reporting! Cryptococcus neoformans (pigeon droppings) & Vancouver Island C. gattii (immunocompetent hosts!): CrAg LFA gold standard (>95% vs. ~50% India Ink!), Urease(+), Birdseed/Niger Seed brown-black (phenoloxidase), CGB cobalt BLUE = C. gattii!",
      siValue: "CrAg LFA Sensitivity: >95% | India Ink: ~50–60% | CGB Blue: C. gattii",
      examTrap:
        "NEVER rule out cryptococcal meningitis on a negative India Ink wet prep, AND NEVER culture CSF strictly on cycloheximide-containing Mycosel agar — cycloheximide INHIBITS Cryptococcus!",
      is2026Update: true,
    },
    {
      category: "KOH/Calcofluor, Aspergillus vs. Mucorales DKA Emergency & Dermatophytes",
      rule: "10–20% KOH dissolves host keratin; Calcofluor White fluorescently binds fungal chitin/cellulose. Aspergillus fumigatus = narrow uniform SEPTATE 45° acute-angle hyphae + uniseriate vesicle on upper 2/3 (grows @ 45°C). Mucorales (Rhizopus nodal rhizoids / Mucor no rhizoids) = broad ribbon-like 90° PAUCISEPTATE/aseptate hyphae → STAT rhino-orbital-cerebral emergency in DKA! Dermatophytes turn DTM RED: Trichophyton (skin/hair/nails; teardrops), Microsporum (skin/hair; rough spindles), Epidermophyton (skin/nails; smooth beaver-tail clubs, ZERO microconidia).",
      siValue: "KOH: 10–20% | Aspergillus: 45° Septate | Mucorales: 90° Pauciseptate",
      examTrap:
        "NEVER grind/homogenize biopsy tissue when Mucorales are suspected — mechanical grinding shears fragile aseptate hyphae and kills culture viability! Gently MINCE with a sterile scalpel and call surgery/ID STAT!",
    },
    {
      category: "Thermal Dimorphic Fungi (25°C Mold / 37°C Yeast) & Coccidioides CL3 Stop-Sign",
      rule: "'Mold in the Cold 25°C, Yeast in the Heat 37°C': Histoplasma capsulatum (St. Lawrence Valley; 25°C tuberculate sunburst macroconidia / 37°C tiny 2–4 µm intracellular yeasts in macrophages); Blastomyces dermatitidis (NW Ontario/Manitoba; 25°C lollipop microconidia / 37°C large 8–15 µm thick-walled BROAD-BASED budding yeast); Sporothrix schenckii (rose thorn; flowerettes / cigar yeasts); Coccidioides immitis/posadasii (Arizona/SW US; 25°C alternating barrel-shaped arthroconidia / 37°C giant 20–80 µm spherules w/ endospores).",
      siValue: "Mold: 25°C | Yeast: 37°C | Blastomyces: 8–15 µm | Spherules: 20–80 µm",
      examTrap:
        "Coccidioides barrel-shaped arthroconidia are the #1 fungal inhalation LAI (PHAC Risk Group 3 / CL3)! NEVER open a suspect plate outside a Class II BSC, NEVER perform a slide culture, use screw-cap slants, tape shut & refer to PHL/CL3!",
      is2026Update: true,
    },
  ],
  questions: [
    {
      id: "mb8-q01",
      discipline: "microbiology",
      moduleId: "mb-8",
      dacumDomain: "SF",
      dacumCode: "SF-2",
      stem: "A Canadian regional hospital laboratory receives a positive liquid MGIT 960 broth showing acid-fast bacilli with serpentine cording, and rapid direct testing confirms Mycobacterium tuberculosis complex (MTBC). Under the PHAC Canadian Biosafety Standard, which containment level and centrifugation practice are REQUIRED for propagating and manipulating live MTBC cultures?",
      options: [
        "Containment Level 3 (CL3): directional inward negative airflow with HEPA exhaust filtration, fit-tested N95 respirator or PAPR, certified Class II Biosafety Cabinet, and aerosol-tight sealed centrifuge safety cups/rotors loaded and opened STRICTLY inside the Class II BSC",
        "Containment Level 1 (CL1): open bench work with surgical mask and standard unsealed centrifuge buckets opened on the main counter",
        "Containment Level 2 (CL2) open-bench processing with a horizontal laminar-flow clean bench blowing sterile air toward the technologist",
        "Containment Level 4 (CL4) positive-pressure encapsulated space suit exclusively, because M. tuberculosis cannot be handled inside a Class II BSC",
      ],
      correctIndex: 0,
      analogyRationale:
        "The CL3 Negative-Pressure TB Vault! Mycobacterium tuberculosis complex is a PHAC Risk Group 3 airborne pathogen with an ultra-low infectious dose (just 1–10 droplet nuclei!). Propagating or manipulating live MTBC cultures requires CL3 containment: inward negative airflow (preventing outward corridor drift), HEPA-filtered exhaust, fit-tested N95 or PAPR respiratory protection, certified Class II BSC, and sealed aerosol-tight centrifuge safety cups/rotors that are ALWAYS loaded and opened strictly inside the Class II BSC!",
      distractorNotes: [
        "CL1 and unsealed centrifuge buckets opened on the bench guarantee massive TB aerosol exposure to laboratory staff!",
        "Horizontal laminar-flow clean benches protect ONLY the product by blowing infectious aerosols directly into the technologist's face — NEVER use them for biohazardous specimens!",
        "CL4 is reserved for Risk Group 4 hemorrhagic fever viruses (e.g., Ebola, Marburg), not MTBC.",
      ],
      sourceCitation:
        "PHAC Canadian Biosafety Standard (3rd Ed., CL3 Operational & Physical Requirements); Canadian Tuberculosis Standards (8th Ed.); CAMLPR SF-1, SF-2, SF-4.",
      is2026Update: true,
      canadaUpdateNote:
        "PHAC Canadian Biosafety Standard mandates CL3 containment (inward negative airflow, HEPA exhaust, N95/PAPR, Class II BSC, and sealed centrifuge cups opened solely inside the BSC) for propagating MTBC.",
      difficulty: "applied",
    },
    {
      id: "mb8-q02",
      discipline: "microbiology",
      moduleId: "mb-8",
      dacumDomain: "PT",
      dacumCode: "PT-5",
      stem: "A technologist processes an expectorated sputum specimen for AFB culture using N-acetyl-L-cysteine (NALC) with 2% sodium hydroxide (NaOH), but is interrupted for 45 minutes before adding pH 6.8 phosphate buffer to neutralize the mixture. Simultaneously, the technologist adds 2% NaOH to a normally sterile cerebrospinal fluid (CSF) specimen from another patient. What is the exact role of NALC vs. NaOH, AND what quality failure occurred in BOTH specimens?",
      options: [
        "NALC kills contaminating bacteria while 2% NaOH digests mucus; extending NaOH to 45 minutes increases mycobacterial recovery, and sterile CSF always requires NaOH decontamination",
        "NALC liquefies thick sputum mucin (mucolytic) while 2% NaOH kills fast-growing contaminating respiratory flora; leaving 2% NaOH on sputum for 45 min (exceeding the strict 15-min limit before pH 6.8 neutralization) kills mycobacteria too (false-negative culture!), AND normally sterile CSF contains no normal flora so NaOH should be SKIPPED (concentrate directly!)",
        "Both NALC and NaOH serve strictly as fluorescent mordants for Auramine-Rhodamine staining and have no effect on organism viability",
        "2% NaOH selectively stimulates Mycobacterium tuberculosis growth while NALC neutralizes alkali automatically after 45 minutes",
      ],
      correctIndex: 1,
      analogyRationale:
        "The NALC-NaOH Digestion Timer! Two chemicals, two jobs: NALC breaks mucin disulfide bonds to liquefy thick sputum and liberate trapped AFB, while 2% NaOH kills rapidly dividing oral/respiratory flora that would otherwise overgrow slow-growing mycobacteria. Because NaOH is toxic to mycobacteria too once exposure drags past 15 minutes, the 45-minute delay before pH 6.8 phosphate buffer neutralization risks killing the patient's AFB (false-negative culture!). Equally vital: normally sterile fluids (CSF, pleural, synovial, deep tissue) have ZERO normal flora — skip NaOH completely and concentrate directly!",
      distractorNotes: [
        "Reverses the roles of NALC (mucolytic) and NaOH (decontaminant), and wrongly claims 45-min NaOH improves recovery or belongs in sterile CSF.",
        "NALC-NaOH is a pre-analytical digestion-decontamination system, not a staining mordant.",
        "NaOH is harsh alkali that kills mycobacteria upon prolonged contact, and NALC does NOT neutralize NaOH (pH 6.8 phosphate buffer does!).",
      ],
      sourceCitation:
        "CLSI M48 Laboratory Detection and Identification of Mycobacteria; Elsevier & Harr Mycobacteriology; CAMLPR PT-2, PT-5, EI-6.",
      difficulty: "applied",
    },
    {
      id: "mb8-q03",
      discipline: "microbiology",
      moduleId: "mb-8",
      dacumDomain: "PT",
      dacumCode: "PT-6",
      stem: "Compare acid-fast staining methods on a Canadian hospital microbiology bench. Why is Auramine-Rhodamine fluorescence preferred for primary AFB sputum screening over Ziehl-Neelsen or Kinyoun, AND how do you stain a sputum specimen showing delicate, beaded, branching Gram-positive filaments suspected to be Nocardia species?",
      options: [
        "Auramine-Rhodamine requires 1000× oil immersion and hot steam, making it slower but more specific; Nocardia requires 10% sulfuric acid decolorization",
        "Ziehl-Neelsen is the cold high-phenol stain and Kinyoun requires steaming; Nocardia is completely non-acid-fast like Corynebacterium",
        "Auramine-Rhodamine produces bright yellow-orange glowing bacilli against a dark background allowing rapid low-power (250×) scanning with higher sensitivity (confirmed at 400× and by hot Ziehl-Neelsen or cold Kinyoun carbolfuchsin at 1000×); intermediate-chain mycolic acid Nocardia is partially acid-fast and requires Modified Kinyoun decolorized with gentle 1% sulfuric acid (H₂SO₄) instead of harsh 3% acid-alcohol!",
        "Auramine-Rhodamine binds fungal chitin rather than mycolic acids; Nocardia is identified exclusively by India Ink capsule halo",
      ],
      correctIndex: 2,
      analogyRationale:
        "Glow-in-the-Dark Screening + Mycolic Acid Chain-Length Ladder! Auramine-Rhodamine binds mycolic acids and fluoresces bright yellow-orange/yellow-green against a dark field so technologists scan far more fields rapidly at 250× (higher sensitivity, confirmed at 400× and with hot Ziehl-Neelsen or cold high-phenol Kinyoun carbolfuchsin at 1000× oil immersion). On the mycolic acid ladder, Mycobacterium has the longest chains (resists harsh 3% HCl-ethanol acid-alcohol), Nocardia has intermediate chains (partially acid-fast — decolorizes with 3% acid-alcohol, so use gentle Modified Kinyoun + 1% H₂SO₄!), and Corynebacterium has the shortest chains (non-acid-fast)!",
      distractorNotes: [
        "Auramine-Rhodamine uses low-power 250× fluorescent scanning (no steam, no 1000× oil immersion needed for screening!), and 10% H₂SO₄ would strip Nocardia completely.",
        "Swaps Ziehl-Neelsen (HOT steaming) with Kinyoun (COLD high-phenol), and Nocardia IS partially acid-fast (unlike Corynebacterium).",
        "Calcofluor White (not Auramine-Rhodamine) binds fungal chitin, and India Ink visualizes Cryptococcus capsules, not Nocardia.",
      ],
      sourceCitation:
        "Elsevier & Harr Mycobacteriology & Aerobic Actinomycetes; CLSI M48; CAMLPR PT-5, PT-6, EI-1.",
      difficulty: "foundational",
    },
    {
      id: "mb8-q04",
      discipline: "microbiology",
      moduleId: "mb-8",
      dacumDomain: "RC",
      dacumCode: "RC-7",
      stem: "A patient with cavitary pneumonia submits sputum for TB workup. Within 2 hours, direct GeneXpert MTB/RIF detects Mycobacterium tuberculosis complex (MTBC) DNA WITH an rpoB gene mutation. Liquid MGIT 960 (Middlebrook 7H9 + PANTA) flags positive on Day 11, and solid Löwenstein-Jensen (malachite green) grows rough, dry, buff 'cauliflower' colonies at 4 weeks. Which classic biochemical profile matches M. tuberculosis, what does the rpoB mutation signify, AND why can GeneXpert NOT be used 2 months later to confirm microbiologic cure?",
      options: [
        "Niacin(−), Nitrate(−), 68°C Catalase(+); rpoB predicts isoniazid resistance only; GeneXpert replaces culture for treatment monitoring because PCR only detects live bacilli",
        "Niacin(+), Nitrate(−), 68°C Catalase(+); rpoB predicts ethambutol resistance; GeneXpert loses fluorescence once patients start rifampin",
        "Niacin(−), Nitrate(+), 68°C Catalase(+); rpoB confirms Mycobacterium avium complex (MAC); no Public Health notification is required",
        "Niacin(+), Nitrate(+), 68°C Heat-Stable Catalase(−); rpoB predicts RIFAMPIN resistance (critical MDR-TB surrogate triggering STAT clinician/IPC airborne alert & mandatory Canadian Public Health reporting!); GeneXpert CANNOT monitor therapy cure because PCR amplifies DNA from nonviable/dead bacilli for months — serial AFB smears & culture remain mandatory!",
      ],
      correctIndex: 3,
      analogyRationale:
        "2026 Canadian TB Rapid Molecular + Classic Confirmation Mastery! Classic M. tuberculosis stands apart via its iconic triad: Niacin POSITIVE, Nitrate reduction POSITIVE, and 68°C Heat-Stable Catalase NEGATIVE (note M. bovis is niacin−, nitrate−, and PZA-resistant). Modern GeneXpert MTB/RIF delivers 2-hour direct MTBC detection + rpoB rifampin-resistance mutation screening (the #1 surrogate marker for MDR-TB, triggering immediate Airborne Isolation, STAT clinician alert, and mandatory Canadian Public Health reporting!). However, NAAT/PCR detects DNA from DEAD nonviable bacteria long after effective therapy begins — therefore serial AFB smear and liquid/solid culture remain the mandatory gold standard to monitor cure and perform full DST!",
      distractorNotes: [
        "Gets every classic M. tuberculosis biochemical backwards, misattributes rpoB (rpoB = RNA polymerase β-subunit = rifampin, NOT isoniazid [katG/inhA]!), and wrongly claims PCR detects only live organisms.",
        "M. tuberculosis is Nitrate POSITIVE and 68°C Heat-Stable Catalase NEGATIVE, and rpoB encodes rifampin resistance (embB = ethambutol).",
        "MAC is GeneXpert MTBC-negative, niacin−/nitrate−, and rpoB(+) MTBC is a major nationally notifiable emergency in Canada!",
      ],
      sourceCitation:
        "Canadian Tuberculosis Standards (8th Ed.); PHAC Nationally Notifiable Diseases; Elsevier & Harr Mycobacteriology; CAMLPR EI-1, EI-5, RC-3, RC-7.",
      is2026Update: true,
      canadaUpdateNote:
        "2026 Canadian TB Standards pair 2-hour GeneXpert MTB/RIF (MTBC + rpoB rifampin resistance) with mandatory dual MGIT 960 + solid culture for full DST and therapy cure monitoring.",
      difficulty: "case",
    },
    {
      id: "mb8-q05",
      discipline: "microbiology",
      moduleId: "mb-8",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "A hobbyist cuts his index finger while cleaning a home tropical aquarium and develops a chronic, slowly progressive nodular skin lesion refractory to routine antibiotics. An Auramine-Rhodamine smear of the skin biopsy is AFB-positive. Culture grows optimally at 30°C (poorly at 37°C) on Middlebrook 7H11 / LJ slants, forms buff colonies in the dark that turn DEEP YELLOW only after exposure to light, hydrolyzes Tween 80, and is negative for nitrate reduction and 68°C heat-stable catalase. What is the Runyon classification and most probable organism?",
      options: [
        "Runyon Group II Scotochromogen — Mycobacterium gordonae (tap-water contaminant)",
        "Runyon Group I Photochromogen — Mycobacterium marinum ('fish-tank granuloma' — confirming why cutaneous AFB biopsies MUST include a 30°C incubation temperature!)",
        "Runyon Group I Photochromogen — Mycobacterium kansasii (nitrate-positive, optimal growth at 37°C with beaded red crossbars)",
        "Runyon Group III Nonphotochromogen — Mycobacterium avium complex (MAC)",
      ],
      correctIndex: 1,
      analogyRationale:
        "Runyon Group I Photochromogen Aquarium Case (directly grounded in Harr Mycobacteriology)! Buff in the dark → deep yellow ONLY after light exposure = Group I Photochromogen. Two organisms dominate Group I: M. kansasii (pulmonary cavitary disease, grows well at 37°C, nitrate POSITIVE, red crossbars) and M. marinum (cutaneous finger/hand 'fish-tank granuloma' after aquatic trauma, grows optimally at 30°C, nitrate NEGATIVE, Tween 80+, 68°C catalase−)! Operational CAMLPR pearl: EVERY cutaneous/extremity AFB specimen MUST have a parallel 30°C slant/plate incubated alongside 35–37°C!",
      distractorNotes: [
        "M. gordonae is a Group II Scotochromogen (pigmented yellow-orange even in complete darkness!) and is typically a harmless tap-water lab contaminant.",
        "M. kansasii grows optimally at 37°C, is Nitrate POSITIVE, and primarily causes TB-like cavitary pulmonary disease rather than 30°C aquarium finger lesions.",
        "MAC (Group III Nonphotochromogen) never develops yellow pigment even after light exposure.",
      ],
      sourceCitation:
        "Elsevier & Harr Mycobacteriology (Aquarium Cutaneous NTM Case); Canadian Tuberculosis Standards (8th Ed., NTM); CAMLPR PT-5, EI-1.",
      difficulty: "case",
    },
    {
      id: "mb8-q06",
      discipline: "microbiology",
      moduleId: "mb-8",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "Compare two contrasting mycobacterial bench cases:\n• Case A: A post-surgical breast-implant wound grows dry beaded Gram-positive rods on 5% Sheep Blood Agar at Day 4 that stain strongly acid-fast, grow on MacConkey agar without crystal violet, and test 3-day arylsulfatase POSITIVE.\n• Case B: A patient arriving from an endemic region presents with chronic hypopigmented anesthetic skin plaques; slit-skin AFB smear shows abundant intracellular acid-fast bacilli, yet ZERO colonies grow after 8 full weeks on MGIT 960 and Löwenstein-Jensen media.\nWhat is the correct identification of Case A and Case B?",
      options: [
        "Case A = Runyon Group IV Rapidly Growing NTM (e.g., M. fortuitum, M. chelonae, or multidrug-resistant M. abscessus — visible <7 days!); Case B = Mycobacterium leprae (Hansen disease — non-cultivatable in vitro!)",
        "Case A = Mycobacterium tuberculosis (rapidly growing variant); Case B = Mycobacterium gordonae",
        "Case A = Mycobacterium avium complex (MAC); Case B = Mycobacterium kansasii",
        "Case A = Mycobacterium marinum; Case B = Mycobacterium fortuitum",
      ],
      correctIndex: 0,
      analogyRationale:
        "Speedsters (<7 Days) vs. the Non-Cultivatable Ghost! Case A is textbook Runyon Group IV Rapidly Growing Mycobacteria (M. fortuitum, M. chelonae, M. abscessus): visible colonies in <7 days, often initially mistaken for beaded Gram-positive diphtheroids on routine blood agar, growing on MacConkey without crystal violet and positive on 3-day arylsulfatase (speciate via MALDI-TOF / rpoB-erm41 because M. abscessus is notoriously MDR!). Case B is the classic Elsevier/Harr AFB exam gem: strongly AFB smear-positive cutaneous lesion with ZERO growth on broth or solid media at 8 weeks = Mycobacterium leprae (confirm via NML Winnipeg PCR — never grows on artificial media!).",
      distractorNotes: [
        "MTBC is a slow grower (3–6 weeks on LJ, never <7 days on routine SBA!), and M. gordonae grows readily on LJ in 2–4 weeks.",
        "Both MAC and M. kansasii are slow growers (>7 days) that readily grow within 8 weeks on MGIT/LJ.",
        "M. marinum is a slow grower requiring 30°C, and M. fortuitum grows in <7 days rather than failing to grow at 8 weeks.",
      ],
      sourceCitation:
        "Elsevier & Harr Mycobacteriology (Group IV Rapid Growers & Non-Cultivatable M. leprae); CLSI M24; CAMLPR PT-6, EI-1.",
      difficulty: "applied",
    },
    {
      id: "mb8-q07",
      discipline: "microbiology",
      moduleId: "mb-8",
      dacumDomain: "PT",
      dacumCode: "PT-5",
      stem: "An ICU patient with a central venous catheter and persistent fever despite broad-spectrum antibacterial therapy is clinically suspected of having Candida albicans fungemia. On review of the LIS, the technologist discovers that ONLY an anaerobic blood culture bottle was collected and incubated, and it has shown NO growth after 5 days. What is the MOST appropriate next laboratory action?",
      options: [
        "Finalize and report the blood culture as 'No fungal growth after 5 days' because Candida albicans is a strict anaerobe",
        "Extend incubation of the anaerobic bottle to 28 days in an anaerobic jar without notifying the clinical team",
        "Request collection of an AEROBIC blood culture bottle (or dedicated mycolytic/fungal blood culture bottle; never sign out negative solely on an anaerobic bottle!) because clinically important yeasts like Candida albicans require oxygen and routinely fail to grow in strictly anaerobic blood bottles!",
        "Subculture the negative anaerobic broth directly onto MacConkey agar and incubate anaerobically at 42°C",
      ],
      correctIndex: 2,
      analogyRationale:
        "The Obligate Aerobic Yeast Blood Culture Trap (directly grounded in our Canadian Clinical Microbiology Case Bank & MI905 Unit 2)! Yeasts such as Candida albicans require oxygen for vigorous proliferation in blood culture broth and routinely fail to signal positive inside strictly anaerobic blood bottles. Signing out 'no growth' from an anaerobic-only draw risks fatal untreated candidemia! Immediately communicate with the clinical team to collect paired aerobic (or dedicated fungal/mycolytic) blood culture bottles!",
      distractorNotes: [
        "Candida species are NOT strict anaerobes — they fail to grow reliably in anaerobic blood culture bottles!",
        "Leaving an anaerobic bottle sealed for 28 days without oxygen still fails to recover obligate aerobic yeasts and fatally delays candidemia therapy.",
        "MacConkey agar inhibits yeasts/Gram-positives and anaerobic 42°C incubation does not recover Candida.",
      ],
      sourceCitation:
        "Michener MI905 Module 4 Unit 2 (Candida Species, 2023); Canadian Clinical Microbiology Case Bank (Candida Anaerobic Blood Bottle Case); CAMLPR SC-4, PT-5, RC-3.",
      difficulty: "case",
    },
    {
      id: "mb8-q08",
      discipline: "microbiology",
      moduleId: "mb-8",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "Compare three bloodstream yeast isolates examined by Germ Tube (serum at 37°C × 2.5 h), Cornmeal-Tween 80 (Dalmau) agar, and CHROMagar Candida:\n• Isolate 1: Germ Tube(+) with parallel walls and NO constriction at the mother-cell junction; Cornmeal shows pseudohyphae + round thick-walled terminal chlamydospores; emerald GREEN on CHROMagar; grows well at 42°C.\n• Isolate 2: Germ Tube(−) [elongated filaments pinched/constricted at base after 4 h]; Cornmeal shows abundant pseudohyphae with blastoconidia along hyphae; metallic BLUE on CHROMagar.\n• Isolate 3: Germ Tube(−); Cornmeal shows ONLY tiny oval budding blastoconidia with ZERO pseudohyphae; exhibits elevated fluconazole MIC.\nWhat is the modern 2026 identification of Isolates 1, 2, and 3?",
      options: [
        "Isolate 1 = Cryptococcus neoformans; Isolate 2 = Candida albicans; Isolate 3 = Candida auris",
        "Isolate 1 = Candida dubliniensis; Isolate 2 = Nakaseomyces glabratus; Isolate 3 = Candida tropicalis",
        "Isolate 1 = Candida tropicalis; Isolate 2 = Candida albicans; Isolate 3 = Cryptococcus gattii",
        "Isolate 1 = Candida albicans; Isolate 2 = Candida tropicalis (base-constriction pseudohyphae trap!); Isolate 3 = Nakaseomyces glabratus (formerly Candida glabrata — NO pseudohyphae & intrinsic reduced azole susceptibility!)",
      ],
      correctIndex: 3,
      analogyRationale:
        "MI905 Module 4 Unit 2 + 2026 Fungal Taxonomy Mastery! Isolate 1 is textbook Candida albicans: true germ tube (37°C × 2–3 h, parallel walls with NO constriction at base!), terminal round thick-walled chlamydospores on Cornmeal/Oxgall, emerald green on CHROMagar, and 42°C growth (separating it from 42°C-poor C. dubliniensis!). Isolate 2 demonstrates the #1 Germ Tube exam trap: Candida tropicalis sprouts pseudohyphae that show a pinched CONSTRICTION at the base (never call a constricted bud a germ tube!). Isolate 3 is Nakaseomyces glabratus (formerly Candida glabrata / Torulopsis glabrata): tiny blastoconidia ONLY, ZERO pseudohyphae on cornmeal agar, and intrinsic reduced azole susceptibility!",
      distractorNotes: [
        "Cryptococcus neoformans is Germ Tube(−), Urease(+), and never forms terminal chlamydospores or green CHROMagar colonies.",
        "C. dubliniensis grows poorly at 42–45°C, and N. glabratus produces ZERO pseudohyphae (not abundant pseudohyphae!).",
        "Swaps C. albicans and C. tropicalis, and C. gattii is encapsulated Urease(+) / Birdseed brown-black.",
      ],
      sourceCitation:
        "Michener MI905 Module 4 Unit 2 (Candida Species, 2023); CLSI M27/M60 2026 Fungal Nomenclature (Nakaseomyces glabratus); CAMLPR PT-6, EI-1, EI-5.",
      is2026Update: true,
      canadaUpdateNote:
        "2026 CLSI M27/M60 and Canadian laboratories report updated fungal nomenclature: Nakaseomyces glabratus (formerly Candida glabrata) and Pichia kudriavzevii (formerly Candida krusei).",
      difficulty: "applied",
    },
    {
      id: "mb8-q09",
      discipline: "microbiology",
      moduleId: "mb-8",
      dacumDomain: "RC",
      dacumCode: "RC-7",
      stem: "An ICU patient transferred to a Canadian hospital after prolonged hospitalization abroad grows a yeast from urine and surveillance swabs that grows at 42°C. An older commercial biochemical identification card prints 'Candida haemulonii (91%)', but reflex testing on an updated MALDI-TOF MS database confirms CANDIDA AURIS (fluconazole MIC 64 mg/L, amphotericin B MIC 2 mg/L). Which 2026 Canadian laboratory and Infection Prevention & Control (IPC) response is REQUIRED?",
      options: [
        "IMMEDIATELY notify the clinician and hospital IPC for strict single-room Contact Precautions and colonization screening (axilla/groin), switch environmental cleaning to sporicidal / hydrogen-peroxide / chlorine-based agents (standard quaternary ammonium disinfectants FAIL!), perform CLSI M27/M60 antifungal susceptibility testing, and report to provincial Public Health / PHAC CNISP!",
        "Accept the initial 'Candida haemulonii' biochemical card result, apply routine standard precautions with standard quaternary ammonium wipes, and omit antifungal susceptibility testing",
        "Report as normal urinary yeast flora because Candida auris does not colonize skin or survive on hospital surfaces",
        "Place the patient on Airborne Isolation only, discard the isolate without AST, and sterilize surfaces with 70% alcohol alone",
      ],
      correctIndex: 0,
      analogyRationale:
        "2026 Canadian Hospital IPC Emergency — Candida auris! C. auris is a high-consequence multidrug-resistant yeast (resistant to azoles, variably amphotericin B & echinocandins) that persistently colonizes skin (axilla/groin) and survives for weeks on hospital surfaces. Legacy biochemical systems routinely misidentify it as C. haemulonii, C. famata, C. sake, or Rhodotorula — requiring updated MALDI-TOF MS or ITS/D1-D2 sequencing! Confirmation mandates immediate clinician & IPC alert (Contact Precautions, single room, contact screening), sporicidal / hydrogen-peroxide / chlorine disinfection (quaternary ammonium cleaners FAIL!), CLSI M27/M60 AST, and mandatory provincial Public Health / PHAC CNISP reporting!",
      distractorNotes: [
        "Missing C. auris due to a legacy 'C. haemulonii' mis-ID and using ineffective quat wipes triggers devastating ICU outbreaks!",
        "C. auris is infamous precisely for prolonged patient skin colonization and environmental persistence on hospital surfaces.",
        "C. auris spreads via contact/fomites (requiring Contact Precautions + sporicidal/H₂O₂ disinfection, NOT airborne-only isolation), and CLSI AST is mandatory!",
      ],
      sourceCitation:
        "PHAC & Provincial IPC Guidelines for Candida auris; Canadian Nosocomial Infection Surveillance Program (CNISP); CLSI M27/M60; CAMLPR SF-4, EI-6, RC-3, RC-7.",
      is2026Update: true,
      canadaUpdateNote:
        "2026 Canadian IPC standards classify Candida auris as a high-priority MDR hospital pathogen requiring updated MALDI-TOF MS/sequencing confirmation, single-room Contact Precautions, sporicidal/H₂O₂ cleaning (quats fail!), and PHAC CNISP / provincial Public Health notification.",
      difficulty: "case",
    },
    {
      id: "mb8-q10",
      discipline: "microbiology",
      moduleId: "mb-8",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "An immunocompetent forestry worker living on Vancouver Island, British Columbia presents with persistent headache, blurred vision, and a solitary pulmonary nodule. CSF analysis shows WBC 85 × 10⁶/L (88% lymphocytes), glucose 2.1 mmol/L, and protein 0.95 g/L. An India Ink wet prep shows NO visible halos, yet the CSF Cryptococcal Antigen (CrAg) lateral flow assay is strongly POSITIVE! CSF sediment cultured on cycloheximide-free Sabouraud dextrose agar grows mucoid cream yeast that is Christensen Urease(+), turns Birdseed (Niger Seed) agar BROWN-BLACK, and turns Canavanine-Glycine-Bromothymol Blue (CGB) agar vivid COBALT BLUE. Which interpretation is TRUE?",
      options: [
        "False-positive CrAg because a negative India Ink wet prep definitively rules out cryptococcal meningitis; culture CSF exclusively on cycloheximide-containing Mycosel agar to confirm",
        "Candida albicans meningitis confirmed by phenoloxidase production on Birdseed agar and cobalt-blue CGB reaction",
        "Cryptococcus gattii (endemic to Vancouver Island / coastal BC trees and capable of infecting immunocompetent hosts!) — CrAg lateral flow (>95% sensitivity) is the gold standard replacing insensitive India Ink (~50–60%), Urease(+) + Birdseed brown-black (phenoloxidase/laccase) confirm Cryptococcus, CGB cobalt BLUE separates C. gattii from C. neoformans, AND cycloheximide-free media MUST be used because cycloheximide inhibits Cryptococcus!",
        "Cryptococcus neoformans var. neoformans acquired from pigeon droppings, because C. gattii always leaves CGB agar unchanged yellow-green and is Urease-negative",
      ],
      correctIndex: 2,
      analogyRationale:
        "MI905 Module 4 Unit 1 + Iconic Canadian Vancouver Island C. gattii Case! First, CrAg lateral flow assay (>95% sensitivity) is the undisputed 2026 gold standard — NEVER exclude cryptococcal meningitis based on a negative India Ink prep (~50–60% sensitivity!). Second, always pair cycloheximide-FREE SDA/BHI for CSF fungal culture because cycloheximide in Mycosel/Mycobiotic INHIBITS Cryptococcus! Third, Cryptococcus is Christensen Urease(+) [splits from Urease− Candida] and produces phenoloxidase (laccase) converting caffeic acid in Birdseed/Niger Seed agar into brown-black melanin! Fourth, CGB cobalt BLUE nails Cryptococcus gattii — endemic to Vancouver Island & coastal BC trees and notorious for infecting healthy, immunocompetent hosts!",
      distractorNotes: [
        "India Ink misses 40–50% of cases (CrAg LFA is far superior!), AND cycloheximide in Mycosel actively inhibits Cryptococcus!",
        "Candida albicans is Urease(−), stays white on Birdseed agar (lacks phenoloxidase), and is CrAg(−).",
        "Reverses CGB: C. gattii turns CGB cobalt BLUE (canavanine-resistant, glycine-utilizing), whereas C. neoformans leaves CGB unchanged yellow-green; BOTH are Urease(+)!",
      ],
      sourceCitation:
        "Michener MI905 Module 4 Unit 1 (Cryptococcus Species, 2023); BC CDC Cryptococcus gattii Endemic Guidance; CAMLPR PT-6, EI-1, EI-2.",
      is2026Update: true,
      canadaUpdateNote:
        "2026 Canadian laboratories use CrAg lateral flow assay as the gold-standard CSF/serum cryptococcal test and differentiate Vancouver Island-endemic C. gattii via CGB blue / MALDI-TOF MS.",
      difficulty: "case",
    },
    {
      id: "mb8-q11",
      discipline: "microbiology",
      moduleId: "mb-8",
      dacumDomain: "PT",
      dacumCode: "PT-6",
      stem: "A Canadian mycology laboratory prepares skin, hair, and nail scrapings using 10–20% KOH plus Calcofluor White fluorescent stain, and inoculates Dermatophyte Test Medium (DTM) alongside Sabouraud dextrose agar. What is the exact biochemical mechanism of KOH and Calcofluor White, AND which pairing of dermatophyte genus, infected sites, and macroconidia morphology is CORRECT?",
      options: [
        "KOH binds fungal chitin while Calcofluor White dissolves keratin; Epidermophyton floccosum infects hair and nails and forms abundant teardrop microconidia",
        "10–20% KOH dissolves host keratin while Calcofluor White fluorescently binds fungal cell-wall chitin/cellulose; DTM turns RED via alkaline metabolites; Microsporum infects skin & hair (NOT nails) with rough thick-walled spindle macroconidia, Epidermophyton floccosum infects skin & nails (NOT hair) with smooth club/beaver-tail macroconidia in clusters and ZERO microconidia, and Trichophyton infects skin, hair & nails with teardrop microconidia!",
        "Calcofluor White detects fungal melanin on Birdseed agar; Microsporum infects nails exclusively and produces smooth beaver-tail macroconidia",
        "DTM turns bright YELLOW when dermatophytes ferment dextrose; Trichophyton never infects human nails",
      ],
      correctIndex: 1,
      analogyRationale:
        "Direct Exam Chemistry + Dermatophyte Body-Site Grid! 10–20% KOH clears/dissolves human keratin debris so refractile fungal hyphae stand out, while Calcofluor White binds β-1,3 and β-1,4 polysaccharides (chitin/cellulose) in fungal cell walls for brilliant UV fluorescence! Dermatophytes break down peptone proteins on DTM, releasing alkaline byproducts that turn phenol red from yellow to bright RED! Lock in the exact site + macroconidia triad: Trichophyton = ALL 3 (skin, hair, nails; teardrop microconidia, rare pencil macroconidia); Microsporum = skin & hair ONLY (rough thick-walled echinulate spindle macroconidia); Epidermophyton floccosum = skin & nails ONLY (smooth club/beaver-tail macroconidia in clusters, NO microconidia!).",
      distractorNotes: [
        "Reverses KOH and Calcofluor White, and Epidermophyton does NOT infect hair and produces ZERO microconidia!",
        "Calcofluor White binds chitin (not melanin), and Microsporum infects skin & hair (NOT nails) with rough spindle macroconidia.",
        "DTM turns bright RED (alkaline, not yellow!) with dermatophytes, and Trichophyton rubrum is the #1 cause of onychomycosis (nail infection)!",
      ],
      sourceCitation:
        "Elsevier & Harr Clinical Mycology (Direct Microscopy & Dermatophytes); CLSI M54; CAMLPR PT-5, PT-6, EI-1.",
      difficulty: "foundational",
    },
    {
      id: "mb8-q12",
      discipline: "microbiology",
      moduleId: "mb-8",
      dacumDomain: "RC",
      dacumCode: "RC-3",
      stem: "A 52-year-old patient admitted to a Canadian ICU in severe diabetic ketoacidosis (serum glucose 32.4 mmol/L, arterial pH 7.12, β-hydroxybutyrate 7.8 mmol/L) develops rapid periorbital swelling and a black necrotic nasal-palatal eschar. Urgent endoscopic sinus biopsy arrives in Microbiology; direct Calcofluor White exam reveals BROAD, twisted, ribbon-like PAUCISEPTATE/aseptate hyphae branching at 90° right angles. What is the CRITICAL pre-analytical tissue processing rule AND immediate laboratory action?",
      options: [
        "Gently MINCE the tissue with a sterile scalpel onto cycloheximide-free media — NEVER grind/homogenize (grinding shears fragile non-septate Mucorales hyphae and destroys culture viability!) — AND place an IMMEDIATE STAT critical telephone call to the surgical/ID team for suspected rhino-orbital-cerebral mucormycosis!",
        "Homogenize the biopsy vigorously in a mechanical tissue grinder for 5 minutes to maximize fungal release, plate strictly on Mycosel (cycloheximide) agar, and report routinely at 48 hours",
        "Report 'Probable Aspergillus fumigatus (45° septate hyphae)' and recommend empiric oral voriconazole monotherapy without calling the clinician",
        "Fix the entire biopsy specimen in 10% neutral buffered formalin first before inoculating Sabouraud agar",
      ],
      correctIndex: 0,
      analogyRationale:
        "90° Burst Pipes — STAT Rhino-Orbital-Cerebral Mucormycosis Emergency! Severe DKA (acidosis + hyperglycemia + free iron) + necrotic black sinus eschar + broad 90° ribbon-like pauciseptate/aseptate hyphae = invasive Mucorales (*Rhizopus*, *Mucor*, *Lichtheimia*). Two non-negotiable operational actions save the patient and the culture: (1) Place a STAT critical phone call immediately so surgery debrides and ID starts IV liposomal amphotericin B (remember voriconazole does NOT cover Mucorales!), and (2) gently MINCE tissue with a sterile scalpel onto cycloheximide-free SDA/BHI — NEVER mechanically grind/homogenize tissue because non-septate Mucorales hyphae rupture and die!",
      distractorNotes: [
        "Grinding kills fragile pauciseptate Mucorales hyphae, cycloheximide inhibits Mucorales, and waiting 48 hours can be fatal!",
        "Aspergillus has narrow 45° SEPTATE hyphae (not broad 90° aseptate ribbons), AND voriconazole is completely INACTIVE against Mucorales!",
        "Formalin instantly kills all fungi, rendering culture completely impossible!",
      ],
      sourceCitation:
        "CLSI M54 Direct Examination & Specimen Processing; Elsevier & Harr Clinical Mycology; CAMLPR PT-5, EI-1, RC-3.",
      difficulty: "case",
    },
    {
      id: "mb8-q13",
      discipline: "microbiology",
      moduleId: "mb-8",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "A neutropenic stem-cell transplant patient has a bronchoalveolar lavage (BAL) showing narrow, uniform, SEPTATE hyphae branching dichotomously at 45° acute angles. Culture on cycloheximide-free SDA grows smoky blue-green colonies rapidly at both 37°C and 45°C. Lactophenol cotton blue tape mount reveals a swollen dome-shaped vesicle covered on its upper half/two-thirds by a single row (uniseriate) of phialides producing chains of conidia. Which organism is identified, AND how do Rhizopus and Mucor differ microscopically?",
      options: [
        "Aspergillus niger (black conidia, biseriate covering entire vesicle); Rhizopus lacks rhizoids while Mucor has nodal rhizoids",
        "Rhizopus arrhizus; Aspergillus fumigatus produces broad 90° aseptate hyphae and fails to grow above 30°C",
        "Penicillium species ('paintbrush' metulae without a swollen vesicle); Mucor produces 45° septate hyphae and terminal chlamydospores",
        "Aspergillus fumigatus (45° septate hyphae, swollen vesicle with uniseriate phialides on upper half/two-thirds, thermotolerant at 45°C); in contrast, Mucorales form broad 90° pauciseptate hyphae with sporangia — Rhizopus bears root-like NODAL rhizoids directly beneath sporangiophores, whereas Mucor has NO rhizoids!",
      ],
      correctIndex: 3,
      analogyRationale:
        "Hyaline Mold Morphology Mastery! Narrow uniform SEPTATE hyphae branching at 45° acute angles + smoky blue-green colonies growing at 45°C + swollen vesicle topped by a single uniseriate row of phialides over the upper half/two-thirds = classic Aspergillus fumigatus (compare A. niger = jet-black biseriate covering entire vesicle; A. flavus = yellow-green). By contrast, Mucorales (*Rhizopus* & *Mucor*) form broad 90° pauciseptate hyphae with sac-like sporangia: *Rhizopus* anchors its sporangiophores with NODAL rhizoids directly underneath, while *Mucor* has ZERO rhizoids!",
      distractorNotes: [
        "A. niger produces black biseriate heads covering the entire vesicle (not smoky blue-green uniseriate upper two-thirds), AND swaps Rhizopus (HAS nodal rhizoids) with Mucor (NO rhizoids)!",
        "Completely inverts Aspergillus fumigatus (45° septate, grows at 45°C!) and Rhizopus (90° pauciseptate!).",
        "Penicillium lacks a swollen dome-shaped vesicle (broom/paintbrush conidiophore instead), and Mucor is broad 90° pauciseptate without chlamydospores.",
      ],
      sourceCitation:
        "Elsevier & Harr Clinical Mycology (Hyaline Molds — Aspergillus & Mucorales); CAMLPR PT-6, EI-1.",
      difficulty: "foundational",
    },
    {
      id: "mb8-q14",
      discipline: "microbiology",
      moduleId: "mb-8",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "A forestry worker from Kenora, Northwestern Ontario develops subacute pneumonia with crusted verrucous skin nodules. Sputum Calcofluor White direct exam reveals large (10–12 µm), thick doubly-refractile walled yeasts reproducing by a single BROAD-BASED BUD ('figure-of-8'). Inside a certified Class II BSC, a 25°C Sabouraud screw-cap slant grows delicate hyphae bearing small oval 'lollipop' microconidia. What is the organism, AND how do Histoplasma capsulatum and Sporothrix schenckii differ in tissue?",
      options: [
        "Histoplasma capsulatum (large broad-based budding yeast); Blastomyces forms tiny 2–4 µm intracellular macrophage yeasts",
        "Blastomyces dermatitidis (hyperendemic in Northwestern Ontario / Manitoba / Great Lakes! 37°C thick-walled broad-based budding yeast / 25°C lollipop microconidia); by contrast, Histoplasma capsulatum forms tiny 2–4 µm intracellular yeasts packed inside macrophages (25°C tuberculate macroconidia), and Sporothrix schenckii forms elongated 'cigar-shaped' yeasts (25°C flowerettes) after rose-thorn trauma!",
        "Coccidioides immitis (broad-based budding yeast endemic to Northwestern Ontario); Histoplasma forms giant 60 µm spherules filled with endospores",
        "Cryptococcus gattii (broad-based budding yeast); Sporothrix schenckii forms rough spindle echinulate macroconidia",
      ],
      correctIndex: 1,
      analogyRationale:
        "Canadian Endemic Thermal Dimorphic Classic! Northwestern Ontario (Kenora/Thunder Bay), Manitoba, and the Great Lakes / St. Lawrence riverbanks are globally famous endemic hotspots for Blastomyces dermatitidis! Memorize its unmistakable pair: 37°C tissue = large (8–15 µm) thick doubly-refractile walled yeast with SINGLE BROAD-BASED BUDDING ('figure-of-8'); 25°C mold = delicate hyphae with oval 'lollipop' microconidia! Contrast cleanly against Histoplasma capsulatum (St. Lawrence Valley bat/bird guano: tiny 2–4 µm oval yeasts stuffed inside macrophages / 25°C sunburst tuberculate macroconidia) and Sporothrix schenckii (rose gardener's ascending lymphocutaneous nodules: elongated cigar-shaped yeasts / 25°C daisy-like flowerette conidia)!",
      distractorNotes: [
        "Swaps Blastomyces (large 8–15 µm broad-based budding yeast) with Histoplasma (tiny 2–4 µm intracellular yeasts inside macrophages)!",
        "Coccidioides is endemic to the arid Southwest US/Mexico (not NW Ontario) and forms giant 20–80 µm spherules with endospores (not broad-based budding yeasts!).",
        "Cryptococcus has narrow-based budding with a thick mucopolysaccharide capsule (not broad-based budding), and rough spindle macroconidia belong to Microsporum!",
      ],
      sourceCitation:
        "Public Health Ontario Blastomycosis Guidance; Elsevier & Harr Clinical Mycology (Thermal Dimorphic Fungi); CAMLPR EI-1, RC-7.",
      difficulty: "case",
    },
    {
      id: "mb8-q15",
      discipline: "microbiology",
      moduleId: "mb-8",
      dacumDomain: "SF",
      dacumCode: "SF-2",
      stem: "A Canadian snowbird returning from Phoenix, Arizona undergoes bronchoscopy for a cavitary pulmonary nodule; pathology reports giant thick-walled tissue spherules (40–60 µm) packed with endospores. Meanwhile, a 25°C fungal plate in the routine microbiology laboratory grows fluffy white cottony mold, and a mount prepared strictly inside a Class II BSC reveals alternating thick-walled BARREL-SHAPED ARTHROCONIDIA separated by empty disjunctor cells. What is the organism AND the MANDATORY Canadian biosafety action?",
      options: [
        "Geotrichum candidum (harmless hockey-stick arthroconidia); open the plate on the main bench and perform a Riddell slide culture for teaching photographs",
        "Histoplasma capsulatum; incubate the open Petri dish at 37°C on blood agar in a routine CL2 lab to convert it to yeast phase",
        "Coccidioides immitis / C. posadasii (PHAC Risk Group 3 / CL3 extreme laboratory-acquired inhalation hazard!) — STOP immediately, keep ALL handling strictly inside a certified Class II BSC, NEVER open on an open bench and NEVER perform a slide culture, tape/seal the plate securely (use screw-cap slants whenever dimorphics are suspected!), notify the Biosafety Officer, and refer to the provincial PHL / CL3 reference lab!",
        "Aspergillus fumigatus; subculture to Birdseed agar on the open bench to confirm phenoloxidase activity",
      ],
      correctIndex: 2,
      analogyRationale:
        "The #1 Biosafety Stop-Sign in Clinical Mycology — Coccidioides immitis / C. posadasii! Travel to Arizona/Southwest US + giant 20–80 µm tissue spherules packed with endospores + 25°C mold with alternating thick-walled BARREL-SHAPED ARTHROCONIDIA separated by fragile empty disjunctor cells = PHAC Risk Group 3 / CL3 extreme inhalation hazard (the #1 cause of fungal laboratory-acquired infections!). The instant Coccidioides is suspected: STOP, keep strictly inside a certified Class II BSC, NEVER open on the open bench, NEVER set up a slide culture, tape/seal the plate securely (always inoculate screw-cap slants instead of Petri plates when dimorphics are suspected!), notify your Biosafety Officer/Supervisor, and refer under TDG Category A to the provincial PHL / CL3 reference facility for molecular/MALDI-TOF confirmation!",
      distractorNotes: [
        "Geotrichum candidum produces contiguous rectangular arthroconidia WITHOUT alternating empty disjunctor cells and never forms tissue spherules — opening a Coccidioides plate or setting up a slide culture causes catastrophic lab-wide inhalation exposure!",
        "Histoplasma forms tuberculate macroconidia and tiny intracellular yeasts (not spherules or barrel arthroconidia), and thermal conversion of Risk Group 3 molds is obsolete and hazardous at CL2!",
        "Aspergillus produces 45° septate hyphae and conidial vesicles (not spherules/arthroconidia), and Birdseed agar is for Cryptococcus!",
      ],
      sourceCitation:
        "PHAC Canadian Biosafety Standard (Risk Group 3 / CL3 Coccidioides); CLSI M54; Elsevier & Harr Clinical Mycology; CAMLPR SF-1, SF-2, SF-6, RC-7.",
      is2026Update: true,
      canadaUpdateNote:
        "PHAC Canadian Biosafety Standard designates Coccidioides immitis/posadasii as Risk Group 3 (CL3): use screw-cap slants (never open Petri plates), ZERO slide cultures, tape & refer inside Class II BSC, and confirm via molecular/MALDI-TOF at reference PHL.",
      difficulty: "case",
    },
  ],
  sources: [
    "The Michener Institute of Education at UHN — MI905 Tutorials in Microbiology, Module 4 Unit 1: Cryptococcus Species (2023)",
    "The Michener Institute of Education at UHN — MI905 Tutorials in Microbiology, Module 4 Unit 2: Candida Species (2023)",
    "Public Health Agency of Canada (PHAC) — Canadian Biosafety Standard (3rd Edition: CL3 Mycobacterium tuberculosis complex & Risk Group 3 Dimorphic Fungi)",
    "Canadian Thoracic Society & PHAC — Canadian Tuberculosis Standards (8th Edition: AFB Smear, MGIT/LJ Culture, GeneXpert MTB/RIF & NTM Management)",
    "Public Health Agency of Canada (PHAC) — Canadian Nosocomial Infection Surveillance Program (CNISP) & Provincial Candida auris Infection Prevention and Control Guidance",
    "CLSI M48 (Laboratory Detection and Identification of Mycobacteria), CLSI M24 (Susceptibility Testing of Mycobacteria, Nocardia & Aerobic Actinomycetes), CLSI M27 / M60 / M38 / M54 (Clinical Mycology & Antifungal Susceptibility Testing)",
    "CAMLPR Medical Laboratory Technologist Fields-of-Practice Competency Profile & DACUM — Clinical Microbiology (Feb 2025)",
    "Elsevier Review & Harr Medical Laboratory Science Review — Mycobacteriology (MTBC, Runyon NTM, Nocardia) & Clinical Mycology (Yeasts, Hyaline Molds, Dermatophytes, Dimorphic Fungi)",
  ],
};
