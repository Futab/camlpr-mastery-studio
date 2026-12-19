import type { StudyModule } from "@/types/portal";

export const MB3_MODULE: StudyModule = {
  id: "mb-3",
  code: "MB-3",
  discipline: "microbiology",
  order: 3,
  title: "Aerobic Gram-Positive Cocci (Staphylococcus, Streptococcus & Enterococcus)",
  subtitle:
    "MI905 cocci highway: catalase/coagulase traps, S. aureus MRSA (mecA/cefoxitin) and D-zone test, CoNS (S. lugdunensis, S. saprophyticus), Group A & perinatal Group B Strep, S. pneumoniae, and VRE (vanA/vanB).",
  status: "ready",
  releasePhase: 3,
  estimatedMinutes: 95,
  dacumDomains: ["PT", "EI", "RC"],
  dacumSummary:
    "Maps directly to CAMLPR Clinical Microbiology DACUM (Feb 2025) Preparation & Testing (PT-1, PT-3 to PT-10), Evaluation & Interpretation (EI-1, EI-2, EI-5, EI-6, EI-7), and Reporting & Communication (RC-1 to RC-8), integrated with Michener Institute MI905 Module 3 Units 1, 2 & 4 (Staphylococcus, Streptococci, Laboratory Identification of Cocci), CLSI M100 MRSA/D-zone/pneumococcal MIC standards, SOGC Canadian perinatal GBS screening, and PHAC/IPAC MRSA & VRE surveillance.",
  audioUrl: "/audio/mb-3.mp3",
  audioDurationSec: 1380,
  podcastChapters: [
    {
      index: 0,
      title: "Bubble-Security Checkpoint & Coagulase Handshakes: Staphylococcus, Micrococcus & S. lugdunensis",
      startSec: 0,
      analogyId: "mb3-a1",
      treeId: "mb3-tree-1",
      summary:
        "3% H₂O₂ catalase blood-agar RBC trap, Staphylococcus vs. Micrococcus differentiation, slide bound clumping factor vs. tube free coagulase (rabbit EDTA plasma, 4h & 24h reads), and the destructive S. lugdunensis trap.",
    },
    {
      index: 1,
      title: "Armored Lock-Changers & Hidden Trapdoors: MRSA (mecA/Cefoxitin), D-Zone & CoNS Novobiocin",
      startSec: 260,
      analogyId: "mb3-a1",
      treeId: "mb3-tree-1",
      summary:
        "S. aureus virulence & toxin syndromes, mecA-mediated PBP2a MRSA detected via CLSI M100 30 µg cefoxitin surrogate disk, D-zone inducible clindamycin resistance (erm / iMLS_B), and Novobiocin 5 µg CoNS differentiation (S. saprophyticus vs. S. epidermidis).",
    },
    {
      index: 2,
      title: "Traffic-Light Hemolysis: Beta-Hemolytic Group A (GAS) vs. Perinatal Group B Strep (GBS)",
      startSec: 560,
      analogyId: "mb3-a2",
      treeId: "mb3-tree-2",
      summary:
        "Transmitted-light α/β/γ hemolysis & Streptolysin O vs. S, Group A S. pyogenes (Bacitracin S, PYR+, SXT-R, post-strep sequelae, MH-blood AST), Group B S. agalactiae (CAMP+, Hippurate+, Canadian SOGC 35–37 wk LIM/Carrot broth screening), and Groups C/G & S. anginosus.",
    },
    {
      index: 3,
      title: "Alpha-Hemolytic Twins & The 2026 MALDI-TOF Alert: S. pneumoniae vs. Viridans Streptococci",
      startSec: 860,
      analogyId: "mb3-a2",
      treeId: "mb3-tree-2",
      summary:
        "S. pneumoniae lancet diplococci, capsule, mucoid/umbilicated colonies, Optochin P-disk S (≥14 mm), Bile Solubility+, invasive CSF/blood penicillin & ceftriaxone MICs vs. Viridans SBE dextran producers & the mandatory 2026 MALDI-TOF S. mitis confirmation rule.",
    },
    {
      index: 4,
      title: "Tough Salt-Swimming Survivors: Enterococcus (VRE), S. gallolyticus, NVS & 5-Question Rapid-Fire",
      startSec: 1140,
      analogyId: "mb3-a3",
      treeId: "mb3-tree-2",
      summary:
        "Enterococcus (Bile Esculin+, 6.5% NaCl+, PYR+, LAP+) & VRE (vanA/vanB IPAC vs. vanC; Gram stain first on BBEAV), Group D S. gallolyticus colon cancer alert, Abiotrophia/Granulicatella vitamin B6 satelliting, vancomycin-R Leuconostoc/Pediococcus, plus a 5-question oral rapid-fire GP cocci drill.",
    },
  ],
  podcastTranscript: [
    // ==================== CHAPTER 0 (12 turns) ====================
    {
      id: "mb3-t1",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Welcome back to Clinical Microbiology Module Three! I am Dr. Maya, joined by Sam across the bench. Today we conquer the Michener M I nine zero five Gram-positive cocci highway mapped to February twenty twenty five CAMLPR Preparation and Testing, Evaluation and Interpretation, and Reporting competencies: Staphylococcus, Streptococcus, Enterococcus, M R S A, and V R E.",
    },
    {
      id: "mb3-t2",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Maya, this module feels like trap central! I see purple round cocci under oil immersion and twenty look-alike species flood my head. What is our very first exit on the Gram-positive cocci highway?",
    },
    {
      id: "mb3-t3",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Picture a Bubble-Security Checkpoint run by one drop of three percent hydrogen peroxide. That is the catalase test! Catalase splits hydrogen peroxide into water and vigorous oxygen bubbles. Bubble-positive clusters turn left into Staphylococcus territory; bubble-negative chains turn right toward Streptococcus and Enterococcus.",
    },
    {
      id: "mb3-t4",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Wait! I remember a careless technologist can make a completely catalase-negative Streptococcus bubble like soda pop and ruin the whole workup. How does that false-positive catalase trap happen?",
    },
    {
      id: "mb3-t5",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Sheep red blood cells inside blood agar carry their own mammalian catalase! If your stick digs into sheep blood agar, even a trace of red agar sparks immediate fake bubbles. Always skim ONLY the blood-free top of an isolated colony with a wooden or plastic stick, avoiding reactive metal loops, and verify daily reagent potency with a positive Staphylococcus aureus control and negative Streptococcus control.",
    },
    {
      id: "mb3-t6",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Never scoop sheep blood agar at the Bubble-Security Checkpoint! Now suppose my pure blood-free colony really is catalase-positive Gram-positive clusters. How do I rule out harmless skin-commensal Micrococcus before calling Staphylococcus?",
    },
    {
      id: "mb3-t7",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Michener M I nine zero five loves this contrast! Micrococcus luteus forms larger tetrads in packets of four, bright yellow colonies, and is a strict aerobe that cannot ferment glucose: modified oxidase positive, bacitracin zero point zero four units susceptible, and furazolidone resistant. Staphylococcus is the mirror image: facultative glucose fermenter, modified oxidase negative, bacitracin resistant, and furazolidone susceptible!",
    },
    {
      id: "mb3-t8",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Staph is modified oxidase negative and bacitracin resistant, while Micrococcus is yellow tetrads, modified oxidase positive, and bacitracin susceptible. Once I confirm Staphylococcus, give me your best analogy for separating Staphylococcus aureus using slide versus tube coagulase!",
    },
    {
      id: "mb3-t9",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Picture a Quick Handshake versus a Secret Broth Clot! Slide coagulase checks cell-bound clumping factor: colonies grab fibrinogen in rabbit plasma and clump within ten seconds like a quick handshake. Tube coagulase detects secreted free coagulase in rabbit E D T A plasma broth, activating prothrombin into a true fibrin clot.",
    },
    {
      id: "mb3-t10",
      speaker: "Sam",
      chapterIndex: 0,
      text: "You specifically said rabbit E D T A plasma instead of citrated plasma, and I know slide and tube coagulase hide major timing and negative-confirmation traps. Hit me with all three!",
    },
    {
      id: "mb3-t11",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "First, ten to fifteen percent of true Staphylococcus aureus, especially M R S A, lack bound clumping factor, so EVERY negative slide coagulase MUST be confirmed by tube coagulase! Second, read the tube at four hours first, and if still liquid hold overnight and re-read at twenty four hours, because staphylokinase fibrinolysin can dissolve an early clot if you skip the four-hour check! Third, use rabbit E D T A plasma because citrate-utilizing bacteria trigger false clots in citrated plasma. Michener also notes Staphylococcus aureus ferments mannitol and produces heat-stable nuclease.",
    },
    {
      id: "mb3-t12",
      speaker: "Sam",
      chapterIndex: 0,
      text: "And now comes the sneakiest coagulase imposter of all: Staphylococcus lugdunensis! Why does every Canadian microbiology bench treat Staphylococcus lugdunensis like a miniature Staphylococcus aureus?",
    },

    // ==================== CHAPTER 1 (12 turns) ====================
    {
      id: "mb3-t13",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Staphylococcus lugdunensis is a wolf in sheep's clothing! Though TUBE coagulase negative, it carries bound clumping factor so it gives a POSITIVE slide coagulase handshake, AND tests P Y R positive and ornithine decarboxylase positive! Because it causes destructive native-valve endocarditis just like Staphylococcus aureus, C L S I M one hundred applies strict Staphylococcus aureus cefoxitin and oxacillin breakpoints to it.",
    },
    {
      id: "mb3-t14",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Slide positive, P Y R positive, ornithine positive, yet TUBE coagulase negative equals Staphylococcus lugdunensis! Before M R S A, remind me of Staphylococcus aureus colony traps and toxin syndromes from M I nine zero five.",
    },
    {
      id: "mb3-t15",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Thirty to fifty percent of healthy adults and fifty to seventy percent of hospital staff carry Staphylococcus aureus in their anterior nares. Classic colonies are golden and beta-hemolytic, BUT many M R S A strains grow grey and non-hemolytic! Protein A binds I g G F c tails to block phagocytosis, while leukocidin and hyaluronidase destroy neutrophils and spread tissue invasion. Beyond boils, carbuncles, impetigo, osteomyelitis, and acute endocarditis, know three toxin syndromes: exfoliatin scalded skin, T S S T one toxic shock, and heat-stable enterotoxins causing two-to-six-hour vomiting food intoxication from unrefrigerated custard or potato salad.",
    },
    {
      id: "mb3-t16",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Heat-stable enterotoxin means reheating spoiled potato salad never makes it safe! Now over ninety percent of Canadian Staphylococcus aureus already make penicillinase. How is M R S A fundamentally different?",
    },
    {
      id: "mb3-t17",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Picture M R S A as an Armored Lock-Changer! Penicillinase simply chews plain penicillin, which cloxacillin and cefazolin ignore. M R S A acquires the mec A gene, or rare mec C, replacing the cell-wall lock with altered penicillin-binding protein P B P two a. Beta-lactam keys cannot bind that altered lock, causing resistance to virtually ALL beta-lactams, including penicillins, beta-lactamase inhibitor combos, cephalosporins, and carbapenems, leaving only fifth-generation ceftaroline!",
    },
    {
      id: "mb3-t18",
      speaker: "Sam",
      chapterIndex: 1,
      text: "In a modern Canadian lab following C L S I M one hundred, what exact phenotypic test catches that mec A Armored Lock-Changer?",
    },
    {
      id: "mb3-t19",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Huge twenty twenty six Canada update! We no longer use methicillin or oxacillin disk diffusion for Staphylococcus aureus. C L S I M one hundred uses the thirty microgram cefoxitin surrogate disk because cefoxitin strongly induces mec A: twenty one millimeters or less means M R S A resistant for Staphylococcus aureus and Staphylococcus lugdunensis, while twenty two millimeters or greater means susceptible, and other coagulase-negative staphylococci like Staphylococcus epidermidis use twenty four millimeters or less as resistant! Confirm rapidly via P B P two a latex or mec A P C R, screen nares with chromogenic M R S A agar, treat serious cases with vancomycin, and trigger Canadian I P A C contact precautions.",
    },
    {
      id: "mb3-t20",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Cefoxitin thirty micrograms, twenty one millimeters or less equals M R S A! Now suppose an abscess isolate tests erythromycin RESISTANT yet clindamycin looks SUSCEPTIBLE. Why must I run the D-zone test before reporting?",
    },
    {
      id: "mb3-t21",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Meet the Hidden Trapdoor: inducible clindamycin resistance driven by the erm gene, or inducible M L S B! Alone, clindamycin fails to flip the erm switch, so its zone looks big and susceptible. Place a fifteen microgram erythromycin disk fifteen to twenty six millimeters from a two microgram clindamycin disk. Erythromycin snaps the erm trapdoor open, methylating the fifty S ribosome and flattening the adjacent clindamycin zone into a crisp capital letter D!",
    },
    {
      id: "mb3-t22",
      speaker: "Sam",
      chapterIndex: 1,
      text: "When I spot that flat D-shaped edge facing erythromycin, even if the clindamycin zone measures twenty two millimeters, what is my exact C L S I reporting rule?",
    },
    {
      id: "mb3-t23",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Override the diameter and report clindamycin RESISTANT due to inducible resistance! Releasing it susceptible risks rapid mutant emergence and clinical failure. Run the exact same D-zone check on erythromycin-resistant, clindamycin-susceptible beta-hemolytic Streptococci too.",
    },
    {
      id: "mb3-t24",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Before crossing to Streptococci, lock in our two everyday Co N S! In a young sexually active woman's urine growing one hundred times ten to the six colony forming units per liter of tube-coagulase-negative staph, picture the Young-Woman U T I Shield: Staphylococcus saprophyticus is five microgram Novobiocin RESISTANT at fifteen millimeters or less! Meanwhile Staphylococcus epidermidis is Novobiocin SUSCEPTIBLE at sixteen millimeters or greater and builds sticky biofilm on catheters, prosthetic valves, and shunts; remember a single positive blood bottle is often skin contamination, whereas two of two sets confirm true device bacteremia!",
    },

    // ==================== CHAPTER 2 (12 turns) ====================
    {
      id: "mb3-t25",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Nailed the entire Staphylococcus highway! Now flip the Bubble-Security Checkpoint to NEGATIVE: zero bubbles with three percent hydrogen peroxide, Gram-positive cocci in pairs and chains, L A P positive. How do we sort catalase-negative Streptococci?",
    },
    {
      id: "mb3-t26",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Hold five percent sheep blood agar up to transmitted light for Traffic-Light Hemolysis! Complete clear lysis is beta, greenish opaque partial lysis is alpha, and unchanged agar is non-hemolytic or gamma. Why does Michener M I nine zero five advise stabbing the agar or incubating throat plates anaerobically?",
    },
    {
      id: "mb3-t27",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Group A Streptococcus makes TWO hemolysins! Oxygen-stable Streptolysin S causes surface beta-hemolysis in air, whereas oxygen-labile Streptolysin O only lyses red blood cells beneath the agar surface where oxygen is excluded. Stabbing the agar reveals subsurface Streptolysin O beta-hemolysis, and because Streptolysin O is immunogenic, doctors measure anti-streptolysin O, or A S O titer, for recent infection!",
    },
    {
      id: "mb3-t28",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Stab for oxygen-labile Streptolysin O, and link it straight to A S O titers! Give me the definitive Group A Streptococcus, Streptococcus pyogenes, ID card.",
    },
    {
      id: "mb3-t29",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Streptococcus pyogenes forms large beta-hemolytic colonies over zero point five millimeters with Lancefield Group A C-carbohydrate, hitting four classic checks: Bacitracin zero point zero four units SUSCEPTIBLE, P Y R POSITIVE cherry-red, S X T RESISTANT, and C A M P NEGATIVE. Remember P Y R is far more specific than bacitracin alone because rare Group C or G strains can be bacitracin-susceptible! Also lock in Microbiology one hundred question seventy two: the Big Three P Y R-positive cocci are Group A Strep, Enterococcus, and Staphylococcus lugdunensis, so Staphylococcus aureus makes an ideal NEGATIVE quality control strain for P Y R!",
    },
    {
      id: "mb3-t30",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Virulence-wise, M I nine zero five highlights anti-phagocytic M protein, a stealth hyaluronic acid capsule, DNase, hyaluronidase, streptokinase, and pyrogenic exotoxins A, B, and C. Clinically it causes pharyngitis, scarlet fever, impetigo, erysipelas, necrotizing fasciitis, streptococcal toxic shock, plus autoimmune post-strep rheumatic fever after throat infections and acute glomerulonephritis after throat or skin infections!",
    },
    {
      id: "mb3-t31",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "And catch this Microbiology one hundred favourite: Group A Strep is universally penicillin-susceptible, so routine beta-lactam testing is unnecessary. When a penicillin-allergic patient needs erythromycin and clindamycin D-zone testing, C L S I mandates Mueller-Hinton agar supplemented with five percent sheep blood, NEVER plain Mueller-Hinton agar!",
    },
    {
      id: "mb3-t32",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Mueller-Hinton with five percent sheep blood locked in! Now right beside Group A sits Group B Streptococcus, Streptococcus agalactiae. What is its classic bench profile?",
    },
    {
      id: "mb3-t33",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Streptococcus agalactiae forms grayish translucent colonies with narrow, soft beta-hemolysis, and rare strains are non-hemolytic! Biochemically it flips Group A upside down: Bacitracin RESISTANT, P Y R NEGATIVE, S X T RESISTANT, Hippurate hydrolysis POSITIVE turning deep purple, and C A M P test POSITIVE creating a sharp arrowhead of synergistic hemolysis next to beta-lysin-producing Staphylococcus aureus!",
    },
    {
      id: "mb3-t34",
      speaker: "Sam",
      chapterIndex: 2,
      text: "And watch the C A M P trap: Listeria monocytogenes also shows narrow beta-hemolysis and C A M P positivity, EXCEPT Listeria forms a blunt square block, is catalase-POSITIVE, and is a Gram-positive rod! Now give me the Canadian S O G C perinatal Group B Strep screening protocol!",
    },
    {
      id: "mb3-t35",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Group B Strep colonizes fifteen to twenty five percent of women, causes neonatal disease in one to two infants per thousand Canadian births, and is the leading cause of neonatal early-onset sepsis and pneumonia within seven days of birth plus late-onset meningitis up to three months. Canadian S O G C guidelines universally screen every pregnant patient at thirty five to thirty seven weeks gestation with a vaginal-rectal swab inoculated into selective L I M broth or orange-pigment Carrot broth before subculture or N A A T, never direct sheep blood agar alone! Positive mothers, or women with any Group B Strep bacteriuria during pregnancy, receive intrapartum intravenous penicillin prophylaxis, or D-zone-verified clindamycin if severely penicillin-allergic.",
    },
    {
      id: "mb3-t36",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Thirty five to thirty seven weeks vaginorectal swab into L I M or Carrot broth, then intrapartum penicillin! Quick shout-out to other beta-hemolytic strep: large-colony Groups C and G, Streptococcus dysgalactiae, are P Y R negative and S X T susceptible without rheumatic fever, whereas minute pinpoint under zero point five millimeter butterscotch-smelling V P positive colonies belong to the Streptococcus anginosus milleri group causing deep liver and brain abscesses!",
    },

    // ==================== CHAPTER 3 (12 turns) ====================
    {
      id: "mb3-t37",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Sharp catch on minute-colony Streptococcus anginosus! Now flip Traffic-Light Hemolysis to green, alpha-hemolytic catalase-negative cocci. Paint the classic bench and clinical picture of Streptococcus pneumoniae first!",
    },
    {
      id: "mb3-t38",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Streptococcus pneumoniae appears as lancet-shaped Gram-positive diplococci wrapped in a thick anti-phagocytic polysaccharide capsule, historically visualized by the Quellung capsular swelling test and targeted by Canadian pneumococcal vaccines for seniors and asplenic patients. On sheep blood agar in five percent carbon dioxide, young colonies look wet and mucoid before autolysins collapse their centers into flat umbilicated checkerboard coins! Clinically it is the top cause of community-acquired pneumonia, childhood otitis media, sinusitis, adult bacterial meningitis, and fatal sepsis in asplenic patients.",
    },
    {
      id: "mb3-t39",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Remember from M I nine zero five that Streptococcus pneumoniae is NOT Lancefield groupable! What two classic bench tests separate it from alpha-hemolytic Viridans streptococci?",
    },
    {
      id: "mb3-t40",
      speaker: "Sam",
      chapterIndex: 3,
      text: "First, the five microgram Optochin P-disk on sheep blood agar in five percent carbon dioxide: Streptococcus pneumoniae is Optochin SUSCEPTIBLE at fourteen millimeters or greater on a six-millimeter disk, while Viridans strep is Optochin RESISTANT. Second, Bile Solubility with ten percent sodium deoxycholate: bile salts trigger pneumococcal autolysin so colonies dissolve on agar or turbid broth turns clear, whereas Viridans strep stays bile insoluble!",
    },
    {
      id: "mb3-t41",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Now put a giant flashing red star beside this twenty twenty six Canadian laboratory alert! Most Canadian hospitals run MALDI-TOF mass spectrometry for routine colony ID. Why is MALDI-TOF notoriously tricky right here in the alpha-hemolytic lane?",
    },
    {
      id: "mb3-t42",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Because Streptococcus pneumoniae and Viridans Streptococcus mitis share over ninety nine percent identical ribosomal protein spectra! MALDI-TOF can misidentify harmless oral Streptococcus mitis as Streptococcus pneumoniae with a high confidence score, or vice versa!",
    },
    {
      id: "mb3-t43",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Exact bullseye! Under twenty twenty six Canadian standards, NEVER release Streptococcus pneumoniae from MALDI-TOF alone: ALWAYS confirm every suspected isolate with Optochin susceptibility and or Bile Solubility! And per Microbiology one hundred question sixty seven, never ignore alpha-hemolytic colonies in quality sputum as normal flora without performing Optochin or bile solubility first.",
    },
    {
      id: "mb3-t44",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Now hit me with the Microbiology one hundred question seventy one susceptibility trap when confirmed Streptococcus pneumoniae grows from a cerebrospinal fluid meningitis sample!",
    },
    {
      id: "mb3-t45",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Pneumococcal penicillin resistance comes from altered penicillin-binding proteins, NOT beta-lactamase, so beta-lactamase testing is worthless! For non-meningeal isolates, a ONE microgram oxacillin screen disk at twenty millimeters or greater predicts penicillin susceptibility, while nineteen millimeters or less needs an M I C. For ANY invasive C S F or blood isolate, C L S I M one hundred mandates an immediate direct quantitative M I C by E-test or broth microdilution for penicillin and ceftriaxone using much stricter meningitis breakpoints, because beta-lactams cross the blood-brain barrier poorly and empiric meningitis relies on vancomycin plus ceftriaxone!",
    },
    {
      id: "mb3-t46",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Direct penicillin and ceftriaxone M I C for C S F pneumococcus, never beta-lactamase or ten microgram oxacillin! Now contrast that with Optochin-resistant, bile-insoluble Viridans streptococci in multiple blood cultures.",
    },
    {
      id: "mb3-t47",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "In throat swabs, Viridans species like Streptococcus mitis, sanguinis, mutans, and salivarius are normal oral flora, though Streptococcus mutans drives dental caries. In multiple blood bottles after dental work, however, Viridans streptococci are the number one cause of subacute bacterial endocarditis because they secrete sticky dextran that glues them onto damaged heart valves! Sterile-site Viridans blood isolates also need a penicillin M I C and synergistic penicillin plus gentamicin.",
    },
    {
      id: "mb3-t48",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Dextran glue on heart valves and penicillin M I C for blood isolates! Now let us finish our highway in the non-hemolytic Bile Esculin lane with Enterococcus, V R E, Streptococcus gallolyticus, and vancomycin-resistant imposters!",
    },

    // ==================== CHAPTER 4 (12 turns) ====================
    {
      id: "mb3-t49",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Picture Enterococcus species as Tough Salt-Swimming Survivors! Enterococcus faecalis and Enterococcus faecium thrive in harsh conditions that kill ordinary streptococci: they grow at ten and forty five degrees Celsius, hydrolyze esculin in forty percent bile to turn a Bile Esculin slant jet black, swim happily in six point five percent sodium chloride salt broth, and test BOTH P Y R positive and L A P positive!",
    },
    {
      id: "mb3-t50",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Bile Esculin positive, six point five percent sodium chloride positive, P Y R positive, and L A P positive! Contrast Enterococcus right away with Group D Streptococcus gallolyticus, formerly Streptococcus bovis!",
    },
    {
      id: "mb3-t51",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Big twenty twenty six taxonomy and clinical update! Streptococcus gallolyticus subspecies gallolyticus, formerly Streptococcus bovis biotype one, is Bile Esculin positive just like Enterococcus, BUT it sinks in salt: six point five percent sodium chloride NEGATIVE, P Y R NEGATIVE, and usually penicillin-susceptible! Crucially, isolating Streptococcus gallolyticus from blood or endocarditis strongly flags occult colorectal cancer, prompting urgent colonoscopy!",
    },
    {
      id: "mb3-t52",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Enterococcus equals salt positive and P Y R positive; Streptococcus gallolyticus equals salt negative, P Y R negative, colon cancer alert! Now break down V R E genetics and the Microbiology one hundred rectal screen trap!",
    },
    {
      id: "mb3-t53",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Enterococci are intrinsically resistant to cephalosporins, clindamycin, S X T, and low-level aminoglycosides, so invasive endocarditis isolates require high-level gentamicin and streptomycin synergy screening to confirm ampicillin plus aminoglycoside bactericidal killing. Acquired plasmid V R E, usually Enterococcus faecium, carries van A causing high-level vancomycin and teicoplanin resistance, or van B causing vancomycin resistance with teicoplanin susceptibility, triggering strict Canadian I P A C contact precautions! By contrast, intrinsic chromosomal van C in motile Enterococcus gallinarum and yellow Enterococcus casseliflavus does NOT trigger V R E outbreak isolation. And on rectal screens growing black colonies on Bile Esculin Azide with six micrograms per milliliter vancomycin, Microbiology one hundred question sixty six asks your FIRST step: perform a GRAM STAIN before catalase, P Y R, L A P, motility, and vancomycin confirmation!",
    },
    {
      id: "mb3-t54",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Gram stain first on black V R E screen colonies! And quickly differentiate vitamin-starved streptococci and naturally vancomycin-resistant cocci imposters before our rapid-fire quiz.",
    },
    {
      id: "mb3-t55",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Nutritionally Variant Streptococci, Abiotrophia defectiva and Granulicatella, cause culture-negative endocarditis and require pyridoxal active vitamin B six, growing as tiny Gram-positive satellites hugging a beta-hemolytic Staphylococcus aureus streak! Meanwhile, two naturally vancomycin-resistant V R E look-alikes are BOTH P Y R negative: Leuconostoc forms chains, makes gas from glucose, and is L A P NEGATIVE, while Pediococcus forms tetrads and is L A P positive. Aerococcus urinae causes elderly U T Is in clusters as L A P positive and P Y R negative, while Aerococcus viridans is L A P negative and P Y R positive. Ready for five rapid-fire questions, Sam?",
    },
    {
      id: "mb3-t56",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Ready, Maya! Hit me with five rapid-fire Gram-positive cocci CAMLPR traps, no backtracking!",
    },
    {
      id: "mb3-t57",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Question One: An endocarditis blood isolate grows catalase-positive clusters, slide coagulase POSITIVE, P Y R positive, O D C positive, yet tube coagulase NEGATIVE at four and twenty four hours. Name it and its cefoxitin breakpoint group! Question Two: Staphylococcus aureus shows a sixteen millimeter thirty microgram cefoxitin zone plus a flat D-edge on a twenty two millimeter clindamycin zone next to resistant erythromycin. Report both!",
    },
    {
      id: "mb3-t58",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Question One: Staphylococcus lugdunensis, following strict Staphylococcus aureus cefoxitin and oxacillin breakpoints! Question Two: Sixteen millimeters on cefoxitin is M R S A, resistant to all beta-lactams except ceftaroline with Canadian I P A C contact isolation, AND override clindamycin to RESISTANT due to positive D-zone erm inducible resistance!",
    },
    {
      id: "mb3-t59",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Two for two! Question Three: Under Canadian S O G C guidelines, when do we screen for Group B Strep, what enrichment broth is used, and what two tests confirm Streptococcus agalactiae? Question Four: MALDI-TOF calls alpha-hemolytic cocci Streptococcus pneumoniae, yet Optochin is six millimeters and bile solubility is negative. What happened, and what penicillin test is mandatory for true C S F pneumococcus? Question Five: Blood grows catalase-negative, Bile Esculin positive, six point five percent salt NEGATIVE, P Y R NEGATIVE cocci. Name the modern species and clinical alert!",
    },
    {
      id: "mb3-t60",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Question Three: Screen at thirty five to thirty seven weeks gestation by vaginorectal swab in L I M or Carrot broth, confirming G B S via arrowhead C A M P positive and purple Hippurate positive! Question Four: Classic twenty twenty six MALDI-TOF trap where Streptococcus mitis mimics pneumococcus, so Optochin resistance overrides to Viridans strep; true C S F pneumococcus mandates direct penicillin and ceftriaxone M I C testing! Question Five: Modern Streptococcus gallolyticus, flagging urgent colonoscopy for occult colon cancer! Five for five, Maya! Next up, hit both interactive Gram-positive cocci decision trees and the fifteen-question mastery quiz to lock every pathway into exam memory!",
    },
  ],
  analogies: [
    {
      id: "mb3-a1",
      title: "Bubble-Security Checkpoint, Coagulase Handshake & MRSA Armored Lock-Changer",
      metaphorTitle: "Staphylococcus ID, S. lugdunensis, MRSA Cefoxitin & D-Zone Trapdoor",
      everydayParallel:
        "Picture entering an airport terminal through a Bubble-Security Checkpoint (3% H₂O₂ catalase)—just don't accidentally swipe red sheep blood agar onto the scanner or RBCs trigger fake alarms! Past security, S. aureus proves itself with both a quick bound Handshake (slide coagulase) and a sealed Secret Broth Clot (tube coagulase), while sneaky S. lugdunensis fakes the handshake yet fails the broth clot. MRSA is an Armored Lock-Changer (mecA → PBP2a) that swaps every beta-lactam keyhole at once, while the D-zone test exposes a Hidden Trapdoor (erm gene) that snaps clindamycin shut whenever erythromycin flips the switch.",
      labReality:
        "Catalase (3% H₂O₂) separates Staphylococcus/Micrococcus (+) from Streptococcus/Enterococcus (−); always pick blood-free colony tops to avoid sheep RBC pseudocatalase. Confirm all negative slide coagulase tests (10–15% of S. aureus lack clumping factor) with tube coagulase in rabbit EDTA plasma read at 4h and 24h (avoid citrate plasma). Differentiate S. lugdunensis (slide+/tube−/PYR+/ODC+), screen mecA MRSA with the 30 µg cefoxitin surrogate disk (≤21 mm R for S. aureus & S. lugdunensis), check erythromycin-R/clindamycin-S isolates via the D-zone test (15–26 mm spacing), and separate urinary S. saprophyticus (Novobiocin 5 µg R ≤15 mm) from S. epidermidis (Novobiocin S ≥16 mm).",
      svgType: "gp-cocci-tree",
      keyTakeaways: [
        "NEVER scoop sheep blood agar during the 3% H₂O₂ catalase test (mammalian RBC catalase causes false-positive bubbles); distinguish Staph (Modified Oxidase−, Bacitracin R, Furazolidone S) from Micrococcus (yellow tetrads, Modified Oxidase+, Bacitracin S, Furazolidone R).",
        "Confirm EVERY negative slide coagulase with tube coagulase in rabbit EDTA plasma (read at 4h before fibrinolysin lysis AND at 24h); S. lugdunensis is Slide+, PYR+, ODC+, yet Tube Coagulase− and causes destructive native-valve endocarditis.",
        "MRSA (mecA → PBP2a) resists virtually all beta-lactams (except ceftaroline); CLSI M100 uses the 30 µg cefoxitin disk (≤21 mm = R for S. aureus & S. lugdunensis) or PBP2a latex / mecA PCR, and triggers Canadian IPAC contact precautions.",
        "Positive D-zone (flat clindamycin edge facing erythromycin, erm / iMLS_B) = report Clindamycin RESISTANT! Novobiocin 5 µg separates urinary S. saprophyticus (≤15 mm R) from catheter-biofilm S. epidermidis (≥16 mm S).",
      ],
      canadaUpdate2026: {
        title: "CLSI M100 Cefoxitin 30 µg MRSA Surrogate, S. lugdunensis Breakpoints & D-Zone Rule",
        legacyNote:
          "Older MI905/NCCLS texts referenced methicillin or oxacillin disk diffusion for MRSA and treated all coagulase-negative staphylococci under identical susceptibility breakpoints.",
        modernRule:
          "CLSI M100 mandates the 30 µg cefoxitin disk (superior mecA inducer: ≤21 mm R for S. aureus AND S. lugdunensis; ≤24 mm R for other CoNS), PBP2a latex, or mecA PCR—plus mandatory D-zone testing on all Erythromycin-R / Clindamycin-S staphylococci and β-hemolytic streptococci.",
      },
      sourceCitation:
        "Michener MI905 Module 3 Unit 1 & Unit 4 (2023); CLSI M100 Antimicrobial Susceptibility Standards; CAMLPR DACUM PT-6, EI-5, RC-7.",
    },
    {
      id: "mb3-a2",
      title: "Traffic-Light Hemolysis & The Identical-Twin Airport Scanner",
      metaphorTitle: "GAS vs. Perinatal GBS & S. pneumoniae MALDI-TOF MisID Alert",
      everydayParallel:
        "On the catalase-negative Streptococci highway, sheep blood agar acts like a Traffic Light read with transmitted light: complete clear beta-lysis sorts pyogenic heavyweights Group A (S. pyogenes) and perinatal Group B (S. agalactiae), while green alpha-lysis separates encapsulated S. pneumoniae from everyday oral Viridans strep. Think of MALDI-TOF MS as an ultra-fast facial-recognition airport scanner—brilliant for 99% of travelers, except S. pneumoniae and S. mitis are identical twins that fool the scanner, requiring an old-school fingerprint check (Optochin P-disk and Bile Solubility) every single time!",
      labReality:
        "Group A Strep (S. pyogenes) is large-colony β-hemolytic, PYR+, Bacitracin (0.04 U) S, SXT-R, universally penicillin-S (use Mueller-Hinton + 5% sheep blood for pen-allergic D-zone AST), and causes post-strep rheumatic fever & acute glomerulonephritis. Group B Strep (S. agalactiae) shows narrow β-hemolysis, CAMP+ arrowhead, Hippurate+, Bacitracin R, PYR−; Canadian SOGC screens all pregnant patients at 35–37 weeks via vaginorectal swab into selective LIM or Carrot broth. Alpha-hemolytic S. pneumoniae (lancet diplococci, Optochin S ≥14 mm, Bile Soluble+) requires direct penicillin & ceftriaxone MICs on invasive CSF/blood isolates and MUST be confirmed phenotypically whenever MALDI-TOF calls S. pneumoniae.",
      svgType: "gp-cocci-tree",
      keyTakeaways: [
        "Stabbing SBA / anaerobic incubation enhances β-hemolysis from oxygen-labile Streptolysin O (immunogenic → ASO titer), while surface aerobic β-hemolysis comes from oxygen-stable Streptolysin S.",
        "GAS (S. pyogenes): Large β-hemolytic, PYR+, Bacitracin S, SXT-R, CAMP−; universally Penicillin-S; AST requires Mueller-Hinton agar with 5% sheep blood (Micro 100 Q59).",
        "GBS (S. agalactiae): Narrow β-hemolysis (rarely γ), CAMP+ arrowhead (vs. Listeria Catalase+ GPB square block), Hippurate+, Bacitracin R, PYR−; Canadian SOGC 35–37 wk vaginorectal LIM/Carrot broth screening + intrapartum IV penicillin.",
        "S. pneumoniae: Lancet diplococci, Optochin S (≥14 mm), Bile Solubility+ (10% Na deoxycholate); invasive CSF/blood MUST get penicillin & ceftriaxone MIC (E-test/BMD)—1 µg oxacillin screen (≥20 mm S) is ONLY for non-meningeal isolates!",
      ],
      canadaUpdate2026: {
        title: "2026 MALDI-TOF S. pneumoniae / S. mitis Confirmation & SOGC Perinatal GBS Screening",
        legacyNote:
          "Pre-MALDI textbooks relied solely on morphology/Optochin, while newer automated workflows risk blindly releasing high-score MALDI-TOF S. pneumoniae calls or direct-plating GBS swabs without enrichment broth.",
        modernRule:
          "ALWAYS confirm MALDI-TOF S. pneumoniae identifications with Optochin (≥14 mm) and/or Bile Solubility to prevent lethal S. mitis misIDs; ALWAYS inoculate 35–37 week Canadian SOGC GBS vaginorectal swabs into selective enrichment broth (LIM or Carrot broth) before subculture/NAAT.",
      },
      sourceCitation:
        "Michener MI905 Module 3 Unit 2 (2023); SOGC Canadian Perinatal GBS Guidelines; CLSI M100; Microbiology 100 Q59, Q67, Q71; CAMLPR DACUM PT-5, PT-10, EI-5, EI-6.",
    },
    {
      id: "mb3-a3",
      title: "Tough Salt-Swimming Survivors, Colon-Flagged Cousins & Vancomycin Imposters",
      metaphorTitle: "Enterococcus (VRE), S. gallolyticus, NVS & Leuconostoc/Pediococcus",
      everydayParallel:
        "Imagine two swimmers diving into an icy, ultra-salty Bile Esculin ocean: Enterococcus is an amphibious endurance athlete that thrives in 40% bile AND 6.5% hypertonic salt broth (plus PYR+ and LAP+), while its look-alike cousin Streptococcus gallolyticus (formerly S. bovis) passes the bile checkpoint but immediately sinks in 6.5% salt—and waves a red colonoscopy flag warning of occult colon cancer! Meanwhile, on VRE vancomycin screening plates, Leuconostoc and Pediococcus wear fake vancomycin-resistant disguises, and vitamin-B6-starved Abiotrophia/Granulicatella cling to S. aureus lifeboats just to survive.",
      labReality:
        "Enterococcus (E. faecalis, E. faecium) is Catalase−, Bile Esculin+, 6.5% NaCl+, PYR+, and LAP+, with intrinsic resistance to cephalosporins, clindamycin, SXT, and low-level aminoglycosides. Acquired plasmid-borne VRE (vanA high-level vanco/teicoplanin R; vanB vanco R/teicoplanin S) triggers strict Canadian IPAC contact precautions, unlike intrinsic low-level chromosomal vanC in motile E. gallinarum/E. casseliflavus. On VRE rectal screening plates (Bile Esculin Azide + 6 µg/mL vancomycin), ALWAYS Gram stain black colonies first, then confirm Cat−/PYR+/LAP+ to exclude intrinsically vancomycin-R Leuconostoc (LAP−/PYR−/gas+) and Pediococcus (LAP+/PYR− tetrads). Group D S. gallolyticus is Bile Esculin+, 6.5% NaCl−, PYR−, Pen-S, and strongly associated with colorectal carcinoma.",
      svgType: "gp-cocci-tree",
      keyTakeaways: [
        "Enterococcus = Bile Esculin+, 6.5% NaCl+, PYR+, LAP+; Group D S. gallolyticus (formerly S. bovis biotype I) = Bile Esculin+, 6.5% NaCl−, PYR−, Penicillin-S → bacteremia/endocarditis triggers colon cancer colonoscopy workup!",
        "VRE Genetics & IPAC: Acquired vanA (Van R / Teico R) and vanB (Van R / Teico S) in E. faecium/E. faecalis mandate strict Canadian IPAC contact isolation; intrinsic low-level vanC in motile E. gallinarum / yellow E. casseliflavus does NOT.",
        "Microbiology 100 Q66: Black colonies on VRE screen (Bile Esculin Azide + 6 µg/mL vancomycin) → GRAM STAIN FIRST to verify GP cocci before automated ID/AST, PYR/LAP, and vanA/vanB confirmation!",
        "Nutritionally Variant Strep (Abiotrophia defectiva / Granulicatella) require pyridoxal (Vitamin B6) and satellite around S. aureus (endocarditis); intrinsically vancomycin-R VRE mimics = Leuconostoc (LAP−, PYR−, gas+) and Pediococcus (LAP+, PYR−, tetrads).",
      ],
      canadaUpdate2026: {
        title: "Modern S. gallolyticus Taxonomy & Canadian IPAC VRE (vanA/vanB vs. vanC) Policy",
        legacyNote:
          "Older MI905 & CSMLS recalls refer exclusively to 'Streptococcus bovis' and sometimes conflated all vancomycin-resistant Gram-positive cocci on BBEAV plates as outbreak VRE.",
        modernRule:
          "Report modern nomenclature Streptococcus gallolyticus subsp. gallolyticus (linking bacteremia to GI malignancy), Gram stain every black BBEAV VRE-screen colony first, rule out intrinsically vancomycin-R Leuconostoc/Pediococcus and intrinsic vanC motile enterococci, and report confirmed vanA/vanB VRE immediately to Canadian IPAC.",
      },
      sourceCitation:
        "Michener MI905 Module 3 Units 2 & 4 (2023); PHAC / PIDAC Canadian VRE IPAC Standards; Microbiology 100 Q60, Q66, Q72; CAMLPR DACUM PT-6, EI-2, RC-3, RC-7.",
    },
  ],
  decisionTrees: [
    {
      id: "mb3-tree-1",
      title: "Catalase-Positive GP Cocci (Staphylococcus) & MRSA / D-Zone Workup Tree",
      subtitle:
        "Step-by-step Canadian bench algorithm from 3% H₂O₂ catalase and slide/tube coagulase traps (S. lugdunensis) through CLSI M100 cefoxitin MRSA, D-zone clindamycin, and CoNS Novobiocin ID.",
      dacumCodes: ["PT-5", "PT-6", "EI-1", "EI-5", "EI-6", "RC-7"],
      startNodeId: "start",
      nodes: {
        start: {
          id: "start",
          prompt:
            "A clinical wound, blood, or urine plate grows white-to-golden colonies showing Gram-positive cocci in grape-like clusters. How do you perform the initial Bubble-Security Checkpoint (Catalase 3% H₂O₂) and genus rule-out?",
          analogyHint:
            "NEVER scoop sheep blood agar (RBC pseudocatalase!) and rule out bright-yellow strict-aerobe Micrococcus tetrads (Modified Oxidase+, Bacitracin S).",
          options: [
            {
              label:
                "Pick ONLY the top of an isolated colony without touching sheep blood agar → vigorous bubbles (Catalase+); confirm facultative anaerobe / Modified Oxidase− / Bacitracin R (Staphylococcus).",
              nextId: "coagulase-step",
              isBestPractice: true,
              feedback:
                "Clean blood-free catalase! Confirmed genus Staphylococcus (Modified Oxidase−, glucose fermenter, Furazolidone S, Bacitracin 0.04 U R). Proceed to coagulase.",
            },
            {
              label:
                "Scoop a chunk of sheep blood agar together with the colony directly into 3% H₂O₂ to make sure you grab enough bacteria.",
              nextId: "start",
              isBestPractice: false,
              feedback:
                "CLASSIC EXAM TRAP! Sheep red blood cells contain endogenous mammalian catalase and produce false-positive bubbles even with a Catalase-negative Streptococcus! Always skim blood-free colony tops.",
            },
            {
              label:
                "Colony is bright lemon-yellow, strict aerobe, Gram stain shows large tetrads, Modified Oxidase+, Bacitracin (0.04 U) Susceptible, and Furazolidone Resistant—call it S. aureus.",
              nextId: "start",
              isBestPractice: false,
              feedback:
                "Stop—that is Micrococcus luteus (skin commensal), NOT Staphylococcus! Micrococcus = strict aerobe, yellow tetrads, Modified Oxidase+, Bacitracin S, Furazolidone R. Select the true Staphylococcus pathway.",
            },
          ],
        },
        "coagulase-step": {
          id: "coagulase-step",
          prompt:
            "You confirmed Catalase-positive Staphylococcus. Next you run Slide Coagulase (bound clumping factor) and Tube Coagulase (free coagulase in rabbit EDTA plasma read at 4h & 24h). Which pattern matches your isolate?",
          analogyHint:
            "Remember the Handshake vs. Secret Broth Clot: 10–15% of S. aureus are slide-negative (MUST tube confirm!), while S. lugdunensis fakes a slide+ handshake yet is Tube− & PYR+!",
          options: [
            {
              label:
                "Tube Coagulase POSITIVE (clot in rabbit EDTA plasma at 4h or 24h) → Staphylococcus aureus; proceed to CLSI M100 MRSA & D-zone AST.",
              nextId: "mrsa-dzone-step",
              isBestPractice: true,
              feedback:
                "Definitive Staphylococcus aureus! Remember many MRSA colonies are grey and non-hemolytic—never rely on golden pigment alone.",
            },
            {
              label:
                "Blood culture from native-valve endocarditis: Slide Coagulase POSITIVE (rapid clumping!), PYR+, ODC+, YET Tube Coagulase NEGATIVE at both 4h and 24h.",
              nextId: "terminal-lugdunensis",
              isBestPractice: true,
              feedback:
                "Critical catch! You spotted Staphylococcus lugdunensis—the CoNS pathogen that behaves like S. aureus clinically and uses S. aureus cefoxitin breakpoints!",
            },
            {
              label:
                "Slide Coagulase NEGATIVE AND Tube Coagulase NEGATIVE (verified at both 4h and 24h) → Coagulase-Negative Staphylococcus (CoNS); check Novobiocin 5 µg.",
              nextId: "cons-novobiocin-step",
              isBestPractice: true,
              feedback:
                "Properly confirmed CoNS! Proceed to Novobiocin 5 µg disk differentiation based on clinical site.",
            },
            {
              label:
                "Slide Coagulase is NEGATIVE, so immediately finalize as CoNS without running a Tube Coagulase (or run Tube Coagulase in citrated plasma).",
              nextId: "coagulase-step",
              isBestPractice: false,
              feedback:
                "DOUBLE TRAP! 10–15% of true S. aureus (especially MRSA) lack clumping factor and MUST be confirmed by Tube Coagulase in rabbit EDTA plasma (citrate plasma causes false clots via citrate-utilizing bacteria!).",
            },
          ],
        },
        "mrsa-dzone-step": {
          id: "mrsa-dzone-step",
          prompt:
            "Your confirmed S. aureus is set up on Mueller-Hinton agar per CLSI M100 with a 30 µg Cefoxitin surrogate disk plus Erythromycin (15 µg) and Clindamycin (2 µg) placed 15–26 mm apart. Interpret the zones:",
          analogyHint:
            "Armored Lock-Changer (Cefoxitin ≤21 mm = mecA MRSA) + Hidden Trapdoor (flat D-edge on Clindamycin facing Erythromycin = report Clindamycin RESISTANT!).",
          options: [
            {
              label:
                "Cefoxitin 30 µg = 16 mm (≤21 mm) AND Erythromycin Resistant with flat 'D-shaped' flattening of the 22 mm Clindamycin zone facing Erythromycin.",
              nextId: "terminal-mrsa-dzone",
              isBestPractice: true,
              feedback:
                "Deadly duo detected: MRSA (mecA / PBP2a) PLUS inducible clindamycin resistance (erm / iMLS_B)!",
            },
            {
              label:
                "Cefoxitin 30 µg = 26 mm (≥22 mm), Erythromycin Susceptible, Clindamycin Susceptible (circular round zone, no D-flattening).",
              nextId: "terminal-mssa",
              isBestPractice: true,
              feedback:
                "Clean MSSA (mecA negative) with no inducible clindamycin resistance!",
            },
            {
              label:
                "Cefoxitin = 16 mm and flat D-edge on the 22 mm Clindamycin zone → report Cefazolin Susceptible and Clindamycin Susceptible (because 22 mm meets the standard S breakpoint).",
              nextId: "mrsa-dzone-step",
              isBestPractice: false,
              feedback:
                "DANGEROUS REPORTING ERROR! Cefoxitin ≤21 mm predicts mecA MRSA (resistant to cefazolin and all beta-lactams except ceftaroline!), AND any D-zone flattening overrides the numeric diameter—you MUST report Clindamycin RESISTANT!",
            },
          ],
        },
        "cons-novobiocin-step": {
          id: "cons-novobiocin-step",
          prompt:
            "Tube-confirmed Coagulase-Negative Staphylococcus (CoNS) requires clinical-site differentiation using a 5 µg Novobiocin disk. Which clinical scenario & zone matches?",
          analogyHint:
            "Young-Woman UTI Shield: S. saprophyticus resists Novobiocin (≤15 mm), while catheter-biofilm S. epidermidis is Susceptible (≥16 mm).",
          options: [
            {
              label:
                "Young sexually active female outpatient midstream urine (≥100 × 10⁶ CFU/L): Novobiocin 5 µg zone = 8 mm (≤15 mm, RESISTANT).",
              nextId: "terminal-saprophyticus",
              isBestPractice: true,
              feedback:
                "Textbook Novobiocin-resistant Staphylococcus saprophyticus UTI!",
            },
            {
              label:
                "ICU central venous catheter patient with 2/2 positive blood culture sets: Novobiocin 5 µg zone = 22 mm (≥16 mm, SUSCEPTIBLE).",
              nextId: "terminal-epidermidis",
              isBestPractice: true,
              feedback:
                "True device-associated Staphylococcus epidermidis bacteremia (confirmed across multiple sets, not a single-bottle skin contaminant).",
            },
          ],
        },
        "terminal-mrsa-dzone": {
          id: "terminal-mrsa-dzone",
          prompt: "MRSA + Positive D-Zone reporting and Canadian IPAC workflow complete.",
          isTerminal: true,
          outcomeTitle: "MRSA (mecA / PBP2a) + Inducible Clindamycin Resistance (D-Zone Positive)",
          outcomeAction:
            "Report Methicillin-Resistant Staphylococcus aureus (MRSA): resistant to all penicillins, beta-lactam/beta-lactamase inhibitor combinations, cephalosporins (including cefazolin/ceftriaxone), and carbapenems (only 5th-generation ceftaroline retains activity). Override the 22 mm clindamycin zone and report Clindamycin RESISTANT due to positive D-zone (erm-mediated iMLS_B inducible resistance). Release vancomycin/daptomycin/linezolid/TMP-SMX or doxycycline per hospital cascade and immediately notify Canadian IPAC for Contact Precautions.",
          canadaRule:
            "CLSI M100 & Canadian IPAC Standards: Cefoxitin 30 µg ≤21 mm predicts mecA MRSA (confirmable by PBP2a latex / PCR); D-zone flattening mandates reporting Clindamycin RESISTANT.",
        },
        "terminal-mssa": {
          id: "terminal-mssa",
          prompt: "MSSA reporting workflow complete.",
          isTerminal: true,
          outcomeTitle: "Methicillin-Susceptible Staphylococcus aureus (MSSA)",
          outcomeAction:
            "Cefoxitin 30 µg ≥22 mm excludes mecA/PBP2a resistance. Report MSSA susceptible to anti-staphylococcal beta-lactams (cloxacillin, cefazolin—the preferred first-line drugs over vancomycin for MSSA bacteremia!). Still check penicillin/beta-lactamase (>90% of Canadian S. aureus produce penicillinase and are penicillin-resistant even when MSSA). Clindamycin is safely reported susceptible with no D-zone flattening.",
          canadaRule:
            "CLSI M100 & MI905 Unit 1: Cefoxitin 30 µg ≥22 mm confirms MSSA; cloxacillin/cefazolin outperform vancomycin for MSSA invasive disease.",
        },
        "terminal-lugdunensis": {
          id: "terminal-lugdunensis",
          prompt: "Staphylococcus lugdunensis identification and breakpoint workflow complete.",
          isTerminal: true,
          outcomeTitle: "Staphylococcus lugdunensis — High-Virulence CoNS (S. aureus Breakpoints!)",
          outcomeAction:
            "Identify definitively as Staphylococcus lugdunensis (Slide Coagulase+ via bound clumping factor, PYR+, ODC+, Tube Coagulase−, or MALDI-TOF). Do NOT dismiss as a skin contaminant in blood/sterile sites—S. lugdunensis causes rapid, destructive native-valve endocarditis mimicking S. aureus! Apply strict CLSI M100 S. aureus cefoxitin breakpoints (≤21 mm = mecA Resistant, ≥22 mm = Susceptible) rather than other-CoNS breakpoints (≤24 mm R).",
          canadaRule:
            "CLSI M100 & CAMLPR EI-1/EI-5: S. lugdunensis is Slide+/Tube−/PYR+/ODC+ and uses S. aureus cefoxitin (≤21 mm R) & oxacillin MIC (≤2 µg/mL S / ≥4 µg/mL R) breakpoints.",
        },
        "terminal-saprophyticus": {
          id: "terminal-saprophyticus",
          prompt: "Urinary Staphylococcus saprophyticus workflow complete.",
          isTerminal: true,
          outcomeTitle: "Staphylococcus saprophyticus (Novobiocin Resistant ≤15 mm — UTI Pathogen)",
          outcomeAction:
            "Report Staphylococcus saprophyticus (2nd most common cause of uncomplicated community-acquired UTI in young sexually active females after E. coli). Remember Canadian SI urine reporting (≥10⁸ CFU/L = ≥100 × 10⁶ CFU/L; lower counts ≥10⁷ CFU/L may still be significant in symptomatic young females). Note: Novobiocin testing is reserved for CoNS from urine isolates.",
          canadaRule:
            "Michener MI905 Module 3 Unit 1 & Unit 4: Novobiocin 5 µg disk ≤15 mm (Resistant) presumptively identifies urinary CoNS as S. saprophyticus.",
        },
        "terminal-epidermidis": {
          id: "terminal-epidermidis",
          prompt: "Device-associated Staphylococcus epidermidis workflow complete.",
          isTerminal: true,
          outcomeTitle: "Staphylococcus epidermidis (Novobiocin Susceptible ≥16 mm — Biofilm/Line Pathogen)",
          outcomeAction:
            "Report Staphylococcus epidermidis (Novobiocin S ≥16 mm, PYR−). While a single positive blood bottle often represents skin-prep contamination, recovery from 2/2 blood culture sets in a patient with an indwelling central line, prosthetic valve, prosthetic joint, or CSF shunt signifies true biofilm/slime-mediated infection. Apply CLSI M100 other-CoNS cefoxitin breakpoint (≤24 mm = mecA Resistant / MRSE; ≥25 mm = Susceptible).",
          canadaRule:
            "Michener MI905 Module 3 Unit 1 & CLSI M100: S. epidermidis is Novobiocin S (≥16 mm), adheres to prosthetic devices via slime/biofilm, and uses CoNS cefoxitin ≤24 mm R.",
        },
      },
    },
    {
      id: "mb3-tree-2",
      title: "Catalase-Negative GP Cocci (Streptococcus & Enterococcus) Hemolysis Decision Tree",
      subtitle:
        "Interactive Canadian bench highway sorting β-hemolytic GAS & SOGC perinatal GBS, α-hemolytic S. pneumoniae (2026 MALDI-TOF alert & CSF MIC) vs. Viridans, and Bile Esculin+ Enterococcus (VRE) vs. S. gallolyticus.",
      dacumCodes: ["PT-5", "PT-6", "PT-10", "EI-1", "EI-5", "EI-6", "RC-3", "RC-7"],
      startNodeId: "start",
      nodes: {
        start: {
          id: "start",
          prompt:
            "Your Gram-positive cocci in pairs and chains tested Catalase-NEGATIVE (3% H₂O₂ from a blood-free colony top). Inspect hemolysis on 5% Sheep Blood Agar with transmitted light (or VRE Bile Esculin Azide screen):",
          analogyHint:
            "Follow Traffic-Light Hemolysis (β clear → GAS/GBS; α green → S. pneumo/Viridans) and Salt-Swimming Survivors (Bile Esculin+ → 6.5% NaCl+/PYR+ Enterococcus vs. NaCl−/PYR− S. gallolyticus).",
          options: [
            {
              label:
                "Beta-Hemolytic (complete clear transparent zone around colonies on 5% SBA, or SOGC 35–37 wk GBS LIM/Carrot broth subculture).",
              nextId: "beta-step",
              isBestPractice: true,
              feedback:
                "Entering the β-hemolytic lane! Differentiate Group A (S. pyogenes) vs. Group B (S. agalactiae) next.",
            },
            {
              label:
                "Alpha-Hemolytic (greenish opaque partial hemolysis on 5% SBA from sputum, blood, or CSF—even if MALDI-TOF already called S. pneumoniae!).",
              nextId: "alpha-step",
              isBestPractice: true,
              feedback:
                "Entering the α-hemolytic lane! Always run Optochin (5 µg P-disk) and/or Bile Solubility before trusting MALDI-TOF!",
            },
            {
              label:
                "Gamma/Non-Hemolytic (or α/γ) Bile Esculin POSITIVE (black slant) + 6.5% NaCl POSITIVE + PYR POSITIVE + LAP POSITIVE (confirmed GPC on Gram stain).",
              nextId: "terminal-enterococcus-vre",
              isBestPractice: true,
              feedback:
                "Tough Salt-Swimming Survivor confirmed: Enterococcus! Verify vanA/vanB VRE vs. intrinsic vanC next.",
            },
            {
              label:
                "Gamma/Non-Hemolytic (or α) Bile Esculin POSITIVE (black slant) + 6.5% NaCl NEGATIVE + PYR NEGATIVE (blood culture isolate).",
              nextId: "terminal-gallolyticus",
              isBestPractice: true,
              feedback:
                "Group D non-enterococcal streptococcus confirmed: Streptococcus gallolyticus (formerly S. bovis)—triggers an urgent GI clinical alert!",
            },
            {
              label:
                "Black colonies grew on a VRE rectal screen (Bile Esculin Azide + 6 µg/mL vancomycin) → immediately report VRE to IPAC without Gram staining or checking PYR/LAP.",
              nextId: "start",
              isBestPractice: false,
              feedback:
                "MICROBIOLOGY 100 Q66 TRAP! ALWAYS Gram stain black BBEAV colonies first to rule out Gram-negative bacilli/yeasts, AND verify Cat−/PYR+/LAP+ to rule out intrinsically vancomycin-resistant Leuconostoc (LAP−/PYR−) and Pediococcus (LAP+/PYR−)!",
            },
          ],
        },
        "beta-step": {
          id: "beta-step",
          prompt:
            "Your Catalase-negative GP cocci show beta-hemolysis on 5% sheep blood agar. Match the colony size and biochemical/Lancefield signature:",
          analogyHint:
            "GAS = Large β, Bacitracin S, PYR+, SXT-R; GBS = Narrow soft β, CAMP+ arrowhead, Hippurate+, Bacitracin R, PYR−.",
          options: [
            {
              label:
                "Large colony (>0.5 mm), sharp wide β-hemolysis (enhanced in agar stab/anaerobic), PYR POSITIVE, Bacitracin (0.04 U) SUSCEPTIBLE, SXT-R, CAMP−, Lancefield Group A.",
              nextId: "terminal-gas",
              isBestPractice: true,
              feedback:
                "Definitive Group A Streptococcus (Streptococcus pyogenes)!",
            },
            {
              label:
                "Grayish translucent colony with narrow soft β-hemolysis (or rare non-hemolytic), CAMP POSITIVE (arrowhead), Hippurate POSITIVE (purple), Bacitracin R, PYR−, Lancefield Group B.",
              nextId: "terminal-gbs",
              isBestPractice: true,
              feedback:
                "Definitive Group B Streptococcus (Streptococcus agalactiae)!",
            },
            {
              label:
                "Minute (<0.5 mm) β-hemolytic butterscotch-smelling colony that is PYR− and VP+, OR β-hemolytic colony tested ONLY by morphology → report Group A Strep immediately.",
              nextId: "beta-step",
              isBestPractice: false,
              feedback:
                "EXAM TRAP! Minute (<0.5 mm) VP+ colonies belong to the S. anginosus (S. milleri) group (deep abscesses; can cross-react with Group A/C/F/G antisera!), and large-colony Groups C/G are PYR−/SXT-S. Confirm GAS with PYR+ and Lancefield A!",
            },
          ],
        },
        "alpha-step": {
          id: "alpha-step",
          prompt:
            "Your Catalase-negative GP cocci show alpha-hemolysis on 5% SBA (in 5% CO₂). You perform the 5 µg Optochin (P-disk) and 10% Sodium Deoxycholate Bile Solubility tests. What did you observe?",
          analogyHint:
            "Identical-Twin Scanner Alert: MALDI-TOF misIDs S. mitis as S. pneumoniae—ONLY Optochin ≥14 mm and/or Bile Solubility+ confirm true S. pneumoniae!",
          options: [
            {
              label:
                "Lancet-shaped diplococci, mucoid or flat umbilicated colonies, Optochin SUSCEPTIBLE (≥14 mm on 6 mm disk), and Bile Solubility POSITIVE (colonies dissolve / broth clears).",
              nextId: "terminal-pneumo",
              isBestPractice: true,
              feedback:
                "Confirmed Streptococcus pneumoniae! Check the mandatory invasive CSF/blood MIC rule.",
            },
            {
              label:
                "Long chains of cocci, Optochin RESISTANT (<14 mm, e.g., 6 mm), and Bile Insoluble—even though MALDI-TOF initially suggested S. pneumoniae!",
              nextId: "terminal-viridans",
              isBestPractice: true,
              feedback:
                "2026 MALDI-TOF TRAP CAUGHT! Phenotypic Optochin R + Bile Insoluble overrides MALDI-TOF → Viridans Streptococcus (S. mitis group)!",
            },
            {
              label:
                "MALDI-TOF scored 2.3 for S. pneumoniae from CSF → skip Optochin/Bile Solubility and run a nitrocefin beta-lactamase test to report penicillin susceptibility.",
              nextId: "alpha-step",
              isBestPractice: false,
              feedback:
                "DOUBLE CRITICAL ERROR! (1) NEVER skip Optochin/Bile confirmation on MALDI-TOF S. pneumoniae (S. mitis misID risk!). (2) Pneumococcal penicillin resistance is altered PBPs, NOT beta-lactamase—CSF isolates MUST get a penicillin & ceftriaxone MIC!",
            },
          ],
        },
        "terminal-gas": {
          id: "terminal-gas",
          prompt: "Group A Streptococcus (S. pyogenes) reporting & AST complete.",
          isTerminal: true,
          outcomeTitle: "Group A Streptococcus — Streptococcus pyogenes (PYR+, Bacitracin S)",
          outcomeAction:
            "Report Streptococcus pyogenes (Lancefield Group A). Penicillin is the drug of choice—GAS remains universally penicillin-susceptible, so routine β-lactam AST is NOT needed (treating pharyngitis eradicates GAS and prevents acute rheumatic fever and acute glomerulonephritis). For penicillin-allergic patients or invasive sterile-site STSS/necrotizing fasciitis isolates, perform erythromycin & clindamycin AST WITH D-zone testing on Mueller-Hinton agar with 5% sheep blood (Micro 100 Q59).",
          canadaRule:
            "Michener MI905 Unit 2, CLSI M100 & Micro 100 Q59: GAS is PYR+, Bacitracin S, universally Pen-S; AST requires MH + 5% sheep blood with D-zone check.",
        },
        "terminal-gbs": {
          id: "terminal-gbs",
          prompt: "Group B Streptococcus (S. agalactiae) & Canadian SOGC workflow complete.",
          isTerminal: true,
          outcomeTitle: "Group B Streptococcus — Streptococcus agalactiae (CAMP+, Hippurate+)",
          outcomeAction:
            "Report Streptococcus agalactiae (Lancefield Group B; CAMP arrowhead+, Hippurate+, Bacitracin R, PYR−). Per Canadian SOGC guidelines, all pregnant women are screened at 35–37 weeks gestation via vaginal-rectal swab inoculated into selective LIM broth or Carrot broth (never direct SBA alone). Positive mothers (or any GBS bacteriuria during pregnancy) receive intrapartum IV penicillin/ampicillin prophylaxis to prevent early-onset neonatal sepsis/pneumonia (<7 days). If severe penicillin allergy is documented, perform clindamycin AST WITH D-zone check on MH-5% sheep blood.",
          canadaRule:
            "Canadian SOGC Perinatal GBS Guidelines & MI905 Unit 2: Universal 35–37 week vaginorectal swab in LIM/Carrot broth; GBS is universally Pen-S (D-zone clindamycin only if pen-allergic).",
        },
        "terminal-pneumo": {
          id: "terminal-pneumo",
          prompt: "Streptococcus pneumoniae confirmation & invasive MIC workflow complete.",
          isTerminal: true,
          outcomeTitle: "Streptococcus pneumoniae — Confirmed Optochin S (≥14 mm) & Bile Soluble+",
          outcomeAction:
            "Report Streptococcus pneumoniae (lancet diplococci, polysaccharide capsule, non-Lancefield groupable). CRITICAL AST RULE (Micro 100 Q71): For ALL invasive CSF or blood isolates, perform a direct quantitative MIC (E-test or broth microdilution) for penicillin and ceftriaxone using meningeal vs. non-meningeal CLSI M100 breakpoints! (1 µg oxacillin screen ≥20 mm = Pen-S is approved ONLY for non-meningeal isolates; ≤19 mm requires MIC; never use β-lactamase testing!). Call positive CSF/blood findings immediately as STAT critical results.",
          canadaRule:
            "CLSI M100, MI905 Unit 2 & Micro 100 Q71: Always confirm MALDI-TOF S. pneumoniae with Optochin/Bile; CSF/blood isolates require Penicillin & Ceftriaxone MIC (E-test/BMD).",
        },
        "terminal-viridans": {
          id: "terminal-viridans",
          prompt: "Viridans Streptococci & NVS workup complete.",
          isTerminal: true,
          outcomeTitle: "Viridans Group Streptococci (Optochin R, Bile Insoluble — S. mitis MALDI-TOF Save!)",
          outcomeAction:
            "Report Viridans group streptococci (e.g., S. mitis/oralis, S. sanguinis, S. mutans, S. salivarius). In sputum/throat swabs these represent normal oral flora; in multiple blood cultures (especially with prosthetic/damaged valves post-dental procedure), they are the #1 cause of subacute bacterial endocarditis (SBE via dextran adherence) and require quantitative Penicillin MIC testing (never 1 µg oxacillin disk!). Note: If Gram stain from a positive endocarditis blood bottle shows pleomorphic GPC that fail to grow on plain SBA, streak a β-hemolytic S. aureus nurse streak to rescue pyridoxal (Vitamin B6)-dependent Nutritionally Variant Strep (Abiotrophia/Granulicatella)!",
          canadaRule:
            "2026 Canadian MALDI-TOF Confirmation Rule & MI905 Unit 2: Phenotypic Optochin R / Bile Insoluble overrides MALDI-TOF S. pneumoniae misIDs; sterile-site Viridans isolates require Penicillin MIC.",
        },
        "terminal-enterococcus-vre": {
          id: "terminal-enterococcus-vre",
          prompt: "Enterococcus & VRE IPAC surveillance workflow complete.",
          isTerminal: true,
          outcomeTitle: "Enterococcus spp. (Bile Esculin+, 6.5% NaCl+, PYR+, LAP+) — VRE Check",
          outcomeAction:
            "Speciate sterile-site and VRE isolates (E. faecalis vs. E. faecium—most VRE are E. faecium). On VRE rectal screens (Bile Esculin Azide + 6 µg/mL vancomycin), ALWAYS Gram stain black colonies first (Micro 100 Q66), confirm Cat−/PYR+/LAP+, check motility/yellow pigment (to separate intrinsic low-level vanC E. gallinarum/E. casseliflavus from acquired vanA/vanB VRE!), and confirm vancomycin MIC or vanA/vanB PCR. Confirmed vanA (Van R/Teico R) or vanB (Van R/Teico S) VRE mandates immediate Canadian IPAC notification and Contact Precautions. Screen invasive isolates for high-level gentamicin/streptomycin synergy.",
          canadaRule:
            "PHAC/PIDAC Canadian VRE IPAC Policy & Micro 100 Q66: Gram stain black BBEAV colonies first; report acquired vanA/vanB VRE to IPAC (not intrinsic motile vanC or Leuconostoc/Pediococcus).",
        },
        "terminal-gallolyticus": {
          id: "terminal-gallolyticus",
          prompt: "Group D Streptococcus gallolyticus reporting and clinical alert complete.",
          isTerminal: true,
          outcomeTitle: "Streptococcus gallolyticus (Formerly S. bovis Biotype I) — GI Malignancy Alert!",
          outcomeAction:
            "Report Streptococcus gallolyticus subsp. gallolyticus (formerly Streptococcus bovis biotype I): Lancefield Group D, Bile Esculin POSITIVE, 6.5% NaCl NEGATIVE, PYR NEGATIVE, usually Penicillin-susceptible (perform Penicillin MIC on sterile-site/blood isolates; treat SBE with synergistic penicillin + aminoglycoside). Communicate clearly to the clinical team because S. gallolyticus bacteremia or endocarditis carries a strong association with occult colorectal carcinoma and colonic polyps—prompting urgent colonoscopy!",
          canadaRule:
            "2026 Modern Taxonomy & MI905 Unit 2 / CAMLPR RC-3: Report modern name Streptococcus gallolyticus (Bile Esculin+, 6.5% NaCl−, PYR−) to trigger GI malignancy evaluation.",
        },
      },
    },
  ],
  cheatSheet: [
    {
      category: "Catalase (3% H₂O₂) & False-Positive Blood Trap (+ Micrococcus)",
      rule: "Catalase splits 3% H₂O₂ into O₂ bubbles + H₂O, dividing Staphylococcus/Micrococcus (+) from Streptococcus/Enterococcus (−). Always pick the blood-free top of an isolated colony (or from a non-blood plate) using a wooden/plastic stick. Micrococcus = strict aerobe, yellow colonies, large tetrads, Modified Oxidase+, Bacitracin (0.04 U) S, Furazolidone R; Staphylococcus = facultative anaerobe, clusters, Modified Oxidase−, Bacitracin R, Furazolidone S.",
      siValue: "3% H₂O₂ · Staph: Mod Ox− / Bac R / Furaz S | Micro: Mod Ox+ / Bac S",
      examTrap:
        "Scooping even a trace of 5% sheep blood agar transfers mammalian RBC catalase, causing false-positive bubbles with Catalase-negative Streptococci!",
    },
    {
      category: "Coagulase (Slide vs. Tube) & S. lugdunensis Trap",
      rule: "Slide coagulase detects cell-bound clumping factor (fast screen); Tube coagulase detects secreted free coagulase in rabbit EDTA plasma (read at 4h AND 24h; any clot = positive). Confirm ALL slide-negative isolates with Tube Coagulase (~10–15% of S. aureus lack clumping factor). S. lugdunensis is Slide Coagulase+, PYR+, ODC+, yet Tube Coagulase− and causes destructive native-valve endocarditis.",
      siValue: "Rabbit EDTA Plasma (4h & 24h) | S. lugdunensis: Slide+ / Tube− / PYR+ / ODC+",
      examTrap:
        "NEVER use citrated plasma for tube coagulase (Enterococcus/Pseudomonas consume citrate → false clot!), never skip the 4h read (staphylokinase fibrinolysin can lyse clots by 24h), and remember S. aureus is PYR− (Micro 100 Q72) while S. lugdunensis is PYR+!",
    },
    {
      category: "MRSA (mecA / Cefoxitin 30 µg) & D-Zone Inducible Clindamycin (erm)",
      rule: "MRSA carries mecA (or mecC) encoding altered PBP2a, conferring resistance to virtually all β-lactams (except 5th-gen ceftaroline); treat serious infections with vancomycin and trigger Canadian IPAC Contact Precautions. CLSI M100 phenotypic gold standard: 30 µg Cefoxitin disk (≤21 mm = R for S. aureus & S. lugdunensis; ≤24 mm = R for other CoNS), PBP2a latex, or mecA PCR. D-Zone Test: place Erythromycin (15 µg) & Clindamycin (2 µg) disks 15–26 mm apart on MH agar (MH-5% SBA for β-Strep); flat 'D-edge' facing Erythromycin = erm-mediated inducible MLS_B resistance → report Clindamycin RESISTANT!",
      siValue: "Cefoxitin 30 µg: ≤21 mm R (S. aureus / S. lugd) | D-Zone Spacing: 15–26 mm",
      examTrap:
        "Many MRSA colonies are grey and non-hemolytic (NOT golden!). Never report Clindamycin susceptible when D-zone flattening is present—even if the numeric zone diameter is ≥21 mm!",
      is2026Update: true,
    },
    {
      category: "CoNS Differentiation: Novobiocin 5 µg Rule (Urine vs. Catheter)",
      rule: "Apply a 5 µg Novobiocin disk to tube-coagulase-negative staphylococci isolated from urine specimens. S. saprophyticus = Novobiocin RESISTANT (≤15 mm), #2 cause of uncomplicated UTIs in young sexually active females (report in Canadian SI ×10⁶ CFU/L; significant ≥10⁸ CFU/L or lower in symptomatic young women). S. epidermidis = Novobiocin SUSCEPTIBLE (≥16 mm), PYR−, biofilm/slime producer on IV catheters, prosthetic valves/joints, and CSF shunts.",
      siValue: "Novobiocin 5 µg: ≤15 mm R = S. saprophyticus | ≥16 mm S = S. epidermidis",
      examTrap:
        "Only interpret a single positive S. epidermidis blood bottle cautiously as potential skin contamination—true bacteremia typically grows in ≥2 sets from a patient with indwelling hardware!",
    },
    {
      category: "β-Hemolytic Streptococci: Group A vs. Group B & Canadian SOGC Screening",
      rule: "Group A (S. pyogenes): Large β-hemolytic (>0.5 mm), PYR+, Bacitracin (0.04 U) S, SXT-R, CAMP−; causes pharyngitis, scarlet fever, impetigo, erysipelas, necrotizing fasciitis/STSS, rheumatic fever & AGN; universally Pen-S (AST on MH + 5% sheep blood for pen-allergic D-zone). Group B (S. agalactiae): Narrow β-hemolysis (rarely γ), CAMP+ (arrowhead), Hippurate+ (purple), Bacitracin R, PYR−; neonatal early-onset sepsis (<7d) & late-onset meningitis (7d–3m). Canadian SOGC: screen ALL pregnant patients at 35–37 weeks via vaginorectal swab in selective LIM or Carrot broth → intrapartum IV penicillin.",
      siValue: "SOGC GBS Screen: 35–37 wk Vaginorectal Swab → LIM / Carrot Broth",
      examTrap:
        "Do NOT direct-plate SOGC GBS swabs onto SBA alone (misses colonization buried by bowel flora!). Distinguish narrow-β Listeria (Catalase+ GPB, square CAMP block) and minute (<0.5 mm) VP+ S. anginosus (abscesses) from GAS/GBS!",
      is2026Update: true,
    },
    {
      category: "α-Hemolytic Streptococci: S. pneumoniae vs. Viridans + 2026 MALDI-TOF Alert",
      rule: "S. pneumoniae: Lancet-shaped diplococci, polysaccharide capsule (asplenic sepsis risk), mucoid/umbilicated autolyzed colonies, Optochin (5 µg P-disk) Susceptible (≥14 mm in 5% CO₂), Bile Solubility+ (10% Na deoxycholate), non-Lancefield groupable. Invasive CSF/blood isolates MUST get Penicillin & Ceftriaxone MIC (E-test/BMD); 1 µg oxacillin screen (≥20 mm S / ≤19 mm → MIC) is for non-meningeal isolates only. Viridans Strep (S. mitis, S. sanguinis, S. mutans): dextran/SBE, Optochin R (<14 mm), Bile Insoluble.",
      siValue: "Optochin 5 µg: ≥14 mm S | 1 µg Oxacillin (Non-CSF): ≥20 mm S | CSF → MIC!",
      examTrap:
        "2026 MALDI-TOF MIS-ID ALERT: S. mitis frequently misidentifies as S. pneumoniae on MALDI-TOF MS—ALWAYS confirm suspected S. pneumoniae with Optochin and/or Bile Solubility! Never test S. pneumoniae penicillin resistance with β-lactamase (it's altered PBPs!).",
      is2026Update: true,
    },
    {
      category: "Enterococcus vs. Group D S. gallolyticus & VRE (vanA/vanB vs. vanC)",
      rule: "Enterococcus (E. faecalis, E. faecium): Catalase−, Bile Esculin+ (black in 40% bile), 6.5% NaCl+, PYR+, LAP+, intrinsically resistant to cephalosporins/clindamycin/SXT/low-level aminoglycosides (test high-level gentamicin synergy). VRE: acquired plasmid vanA (Van R / Teico R) & vanB (Van R / Teico S) trigger Canadian IPAC Contact Precautions; intrinsic chromosomal vanC in motile E. gallinarum / yellow E. casseliflavus does NOT. S. gallolyticus (formerly S. bovis biotype I): Group D, Bile Esculin+, 6.5% NaCl−, PYR−, Pen-S → bacteremia strongly linked to colon cancer!",
      siValue: "Entero: BE+ / 6.5% NaCl+ / PYR+ | S. gallolyticus: BE+ / NaCl− / PYR−",
      examTrap:
        "Microbiology 100 Q66: Black colonies on VRE screen (Bile Esculin Azide + 6 µg/mL vancomycin) → GRAM STAIN FIRST before automated ID/AST or calling IPAC!",
      is2026Update: true,
    },
    {
      category: "Nutritionally Variant Strep (NVS) & Intrinsically Vancomycin-R GP Cocci",
      rule: "Nutritionally Variant Streptococci (Abiotrophia defectiva & Granulicatella spp.): cause culture-negative endocarditis, require pyridoxal (active Vitamin B6) or L-cysteine, fail to grow on routine SBA alone, and satellite as tiny pinpoint colonies around a β-hemolytic S. aureus streak (PYR+, LAP+). Intrinsically Vancomycin-Resistant VRE Look-Alikes: Leuconostoc (chains, gas from glucose, LAP−, PYR−) & Pediococcus (clusters/tetrads, LAP+, PYR−). Aerococcus (α-hemolytic clusters/tetrads): A. urinae (elderly UTIs, LAP+, PYR−) vs. A. viridans (LAP−, PYR+, 6.5% NaCl+).",
      siValue: "NVS: Satellites S. aureus (Vit B6) | Van-R Mimics: Leuconostoc (LAP−) & Pedio (LAP+/PYR−)",
      examTrap:
        "Never mistake Leuconostoc or Pediococcus for VRE on vancomycin screening plates—both are PYR-NEGATIVE (and Leuconostoc is LAP-NEGATIVE), whereas Enterococcus is BOTH PYR+ and LAP+!",
    },
  ],
  questions: [
    {
      id: "mb3-q1",
      discipline: "microbiology",
      moduleId: "mb-3",
      dacumDomain: "PT",
      dacumCode: "PT-6",
      stem: "A student technologist performs a 3% H₂O₂ catalase test directly from a 5% sheep blood agar plate by scraping deeply through a small translucent colony and observes rapid bubbling. When the repeat test is performed carefully using only the blood-free surface of a colony on a clean glass slide, ZERO bubbles appear. What caused the initial false-positive result, and which organism pattern would instead indicate true catalase-positive Micrococcus rather than Staphylococcus?",
      options: [
        "Heat from the Bunsen burner degraded the hydrogen peroxide; Micrococcus is a facultative anaerobe that ferments glucose and is Bacitracin resistant",
        "Streptolysin S reacts with hydrogen peroxide; Micrococcus is Modified Oxidase negative and Furazolidone susceptible",
        "Mammalian red blood cells in the scooped sheep blood agar contain endogenous catalase (pseudocatalase artifact); true Micrococcus grows as bright yellow strict-aerobe tetrads that are Modified Oxidase positive, Bacitracin (0.04 U) susceptible, and Furazolidone resistant",
        "The wooden applicator stick hydrolyzed H₂O₂; Micrococcus forms golden beta-hemolytic grape-like clusters that are tube coagulase positive",
      ],
      correctIndex: 2,
      analogyRationale:
        "At the Bubble-Security Checkpoint, sheep red blood cells inside blood agar carry mammalian catalase—scooping even a tiny speck of red agar makes a Catalase-negative Streptococcus bubble falsely! Always pick blood-free colony tops with a wooden/plastic stick. Meanwhile, true Catalase+ Micrococcus luteus (yellow strict-aerobe tetrads, Modified Oxidase+, Bacitracin 0.04 U S, Furazolidone R) is the mirror image of Staphylococcus (facultative clusters, Modified Oxidase−, Bacitracin R, Furazolidone S).",
      distractorNotes: [
        "Bunsen burners are never used in a BSC and do not cause false-positive catalase; Micrococcus is a STRICT aerobe (non-fermenter) and Bacitracin susceptible, not resistant.",
        "Streptolysin S lyses RBCs on blood agar and does not catalyze H₂O₂ breakdown; Modified Oxidase− and Furazolidone S describe Staphylococcus, not Micrococcus.",
        "Wooden sticks are actually preferred over reactive metal nichrome/platinum loops to avoid false bubbles; golden β-hemolytic tube coagulase+ clusters describe S. aureus.",
      ],
      sourceCitation:
        "Michener MI905 Module 3 Unit 1 & Unit 4 (Table 2, pp. 6–12); CAMLPR Clinical Microbiology DACUM (Feb 2025) PT-6, EI-2.",
      difficulty: "foundational",
    },
    {
      id: "mb3-q2",
      discipline: "microbiology",
      moduleId: "mb-3",
      dacumDomain: "EI",
      dacumCode: "EI-6",
      stem: "A deep surgical wound swab grows 2–3 mm greyish, non-hemolytic, catalase-positive Gram-positive cocci in clusters. A rapid slide coagulase test yields NO clumping (negative). What is the mandatory next bench action, and why is rabbit EDTA plasma preferred over citrated plasma?",
      options: [
        "Confirm with a Tube Coagulase test (detecting free coagulase) in rabbit EDTA plasma read at 4 hours AND 24 hours, because 10–15% of true S. aureus (especially MRSA) lack bound clumping factor—and citrate-utilizing bacteria can cause false clots in citrated plasma",
        "Immediately finalize the isolate as Coagulase-Negative Staphylococcus (CoNS) and discard the plate because S. aureus is always golden, beta-hemolytic, and slide coagulase positive",
        "Repeat the slide coagulase using citrated human plasma and read only after 24 hours at 4°C",
        "Perform a 5 µg Novobiocin disk immediately because all slide-coagulase-negative wound isolates are S. saprophyticus",
      ],
      correctIndex: 0,
      analogyRationale:
        "Remember Handshake vs. Secret Broth Clot! Per Michener MI905 Unit 1, ~10–15% of S. aureus strains lack bound clumping factor (slide coagulase) and many MRSA strains are grey and non-hemolytic! Therefore, EVERY slide-negative Staphylococcus MUST be confirmed by Tube Coagulase in rabbit EDTA plasma—read at 4 hours (before staphylokinase fibrinolysin can lyse an early clot!) and again at 24 hours. Never use citrated plasma because citrate-utilizing organisms (e.g., Enterococcus, Pseudomonas) cause false-positive clotting.",
      distractorNotes: [
        "Finalizing a grey, slide-negative surgical wound Staphylococcus as CoNS without tube confirmation risks missing a classic MRSA surgical infection!",
        "Human plasma may contain anti-staphylococcal antibodies/inhibitors, citrated plasma risks false clots, and refrigerating at 4°C prevents enzymatic clotting.",
        "Novobiocin 5 µg is reserved for CoNS isolated from urine cultures—not unconfirmed slide-negative wound isolates.",
      ],
      sourceCitation:
        "Michener MI905 Module 3 Unit 1 (pp. 11–13); CAMLPR Clinical Microbiology DACUM (Feb 2025) PT-5, EI-6.",
      difficulty: "applied",
    },
    {
      id: "mb3-q3",
      discipline: "microbiology",
      moduleId: "mb-3",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "Two sets of blood cultures from a 62-year-old patient with rapidly progressive native-valve endocarditis grow catalase-positive Gram-positive cocci in clusters. The isolate tests Slide Coagulase POSITIVE, PYR POSITIVE, and Ornithine Decarboxylase (ODC) POSITIVE, yet Tube Coagulase NEGATIVE at both 4 hours and 24 hours. Which organism is this, and how must CLSI M100 cefoxitin/oxacillin breakpoints be applied?",
      options: [
        "Staphylococcus epidermidis; apply lenient CoNS cefoxitin breakpoints (≤24 mm R) and flag as likely skin contamination",
        "Staphylococcus saprophyticus; report as Novobiocin-resistant urinary contaminant",
        "Staphylococcus aureus; report tube coagulase as an analytical error because S. aureus is always PYR positive",
        "Staphylococcus lugdunensis; treat clinically as an aggressive pathogen mimicking S. aureus and apply strict S. aureus cefoxitin (≤21 mm R) and oxacillin MIC (≤2 µg/mL S / ≥4 µg/mL R) breakpoints",
      ],
      correctIndex: 3,
      analogyRationale:
        "Meet the wolf in sheep's clothing: Staphylococcus lugdunensis! Although Tube Coagulase NEGATIVE (officially a CoNS), it expresses bound clumping factor (Slide Coagulase POSITIVE!), is PYR POSITIVE and ODC POSITIVE, and causes destructive native-valve endocarditis just like S. aureus. Consequently, CLSI M100 enforces strict S. aureus cefoxitin (≤21 mm R / ≥22 mm S) and oxacillin breakpoints rather than other-CoNS breakpoints!",
      distractorNotes: [
        "S. epidermidis is Slide Coagulase NEGATIVE, PYR NEGATIVE, and ODC NEGATIVE.",
        "S. saprophyticus is Slide Coagulase NEGATIVE, PYR NEGATIVE, and primarily causes uncomplicated female UTIs.",
        "S. aureus is Tube Coagulase POSITIVE and PYR NEGATIVE (Micro 100 Q72)—not PYR positive!",
      ],
      sourceCitation:
        "Michener MI905 Module 3 Unit 1 (p. 7); CLSI M100 Staphylococcus lugdunensis Standards; CAMLPR DACUM EI-1, EI-5.",
      difficulty: "case",
    },
    {
      id: "mb3-q4",
      discipline: "microbiology",
      moduleId: "mb-3",
      dacumDomain: "EI",
      dacumCode: "EI-5",
      stem: "A blood culture isolate of Staphylococcus aureus exhibits a zone diameter of 15 mm around a 30 µg cefoxitin disk on Mueller-Hinton agar per CLSI M100 guidelines. What molecular resistance mechanism does this predict, what is the clinical beta-lactam impact, and what Canadian hospital reporting action is required?",
      options: [
        "Hyperproduction of penicillinase beta-lactamase; treat safely with IV cefazolin or amoxicillin-clavulanate with no isolation required",
        "Acquisition of mecA (or mecC) encoding altered penicillin-binding protein PBP2a (MRSA, since cefoxitin ≤21 mm = R); resistant to virtually all beta-lactams (except ceftaroline), requiring vancomycin therapy and immediate Canadian IPAC Contact Precautions notification",
        "Efflux pump overexpression (msrA); resistant only to cefoxitin while remaining susceptible to cloxacillin and meropenem",
        "Porin channel deletion; repeat testing with a 1 µg methicillin disk at 42°C before issuing any alert",
      ],
      correctIndex: 1,
      analogyRationale:
        "The Armored Lock-Changer! In CLSI M100, the 30 µg cefoxitin disk is the gold-standard phenotypic surrogate for mecA-mediated PBP2a production (≤21 mm = Resistant / MRSA for S. aureus and S. lugdunensis) because cefoxitin induces mecA far more reliably than oxacillin. PBP2a renders virtually all beta-lactams (penicillins, cefazolin, ceftriaxone, piperacillin-tazobactam, carbapenems) ineffective (only 5th-gen ceftaroline binds PBP2a) and triggers Canadian IPAC Contact Precautions!",
      distractorNotes: [
        "Penicillinase (blaZ) hydrolyzes penicillin/ampicillin only and stays susceptible to cefoxitin (≥22 mm) and cefazolin—a 15 mm cefoxitin zone is MRSA, NOT simple penicillinase!",
        "msrA mediates macrolide (erythromycin) efflux resistance, not beta-lactam / cefoxitin resistance.",
        "Methicillin disks are obsolete, and incubating MRSA tests at 42°C actually suppresses mecA expression (35°C is required!).",
      ],
      sourceCitation:
        "CLSI M100 MRSA Cefoxitin Surrogate Standards; Michener MI905 Module 3 Unit 1 (pp. 10–11); PHAC Canadian IPAC Guidelines; CAMLPR DACUM EI-5, RC-7.",
      is2026Update: true,
      canadaUpdateNote:
        "2026 CLSI M100 replaces legacy methicillin/oxacillin disk testing with the 30 µg cefoxitin surrogate disk (≤21 mm R for S. aureus & S. lugdunensis), PBP2a latex agglutination, or mecA PCR.",
      difficulty: "applied",
    },
    {
      id: "mb3-q5",
      discipline: "microbiology",
      moduleId: "mb-3",
      dacumDomain: "EI",
      dacumCode: "EI-5",
      stem: "An abscess isolate of community-associated MRSA is tested by CLSI M100 disk diffusion with Erythromycin (15 µg) and Clindamycin (2 µg) disks placed 18 mm apart edge-to-edge. Erythromycin shows a 6 mm zone (Resistant), while Clindamycin measures 23 mm (within the susceptible diameter range) BUT shows clear 'D-shaped' flattening on the side facing the Erythromycin disk. How must the MLT report Clindamycin?",
      options: [
        "Report Clindamycin SUSCEPTIBLE because 23 mm exceeds the CLSI ≥21 mm susceptible breakpoint",
        "Report Clindamycin INTERMEDIATE and advise doubling the oral dose",
        "Report Clindamycin RESISTANT with a comment indicating inducible clindamycin resistance (erm-mediated iMLS_B; positive D-zone test) to prevent clinical treatment failure",
        "Ignore the flattening because erythromycin diffuses faster than clindamycin on Mueller-Hinton agar",
      ],
      correctIndex: 2,
      analogyRationale:
        "The Hidden Trapdoor! When Erythromycin (15 µg) is placed 15–26 mm from Clindamycin (2 µg), erythromycin induces the erm ribosomal methylase gene (inducible MLS_B resistance), flattening the adjacent clindamycin zone into a capital 'D'. Even though the vertical diameter measures 23 mm, constitutive mutants emerge rapidly in vivo during clindamycin therapy—so CLSI M100 mandates overriding the zone and reporting Clindamycin RESISTANT!",
      distractorNotes: [
        "Releasing Clindamycin susceptible despite a positive D-zone causes clinical relapse and treatment failure in deep MRSA or GAS infections.",
        "CLSI M100 never calls a positive D-zone 'Intermediate'—it is strictly reported RESISTANT.",
        "Zone flattening toward erythromycin is a specific biological induction of erm methylase, not a physical agar diffusion artifact.",
      ],
      sourceCitation:
        "CLSI M100 Inducible Clindamycin Resistance (D-Zone Test); CAMLPR Clinical Microbiology DACUM (Feb 2025) EI-5, RC-3.",
      is2026Update: true,
      canadaUpdateNote:
        "CLSI M100 requires D-zone (or broth induction) testing on all Erythromycin-R / Clindamycin-S Staphylococcus spp. and β-hemolytic Streptococcus spp., overriding positive D-zones to Clindamycin RESISTANT.",
      difficulty: "case",
    },
    {
      id: "mb3-q6",
      discipline: "microbiology",
      moduleId: "mb-3",
      dacumDomain: "PT",
      dacumCode: "PT-6",
      stem: "A clean-catch midstream urine from a 22-year-old female outpatient with acute dysuria grows >100 × 10⁶ CFU/L (≥10⁸ CFU/L) in pure culture of white, non-hemolytic, catalase-positive, slide- and tube-coagulase-negative Gram-positive cocci. A 5 µg Novobiocin disk produces a 9 mm zone of inhibition. What is the presumptive identification?",
      options: [
        "Staphylococcus saprophyticus (Novobiocin RESISTANT ≤15 mm — major uropathogen in young sexually active females)",
        "Staphylococcus epidermidis (Novobiocin SUSCEPTIBLE ≥16 mm — skin flora contaminant)",
        "Staphylococcus lugdunensis (distinguished by Novobiocin resistance)",
        "Enterococcus faecalis (distinguished by catalase positivity and Novobiocin resistance)",
      ],
      correctIndex: 0,
      analogyRationale:
        "The Young-Woman UTI Shield! When a midstream urine from a young sexually active female yields significant Canadian SI counts (≥10⁸ CFU/L = ≥100 × 10⁶ CFU/L) of Coagulase-Negative Staphylococcus, drop a 5 µg Novobiocin disk: ≤15 mm (Resistant) identifies Staphylococcus saprophyticus (second only to E. coli in this demographic), whereas ≥16 mm (Susceptible) indicates S. epidermidis or other CoNS.",
      distractorNotes: [
        "S. epidermidis is Novobiocin SUSCEPTIBLE (≥16 mm), not 9 mm resistant.",
        "S. lugdunensis is Novobiocin SUSCEPTIBLE and Slide Coagulase+/PYR+/ODC+.",
        "Enterococcus faecalis is Catalase-NEGATIVE (not catalase-positive) and grows in pairs/chains.",
      ],
      sourceCitation:
        "Michener MI905 Module 3 Unit 1 & Unit 4 (pp. 7, 12); Canadian SI Urine Reporting Standards; CAMLPR DACUM PT-6.",
      difficulty: "applied",
    },
    {
      id: "mb3-q7",
      discipline: "microbiology",
      moduleId: "mb-3",
      dacumDomain: "EI",
      dacumCode: "EI-5",
      stem: "A throat swab from a penicillin-allergic child yields large-colony beta-hemolytic, catalase-negative Gram-positive cocci that are PYR POSITIVE, Bacitracin (0.04 U) SUSCEPTIBLE, and SXT RESISTANT (Streptococcus pyogenes). Which agar medium is recommended by CLSI for performing erythromycin and clindamycin (D-zone) susceptibility testing on this isolate?",
      options: [
        "Plain Mueller-Hinton agar without blood supplementation",
        "Mueller-Hinton agar supplemented with 5% sheep blood (incubated in 5% CO₂)",
        "Haemophilus Test Medium (HTM) agar",
        "MacConkey agar with crystal violet",
      ],
      correctIndex: 1,
      analogyRationale:
        "Verified Microbiology 100 Q59 classic! Although Streptococcus pyogenes (Group A Strep: β-hemolytic, PYR+, Bacitracin S, SXT-R) is universally susceptible to penicillin (so routine β-lactam AST is not needed), penicillin-allergic patients require erythromycin/clindamycin + D-zone testing. Because streptococci are nutritionally fastidious, CLSI mandates Mueller-Hinton agar supplemented with 5% sheep blood (incubated in 5% CO₂)!",
      distractorNotes: [
        "Plain Mueller-Hinton agar is used for non-fastidious Staphylococcus and Enterobacterales—fastidious Streptococcus pyogenes fails to grow reliably on plain MH.",
        "HTM agar (Haemophilus Test Medium) is formulated specifically for Haemophilus influenzae (providing X/V factors), not β-hemolytic streptococci.",
        "MacConkey agar contains bile salts and crystal violet that completely inhibit Gram-positive cocci.",
      ],
      sourceCitation:
        "Microbiology 100 Verified Q&A (Q59); Michener MI905 Module 3 Unit 2 (p. 15); CLSI M100; CAMLPR DACUM PT-5, EI-5.",
      difficulty: "foundational",
    },
    {
      id: "mb3-q8",
      discipline: "microbiology",
      moduleId: "mb-3",
      dacumDomain: "PT",
      dacumCode: "PT-10",
      stem: "Under Canadian SOGC perinatal screening guidelines, a vaginal-rectal swab is collected from an asymptomatic pregnant patient at 36 weeks gestation to prevent early-onset neonatal sepsis. Which primary culture workflow and confirmatory bench reactions BEST identify the target pathogen?",
      options: [
        "Direct plating onto MacConkey agar only; confirm by PYR positive and Bacitracin (0.04 U) susceptible",
        "Direct plating onto Chocolate agar in ambient air; confirm by Optochin susceptibility ≥14 mm and Bile Solubility positive",
        "Inoculation into Thioglycollate broth at 4°C; confirm by Catalase positive and tumbling motility at 25°C",
        "Inoculation into selective enrichment broth (LIM broth or Carrot broth) followed by subculture/NAAT; confirm Streptococcus agalactiae (GBS) by narrow β-hemolysis, Catalase−, CAMP+ (arrowhead), Hippurate+, Bacitracin R, and PYR−",
      ],
      correctIndex: 3,
      analogyRationale:
        "Canadian SOGC perinatal GBS guidelines screen ALL pregnant individuals at 35–37 weeks gestation using a combined vaginal-rectal swab. Inoculating into selective enrichment broth (LIM broth with colistin + nalidixic acid, or Carrot broth turning orange for hemolytic GBS) suppresses bowel flora and boosts sensitivity dramatically over direct SBA alone! Confirmed S. agalactiae (CAMP+ arrowhead, Hippurate+ purple, Bacitracin R, PYR−) triggers intrapartum IV penicillin prophylaxis.",
      distractorNotes: [
        "MacConkey inhibits Gram-positive cocci, and PYR+/Bacitracin S identifies Group A Strep (S. pyogenes), not Group B.",
        "Optochin S and Bile Solubility+ identify α-hemolytic S. pneumoniae, not perinatal GBS.",
        "Catalase+ with tumbling motility at 25°C describes Listeria monocytogenes (Gram-positive bacillus), and GBS swabs are never enriched at 4°C.",
      ],
      sourceCitation:
        "SOGC Canadian Clinical Practice Guidelines (Prevention of Early-Onset Neonatal GBS Disease); Michener MI905 Module 3 Unit 2 (pp. 16–17); CAMLPR DACUM PT-10, PT-6.",
      is2026Update: true,
      canadaUpdateNote:
        "Canadian SOGC guidelines mandate universal 35–37 week vaginal-rectal GBS screening using selective enrichment broth (LIM or Carrot broth) prior to subculture or molecular NAAT.",
      difficulty: "case",
    },
    {
      id: "mb3-q9",
      discipline: "microbiology",
      moduleId: "mb-3",
      dacumDomain: "EI",
      dacumCode: "EI-6",
      stem: "An alpha-hemolytic, catalase-negative Gram-positive coccus isolated from a patient's sputum is analyzed by MALDI-TOF MS and returns a high-confidence score (2.2) for 'Streptococcus pneumoniae'. Before releasing the report, the MLT performs phenotypic confirmation: the 5 µg Optochin (P-disk) zone is 6 mm (Resistant) and 10% sodium deoxycholate Bile Solubility is NEGATIVE. What is the correct 2026 Canadian laboratory interpretation?",
      options: [
        "Override the MALDI-TOF call and identify as Viridans group Streptococcus (likely S. mitis/oralis group)—MALDI-TOF MS is famously prone to misidentifying S. mitis as S. pneumoniae due to >99% ribosomal homology, so Optochin and/or Bile Solubility confirmation is mandatory",
        "Report Streptococcus pneumoniae anyway because MALDI-TOF mass spectrometry always supersedes conventional biochemical tests",
        "Report as Enterococcus faecalis because Optochin resistance rules out all Streptococcus species",
        "Perform Lancefield grouping A–G because alpha-hemolytic streptococci are definitively speciated by C-carbohydrate antisera",
      ],
      correctIndex: 0,
      analogyRationale:
        "The Identical-Twin Airport Scanner! Because S. pneumoniae and Viridans S. mitis/S. oralis share nearly identical 16S rRNA and ribosomal protein spectra, MALDI-TOF MS frequently misidentifies S. mitis as S. pneumoniae. Under 2026 Canadian lab standards, NEVER report S. pneumoniae from MALDI-TOF alone—always confirm with Optochin (≥14 mm S) and/or Bile Solubility+ (which accurately unmask S. mitis here as Optochin R and Bile Insoluble!).",
      distractorNotes: [
        "Blindly trusting MALDI-TOF S. pneumoniae calls causes serious misdiagnosis and inappropriate broad-spectrum antibiotics for oral Viridans flora.",
        "Viridans streptococci (not just Enterococcus) are Optochin resistant and α-hemolytic.",
        "Per Michener MI905 Unit 2 (p. 11), Lancefield grouping is NOT used for α-hemolytic streptococci (S. pneumoniae is non-groupable and Viridans cross-react).",
      ],
      sourceCitation:
        "2026 Canadian Clinical Microbiology MALDI-TOF Verification Standards; Michener MI905 Module 3 Unit 2 (pp. 11, 17–19); CAMLPR DACUM PT-5, EI-6.",
      is2026Update: true,
      canadaUpdateNote:
        "Known 2026 MALDI-TOF MS limitation: S. mitis/oralis misidentifies as S. pneumoniae—Canadian labs mandate phenotypic Optochin and/or Bile Solubility confirmation prior to reporting.",
      difficulty: "case",
    },
    {
      id: "mb3-q10",
      discipline: "microbiology",
      moduleId: "mb-3",
      dacumDomain: "EI",
      dacumCode: "EI-5",
      stem: "A cerebrospinal fluid (CSF) specimen from an adult with acute bacterial meningitis grows mucoid, umbilicated alpha-hemolytic colonies of lancet-shaped Gram-positive diplococci confirmed as Optochin-susceptible (18 mm) and Bile Solubility-positive (Streptococcus pneumoniae). Which penicillin susceptibility test is MANDATORY for this CSF isolate?",
      options: [
        "A 10 µg oxacillin disk diffusion test on plain Mueller-Hinton agar",
        "A rapid nitrocefin beta-lactamase chromogenic disk test",
        "A quantitative Penicillin (and Ceftriaxone) MIC method such as E-test or broth microdilution using CLSI M100 meningitis breakpoints",
        "No susceptibility testing is needed because S. pneumoniae remains universally susceptible to penicillin",
      ],
      correctIndex: 2,
      analogyRationale:
        "Verified Microbiology 100 Q71 classic! All invasive S. pneumoniae isolates from CSF (and blood) MUST be tested by a direct quantitative MIC method (E-test or broth microdilution) for penicillin and ceftriaxone using strict meningeal breakpoints! Pneumococcal penicillin resistance is mediated by altered PBPs (NOT beta-lactamase), and the 1 µg (not 10 µg!) oxacillin screen disk (≥20 mm S) is only validated for non-meningeal isolates.",
      distractorNotes: [
        "Even for non-meningeal screening, the oxacillin disk is 1 µg (NOT 10 µg) on MH-5% sheep blood, and CSF meningitis isolates MUST skip screening and go directly to MIC!",
        "S. pneumoniae does NOT produce beta-lactamase—penicillin resistance is caused by mosaic mutations in penicillin-binding proteins (PBPs).",
        "Unlike Group A and Group B Strep, penicillin- and ceftriaxone-resistant S. pneumoniae are well-documented worldwide and require urgent MIC testing!",
      ],
      sourceCitation:
        "Microbiology 100 Verified Q&A (Q71); Michener MI905 Module 3 Unit 2 (p. 18); CLSI M100 S. pneumoniae Meningitis Breakpoints; CAMLPR DACUM EI-5, RC-3.",
      difficulty: "case",
    },
    {
      id: "mb3-q11",
      discipline: "microbiology",
      moduleId: "mb-3",
      dacumDomain: "PT",
      dacumCode: "PT-6",
      stem: "A technologist is setting up daily quality control (QC) for the rapid PYR (L-pyrrolidonyl-β-naphthylamide) hydrolysis test used to identify Group A Streptococcus and Enterococcus species. Which organism is an appropriate NEGATIVE quality control strain?",
      options: [
        "Streptococcus pyogenes (Group A Streptococcus)",
        "Enterococcus faecalis",
        "Staphylococcus lugdunensis",
        "Staphylococcus aureus (or Streptococcus agalactiae)",
      ],
      correctIndex: 3,
      analogyRationale:
        "Verified Microbiology 100 Q72 exact exam gem! Memorize the Big Three PYR-POSITIVE Gram-positive cocci: Streptococcus pyogenes (GAS), Enterococcus spp., and Staphylococcus lugdunensis (plus Abiotrophia/Granulicatella and Aerococcus viridans). By contrast, Staphylococcus aureus (and S. agalactiae / S. gallolyticus) is PYR-NEGATIVE and serves as a classic negative QC organism!",
      distractorNotes: [
        "Streptococcus pyogenes (GAS) is the gold-standard POSITIVE control for PYR (cherry-red color).",
        "Enterococcus faecalis is strongly PYR POSITIVE (used to separate Enterococcus from PYR− S. gallolyticus).",
        "Staphylococcus lugdunensis is famously PYR POSITIVE (and Slide Coagulase+ / ODC+), distinguishing it from PYR− S. aureus and S. epidermidis!",
      ],
      sourceCitation:
        "Microbiology 100 Verified Q&A (Q72); Michener MI905 Module 3 Units 1, 2 & 4; CAMLPR DACUM PT-2, PT-6.",
      difficulty: "foundational",
    },
    {
      id: "mb3-q12",
      discipline: "microbiology",
      moduleId: "mb-3",
      dacumDomain: "RC",
      dacumCode: "RC-7",
      stem: "A hospital admission rectal surveillance swab for Vancomycin-Resistant Enterococci (VRE) grows small black colonies on Bile Esculin Azide agar supplemented with 6 µg/mL vancomycin after 48 hours of incubation. What is the BEST immediate next step before launching automated ID/AST or triggering IPAC outbreak isolation?",
      options: [
        "Immediately report confirmed vanA VRE to Infection Prevention and Control based solely on black colony growth",
        "Perform a Gram stain on the suspect black colonies first (confirming Gram-positive cocci in pairs/chains), followed by Catalase, PYR, LAP, motility/pigment (ruling out vanC), and vancomycin MIC / vanA-vanB confirmation",
        "Perform a D-xylose fermentation test and report as Group D Streptococcus",
        "Subculture exclusively onto MacConkey agar to confirm vancomycin resistance",
      ],
      correctIndex: 1,
      analogyRationale:
        "Verified Microbiology 100 Q66! Even selective Bile Esculin Azide + 6 µg/mL vancomycin agar can break through with Gram-negative bacilli, yeasts, Lactobacillus, or intrinsically vancomycin-resistant GP cocci (Leuconostoc, Pediococcus). ALWAYS Gram stain suspect black colonies FIRST, then confirm Catalase−/PYR+/LAP+, rule out motile intrinsic vanC enterococci (E. gallinarum / E. casseliflavus), and verify acquired vanA/vanB VRE before initiating Canadian IPAC Contact Precautions!",
      distractorNotes: [
        "Calling VRE from black colony color alone without a Gram stain and biochemical/molecular confirmation causes costly false-positive IPAC room isolations.",
        "D-xylose is not used to work up black BBEAV VRE surveillance colonies.",
        "Enterococcus is Gram-positive and inhibited by MacConkey agar.",
      ],
      sourceCitation:
        "Microbiology 100 Verified Q&A (Q66); PHAC/PIDAC Canadian VRE Surveillance Standards; Michener MI905 Module 3 Unit 4; CAMLPR DACUM PT-6, RC-7.",
      is2026Update: true,
      canadaUpdateNote:
        "Canadian IPAC VRE isolation targets acquired plasmid-mediated vanA/vanB (typically E. faecium / E. faecalis), NOT intrinsic low-level chromosomal vanC (motile E. gallinarum / yellow E. casseliflavus).",
      difficulty: "case",
    },
    {
      id: "mb3-q13",
      discipline: "microbiology",
      moduleId: "mb-3",
      dacumDomain: "RC",
      dacumCode: "RC-3",
      stem: "A 71-year-old male admitted with low-grade fever and a new heart murmur grows non-hemolytic, catalase-negative Gram-positive cocci in chains from 3/4 blood culture bottles. Bench reactions show: Bile Esculin POSITIVE (black slant), 6.5% NaCl broth NEGATIVE (no growth), PYR NEGATIVE, and Penicillin-susceptible. Using modern 2026 nomenclature, which organism is isolated and what critical clinical association should prompt physician follow-up?",
      options: [
        "Streptococcus gallolyticus subsp. gallolyticus (formerly S. bovis biotype I); strongly associated with occult colorectal carcinoma / gastrointestinal malignancy requiring colonoscopy",
        "Enterococcus faecium; mandates immediate VRE Contact Precautions with no GI evaluation needed",
        "Streptococcus agalactiae (Group B Strep); associated with neonatal early-onset meningitis",
        "Streptococcus mutans; exclusively linked to dental caries with no GI malignancy association",
      ],
      correctIndex: 0,
      analogyRationale:
        "Tough Salt-Swimming Survivors vs. Colon-Flagged Cousins! Both Enterococcus and Group D Streptococcus gallolyticus (formerly S. bovis biotype I) hydrolyze Bile Esculin into a jet-black slant. However, S. gallolyticus CANNOT grow in 6.5% NaCl broth and is PYR NEGATIVE (and usually penicillin-susceptible). Reporting modern Streptococcus gallolyticus alerts clinicians to its classic high-yield association with occult colon cancer, triggering diagnostic colonoscopy!",
      distractorNotes: [
        "Enterococcus faecium is 6.5% NaCl POSITIVE and PYR POSITIVE (and usually penicillin/ampicillin resistant).",
        "S. agalactiae is Bile Esculin NEGATIVE, CAMP+, and Hippurate+.",
        "S. mutans is a Viridans oral streptococcus that is Bile Esculin NEGATIVE.",
      ],
      sourceCitation:
        "Michener MI905 Module 3 Unit 2 (p. 20); 2026 Modern Clinical Microbiology Taxonomy; CAMLPR DACUM EI-1, RC-3.",
      is2026Update: true,
      canadaUpdateNote:
        "Modern Canadian microbiology nomenclature replaces legacy 'Streptococcus bovis biotype I' with Streptococcus gallolyticus subsp. gallolyticus (preserving the classic colorectal cancer clinical alert).",
      difficulty: "case",
    },
    {
      id: "mb3-q14",
      discipline: "microbiology",
      moduleId: "mb-3",
      dacumDomain: "EI",
      dacumCode: "EI-2",
      stem: "A positive blood culture bottle from a patient with subacute 'culture-negative' infective endocarditis reveals pleomorphic Gram-positive cocci and swollen coccobacilli in chains on direct Gram stain, yet shows NO growth after 48 hours on routine 5% sheep blood agar. When subcultured to SBA cross-streaked with a beta-hemolytic Staphylococcus aureus nurse streak, tiny pinpoint colonies appear exclusively satelliting along the S. aureus streak. Which organism group and required growth factor explain this finding?",
      options: [
        "Haemophilus influenzae requiring Factor X (hemin) and Factor V (NAD)",
        "Nutritionally Variant Streptococci (Abiotrophia defectiva / Granulicatella spp.) requiring pyridoxal (active Vitamin B6) or L-cysteine",
        "Staphylococcus saprophyticus requiring 6.5% NaCl for colonial growth",
        "Streptococcus pyogenes requiring anaerobic Streptolysin O activation",
      ],
      correctIndex: 1,
      analogyRationale:
        "Watch out for the Gram-stain satellite trap! Everyone remembers Haemophilus influenzae satelliting around S. aureus for Factor V (NAD)—but H. influenzae is a tiny GRAM-NEGATIVE coccobacillus! When GRAM-POSITIVE cocci/pleomorphic chains from an endocarditis blood bottle fail to grow on routine SBA and satellite around S. aureus, you have Nutritionally Variant Streptococci (Abiotrophia defectiva or Granulicatella spp.), which require pyridoxal (active Vitamin B6) or thiol/L-cysteine!",
      distractorNotes: [
        "Haemophilus influenzae also satellites around S. aureus (for NAD/Factor V), but it is a GRAM-NEGATIVE coccobacillus, NOT a Gram-positive coccus in chains!",
        "S. saprophyticus grows briskly on routine SBA without satelliting and is Catalase-positive.",
        "S. pyogenes grows freely across plain SBA without needing a S. aureus satellite streak.",
      ],
      sourceCitation:
        "Michener MI905 Module 3 Unit 2 (pp. 9, 21) & Unit 4 (p. 9); CAMLPR Clinical Microbiology DACUM (Feb 2025) PT-6, EI-2.",
      difficulty: "applied",
    },
    {
      id: "mb3-q15",
      discipline: "microbiology",
      moduleId: "mb-3",
      dacumDomain: "EI",
      dacumCode: "EI-7",
      stem: "A blood culture from an immunocompromised oncology patient receiving broad-spectrum vancomycin yields catalase-negative Gram-positive cocci/coccobacilli in chains that show high-level resistance to vancomycin (no zone around a 30 µg vancomycin disk). Biochemical workup reveals: Bile Esculin POSITIVE, PYR NEGATIVE, LAP (Leucine Aminopeptidase) NEGATIVE, and gas production from glucose. Which intrinsically vancomycin-resistant VRE look-alike is this?",
      options: [
        "Enterococcus faecium (vanA VRE)",
        "Pediococcus spp.",
        "Leuconostoc spp.",
        "Aerococcus urinae",
      ],
      correctIndex: 2,
      analogyRationale:
        "Catch the Vancomycin Imposter before triggering a false VRE outbreak! Leuconostoc species are intrinsically vancomycin-resistant, catalase-negative Gram-positive cocci in chains that can hydrolyze bile esculin and mimic VRE. Their unmistakable bench giveaway: Leuconostoc is BOTH PYR NEGATIVE AND LAP NEGATIVE, and produces gas from glucose (whereas Enterococcus is PYR+ and LAP+, and Pediococcus forms clusters/tetrads and is LAP+ / PYR−)!",
      distractorNotes: [
        "Enterococcus faecium (VRE) is BOTH PYR POSITIVE and LAP POSITIVE and does NOT produce gas from glucose.",
        "Pediococcus is also intrinsically vancomycin-resistant and PYR−, but forms clusters/tetrads and is LAP POSITIVE (and gas-negative).",
        "Aerococcus urinae forms clusters/tetrads in elderly UTIs, is vancomycin-SUSCEPTIBLE, and is LAP POSITIVE / PYR−.",
      ],
      sourceCitation:
        "Michener MI905 Module 3 Unit 4 (Table 1, pp. 9–10); Clinical Microbiology Procedures Handbook (Catalase-Negative Vancomycin-R GP Cocci); CAMLPR DACUM EI-1, EI-7.",
      difficulty: "applied",
    },
  ],
  sources: [
    "CAMLPR Clinical Microbiology DACUM Competency Profile (Feb 2025) — PT-1 to PT-10, EI-1 to EI-7, RC-1 to RC-8.",
    "The Michener Institute of Education at UHN — MI905 Tutorials in Microbiology Module 3 Unit 1 (Staphylococcus, 2023), Unit 2 (Streptococci, 2023), and Unit 4 (Introduction to Laboratory Identification of Cocci, 2023).",
    "CLSI M100 Performance Standards for Antimicrobial Susceptibility Testing (Cefoxitin 30 µg MRSA & S. lugdunensis surrogate, D-Zone Inducible Clindamycin Resistance, S. pneumoniae CSF/Blood MIC & MH-5% Sheep Blood GAS AST).",
    "Society of Obstetricians and Gynaecologists of Canada (SOGC) — Perinatal Group B Streptococcal Screening & Intrapartum Prophylaxis Guidelines (35–37 Weeks LIM/Carrot Broth).",
    "PHAC / PIDAC Canadian Infection Prevention and Control (IPAC) Standards for MRSA & VRE Surveillance (vanA/vanB vs. Intrinsic vanC).",
    "Microbiology 100 Verified Canadian Q&A Bank (Q59, Q60, Q62, Q66, Q67, Q71, Q72).",
  ],
};
