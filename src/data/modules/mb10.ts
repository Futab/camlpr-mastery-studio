import type { StudyModule } from "@/types/portal";

export const MB10_MODULE: StudyModule = {
  id: "mb-10",
  code: "MB-10",
  discipline: "microbiology",
  order: 10,
  title: "MALDI-TOF MS, Molecular Diagnostics & Integrated Case Synthesis",
  subtitle:
    "MALDI-TOF misIDs (E. coli/Shigella, S. pneumo/S. mitis), real-time PCR Ct & unidirectional room workflow.",
  status: "ready",
  releasePhase: 5,
  estimatedMinutes: 90,
  dacumDomains: ["PT", "EI", "ER", "QA"],
  dacumSummary:
    "Maps directly to CAMLPR Clinical Microbiology DACUM (Feb 2025) Preparation & Testing (PT-5, PT-6, PT-10, PT-11: MALDI-TOF MS colony selection, 70% formic acid extraction, real-time PCR thermal cycling, TaqMan/SYBR melt curve, Taq dilution math, and syndromic multiplex BCID/GI/ME panels), Evaluation & Interpretation (EI-1, EI-2, EI-5, EI-6, EI-7: MALDI-TOF score verification, mandatory E. coli/Shigella and S. pneumoniae/S. mitis guardrails, PCR Ct quantitative log10 interpretation, genotypic vs. phenotypic AST reconciliation, and Gram stain–culture discordance resolution), Equipment & Resources (ER-1, ER-2, ER-3: MALDI-TOF BTS daily calibration, negative matrix QC, and 3-room unidirectional molecular workflow with positive/negative pressure airlock control), and Quality Assurance (QA-1, QA-4, QA-5, QA-6, QA-8, QA-9: Internal Control inhibition vs. NTC contamination troubleshooting, IQMH / ISO 15189 proficiency testing governance, IVD verification vs. LDT validation, and CLSI M100 selective cascade antimicrobial stewardship), integrated with PHAC CBS 3rd Ed. RG3 biosafety stops (SF-3, SF-6) and STAT Canadian critical value / PulseNet Canada reporting (RC-3, RC-5, RC-7).",
  audioUrl: "/audio/mb-10.mp3",
  audioDurationSec: 1560,
  podcastChapters: [
    {
      index: 0,
      title:
        "Protein Barcode Scanner: MALDI-TOF MS Physics, Formic Acid Prep & Daily BTS Calibration",
      startSec: 0,
      analogyId: "mb10-a1",
      treeId: "mb10-tree-1",
      summary:
        "How MALDI-TOF MS vaporizes abundant ribosomal proteins inside an organic HCCA matrix, why lighter mass-to-charge (m/z) ions win the vacuum flight-tube race, fresh 18–24 h colony spotting, 70% formic acid overlay for yeasts/GP rods/Nocardia, daily BTS calibration, negative matrix QC, and Bruker log-score tiers.",
    },
    {
      index: 1,
      title:
        "The Three MALDI-TOF Guardrails: E. coli/Shigella, S. pneumo/S. mitis & RG3 Hard Stop",
      startSec: 260,
      analogyId: "mb10-a1",
      treeId: "mb10-tree-1",
      summary:
        "Mandatory 2026 Canadian MALDI-TOF misidentification and biosafety guardrails: biochemical + O-serogrouping confirmation for E. coli vs. Shigella, Optochin + 10% bile solubility for S. pneumoniae vs. S. mitis group, and the absolute PHAC RG3 hard stop before spotting suspect Brucella, Francisella, B. anthracis, Y. pestis, or B. mallei/pseudomallei.",
    },
    {
      index: 2,
      title:
        "One-Way Molecular Cleanroom: PCR Thermal Cycles, TaqMan vs. SYBR Melt Curve & Ct Math",
      startSec: 520,
      analogyId: "mb10-a2",
      treeId: "mb10-tree-2",
      summary:
        "Denaturation (~95°C), annealing (~55–65°C), and extension (~72°C) exponential doubling, RT-PCR cDNA synthesis for RNA viruses, TaqMan 5'-to-3' exonuclease hydrolysis probes vs. SYBR Green + mandatory Melt Curve (Tm) primer-dimer checks, inverse Ct quantitation (~3.3 cycles = 10-fold / 1 log10), primer Tm rule, and Taq C1V1 = C2V2 dilution math.",
    },
    {
      index: 3,
      title:
        "Unidirectional Rooms, PCR QC Rescue (IC Inhibition vs. NTC+) & Syndromic Resistance Panels",
      startSec: 780,
      analogyId: "mb10-a2",
      treeId: "mb10-tree-2",
      summary:
        "Strict 3-room unidirectional molecular workflow (Room 1 positive-pressure reagent prep → Room 2 extraction → Room 3 negative-pressure amplification), UNG + dUTP carryover digestion, 10% fresh bleach + UV, Failed Internal Control (heme/heparin inhibition — NEVER report negative!) vs. Positive NTC (amplicon contamination — HOLD ALL!), and syndromic BCID/GI/ME panels (mecA, vanA/B, blaKPC/blaNDM/blaCTX-M) + PulseNet Canada reflex culture.",
    },
    {
      index: 4,
      title:
        "Capstone Air-Traffic Control: Gram-Culture Discordance, Critical Calls, IQMH QA & Cascade AST",
      startSec: 1040,
      analogyId: "mb10-a3",
      treeId: "mb10-tree-2",
      summary:
        "Integrating all 10 Microbiology modules: resolving blood-culture Gram stain–culture discordance (Abiotrophia/Granulicatella pyridoxal satellitism & obligate anaerobes), Canadian STAT critical values with read-back, IQMH / ISO 15189 proficiency testing ethics, IVD verification vs. LDT validation, and CLSI M100 selective cascade stewardship (suppressing daptomycin in pneumonia & nitrofurantoin in bacteremia).",
    },
    {
      index: 5,
      title:
        "Final Five-Question Oral Rapid-Fire Microbiology CAMLPR Capstone Drill",
      startSec: 1300,
      analogyId: "mb10-a3",
      treeId: "mb10-tree-1",
      summary:
        "Sam and Dr. Maya sprint through five high-stakes Canadian CAMLPR oral bench cases spanning MALDI-TOF misID traps, RG3 biosafety hard stops, PCR Ct math and IC/NTC QC rescues, blood culture Gram-culture discordance, and IQMH/cascade stewardship rules to close out Clinical Microbiology.",
    },
  ],
  podcastTranscript: [
    // ==================== CHAPTER 0 (10 turns: mb10-t01 .. mb10-t10) ====================
    {
      id: "mb10-t01",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Welcome to our grand finale of Clinical Microbiology, Module Ten! I am Dr. Maya, sitting beside Sam as we bring together modern Canadian diagnostic powerhouses: MALDI-TOF mass spectrometry, real-time molecular P C R workflows, and an integrated multi-bench capstone synthesis tying all ten microbiology modules into one airtight CAMLPR exam framework.",
    },
    {
      id: "mb10-t02",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Ten modules deep and we made it to the modern twenty twenty-six bench! Maya, when I graduated years ago, identifying one single bacterium took twenty-four hours of biochemical tubes and API strips. Today Canadian hospital labs identify colonies in under two minutes with MALDI-TOF. Walk me through how that machine actually works using an everyday analogy!",
    },
    {
      id: "mb10-t03",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Picture Analogy One: the Grocery-Store Protein Barcode Scanner coupled to a high-speed Vacuum Ion Racetrack! MALDI-TOF stands for Matrix-Assisted Laser Desorption Ionization Time-of-Flight mass spectrometry. You smear a tiny whisper of a pure bacterial colony onto a metal target spot and cover it with a liquid organic acid matrix, usually alpha-cyano-four-hydroxycinnamic acid, or H C C A.",
    },
    {
      id: "mb10-t04",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Wait, why do we need that H C C A organic acid matrix drying right on top of the bacteria? Why not just fire the ultraviolet laser directly at the bare colony?",
    },
    {
      id: "mb10-t05",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "If you blast bare proteins straight with a nitrogen laser, they shatter into useless ash! The crystalline H C C A matrix acts like a shock-absorbing launchpad: it absorbs the laser energy, gently vaporizes intact bacterial proteins into a gas cloud, and donates protons so they become positively charged ions. Which bacterial proteins form the main species barcode?",
    },
    {
      id: "mb10-t06",
      speaker: "Sam",
      chapterIndex: 0,
      text: "I bet it is abundant housekeeping ribosomal proteins! Because every bacterium packs huge amounts of conserved ribosomal proteins in the two to twenty kilodalton mass range, giving a stable, reproducible fingerprint regardless of small media changes. Then how does the Time-of-Flight tube sort them?",
    },
    {
      id: "mb10-t07",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Spot on! An electric field launches all those charged ribosomal protein ions down a long vacuum flight tube with the same kinetic push. Just like a featherweight sprinter outrunning a heavy linebacker, lighter ions with a smaller mass-to-charge ratio fly faster and hit the detector first, while heavier ions arrive later, generating a species mass spectrum matched against a reference database!",
    },
    {
      id: "mb10-t08",
      speaker: "Sam",
      chapterIndex: 0,
      text: "That vacuum racetrack clicks instantly! Now hit me with the hands-on bench technique and quality control rules that CAMLPR loves to test under Preparation and Equipment domains. What colony age, smear thickness, and special extraction steps matter most?",
    },
    {
      id: "mb10-t09",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Always pick a fresh, pure, isolated colony aged eighteen to twenty-four hours and apply a thin, even film! Smearing too thick buries the matrix and kills your peaks, and mixed colonies scramble two barcodes together. For tough cell walls like yeasts, Gram-positive rods, mucoid capsules, or Nocardia, apply a seventy percent formic acid on-target overlay before the matrix, or run a full ethanol-formic acid-acetonitrile tube extraction!",
    },
    {
      id: "mb10-t10",
      speaker: "Sam",
      chapterIndex: 0,
      text: "And for daily MALDI-TOF quality control: we run a Bacterial Test Standard, or B T S, to calibrate mass accuracy, organism controls, and a blank matrix-only negative spot to catch plate carryover! On Bruker systems, a score of two point zero or higher gives species identification, one point seven zero to one point nine nine is genus level, and below one point seven zero is unreliable!",
    },

    // ==================== CHAPTER 1 (10 turns: mb10-t11 .. mb10-t20) ====================
    {
      id: "mb10-t11",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Perfection, Sam! If that daily B T S calibration or blank matrix negative control fails, you STOP, clean the target plate, recalibrate, and never release patient results until quality control passes. Now let us spotlight the three highest-yield twenty twenty-six Canadian CAMLPR traps on the MALDI-TOF bench: two famous misidentification twins and one life-saving biosafety hard stop!",
    },
    {
      id: "mb10-t12",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Bring on the traps! Every time a shiny automated instrument flashes a bright green high score, tired technologists are tempted to hit release automatically. What is MALDI-TOF Misidentification Trap Number One?",
    },
    {
      id: "mb10-t13",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Escherichia coli versus Shigella species! Genetically, Shigella sits right inside the E coli species complex with over ninety-eight percent ribosomal similarity. So when you spot a deadly stool Shigella colony onto MALDI-TOF, the analyzer cheerfully prints Escherichia coli with a gorgeous green score of two point three! If you blindly trust that score, you dismiss a nationally notifiable enteric pathogen as normal bowel flora!",
    },
    {
      id: "mb10-t14",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Whoa, what a huge clinical miss that would be! So whenever a stool isolate is colourless non-lactose fermenting on MacConkey agar, non-motile, anaerogenic with no gas or hydrogen sulfide on T S I, or lysine decarboxylase negative, we NEVER trust MALDI-TOF calling it E coli! We confirm with targeted biochemicals and Shigella O-serogrouping antisera A through D!",
    },
    {
      id: "mb10-t15",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Exactly right! Now jump straight to MALDI-TOF Misidentification Trap Number Two, which shows up constantly on cerebrospinal fluid, blood, and lower respiratory benches: Streptococcus pneumoniae versus the Streptococcus mitis and oralis viridans group!",
    },
    {
      id: "mb10-t16",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Oh, I remember this from Module Three! S pneumoniae and S mitis share almost identical ribosomal protein peaks, so MALDI-TOF can falsely label benign mouth flora S mitis as invasive pneumococcus, or fail to confidently separate true S pneumoniae! How does a Canadian technologist verify every suspect alpha-hemolytic isolate?",
    },
    {
      id: "mb10-t17",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Confirm with classic phenotypic bench tests every single time! Perform Optochin disk susceptibility using a six millimetre P disk incubated in five percent carbon dioxide, where a zone of fourteen millimetres or greater confirms S pneumoniae, and pair it with ten percent sodium deoxycholate Bile Solubility, where true pneumococci lyse crystal clear while S mitis stays cloudy! Never trust MALDI alone on alpha-hemolytic blood or C S F isolates!",
    },
    {
      id: "mb10-t18",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Double-checked with Optochin and Bile Solubility! Now give me Trap Number Three, the absolute Biosafety Hard Stop on MALDI-TOF that protects Canadian laboratory staff from fatal lab-acquired infections!",
    },
    {
      id: "mb10-t19",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "NEVER, EVER spot a suspected Risk Group Three sentinel agent onto an open MALDI-TOF target plate! That includes Brucella species, Francisella tularensis, Burkholderia mallei and pseudomallei, Bacillus anthracis, and Yersinia pestis. Why is spotting them a double catastrophe? First, open-bench smearing generates deadly infectious aerosols that cause Brucella and Francisella laboratory outbreaks!",
    },
    {
      id: "mb10-t20",
      speaker: "Sam",
      chapterIndex: 1,
      text: "And routine clinical MALDI libraries often omit Risk Group Three spectra, misidentifying Brucella as Ochrobactrum anthropi or Burkholderia pseudomallei as Burkholderia thailandensis! So if tiny slow Gram-negative coccobacilli or large Medusa-head Gram-positive rods appear, STOP before MALDI, seal plates inside a Class Two biosafety cabinet, alert the microbiologist, and refer to the Provincial Public Health Lab or N M L Winnipeg via Category A U N two eight one four!",
    },

    // ==================== CHAPTER 2 (10 turns: mb10-t21 .. mb10-t30) ====================
    {
      id: "mb10-t21",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "That hard stop could genuinely save your whole shift! Now let us cross the hallway into the Molecular Diagnostics suite for Analogy Two: the One-Way Microchip Cleanroom Assembly Line and Exponential Photocopy Machine! Real-time polymerase chain reaction, or real-time P C R, has transformed Canadian infectious disease testing across viruses, sterile fluids, respiratory panels, and rapid resistance genes.",
    },
    {
      id: "mb10-t22",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Start from the thermal-cycler fundamentals first, Maya! One of our workspace review questions literally asks for the exact order of the three thermal P C R steps. Walk me through each step and its classic temperature!",
    },
    {
      id: "mb10-t23",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Remember the order: Denaturation, Annealing, Extension! Step One, Denaturation around ninety-five degrees Celsius, unzips double-stranded D N A into single strands. Step Two, Annealing around fifty-five to sixty-five degrees Celsius, lets primers bind complementary targets. Step Three, Extension at seventy-two degrees Celsius, lets thermostable Taq D N A polymerase synthesize new strands five prime to three prime!",
    },
    {
      id: "mb10-t24",
      speaker: "Sam",
      chapterIndex: 2,
      text: "For R N A viruses like influenza, R S V, SARS-CoV-2, or enterovirus, Reverse Transcriptase P C R copies viral R N A into complementary D N A first! Wait: what about the primer melting temperature formula and Taq dilution math from our exam bank?",
    },
    {
      id: "mb10-t25",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Great recall! The Wallace melting temperature rule adds four degrees for each G or C base plus two degrees for each A or T base. And for master-mix dilutions, use C one V one equals C two V two: if a fifty microlitre reaction needs zero point zero one units per microlitre of Taq from a five unit per microlitre stock, that requires zero point one microlitres of stock, pipetted cleanly as one microlitre of a one-in-ten dilution!",
    },
    {
      id: "mb10-t26",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Never try to pipette zero point one microlitres neat; always use a one-in-ten working dilution! Now compare the two main ways real-time P C R creates live fluorescence inside the closed tube: TaqMan hydrolysis probes versus S Y B R Green dye!",
    },
    {
      id: "mb10-t27",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "A TaqMan hydrolysis probe is a sequence-specific sniper! It carries a fluorescent Reporter dye on the five-prime end and a Quencher dye on the three-prime end. While intact, the quencher mutes the glow. During extension, Taq polymerase chews right through the bound probe using its five-prime to three-prime exonuclease activity, freeing the reporter to flash brightly! Because different probes carry different colours, TaqMan lets you multiplex several pathogens in one tube!",
    },
    {
      id: "mb10-t28",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Whereas S Y B R Green is an inexpensive fluorescent dye that slips into ANY double-stranded D N A, including accidental primer-dimers! So whenever a lab runs S Y B R Green real-time P C R, it MUST finish with a post-amplification Melt Curve analysis, slowly heating the tube to verify one sharp specific melting peak rather than a lower-temperature primer-dimer bump!",
    },
    {
      id: "mb10-t29",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Brilliant! Now let us drill the number-one quantitative real-time P C R concept on CAMLPR: the Cycle Threshold, or C t value! What does C t measure, and which patient has a higher viral load: Patient A with a C t of nineteen or Patient B with a C t of twenty-nine?",
    },
    {
      id: "mb10-t30",
      speaker: "Sam",
      chapterIndex: 2,
      text: "C t is an INVERSE scale: LOWER C t means HIGHER starting load, because abundant target crosses threshold early! At one hundred percent efficiency, every three point three cycles equals a ten-fold or one log-ten difference. So ten cycles lower, C t nineteen versus twenty-nine, means Patient A carries roughly one thousand times, or three log-ten, MORE virus!",
    },

    // ==================== CHAPTER 3 (10 turns: mb10-t31 .. mb10-t40) ====================
    {
      id: "mb10-t31",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "One thousand times more template from a ten-cycle C t drop! Just remember C t values are semi-quantitative and depend on swab quality and assay platform, so never compare raw C t numbers across two different analyzers. Now let us walk through our One-Way Cleanroom Assembly Line: how do Canadian molecular labs stop trillion-copy amplicon contamination from ruining an entire department?",
    },
    {
      id: "mb10-t32",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Strict three-room unidirectional workflow! Room One is Pre-P C R Reagent Preparation, kept strictly D N A-free under POSITIVE air pressure so clean air blows outward and keeps wandering amplicons out. Room Two is Specimen Preparation and Nucleic Acid Extraction inside dedicated biosafety cabinets. Room Three is Amplification and Post-P C R Detection under NEGATIVE air pressure so amplicons stay trapped inside!",
    },
    {
      id: "mb10-t33",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "And the golden cleanroom law: people, colour-coded coats, racks, and pipettes move strictly forward from Room One to Two to Three, NEVER backward! Add aerosol-barrier filtered tips, fresh ten percent bleach with seventy percent ethanol and ultraviolet light to destroy surface D N A, plus Uracil-N-Glycosylase, or U N G, with d U T P to digest stray prior-run amplicons!",
    },
    {
      id: "mb10-t34",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Wait, let us walk straight into the two classic real-time P C R quality control emergencies that CAMLPR loves to disguise inside clinical vignettes! Emergency One: a bloody cerebrospinal fluid specimen or a green-top lithium heparin tube tests Target Not Detected, AND its Internal Control fails to amplify!",
    },
    {
      id: "mb10-t35",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Red alert for P C R INHIBITION! Blood heme, heparin, and stool bile salts poison Taq polymerase directly, which is why green-top heparin tubes are banned for molecular assays; always draw lavender E D T A! When the Internal Control fails in a negative sample, it is INVALID and CANNOT be reported negative: dilute one-in-five or one-in-ten and re-extract, or redraw E D T A!",
    },
    {
      id: "mb10-t36",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Never call an inhibited specimen negative! Now give me Emergency Two: during a batch of twenty-four patient specimens, the No-Template Control, or N T C, containing pure water and master mix suddenly crosses threshold at C t thirty-one!",
    },
    {
      id: "mb10-t37",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "A positive No-Template Control screams AMPLICON OR REAGENT CONTAMINATION! You must immediately STOP and HOLD ALL patient results from that run, especially positives, because you cannot trust which patient tubes picked up the same contaminant! Decontaminate benches and pipettes with fresh ten percent bleach and ultraviolet light, discard open master-mix aliquots, audit unidirectional Room One to Three discipline, and repeat the run with fresh reagents!",
    },
    {
      id: "mb10-t38",
      speaker: "Sam",
      chapterIndex: 3,
      text: "And if the External Positive Control fails to amplify, we hold all patient negatives because our reagents, primers, or thermal cycler may be broken! Now connect molecular diagnostics to twenty twenty-six Canadian syndromic multiplex panels: Blood Culture Identification panels, Meningitis-Encephalitis panels, and Gastrointestinal panels!",
    },
    {
      id: "mb10-t39",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "A Blood Culture Identification panel runs straight off positive broth in one hour, flagging both organism and critical resistance genes: m e c A for M R S A, v a n A and v a n B for V R E, b l a C T X-M for E S B L, and carbapenemases like b l a K P C, b l a N D M, and b l a O X A-forty-eight, driving immediate therapy and isolation!",
    },
    {
      id: "mb10-t40",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Remember two huge caveats! First, genotype does not equal full phenotype: missing a listed resistance gene never guarantees susceptibility because porin loss or unlisted enzymes still happen, so phenotypic C L S I susceptibility stays mandatory! Second, positive stool multiplex bacteria like Salmonella, Shigella, and Shiga-toxin E coli require REFLEX CULTURE for susceptibility testing and PulseNet Canada whole-genome sequencing!",
    },

    // ==================== CHAPTER 4 (10 turns: mb10-t41 .. mb10-t50) ====================
    {
      id: "mb10-t41",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "And remember P C R detects non-viable dead D N A for days after antibiotics, so never use multiplex P C R blindly as an early test of cure! Now step up into Analogy Three, our Integrated Multi-Bench Capstone Synthesis: the Hospital Air-Traffic Control Tower! Here we tie together pre-analytical rejection, Gram stain versus culture discordance, critical value calls, I Q M H quality assurance, and antimicrobial stewardship!",
    },
    {
      id: "mb10-t42",
      speaker: "Sam",
      chapterIndex: 4,
      text: "I love ending with an integrated bench-wide control tower because real CAMLPR case questions mix modules together! Start with radar cross-checking: what happens when a positive blood culture broth Gram stain clearly shows Gram-positive cocci in chains, yet our routine aerobic sheep blood and MacConkey plates show ZERO growth after twenty-four to forty-eight hours?",
    },
    {
      id: "mb10-t43",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Classic Gram-culture discordance! Check three suspects right away. First, pyridoxal-dependent Nutritionally Variant Streptococci, Abiotrophia defectiva and Granulicatella adiacens: cross-streak Staphylococcus aureus on sheep blood agar or add a vitamin B six disk to reveal tiny satellite colonies! Second, subculture onto anaerobic Brucella agar for strict obligate anaerobes! Third, check prior patient antibiotics and run direct blood culture multiplex P C R!",
    },
    {
      id: "mb10-t44",
      speaker: "Sam",
      chapterIndex: 4,
      text: "That Abiotrophia and Granulicatella satellite trick alongside obligate anaerobes is pure exam gold! And what about pre-analytical gatekeeping at our control tower: which routine specimens do we reject immediately, versus which irreplaceable specimens do we NEVER throw away?",
    },
    {
      id: "mb10-t45",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Reject dry swabs, leaked or unlabelled routine specimens, Foley catheter tips, formed stools for Clostridioides difficile, inpatient stool cultures ordered past hospital day three, sputum with more than twenty-five squamous epithelial cells per low-power field, and heparinized tubes for P C R! By contrast, NEVER discard irreplaceable invasive specimens like cerebrospinal fluid, surgical tissue, or bone marrow; contact the physician immediately, get documented approval, and append a clear quality disclaimer on the report!",
    },
    {
      id: "mb10-t46",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Now sound the emergency klaxon at our Air-Traffic Control Tower: give me the essential Canadian Microbiology STAT Critical Value call list that demands immediate telephone notification with documented read-back!",
    },
    {
      id: "mb10-t47",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Memorize six immediate Canadian STAT phone calls with documented read-back: first, ANY positive blood culture Gram stain; second, ANY positive cerebrospinal fluid Gram stain, P C R, or culture; third, STAT positive malaria with species and percent parasitemia; fourth, acid-fast bacilli smear or Mycobacterium tuberculosis P C R positive; fifth, suspected Risk Group Three sentinel agents; and sixth, C P E carbapenemases and Candida auris to Infection Prevention and Control!",
    },
    {
      id: "mb10-t48",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Every single one of those six saves lives and stops hospital outbreaks! Now let us lock down the Quality Assurance pillar under I Q M H and I S O fifteen one eight nine: what are the ironclad ethical rules for Proficiency Testing, and how does method verification differ from method validation?",
    },
    {
      id: "mb10-t49",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Proficiency Testing samples from I Q M H or Accreditation Canada MUST be processed identically to routine patient samples! Never run special extra repeats, never refer them out, and NEVER discuss results with another lab before closing! For new assays, Health Canada-cleared kits require method VERIFICATION of accuracy, precision, and range, whereas laboratory-developed tests require full VALIDATION adding sensitivity, specificity, limit of detection, and interferences!",
    },
    {
      id: "mb10-t50",
      speaker: "Sam",
      chapterIndex: 4,
      text: "And seal Chapter Four with C L S I selective cascade reporting: suppress broad reserve drugs like meropenem or linezolid when narrow first-line drugs test susceptible! Plus remember site bans: NEVER report daptomycin for pneumonia because lung surfactant inactivates it, NEVER report nitrofurantoin for bacteremia, and NEVER report first- or second-generation cephalosporins or aminoglycosides for Salmonella or Shigella!",
    },

    // ==================== CHAPTER 5 (10 turns: mb10-t51 .. mb10-t60) ====================
    {
      id: "mb10-t51",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "You are sounding like a seasoned Canadian senior microbiology technologist, Sam! Time for our grand finale: the Five-Question Rapid-Fire Oral CAMLPR Capstone Drill! Question One: a non-lactose-fermenting, non-motile stool colony is spotted on MALDI-TOF and prints Escherichia coli with a green score of two point three four. Meanwhile, on the next bench, a blood culture grows tiny slow Gram-negative coccobacilli from a patient who drank unpasteurized goat milk. What are your exact two actions?",
    },
    {
      id: "mb10-t52",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Action One: NEVER trust MALDI-TOF calling a non-lactose-fermenting stool isolate normal E coli! Confirm with targeted biochemicals and Shigella O-serogrouping A through D! Action Two: HARD STOP before MALDI-TOF on the goat-milk blood isolate! Suspect Risk Group Three Brucella, tape plates inside a Class Two biosafety cabinet, alert the microbiologist, and refer via T D G Category A!",
    },
    {
      id: "mb10-t53",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Ten out of ten! Question Two: a positive cerebrospinal fluid culture grows alpha-hemolytic colonies that MALDI-TOF calls Streptococcus pneumoniae or S mitis group at score two point one four. Next door, a direct MALDI smear of creamy yeast fails at score one point five two. Resolve BOTH!",
    },
    {
      id: "mb10-t54",
      speaker: "Sam",
      chapterIndex: 5,
      text: "For the C S F isolate, confirm immediately with an Optochin disk in carbon dioxide looking for fourteen millimetres or greater AND ten percent Bile Solubility, plus a STAT critical phone call! For the yeast, pick a fresh eighteen to twenty-four hour pure colony and apply a seventy percent formic acid overlay or tube extraction, watching for Candida auris!",
    },
    {
      id: "mb10-t55",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Flawless! Question Three hits molecular real-time P C R math and quality control: Nasopharyngeal Swab A amplifies influenza A at C t eighteen point five while Swab B amplifies at C t twenty-eight point four on the same assay. On the very same run, a bloody cerebrospinal fluid specimen shows Target Not Detected AND Internal Control Undetected. Interpret both!",
    },
    {
      id: "mb10-t56",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Lower C t means higher viral load, and roughly three point three cycles equals a ten-fold change! So nearly ten cycles lower means Swab A carries roughly one thousand times, or three log-ten, MORE virus than Swab B! For the bloody C S F whose Internal Control failed, that is P C R INHIBITION from heme! The negative result is INVALID and MUST NOT be released; dilute one-in-five or one-in-ten and re-extract!",
    },
    {
      id: "mb10-t57",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "You crushed both the log-ten math and the inhibition rescue! Question Four: during an evening batch of twenty respiratory P C R specimens, your No-Template Control crosses threshold at C t thirty-two. What happened, what do you do with the patient results right now, and which three-room airflow rule prevents this disaster?",
    },
    {
      id: "mb10-t58",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Positive N T C means amplicon or reagent contamination! HOLD ALL patient results from the run, decontaminate benches and pipettes with fresh ten percent bleach and ultraviolet light, discard open reagents, verify U N G and filtered tips, and rerun! Prevention demands unidirectional flow: Room One positive-pressure prep to Room Two extraction to Room Three negative-pressure amplification, never backward!",
    },
    {
      id: "mb10-t59",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Final Question Five, the ultimate multi-bench capstone! An endocarditis blood culture shows Gram-positive cocci in chains on direct broth smear but ZERO growth on routine sheep blood agar at forty-eight hours; simultaneously, a sputum Staphylococcus aureus isolate tests daptomycin susceptible in vitro, and an I Q M H proficiency testing swab arrives. Give me your three rapid-fire Canadian bench calls!",
    },
    {
      id: "mb10-t60",
      speaker: "Sam",
      chapterIndex: 5,
      text: "First, suspect pyridoxal-dependent Abiotrophia or Granulicatella and cross-streak Staphylococcus aureus on sheep blood agar to catch satellite colonies, while checking anaerobic plates! Second, SUPPRESS daptomycin on the sputum report because pulmonary surfactant inactivates daptomycin in pneumonia! Third, test the I Q M H proficiency sample identically to a routine patient specimen with zero inter-lab discussion! Maya, that wraps all ten Clinical Microbiology modules, and I feel truly ready to walk into that Prometric exam room with total confidence!",
    },
  ],
  analogies: [
    {
      id: "mb10-a1",
      title:
        "MALDI-TOF Mass Spectrometry: Principles, Prep, QC & 3 Mandatory Guardrails",
      metaphorTitle:
        "The Grocery-Store Protein Barcode Scanner & Vacuum Ion Racetrack",
      everydayParallel:
        "Picture scanning groceries at checkout, except instead of zebra stripes, you fire a laser at bacterial proteins embedded in a crystal launchpad (HCCA matrix) inside a vacuum racetrack! Abundant ribosomal proteins ionize intact without shattering and sprint down the tube: featherweight ions (smaller mass-to-charge ratio, m/z) fly faster and hit the finish detector first, while heavier ions trail behind—generating a unique species spectral barcode in seconds! Yet even the smartest barcode scanner gets fooled by identical twins (E. coli vs. Shigella; S. pneumoniae vs. S. mitis), needs a nutcracker (70% formic acid) to crack tough yeast shells, and MUST NEVER touch explosive Risk Group 3 packages (Brucella, Francisella, B. anthracis) on an open counter!",
      labReality:
        "MALDI-TOF MS (Matrix-Assisted Laser Desorption/Ionization Time-of-Flight) identifies pure fresh 18–24 h colonies by profiling conserved ribosomal proteins (2–20 kDa) embedded in α-cyano-4-hydroxycinnamic acid (HCCA) matrix. Daily QC requires Bacterial Test Standard (BTS, E. coli DH5α calibration), organism controls, and a blank matrix-only negative spot (detects plate carryover). Bruker log-score tiers: ≥2.00 = high-confidence species ID (green); 1.70–1.99 = low-confidence/genus ID (yellow); <1.70 = no reliable ID (red). Thick/tough cell walls (Candida/Cryptococcus yeasts, GP rods, mucoid isolates, Nocardia) require 70% formic acid on-target overlay (extended direct transfer) or ethanol/formic acid/acetonitrile tube extraction (note: Mycobacterium/Nocardia require validated heat/ethanol inactivation inside a Class II BSC first!). CRITICAL 2026 CAMLPR GUARDRAILS: (1) E. coli vs. Shigella share >98% ribosomal homology → NEVER dismiss NLF/non-motile stool isolates called 'E. coli' without biochemical + Shigella O-serogrouping A–D; (2) S. pneumoniae vs. S. mitis/oralis group overlap → ALWAYS confirm with Optochin (≥14 mm on 6 mm P disk in CO₂) and/or 10% sodium deoxycholate Bile Solubility; (3) BIOSAFETY HARD STOP: NEVER spot suspect RG3 agents (Brucella, Francisella tularensis, Burkholderia mallei/pseudomallei, Bacillus anthracis, Yersinia pestis) on an open MALDI plate (lethal aerosol risk + database omission causing misID such as Brucella → Ochrobactrum anthropi!)—seal inside Class II BSC & refer to Provincial PHL / NML Winnipeg (TDG Cat A UN 2814)!",
      svgType: "maldi-pcr-workflow",
      keyTakeaways: [
        "Ion Racetrack Physics: Soft laser desorption from HCCA matrix ionizes abundant ribosomal proteins (2–20 kDa); LIGHTER ions (lower m/z) travel FASTER down the vacuum flight tube and strike the detector first!",
        "Prep & Daily QC: Pick thin, pure, fresh (18–24 h) colonies; use 70% formic acid on-target overlay or tube extraction for yeasts/GP rods/Nocardia; run daily BTS calibration + blank matrix negative QC (HOLD runs if QC fails!).",
        "Guardrail #1 (E. coli vs. Shigella): MALDI-TOF routinely calls Shigella as high-score E. coli! Always verify NLF/non-motile/anaerogenic stool isolates via biochemicals + Shigella O-serogrouping (A–D).",
        "Guardrail #2 (S. pneumoniae vs. S. mitis group): Ribosomal spectra overlap heavily! Confirm every suspect alpha-hemolytic CSF/blood/sputum isolate with Optochin (≥14 mm in CO₂) and/or 10% Bile Solubility.",
        "Guardrail #3 (RG3 Biosafety HARD STOP): NEVER spot suspect Brucella, Francisella, B. anthracis, Y. pestis, or Burkholderia mallei/pseudomallei onto an open MALDI plate (aerosol & Ochrobactrum/B. thailandensis misID hazard)—keep inside Class II BSC & refer to Provincial PHL / NML Winnipeg!",
      ],
      canadaUpdate2026: {
        title:
          "MALDI-TOF MS (CLSI M58) as 2026 Canadian Core Bench Standard with Mandatory MisID & RG3 Guardrails",
        legacyNote:
          "Older Canadian textbooks and legacy CSMLS recall sheets relied on 24–48 h manual API strips/biochemical panels as primary ID and lacked MALDI-TOF misidentification or RG3 extraction protocols.",
        modernRule:
          "In 2026 Canadian clinical microbiology laboratories, MALDI-TOF MS (governed by CLSI M58 and IQMH QA) is the standard first-line identification platform for bacteria and yeasts—paired with mandatory supplemental phenotypic guardrails for E. coli/Shigella and S. pneumoniae/S. mitis, validated BSC inactivation for Mycobacterium/Nocardia, and an absolute PHAC CBS 3rd Ed. hard stop before MALDI on suspected RG3 sentinel organisms.",
      },
      sourceCitation:
        "CLSI M58 (Methods for the Identification of Cultured Microorganisms Using MALDI-TOF MS); PHAC Canadian Biosafety Standard (3rd Ed., RG3 Sentinel Rules); IQMH Microbiology Guidelines; CAMLPR PT-6, EI-6, ER-1, SF-3.",
    },
    {
      id: "mb10-a2",
      title:
        "Real-Time PCR, Ct Quantitation, Unidirectional Rooms & Syndromic Panels",
      metaphorTitle:
        "The One-Way Microchip Cleanroom Assembly Line & Exponential Photocopy Machine",
      everydayParallel:
        "Imagine a hyper-sensitive microchip factory running a photocopy machine that doubles every sheet each cycle (2ⁿ)—turning one single DNA molecule into over a billion copies in 30 cycles! If even one microscopic copy floats backward into the clean mixing room, every single blueprint in the building turns falsely positive! That is why a molecular lab enforces a strict ONE-WAY street: Room 1 (Reagent Prep, positive air pressure blowing clean air OUT) → Room 2 (Specimen Extraction) → Room 3 (Amplification, negative air pressure trapping dirty amplicons IN)—NEVER carry lab coats, pipettes, or tubes backward! And think of the Ct (Cycle Threshold) like a race timer: the MORE virus you start with, the EARLIER it crosses the finish line (LOWER Ct = HIGHER load; every ~3.3 cycles = 10× difference)!",
      labReality:
        "PCR thermal cycles: (1) Denaturation (~94–95°C, melts dsDNA) → (2) Annealing (~55–65°C, primers bind; short primer Wallace rule Tm ≈ 4[G+C] + 2[A+T]) → (3) Extension (~72°C, thermostable Taq polymerase extends 5'→3'; master-mix math via C₁V₁ = C₂V₂). RT-PCR uses Reverse Transcriptase to convert viral RNA to cDNA before cycling. Real-Time Detection: TaqMan hydrolysis probes (5' Reporter + 3' Quencher cleaved by Taq 5'→3' exonuclease → sequence-specific & multiplexable) vs. SYBR Green (intercalates ANY dsDNA → REQUIRES post-PCR Melt Curve [Tm] to rule out primer-dimers!). Ct Rule: Inverse log-linear relationship—LOWER Ct = HIGHER starting template (~3.3 cycles = 10-fold / 1 log₁₀ at 100% efficiency; e.g., ΔCt 10 ≈ 1,000× load difference!). Unidirectional 3-Room Workflow: Room 1 Reagent Prep (+pressure, DNA-free) → Room 2 Extraction (BSC, aerosol-barrier filter tips) → Room 3 Amplification (−pressure) + fresh 10% bleach/70% ethanol + UV + UNG (Uracil-N-Glycosylase)/dUTP carryover digestion. QC Controls: Internal Control (IC) FAILS in target-negative sample = PCR INHIBITION (heme, HEPARIN—NEVER use green-top heparin tubes, draw lavender EDTA!, stool bile salts → INVALID, cannot report negative; dilute 1:5–1:10 & re-extract or redraw EDTA!). No-Template Control (NTC) POSITIVE = Amplicon/Reagent Contamination → HOLD ALL patient results, bleach/UV decontaminate, discard open reagents, audit Room 1→3 workflow & rerun! Syndromic Multiplex Panels (BCID, ME, GI, Respiratory) rapidly flag mecA, vanA/B, blaCTX-M, blaKPC/blaNDM/blaOXA-48—but genotype ≠ complete phenotype (confirm with CLSI AST!) and GI bacterial positives require REFLEX CULTURE for AST + PulseNet Canada WGS!",
      svgType: "maldi-pcr-workflow",
      keyTakeaways: [
        "Thermal Cycle & Detection: Denature (~95°C) → Anneal (~55–65°C) → Extend (~72°C). TaqMan 5'→3' exonuclease probes are sequence-specific/multiplexable; SYBR Green REQUIRES Melt Curve (Tm) to detect primer-dimers!",
        "Ct Quantitative Math: LOWER Ct = HIGHER starting load! At 100% efficiency, every ~3.3 cycles = 10-fold (1 log₁₀) difference (~10 cycles = 1,000× / 3 log₁₀!). Also verify Taq dilutions with C₁V₁ = C₂V₂!",
        "3-Room One-Way Cleanroom: Room 1 Reagent Prep (POSITIVE pressure) → Room 2 Extraction → Room 3 Amplification (NEGATIVE pressure). NEVER walk pipettes/gowns/amplicons backward; use UNG + dUTP, filter tips, 10% fresh bleach + UV!",
        "PCR QC Gold Standard: Failed Internal Control (IC−, Target−) = PCR INHIBITION (heparin/heme/stool → INVALID negative, dilute/re-extract or redraw lavender EDTA!). Positive NTC = Contamination → HOLD ALL results, bleach/UV, rerun!",
        "Syndromic Multiplex & Reflex Culture: BCID detects mecA, vanA/B, blaCTX-M, blaKPC/NDM/OXA-48 in ~1 h (still confirm full phenotypic CLSI AST!); positive GI PCR for Salmonella/Shigella/STEC REQUIRES reflex culture for AST & PulseNet Canada WGS!",
      ],
      canadaUpdate2026: {
        title:
          "2026 Canadian Syndromic Multiplex PCR, PulseNet Canada Reflex Culture & ISO 15189 Molecular QC",
        legacyNote:
          "Older texts emphasized open-tube agarose gel electrophoresis PCR (extreme amplicon carryover risk) and did not integrate rapid syndromic BCID resistance markers or reflex culture for WGS.",
        modernRule:
          "2026 Canadian laboratories standardize on closed-tube real-time PCR and multiplex syndromic panels (BCID, ME, GI, Respiratory) under IQMH / ISO 15189 unidirectional room and UNG/IC/NTC controls, rejecting heparinized molecular tubes in favour of EDTA and mandating reflex culture on positive GI PCR bacterial targets for AST and PulseNet Canada whole-genome sequencing (WGS).",
      },
      sourceCitation:
        "CLSI MM03 (Molecular Diagnostic Methods for Infectious Diseases) & MM17; IQMH Molecular Diagnostics Accreditation Standards; PulseNet Canada WGS Reflex Culture Guidelines; Workspace 100 Micro Q&A (#65, #92, #98–99); CAMLPR PT-10, EI-2, ER-2, QA-5, QA-6.",
    },
    {
      id: "mb10-a3",
      title:
        "Integrated Multi-Bench Microbiology Capstone: Discordance, Critical Calls & IQMH QA",
      metaphorTitle:
        "The Hospital Air-Traffic Control Tower: Pre-Analytical Gate, Radar Cross-Check & Stewardship Flight Plan",
      everydayParallel:
        "Step into the Air-Traffic Control Tower overlooking all ten Clinical Microbiology benches at once! At the departure gate (pre-analytical triage), you turn back unlabelled routine swabs, contaminated saliva sputums, Foley tips, and heparin PCR tubes—yet you NEVER trash an irreplaceable CSF or surgical biopsy (you escalate with a physician disclaimer). On radar (Gram stain vs. culture), if blood broth flashes Gram-positive chains yet routine blood agar stays blank, you immediately check for vitamin B₆-craving Abiotrophia/Granulicatella satellites or obligate anaerobes! When an emergency hits (positive blood/CSF, STAT malaria, AFB+ TB, RG3 sentinel, CPE/Candida auris), you hit the STAT telephone klaxon with documented read-back. And behind every flight, IQMH proficiency audits and CLSI selective cascade reporting keep Canadian patient care safe and antibiotics protected!",
      labReality:
        "Integrated CAMLPR Capstone Operations combine 4 pillars: (1) Pre-Analytical Rejection vs. Irreplaceable Rescue: Reject unlabelled routine specimens, dry swabs, Foley catheter tips, formed stool for C. difficile, inpatient >3-day stool cultures, sputum >25 SEC/LPF, and heparin tubes for PCR; NEVER discard irreplaceable CSF/tissue/deep aspirates (call clinician, document acceptance & report disclaimer). (2) Gram Stain–Culture Discordance: Blood culture broth shows pleomorphic GPC in chains with NO growth on 5% SBA/MAC → check Nutritionally Variant Streptococci (Abiotrophia defectiva / Granulicatella adiacens: requires pyridoxal [Vitamin B₆] / L-cysteine → cross-streak S. aureus on SBA or pyridoxal disk for satellitism!), strict obligate anaerobes (subculture anaerobic BBE/Brucella), or prior antibiotic exposure (run BCID multiplex PCR). Direct CSF/fluid GNR with no SBA growth → fastidious H. influenzae (X+V Chocolate agar) or HACEK. (3) Canadian Critical Values (STAT immediate phone call + documented read-back with date/time/receiver): Positive blood culture Gram stain, positive CSF Gram stain/PCR/culture, STAT positive malaria (species + % parasitemia), AFB+ smear / MTBC PCR+, suspect RG3 sentinel agent, and CPE / Candida auris IPC alerts. (4) IQMH / ISO 15189 QA & CLSI Stewardship: Proficiency Testing (EQA) MUST be processed identically to routine patient samples—NEVER run extra non-routine duplicates, refer out, or discuss results with another lab before closing (CAPA required on failures!). Health Canada-cleared IVDs undergo method VERIFICATION (accuracy, precision, reportable range); LDTs undergo full VALIDATION (adds analytical sensitivity, specificity, LoD, interference). New non-exempt media (Chocolate, MTM, Campy-BAP) & molecular lots require parallel QC. CLSI M100 Selective Cascade Reporting suppresses reserve agents (meropenem, cefepime, linezolid) when narrow first-line drugs test S; NEVER report daptomycin for pneumonia (inactivated by lung surfactant!), nitrofurantoin/oral fosfomycin for bacteremia/pyelonephritis, or 1st/2nd-gen cephalosporins/aminoglycosides for Salmonella/Shigella!",
      svgType: "biosafety-levels",
      keyTakeaways: [
        "Gram Stain–Culture Discordance: Positive blood broth showing GPC in chains + NO growth on routine SBA/MAC → test for pyridoxal-dependent Abiotrophia/Granulicatella (S. aureus cross-streak satellitism on SBA!) AND subculture for strict obligate anaerobes!",
        "Canadian STAT Critical Value List (Phone + Read-Back): Positive blood culture, positive CSF Gram/PCR/culture, STAT positive malaria, AFB+ smear / MTBC PCR+, suspect RG3 sentinel agent, and CPE / Candida auris IPC alerts!",
        "IQMH / ISO 15189 Proficiency Testing Ethics: Test PT samples IDENTICALLY to routine patient specimens; ZERO extra non-routine duplicate runs, ZERO referral, ZERO inter-laboratory discussion before survey close; complete CAPA for any miss!",
        "Verification vs. Validation & Media QC: Health Canada-cleared IVDs = Verification (accuracy, precision, reportable range); LDTs = full Validation (adds sensitivity, specificity, LoD, interference). CLSI M22 non-exempt media (Chocolate, MTM, Campy-BAP) require organism QC on every new lot!",
        "CLSI M100 Selective Cascade Stewardship: Suppress broad-spectrum reserve drugs when narrow agents are S; NEVER report daptomycin for pneumonia (surfactant-inactivated!), nitrofurantoin for blood/pyelonephritis, or 1st/2nd-gen cephalosporins/aminoglycosides for Salmonella/Shigella!",
      ],
      canadaUpdate2026: {
        title:
          "IQMH / ISO 15189:2022 Quality Governance, Critical Value Read-Back & CLSI M100 Selective Cascade Reporting",
        legacyNote:
          "Older bench manuals released full unselective antibiotic panels regardless of infection site and lacked harmonized ISO 15189:2022 verification/validation and Choosing Wisely Canada diagnostic stewardship rules.",
        modernRule:
          "In 2026 Canadian laboratories accredited under IQMH / Accreditation Canada (ISO 15189:2022), strict PT integrity, documented STAT critical-value read-backs, formal IVD verification vs. LDT validation, and automated CLSI M100 selective/cascade antimicrobial stewardship suppression (including banning daptomycin on respiratory reports) are core CAMLPR entry-to-practice competencies.",
      },
      sourceCitation:
        "ISO 15189:2022 & IQMH Microbiology Quality Requirements; CLSI M100 (Selective/Cascade AST Reporting) & CLSI M22-A3; Michener MI905 Integrated Bench SOPs; PHAC CBS 3rd Ed.; CAMLPR PT, EI, ER, QA, RC, SF.",
    },
  ],
  decisionTrees: [
    {
      id: "mb10-tree-1",
      title:
        "MALDI-TOF MS Result Verification & Biosafety Guardrail Tree",
      subtitle:
        "Stepwise 2026 Canadian MALDI-TOF bench triage covering RG3 STOP-before-MALDI, daily BTS/matrix QC, E. coli vs. Shigella, S. pneumoniae vs. S. mitis, and low-score yeast formic acid extraction.",
      dacumCodes: ["PT-6", "EI-6", "ER-1", "QA-4", "SF-3"],
      startNodeId: "start",
      nodes: {
        start: {
          id: "start",
          prompt:
            "You are staffing the Canadian Clinical Microbiology identification bench with a MALDI-TOF MS analyzer. Before spotting a freshly grown isolate onto the open target plate, check BOTH your daily instrument QC log AND the organism's colony/Gram appearance:",
          analogyHint:
            "Check TWO safety gates BEFORE touching the target plate: (1) Did daily BTS + blank matrix QC pass? (2) Could this slow tiny GNCB or Medusa-head GPB be a Risk Group 3 agent?",
          options: [
            {
              label:
                "RED FLAG: Slow-growing (48–72 h) pinpoint colonies from a blood culture (patient drank unpasteurized cheese/milk) showing tiny faint 'fine-sand' Gram-negative coccobacilli, Urease(+) rapid — suspect Brucella / Francisella / RG3 sentinel agent!",
              nextId: "terminal-rg3-stop",
              isBestPractice: true,
              feedback:
                "LIFE-SAVING BIOSAFETY CATCH! NEVER spot suspect RG3 agents onto an open MALDI-TOF target plate—stop immediately inside the Class II BSC!",
            },
            {
              label:
                "Instrument QC Alert: Today's Bacterial Test Standard (BTS) calibration failed mass-accuracy tolerance OR the blank HCCA matrix-only negative control spot produced a bacterial spectrum (score 1.92).",
              nextId: "terminal-bts-fail",
              isBestPractice: true,
              feedback:
                "QA HARD STOP! Daily BTS calibration and blank matrix negative QC must BOTH pass before any patient isolate is analyzed or released.",
            },
            {
              label:
                "Daily BTS calibration & blank matrix negative QC PASSED, and routine safe 18–24 h isolated colonies are spotted thinly with HCCA matrix onto the MALDI-TOF target plate.",
              nextId: "maldi-output",
              isBestPractice: true,
              feedback:
                "Both pre-spotting safety and QC gates cleared! Now inspect the MALDI-TOF score and species output for mandatory 2026 verification traps.",
            },
            {
              label:
                "Spot the slow-growing tiny 'fine-sand' Gram-negative coccobacilli directly on the open MALDI-TOF target plate anyway to get a rapid ID in 2 minutes.",
              nextId: "start",
              isBestPractice: false,
              feedback:
                "CRITICAL BIOSAFETY VIOLATION! Spotting suspect Brucella, Francisella, B. anthracis, Y. pestis, or Burkholderia mallei/pseudomallei outside a BSC generates lethal infectious aerosols AND standard IVD libraries misID Brucella as Ochrobactrum anthropi! Re-select the RG3 hard stop!",
            },
          ],
        },
        "maldi-output": {
          id: "maldi-output",
          prompt:
            "The MALDI-TOF MS run finishes in 90 seconds. Inspect the spectral score, organism ID, specimen source, and primary plate morphology to choose your next action:",
          analogyHint:
            "Watch for the 2 infamous ribosomal-twin traps (E. coli/Shigella & S. pneumo/S. mitis) AND thick yeast cell walls needing a formic acid nutcracker!",
          options: [
            {
              label:
                "Stool culture colourless NLF on MacConkey (non-motile, TSI K/A no gas/no H₂S) → MALDI prints 'Escherichia coli' (green score 2.34).",
              nextId: "ecoli-shigella-check",
              isBestPractice: true,
              feedback:
                "MALDI-TOF MisID Trap #1 triggered! E. coli and Shigella are >98% identical—never release as normal E. coli without verification!",
            },
            {
              label:
                "Positive CSF/blood culture growing alpha-hemolytic mucoid/draughtsman colonies (Gram-positive lancet diplococci) → MALDI prints 'Streptococcus pneumoniae / S. mitis group' (score 2.16).",
              nextId: "spneumo-smitis-check",
              isBestPractice: true,
              feedback:
                "MALDI-TOF MisID Trap #2 triggered! Ribosomal spectra overlap—mandatory phenotypic confirmation is required!",
            },
            {
              label:
                "Blood culture creamy white yeast colonies (budding yeast on Gram stain) spotted by direct transfer → MALDI prints 'No Reliable Identification' (red score 1.54).",
              nextId: "yeast-extraction-check",
              isBestPractice: true,
              feedback:
                "Thick fungal cell walls block direct ribosomal protein release! Proceed to formic acid extraction rescue.",
            },
            {
              label:
                "Wound swab golden beta-hemolytic catalase(+) GPC in clusters → MALDI prints 'Staphylococcus aureus' (green score 2.38), matching Gram stain & colony morphology.",
              nextId: "terminal-maldi-verified",
              isBestPractice: true,
              feedback:
                "High-confidence (≥2.00) concordant ID outside any misID pair! Proceed to verify & perform CLSI AST (cefoxitin/MRSA screen).",
            },
          ],
        },
        "ecoli-shigella-check": {
          id: "ecoli-shigella-check",
          prompt:
            "Your stool NLF, non-motile, anaerogenic (no gas, no H₂S) isolate printed 'Escherichia coli (2.34)' on MALDI-TOF MS. What is your REQUIRED 2026 Canadian bench protocol?",
          analogyHint:
            "Shigella sits inside the E. coli genomic species complex—MALDI-TOF cannot separate them safely!",
          options: [
            {
              label:
                "Hold release; perform targeted biochemicals (lactose/ONPG, motility, gas, LDC, ODC—remember S. sonnei is ONPG+/ODC+) AND Shigella O-serogrouping slide agglutination (Groups A–D + saline control) from non-sugar agar!",
              nextId: "terminal-shigella-verified",
              isBestPractice: true,
              feedback:
                "100% compliant Canadian SOP! Biochemicals + O-serogrouping prevent missing a nationally notifiable Shigella outbreak.",
            },
            {
              label:
                "Trust the green 2.34 MALDI-TOF score, report 'Normal enteric flora (E. coli)', and discard the stool plates.",
              nextId: "ecoli-shigella-check",
              isBestPractice: false,
              feedback:
                "MAJOR DIAGNOSTIC MISS! MALDI-TOF MS cannot reliably separate E. coli from Shigella species—never dismiss an NLF, non-motile, LDC(−) stool isolate without biochemical + serologic rule-out!",
            },
          ],
        },
        "spneumo-smitis-check": {
          id: "spneumo-smitis-check",
          prompt:
            "MALDI-TOF MS outputs 'Streptococcus pneumoniae / S. mitis group (2.16)' on an alpha-hemolytic CSF isolate. Which mandatory phenotypic confirmation do you perform?",
          analogyHint:
            "Remember the two classic pneumococcal destroyers: Optochin (P disk in CO₂) and 10% Bile Solubility!",
          options: [
            {
              label:
                "Confirm with Optochin susceptibility (6 mm P disk on 5% SBA in 5% CO₂: ≥14 mm zone = S. pneumoniae) AND/OR 10% sodium deoxycholate Bile Solubility (rapid clearing/lysis = S. pneumoniae; turbid = S. mitis group), plus STAT CSF notification!",
              nextId: "terminal-spneumo-verified",
              isBestPractice: true,
              feedback:
                "Gold-standard verification! Optochin + Bile Solubility cleanly separate invasive S. pneumoniae from commensal S. mitis/oralis.",
            },
            {
              label:
                "Release 'Streptococcus mitis (probable contaminant)' immediately based on MALDI-TOF alone without Optochin or Bile Solubility.",
              nextId: "spneumo-smitis-check",
              isBestPractice: false,
              feedback:
                "DANGEROUS CLINICAL ERROR! Mislabeling invasive CSF S. pneumoniae as commensal S. mitis (or vice versa) directly jeopardizes meningitis management—always verify with Optochin and Bile Solubility!",
            },
          ],
        },
        "yeast-extraction-check": {
          id: "yeast-extraction-check",
          prompt:
            "Your direct smear of a creamy yeast colony yielded a red score of 1.54 ('No Reliable ID'). How do you resolve this low MALDI-TOF score?",
          analogyHint:
            "Yeast chitin/glucan cell walls act like walnut shells—add 70% formic acid to crack them open!",
          options: [
            {
              label:
                "Verify purity and fresh 18–24 h age, smear thinly, apply 1 µL of 70% formic acid on-target overlay (air-dry) before HCCA matrix—or perform full ethanol/formic acid/acetonitrile tube extraction—and re-acquire spectrum!",
              nextId: "terminal-formic-success",
              isBestPractice: true,
              feedback:
                "Textbook MALDI-TOF extraction rescue! Formic acid lyses tough yeast/GP rod cell walls and routinely lifts scores above ≥2.00.",
            },
            {
              label:
                "Pile a much thicker heavy clump of 5-day-old yeast directly onto the target plate without formic acid and rerun.",
              nextId: "yeast-extraction-check",
              isBestPractice: false,
              feedback:
                "PRE-ANALYTICAL TRAP! Thick heavy smears smother the HCCA matrix crystal ratio and aged 5-day colonies degrade ribosomal profiles—use a thin 18–24 h smear + 70% formic acid overlay!",
            },
          ],
        },
        "terminal-rg3-stop": {
          id: "terminal-rg3-stop",
          prompt: "Risk Group 3 MALDI-TOF biosafety hard stop complete.",
          isTerminal: true,
          outcomeTitle:
            "BIOSAFETY HARD STOP — Suspect RG3 Sentinel Agent (ZERO MALDI-TOF / Vitek!)",
          outcomeAction:
            "STOP all open-bench manipulation IMMEDIATELY! Do NOT spot on MALDI-TOF MS, do NOT load on automated AST/ID systems, and NEVER sniff plates. Tape plates shut inside a certified Class II BSC, decontaminate any potentially exposed outer surfaces (10% fresh bleach), notify the Medical Microbiologist and Biosafety Officer, assess staff exposure if handled outside BSC, and ship sealed isolate to the Provincial Public Health Laboratory / NML Winnipeg under Transport Canada TDG Category A (UN 2814, P620 triple packaging).",
          canadaRule:
            "PHAC Canadian Biosafety Standard (3rd Ed.) & Provincial RG3 Sentinel Rule-Out Guidelines; Transport Canada TDG Cat A UN 2814; CAMLPR SF-3, SF-6, RC-7.",
        },
        "terminal-bts-fail": {
          id: "terminal-bts-fail",
          prompt: "MALDI-TOF daily QC failure resolution complete.",
          isTerminal: true,
          outcomeTitle:
            "HOLD ALL MALDI-TOF RUNS — Daily BTS Calibration / Negative Matrix QC Failure",
          outcomeAction:
            "DO NOT analyze or release patient identifications! A failed BTS calibration signals mass-drift, laser degradation, or degraded HCCA matrix/BTS reagent; a positive blank matrix spot proves target plate contamination/carryover (improper reusable steel plate cleaning with TFA/ethanol!). Clean or swap the target plate, prepare fresh HCCA matrix and BTS control, recalibrate until BTS passes all mass peaks AND blank negative spot reads 'No Peaks Found', and document corrective action (CAPA) in the QA log!",
          canadaRule:
            "CLSI M58 & IQMH / ISO 15189 Instrument Calibration and Carryover QC Standards; CAMLPR ER-1, QA-4, QA-6.",
        },
        "terminal-shigella-verified": {
          id: "terminal-shigella-verified",
          prompt: "E. coli vs. Shigella MALDI-TOF guardrail verification complete.",
          isTerminal: true,
          outcomeTitle:
            "Shigella Species Verified (Biochemicals + O-Serogrouping A–D) — AST & Public Health Alert",
          outcomeAction:
            "Release confirmed Shigella species (Group A S. dysenteriae, B S. flexneri, C S. boydii, D S. sonnei—remember S. sonnei is ONPG+/ODC+) ONLY when biochemicals and O-serogrouping concur (boil 15 min if envelope antigen blocks agglutination). Perform CLSI AST on ALL Shigella isolates (ampicillin, TMP-SMX, fluoroquinolone, azithromycin/ceftriaxone), report promptly to the clinician, notify Canadian Public Health (nationally notifiable!), and forward the viable isolate to the Provincial PHL for PulseNet Canada WGS!",
          canadaRule:
            "CLSI M58 MALDI-TOF Limitations; Michener MI905 Module 6; PHAC Nationally Notifiable Diseases & PulseNet Canada; CAMLPR EI-6, RC-5, RC-7.",
        },
        "terminal-spneumo-verified": {
          id: "terminal-spneumo-verified",
          prompt: "S. pneumoniae vs. S. mitis verification complete.",
          isTerminal: true,
          outcomeTitle:
            "Streptococcus pneumoniae Confirmed (Optochin ≥14 mm & 10% Bile Soluble) — STAT CSF Escalation",
          outcomeAction:
            "Telephone the positive CSF identification IMMEDIATELY as a Canadian STAT Critical Value with documented read-back! Perform CLSI M100 MIC testing (NEVER disk diffusion alone for beta-lactams in CSF!) reporting specific MENINGITIS breakpoints for penicillin (S ≤0.06 mg/L) and ceftriaxone/cefotaxime (S ≤0.5 mg/L), plus vancomycin! Notify Public Health per provincial Invasive Pneumococcal Disease (IPD) surveillance and submit isolate for serotyping.",
          canadaRule:
            "CLSI M58 & CLSI M100 S. pneumoniae CSF Meningitis Breakpoints; PHAC Invasive Pneumococcal Disease Surveillance; CAMLPR EI-6, RC-3, RC-7.",
        },
        "terminal-formic-success": {
          id: "terminal-formic-success",
          prompt: "Yeast formic acid extraction workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "70% Formic Acid Overlay / Tube Extraction Restores Score ≥2.00 — Watch for Candida auris!",
          outcomeAction:
            "Formic acid lyses tough fungal cell walls, lifting the ribosomal spectrum to high confidence (≥2.00). Cross-check yeast morphology (germ tube/cornmeal/CHROMagar) against the MALDI ID. CRITICAL 2026 CANADIAN ALERT: If MALDI-TOF (with updated fungal library!) identifies Candida auris (often misidentified by older phenotypic cards as C. haemulonii!), IMMEDIATELY notify hospital IPC for strict Contact Precautions, sporicidal/hydrogen-peroxide environmental disinfection (quaternary ammonium fails!), antifungal susceptibility testing, and provincial Public Health notification!",
          canadaRule:
            "CLSI M58 Fungal Extraction; PHAC & Provincial Candida auris IPC Guidelines; CAMLPR PT-6, EI-6, RC-5.",
        },
        "terminal-maldi-verified": {
          id: "terminal-maldi-verified",
          prompt: "Concordant MALDI-TOF identification verified.",
          isTerminal: true,
          outcomeTitle:
            "High-Confidence (≥2.00) Concordant MALDI-TOF ID — Release & Perform CLSI AST",
          outcomeAction:
            "Confirm Gram stain, colony morphology, and rapid bench checks (e.g., catalase/coagulase for S. aureus) agree with the MALDI-TOF species call before releasing in the LIS. Proceed to CLSI M100 susceptibility testing (e.g., cefoxitin disk/MIC screen for mecA-mediated MRSA, D-test for inducible clindamycin resistance) and apply institutional selective/cascade reporting rules!",
          canadaRule:
            "CLSI M58 & CLSI M100 Reporting Standards; IQMH Verification SOP; CAMLPR PT-6, EI-1, RC-1.",
        },
      },
    },
    {
      id: "mb10-tree-2",
      title:
        "Real-Time PCR QC Troubleshooting & Integrated Critical Escalation Tree",
      subtitle:
        "Master PCR Internal Control inhibition vs. NTC amplicon contamination, Ct log₁₀ quantitation, Gram–culture discordance, STAT critical alerts, and IQMH proficiency testing ethics.",
      dacumCodes: ["PT-10", "EI-2", "ER-2", "QA-5", "QA-6", "QA-8", "RC-3"],
      startNodeId: "start",
      nodes: {
        start: {
          id: "start",
          prompt:
            "Choose the active Molecular Diagnostics QC or Integrated Multi-Bench Capstone escalation you are troubleshooting today:",
          analogyHint:
            "Select either the One-Way Molecular Cleanroom (PCR QC & Ct) OR the Hospital Air-Traffic Control Tower (Discordance, STAT Calls & IQMH QA)!",
          options: [
            {
              label:
                "Molecular Diagnostics Bench: Real-time PCR run completed—audit Internal Controls (IC), No-Template Controls (NTC), Ct curves, and syndromic panel resistance genes.",
              nextId: "pcr-qc-audit",
              isBestPractice: true,
              feedback:
                "Always inspect run-level controls (NTC + Positive Control) and sample-level Internal Controls BEFORE interpreting or releasing any patient PCR result!",
            },
            {
              label:
                "Integrated Multi-Bench Capstone: Troubleshoot a positive blood-culture Gram stain with NO growth on SBA, triage STAT Canadian critical values, or handle an IQMH Proficiency Testing survey.",
              nextId: "bench-capstone-triage",
              isBestPractice: true,
              feedback:
                "Entering the Air-Traffic Control Tower! Integrate all 10 Microbiology modules cleanly.",
            },
          ],
        },
        "pcr-qc-audit": {
          id: "pcr-qc-audit",
          prompt:
            "Review your real-time PCR amplification plot and control table. Which scenario appears on screen?",
          analogyHint:
            "IC fails = Inhibition (invalid negative); NTC positive = Contamination (HOLD ALL); Valid controls = Lower Ct means Higher load (~3.3 cycles = 10×)!",
          options: [
            {
              label:
                "External Positive Control & NTC PASS, but a bloody CSF (or mistakenly drawn green-top lithium heparin whole blood) shows Target = Undetected AND Internal Control (IC) = Undetected (Failed)!",
              nextId: "ic-inhibition-workup",
              isBestPractice: true,
              feedback:
                "Sample-specific PCR INHIBITION / extraction failure! Never release an inhibited negative!",
            },
            {
              label:
                "External Positive Control passes, 5 patient samples amplify at Ct 22–34, AND the No-Template Control (NTC — nuclease-free water + master mix) crosses threshold at Ct 31.8!",
              nextId: "ntc-contamination-workup",
              isBestPractice: true,
              feedback:
                "RUN-LEVEL CONTAMINATION ALERT! A positive NTC invalidates the entire batch—stop immediately!",
            },
            {
              label:
                "ALL QC controls (Positive, NTC, IC) PASS cleanly: Patient A amplifies at Ct 19.0 vs. Patient B at Ct 28.9 on the same viral assay; OR a BCID blood panel flags Klebsiella pneumoniae + blaNDM in 1 hour!",
              nextId: "terminal-ct-interpreted",
              isBestPractice: true,
              feedback:
                "Valid QC! Interpret Ct inverse log₁₀ concentration and syndromic resistance / reflex culture rules accurately.",
            },
          ],
        },
        "ic-inhibition-workup": {
          id: "ic-inhibition-workup",
          prompt:
            "A bloody CSF (or heparinized blood sample) yields Target = Not Detected and Internal Control (IC) = Failed. What is your REQUIRED action?",
          analogyHint:
            "Heme and heparin poison Taq DNA polymerase—a dead Internal Control proves the tube could NOT amplify even if pathogen DNA were present!",
          options: [
            {
              label:
                "Declare the result INVALID (DO NOT report negative!); for bloody CSF/stool, dilute the extract (e.g., 1:5 or 1:10) and/or re-extract to remove heme/inhibitors; if collected in green-top HEPARIN, reject and request a fresh lavender EDTA tube!",
              nextId: "terminal-ic-resolved",
              isBestPractice: true,
              feedback:
                "100% compliant IQMH molecular troubleshooting! Dilution/re-extraction removes inhibitors, and lavender EDTA replaces Taq-inhibiting heparin.",
            },
            {
              label:
                "Report 'Pathogen Not Detected (Negative)' immediately because no target amplification curve crossed the threshold.",
              nextId: "ic-inhibition-workup",
              isBestPractice: false,
              feedback:
                "FALSE-NEGATIVE HAZARD! When the Internal Control fails, you have ZERO proof that PCR worked in that tube—reporting negative could miss fatal viral/bacterial meningitis!",
            },
          ],
        },
        "ntc-contamination-workup": {
          id: "ntc-contamination-workup",
          prompt:
            "Your No-Template Control (NTC) amplified cleanly at Ct 31.8. Which action protects every patient on this run?",
          analogyHint:
            "Amplicon carryover behaves like invisible glitter—once the blank water tube glows, you cannot trust ANY positive in that batch!",
          options: [
            {
              label:
                "HOLD ALL patient results from the run! Decontaminate benches & pipettes with fresh 10% bleach (then 70% ethanol) + UV, discard open master-mix aliquots, audit 3-room unidirectional Room 1→2→3 workflow / UNG / filter tips, and repeat with fresh reagents!",
              nextId: "terminal-ntc-decon",
              isBestPractice: true,
              feedback:
                "Textbook contamination containment! Holding the entire batch stops false-positive diagnoses and unnecessary toxic therapy or isolation.",
            },
            {
              label:
                "Release patients with low Ct (Ct 22) as Positive since they are much lower than the NTC (Ct 31.8), and only repeat samples above Ct 30.",
              nextId: "ntc-contamination-workup",
              isBestPractice: false,
              feedback:
                "IQMH QUALITY VIOLATION! A positive NTC invalidates run integrity across the batch—never cherry-pick and release patient results from a contaminated run!",
            },
          ],
        },
        "bench-capstone-triage": {
          id: "bench-capstone-triage",
          prompt:
            "Select the multi-bench Canadian clinical microbiology capstone problem to resolve:",
          analogyHint:
            "Match each scenario to its exact Canadian bench protocol: Discordance → pyridoxal/anaerobes; STAT Criticals + Cascade AST; IQMH PT → identical to patient!",
          options: [
            {
              label:
                "Positive aerobic blood culture broth shows pleomorphic Gram-positive cocci in chains on direct Gram stain, but subcultures on 5% SBA and MAC show ZERO growth at 24–48 h!",
              nextId: "terminal-discordance-nvs",
              isBestPractice: true,
              feedback:
                "Classic endocarditis discordance! Think Vitamin B₆-dependent Abiotrophia/Granulicatella satellites, obligate anaerobes, or prior antibiotics.",
            },
            {
              label:
                "Positive CSF Gram stain shows Gram-negative diplococci AND a separate sputum S. aureus tests daptomycin-S while a clean-catch urine pan-susceptible E. coli shows meropenem-S.",
              nextId: "terminal-critical-cascade",
              isBestPractice: true,
              feedback:
                "Prioritize STAT CSF critical call + read-back, suppress pulmonary daptomycin (surfactant-inactivated!), and cascade-suppress urine meropenem!",
            },
            {
              label:
                "An IQMH Microbiology Proficiency Testing (EQA) survey swab arrives on the bench, and a colleague asks whether we should run it in triplicate and call a sister hospital to double-check our answer.",
              nextId: "terminal-iqmh-pt",
              isBestPractice: true,
              feedback:
                "STOP your colleague immediately! Inter-lab PT discussion and non-routine special handling are strict accreditation violations!",
            },
          ],
        },
        "terminal-ic-resolved": {
          id: "terminal-ic-resolved",
          prompt: "PCR Internal Control inhibition troubleshooting complete.",
          isTerminal: true,
          outcomeTitle:
            "PCR Inhibition Managed — Dilute/Re-Extract or Redraw Lavender EDTA (Never Release Invalid Negative!)",
          outcomeAction:
            "Document the Internal Control (IC) failure and hold the result as Invalid/Inhibited. Diluting the extracted nucleic acid 1:5 or 1:10 (diluting inhibitors more than sensitivity drops) and/or performing a silica-column re-extraction resolves most bloody CSF/stool inhibition. If a green-top heparin tube was mistakenly sent for molecular testing, reject the specimen immediately and request a fresh lavender-top K₂EDTA tube (heparin co-purifies with DNA and potently inhibits Taq polymerase!).",
          canadaRule:
            "CLSI MM03 & IQMH Molecular Quality Control Standards (Internal Control Verification & Anticoagulant Selection); CAMLPR SC-3, PT-10, QA-5.",
        },
        "terminal-ntc-decon": {
          id: "terminal-ntc-decon",
          prompt: "NTC amplicon contamination containment complete.",
          isTerminal: true,
          outcomeTitle:
            "Run Held & Decontaminated — Enforce 3-Room Unidirectional Workflow (Room 1 → 2 → 3) + UNG",
          outcomeAction:
            "HOLD ALL patient results from the contaminated run! Wipe benches, racks, and pipette barrels with freshly diluted 10% household bleach (~0.5% sodium hypochlorite, 10–15 min contact to cleave DNA), rinse with 70% ethanol/water (prevents metal corrosion), run UV decontamination, discard suspect reagent aliquots, and verify strict unidirectional room segregation: Room 1 Reagent Prep (POSITIVE air pressure, DNA-free) → Room 2 Extraction (aerosol-barrier filter tips) → Room 3 Amplification (NEGATIVE air pressure). Ensure UNG + dUTP carryover prevention is active and repeat the batch!",
          canadaRule:
            "CLSI MM03 Unidirectional Molecular Design & IQMH / ISO 15189 Contamination CAPA; CAMLPR ER-2, QA-6.",
        },
        "terminal-ct-interpreted": {
          id: "terminal-ct-interpreted",
          prompt: "Ct quantitation and syndromic multiplex interpretation complete.",
          isTerminal: true,
          outcomeTitle:
            "Ct Log₁₀ Quantitation (Lower Ct = Higher Load) & Syndromic Multiplex Resistance / Reflex Culture",
          outcomeAction:
            "At 100% PCR efficiency, every ~3.3 cycles = 10-fold (1 log₁₀) change: Ct 19.0 vs. Ct 28.9 (ΔCt ≈ 9.9 cycles ≈ 3 × 3.3) indicates Patient A carries ~1,000× (3 log₁₀) HIGHER viral concentration than Patient B! For BCID detection of K. pneumoniae + blaNDM, IMMEDIATELY phone the clinician AND hospital IPC (Contact Precautions + screening; note MBLs resist ceftazidime-avibactam alone yet spare aztreonam!) and ALWAYS complete phenotypic CLSI AST (genotype absence never guarantees full susceptibility!). For positive GI multiplex panels (Salmonella, Shigella, STEC), perform mandatory REFLEX CULTURE for AST & PulseNet Canada WGS!",
          canadaRule:
            "CLSI MM03 / M100 Genotypic-Phenotypic Correlation; PHAC CNISP & PulseNet Canada Reflex Culture Mandate; CAMLPR EI-2, EI-5, RC-3, RC-7.",
        },
        "terminal-discordance-nvs": {
          id: "terminal-discordance-nvs",
          prompt: "Blood culture Gram stain–culture discordance resolved.",
          isTerminal: true,
          outcomeTitle:
            "Resolve Gram–Culture Discordance: Abiotrophia/Granulicatella (Vitamin B₆ Satellitism) & Anaerobes",
          outcomeAction:
            "Never ignore a positive blood-broth Gram stain with negative routine subcultures! Immediately: (1) Subculture broth onto 5% SBA cross-streaked with Staphylococcus aureus (or place a pyridoxal/Vitamin B₆ disk) to recover Nutritionally Variant Streptococci (Abiotrophia defectiva / Granulicatella adiacens—classic infective endocarditis pathogens requiring pyridoxal/L-cysteine!), (2) Subculture onto Chocolate agar (CO₂) and anaerobic Brucella/LKV blood agar (strict obligate anaerobes like Peptostreptococcus/Parvimonas!), and (3) Check patient antibiotic history and run direct BCID multiplex PCR if available!",
          canadaRule:
            "Michener MI905 Blood Culture Discordance SOP & CLSI M47 Blood Culture Principles; CAMLPR PT-5, EI-1, EI-6.",
        },
        "terminal-critical-cascade": {
          id: "terminal-critical-cascade",
          prompt: "STAT critical alert and CLSI cascade stewardship complete.",
          isTerminal: true,
          outcomeTitle:
            "STAT CSF Call + Read-Back, Pulmonary Daptomycin Suppression & CLSI Selective Cascade Reporting",
          outcomeAction:
            "Execute in strict clinical priority order: (1) IMMEDIATELY telephone the positive CSF Gram stain (suspect Neisseria meningitidis—also keep work inside Class II BSC & alert IPC/Public Health!) and document read-back (caller, receiver, date, exact time); (2) SUPPRESS daptomycin from the sputum S. aureus AST report because pulmonary surfactant inactivates daptomycin (never clinically effective in pneumonia!); and (3) Apply CLSI M100 selective/cascade reporting on the pan-susceptible urine E. coli—report narrow first-line oral agents (e.g., nitrofurantoin, cefazolin/cephalexin, TMP-SMX) and suppress broad reserve agents (meropenem, cefepime) unless resistant!",
          canadaRule:
            "IQMH Critical Value Read-Back Standard & CLSI M100 Selective/Cascade Reporting Tables; PHAC Invasive Meningococcal Surveillance; CAMLPR RC-3, EI-5, QA-9.",
        },
        "terminal-iqmh-pt": {
          id: "terminal-iqmh-pt",
          prompt: "IQMH proficiency testing governance complete.",
          isTerminal: true,
          outcomeTitle:
            "IQMH / ISO 15189 PT Integrity — Test Identically to Patients & ZERO Inter-Lab Collusion",
          outcomeAction:
            "Refuse both triplicate special handling AND calling the sister hospital! Under IQMH / Accreditation Canada (ISO 15189:2022) regulations, PT/EQA specimens MUST be integrated seamlessly into routine workflow by regular bench technologists—no special extra repeats, no referral to reference laboratories, and ZERO communication or comparison of PT results with any external lab before survey closure (strictly illegal/accreditation breach!). If a discrepancy occurs after grading, complete documented root-cause analysis and CAPA!",
          canadaRule:
            "ISO 15189:2022 & IQMH Proficiency Testing / External Quality Assessment Governance; CAMLPR QA-8, PR-2.",
        },
      },
    },
  ],
  cheatSheet: [
    {
      category: "MALDI-TOF MS Physics, Specimen Prep & Daily QC (CLSI M58)",
      rule: "HCCA organic matrix absorbs UV nitrogen laser energy, gently desorbing/ionizing abundant ribosomal proteins (2–20 kDa) into a vacuum flight tube. LIGHTER ions (lower m/z) travel FASTER and reach the detector first! Use pure fresh 18–24 h colonies (thin smear); apply 70% formic acid on-target overlay (or ethanol/formic acid/acetonitrile tube extraction) for yeasts, GP rods, mucoid capsules, and Nocardia. Bruker scores: ≥2.00 = species ID (green), 1.70–1.99 = genus ID (yellow), <1.70 = no reliable ID (red). Daily QC: Bacterial Test Standard (BTS) + organism controls + blank matrix negative spot!",
      siValue:
        "Bruker ≥2.00 Species | 1.70–1.99 Genus | <1.70 No ID | Fresh 18–24 h",
      examTrap:
        "Thick heavy smears smother matrix crystal ratios, aged colonies degrade peaks, and a failed BTS or positive blank matrix spot (carryover!) requires HOLDING all patient runs until cleaned and recalibrated!",
      is2026Update: true,
    },
    {
      category: "MALDI-TOF 3 Mandatory Guardrails: 2 MisID Twins & 1 RG3 Hard Stop",
      rule: "(1) E. coli vs. Shigella (>98% ribosomal homology): MALDI calls Shigella as high-score E. coli → ALWAYS confirm stool NLF/non-motile/anaerogenic isolates with biochemicals + Shigella O-serogrouping (A–D)! (2) S. pneumoniae vs. S. mitis/oralis group: overlapping spectra → ALWAYS confirm with Optochin (≥14 mm on 6 mm P disk in CO₂) and/or 10% Bile Solubility! (3) BIOSAFETY HARD STOP: NEVER spot suspect RG3 agents (Brucella, Francisella tularensis, B. anthracis, Y. pestis, Burkholderia mallei/pseudomallei) on an open MALDI plate → seal in Class II BSC & refer to Provincial PHL / NML Winnipeg (TDG Cat A UN 2814)!",
      siValue:
        "Optochin ≥14 mm (6 mm disk, CO₂) | 10% Deoxycholate | TDG Cat A UN 2814",
      examTrap:
        "Routine IVD MALDI libraries omit RG3 spectra—spotting Brucella causes lethal bench aerosols AND falsely reports harmless Ochrobactrum anthropi (or B. pseudomallei → B. thailandensis)!",
      is2026Update: true,
    },
    {
      category: "Real-Time PCR Thermal Cycles, TaqMan vs. SYBR Melt Curve & Ct Math",
      rule: "Order: (1) Denaturation ~94–95°C → (2) Annealing ~55–65°C (short primer Tm ≈ 4[G+C] + 2[A+T]) → (3) Extension ~72°C (Taq 5'→3'). RT-PCR converts RNA → cDNA via Reverse Transcriptase first. TaqMan probes (5' Reporter / 3' Quencher cleaved by Taq 5'→3' exonuclease) are sequence-specific & multiplexable; SYBR Green binds ANY dsDNA and REQUIRES post-PCR Melt Curve (Tm) to detect primer-dimers! Ct Rule: LOWER Ct = HIGHER starting target concentration (~3.3 cycles = 10-fold / 1 log₁₀ at 100% efficiency; ΔCt 10 ≈ 1,000×!). Master-mix math: C₁V₁ = C₂V₂.",
      siValue:
        "95°C → 55–65°C → 72°C | ~3.3 Cycles = 10× (1 log₁₀) | 10 Cycles ≈ 1,000×",
      examTrap:
        "Confusing Ct direction (HIGHER Ct = LOWER load, NOT higher!) or forgetting SYBR Green needs Melt Curve analysis! Also NEVER pipette 0.1 µL Taq neat—use 1 µL of a 1:10 dilution (C₁V₁ = C₂V₂)!",
    },
    {
      category: "3-Room Unidirectional Molecular Workflow & Amplicon Control",
      rule: "Strict physical & pressure separation prevents trillion-copy carryover: Room 1 Reagent Prep (POSITIVE air pressure, strictly DNA-free) → Room 2 Specimen Extraction (dedicated BSC, aerosol-barrier filter tips) → Room 3 Amplification / Post-PCR (NEGATIVE air pressure, traps amplicons!). Dedicated colour-coded coats/pipettes move ONLY forward (1 → 2 → 3 — NEVER backward!). Chemical/Enzymatic shields: freshly diluted 10% bleach (~0.5% NaOCl, destroys DNA) + 70% ethanol rinse + UV light + UNG (Uracil-N-Glycosylase) + dUTP digestion of prior-run amplicons!",
      siValue:
        "Room 1 (+Press) → Room 2 (Extract) → Room 3 (−Press) | 10% Fresh Bleach",
      examTrap:
        "70% ethanol alone kills microbes but DOES NOT destroy stray DNA amplicons—fresh 10% bleach (oxidative DNA cleavage) + UV + UNG/dUTP are required for amplicon decontamination!",
      is2026Update: true,
    },
    {
      category: "Real-Time PCR QC Troubleshooting Matrix (IC vs. NTC vs. Pos Control)",
      rule: "(1) Internal Control (IC) FAILS in target-negative sample = PCR INHIBITION or extraction failure (heme in bloody CSF, HEPARIN tube, stool bile salts, ethanol carryover) → INVALID, CANNOT report negative! Dilute extract 1:5–1:10 & re-extract, or reject green-top heparin and redraw lavender K₂EDTA! (2) No-Template Control (NTC) POSITIVE = Amplicon or reagent contamination → HOLD ALL patient results from the run, bleach/UV decontaminate, discard open reagents, audit Room 1→3 discipline & rerun! (3) External Positive Control FAILS = dead enzyme/primers/cycler → HOLD all patient negatives & repeat!",
      siValue:
        "IC Fail = Inhibition (Redraw EDTA!) | NTC(+) = Contamination (HOLD ALL!)",
      examTrap:
        "NEVER report a sample negative when its Internal Control fails, NEVER use green-top heparin tubes for PCR (heparin co-purifies and inhibits Taq!), and NEVER release low-Ct patients from a batch with a positive NTC!",
    },
    {
      category: "Syndromic Multiplex PCR Panels, Resistance Genes & Reflex Culture",
      rule: "Blood Culture ID (BCID) identifies organism + key resistance genes in ~1 h directly from positive broth: mecA/mecC + MREJ (MRSA), vanA/vanB (VRE), blaCTX-M (ESBL), blaKPC / blaNDM / blaOXA-48 / blaVIM / blaIMP (CPE → immediate IPC Contact Precautions!). Meningitis/Encephalitis (ME), Respiratory, and GI multiplex panels speed diagnosis—but ALWAYS pair positive GI bacterial PCR (Salmonella, Shigella, STEC, Campylobacter, Yersinia) with REFLEX CULTURE for AST & PulseNet Canada WGS!",
      siValue:
        "BCID TAT: ~1 h | Key Genes: mecA, vanA/B, blaCTX-M, blaKPC/NDM/OXA-48",
      examTrap:
        "Genotype ≠ complete phenotype! Absence of mecA/blaKPC/blaNDM does NOT guarantee susceptibility (unlisted enzymes, porin loss, efflux → ALWAYS perform CLSI phenotypic AST!), and PCR detects dead DNA post-antibiotics (do not use for early test of cure)!",
      is2026Update: true,
    },
    {
      category: "Gram–Culture Discordance & Canadian STAT Critical Value Call List",
      rule: "Discordance Rescue: Positive blood broth showing pleomorphic GPC in chains + ZERO growth on routine 5% SBA/MAC → suspect Nutritionally Variant Streptococci (Abiotrophia defectiva / Granulicatella adiacens: needs pyridoxal [Vit B₆] / L-cysteine → S. aureus cross-streak satellitism on SBA!) OR obligate anaerobes (subculture anaerobic media) OR prior antibiotics (BCID PCR). Canadian STAT Critical Calls (Immediate Phone + Read-Back + LIS Log): (1) Positive Blood Culture, (2) Positive CSF Gram/PCR/Culture, (3) STAT Positive Malaria (species + % parasitemia), (4) AFB+ / MTBC PCR+, (5) Suspect RG3 Sentinel Agent, (6) CPE & Candida auris IPC Alerts!",
      siValue:
        "Abiotrophia/Granulicatella = Vit B₆ Satellites | Critical Call = Read-Back",
      examTrap:
        "Pre-analytical rejection rejects dry swabs, Foley tips, formed C. diff stools, >3-day inpatient stools, and >25 SEC/LPF sputums—yet NEVER discards irreplaceable CSF, surgical tissue, or bone marrow (call physician + document disclaimer)!",
    },
    {
      category: "IQMH / ISO 15189 QA, Proficiency Testing & CLSI Cascade Stewardship",
      rule: "Proficiency Testing (IQMH / Accreditation Canada): Process PT samples IDENTICALLY to routine patient samples—ZERO extra duplicate runs, ZERO referral out, ZERO inter-lab discussion before survey close; document CAPA on any miss! Health Canada-cleared IVDs require VERIFICATION (accuracy, precision, reportable range); LDTs require full VALIDATION (adds analytical sensitivity, specificity, LoD, interference). CLSI M22 non-exempt media (Chocolate, MTM, Campy-BAP) require organism QC per new lot. CLSI M100 Selective Cascade Reporting suppresses broad reserve drugs (meropenem, cefepime, linezolid) when narrow first-line drugs are S!",
      siValue:
        "PT = Identical to Patient | Cleared IVD = Verify | LDT = Full Validate",
      examTrap:
        "Site-specific AST bans: NEVER report daptomycin for pneumonia (inactivated by pulmonary surfactant!), NEVER report nitrofurantoin/oral fosfomycin for bacteremia/pyelonephritis, and NEVER report 1st/2nd-gen cephalosporins or aminoglycosides for Salmonella/Shigella!",
      is2026Update: true,
    },
  ],
  questions: [
    {
      id: "mb10-q01",
      discipline: "microbiology",
      moduleId: "mb-10",
      dacumDomain: "ER",
      dacumCode: "ER-1",
      stem: "A Canadian hospital laboratory brings a MALDI-TOF MS analyzer onto its routine bacteriology bench. Which statement accurately describes its core physical principle, target biomolecules, AND mandatory daily quality control requirements?",
      options: [
        "Colony proteins embedded in HCCA organic matrix undergo soft laser desorption/ionization of abundant ribosomal proteins (2–20 kDa) inside a vacuum flight tube where lighter ions (lower m/z) fly faster to the detector; daily QC requires Bacterial Test Standard (BTS) calibration, organism controls, and a blank matrix-only negative spot to rule out plate carryover",
        "Colony genomic DNA is thermally amplified inside the vacuum flight tube using Taq polymerase, where heavier fragments (higher m/z) reach the detector first; daily QC requires only a monthly calibration check",
        "Cell-wall lipopolysaccharides are incinerated without matrix so heavier ions travel faster through an atmospheric drift chamber; blank matrix-only negative spots are unnecessary on reusable steel target plates",
        "MALDI-TOF MS directly measures live bacterial antimicrobial MICs from broth suspensions in 2 minutes and eliminates the need for daily Bacterial Test Standard (BTS) calibration",
      ],
      correctIndex: 0,
      analogyRationale:
        "The Grocery-Store Protein Barcode Scanner & Vacuum Ion Racetrack! In MALDI-TOF MS, α-cyano-4-hydroxycinnamic acid (HCCA) matrix absorbs UV nitrogen laser energy and gently vaporizes intact, abundant bacterial ribosomal proteins (2–20 kDa) into positively charged ions without shattering them. Inside the vacuum flight tube, every ion receives the same kinetic energy—so LIGHTER ions (lower mass-to-charge ratio, m/z) travel FASTER and strike the detector first! Under CLSI M58 and IQMH QA, daily verification requires Bacterial Test Standard (BTS) mass-accuracy calibration, positive organism controls, and a blank HCCA matrix-only negative control spot to catch carryover on target plates!",
      distractorNotes: [
        "MALDI-TOF profiles ribosomal proteins (NOT amplified genomic DNA), lighter ions—never heavier ions—arrive first, and calibration/QC is required daily (per run/day), never monthly.",
        "HCCA organic matrix is essential to absorb laser energy and prevent protein fragmentation; the flight tube is under high vacuum, lighter ions travel faster, and blank matrix spots are vital to detect target-plate carryover.",
        "Standard routine MALDI-TOF MS identifies organism species from isolated colonies—it does not replace full CLSI phenotypic MIC susceptibility testing and strictly requires daily BTS calibration.",
      ],
      sourceCitation:
        "CLSI M58 (MALDI-TOF MS Identification of Cultured Microorganisms); IQMH Equipment & Calibration Standards; CAMLPR ER-1, PT-6, QA-4.",
      is2026Update: true,
      canadaUpdateNote:
        "2026 Canadian laboratories operate MALDI-TOF MS as core first-line ID under CLSI M58 with daily BTS calibration and blank-matrix carryover QC.",
      difficulty: "foundational",
    },
    {
      id: "mb10-q02",
      discipline: "microbiology",
      moduleId: "mb-10",
      dacumDomain: "PT",
      dacumCode: "PT-6",
      stem: "A blood culture subculture on Sabouraud dextrose agar grows pure, creamy, 20-hour yeast colonies. Direct colony spotting with HCCA matrix onto the MALDI-TOF MS target plate produces a Bruker log score of 1.52 ('No Reliable Identification'), while daily BTS and blank matrix QC spots pass. What is the BEST next bench step?",
      options: [
        "Pile a much heavier, thicker smear of 5-day-old yeast directly onto the target plate without chemical pretreatment to boost protein signal",
        "Spot a thin film of a fresh 18–24 h isolated colony and apply a 70% formic acid on-target overlay (extended direct transfer, air-dried before HCCA matrix)—or perform ethanol/formic acid/acetonitrile tube extraction—to lyse the thick yeast cell wall",
        "Report 'Candida albicans' presumptively because any Bruker score above 1.50 confirms species-level yeast identification",
        "Add 10% sodium hypochlorite directly onto the yeast spot on the MALDI target plate before adding HCCA matrix",
      ],
      correctIndex: 1,
      analogyRationale:
        "Crack the Yeast Walnut Shell with Formic Acid! Yeasts (Candida, Cryptococcus), Gram-positive rods, mucoid capsulated organisms, and Nocardia possess thick, resilient cell walls that prevent direct HCCA matrix alone from extracting enough ribosomal proteins—causing low red scores (<1.70). Applying 1 µL of 70% formic acid on-target (extended direct transfer, letting it dry before adding HCCA matrix) or performing a full ethanol/formic acid/acetonitrile tube extraction breaks open the cell wall and typically lifts scores cleanly to ≥2.00 (green high-confidence species ID)!",
      distractorNotes: [
        "Heavy thick smears disrupt matrix-to-analyte crystallization and suppress peaks, while 5-day-old aged colonies yield degraded ribosomal spectra—always use thin, fresh 18–24 h colonies.",
        "On Bruker Biotyper systems, <1.70 means NO reliable identification (red), 1.70–1.99 is genus/low-confidence (yellow), and ≥2.00 is required for high-confidence species ID (green)!",
        "Sodium hypochlorite (bleach) destroys proteins and corrodes steel target plates—70% formic acid is the standard extraction reagent!",
      ],
      sourceCitation:
        "CLSI M58 (Extended Direct Transfer & Tube Extraction for Yeasts/GP Rods); CAMLPR PT-6, EI-6.",
      is2026Update: true,
      canadaUpdateNote:
        "70% formic acid on-target overlay (extended direct transfer) is the standard 2026 Canadian MALDI-TOF protocol for routine yeast identification (including catching Candida auris on updated libraries).",
      difficulty: "applied",
    },
    {
      id: "mb10-q03",
      discipline: "microbiology",
      moduleId: "mb-10",
      dacumDomain: "EI",
      dacumCode: "EI-6",
      stem: "A stool culture from a patient with febrile dysentery grows colourless non-lactose-fermenting colonies on MacConkey agar and plain red/clear colonies (no black centre) on XLD. Screening shows TSI K/A (no gas, no H₂S), LIA K/A, Urease(−), and non-motile at 35°C. When spotted on MALDI-TOF MS, the instrument displays a green high-confidence score of 2.31 for 'Escherichia coli'. What is the REQUIRED 2026 Canadian bench action?",
      options: [
        "Release 'Normal enteric flora (Escherichia coli)' immediately because a MALDI-TOF score ≥2.00 supersedes all phenotypic screening tests",
        "Repeat the MALDI-TOF spot using 70% formic acid overlay to separate E. coli from Shigella with 100% accuracy",
        "Hold the MALDI-TOF call because E. coli and Shigella share >98% ribosomal homology and CANNOT be distinguished by routine MALDI-TOF; confirm via targeted biochemicals (lactose/ONPG, motility, gas, LDC/ODC) AND Shigella O-serogrouping (Groups A–D) with a saline control, then perform AST and notify Public Health if confirmed",
        "Discard the plates and request a fresh stool specimen in 10% formalin fixative for repeat MALDI-TOF analysis",
      ],
      correctIndex: 2,
      analogyRationale:
        "MALDI-TOF MisID Guardrail #1: The E. coli / Shigella Identical Twins! Genetically, Shigella belongs inside the Escherichia coli genomic species complex (>98% ribosomal identity), so MALDI-TOF MS routinely assigns Shigella a bright green ≥2.00 score as 'Escherichia coli'! Blindly releasing that result misses a nationally notifiable Canadian enteric pathogen requiring AST and Public Health reporting. Whenever a stool isolate is NLF, non-motile, anaerogenic, H₂S(−), and LDC(−), ALWAYS hold the MALDI call and confirm using targeted biochemicals (noting S. sonnei is ONPG+/ODC+) plus Shigella O-grouping antisera A–D (from non-sugar agar + saline control)!",
      distractorNotes: [
        "Blindly trusting a ≥2.00 MALDI score on a classic Shigella biochemical profile is the #1 2026 Canadian MALDI-TOF bench error!",
        "Formic acid improves cell lysis for yeasts/GP rods, but it CANNOT solve genetic/ribosomal homology between E. coli and Shigella!",
        "Formalin kills bacteria (only used for O&P parasite fixation—NEVER for bacterial culture or MALDI-TOF; use Cary-Blair for delayed stool culture!).",
      ],
      sourceCitation:
        "CLSI M58 (MALDI-TOF Organism Limitations); Michener MI905 Module 6; PHAC Nationally Notifiable Diseases; CAMLPR EI-6, RC-5, RC-7.",
      is2026Update: true,
      canadaUpdateNote:
        "Canadian microbiology SOPs explicitly flag E. coli vs. Shigella as a mandatory supplemental verification pair whenever MALDI-TOF MS is used on stool isolates.",
      difficulty: "case",
    },
    {
      id: "mb10-q04",
      discipline: "microbiology",
      moduleId: "mb-10",
      dacumDomain: "EI",
      dacumCode: "EI-6",
      stem: "A cerebrospinal fluid (CSF) culture from a 68-year-old with acute meningitis yields small, alpha-hemolytic, umbilicated colonies on 5% Sheep Blood Agar showing Gram-positive lancet-shaped diplococci. MALDI-TOF MS prints 'Streptococcus pneumoniae / Streptococcus mitis group (score 2.15)'. Which confirmatory bench combination is MANDATORY before finalizing the identification?",
      options: [
        "Bacitracin (0.04 U) disk susceptibility and PYR hydrolysis",
        "6.5% NaCl broth tolerance and Bile Esculin blackening",
        "CAMP arrow-head hemolysis and sodium hippurate hydrolysis",
        "Optochin susceptibility (6 mm P disk in 5% CO₂: ≥14 mm zone) AND/OR 10% sodium deoxycholate Bile Solubility (rapid colony/suspension lysis), coupled with STAT CSF critical notification and CLSI CSF meningitis MIC testing (penicillin, ceftriaxone, vancomycin)",
      ],
      correctIndex: 3,
      analogyRationale:
        "MALDI-TOF MisID Guardrail #2: S. pneumoniae vs. S. mitis/oralis Group! Because S. pneumoniae and viridans S. mitis/oralis share nearly identical ribosomal protein spectra, MALDI-TOF MS frequently cannot definitively separate them (and can misidentify S. mitis as S. pneumoniae or vice versa). Every suspect alpha-hemolytic isolate from sterile sites (CSF/blood) or lower respiratory specimens MUST be verified phenotypically by Optochin susceptibility (≥14 mm zone around a 6 mm P disk on SBA in 5% CO₂) and/or 10% sodium deoxycholate Bile Solubility (true S. pneumoniae autolyses crystal clear!). In CSF, follow immediately with a STAT Critical Value phone call + read-back and CLSI meningitis MICs (penicillin S ≤0.06 mg/L, ceftriaxone S ≤0.5 mg/L)!",
      distractorNotes: [
        "Bacitracin (A disk) and PYR identify beta-hemolytic Group A Streptococcus (S. pyogenes), not alpha-hemolytic S. pneumoniae.",
        "6.5% NaCl growth and Bile Esculin identify Enterococcus species (S. pneumoniae is bile-soluble and fails to grow in 6.5% NaCl).",
        "CAMP test and hippurate hydrolysis identify beta-hemolytic Group B Streptococcus (S. agalactiae).",
      ],
      sourceCitation:
        "CLSI M58 (S. pneumoniae / S. mitis Supplemental Testing) & CLSI M100 CSF Breakpoints; Michener MI905 Module 3; CAMLPR EI-6, RC-3.",
      is2026Update: true,
      canadaUpdateNote:
        "Canadian microbiology labs mandate Optochin and/or Bile Solubility confirmation on MALDI-TOF S. pneumoniae/S. mitis calls and report CSF-specific CLSI meningitis MIC breakpoints.",
      difficulty: "case",
    },
    {
      id: "mb10-q05",
      discipline: "microbiology",
      moduleId: "mb-10",
      dacumDomain: "SF",
      dacumCode: "SF-3",
      stem: "An aerobic blood culture bottle from a patient with undulating fever after consuming unpasteurized cheese abroad flags positive at 72 hours. Subculture grows slow, tiny, pinpoint non-hemolytic colonies showing faint 'fine-sand' Gram-negative coccobacilli that test catalase(+), oxidase(+), and rapid Christensen Urease(+) within 2 hours. A junior technologist prepares to spot a colony onto the open MALDI-TOF MS target plate. What MUST you do?",
      options: [
        "HARD STOP IMMEDIATELY! Suspect Risk Group 3 Brucella spp.—NEVER spot on an open MALDI-TOF plate (extreme aerosol infection risk AND standard IVD libraries misID Brucella as harmless Ochrobactrum anthropi!); tape plates shut inside a Class II BSC, alert the Medical Microbiologist/Biosafety Officer, and refer to the Provincial PHL / NML Winnipeg under Transport Canada TDG Category A (UN 2814)",
        "Allow open-bench spotting on MALDI-TOF MS with 70% formic acid overlay because formic acid instantaneously sterilizes all Risk Group 3 bacteria on the steel plate",
        "Load the isolate into an automated broth-microdilution ID/AST card on the open bench to confirm Brucella before calling the Provincial Public Health Laboratory",
        "Sniff the sheep blood agar plate gently to check for a grape-like Pseudomonas odor before deciding whether to use the Class II BSC",
      ],
      correctIndex: 0,
      analogyRationale:
        "MALDI-TOF Guardrail #3: THE RISK GROUP 3 BIOSAFETY HARD STOP! Brucella species are the #1 cause of bacterial laboratory-acquired infections via infectious aerosols! Slow (48–72 h) pinpoint colonies + tiny faint 'fine-sand' Gram-negative coccobacilli + catalase(+) + oxidase(+) + rapid Urease(+) scream Brucella! Spotting suspect RG3 sentinel agents (Brucella, Francisella tularensis, Burkholderia mallei/pseudomallei, Bacillus anthracis, Yersinia pestis) onto an open MALDI-TOF target plate is a DOUBLE disaster: (1) creates deadly aerosols on the open bench, and (2) routine IVD MALDI databases omit RG3 spectra, frequently misidentifying Brucella as Ochrobactrum anthropi! Keep plates taped shut inside a Class II BSC, prohibit Vitek/MALDI, notify leadership, and ship via TDG Category A (UN 2814) to the Provincial PHL / NML Winnipeg!",
      distractorNotes: [
        "Direct on-target formic acid spotting on an open bench DOES NOT guarantee complete inactivation of RG3 agents and still causes aerosol exposure during colony picking/smearing!",
        "Automated ID/AST panels generate dangerous vortexing/pipetting aerosols and routinely misidentify Brucella—strictly prohibited for suspect RG3 sentinel isolates!",
        "NEVER sniff any microbiology culture plate—especially suspect Brucella or Burkholderia pseudomallei (inhalation of even a few organisms causes severe laboratory-acquired infection!).",
      ],
      sourceCitation:
        "PHAC Canadian Biosafety Standard (3rd Ed., RG3 Sentinel Rules); CLSI M58 Biosafety Warning; Transport Canada TDG Regulations (Cat A UN 2814); CAMLPR SF-3, SF-6, RC-7.",
      is2026Update: true,
      canadaUpdateNote:
        "PHAC CBS 3rd Ed. and 2026 Canadian MALDI-TOF SOPs enforce a strict STOP-before-MALDI rule for suspect RG3 agents, preventing both lab-acquired Brucellosis/Tularemia and Ochrobactrum/B. thailandensis misIDs.",
      difficulty: "case",
    },
    {
      id: "mb10-q06",
      discipline: "microbiology",
      moduleId: "mb-10",
      dacumDomain: "PT",
      dacumCode: "PT-10",
      stem: "Which statement accurately lists the sequential order of the three thermal-cycling steps in polymerase chain reaction (PCR) AND contrasts TaqMan hydrolysis probe detection with SYBR Green dye in real-time PCR?",
      options: [
        "Annealing (~55°C) → Denaturation (~95°C) → Extension (~72°C); SYBR Green is sequence-specific for multiplex panels whereas TaqMan binds any double-stranded DNA indiscriminately",
        "Denaturation (~94–95°C) → Annealing (~55–65°C) → Extension (~72°C); TaqMan hydrolysis probes rely on Taq 5'→3' exonuclease cleavage separating a 5' Reporter from a 3' Quencher (sequence-specific & multiplexable), whereas SYBR Green intercalates into ANY dsDNA and REQUIRES post-PCR Melt Curve (Tm) analysis to rule out primer-dimers",
        "Extension (~72°C) → Denaturation (~95°C) → Annealing (~55°C); neither TaqMan nor SYBR Green requires thermostable DNA polymerase",
        "Denaturation (~72°C) → Extension (~95°C) → Annealing (~55°C); SYBR Green eliminates the need for reverse transcriptase when amplifying viral RNA targets",
      ],
      correctIndex: 1,
      analogyRationale:
        "The Exponential Photocopy Machine: Denature (~95°C unzips dsDNA) → Anneal (~55–65°C primers bind target) → Extend (~72°C Taq DNA polymerase synthesizes 5'→3')! In closed-tube real-time PCR, a TaqMan hydrolysis probe acts like a sequence-specific sniper: intact probe fluorescence is silenced by its 3' Quencher (FRET), until Taq's 5'→3' exonuclease activity cleaves the target-bound probe, freeing the 5' Reporter dye to glow (allowing multi-colour multiplexing in one tube!). By contrast, SYBR Green fluoresces whenever bound to ANY double-stranded DNA—including non-specific primer-dimers—so SYBR Green assays MUST perform a post-amplification Melt Curve (Tm) check to verify a single sharp specific product peak!",
      distractorNotes: [
        "Thermal cycling always starts with Denaturation (~95°C) before Annealing, and this choice completely reverses TaqMan (sequence-specific) vs. SYBR Green (non-specific dsDNA intercalator).",
        "Extension cannot occur before Denaturation and Annealing, and thermostable DNA polymerase (Taq) is essential for both TaqMan and SYBR Green PCR.",
        "Temperatures and step order are scrambled, and RNA viruses ALWAYS require Reverse Transcriptase (RT-PCR) to synthesize cDNA regardless of whether SYBR Green or TaqMan detection is used.",
      ],
      sourceCitation:
        "CLSI MM03 (Real-Time PCR Principles); Workspace 100 Microbiology Questions (#65, #98); CAMLPR PT-10, ER-1.",
      difficulty: "foundational",
    },
    {
      id: "mb10-q07",
      discipline: "microbiology",
      moduleId: "mb-10",
      dacumDomain: "EI",
      dacumCode: "EI-2",
      stem: "Two nasopharyngeal swabs are tested in the same validated real-time RT-PCR run (100% amplification efficiency; all QC controls pass). Patient A amplifies Respiratory Syncytial Virus (RSV) at a Cycle Threshold (Ct) of 19.2, while Patient B amplifies RSV at a Ct of 29.1. How do their starting viral RNA concentrations compare?",
      options: [
        "Patient B has approximately 1,000-fold (3 log₁₀) higher viral load than Patient A because higher Ct values indicate more target RNA",
        "Patient A has approximately 10-fold (1 log₁₀) higher viral load than Patient B because every 10 cycles equals a 10-fold change",
        "Patient A has approximately 1,000-fold (3 log₁₀) HIGHER starting viral load than Patient B because LOWER Ct signifies MORE starting template, and at 100% doubling efficiency every ~3.3 cycles represents a 10-fold (1 log₁₀) concentration difference (ΔCt 9.9 ÷ 3.3 = 3 log₁₀ = 10³)",
        "Patient A and Patient B have identical viral loads because Ct values only indicate qualitative presence and do not vary with starting template concentration",
      ],
      correctIndex: 2,
      analogyRationale:
        "The Real-Time PCR Race Timer (Ct Inverse Log₁₀ Rule)! Ct (Cycle Threshold) is the cycle number where fluorescence crosses the detection threshold—so the MORE target nucleic acid you start with, the EARLIER it crosses! Therefore, LOWER Ct = HIGHER starting viral/bacterial load! At 100% PCR efficiency (doubling each cycle, 2^3.32 ≈ 10), every ~3.3 cycles equals a 10-fold (1 log₁₀) difference! Comparing Ct 19.2 vs. Ct 29.1 gives ΔCt = 9.9 cycles ≈ 3 × 3.3 cycles = 3 log₁₀ = ~1,000-fold HIGHER viral load in Patient A! (Remember clinically: raw Ct values are semi-quantitative and vary by swab quality and assay platform.)",
      distractorNotes: [
        "Classic inversion trap! Higher Ct means it took MORE doubling cycles to become visible—indicating LESS starting target, not more!",
        "Every ~3.3 cycles (NOT every 10 cycles!) equals a 10-fold difference at 100% efficiency; 10 cycles equals 2¹⁰ ≈ 1,024-fold (~1,000× / 3 log₁₀)!",
        "Within the same calibrated assay run, Ct varies inversely and log-linearly with starting nucleic acid concentration (which is the basis of quantitative HIV/HCV/HBV/CMV viral load assays calibrated against standards).",
      ],
      sourceCitation:
        "CLSI MM03 (Quantitative & Real-Time PCR Ct Calibration); IQMH Molecular Diagnostics; CAMLPR EI-2, PT-10.",
      difficulty: "applied",
    },
    {
      id: "mb10-q08",
      discipline: "microbiology",
      moduleId: "mb-10",
      dacumDomain: "PT",
      dacumCode: "PT-10",
      stem: "While preparing an in-house PCR master mix, a technologist requires a final Taq DNA polymerase concentration of 0.01 U/µL in a 50 µL total reaction volume using a 5 U/µL commercial enzyme stock. Simultaneously, the technologist checks the estimated Wallace melting temperature (Tm) of a 20-base primer containing 12 G/C bases and 8 A/T bases. What enzyme volume (via practical working dilution) AND estimated primer Tm are correct?",
      options: [
        "Add 5.0 µL of undiluted Taq stock directly; primer Tm ≈ 40°C",
        "Add 2.0 µL of undiluted Taq stock directly; primer Tm ≈ 56°C",
        "Add 0.5 µL of a 1:10 dilution of Taq stock; primer Tm ≈ 76°C",
        "Total Taq needed = 0.01 U/µL × 50 µL = 0.5 U → 0.1 µL of 5 U/µL stock, accurately pipetted as 1.0 µL of a 1:10 working dilution; Wallace primer Tm = 4(12) + 2(8) = 64°C",
      ],
      correctIndex: 3,
      analogyRationale:
        "Molecular Bench Math Precision (C₁V₁ = C₂V₂ & Wallace Tm Rule)! Step 1 (Taq Dilution): C₁V₁ = C₂V₂ → (5 U/µL)(V₁) = (0.01 U/µL)(50 µL) = 0.5 U → V₁ = 0.5 / 5 = 0.1 µL of undiluted stock! Because standard micropipettes cannot accurately dispense 0.1 µL neat, you prepare a 1:10 working dilution (0.5 U/µL) and pipette 1.0 µL into the 50 µL reaction! Step 2 (Primer Tm): G–C pairs have 3 hydrogen bonds (4°C each) and A–T pairs have 2 hydrogen bonds (2°C each) → Tm = 4(G+C) + 2(A+T) = 4(12) + 2(8) = 48 + 16 = 64°C!",
      distractorNotes: [
        "5.0 µL of 5 U/µL stock adds 25 U (50× too much enzyme, causing non-specific amplification!), and 40°C ignores the extra weight of G–C bonds.",
        "2.0 µL of undiluted stock adds 10 U (20× too much!), and 56°C miscalculates 4(12) + 2(8).",
        "0.5 µL of a 1:10 dilution delivers only 0.25 U (half the required 0.5 U!), and 76°C overestimates the primer Tm.",
      ],
      sourceCitation:
        "Workspace 100 Microbiology Questions OCR (#92 Taq C₁V₁=C₂V₂ & #99 Primer Tm Formula); CLSI MM03; CAMLPR PT-10, PT-11.",
      difficulty: "applied",
    },
    {
      id: "mb10-q09",
      discipline: "microbiology",
      moduleId: "mb-10",
      dacumDomain: "ER",
      dacumCode: "ER-2",
      stem: "A regional Canadian hospital is commissioning a new 3-room molecular microbiology laboratory to eliminate false-positive amplicon carryover. Which room airflow pressure gradient, traffic rule, AND chemical/enzymatic decontamination combination meets ISO 15189 / IQMH standards?",
      options: [
        "Room 1 (Reagent Prep — POSITIVE air pressure, DNA-free) → Room 2 (Specimen Extraction — dedicated BSC, aerosol-barrier filter tips) → Room 3 (Amplification / Post-PCR — NEGATIVE air pressure); strict forward-only flow (NEVER move pipettes, coats, or amplicons backward!), paired with fresh 10% bleach + 70% ethanol rinse + UV light AND Uracil-N-Glycosylase (UNG) + dUTP enzymatic carryover digestion",
        "Room 1 (Reagent Prep — NEGATIVE air pressure) → Room 2 (Amplification) → Room 3 (Specimen Extraction — POSITIVE air pressure); wipe benches solely with 70% ethanol between runs because alcohol hydrolyzes DNA amplicons instantly",
        "Combine Reagent Prep and Post-PCR Amplification inside one positive-pressure room to share pipettes efficiently, relying exclusively on autoclaving racks weekly",
        "Maintain POSITIVE air pressure in Room 3 (Post-PCR Amplification) so warm exhaust air from thermal cyclers flows into Room 1 (Reagent Prep) to keep master mix dry",
      ],
      correctIndex: 0,
      analogyRationale:
        "The One-Way Microchip Cleanroom Assembly Line! Room 1 (Pre-PCR Reagent Prep) is kept under POSITIVE pressure so ultra-clean air pushes outward, keeping stray amplicons out of master mix! Room 2 handles Specimen Lysis/Extraction with aerosol-barrier (filtered) tips inside a BSC. Room 3 (Amplification / Post-PCR) is kept under NEGATIVE pressure to trap trillions of amplicon copies inside! People, colour-coded lab coats, racks, and pipettes move strictly 1 → 2 → 3—NEVER backward! Crucially, 70% ethanol alone does NOT destroy free DNA amplicons—freshly prepared 10% bleach (~0.5% NaOCl, followed by ethanol/water rinse) + UV light + UNG/dUTP (which cleaves prior-run uracil-containing amplicons before cycling) are required!",
      distractorNotes: [
        "Negative pressure in Room 1 sucks dirty amplicon-laden air right into the reagent prep area, and 70% ethanol alone kills viable bacteria/viruses without destroying contaminating DNA amplicons!",
        "Combining pre-PCR reagent preparation with post-PCR amplification or sharing pipettes guarantees catastrophic lab-wide amplicon contamination.",
        "Positive pressure in Room 3 actively blasts billions of PCR amplicons straight into the clean Reagent Prep room—the exact opposite of unidirectional design!",
      ],
      sourceCitation:
        "CLSI MM03 (Molecular Facility Design & Carryover Prevention); IQMH / ISO 15189 Molecular Workflow Standards; CAMLPR ER-2, QA-6, SF-4.",
      is2026Update: true,
      canadaUpdateNote:
        "IQMH and ISO 15189:2022 mandate unidirectional Room 1 (+pressure) → Room 2 → Room 3 (−pressure) workflow, aerosol-barrier filter tips, fresh bleach/UV decontamination, and UNG/dUTP carryover control.",
      difficulty: "applied",
    },
    {
      id: "mb10-q10",
      discipline: "microbiology",
      moduleId: "mb-10",
      dacumDomain: "QA",
      dacumCode: "QA-5",
      stem: "A traumatic bloody CSF specimen (plus a separate EDTA-intended viral load sample mistakenly submitted in a green-top lithium heparin tube) are run on real-time PCR. Both external Positive and No-Template Controls (NTC) pass cleanly, yet BOTH patient samples yield Target = Not Detected AND Internal Control (IC) = Undetected (Failed). How do you interpret and troubleshoot these results?",
      options: [
        "Report both samples as 'Target Negative' because the external Positive Control proved the PCR master mix was active",
        "INVALID — PCR Inhibition / Extraction Failure (heme from bloody CSF and lithium heparin potently inhibit Taq DNA polymerase!); DO NOT report negative—dilute the bloody CSF extract (e.g., 1:5 or 1:10) and/or re-extract to overcome heme inhibition, and REJECT the green-top heparin tube requesting a fresh lavender K₂EDTA specimen",
        "Report both samples as 'Indeterminate Positive' because failed Internal Controls only occur when extreme viral loads consume all dNTPs",
        "Rerun the exact same undiluted lithium heparin tube after adding extra SYBR Green dye to bypass heparin inhibition",
      ],
      correctIndex: 1,
      analogyRationale:
        "PCR QC Rescue #1: Failed Internal Control = PCR INHIBITION! Every clinical tube contains a spiked Internal Control (IC) (or endogenous human RNase P control) specifically to verify that extraction succeeded and no PCR inhibitors poisoned Taq polymerase in that individual specimen. Blood heme/hemoglobin, lithium/sodium HEPARIN (which co-purifies with DNA and potently blocks Taq!), stool bile salts, and heavy mucus are classic inhibitors! When Target = Undetected AND IC = Undetected, you have ZERO proof the assay worked—reporting 'Negative' causes a dangerous false-negative miss! Hold as INVALID: dilute (1:5–1:10) and/or re-extract the bloody CSF, and reject heparin in favour of a fresh lavender K₂EDTA specimen!",
      distractorNotes: [
        "Passing an external Positive Control only proves the reagents work in clean buffer—it does NOT detect sample-specific inhibitors (heme/heparin) inside a patient's tube!",
        "Although extreme target loads can rarely compete with an IC, in that scenario the TARGET itself amplifies strongly at a low Ct—here Target was Undetected, proving inhibition/extraction failure!",
        "Adding SYBR Green does not neutralize heparin inhibition of Taq polymerase; heparinized blood is a classic pre-analytical molecular rejection (use lavender EDTA!).",
      ],
      sourceCitation:
        "CLSI MM03 (Internal Controls & Specimen Anticoagulant Inhibitors); IQMH Molecular Quality Control; CAMLPR SC-3, PT-10, QA-5.",
      difficulty: "case",
    },
    {
      id: "mb10-q11",
      discipline: "microbiology",
      moduleId: "mb-10",
      dacumDomain: "QA",
      dacumCode: "QA-6",
      stem: "At the end of a 24-sample real-time PCR batch for Bordetella pertussis, the External Positive Control amplifies at Ct 24.1, 6 patient samples amplify between Ct 21.5 and 35.0, AND the No-Template Control (NTC — molecular-grade water + master mix) crosses the threshold cleanly at Ct 32.6 with a valid target melt/probe curve. What is the REQUIRED immediate QA action?",
      options: [
        "Release all 18 negative patient results and the low-Ct positives (<25), repeating only patient samples whose Ct exceeds 30",
        "Subtract the NTC fluorescence curve mathematically from every patient sample and release the adjusted results",
        "STOP and HOLD ALL patient results from the run (NTC+ = Amplicon or Reagent Contamination!); decontaminate benches and pipettes with freshly diluted 10% bleach (followed by 70% ethanol rinse) + UV light, discard suspect open reagent aliquots, audit unidirectional Room 1→2→3 discipline/filter tips/UNG, and repeat the entire batch with fresh reagents",
        "Accept the run because any NTC Ct above 30 represents harmless background primer fluorescence",
      ],
      correctIndex: 2,
      analogyRationale:
        "PCR QC Rescue #2: Positive No-Template Control (NTC+) = AMPLICON / REAGENT CONTAMINATION! The NTC contains pure DNA-free water plus master mix—it must NEVER produce target-specific amplification! Once the NTC crosses threshold cleanly at Ct 32.6, contamination is proven in the reagents, pipettes, or workspace—meaning ANY positive on that plate could be a false positive! Under IQMH / ISO 15189 rules, you MUST immediately HOLD ALL patient results from the run, decontaminate with freshly diluted 10% bleach + 70% ethanol rinse + UV light, discard open master-mix aliquots, audit unidirectional workflow/aerosol-barrier tips/UNG, and repeat with fresh reagents!",
      distractorNotes: [
        "Cherry-picking and releasing low-Ct positives or negatives from a contaminated batch violates ISO 15189/IQMH molecular QC rules—you cannot guarantee uniform contamination levels across wells!",
        "Mathematical baseline subtraction NEVER fixes true target-specific amplicon contamination in an NTC!",
        "A valid target-specific probe/melt curve crossing threshold at Ct 32.6 is true DNA contamination, NEVER harmless background noise!",
      ],
      sourceCitation:
        "CLSI MM03 & IQMH / ISO 15189 Molecular Quality Assurance (NTC Contamination CAPA); CAMLPR QA-6, ER-2.",
      difficulty: "case",
    },
    {
      id: "mb10-q12",
      discipline: "microbiology",
      moduleId: "mb-10",
      dacumDomain: "EI",
      dacumCode: "EI-5",
      stem: "A Canadian tertiary hospital runs two 2026 syndromic multiplex PCR panels: (1) a Blood Culture Identification (BCID) panel directly on positive blood broth detects Klebsiella pneumoniae with blaNDM POSITIVE (and blaKPC/blaOXA-48 Not Detected) within 1 hour; (2) a GI multiplex panel on a bloody stool detects Shiga-toxin-producing E. coli (stx1/stx2 POSITIVE). Which integrated operational interpretation is CORRECT?",
      options: [
        "No further bacterial cultures are needed for either specimen because multiplex PCR replaces both phenotypic AST and public health isolate submission",
        "Because blaKPC and blaOXA-48 are not detected on the BCID panel, treat the K. pneumoniae empirically with ceftazidime-avibactam alone and skip Infection Prevention & Control isolation",
        "Wait 48 hours for routine biochemical API confirmation before informing the clinician or IPC about blaNDM, and recommend empiric ciprofloxacin for the stx1/stx2-positive stool",
        "Immediately telephone the clinician AND hospital IPC for the blaNDM Metallo-β-Lactamase CPE blood culture (strict Contact Precautions + note MBLs hydrolyze ceftazidime-avibactam alone yet spare aztreonam; still perform full phenotypic CLSI AST since genotype ≠ full phenotype!), AND perform mandatory REFLEX CULTURE on the stx1/stx2-positive stool for Provincial PHL confirmation & PulseNet Canada WGS (avoiding routine antibiotics due to HUS risk!)",
      ],
      correctIndex: 3,
      analogyRationale:
        "2026 Canadian Syndromic Multiplex Mastery! (1) On BCID, detecting blaNDM (Class B zinc Metallo-β-lactamase CPE) within 1 hour enables IMMEDIATE clinician + IPC Contact Precautions escalation and guides therapy (NDM hydrolyzes meropenem AND ceftazidime-avibactam alone, while sparing aztreonam!), yet phenotypic CLSI AST remains mandatory because absence of a listed resistance gene NEVER rules out non-enzymatic resistance (porin loss, efflux) or unlisted β-lactamases! (2) On GI multiplex PCR, positive bacterial enteric pathogens (Salmonella, Shigella, STEC stx1/stx2) ALWAYS require REFLEX CULTURE so viable isolates reach provincial PHLs and PulseNet Canada for WGS outbreak tracking—while avoiding routine antibiotics in uncomplicated STEC due to Hemolytic Uremic Syndrome (HUS) risk!",
      distractorNotes: [
        "Multiplex PCR NEVER replaces phenotypic CLSI AST on blood isolates or reflex culture for PulseNet Canada WGS surveillance on notifiable enteric pathogens!",
        "blaNDM IS a high-consequence Carbapenemase-Producing Enterobacterales (CPE) requiring immediate IPC Contact Precautions—and ceftazidime-avibactam ALONE is completely hydrolyzed by NDM metallo-β-lactamases!",
        "Delaying a blaNDM blood culture alert risks septic mortality and ICU CPE transmission, and antibiotics (like ciprofloxacin) are contraindicated in uncomplicated STEC due to increased Shiga toxin release and HUS!",
      ],
      sourceCitation:
        "CLSI M100 (Genotypic/Phenotypic AST Guidance); PHAC CNISP CPE & PulseNet Canada Reflex Culture Guidelines; CAMLPR EI-5, RC-3, RC-5, RC-7.",
      is2026Update: true,
      canadaUpdateNote:
        "2026 Canadian syndromic BCID and GI panels require paired phenotypic CLSI AST verification, immediate IPC escalation for blaNDM/blaKPC/blaOXA-48, and mandatory GI reflex culture for PulseNet Canada WGS.",
      difficulty: "case",
    },
    {
      id: "mb10-q13",
      discipline: "microbiology",
      moduleId: "mb-10",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "An aerobic blood culture bottle from a 54-year-old with prosthetic-valve subacute endocarditis flags positive at 30 hours. Direct broth Gram stain clearly reveals abundant pleomorphic Gram-positive cocci in chains and pairs, yet subcultures onto routine 5% Sheep Blood Agar and MacConkey Agar show ZERO growth at 24 and 48 hours. What is the MOST likely organism group and BEST bench troubleshooting action?",
      options: [
        "Nutritionally Variant Streptococci (Abiotrophia defectiva or Granulicatella adiacens) requiring pyridoxal (Vitamin B₆) / L-cysteine—subculture broth onto 5% SBA cross-streaked with Staphylococcus aureus (or place a pyridoxal disk) to reveal tiny satellite colonies, while also subculturing onto anaerobic media to rule out strict obligate anaerobes (and checking prior antibiotics / BCID PCR)",
        "Staphylococcus aureus — re-incubate the MacConkey agar plate at 42°C for an additional 72 hours",
        "False-positive Gram stain artifact from precipitated crystal violet—discard the positive blood culture bottle and issue a 'No Growth' final report",
        "Pseudomonas aeruginosa — add X and V factor strips to MacConkey agar and incubate anaerobically",
      ],
      correctIndex: 0,
      analogyRationale:
        "Air-Traffic Control Radar Cross-Check: Gram Stain–Culture Discordance! When a positive blood culture broth clearly shows pleomorphic Gram-positive cocci in chains (often swollen, bizarre forms) yet fails to grow on routine 5% Sheep Blood Agar, think immediately of Nutritionally Variant Streptococci—Abiotrophia defectiva and Granulicatella adiacens! They cause up to 5% of infective endocarditis cases and CANNOT synthesize pyridoxal (Vitamin B₆) or L-cysteine, which routine SBA lacks! Cross-streaking Staphylococcus aureus onto SBA (or adding a pyridoxal disk) supplies Vitamin B₆ so tiny pinpoint satellite colonies bloom right along the Staph streak! Simultaneously subculture to anaerobic Brucella agar (rules out obligate anaerobic GPC like Peptostreptococcus/Parvimonas) and check antibiotic exposure!",
      distractorNotes: [
        "Staphylococcus aureus grows luxuriously on routine 5% SBA within 18–24 h (not fastidious) and does not grow on MacConkey agar.",
        "Never dismiss clearly visible chains of pleomorphic GPC in a flagged-positive endocarditis blood culture bottle as stain artifact without pyridoxal satellite and anaerobic workup!",
        "Pseudomonas aeruginosa is an aerobic Gram-negative rod that grows rapidly on SBA and MAC without X/V factors.",
      ],
      sourceCitation:
        "Michener MI905 Blood Culture & Fastidious Streptococci SOP; CLSI M47 (Principles & Procedures for Blood Cultures); CAMLPR PT-5, EI-1, EI-6.",
      difficulty: "case",
    },
    {
      id: "mb10-q14",
      discipline: "microbiology",
      moduleId: "mb-10",
      dacumDomain: "RC",
      dacumCode: "RC-3",
      stem: "During a busy night shift at a Canadian hospital microbiology lab, you encounter three simultaneous findings: (1) a febrile 19-year-old's CSF direct Gram stain shows intracellular Gram-negative kidney-bean diplococci; (2) a sputum culture grows MRSA testing daptomycin MIC 0.5 mg/L (in vitro 'S'); (3) a clean-catch urine grows 1.0 × 10⁸ CFU/L pan-susceptible E. coli (cefazolin-S, nitrofurantoin-S, meropenem-S). Which combination of actions aligns 100% with 2026 Canadian Critical Value and CLSI M100 Selective Cascade Stewardship rules?",
      options: [
        "Post the CSF Gram stain silently in the LIS for morning rounds, report daptomycin as Susceptible on the sputum MRSA so the clinician has maximum options, and release meropenem on the pan-susceptible urine E. coli",
        "IMMEDIATELY STAT telephone the positive CSF Gram stain (with documented read-back, keeping plates inside Class II BSC & triggering IPC/Public Health meningococcal alerts!), SUPPRESS daptomycin on the sputum MRSA report (inactivated by pulmonary surfactant!), and apply CLSI selective cascade reporting on the urine E. coli (report narrow first-line nitrofurantoin/cefazolin and SUPPRESS reserve meropenem!)",
        "Reject the CSF specimen if the requisition lacks an antibiotic history, report nitrofurantoin as first-line therapy for bacteremic MRSA pneumonia, and suppress cefazolin on the urine E. coli",
        "Report daptomycin on the sputum MRSA only if the patient is admitted to ICU, and wait for 24-hour CSF culture growth before telephoning the clinician",
      ],
      correctIndex: 1,
      analogyRationale:
        "Canadian Critical Value Priority + CLSI M100 Antimicrobial Stewardship Mastery! (1) A positive CSF Gram stain (suspect Neisseria meningitidis!) is an absolute STAT Canadian Critical Value requiring IMMEDIATE telephone notification with documented read-back (caller, receiver, date, time), manipulation inside a Class II BSC, and Droplet IPC / Public Health alert! (2) Even though daptomycin tests susceptible in vitro against MRSA on Mueller-Hinton broth, pulmonary surfactant binds and completely INACTIVATES daptomycin—CLSI M100 strictly prohibits reporting daptomycin on lower respiratory/pneumonia isolates! (3) Under CLSI M100 Selective Cascade Reporting, broad-spectrum reserve drugs like meropenem are SUPPRESSED on routine LIS reports when narrow first-line agents (cefazolin, nitrofurantoin) test susceptible!",
      distractorNotes: [
        "Failing to phone a positive CSF Gram stain immediately can be fatal within hours; reporting daptomycin for pneumonia risks lethal treatment failure; releasing meropenem for simple pan-susceptible cystitis violates antimicrobial stewardship!",
        "NEVER reject an irreplaceable CSF specimen for a missing clinical note, and nitrofurantoin achieves therapeutic levels ONLY in lower urinary tract urine—never in lung tissue or blood!",
        "Pulmonary surfactant inactivates daptomycin in ALL pneumonia patients regardless of ICU status, and waiting 24 hours to call a positive CSF Gram stain violates every Canadian critical value policy!",
      ],
      sourceCitation:
        "CLSI M100 (Selective/Cascade Reporting & Daptomycin Respiratory Exclusion); IQMH Critical Value Read-Back Standard; PHAC Invasive Meningococcal Surveillance; CAMLPR RC-3, EI-5, QA-9.",
      is2026Update: true,
      canadaUpdateNote:
        "CLSI M100 & Choosing Wisely Canada enforce selective cascade AST suppression, site-specific bans (no daptomycin in pneumonia; no nitrofurantoin in bacteremia), and documented STAT critical-value read-backs.",
      difficulty: "case",
    },
    {
      id: "mb10-q15",
      discipline: "microbiology",
      moduleId: "mb-10",
      dacumDomain: "QA",
      dacumCode: "QA-8",
      stem: "An IQMH (Institute for Quality Management in Healthcare) Microbiology Proficiency Testing (PT) survey arrives at an accredited Canadian laboratory, while the same department prepares to implement a newly purchased Health Canada-cleared multiplex respiratory PCR kit alongside a separate in-house Laboratory-Developed Test (LDT). Which QA statement is 100% compliant with ISO 15189:2022 / IQMH standards?",
      options: [
        "Run IQMH PT samples in triplicate by the senior supervisor only and verify tricky isolates by calling an affiliated regional hospital before the closing date; both Health Canada-cleared kits and LDTs require identical minimal 2-sample checks",
        "Refer complex IQMH PT samples to the Provincial Public Health Laboratory if they appear unusual; Health Canada-cleared kits require full LDT validation whereas LDTs require only vendor package-insert review",
        "Process IQMH PT samples IDENTICALLY to routine patient specimens (regular technologists, routine workflow, ZERO inter-laboratory discussion or referral before closing date, with documented CAPA for any miss); Health Canada-cleared IVDs undergo method VERIFICATION (accuracy, precision, reportable range), whereas LDTs require full method VALIDATION (establishing analytical sensitivity, specificity, LoD, and interferences)",
        "Exempt all newly received commercial lots of Chocolate agar, Modified Thayer-Martin (MTM) agar, and Campy-BAP from organism QC because CLSI M22 exempts every plated microbiology medium",
      ],
      correctIndex: 2,
      analogyRationale:
        "IQMH / ISO 15189:2022 Canadian Quality Governance! (1) Proficiency Testing (External Quality Assessment) measures real-world diagnostic competence: PT specimens MUST be integrated seamlessly into routine workflow by regular bench technologists—NEVER give them special duplicate testing not done on patients, NEVER send them out to a reference lab, and NEVER discuss or compare results with another laboratory prior to survey closure (serious accreditation/regulatory violation!). Any failed PT challenge requires documented root-cause analysis and CAPA. (2) Before clinical launch, a Health Canada-cleared commercial IVD undergoes method VERIFICATION (confirming manufacturer claims: accuracy, precision, reportable range/reference interval), whereas an in-house Laboratory-Developed Test (LDT) requires full method VALIDATION (proving analytical sensitivity, specificity, limit of detection, and interfering substances from scratch)!",
      distractorNotes: [
        "Special triplicate testing by a supervisor alone and inter-laboratory PT discussion before closing date are strict ISO 15189/IQMH breaches; LDTs require far more extensive validation than cleared commercial IVDs.",
        "Referring PT samples out (unless it mirrors an exact routine patient referral SOP without collusion—and even then must follow strict IQMH reporting instructions!) is prohibited, and this option completely reverses verification (cleared IVD) vs. validation (LDT).",
        "CLSI M22-A3 exempts simple routine media (like SBA/MAC) with vendor CoA + visual inspection, but explicitly designates fastidious selective/enriched media—Chocolate agar, MTM/NYC, and Campy-BAP—as NON-EXEMPT requiring full ATCC organism QC on every new lot!",
      ],
      sourceCitation:
        "ISO 15189:2022 & IQMH Microbiology Proficiency Testing / Method Verification & Validation Standards; CLSI M22-A3 (Quality Control for Commercially Prepared Microbiological Culture Media); CAMLPR QA-4, QA-8, QA-9, PR-2.",
      is2026Update: true,
      canadaUpdateNote:
        "Canadian medical laboratories accredited under IQMH / Accreditation Canada enforce ISO 15189:2022 PT integrity, strict IVD verification vs. LDT validation, and CLSI M22 non-exempt media lot QC.",
      difficulty: "applied",
    },
  ],
  sources: [
    "CAMLPR Medical Laboratory Technologist Fields-of-Practice Competency Profile & DACUM — Clinical Microbiology (Feb 2025)",
    "CLSI M58 — Methods for the Identification of Cultured Microorganisms Using Matrix-Assisted Laser Desorption/Ionization Time-of-Flight Mass Spectrometry (MALDI-TOF MS)",
    "CLSI MM03 & MM17 — Molecular Diagnostic Methods for Infectious Diseases & Validation/Verification of Multiplex Nucleic Acid Assays",
    "CLSI M100 — Performance Standards for Antimicrobial Susceptibility Testing (Genotypic/Phenotypic Correlation, Selective/Cascade Reporting & Site-Specific Exclusions)",
    "CLSI M22-A3 & M47 — Quality Control for Commercially Prepared Microbiological Culture Media & Principles and Procedures for Blood Cultures",
    "Public Health Agency of Canada (PHAC) — Canadian Biosafety Standard (3rd Ed., RG3 Sentinel Hard Stop), CNISP CPE & Candida auris IPC Guidelines, and PulseNet Canada WGS Reflex Culture Mandate",
    "Institute for Quality Management in Healthcare (IQMH) / Accreditation Canada — ISO 15189:2022 Microbiology Proficiency Testing, Critical Value Read-Back, and Method Verification vs. Validation Standards",
    "Michener Institute MI905 Clinical Microbiology Core & Workspace 100 Microbiology Q&A OCR (#65, #92, #98–99)",
  ],
};
