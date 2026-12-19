import type { StudyModule } from "@/types/portal";

export const MB6_MODULE: StudyModule = {
  id: "mb-6",
  code: "MB-6",
  discipline: "microbiology",
  order: 6,
  title: "Non-Fermenters, Fastidious & Zoonotic Gram-Negatives",
  subtitle:
    "Pseudomonas, Acinetobacter, Neisseria, Haemophilus (X/V), Campylobacter, Vibrio, Brucella/Francisella RG3.",
  status: "ready",
  releasePhase: 4,
  estimatedMinutes: 90,
  dacumDomains: ["PT", "EI", "SF", "RC"],
  dacumSummary:
    "Maps directly to CAMLPR Clinical Microbiology DACUM (Feb 2025) Preparation & Testing (PT-3, PT-4, PT-5, PT-6, PT-8, PT-9, PT-10: selective media selection for MTM/NYC, Chocolate X/V, Regan-Lowe, BCYE-alpha, Campy-BAP/Skirrow, TCBS, CIN, and molecular NAAT/PCR integration), Evaluation & Interpretation (EI-1, EI-2, EI-5, EI-6, EI-7: non-fermenter vs. Enterobacterales differentiation, Stenotrophomonas intrinsic carbapenem resistance & CLSI M100 updates, Haemophilus X/V carryover vs. ALA porphyrin confirmation, and Legionella serogroup 1 urinary antigen limitations), Safety (SF-1, SF-3, SF-4, SF-6, SF-8: PHAC CBS 3rd Ed. RG3 sentinel rule-out for Brucella, Francisella tularensis, Burkholderia mallei/pseudomallei, Class II BSC manipulation of suspect N. meningitidis, and Transport Canada TDG Category A UN 2814), and Reporting & Communication (RC-1, RC-3, RC-5, RC-7, RC-8: STAT meningococcal alerts, mandatory Canadian public health notification, and Provincial PHL / NML Winnipeg referral). Grounded in Michener Institute MI905 Module 3 Unit 3, Module 5 Unit 1, and Module 7 Units 1–2 (2023).",
  audioUrl: "/audio/mb-6.mp3",
  audioDurationSec: 1560,
  podcastChapters: [
    {
      index: 0,
      title:
        "The Hospital Pool Party & Resistance Fortresses: Pseudomonas, Acinetobacter, Stenotrophomonas & Burkholderia",
      startSec: 0,
      analogyId: "mb6-a1",
      treeId: "mb6-tree-1",
      summary:
        "Non-fermenters vs. Enterobacterales (O/F oxidative/asaccharolytic), P. aeruginosa (oxidase+, 42°C, grape odor, pyocyanin/pyoverdin, cetrimide, aminoglycoside TDM), Acinetobacter baumannii (oxidase−, non-motile diplobacilli mimicking GP cocci/GC), Stenotrophomonas maltophilia (oxidase−, DNase+, intrinsic carbapenem-R / TMP-SMX), and Burkholderia cepacia complex in cystic fibrosis.",
    },
    {
      index: 1,
      title:
        "Kidney-Bean Diplococci & Hockey Pucks: Neisseria gonorrhoeae, N. meningitidis & Moraxella catarrhalis",
      startSec: 260,
      analogyId: "mb6-a2",
      treeId: "mb6-tree-1",
      summary:
        "MTM/NYC selective media, CO₂ humidity, Dacron/Rayon swabs, male urethral vs. female endocervical Gram stain limits, Superoxol 30% H₂O₂, rapid carbohydrate utilization (glucose vs. glucose+maltose vs. lactose), hockey-puck DNase+/butyrate+ M. catarrhalis, N. meningitidis BSC safety, and 2026 NAAT vs. culture AMR surveillance.",
    },
    {
      index: 2,
      title:
        "Chocolate Factor X and V, Whooping Cough & Cooling-Tower Mist: Haemophilus, Bordetella, Legionella & HACEK",
      startSec: 520,
      analogyId: "mb6-a2",
      treeId: "mb6-tree-1",
      summary:
        "H. influenzae X+V requirements, 85°C Chocolate agar & Staph satellitism, X/V carryover traps vs. δ-ALA porphyrin test, nitrocefin β-lactamase, B. pertussis NP aspirates/Regan-Lowe/PCR, L. pneumophila BCYE-α cysteine dependence & serogroup 1 urinary antigen gap, plus Pasteurella multocida & HACEK.",
    },
    {
      index: 3,
      title:
        "Gull-Wings at Forty-Two Degrees & Salty Comma Riders: Campylobacter, Helicobacter, Vibrio, Aeromonas & Plesiomonas",
      startSec: 780,
      analogyId: "mb6-a3",
      treeId: "mb6-tree-2",
      summary:
        "Campylobacter jejuni 42°C microaerophilic (5% O₂, 10% CO₂, 85% N₂), carbol fuchsin gull-wing rods, darting motility, hippurate(+) vs. C. coli, rapid urease(+) H. pylori, Vibrio cholerae TCBS yellow sucrose+ / 0% NaCl / string test(+) / O/129-S vs. halophilic green V. parahaemolyticus & V. vulnificus, and O/129-R Aeromonas hydrophila.",
    },
    {
      index: 4,
      title:
        "The Fine-Sand Red Alert: Canadian Risk Group Three Sentinel Rule-Outs for Brucella, Francisella & Burkholderia",
      startSec: 1040,
      analogyId: "mb6-a3",
      treeId: "mb6-tree-2",
      summary:
        "PHAC CBS 3rd Ed. RG3 sentinel handling for Brucella (fine-sand GN coccobacilli, rapid urease+), Francisella tularensis (oxidase−, cysteine-requiring, rabbit/tick), and Burkholderia mallei/pseudomallei (bipolar safety-pin, polymyxin/gentamicin-R): immediate Class II BSC, DO NOT sniff, ZERO MALDI-TOF/Vitek, Provincial PHL/NML Winnipeg referral & TDG Cat A UN 2814.",
    },
    {
      index: 5,
      title:
        "Canadian 2026 Bench Synthesis & Five-Question Rapid-Fire Oral CAMLPR Drill",
      startSec: 1300,
      analogyId: "mb6-a1",
      treeId: "mb6-tree-1",
      summary:
        "High-yield 2026 Canadian patch recap across non-fermenters, fastidious Gram-negatives, curved pathogens, and RG3 sentinel safety, followed by Sam and Dr. Maya running a brisk five-question oral CAMLPR rapid-fire drill.",
    },
  ],
  podcastTranscript: [
    // ==================== CHAPTER 0 (10 turns: mb6-t01 .. mb6-t10) ====================
    {
      id: "mb6-t01",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Welcome back to CAMLPR Mastery Studio! I am Dr. Maya, sitting across the microbiology bench from Sam for Clinical Microbiology Module Six: Non-Fermenters, Fastidious, and Zoonotic Gram-Negatives. Pulling straight from Michener M I nine zero five Modules Three, Five, and Seven plus twenty twenty-six Canadian standards, we are covering everything outside the Enterobacterales!",
    },
    {
      id: "mb6-t02",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Maya, Enterobacterales felt cozy because they all ferment glucose and are oxidase negative. Suddenly this module throws non-fermenters, picky Neisseria and Haemophilus, curved Campylobacter and Vibrio, and Risk Group Three Brucella at us! How do we lock down the non-fermenters first without tangling up their oxidase and drug rules?",
    },
    {
      id: "mb6-t03",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Picture our first everyday analogy: the Hospital Pool Party and Armored Resistance Fortress! Unlike Enterobacterales, non-fermenting Gram-negative rods are strict aerobes living in wet hospital sinks, flower vases, respiratory circuits, and hot tubs. They never ferment glucose! Instead, they either oxidize glucose slowly in the open O F tube or stay completely asaccharolytic with an alkaline over no-change T S I slant.",
    },
    {
      id: "mb6-t04",
      speaker: "Sam",
      chapterIndex: 0,
      text: "And the heavyweight champion of that hospital pool party is Pseudomonas aeruginosa, accounting for about two-thirds of all clinical non-fermenters in Michener Module Seven Unit One! Give me its instant bench signature so I recognize it before the plate lid even finishes lifting.",
    },
    {
      id: "mb6-t05",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Pseudomonas aeruginosa gives you five unforgettable clues: oxidase positive, motile by a single polar flagellum, grows at forty-two degrees Celsius, emits a fruity grape-like or corn-tortilla odor, and produces a metallic iridescent sheen on agar! Blue water-soluble pyocyanin mixes with fluorescent yellow pyoverdin to create bright green colonies and classic blue pus in burn wounds, selectively isolated on cetrimide agar.",
    },
    {
      id: "mb6-t06",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Wait, what about non-pigmented strains, and why does Michener stress antibiotic toxicity and monitoring so heavily for Pseudomonas aeruginosa?",
    },
    {
      id: "mb6-t07",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Great question! Non-pigmented mucoid strains are super common in cystic fibrosis lungs, so oxidase positivity plus growth at forty-two degrees Celsius saves you every time. Its outer membrane is one hundred times less permeable than E. coli, so severe infections need antipseudomonal beta-lactams or aminoglycosides like tobramycin and amikacin, requiring therapeutic drug level monitoring and serum creatinine tracking to prevent nephrotoxicity and ototoxicity!",
    },
    {
      id: "mb6-t08",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Now hit me with the next two biggest non-fermenters from Michener: Acinetobacter baumannii and Stenotrophomonas maltophilia. Both are tricky because they break the stereotype that every non-fermenter is oxidase positive, right?",
    },
    {
      id: "mb6-t09",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Bullseye! Both Acinetobacter baumannii and Stenotrophomonas maltophilia are OXIDASE NEGATIVE! Acinetobacter baumannii is strictly NON-motile and forms plump coccobacillary diplobacilli that resist decolorization, so on a Gram stain it impersonates Gram-positive cocci or Neisseria gonorrhoeae in vaginal and C S F smears! It even shows a purplish tint on MacConkey agar and causes nasty carbapenem-resistant I C U ventilator pneumonia.",
    },
    {
      id: "mb6-t10",
      speaker: "Sam",
      chapterIndex: 0,
      text: "And Stenotrophomonas maltophilia is oxidase negative, motile by a polar tuft of flagella, maltose oxidizing, and D N ase positive! For our twenty twenty-six Canadian C L S I update, it carries an intrinsic L one metallo-beta-lactamase making it naturally resistant to ALL carbapenems, so never report meropenem! Trimethoprim sulfamethoxazole is the drug of choice, and Burkholderia cepacia complex is the oxidase-positive, polymyxin-resistant cystic fibrosis nightmare that even grows in quaternary ammonium disinfectants!",
    },

    // ==================== CHAPTER 1 (10 turns: mb6-t11 .. mb6-t20) ====================
    {
      id: "mb6-t11",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "That was clinical bench poetry, Sam! Also tuck away one quick taxonomy patch: Flavobacterium meningosepticum, the premature infant meningitis pathogen in Michener, is now named Elizabethkingia meningoseptica. Now let us pivot into Chapter One and our second analogy: the Picky Gourmet Guests inside a Protective Air Curtain, covering Neisseria and Moraxella catarrhalis from Michener Module Three Unit Three!",
    },
    {
      id: "mb6-t12",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Neisseria gonorrhoeae, Neisseria meningitidis, and Moraxella catarrhalis all look identical under oil immersion: kidney-bean shaped Gram-negative diplococci with flattened adjacent sides, strict aerobes, oxidase positive, and catalase positive. How does a Canadian technologist tell them apart without getting burned?",
    },
    {
      id: "mb6-t13",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Start at collection and primary media! Neisseria gonorrhoeae is a total diva: it dies from drying, cold temperatures, and fatty acids in cotton or calcium alginate swabs, so collect with Dacron or Rayon swabs and never refrigerate! Because genital, pharyngeal, and rectal swabs swarm with normal flora, plate onto selective Modified Thayer-Martin, Martin-Lewis, or New York City agar in three to seven percent carbon dioxide with humidity at thirty-five to thirty-seven degrees Celsius.",
    },
    {
      id: "mb6-t14",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Hold on! On a direct Gram stain, when can I actually call intracellular Gram-negative diplococci inside neutrophils presumptive for gonorrhea, and when is that a classic CAMLPR exam trap?",
    },
    {
      id: "mb6-t15",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "In a SYMPTOMATIC MALE urethral discharge smear, intracellular Gram-negative diplococci inside neutrophils is over ninety-five percent sensitive and specific for Neisseria gonorrhoeae! In a FEMALE endocervical, rectal, or throat smear, NEVER rely on Gram stain alone, because normal commensal Neisseria, Moraxella, Kingella, and Acinetobacter look identical! Always confirm with N A A T or selective culture.",
    },
    {
      id: "mb6-t16",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Speaking of N A A T, give me the twenty twenty-six Canadian update! Since nucleic acid amplification tests detect both Neisseria gonorrhoeae and Chlamydia trachomatis from simple urine or swabs even when organisms die in transit, why do Canadian labs still culture gonorrhea at all?",
    },
    {
      id: "mb6-t17",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Three high-yield reasons every CAMLPR candidate must nail! First, antimicrobial resistance surveillance for ceftriaxone, azithromycin, and ciprofloxacin requires live cultured isolates! Second, test-of-cure in suspected treatment failure requires culture because N A A T stays positive for weeks from dead residual D N A. Third, medico-legal and sexual assault investigations still demand validated culture or specific legal protocols! Plus gonorrhea is mandatorily reportable to Canadian Public Health.",
    },
    {
      id: "mb6-t18",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Now run me through the biochemical sugar ladder on C T A or rapid carbohydrate utilization once colonies grow on Modified Thayer-Martin agar!",
    },
    {
      id: "mb6-t19",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Super easy mnemonic! Neisseria gonorrhoeae oxidizes GLUCOSE ONLY and bubbles rapidly and briskly in thirty percent Superoxol hydrogen peroxide. Neisseria meningitidis oxidizes GLUCOSE AND MALTOSE with weak Superoxol bubbling and forms smooth mucoid encapsulated colonies on blood and chocolate agar. Commensal Neisseria lactamica also grows on selective media, oxidizing glucose, maltose, AND LACTOSE, making it O N P G positive!",
    },
    {
      id: "mb6-t20",
      speaker: "Sam",
      chapterIndex: 1,
      text: "And Moraxella catarrhalis is the Canadian hockey star! Its opaque gray colony glides intact across the agar like a hockey puck when nudged with a loop, breaks into chunks when teased, produces NO acid from any sugar, is D N ase positive and butyrate esterase or tributyrin positive, and eighty-five percent or more make beta-lactamase detected by nitrocefin! Plus whenever we suspect Neisseria meningitidis from C S F or blood, work inside a certified Class Two biological safety cabinet to prevent lab-acquired aerosol meningococcemia, phone a STAT critical alert, and note Canada now offers conjugate Men-C, Men-A-C-W-Y, and protein Men-B vaccines!",
    },

    // ==================== CHAPTER 2 (10 turns: mb6-t21 .. mb6-t30) ====================
    {
      id: "mb6-t21",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Outstanding biosafety catch on Neisseria meningitidis, Sam! Now let us enter Chapter Two: the remaining picky gourmet guests from Michener Module Five Unit One, starting with Haemophilus! Why does Haemophilus influenzae refuse to grow on routine five percent sheep blood agar yet grow happily on Chocolate agar?",
    },
    {
      id: "mb6-t22",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Because Haemophilus influenzae needs BOTH Factor X, which is heat-stable hemin, AND Factor V, which is heat-labile N A D! Intact sheep red blood cells lock Factor V inside, and sheep blood actually contains N A D ase enzymes that destroy free Factor V. Heating blood to eighty-five degrees Celsius to make Chocolate agar bursts the red cells open, releases both X and V, and inactivates N A D ase!",
    },
    {
      id: "mb6-t23",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Spot on! And on sheep blood agar you can still coax Haemophilus influenzae to grow using a Staph streak! Beta-hemolytic Staphylococcus aureus lyses the sheep red cells to release Factor X and secretes extra Factor V into the agar, so pinpoint translucent Haemophilus colonies satellite right alongside the Staph line like tiny moons orbiting a planet!",
    },
    {
      id: "mb6-t24",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Wait, Michener warned about a sneaky technical error when running X, V, and X V paper strips on trypticase soy agar. What happens if a technologist digs into the Chocolate agar plate while picking colonies?",
    },
    {
      id: "mb6-t25",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Classic CAMLPR troubleshooting question! Digging into Chocolate agar carries over trace hemin, Factor X, onto the test lawn! Suddenly true Haemophilus influenzae grows around BOTH the V disk AND the X V disk, tricking you into misidentifying it as harmless Haemophilus parainfluenzae! That is why you suspend lightly picked colonies in saline AND why the delta-aminolevulinic acid porphyrin test is far more reliable!",
    },
    {
      id: "mb6-t26",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Walk me through the porphyrin test direction, because students flip positive and negative constantly! Which Haemophilus species fluoresces red-orange under ultraviolet Wood lamp?",
    },
    {
      id: "mb6-t27",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Remember it as a bakery check! If a bacterium can bake its own hemin from delta-A L A substrate, it lights up with bright red-orange porphyrin fluorescence, meaning porphyrin POSITIVE equals does NOT need external Factor X, like Haemophilus parainfluenzae! Haemophilus influenzae lacks those enzymes, so it stays dark, porphyrin NEGATIVE, proving it MUST have Factor X! Then check horse or rabbit blood hemolysis to separate non-hemolytic Haemophilus influenzae from beta-hemolytic Haemophilus haemolyticus, and run a nitrocefin beta-lactamase disk since about one third are ampicillin resistant!",
    },
    {
      id: "mb6-t28",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Also note Haemophilus ducreyi needs Factor X ONLY and causes painful genital chancroid ulcers, while conjugate H i b vaccination slashed childhood serotype b meningitis and epiglottitis in Canada by over ninety-five percent! Now jump to Bordetella pertussis and Legionella pneumophila. What makes each one uniquely fussy?",
    },
    {
      id: "mb6-t29",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Bordetella pertussis causes whooping cough across catarrhal, paroxysmal, and convalescent stages, and binds strictly to ciliated nasopharyngeal cells, so ALWAYS collect a nasopharyngeal swab or aspirate, never a throat swab! In twenty twenty-six Canadian labs, rapid real-time P C R is first-line and replaces insensitive direct fluorescent antibody testing. For culture, use charcoal horse-blood Regan-Lowe agar with cephalexin, stable for eight weeks unlike five-day Bordet-Gengou, incubated in moist ambient air with NO added carbon dioxide for seven to twelve days to see shiny mercury-drop or mother-of-pearl colonies!",
    },
    {
      id: "mb6-t30",
      speaker: "Sam",
      chapterIndex: 2,
      text: "And Legionella pneumophila hides in warm cooling towers, showers, and hospital plumbing aerosols with zero person-to-person spread! It stains poorly on Gram stain, refuses blood and MacConkey agar, and demands L-cysteine and ferric iron on buffered charcoal yeast extract agar, B C Y E alpha, forming faceted cut-glass colonies. Crucial twenty twenty-six Canadian pearl: rapid urinary antigen detects ONLY Legionella pneumophila serogroup one, so never rule out legionellosis on a negative urine antigen alone; run B C Y E culture or P C R, and never reject Legionella sputum via Murray-Washington epithelial cell criteria! Also remember cat-bite Pasteurella multocida, oxidase and indole positive with no MacConkey growth and penicillin susceptible, plus slow blood-culture H A C E K endocarditis rods like agar-pitting, bleach-smelling Eikenella corrodens!",
    },

    // ==================== CHAPTER 3 (10 turns: mb6-t31 .. mb6-t40) ====================
    {
      id: "mb6-t31",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "You nailed every fastidious Gram-negative pearl! Now let us shift into Chapter Three from Michener Module Seven Unit Two: the Curved and Aquatic Gram-Negatives! Picture two vivid travel scenes: seagulls darting over a hot forty-two degree barbecue grill for Campylobacter, and salty comma-shaped surfers riding alkaline ocean waves for Vibrio!",
    },
    {
      id: "mb6-t32",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Michener notes that roughly two hundred thousand Canadians get Campylobacter enteritis every year, mostly from undercooked poultry or raw milk! Why can I not just incubate a Campylobacter stool plate in my regular carbon dioxide candle jar at thirty-five degrees?",
    },
    {
      id: "mb6-t33",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Because a candle jar still leaves seventeen to nineteen percent oxygen, which kills microaerophilic Campylobacter! Pathogenic Campylobacter jejuni needs a strict microaerophilic mix of five percent oxygen, ten percent carbon dioxide, and eighty-five percent nitrogen using a Campy Gas Pak system, plated onto selective Campy-B A P or Skirrow agar from Cary-Blair stool transport, and incubated at forty-two degrees Celsius for forty-eight hours to suppress normal fecal flora!",
    },
    {
      id: "mb6-t34",
      speaker: "Sam",
      chapterIndex: 3,
      text: "And once those wet, spreading gray-pink colonies grow on Campy-B A P, what are the three Michener screening tests plus the single definitive test that separates Campylobacter jejuni from Campylobacter coli?",
    },
    {
      id: "mb6-t35",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "The three screening tests are oxidase positive, rapid darting motility on wet mount or darkfield microscopy, and faint curved S-shaped or gull-wing Gram-negative rods. Always counterstain with carbol fuchsin instead of safranin because Campylobacter takes up safranin poorly! Then the ONE classic biochemical test separating Campylobacter jejuni from Campylobacter coli is HIPPURATE HYDROLYSIS: Campylobacter jejuni is hippurate POSITIVE, while Campylobacter coli and nalidixic-acid-resistant Campylobacter lari are hippurate NEGATIVE!",
    },
    {
      id: "mb6-t36",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Quick contrast with Helicobacter pylori! It causes chronic antral gastritis and peptic ulcers, looks like curved U-shaped gull-wings on gastric biopsy, and needs microaerophilic humidity at thirty-five to thirty-seven degrees, EXCEPT cephalothin in Blaser Campy-B A P inhibits it, so use Skirrow or Modified Thayer-Martin! And its superstar clue is an EXTREMELY RAPID UREASE reaction within minutes, powering the modern urea breath test and noninvasive stool antigen assays!",
    },
    {
      id: "mb6-t37",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Spot on! Now let those salty comma surfers roll in: genus Vibrio! Unlike Campylobacter, Vibrio species are oxidase-positive FERMENTERS with polar flagella that love alkaline p H eight point five to nine point five and tolerate salt. When a traveler returns with explosive gray mucus-flecked rice-water stool or someone eats raw shellfish, what selective agar do you pull out?",
    },
    {
      id: "mb6-t38",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Thiosulfate Citrate Bile Salts Sucrose agar, T C B S! Sucrose-fermenting Vibrio cholerae produces bright YELLOW colonies on T C B S, grows in zero percent sodium chloride broth because it is non-halophilic, forms a sticky mucoid string in zero point five percent sodium deoxycholate on the string test, and is SUSCEPTIBLE to the vibriostatic compound O one twenty-nine!",
    },
    {
      id: "mb6-t39",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "And contrast that with the two big halophilic seafood Vibrios! Both Vibrio parahaemolyticus from undercooked shrimp and crab, and Vibrio vulnificus from raw oysters or seawater wounds that causes fifty percent fatal septicemia in liver disease patients, are sucrose NEGATIVE, so they form GREEN colonies on T C B S and REQUIRE sodium chloride to grow! Watch one sneaky trap: Vibrio alginolyticus tolerates up to ten percent salt and also turns T C B S yellow!",
    },
    {
      id: "mb6-t40",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Wait, what about freshwater cousin Aeromonas hydrophila and reptile-water neighbor Plesiomonas shigelloides? Both are oxidase-positive glucose fermenters that grow on MacConkey agar and impersonate Enterobacterales! How do I split Aeromonas from Vibrio and E. coli?",
    },

    // ==================== CHAPTER 4 (10 turns: mb6-t41 .. mb6-t50) ====================
    {
      id: "mb6-t41",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Two super-clean bench splits! First, an instant oxidase spot test separates oxidase-positive Aeromonas hydrophila and Plesiomonas shigelloides from oxidase-negative Enterobacterales like E. coli and Shigella! Second, to separate Aeromonas hydrophila from Vibrio: Aeromonas is string-test NEGATIVE, does not require salt, grows on ampicillin blood agar and C I N agar, and is RESISTANT to O one twenty-nine! Meanwhile Plesiomonas shigelloides is O one twenty-nine susceptible, inositol positive, and non-lactose fermenting on MacConkey, and violet-pigmented Chromobacterium violaceum is an oxidase-positive fermenter from soil and water!",
    },
    {
      id: "mb6-t42",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Awesome! Now we hit the highest-stakes biosafety chapter in all of Clinical Microbiology: Chapter Four, our third analogy, the Fine-Sand Red Alert Vault for Canadian Risk Group Three Zoonotic Sentinel Rule-Outs! Under the Public Health Agency of Canada Canadian Biosafety Standard Third Edition, which Gram-negative pathogens trigger an immediate STOP on the open bench?",
    },
    {
      id: "mb6-t43",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Four high-consequence Risk Group Three Gram-negative agents every Canadian technologist must recognize on sight: Brucella species, Francisella tularensis, Burkholderia pseudomallei, and Burkholderia mallei! In fact, Brucella and Francisella rank right at the top of all laboratory-acquired bacterial infections worldwide, almost always because a technologist worked up an unsuspecting blood culture on the open bench!",
    },
    {
      id: "mb6-t44",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Let us walk through Brucella first! Who gets brucellosis, also called undulant fever or Malta fever, and what microscopic trigger makes my alarm sirens blare?",
    },
    {
      id: "mb6-t45",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Think veterinarians, abattoir workers, livestock handlers, or travelers who consumed unpasteurized goat cheese or raw milk. Brucella abortus comes from cattle, Brucella melitensis from goats and sheep, Brucella suis from pigs or northern Canadian caribou, and Brucella canis from dogs! A blood or bone marrow culture flags late, shows NO MacConkey growth, grows tiny translucent non-hemolytic colonies on blood or chocolate agar at forty-eight hours, and looks like TINY faintly staining Gram-negative coccobacilli resembling FINE SAND!",
    },
    {
      id: "mb6-t46",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Fine sand on Gram stain, slow growth, zero growth on MacConkey! What minimal safe checks inside a certified Class Two biological safety cabinet confirm we have a suspect Brucella sentinel rule-out?",
    },
    {
      id: "mb6-t47",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Inside a certified Class Two biological safety cabinet ONLY, Brucella is strictly non-motile, catalase positive, oxidase positive, and famously RAPID UREASE POSITIVE, often turning Christensen urea slant pink within fifteen minutes to two hours! The second you see tiny fine-sand Gram-negative coccobacilli that are oxidase positive and rapid urease positive, STOP IMMEDIATELY! NEVER sniff the plate, NEVER spot it onto MALDI-TOF, and NEVER load a Vitek or commercial panel!",
    },
    {
      id: "mb6-t48",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Wait, why is MALDI-TOF or Vitek doubly dangerous for Brucella and Francisella?",
    },
    {
      id: "mb6-t49",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Double catastrophe! First, vortexing suspensions and spotting open targets launches infectious aerosols straight into lab air, where just ten to one hundred organisms can infect a bench! Second, routine commercial databases lack select-agent libraries and routinely MISIDENTIFY Brucella as harmless Ochrobactrum anthropi, and Francisella tularensis as Haemophilus or Actinobacillus, delaying alerts and exposing every worker on shift!",
    },
    {
      id: "mb6-t50",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Now compare Francisella tularensis and the Risk Group Three Burkholderia twins! Francisella tularensis causes ulceroglandular tularemia from rabbits, ticks, or deerflies, penetrates intact skin so gloves and Class Two B S C containment are mandatory, grows slowly ONLY on cysteine-enriched Chocolate agar with IsoVitaleX or B C Y E, and is OXIDASE NEGATIVE, weakly catalase positive, UREASE NEGATIVE, and beta-lactamase positive! Meanwhile Burkholderia pseudomallei melioidosis and non-motile Burkholderia mallei glanders show bipolar safety-pin staining, oxidase positivity, and polymyxin and gentamicin resistance. For ALL four Risk Group Three agents: tape plates shut inside the Class Two B S C, alert your supervisor, medical microbiologist, and Provincial Lab or N M L Winnipeg, and ship T D G Category A, U N two eight one four, P six twenty!",
    },

    // ==================== CHAPTER 5 (10 turns: mb6-t51 .. mb6-t60) ====================
    {
      id: "mb6-t51",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Flawless sentinel command, Sam! Before our five-question oral CAMLPR drill, recap our four twenty twenty-six Canadian patches: Stenotrophomonas is intrinsically carbapenem resistant with trimethoprim sulfamethoxazole first-line; N A A T leads gonorrhea screening while culture stays vital for resistance surveillance and legal cases; Legionella urine antigen catches serogroup one only; and suspect Risk Group Three Brucella, Francisella, or Burkholderia get zero sniffing and zero MALDI-TOF, sealed in a Class Two B S C and shipped Category A U N two eight one four to Provincial Lab or N M L Winnipeg! Ready, Sam?",
    },
    {
      id: "mb6-t52",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Born ready, Maya! Fire all five CAMLPR bench questions at me and try to trip me up!",
    },
    {
      id: "mb6-t53",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Question One! An intensive care respiratory culture grows an oxidase-negative, non-fermenting Gram-negative rod that is motile by polar flagella, D N ase positive, and oxidizes maltose. A resident asks why meropenem is not reported on the susceptibility panel. Name the organism, explain why meropenem is suppressed, and give the drug of choice!",
    },
    {
      id: "mb6-t54",
      speaker: "Sam",
      chapterIndex: 5,
      text: "That is Stenotrophomonas maltophilia! We never report meropenem or any carbapenem because Stenotrophomonas carries an intrinsic chromosomal L one metallo-beta-lactamase making carbapenems clinically useless. The drug of choice is trimethoprim sulfamethoxazole!",
    },
    {
      id: "mb6-t55",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "One for one! Question Two! A technologist sets up X, V, and X V factor strips on a suspected Haemophilus influenzae isolate from C S F, accidentally digs a tiny fleck of Chocolate agar onto the swab, and sees growth around BOTH the V disk and the X V disk. What false identification did that cause, and what superior test eliminates media carryover completely?",
    },
    {
      id: "mb6-t56",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Carrying over hemin Factor X from Chocolate agar let Haemophilus influenzae grow around the V disk too, causing a FALSE identification as Haemophilus parainfluenzae! The superior fix is the delta-A L A porphyrin test: true Haemophilus influenzae cannot synthesize heme and stays porphyrin NEGATIVE with no red-orange ultraviolet fluorescence!",
    },
    {
      id: "mb6-t57",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Two for two! Question Three! A sixty-five-year-old smoker with severe pneumonia and a serum sodium of one twenty-seven millimoles per liter tests NEGATIVE on a rapid urinary Legionella antigen assay. Can the lab rule out legionellosis, and what culture agar and specimen rejection rule apply?",
    },
    {
      id: "mb6-t58",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Never rule out legionellosis on a negative urine antigen! Urinary antigen detects ONLY Legionella pneumophila serogroup one! You still need P C R or culture on buffered charcoal yeast extract agar, B C Y E alpha containing L-cysteine and ferric iron, and you do NOT apply Murray-Washington squamous epithelial cell rejection criteria to sputum submitted for Legionella!",
    },
    {
      id: "mb6-t59",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Three for three! Close it out with Questions Four and Five together! First, separate Campylobacter jejuni from Campylobacter coli AND separate Vibrio cholerae from Aeromonas hydrophila. Second, a traveler who ate unpasteurized goat cheese yields slow tiny fine-sand Gram-negative coccobacilli with no MacConkey growth turning urea pink in thirty minutes; give me your exact Canadian biosafety sequence!",
    },
    {
      id: "mb6-t60",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Locked and loaded! Question Four: Campylobacter jejuni grows at forty-two degrees Celsius microaerophilically and is HIPPURATE HYDROLYSIS POSITIVE versus hippurate-negative Campylobacter coli; meanwhile Vibrio cholerae forms YELLOW sucrose-positive colonies on T C B S, is string-test positive, grows in zero percent salt, and is O one twenty-nine SUSCEPTIBLE, whereas Aeromonas hydrophila is string-test negative and O one twenty-nine RESISTANT! Question Five: tiny fine-sand Gram-negative coccobacilli with no MacConkey growth and rapid urease means Risk Group Three BRUCELLA! Move immediately into a certified Class Two biological safety cabinet, DO NOT sniff plates, DO NOT run MALDI-TOF or Vitek, tape plates shut, notify leadership and Provincial Lab or N M L Winnipeg, and ship T D G Category A U N two eight one four! Thanks Dr. Maya, every non-fermenter, fastidious guest, and zoonotic alarm is crystal clear!",
    },
  ],
  analogies: [
    {
      id: "mb6-a1",
      title:
        "Glucose Non-Fermenters: Pseudomonas, Acinetobacter, Stenotrophomonas & Burkholderia",
      metaphorTitle: "The Hospital Pool Party & Armored Resistance Fortresses",
      everydayParallel:
        "Picture four rugged party-crashers camping inside damp hospital plumbing, flower vases, ventilator tubing, and even disinfectant bottles—refusing to ferment sugar like Enterobacterales! The neon-green grape-scented VIP swimming in a steaming 42°C hot tub is Pseudomonas aeruginosa; the plump, motionless twin wearing a Gram-positive/Neisseria disguise is Acinetobacter baumannii; the carbapenem-proof fortress guarded by an L1 shield that ONLY opens to a TMP-SMX key is Stenotrophomonas maltophilia; and the QUAT-swimming cystic fibrosis dreadnought is Burkholderia cepacia complex.",
      labReality:
        "Non-fermenting Gram-negative rods are strict aerobes that either oxidize glucose (O/F +/−) or are asaccharolytic (K/NC on TSI). Pseudomonas aeruginosa (~66% of clinical non-fermenters) is oxidase(+), motile (single polar flagellum), grows at 42°C and on cetrimide agar, produces grape-like odor (2-aminoacetophenone) and blue-green pyocyanin + fluorescent yellow pyoverdin (metallic sheen), and requires antipseudomonal β-lactams or TDM-monitored aminoglycosides (tobramycin/amikacin) due to a 100× less permeable outer membrane. Acinetobacter baumannii (2nd most common) is OXIDASE(−), NON-motile, plump diplobacilli that resist decolorization (mimicking Gram-positive cocci or N. gonorrhoeae!) with lavender-purple growth on MacConkey. Stenotrophomonas maltophilia (3rd most common) is OXIDASE(−), motile (polar tuft), maltose-oxidizing, DNase(+), and intrinsically carbapenem-resistant (L1 metallo-β-lactamase) with TMP-SMX as drug of choice. Burkholderia cepacia complex (oxidase+, motile, polymyxin-R, thrives in QUATs) heralds severe prognosis in cystic fibrosis (BCSA selective agar).",
      svgType: "nonfermenters-fastidious",
      keyTakeaways: [
        "P. aeruginosa: Oxidase(+), 42°C(+), single polar flagellum, grape odor, pyocyanin (blue) + pyoverdin (yellow-green), cetrimide(+); monitor aminoglycoside drug levels & creatinine (µmol/L)!",
        "Acinetobacter baumannii: OXIDASE(−), NON-motile, plump GN diplobacilli resisting decolorization (mimics GP cocci or N. gonorrhoeae in vaginal/CSF smears!); major CRAB ICU pathogen.",
        "Stenotrophomonas maltophilia: OXIDASE(−), motile (polar tuft), DNase(+), maltose(+), intrinsic carbapenem-R (L1 enzyme — NEVER report meropenem/imipenem!) → TMP-SMX drug of choice!",
        "Burkholderia cepacia complex: Oxidase(+), polymyxin/colistin-R, grows in QUAT disinfectants & saline; catastrophic CF lung pathogen ('cepacia syndrome') requiring strict patient segregation.",
        "Opportunists update: Alcaligenes (oxidase+, peritrichous, asaccharolytic) and Elizabethkingia meningoseptica (formerly Flavobacterium meningosepticum — premature neonatal meningitis ~50% mortality).",
      ],
      canadaUpdate2026: {
        title:
          "2026 CLSI M100 Stenotrophomonas AST Updates, Intrinsic Carbapenem Suppression & Modern Taxonomy",
        legacyNote:
          "Older bench guidelines routinely tested ceftazidime, chloramphenicol, or ticarcillin-clavulanate against Stenotrophomonas maltophilia, sometimes misreported carbapenems, and called neonatal sepsis isolates Flavobacterium meningosepticum.",
        modernRule:
          "Current Canadian CLSI M100 standards enforce automatic suppression/intrinsic resistance for ALL carbapenems on Stenotrophomonas maltophilia, prioritize TMP-SMX alongside minocycline, levofloxacin, and cefiderocol (retiring standalone ceftazidime/chloramphenicol breakpoints), isolate CF Burkholderia cepacia complex on BCSA agar, and report Elizabethkingia meningoseptica.",
      },
      sourceCitation:
        "Michener MI905 Module 7 Unit 1: Pseudomonas and Related Organisms (2023, pp. 4–12); CLSI M100 (2024–2026); CAMLPR DACUM PT-6, EI-1, EI-5.",
    },
    {
      id: "mb6-a2",
      title:
        "Fastidious Gram-Negatives: Neisseria, Moraxella, Haemophilus, Bordetella & Legionella",
      metaphorTitle: "Picky Gourmet Guests Behind a Protective Air Curtain",
      everydayParallel:
        "Imagine five VIP restaurant guests who refuse ordinary cafeteria food (MacConkey and plain blood agar) and each demand a custom chef's plate! Neisseria diplococci demand warm humid 5% CO₂ and antibiotic bodyguards (MTM/NYC) while Moraxella slides intact across the plate like a Canadian hockey puck; Haemophilus demands hot 85°C Chocolate soup bursting with Factors X and V (or orbits a S. aureus waiter); Bordetella pertussis hides high in ciliated nasopharyngeal cells needing charcoal Regan-Lowe; and Legionella demands a cysteine-iron BCYE steak served out of warm cooling-tower mist!",
      labReality:
        "Neisseria gonorrhoeae (kidney-bean GN diplococci, oxidase+, catalase+, Dacron/Rayon swabs, MTM/NYC in 3–7% CO₂, brisk 30% Superoxol+, GLUCOSE ONLY) contrasts with encapsulated N. meningitidis (grows on SBA/Choc, weak Superoxol, GLUCOSE + MALTOSE, STAT CSF/blood emergency — manipulate inside a Class II BSC!), commensal N. lactamica (MTM+, Glu+Malt+LACTOSE/ONPG+), and Moraxella catarrhalis (hockey-puck colony, ASACCHAROLYTIC, DNase+, butyrate esterase/tributyrin+, ~85–90% β-lactamase+ via nitrocefin). Haemophilus influenzae (mousy odor, 5–10% CO₂) needs BOTH X (hemin) + V (NAD) — Chocolate agar (85°C lysis destroys sheep NADase) or S. aureus satellitism; confirm X-requirement via δ-ALA Porphyrin test (porphyrin-NEGATIVE = needs X = H. influenzae; porphyrin-POSITIVE = makes own heme = H. parainfluenzae, avoiding Chocolate-agar carryover errors!) and test nitrocefin β-lactamase (~36% ampicillin-R). Bordetella pertussis needs NP swabs/aspirates (ciliated epithelium), Regan-Lowe agar (charcoal + horse blood + cephalexin, moist ambient air, NO CO₂, 7–12d, mercury-drop colonies) or first-line PCR. Legionella pneumophila requires L-cysteine + ferric iron on BCYE-α (cut-glass colonies, hold 14d; do NOT reject sputum via Murray-Washington!). Also note cat/dog bite Pasteurella multocida (SBA+, Mac−, Ox+, Indole+, Pen-S) and slow blood-culture HACEK endocarditis organisms.",
      svgType: "bsc-airflow",
      keyTakeaways: [
        "Direct Gram stain intracellular GNDC in PMNs is >95% specific ONLY in symptomatic MALE urethral smears — NEVER diagnose female endocervical, rectal, or throat GC by Gram stain alone!",
        "Sugar & Enzyme Map: N. gonorrhoeae = Glu ONLY + brisk Superoxol; N. meningitidis = Glu + Malt (Class II BSC!); N. lactamica = Glu + Malt + Lac; M. catarrhalis = Asaccharolytic + Hockey-Puck + DNase(+) + Butyrate(+).",
        "Haemophilus Porphyrin Gold Rule: Porphyrin NEGATIVE (no UV red fluorescence) = CANNOT make heme = NEEDS X (H. influenzae); Porphyrin POSITIVE (bright red UV) = V-only (H. parainfluenzae) — eliminates X/V strip media carryover!",
        "Bordetella pertussis: Collect NP swab/aspirate (NEVER throat swab!); Regan-Lowe (8-wk shelf life, moist ambient air, NO CO₂) + 2026 first-line real-time PCR (replaces DFA); macrolide therapy.",
        "Legionella pneumophila: BCYE-α (L-cysteine + iron, cut-glass colonies, check cysteine dependence); urinary Ag detects SEROGROUP 1 ONLY — always pair with BCYE culture/PCR in severe CAP!",
      ],
      canadaUpdate2026: {
        title:
          "2026 Canadian NAAT-First STI Testing with AMR Culture, Legionella Serogroup 1 Caveat & MenB Vaccines",
        legacyNote:
          "Older MI905 tutorials treated culture as the routine frontline diagnostic for GC, used DFA alongside culture for pertussis, lacked serogroup B meningococcal vaccines, and underemphasized serogroup limits of Legionella urine antigen.",
        modernRule:
          "In 2026 Canada, NAAT (PCR/TMA) is first-line for routine N. gonorrhoeae/C. trachomatis screening and B. pertussis detection (replacing DFA), while GC CULTURE remains indispensable for AMR surveillance (ceftriaxone/azithromycin), treatment failure test-of-cure, and medico-legal cases. Legionella urinary antigen detects ONLY L. pneumophila serogroup 1 (~80–85%), so BCYE-α culture/PCR stays vital. Canada also deploys conjugate Men-C/Men-ACWY and protein-based MenB vaccines, plus mandatory Class II BSC handling for suspect N. meningitidis isolates.",
      },
      sourceCitation:
        "Michener MI905 Module 3 Unit 3 (2023, pp. 6–18) & Module 5 Unit 1 (2023, pp. 8–29, 33–38); PHAC Canadian STI & Legionellosis Surveillance Guidelines; CAMLPR PT-5, PT-10, SF-4.",
    },
    {
      id: "mb6-a3",
      title:
        "Curved Microaerophilic / Aquatic Gram-Negatives & Canadian RG3 Zoonotic Sentinel Rule-Outs",
      metaphorTitle: "Seagulls at 42°C, Salty Comma Surfers & The Fine-Sand Red Alert Vault",
      everydayParallel:
        "First, picture seagulls darting across a hot 42°C low-oxygen barbecue grill (Campylobacter jejuni) while salty comma-shaped surfers carve bright yellow sucrose waves on TCBS agar (Vibrio cholerae). Then slam on the emergency vault brakes for our deadliest microbiology trap: tiny, faintly staining Gram-negative coccobacilli looking like grains of FINE SAND on a slow blood culture! Treating that plate casually on the open bench—sniffing it or spotting it on MALDI-TOF—is like opening a pressurized aerosol canister of Risk Group 3 Brucella or Francisella right in your face!",
      labReality:
        "Campylobacter jejuni (~200,000 Canadians/year, poultry/raw milk, Cary-Blair transport) requires 42°C microaerophilic incubation (5% O₂, 10% CO₂, 85% N₂ — candle jars fail at 17–19% O₂!) on Campy-BAP or Skirrow agar, shows carbol-fuchsin gull-wing rods, darting motility, oxidase(+), catalase(+), and HIPPURATE HYDROLYSIS(+) (separating C. jejuni from hippurate− C. coli and nalidixic-R C. lari). Helicobacter pylori (gastric biopsy, inhibited by cephalothin in Campy-BAP, Skirrow/MTM, 35–37°C microaerophilic humid) is EXTREMELY RAPID UREASE(+). Vibrio cholerae ('rice-water' stool, alkaline pH 8.5–9.5) is oxidase(+), fermenter, TCBS YELLOW (sucrose+), grows in 0% NaCl, STRING TEST(+) (0.5% sodium deoxycholate), and O/129-SUSCEPTIBLE — vs. halophilic TCBS GREEN V. parahaemolyticus & V. vulnificus (~50% sepsis mortality), and freshwater Aeromonas hydrophila (oxidase+, CIN/Amp-BA, string−, O/129-RESISTANT) or Plesiomonas shigelloides (oxidase+, NLF, O/129-S). Finally, Canadian RG3 Zoonotic Sentinels — Brucella spp. (unpasteurized dairy/vet, fine-sand tiny GN coccobacilli, Mac−, Ox+, RAPID UREASE+), Francisella tularensis (rabbits/ticks, ulceroglandular, tiny GN coccobacilli, Mac−/SBA−, cysteine Choc-IsoVitaleX/BCYE ONLY, OXIDASE−, UREASE−, β-lactamase+), and Burkholderia pseudomallei / B. mallei (melioidosis/glanders, bipolar 'safety-pin', Ox+, polymyxin/gentamicin-R) — demand IMMEDIATE Class II BSC containment, ZERO plate sniffing, ZERO MALDI-TOF or Vitek/automated ID, Provincial PHL / NML Winnipeg referral, and TDG Category A (UN 2814) shipping!",
      svgType: "biosafety-levels",
      keyTakeaways: [
        "Campylobacter jejuni: 42°C microaerophilic (5% O₂ / 10% CO₂ / 85% N₂ — NO candle jar!), carbol fuchsin gull-wing rods, darting motility, Ox(+), Cat(+), HIPPURATE(+) vs. hippurate(−) C. coli.",
        "Vibrio vs. Aeromonas: V. cholerae = TCBS YELLOW, 0% NaCl(+), String(+), O/129-S; V. parahaemolyticus/V. vulnificus = TCBS GREEN, halophilic; Aeromonas = Ox(+), CIN/Amp-BA, String(−), O/129-R!",
        "RG3 Brucella (#1 lab-acquired bacterial aerosol!): Slow ≥48h, Mac(−), tiny 'fine sand' GN coccobacilli, non-motile, Cat(+), Ox(+), RAPID UREASE(+) (15 min–2 hr).",
        "RG3 Francisella tularensis: Rabbits/ticks (ulceroglandular), penetrates intact skin, Mac(−)/SBA(−), grows ONLY on cysteine-enriched Choc/BCYE, OXIDASE(−), UREASE(−), β-lactamase(+).",
        "CANADIAN RG3 STOP RULE: Move straight to Class II BSC, DO NOT sniff plates, DO NOT put on MALDI-TOF (misIDs Brucella as Ochrobactrum!) or Vitek, tape shut, alert PHL/NML Winnipeg, ship TDG Cat A UN 2814!",
      ],
      canadaUpdate2026: {
        title:
          "2026 PHAC CBS 3rd Ed. RG3 Sentinel Containment, MALDI-TOF MisID Prohibition & NML Winnipeg Referral",
        legacyNote:
          "Legacy clinical labs frequently sniffed plates for odor clues, attempted full biochemical or automated card ID on slow-growing Gram-negative coccobacilli on open benches, and lacked awareness of commercial MALDI-TOF select-agent database gaps.",
        modernRule:
          "Under PHAC Canadian Biosafety Standard (3rd Ed.) and CPHLN sentinel guidelines, frontline labs NEVER sniff open plates and NEVER run suspect Brucella, Francisella tularensis, or Burkholderia mallei/pseudomallei on open-bench MALDI-TOF MS (high aerosol hazard + commercial libraries misID Brucella as Ochrobactrum anthropi!) or Vitek/Phoenix panels. Tape plates shut inside a certified Class II BSC, notify leadership & Provincial PHL / NML Winnipeg, and ship strictly via Transport Canada TDG Category A (UN 2814, P620). Any open-bench exposure triggers immediate HPTA/PHAC incident reporting and Occupational Health prophylaxis.",
      },
      sourceCitation:
        "Michener MI905 Module 5 Unit 1 (pp. 30–36) & Module 7 Unit 2 (pp. 7–18); PHAC Canadian Biosafety Standard (3rd Ed.); CPHLN Sentinel Rule-Out & NML Winnipeg Guidelines; Transport Canada TDG UN 2814.",
    },
  ],
  decisionTrees: [
    {
      id: "mb6-tree-1",
      title:
        "Non-Fermenter & Fastidious Gram-Negative Bench ID Tree (Oxidase, MacConkey, X/V, MTM & BCYE)",
      subtitle:
        "Stepwise Canadian bench algorithm covering Pseudomonas, Acinetobacter, Stenotrophomonas, Burkholderia, Neisseria, Moraxella, Haemophilus, Bordetella, and Legionella.",
      dacumCodes: ["PT-5", "PT-6", "PT-10", "EI-1", "EI-5", "SF-4"],
      startNodeId: "start",
      nodes: {
        start: {
          id: "start",
          prompt:
            "A clinical specimen yields an aerobic Gram-negative isolate that does NOT ferment glucose (non-fermenter on TSI/O-F) OR fails to grow on MacConkey agar (fastidious). Check MacConkey agar growth first:",
          analogyHint:
            "Non-fermenters crash the MacConkey party easily; picky gourmet guests (Neisseria, Haemophilus, Bordetella, Legionella) reject MacConkey completely!",
          options: [
            {
              label:
                "GROWS readily on MacConkey agar (colorless/non-lactose fermenter or purplish tint; K/NC on TSI) → Glucose Non-Fermenting GNR branch.",
              nextId: "nf-oxidase",
              isBestPractice: true,
              feedback:
                "Classic glucose non-fermenter! Now run the single fastest split: cytochrome oxidase.",
            },
            {
              label:
                "NO growth on MacConkey agar (requires Chocolate agar, MTM/NYC, BCYE-α, or Regan-Lowe) → Fastidious Gram-Negative branch.",
              nextId: "fastidious-media",
              isBestPractice: true,
              feedback:
                "Fastidious Gram-negative pathogen! Check whether it grows on Chocolate agar/CO₂ or demands ultra-specialized media (BCYE-α / Regan-Lowe).",
            },
          ],
        },
        "nf-oxidase": {
          id: "nf-oxidase",
          prompt:
            "Your MacConkey-positive non-fermenting Gram-negative rod is tested with cytochrome oxidase reagent. Which reaction do you observe?",
          analogyHint:
            "Pseudomonas and Burkholderia turn purple (oxidase+); Acinetobacter and Stenotrophomonas stay colorless (oxidase−)!",
          options: [
            {
              label:
                "OXIDASE-POSITIVE (purple within 10 sec): check 42°C growth, grape odor, blue-green pigment (pyocyanin/pyoverdin), cetrimide agar, and polymyxin susceptibility.",
              nextId: "terminal-pseudomonas",
              isBestPractice: true,
              feedback:
                "Separates Pseudomonas aeruginosa (42°C+, grape odor, pyocyanin, cetrimide+) from Burkholderia cepacia complex (CF pathogen, polymyxin-R, BCSA+)!",
            },
            {
              label:
                "OXIDASE-NEGATIVE (no color change): evaluate motility, Gram morphology (plump diplobacilli vs. rods), DNase, and maltose oxidation.",
              nextId: "terminal-ox-neg-nf",
              isBestPractice: true,
              feedback:
                "Oxidase-negative non-fermenter! Splits directly into non-motile plump Acinetobacter baumannii vs. motile DNase(+) carbapenem-resistant Stenotrophomonas maltophilia!",
            },
          ],
        },
        "fastidious-media": {
          id: "fastidious-media",
          prompt:
            "Your MacConkey-negative fastidious isolate is examined across Chocolate agar (5% CO₂), Sheep Blood Agar, and specialized respiratory media. What growth pattern and Gram morphology appear?",
          analogyHint:
            "Kidney-bean diplococci (Neisseria/Moraxella) vs. tiny pleomorphic rods on Chocolate (Haemophilus) vs. NO growth on Chocolate/SBA (Legionella/Bordetella)!",
          options: [
            {
              label:
                "Grows on Chocolate agar (and/or MTM/NYC) in 3–7% CO₂: OXIDASE-POSITIVE, catalase-positive, kidney-bean GRAM-NEGATIVE DIPLOCOCCI.",
              nextId: "neisseria-sugars",
              isBestPractice: true,
              feedback:
                "Neisseria or Moraxella catarrhalis! Proceed to carbohydrate utilization, Superoxol, hockey-puck/DNase/butyrate esterase, and BSC safety check.",
            },
            {
              label:
                "Grows on Chocolate agar ONLY (no growth on plain SBA unless satelliting around S. aureus streak) in 5–10% CO₂: small pleomorphic Gram-negative coccobacilli with 'mousy/bleach' odor.",
              nextId: "haemophilus-xv",
              isBestPractice: true,
              feedback:
                "Genus Haemophilus! Proceed carefully to X/V factor testing and δ-ALA Porphyrin confirmation (avoiding Chocolate agar hemin carryover!).",
            },
            {
              label:
                "NO growth on standard SBA or Chocolate agar (or severe pneumonia / paroxysmal whooping cough requiring organism-specific selective media).",
              nextId: "terminal-bcye-rl",
              isBestPractice: true,
              feedback:
                "Ultra-fastidious respiratory pathogens: BCYE-α for Legionella pneumophila and Regan-Lowe / real-time PCR for Bordetella pertussis!",
            },
          ],
        },
        "neisseria-sugars": {
          id: "neisseria-sugars",
          prompt:
            "Your oxidase-positive, kidney-bean Gram-negative diplococci are evaluated by CTA/rapid carbohydrate utilization, 30% Superoxol, colony hockey-puck test, DNase, and butyrate esterase:",
          analogyHint:
            "G = Gonorrhoeae (Glucose only); M+G = Meningitidis (Maltose + Glucose); Zero sugars + hockey puck = Moraxella!",
          options: [
            {
              label:
                "MTM/NYC(+), brisk 30% Superoxol(+), GLUCOSE ONLY → N. gonorrhoeae; OR MTM/SBA/Choc(+), mucoid, GLUCOSE + MALTOSE → N. meningitidis (remember N. lactamica = Glu+Malt+LACTOSE/ONPG+!).",
              nextId: "terminal-neisseria",
              isBestPractice: true,
              feedback:
                "Exact carbohydrate separation! Remember Class II BSC handling for suspect N. meningitidis and 2026 NAAT-first / AMR-culture rules for GC!",
            },
            {
              label:
                "SBA/Choc/Nutrient agar(+) at 35°C, intact 'hockey-puck' colony glide, ASACCHAROLYTIC (no acid from any sugar), DNase-POSITIVE, butyrate esterase/tributyrin-POSITIVE.",
              nextId: "terminal-moraxella",
              isBestPractice: true,
              feedback:
                "Moraxella catarrhalis! Run a nitrocefin chromogenic cephalosporin β-lactamase test (~85–90%+ produce β-lactamase).",
            },
          ],
        },
        "haemophilus-xv": {
          id: "haemophilus-xv",
          prompt:
            "You need to speciate your Chocolate-only Haemophilus isolate (suspected H. influenzae vs. H. parainfluenzae) without falling into the Chocolate-agar carryover trap. Select the optimal Canadian bench workflow:",
          analogyHint:
            "Porphyrin-NEGATIVE (dark under UV) = CANNOT make own hemin = NEEDS X = Haemophilus influenzae!",
          options: [
            {
              label:
                "Prepare a light saline suspension (no dug-up Chocolate agar!) for X/V/XV strips on factor-free TSA AND confirm X-requirement via the δ-ALA Porphyrin test (no UV red fluorescence = porphyrin− = requires X!), check horse/rabbit BA hemolysis, and run nitrocefin β-lactamase.",
              nextId: "terminal-haemophilus",
              isBestPractice: true,
              feedback:
                "Gold-standard MI905 Haemophilus identification! Eliminates hemin carryover false-IDs cleanly.",
            },
            {
              label:
                "Sweep heavily across the Chocolate agar surface onto Mueller-Hinton agar with X/V disks and report ampicillin susceptible without running β-lactamase testing.",
              nextId: "haemophilus-xv",
              isBestPractice: false,
              feedback:
                "BENCH TRAP! Hemin carryover from Chocolate agar causes H. influenzae to grow around the V disk and misID as H. parainfluenzae, and ~36% of H. influenzae produce β-lactamase! Re-select the saline + δ-ALA porphyrin + nitrocefin workflow.",
            },
          ],
        },
        "terminal-pseudomonas": {
          id: "terminal-pseudomonas",
          prompt: "Oxidase-positive non-fermenter identification complete.",
          isTerminal: true,
          outcomeTitle:
            "Pseudomonas aeruginosa (42°C+, Grape Odor, Pyocyanin) vs. Burkholderia cepacia Complex",
          outcomeAction:
            "Confirm P. aeruginosa by oxidase(+), growth at 42°C, cetrimide agar positivity, single polar flagellum, fruity grape odor, and pyocyanin/pyoverdin green sheen (apyocyanogenic mucoid strains are common in CF!). Monitor aminoglycoside levels (tobramycin/amikacin) and serum creatinine (µmol/L). Contrast Burkholderia cepacia complex: oxidase(+) (often slow/weak), polymyxin/colistin-R, grows on BCSA and in QUAT disinfectants — critical CF pathogen requiring immediate infection-control segregation and TMP-SMX/ceftazidime/meropenem AST.",
          canadaRule:
            "Michener MI905 Module 7 Unit 1 (pp. 5–7) & CLSI M100; CAMLPR DACUM PT-6, EI-1, EI-5.",
        },
        "terminal-ox-neg-nf": {
          id: "terminal-ox-neg-nf",
          prompt: "Oxidase-negative non-fermenter differentiation and CLSI AST stewardship complete.",
          isTerminal: true,
          outcomeTitle:
            "Acinetobacter baumannii (Non-Motile Diplobacilli) vs. Stenotrophomonas maltophilia (Motile, DNase+, TMP-SMX!)",
          outcomeAction:
            "Separate the two major oxidase-negative non-fermenters immediately by motility & DNase: (1) Acinetobacter baumannii = strictly NON-MOTILE, DNase(−), plump GN coccobacilli/diplobacilli resisting decolorization (mimics GP cocci or N. gonorrhoeae in vaginal/CSF smears!) with purplish tint on MacConkey — screen for ICU carbapenem-resistant CRAB! (2) Stenotrophomonas maltophilia = MOTILE (polar tuft), DNase(+), maltose oxidizer — ALWAYS report when clinically significant, SUPPRESS ALL CARBAPENEMS (intrinsic chromosomal L1 metallo-β-lactamase!), and prioritize TMP-SMX alongside 2026 CLSI agents (minocycline, levofloxacin, cefiderocol).",
          canadaRule:
            "Michener MI905 Module 7 Unit 1 (p. 7, 11) & 2024–2026 CLSI M100 Intrinsic Carbapenem Resistance Rules; CAMLPR EI-2, EI-5, RC-3.",
        },
        "terminal-neisseria": {
          id: "terminal-neisseria",
          prompt: "Pathogenic Neisseria identification, biosafety, and 2026 reporting complete.",
          isTerminal: true,
          outcomeTitle:
            "N. gonorrhoeae (Glu Only, NAAT/AMR Culture) vs. N. meningitidis (Glu+Malt, Class II BSC!)",
          outcomeAction:
            "N. gonorrhoeae (Glu ONLY, brisk 30% Superoxol+, MTM/NYC): NAAT is 2026 Canadian first-line for routine screening, while culture remains vital for ceftriaxone/azithromycin AMR surveillance, treatment failure test-of-cure, and legal cases (never diagnose female endocervical/rectal/throat GC by Gram stain alone; mandatory Public Health reporting). N. meningitidis (Glu + Malt, weak Superoxol, encapsulated): ALWAYS manipulate suspect CSF/blood isolates inside a certified Class II BSC to prevent lab-acquired aerosol meningococcemia! Phone STAT critical call, enforce droplet precautions, and trigger Public Health contact chemoprophylaxis (rifampin/ciprofloxacin/ceftriaxone).",
          canadaRule:
            "Michener MI905 Module 3 Unit 3 (pp. 8–16), PHAC CBS 3rd Ed. & Canadian STI / Invasive Meningococcal Guidelines; CAMLPR PT-5, SF-4, RC-3, RC-7.",
        },
        "terminal-moraxella": {
          id: "terminal-moraxella",
          prompt: "Moraxella catarrhalis identification and β-lactamase testing complete.",
          isTerminal: true,
          outcomeTitle:
            "Moraxella catarrhalis — Hockey-Puck Asaccharolytic GNDC (DNase+, Butyrate+, β-Lactamase+)",
          outcomeAction:
            "Confirm oxidase(+), catalase(+), kidney-bean GN diplococci growing on SBA, Chocolate, and Nutrient agar at 35°C, sliding intact ('hockey-puck' sign), producing ZERO acid from glucose/maltose/lactose/sucrose, and testing DNase(+) and butyrate esterase/tributyrin(+). Perform a rapid chromogenic cephalosporin (nitrocefin) β-lactamase test (~85–90%+ are β-lactamase positive and penicillin/ampicillin resistant; treated with amoxicillin-clavulanate, 2nd/3rd-gen cephalosporins, macrolides, or TMP-SMX).",
          canadaRule:
            "Michener MI905 Module 3 Unit 3 (pp. 16–17) & CAMLPR DACUM PT-6, EI-1, EI-5.",
        },
        "terminal-haemophilus": {
          id: "terminal-haemophilus",
          prompt: "Haemophilus species differentiation and β-lactamase workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "Haemophilus influenzae (X+V, Porphyrin−) vs. H. parainfluenzae (V-Only, Porphyrin+)",
          outcomeAction:
            "Growth around XV disc ONLY + δ-ALA Porphyrin NEGATIVE (no red-orange UV fluorescence) + NON-hemolytic on horse/rabbit BA = Haemophilus influenzae (contrast β-hemolytic H. haemolyticus; V-only porphyrin+ non-hemolytic H. parainfluenzae; X-only chancroid H. ducreyi). Perform nitrocefin β-lactamase testing routinely (~36% ampicillin-R); life-threatening meningitis/epiglottitis requires 3rd-generation cephalosporins (ceftriaxone/cefotaxime) plus full CLSI AST, and invasive Hib is mandatorily reportable to Canadian Public Health.",
          canadaRule:
            "Michener MI905 Module 5 Unit 1 (pp. 10–20, Table 3) & PHAC Invasive Hib Surveillance; CAMLPR PT-6, EI-5, RC-7.",
        },
        "terminal-bcye-rl": {
          id: "terminal-bcye-rl",
          prompt: "Ultra-fastidious Legionella & Bordetella diagnostic workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "Legionella pneumophila (BCYE-α / PCR) & Bordetella pertussis (NP Regan-Lowe / PCR)",
          outcomeAction:
            "For Legionella: do NOT reject sputum by Murray-Washington epithelial cell criteria and avoid saline/transport media; plate onto BCYE-α (L-cysteine + ferric iron, humid 35°C up to 14 days → cut-glass iridescent colonies; confirm cysteine dependence on BCYE vs. cysteine-free control). Remember urinary antigen detects L. pneumophila SEROGROUP 1 ONLY — always combine with BCYE culture/PCR! For Bordetella pertussis: require NP aspirate/swab (ciliated epithelium, NOT throat swab); run 2026 first-line real-time PCR (replacing DFA) and/or culture on Regan-Lowe agar (charcoal + horse blood + cephalexin, moist ambient air, NO CO₂, 7–12 days → mercury-drop/mother-of-pearl colonies). Both pertussis and legionellosis are Canadian notifiable diseases.",
          canadaRule:
            "Michener MI905 Module 5 Unit 1 (pp. 20–29) & PHAC Canadian Pertussis / Legionellosis Protocols; CAMLPR PT-5, PT-9, PT-10, RC-7.",
        },
      },
    },
    {
      id: "mb6-tree-2",
      title:
        "Curved Gram-Negative & RG3 Zoonotic Biosafety Stop-and-Refer Tree (Campy, Vibrio & Brucella/Francisella)",
      subtitle:
        "Separates 42°C microaerophilic Campylobacter, TCBS Vibrio/Aeromonas, and triggers immediate PHAC CBS 3rd Ed. Class II BSC containment & NML Winnipeg referral for RG3 zoonotics.",
      dacumCodes: ["PT-3", "PT-6", "PT-10", "SF-3", "SF-4", "SF-8", "RC-5", "RC-7"],
      startNodeId: "start",
      nodes: {
        start: {
          id: "start",
          prompt:
            "Select the clinical specimen and primary Gram-stain / growth scenario you are working up on the microbiology bench:",
          analogyHint:
            "Gastroenteritis / water-wound curved oxidase(+) rods go down the Campy/Vibrio path; slow tiny 'fine-sand' GN coccobacilli or travel bipolar safety-pin rods hit the RG3 Red Alert Vault!",
          options: [
            {
              label:
                "Stool, gastric biopsy, seafood/seawater wound, or freshwater diarrhea showing curved/gull-wing or oxidase-positive Gram-negative rods.",
              nextId: "curved-split",
              isBestPractice: true,
              feedback:
                "Curved or aquatic oxidase-positive Gram-negative branch — separate microaerophilic Campylobacter/Helicobacter from fermentative Vibrio/Aeromonas!",
            },
            {
              label:
                "Slow-growing (≥48h) blood, bone marrow, lymph node, or ulcer isolate showing TINY faintly staining 'fine-sand' Gram-negative coccobacilli (NO MacConkey growth) OR bipolar 'safety-pin' GN rods from tropical sepsis/equine exposure.",
              nextId: "rg3-stop-gate",
              isBestPractice: true,
              feedback:
                "RED ALERT! Suspect Risk Group 3 zoonotic agent (Brucella, Francisella tularensis, or Burkholderia pseudomallei/mallei) — execute immediate Canadian sentinel biosafety!",
            },
          ],
        },
        "curved-split": {
          id: "curved-split",
          prompt:
            "Evaluate atmosphere, temperature, and glucose fermentation for your enteric/aquatic Gram-negative rod:",
          analogyHint:
            "42°C microaerophilic non-fermenter = Campylobacter (and gastric rapid-urease H. pylori); alkaline TCBS / MacConkey oxidase(+) fermenter = Vibrio/Aeromonas/Plesiomonas!",
          options: [
            {
              label:
                "42°C MICROAEROPHILIC (5% O₂, 10% CO₂, 85% N₂) on Campy-BAP/Skirrow (or gastric biopsy at 35–37°C humid microaerophilic): oxidase(+), catalase(+), carbol-fuchsin gull-wing/S-shaped rods, darting motility, non-fermentative.",
              nextId: "terminal-campy-hpylori",
              isBestPractice: true,
              feedback:
                "Microaerophilic Campylobacter jejuni (hippurate+) vs. C. coli/C. lari vs. gastric rapid-urease(+) Helicobacter pylori!",
            },
            {
              label:
                "Aerobic/facultative OXIDASE-POSITIVE GLUCOSE FERMENTER growing on SBA, MacConkey, and/or TCBS agar (comma or straight GN rods).",
              nextId: "vibrio-aeromonas",
              isBestPractice: true,
              feedback:
                "Vibrio, Aeromonas, or Plesiomonas! Separate immediately using TCBS sucrose color, 0% NaCl growth, 0.5% deoxycholate String Test, and O/129 susceptibility.",
            },
          ],
        },
        "vibrio-aeromonas": {
          id: "vibrio-aeromonas",
          prompt:
            "Your oxidase-positive glucose fermenter is plated on TCBS agar and tested with 0.5% sodium deoxycholate (String Test), O/129 vibriostatic disk, and 0% NaCl broth:",
          analogyHint:
            "TCBS Yellow + 0% NaCl + String(+) + O/129-S = Vibrio cholerae; TCBS Green + Halophilic = V. parahaemolyticus/vulnificus; O/129-R + String(−) = Aeromonas!",
          options: [
            {
              label:
                "STRING TEST-POSITIVE & O/129-SUSCEPTIBLE: TCBS YELLOW (sucrose+) + grows in 0% NaCl (rice-water stool) → V. cholerae; OR TCBS GREEN (sucrose−) + HALOPHILIC (seafood/oyster sepsis) → V. parahaemolyticus / V. vulnificus.",
              nextId: "terminal-vibrio",
              isBestPractice: true,
              feedback:
                "Pathogenic Vibrio confirmed! Note V. cholerae is mandatorily reportable to Canadian Public Health and V. vulnificus carries ~50% septicemia mortality.",
            },
            {
              label:
                "STRING TEST-NEGATIVE, O/129-RESISTANT, grows in 0% NaCl (β-hemolytic on SBA, grows on Ampicillin Blood Agar & CIN agar, freshwater/wound diarrhea) → Aeromonas hydrophila (note: O/129-S, NLF, inositol+, reptile water = Plesiomonas shigelloides).",
              nextId: "terminal-aeromonas",
              isBestPractice: true,
              feedback:
                "Textbook separation of Aeromonas hydrophila (O/129-R) and Plesiomonas shigelloides (O/129-S) from both Enterobacterales and Vibrio!",
            },
          ],
        },
        "rg3-stop-gate": {
          id: "rg3-stop-gate",
          prompt:
            "SENTINEL BIOSAFETY GATE: A blood culture (4 days) or ulcer culture yields tiny, faintly staining 'fine-sand' Gram-negative coccobacilli (no MacConkey growth) or bipolar safety-pin GN rods. What is your IMMEDIATE required first action under PHAC CBS 3rd Ed.?",
          analogyHint:
            "Brucella and Francisella are the #1 and #2 bacterial lab-acquired aerosol killers — NEVER sniff, NEVER touch open-bench MALDI-TOF or Vitek!",
          options: [
            {
              label:
                "STOP all open-bench manipulation immediately! Move ALL plates and broth bottles inside a certified Class II Biological Safety Cabinet (BSC) wearing gloves/PPE, DO NOT sniff plates, and perform ZERO MALDI-TOF MS or automated Vitek/Phoenix/MicroScan testing.",
              nextId: "rg3-triage",
              isBestPractice: true,
              feedback:
                "100% compliant PHAC CBS 3rd Ed. sentinel safety! Now use minimal safe BSC screening clues to alert Public Health accurately.",
            },
            {
              label:
                "Smell the plate for odor clues, spot a colony onto the open-bench MALDI-TOF MS target, and vortex a 0.5 McFarland saline suspension for automated Vitek GN identification.",
              nextId: "rg3-stop-gate",
              isBestPractice: false,
              feedback:
                "CATASTROPHIC RG3 LAB EXPOSURE! Sniffing, vortexing, and open-bench MALDI-TOF launch infectious aerosols (ID₅₀ of 10–100 organisms!), AND commercial MALDI-TOF/Vitek databases routinely misidentify Brucella as Ochrobactrum anthropi and Francisella as Haemophilus! Re-select immediate Class II BSC containment.",
            },
          ],
        },
        "rg3-triage": {
          id: "rg3-triage",
          prompt:
            "Safely inside the certified Class II BSC (minimal rule-out only — no subculturing or aerosols), match the sentinel screening profile to guide urgent Provincial PHL / NML Winnipeg referral:",
          analogyHint:
            "Ox(+) + RAPID Urea(+) + Dairy/Vet = Brucella; Ox(−) + Urea(−) + Cysteine-only + Rabbit/Tick = Francisella; Ox(+) + Bipolar Safety-Pin + Polymyxin/Gent-R = Burkholderia!",
          options: [
            {
              label:
                "Tiny 'fine-sand' GN coccobacilli, slow ≥48h on SBA/Choc (NO MacConkey), non-motile, catalase(+), OXIDASE-POSITIVE, RAPID UREASE-POSITIVE (15 min–2 hr); livestock/vet/unpasteurized dairy exposure.",
              nextId: "terminal-rg3-brucella",
              isBestPractice: true,
              feedback:
                "Suspect Risk Group 3 BRUCELLA species! Seal plates in Class II BSC and initiate urgent PHL / NML Winnipeg referral via TDG Cat A UN 2814.",
            },
            {
              label:
                "Tiny faintly staining GN coccobacilli, slow 2–4d ONLY on cysteine-supplemented Chocolate (IsoVitaleX) or BCYE (NO SBA or MacConkey!), OXIDASE-NEGATIVE, weakly catalase(+), UREASE-NEGATIVE, β-lactamase(+); wild rabbit/tick/deerfly ulceroglandular lesion.",
              nextId: "terminal-rg3-francisella",
              isBestPractice: true,
              feedback:
                "Suspect Risk Group 3 FRANCISELLA TULARENSIS! Seal plates in Class II BSC (gloves mandatory — penetrates intact skin!) and ship TDG Cat A UN 2814.",
            },
            {
              label:
                "Bipolar 'safety-pin' GN rods, OXIDASE-POSITIVE, wrinkled/earthy colonies (SE Asia/Australia melioidosis = motile B. pseudomallei; equine glanders = non-motile B. mallei), intrinsically polymyxin/colistin-R and gentamicin-R, amox-clav-S.",
              nextId: "terminal-rg3-burkholderia",
              isBestPractice: true,
              feedback:
                "Suspect Risk Group 3 BURKHOLDERIA PSEUDOMALLEI or B. MALLEI! Seal plates inside Class II BSC and ship TDG Cat A UN 2814 to PHL / NML Winnipeg.",
            },
          ],
        },
        "terminal-campy-hpylori": {
          id: "terminal-campy-hpylori",
          prompt: "Microaerophilic Campylobacter & Helicobacter identification complete.",
          isTerminal: true,
          outcomeTitle:
            "Campylobacter jejuni (42°C, Carbol Fuchsin Gull-Wing, Hippurate+) vs. Helicobacter pylori (Rapid Urease+)",
          outcomeAction:
            "For enteric stools (Cary-Blair transport): incubate Campy-BAP/Skirrow at 42°C in true microaerophilic gas (5% O₂, 10% CO₂, 85% N₂ — candle jars fail at 17–19% O₂!); confirm Ox(+), Cat(+), darting motility, CARBOL FUCHSIN gull-wing rods (safranin stains poorly!), and HIPPURATE HYDROLYSIS(+) = C. jejuni (vs. hippurate− C. coli; nalidixic-R C. lari) — report to Canadian Public Health! For gastric biopsies: plate onto Skirrow/MTM (cephalothin in Campy-BAP kills H. pylori!), incubate 35–37°C humid microaerophilic 3–5d, confirm EXTREMELY RAPID UREASE(+) within minutes (non-invasive ¹³C-urea breath test / stool Ag in 2026 routine care).",
          canadaRule:
            "Michener MI905 Module 7 Unit 2 (pp. 7–13, 17–18) & PHAC Nationally Notifiable Diseases (Campylobacteriosis); CAMLPR PT-3, PT-6, PT-10, RC-7.",
        },
        "terminal-vibrio": {
          id: "terminal-vibrio",
          prompt: "Pathogenic Vibrio species identification and reporting complete.",
          isTerminal: true,
          outcomeTitle:
            "Vibrio cholerae (TCBS Yellow, 0% NaCl) vs. V. parahaemolyticus & V. vulnificus (TCBS Green, Halophilic)",
          outcomeAction:
            "Transport stool in Cary-Blair (alkaline peptone water pH 8.5–9.5 enriches V. cholerae). Confirm oxidase(+), String Test(+), O/129-S, and TCBS color: YELLOW (sucrose+) + 0% NaCl growth = V. cholerae (immediately notify Canadian Public Health & submit isolate to PHL for O1/O139 serotyping & cholera toxin PCR; aggressive oral/IV rehydration!). GREEN (sucrose−) + halophilic = V. parahaemolyticus (shellfish enteritis) or V. vulnificus (ONPG+/lactose+, raw oysters/seawater wounds, ~50% sepsis mortality — STAT call for doxycycline + ceftazidime/ceftriaxone!). Note V. alginolyticus grows in 10% NaCl and is TCBS yellow.",
          canadaRule:
            "Michener MI905 Module 7 Unit 2 (pp. 14–15) & PHAC Nationally Notifiable Diseases (Cholera); CAMLPR PT-6, RC-3, RC-7.",
        },
        "terminal-aeromonas": {
          id: "terminal-aeromonas",
          prompt: "Aeromonas & Plesiomonas differentiation complete.",
          isTerminal: true,
          outcomeTitle:
            "Aeromonas hydrophila (Ox+, O/129-R, String−) vs. Plesiomonas shigelloides (Ox+, O/129-S)",
          outcomeAction:
            "Always spot-test MacConkey/SBA enteric or water-wound colonies for OXIDASE so Aeromonas hydrophila (frequently β-hemolytic, indole+, fermentative, can even appear LF on MacConkey!) is never misreported as E. coli! Recover from stool using Ampicillin Blood Agar (10 µg/mL) or CIN agar; separate from Vibrio by O/129-RESISTANCE, String Test(−), and growth in 0% NaCl. Separate Plesiomonas shigelloides (NLF mimicking Shigella, reptile/water exposure) by oxidase(+), indole(+), inositol(+), and O/129-SUSCEPTIBILITY.",
          canadaRule:
            "Michener MI905 Module 7 Unit 2 (pp. 15–17) & CAMLPR DACUM PT-6, EI-1.",
        },
        "terminal-rg3-brucella": {
          id: "terminal-rg3-brucella",
          prompt: "Suspect RG3 Brucella sentinel referral complete.",
          isTerminal: true,
          outcomeTitle:
            "STOP! Suspect RG3 Brucella spp. — Sealed Class II BSC, ZERO MALDI-TOF & TDG Cat A (UN 2814)",
          outcomeAction:
            "Tape ALL plates shut inside the certified Class II BSC; NEVER sniff, subculture on open bench, spot MALDI-TOF (misIDs as Ochrobactrum!), or load Vitek/Phoenix. Notify supervisor, medical microbiologist, and Provincial Public Health Lab / NML Winnipeg immediately (brucellosis is a mandatory Canadian notifiable disease). Ship cultured isolate strictly via Transport Canada TDG Category A (UN 2814, P620 triple packaging). If ANY open-bench work occurred, trigger an immediate PHAC/HPTA exposure investigation and Occupational Health post-exposure prophylaxis (doxycycline + rifampin).",
          canadaRule:
            "PHAC Canadian Biosafety Standard (3rd Ed.), Michener MI905 Module 5 Unit 1 (pp. 30–32), Transport Canada TDG UN 2814; CAMLPR SF-3, SF-4, SF-8, RC-7.",
        },
        "terminal-rg3-francisella": {
          id: "terminal-rg3-francisella",
          prompt: "Suspect RG3 Francisella tularensis sentinel referral complete.",
          isTerminal: true,
          outcomeTitle:
            "STOP! Suspect RG3 Francisella tularensis — Class II BSC, Gloves, ZERO MALDI-TOF & TDG Cat A (UN 2814)",
          outcomeAction:
            "Keep plates sealed inside the certified Class II BSC (always wear gloves — F. tularensis can penetrate intact skin and causes lethal aerosol tularemia!). Perform ZERO open-bench MALDI-TOF or automated ID (misIDs as Haemophilus/Actinobacillus!). Notify supervisor, medical microbiologist, and Provincial PHL / NML Winnipeg immediately (tularemia is Canadian notifiable; reference diagnosis uses paired serology or PCR; treat with streptomycin/gentamicin or doxycycline). Ship cultured isolates strictly via TDG Category A (UN 2814, P620).",
          canadaRule:
            "PHAC Canadian Biosafety Standard (3rd Ed.), Michener MI905 Module 5 Unit 1 (pp. 34–36), Transport Canada TDG UN 2814; CAMLPR SF-1, SF-3, SF-4, RC-7.",
        },
        "terminal-rg3-burkholderia": {
          id: "terminal-rg3-burkholderia",
          prompt: "Suspect RG3 Burkholderia pseudomallei / B. mallei sentinel referral complete.",
          isTerminal: true,
          outcomeTitle:
            "STOP! Suspect RG3 Burkholderia pseudomallei / B. mallei — Class II BSC & TDG Cat A (UN 2814)",
          outcomeAction:
            "Immediately seal all plates inside the certified Class II BSC — DO NOT sniff (despite classic earthy odor descriptions!), DO NOT spot open-bench MALDI-TOF (standard databases misidentify B. pseudomallei as B. thailandensis or Pseudomonas!), and DO NOT vortex automated cards. Notify leadership and Provincial PHL / NML Winnipeg immediately for CL3 PCR/confirmation and ship strictly under Transport Canada TDG Category A (UN 2814, P620). Alert clinicians because B. pseudomallei is intrinsically resistant to aminoglycosides/polymyxins and requires IV ceftazidime or meropenem.",
          canadaRule:
            "PHAC Canadian Biosafety Standard (3rd Ed.), Michener MI905 Module 7 Unit 1 (p. 11), CPHLN Sentinel Guidelines & TDG UN 2814; CAMLPR SF-3, SF-4, SF-8.",
        },
      },
    },
  ],
  cheatSheet: [
    {
      category: "Non-Fermenters Big 4 (Pseudomonas, Acinetobacter, Stenotrophomonas, B. cepacia)",
      rule: "P. aeruginosa: Ox(+), 42°C(+), single polar flagellum, grape odor, pyocyanin (blue) + pyoverdin (yellow-green), cetrimide(+), 100× impermeable wall (monitor aminoglycoside levels!). Acinetobacter baumannii: Ox(−), NON-motile plump GN diplobacilli (mimics GP cocci/GC!), purplish on MacConkey, CRAB ICU outbreaks. Stenotrophomonas maltophilia: Ox(−), motile (polar tuft), DNase(+), maltose(+), INTRINSIC carbapenem-R (L1 metallo-β-lactamase) → TMP-SMX drug of choice! Burkholderia cepacia complex: Ox(+), motile, polymyxin-R, thrives in QUAT disinfectants, poor-prognosis CF pathogen (BCSA).",
      siValue:
        "P. aeruginosa = Ox+ 42°C | A. baumannii = Ox− Non-Motile | S. maltophilia = Ox− DNase+ SXT",
      examTrap:
        "NEVER report meropenem/imipenem on Stenotrophomonas maltophilia (intrinsic L1 carbapenemase — 2026 CLSI M100!) and never confuse over-retained Acinetobacter diplobacilli for Gram-positive cocci or N. gonorrhoeae!",
      is2026Update: true,
    },
    {
      category: "Neisseria gonorrhoeae, N. meningitidis & Moraxella catarrhalis",
      rule: "All 3: kidney-bean GN diplococci, strict aerobes, 3–7% CO₂, Ox(+), Cat(+). Selective media: MTM, ML, NYC, GC-Lect (Dacron/Rayon swabs; NO cotton/calcium alginate; NEVER refrigerate!). N. gonorrhoeae: brisk 30% Superoxol(+), GLUCOSE ONLY. N. meningitidis: SBA/Choc/MTM(+), mucoid capsule (A,B,C,Y,W135), weak Superoxol, GLUCOSE + MALTOSE — work inside Class II BSC! N. lactamica: MTM(+), Glu+Malt+LACTOSE/ONPG(+). Moraxella catarrhalis: 'hockey-puck' intact glide, ASACCHAROLYTIC, DNase(+), butyrate esterase/tributyrin(+), ~85–90% β-lactamase(+) (nitrocefin).",
      siValue:
        "GC = Glu | Men = Glu+Malt (BSC!) | Lactamica = Glu+Malt+Lac | M. cat = Asacc/DNase+/Butyr+",
      examTrap:
        "Direct Gram stain GNDC in PMNs is specific ONLY in symptomatic MALE urethral discharge (NEVER female endocervix/throat/rectum!). NAAT is 2026 first-line, yet GC CULTURE stays mandatory for AMR surveillance, treatment failure, and legal cases!",
      is2026Update: true,
    },
    {
      category: "Haemophilus Species: X & V Factors, Satellitism & δ-ALA Porphyrin Test",
      rule: "Small pleomorphic GN coccobacilli ('mousy/bleach' odor), 5–10% CO₂ + humidity. X factor = hemin (heat-stable); V factor = NAD (heat-labile, trapped in intact sheep RBCs + degraded by sheep NADase). Chocolate agar (85°C lysis) supplies X+V; S. aureus streak on SBA produces SATELLITISM (lyses RBCs + secretes NAD). H. influenzae: XV ONLY, Porphyrin(−), non-hemolytic on horse/rabbit BA (~36% β-lactamase+ via nitrocefin; meningitis = ceftriaxone/cefotaxime). H. haemolyticus: XV ONLY, Porphyrin(−), β-hemolytic. H. parainfluenzae: V-only, Porphyrin(+), non-hemolytic. H. ducreyi: X-only (chancroid).",
      siValue:
        "Porphyrin (−) [No UV Red] = Needs X (H. flu) | Porphyrin (+) [UV Red] = V-Only (H. para)",
      examTrap:
        "Digging Chocolate agar onto X/V strips causes hemin (X) carryover → H. influenzae grows around V + XV discs and is FALSELY called H. parainfluenzae! Use light saline suspension + δ-ALA Porphyrin test!",
    },
    {
      category: "Bordetella pertussis & Legionella pneumophila (Special Respiratory Media)",
      rule: "Bordetella pertussis (whooping cough: catarrhal → paroxysmal → convalescent): collect NP aspirate/swab (ciliated epithelium — NEVER throat swab!); 2026 first-line = real-time PCR (replaces DFA); culture on Regan-Lowe (charcoal + horse blood + cephalexin, 8-wk shelf life vs. 5-day Bordet-Gengou), moist AMBIENT AIR (NO CO₂!), 7–12d → mercury-drop/mother-of-pearl colonies, Ox(+), Urease(−); treat with macrolide (azithromycin/erythromycin). Legionella pneumophila (water aerosols, NO person-to-person spread): stains poorly on Gram; requires L-cysteine + ferric iron on BCYE-α (humid, hold 14d → cut-glass colonies; check cysteine dependence); treat with macrolide/fluoroquinolone.",
      siValue:
        "Bordetella = NP PCR / Regan-Lowe (Ambient, NO CO₂) | Legionella = BCYE-α (Cysteine+Fe)",
      examTrap:
        "Legionella urinary antigen detects L. pneumophila SEROGROUP 1 ONLY (~80–85%) — NEVER rule out legionellosis on a negative urine Ag alone (still run BCYE-α/PCR), and NEVER reject Legionella sputum via Murray-Washington criteria!",
      is2026Update: true,
    },
    {
      category: "Campylobacter jejuni vs. C. coli / C. lari & Helicobacter pylori",
      rule: "Campylobacter jejuni (~200,000 Canadians/yr, poultry/raw milk, Cary-Blair transport): 42°C MICROAEROPHILIC (5% O₂, 10% CO₂, 85% N₂ — Campy Gas Pak; candle jar FAILS at 17–19% O₂!) on Campy-BAP (Blaser) or Skirrow agar (48h). Wet spreading gray-pink colonies, Ox(+), Cat(+), darting motility, faint gull-wing/S-shaped GN rods (use CARBOL FUCHSIN counterstain, NOT safranin!), grows 35°C & 42°C (NOT 25°C), HIPPURATE HYDROLYSIS(+) (splits C. jejuni from hippurate− C. coli; C. lari is nalidixic-R). Helicobacter pylori (gastric biopsy, ulcers): 35–37°C humid microaerophilic 3–5d on Skirrow/MTM (inhibited by cephalothin in Campy-BAP!), Ox(+), Cat(+), EXTREMELY RAPID UREASE(+).",
      siValue:
        "Campy: 42°C · 5% O₂ / 10% CO₂ / 85% N₂ · Carbol Fuchsin · Hippurate (+) | H. pylori: Rapid Urea (+)",
      examTrap:
        "Using safranin misses faint Campylobacter gull-wings (use carbol fuchsin!), candle jars have too much O₂ (17–19%), and Blaser Campy-BAP cephalothin KILLS H. pylori!",
    },
    {
      category: "Vibrio Species vs. Aeromonas hydrophila & Plesiomonas shigelloides",
      rule: "All are OXIDASE-POSITIVE glucose fermenters (spot oxidase immediately excludes Enterobacterales!). Vibrio cholerae ('rice-water' stool, alkaline peptone water pH 8.5–9.5, Cary-Blair): TCBS YELLOW (sucrose+), grows in 0% NaCl (non-halophilic), String Test(+) (0.5% sodium deoxycholate), O/129-SUSCEPTIBLE. V. parahaemolyticus (shellfish) & V. vulnificus (oysters/seawater wounds, ONPG+, ~50% sepsis mortality): TCBS GREEN (sucrose−), HALOPHILIC. V. alginolyticus: up to 10% NaCl, TCBS YELLOW. Aeromonas hydrophila (freshwater/diarrhea, CIN & Amp-BA 10 µg/mL, β-hemolytic): String(−), 0% NaCl(+), O/129-RESISTANT. Plesiomonas shigelloides (reptiles/water, NLF mimicking Shigella): Ox(+), Indole(+), Inositol(+), O/129-S.",
      siValue:
        "V. cholerae: TCBS Yellow · 0% NaCl · String+ · O/129-S | Aeromonas: O/129-R · String−",
      examTrap:
        "Aeromonas can ferment lactose on MacConkey and look identical to E. coli — ALWAYS perform a spot oxidase test! And remember V. alginolyticus also turns TCBS yellow (check 0% vs. 10% NaCl!).",
    },
    {
      category: "Canadian RG3 Zoonotic Sentinel Rule-Outs (Brucella, Francisella & B. pseudomallei/mallei)",
      rule: "Brucella spp. (#1 bacterial lab-acquired aerosol! Cattle/goats/pigs/caribou, unpasteurized dairy, blood held 21–28d): slow ≥48h on SBA/Choc, Mac(−), TINY 'fine-sand' GN coccobacilli, non-motile, Cat(+), Ox(+), RAPID UREASE(+) (15 min–2h). Francisella tularensis (rabbits/ticks, ulceroglandular, penetrates intact skin!): slow 2–4d ONLY on cysteine-enriched Choc (IsoVitaleX) or BCYE (SBA−, Mac−), tiny GN coccobacilli, OXIDASE(−), weakly Cat(+), UREASE(−), β-lactamase(+). Burkholderia pseudomallei (SE Asia melioidosis, motile) & B. mallei (equine glanders, non-motile): bipolar 'safety-pin' GN rods, Ox(+), polymyxin/gentamicin-R. ACTION: Class II BSC IMMEDIATELY, ZERO sniffing, ZERO MALDI-TOF/Vitek, tape shut, notify PHL / NML Winnipeg, ship TDG Cat A UN 2814 (P620)!",
      siValue:
        "Brucella: Ox+ Rapid Urea+ | Francisella: Ox− Cysteine+ | Ship: TDG Cat A UN 2814 (P620)",
      examTrap:
        "NEVER spot suspect Brucella/Francisella/B. pseudomallei on MALDI-TOF or run Vitek: massive aerosol exposure AND commercial databases misidentify Brucella as Ochrobactrum anthropi and Francisella as Haemophilus!",
      is2026Update: true,
    },
    {
      category: "Pasteurella multocida & HACEK Fastidious Endocarditis Gram-Negatives",
      rule: "Pasteurella multocida: oral flora of 70–90% cats & 40–66% dogs → rapid purulent cellulitis/wound sepsis after animal bites/scratches. Small GN coccobacilli (bipolar staining), grows on SBA & Chocolate (NO MacConkey!), non-hemolytic gray colonies (may be mucoid), non-motile, Cat(+), Ox(+), INDOLE(+), sucrose(+), PENICILLIN drug of choice! HACEK endocarditis group (slow blood cultures up to ≥2 wk, CO₂-enhanced, NO MacConkey): Haemophilus/Aggregatibacter aphrophilus ('grade-school paste' odor), Aggregatibacter actinomycetemcomitans (star-shaped adherent colonies), Cardiobacterium hominis (Gram-variable 'rosettes'/teardrops, Ox+, Cat−), Eikenella corrodens (PITS agar, 'bleach' odor, human bite/dental, Ox+, Cat−), Kingella kingae (β-hemolytic, pits agar, pediatric joint/endocarditis).",
      siValue:
        "P. multocida: SBA+ Mac− Ox+ Indole+ Pen-S | Eikenella: Pits Agar + Bleach Odor",
      examTrap:
        "Cat/dog bite wound growing SBA(+) Mac(−) Ox(+) Indole(+) GN coccobacilli = Pasteurella multocida (treat with penicillin/amoxicillin-clavulanate — NOT first-generation cephalexin!).",
    },
  ],
  questions: [
    {
      id: "mb6-q01",
      discipline: "microbiology",
      moduleId: "mb-6",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "A burn-unit patient develops blue-green purulent wound drainage and bacteremia. Culture grows spreading, metallic-sheen, non-lactose-fermenting colonies on MacConkey agar and green colonies on cetrimide agar with a sweet grape-like odor. The isolate is an aerobic, oxidase-positive Gram-negative rod with a single polar flagellum that grows at 42°C and oxidizes glucose without fermenting it. The physician initiates intravenous tobramycin plus piperacillin-tazobactam. Which combination of microbiological traits and Canadian clinical monitoring is ACCURATE?",
      options: [
        "Pseudomonas aeruginosa (blue water-soluble pyocyanin + fluorescent yellow pyoverdin = green); due to its ~100× less permeable outer membrane and aminoglycoside toxicity risk, close therapeutic drug monitoring (tobramycin peak/trough levels) and serum creatinine monitoring (in µmol/L) are mandatory",
        "Pseudomonas aeruginosa (peritrichous flagella, lactose-fermenting, oxidase-negative); aminoglycosides are non-toxic and require no blood drug-level or renal monitoring",
        "Burkholderia cepacia complex (grape odor, 42°C growth, pyocyanin pigment); intrinsically susceptible to polymyxin B and routine quaternary ammonium disinfectants",
        "Aeromonas hydrophila (non-fermenter, 42°C growth, cetrimide-positive); pyocyanin production separates it cleanly from Enterobacterales",
      ],
      correctIndex: 0,
      analogyRationale:
        "Hospital Pool Party VIP = Pseudomonas aeruginosa! Oxidase(+), single polar flagellum, growth at 42°C and on cetrimide agar, grape-like odor (2-aminoacetophenone), and blue pyocyanin + fluorescent yellow pyoverdin producing green sheen and blue burn pus are textbook Michener MI905 M7U1 features. Because P. aeruginosa has an outer membrane ~100× less permeable than E. coli and requires nephrotoxic/ototoxic aminoglycosides (tobramycin/amikacin), therapeutic blood drug monitoring and Canadian SI serum creatinine (µmol/L) surveillance are essential!",
      distractorNotes: [
        "P. aeruginosa is oxidase-POSITIVE, glucose non-fermenting, and motile by a SINGLE POLAR flagellum (not peritrichous), and aminoglycosides definitely require TDM and renal monitoring.",
        "Burkholderia cepacia complex does NOT produce pyocyanin/grape odor, is intrinsically polymyxin-resistant, and famously survives in QUAT disinfectants.",
        "Aeromonas hydrophila is a glucose FERMENTER (not a non-fermenter) and does not produce pyocyanin or grow on cetrimide agar.",
      ],
      sourceCitation:
        "Michener MI905 Module 7 Unit 1: Pseudomonas and Related Organisms (2023, pp. 5–7); CAMLPR DACUM EI-1, PT-6.",
      difficulty: "case",
    },
    {
      id: "mb6-q02",
      discipline: "microbiology",
      moduleId: "mb-6",
      dacumDomain: "EI",
      dacumCode: "EI-5",
      stem: "A bronchoalveolar lavage (BAL) from an intubated ICU oncology patient who received 10 days of empiric meropenem grows lavender-green, ammonia-scented colonies on 5% Sheep Blood Agar and colorless non-lactose-fermenting colonies on MacConkey agar. The Gram-negative rod is glucose non-fermentative, OXIDASE-NEGATIVE, motile (polar tuft of flagella), DNase-POSITIVE, and oxidizes maltose. What is the organism, and which 2026 Canadian CLSI M100 susceptibility reporting action is REQUIRED?",
      options: [
        "Acinetobacter baumannii; report meropenem as first-line susceptible unless a modified carbapenem inactivation method (mCIM) tests positive",
        "Stenotrophomonas maltophilia; NEVER test or report carbapenems (intrinsic chromosomal L1 metallo-β-lactamase renders meropenem/imipenem ineffective!) — report trimethoprim-sulfamethoxazole (TMP-SMX, drug of choice) alongside updated CLSI agents such as minocycline or levofloxacin",
        "Pseudomonas aeruginosa; suppress TMP-SMX and report meropenem plus ceftazidime because apyocyanogenic Pseudomonas strains lose cytochrome oxidase",
        "Burkholderia cepacia complex; report colistin and imipenem as preferred therapy because Stenotrophomonas is always oxidase-positive and DNase-negative",
      ],
      correctIndex: 1,
      analogyRationale:
        "Carbapenem-Proof Fortress = Stenotrophomonas maltophilia! It is the 3rd most common clinical non-fermenter and frequently breaks through broad-spectrum meropenem therapy in ICU patients because it carries an intrinsic chromosomal L1 metallo-β-lactamase (carbapenemase). Key ID triad: OXIDASE-NEGATIVE, motile (polar tuft), DNase-POSITIVE, maltose-oxidizing. Under 2024–2026 CLSI M100 Canadian guidelines, carbapenems are intrinsically resistant (never reported!) and TMP-SMX remains the drug of choice (alongside minocycline, levofloxacin, and cefiderocol)!",
      distractorNotes: [
        "Acinetobacter baumannii is NON-motile and DNase-negative, and meropenem is never suppressed on Stenotrophomonas via mCIM—it is intrinsically resistant!",
        "P. aeruginosa is oxidase-positive (even non-pigmented mucoid CF strains remain oxidase-positive) and DNase-negative.",
        "B. cepacia is oxidase-positive and intrinsically colistin/polymyxin-resistant, while Stenotrophomonas is oxidase-NEGATIVE and DNase-POSITIVE.",
      ],
      sourceCitation:
        "Michener MI905 Module 7 Unit 1 (p. 7); CLSI M100 (2024–2026) Stenotrophomonas maltophilia Breakpoints; CAMLPR DACUM EI-5, RC-3.",
      is2026Update: true,
      canadaUpdateNote:
        "2026 Canadian CLSI M100 guidance enforces intrinsic carbapenem resistance suppression for S. maltophilia and prioritizes TMP-SMX, minocycline, levofloxacin, and cefiderocol (retiring standalone ceftazidime/chloramphenicol breakpoints).",
      difficulty: "case",
    },
    {
      id: "mb6-q03",
      discipline: "microbiology",
      moduleId: "mb-6",
      dacumDomain: "EI",
      dacumCode: "EI-2",
      stem: "A junior technologist examines two non-fermenting Gram-negative isolates on the bench:\n• Isolate 1 (endocervical smear & ICU sputum): plump coccobacillary diplobacilli that resist Gram decolorization (initially mistaken for Gram-positive cocci and intracellular N. gonorrhoeae), purplish tint on MacConkey, OXIDASE-NEGATIVE, strictly NON-MOTILE.\n• Isolate 2 (cystic fibrosis sputum & contaminated hospital quaternary ammonium [QUAT] wash fluid): slender GN rods, OXIDASE-POSITIVE, motile, polymyxin-resistant, growing on BCSA selective agar.\nWhich pairing CORRECTLY identifies Isolates 1 and 2?",
      options: [
        "Isolate 1 = Stenotrophomonas maltophilia; Isolate 2 = Pseudomonas aeruginosa",
        "Isolate 1 = Neisseria gonorrhoeae; Isolate 2 = Acinetobacter baumannii",
        "Isolate 1 = Acinetobacter baumannii; Isolate 2 = Burkholderia cepacia complex",
        "Isolate 1 = Elizabethkingia meningoseptica; Isolate 2 = Alcaligenes faecalis",
      ],
      correctIndex: 2,
      analogyRationale:
        "Match both Michener MI905 M7U1 portraits! Isolate 1 is Acinetobacter baumannii (2nd most common non-fermenter): OXIDASE-NEGATIVE, NON-motile, plump coccobacilli/diplobacilli that frequently retain crystal violet (mimicking GP cocci) or mimic kidney-bean N. gonorrhoeae in vaginal/CSF smears, showing a purplish-lavender hue on MacConkey! Isolate 2 is Burkholderia cepacia complex: OXIDASE-POSITIVE, motile, polymyxin-R, notorious for multiplying in hospital QUAT disinfectants and heralding poor prognosis ('cepacia syndrome') in cystic fibrosis patients!",
      distractorNotes: [
        "Stenotrophomonas maltophilia is motile and rod-shaped (not non-motile plump diplobacilli), and BCSA selective agar / polymyxin resistance + QUAT survival points specifically to Burkholderia cepacia complex.",
        "N. gonorrhoeae is oxidase-POSITIVE and fails to grow on MacConkey agar; Acinetobacter is oxidase-NEGATIVE.",
        "Elizabethkingia meningoseptica is oxidase-POSITIVE and causes premature neonatal meningitis; Alcaligenes is peritrichously motile and not the classic CF/QUAT/BCSA pathogen.",
      ],
      sourceCitation:
        "Michener MI905 Module 7 Unit 1 (pp. 7–8, 11) & Module 3 Unit 3 (p. 11); CAMLPR DACUM EI-1, EI-2.",
      difficulty: "case",
    },
    {
      id: "mb6-q04",
      discipline: "microbiology",
      moduleId: "mb-6",
      dacumDomain: "PT",
      dacumCode: "PT-5",
      stem: "A Canadian provincial STI clinic updates its 2026 diagnostic protocol for Neisseria gonorrhoeae. Which combination of specimen collection, direct microscopy limits, and NAAT vs. culture stewardship is 100% CORRECT?",
      options: [
        "Collect endocervical swabs with wooden-shaft cotton swabs, refrigerate at 4°C during overnight transit, and report intracellular Gram-negative diplococci on female endocervical smears as definitive gonorrhea without confirmation",
        "Eliminate N. gonorrhoeae culture completely across Canada because NAAT performs automated ceftriaxone MIC testing and reliably confirms cure 48 hours after antibiotic therapy",
        "Perform NAAT exclusively on male urethral swabs and rely on direct Gram stain of pharyngeal swabs to diagnose oral gonorrhea rapidly",
        "Use Dacron or Rayon swabs (never toxic cotton/calcium alginate) without refrigeration when culturing on MTM/NYC in 3–7% CO₂; restrict presumptive Gram-stain diagnosis to symptomatic MALE urethral discharge; use NAAT as 2026 first-line routine screening while preserving CULTURE for AMR surveillance (ceftriaxone/azithromycin), treatment failures/test-of-cure, and medico-legal cases",
      ],
      correctIndex: 3,
      analogyRationale:
        "Complete 2026 Canadian STI mastery! Per Michener MI905 M3U3 and PHAC STI guidelines: (1) Dacron/Rayon swabs (calcium alginate and uncharcoaled cotton fatty acids kill GC!) held at ambient temperature/35°C (never 4°C!) maximize culture recovery on MTM/ML/NYC in 3–7% CO₂ with humidity; (2) Intracellular GNDC in PMNs is >95% specific ONLY in symptomatic MALE urethral discharge—NEVER reliable in female endocervical, rectal, or throat smears due to Acinetobacter, Kingella, and commensal Neisseria; (3) NAAT is 2026 Canadian first-line for routine GC/Chlamydia screening (urine/swabs, detects live & dead organisms), while CULTURE remains indispensable for AMR surveillance, test-of-cure in treatment failure (NAAT stays positive from dead DNA!), and medico-legal cases!",
      distractorNotes: [
        "Cotton fatty acids and 4°C refrigeration kill fastidious GC, and female endocervical Gram stain CANNOT definitively diagnose gonorrhea because normal flora (Acinetobacter, Kingella, commensal Neisseria) look identical!",
        "Routine NAAT cannot measure phenotypic ceftriaxone/azithromycin MICs and detects residual non-viable DNA for weeks after cure, so culture remains essential!",
        "Direct Gram stain of a pharyngeal/throat swab is NEVER diagnostic for GC because commensal oral Neisseria species are abundant normal flora.",
      ],
      sourceCitation:
        "Michener MI905 Module 3 Unit 3 (pp. 10–13); PHAC Canadian STI Guidelines (Gonococcal Infections); CAMLPR DACUM PT-5, PT-10, RC-7.",
      is2026Update: true,
      canadaUpdateNote:
        "2026 Canadian STI testing uses NAAT first-line for routine screening while mandating N. gonorrhoeae culture for AMR surveillance (ceftriaxone/azithromycin), treatment failure, and medico-legal investigations.",
      difficulty: "applied",
    },
    {
      id: "mb6-q05",
      discipline: "microbiology",
      moduleId: "mb-6",
      dacumDomain: "PT",
      dacumCode: "PT-6",
      stem: "Four oxidase-positive, catalase-positive, kidney-bean Gram-negative diplococci are isolated in a Canadian hospital laboratory. Match their carbohydrate utilization (CTA/rapid sugar) and special bench reactions accurately:\n• Isolate W: MTM(+), rapid brisk bubbling in 30% Superoxol, Glucose(+), Maltose(−), Lactose(−)\n• Isolate X: MTM(+), mucoid on SBA/Choc, weak Superoxol, Glucose(+), Maltose(+), Lactose(−)\n• Isolate Y: MTM(+), Glucose(+), Maltose(+), Lactose(+)/ONPG(+)\n• Isolate Z: SBA/Choc/Nutrient agar(+), intact 'hockey-puck' colony glide, Glucose(−), Maltose(−), Lactose(−), DNase(+), butyrate esterase/tributyrin(+), nitrocefin β-lactamase(+)",
      options: [
        "W = Neisseria gonorrhoeae · X = Neisseria meningitidis · Y = Neisseria lactamica · Z = Moraxella catarrhalis",
        "W = Neisseria meningitidis · X = Neisseria gonorrhoeae · Y = Moraxella catarrhalis · Z = Neisseria lactamica",
        "W = Neisseria gonorrhoeae · X = Neisseria lactamica · Y = Neisseria meningitidis · Z = Acinetobacter baumannii",
        "W = Moraxella catarrhalis · X = Neisseria meningitidis · Y = Neisseria gonorrhoeae · Z = Kingella denitrificans",
      ],
      correctIndex: 0,
      analogyRationale:
        "Pure Michener MI905 M3U3 Table 1 perfection! Lock in the carbohydrate ladder: W = N. gonorrhoeae (GLUCOSE ONLY + rapid brisk 30% Superoxol); X = N. meningitidis (GLUCOSE + MALTOSE + mucoid capsule + weak Superoxol); Y = N. lactamica (commensal that CAN grow on MTM/NYC and oxidizes GLUCOSE + MALTOSE + LACTOSE/ONPG+!); Z = Moraxella catarrhalis (ASACCHAROLYTIC, grows on Nutrient agar at 35°C, intact hockey-puck glide, DNase+, butyrate esterase/tributyrin+, ~85–90% β-lactamase+ via nitrocefin)!",
      distractorNotes: [
        "Swaps N. gonorrhoeae (glucose only) with N. meningitidis (glucose + maltose), and swaps lactose+ N. lactamica with asaccharolytic M. catarrhalis.",
        "N. meningitidis is lactose-negative, and Acinetobacter baumannii is oxidase-NEGATIVE and DNase-negative.",
        "M. catarrhalis is asaccharolytic (glucose−), and Kingella denitrificans is a Gram-negative coccobacillus (not an asaccharolytic DNase+/butyrate+ hockey-puck diplococcus).",
      ],
      sourceCitation:
        "Michener MI905 Module 3 Unit 3 (pp. 6–7, 11–17, Table 1); CAMLPR DACUM PT-6, EI-1.",
      difficulty: "foundational",
    },
    {
      id: "mb6-q06",
      discipline: "microbiology",
      moduleId: "mb-6",
      dacumDomain: "SF",
      dacumCode: "SF-4",
      stem: "A 19-year-old university residence student presents to a Toronto emergency department with sudden high fever, neck rigidity, hypotension, and rapidly spreading petechiae (Waterhouse-Friderichsen syndrome). CSF shows WBC 3.8 × 10⁹/L (94% neutrophils), glucose 0.9 mmol/L, and protein 2.4 g/L. Gram stain reveals abundant intracellular and extracellular kidney-bean Gram-negative diplococci. Which Canadian bench biosafety, reporting, and infection-control sequence is REQUIRED?",
      options: [
        "Hold the CSF at 4°C overnight until morning shift, then subculture onto SBA and perform open-bench MALDI-TOF MS without containment because N. meningitidis is strictly Risk Group 1",
        "Perform ALL culture manipulations of suspect CSF/blood N. meningitidis inside a certified Class II Biological Safety Cabinet (BSC) to prevent lab-acquired aerosol meningococcemia; telephone an IMMEDIATE STAT critical result with read-back; initiate hospital droplet isolation; and notify Canadian Public Health for close-contact chemoprophylaxis (rifampin, ciprofloxacin, or ceftriaxone)",
        "Report presumptive Moraxella catarrhalis meningitis without calling the ward, as close contacts have no elevated risk and receive oral penicillin prophylaxis only",
        "Perform a 30% Superoxol slide test on the open bench to rule out Neisseria gonorrhoeae before notifying the physician",
      ],
      correctIndex: 1,
      analogyRationale:
        "Meningococcal Emergency + Class II BSC Air Curtain! Fulminant meningococcemia (Waterhouse-Friderichsen syndrome with petechiae/DIC) kills within 6–8 hours, AND N. meningitidis poses a real risk of fatal laboratory-acquired aerosol meningococcemia when vortexed or worked up on an open bench—therefore ALL manipulations of suspect CSF/blood isolates belong inside a certified Class II BSC! Simultaneously: immediate STAT phone alert with LIS read-back, droplet isolation, and mandatory Canadian Public Health reporting so close contacts (500–800× elevated risk!) receive rifampin, ciprofloxacin, or ceftriaxone prophylaxis (penicillin does NOT eradicate nasopharyngeal carriage!). Note 2026 Canada also protects teens/high-risk hosts with conjugate Men-C/Men-ACWY and protein-based MenB vaccines.",
      distractorNotes: [
        "NEVER refrigerate CSF at 4°C (cold kills Neisseria!), NEVER delay a STAT meningitis Gram stain, and NEVER manipulate suspect N. meningitidis isolates on the open bench!",
        "Intracellular GNDC in purulent CSF with petechiae is classic N. meningitidis (not M. catarrhalis), close contacts face a 500–800× risk, and penicillin fails to eliminate carriage.",
        "Performing catalase/Superoxol bubbling on the open bench generates hazardous aerosols and dangerously delays a STAT critical meningitis call!",
      ],
      sourceCitation:
        "Michener MI905 Module 3 Unit 3 (pp. 13–16); PHAC Canadian Biosafety Standard (3rd Ed.) & Invasive Meningococcal Disease Guidelines; CAMLPR SF-4, RC-3, RC-7.",
      is2026Update: true,
      canadaUpdateNote:
        "2026 Canadian standards mandate Class II BSC manipulation for suspect invasive N. meningitidis isolates, immediate STAT notification, droplet isolation, and update legacy MI905 notes with modern Canadian Men-C/Men-ACWY conjugate and protein MenB vaccines.",
      difficulty: "case",
    },
    {
      id: "mb6-q07",
      discipline: "microbiology",
      moduleId: "mb-6",
      dacumDomain: "PT",
      dacumCode: "PT-6",
      stem: "A sputum isolate grows as 0.8 mm translucent gray colonies with a 'mousy/bleach-like' odor on Chocolate agar in 5% CO₂, fails to grow on MacConkey or plain 5% Sheep Blood Agar, and exhibits classic satellitism alongside a beta-hemolytic Staphylococcus aureus streak on SBA. To speciate the isolate, a technologist digs heavily into the Chocolate agar plate with a swab, lawns a trypticase soy agar (TSA) plate with X, V, and XV strips, and observes growth around BOTH the V and XV strips. What pre-analytical/analytical error occurred, and which confirmatory test eliminates this trap completely?",
      options: [
        "Factor V (NAD) carryover from the TSA base caused false identification of H. ducreyi; switch to Mueller-Hinton agar with 5% sheep blood",
        "Sheep blood agar contains excess NADase that permanently mutated the isolate; confirm with a positive rapid urease slant",
        "Hemin (Factor X) carryover dug up from the Chocolate agar permitted true Haemophilus influenzae to grow around BOTH the V and XV strips (falsely misidentifying it as H. parainfluenzae!); confirm with the δ-aminolevulinic acid (ALA) Porphyrin test — true H. influenzae is PORPHYRIN-NEGATIVE (no red-orange UV fluorescence), proving it cannot synthesize heme and requires X factor!",
        "The isolate is confirmed H. parainfluenzae because satellitism around S. aureus occurs exclusively with V-only organisms and never with H. influenzae",
      ],
      correctIndex: 2,
      analogyRationale:
        "Textbook Michener MI905 M5U1 (pp. 17–18) Haemophilus troubleshooting gold! Chocolate agar (blood heated to 85°C to burst RBCs and destroy sheep NADase) is packed with hemin (X factor). Digging into Chocolate agar transfers trace hemin onto the TSA plate—so true H. influenzae (which needs BOTH X and V) suddenly grows around the V disk as well as the XV disk, falsely mimicking V-only H. parainfluenzae! Always pick lightly into factor-free saline, AND rely on the superior δ-ALA Porphyrin test: H. influenzae lacks heme-synthesis enzymes and stays PORPHYRIN-NEGATIVE (dark under UV Wood's lamp), while X-independent H. parainfluenzae converts ALA into bright red-orange fluorescent porphyrins (porphyrin-POSITIVE)!",
      distractorNotes: [
        "H. ducreyi requires X factor ONLY (grows around X and XV), and adding sheep blood supplies X factor and NADase, ruining factor testing.",
        "Sheep blood NADase explains why H. influenzae doesn't grow on plain SBA, not why X-carryover occurred on TSA; urease does not determine X-factor requirement.",
        "H. influenzae (requiring BOTH X and V) famously satellites around β-hemolytic S. aureus on SBA because S. aureus lyses sheep RBCs (releasing X) and excretes excess NAD (V)!",
      ],
      sourceCitation:
        "Michener MI905 Module 5 Unit 1: Fastidious Gram-Negative Bacteria (2023, pp. 13–19, Table 3); CAMLPR DACUM PT-6, EI-6.",
      difficulty: "case",
    },
    {
      id: "mb6-q08",
      discipline: "microbiology",
      moduleId: "mb-6",
      dacumDomain: "PT",
      dacumCode: "PT-6",
      stem: "Using Michener MI905 Table 3 for human Haemophilus species and CLSI β-lactamase guidelines, which statement is COMPLETELY ACCURATE?",
      options: [
        "H. influenzae is X(+), V(+), Porphyrin(+), β-hemolytic on horse blood agar; ampicillin is the empiric drug of choice for H. influenzae meningitis without β-lactamase testing",
        "H. parainfluenzae is X(+), V(−), Porphyrin(−), and causes painful sexually transmitted chancroid genital ulcers",
        "H. haemolyticus requires V factor ONLY and is separated from H. influenzae solely by growing on MacConkey agar",
        "H. influenzae is X(+), V(+), Porphyrin(−), NON-hemolytic on horse/rabbit blood agar (separating it from β-hemolytic H. haemolyticus), while H. parainfluenzae is V-only and Porphyrin(+), and H. ducreyi is X-only (chancroid); perform nitrocefin β-lactamase testing routinely (~36% ampicillin-R) and treat invasive meningitis with a 3rd-generation cephalosporin (ceftriaxone/cefotaxime)",
      ],
      correctIndex: 3,
      analogyRationale:
        "Complete Michener MI905 Table 3 & Treatment mastery! Remember all four key species cleanly: (1) H. influenzae = X+, V+, Porphyrin(−), NON-hemolytic on horse/rabbit BA; (2) H. haemolyticus = X+, V+, Porphyrin(−), β-HEMOLYTIC on horse/rabbit BA (normal throat flora!); (3) H. parainfluenzae = X−, V+, Porphyrin(+), non-hemolytic; (4) H. ducreyi = X+, V−, Porphyrin(−) (chancroid ulcers). Because ~36% of H. influenzae produce β-lactamase, nitrocefin chromogenic cephalosporin testing is routine (rare ~0.1% BLNAR strains require disk/MIC), and life-threatening meningitis/epiglottitis MUST receive 3rd-generation cephalosporins (ceftriaxone or cefotaxime)!",
      distractorNotes: [
        "H. influenzae is Porphyrin-NEGATIVE and NON-hemolytic, and ampicillin fails empirically in ~36% of strains (never use empiric ampicillin alone for meningitis!).",
        "Chancroid is caused by X-only H. ducreyi; H. parainfluenzae is V-only and Porphyrin-POSITIVE.",
        "H. haemolyticus requires BOTH X and V (just like H. influenzae), is separated by β-hemolysis on horse/rabbit blood agar, and NO Haemophilus grows on MacConkey agar!",
      ],
      sourceCitation:
        "Michener MI905 Module 5 Unit 1 (pp. 10–20, Table 3); CLSI M100 Haemophilus AST; CAMLPR DACUM PT-6, EI-5.",
      difficulty: "applied",
    },
    {
      id: "mb6-q09",
      discipline: "microbiology",
      moduleId: "mb-6",
      dacumDomain: "PT",
      dacumCode: "PT-10",
      stem: "A 4-month-old under-immunized infant presents to a Canadian pediatric clinic with 12 days of paroxysmal coughing spells ending in an inspiratory 'whoop' and post-tussive vomiting, without high fever. The physician wants to confirm Bordetella pertussis. Which specimen, modern 2026 Canadian frontline test, and specialized culture protocol are CORRECT?",
      options: [
        "Collect a nasopharyngeal (NP) aspirate or swab (targeting ciliated respiratory epithelium — NEVER a throat swab); run 2026 first-line real-time PCR (replacing low-sensitivity/cross-reactive DFA); for culture, inoculate charcoal horse-blood Regan-Lowe agar (± cephalexin, 8-week stability) incubated in MOIST AMBIENT AIR (NO added CO₂) at 35°C for 7–12 days to recover shiny mercury-drop/mother-of-pearl oxidase(+) colonies; treat with a macrolide (azithromycin/erythromycin)",
        "Collect a posterior pharyngeal throat swab and plate onto Chocolate agar plus MacConkey agar in 10% CO₂ for 24 hours; confirm with direct fluorescent antibody (DFA) as a stand-alone gold standard",
        "Collect a morning sputum specimen and plate onto BCYE-α agar in 5% CO₂; B. pertussis produces rapid urease within 4 hours and grows in 24 hours",
        "Collect a throat swab in saline and incubate Bordet-Gengou plates anaerobically for 48 hours; treat empirically with oral ampicillin because B. pertussis is macrolide-resistant",
      ],
      correctIndex: 0,
      analogyRationale:
        "Whooping Cough Perfection (Michener MI905 M5U1 pp. 20–25 + 2026 Canada Update)! B. pertussis attaches exclusively to CILIATED respiratory epithelium in the nasopharynx—so NP aspirates/swabs are mandatory (throat swabs miss ciliated cells!). Modern 2026 Canadian labs use real-time PCR first-line (high sensitivity + rapidity, replacing subjective cross-reactive DFA). When culturing (essential for outbreak typing/surveillance), Regan-Lowe (charcoal + horse blood + cephalexin, 8-week shelf life vs. 5-day Bordet-Gengou) neutralizes toxic fatty acids/peroxides and is incubated in MOIST AMBIENT AIR (NO CO₂!) at 35°C for 7–12 days (mercury-drop/mother-of-pearl colonies in 3–4d; oxidase+, urease−, non-motile; vs. B. parapertussis Ox−/Urea+ 24h and B. bronchiseptica Ox+/motile/Urea+ 4h!).",
      distractorNotes: [
        "Throat swabs lack ciliated epithelium, B. pertussis will NOT grow on Chocolate or MacConkey agar, and DFA is NEVER a stand-alone confirmatory test due to low sensitivity and cross-reactions.",
        "BCYE-α is for Legionella; rapid 4-hour urease and 24-hour growth characterize B. bronchiseptica, not B. pertussis!",
        "B. pertussis is a STRICT AEROBE (never anaerobic), takes 3–4 days to appear, and macrolides (azithromycin/erythromycin)—not ampicillin—are the drugs of choice!",
      ],
      sourceCitation:
        "Michener MI905 Module 5 Unit 1 (pp. 20–25, Table 4); PHAC Canadian Pertussis Laboratory Guidelines; CAMLPR DACUM PT-5, PT-9, PT-10.",
      is2026Update: true,
      canadaUpdateNote:
        "Real-time PCR on nasopharyngeal swabs/aspirates is the 2026 Canadian first-line diagnostic test for B. pertussis, replacing standalone DFA while Regan-Lowe culture supports strain surveillance.",
      difficulty: "case",
    },
    {
      id: "mb6-q10",
      discipline: "microbiology",
      moduleId: "mb-6",
      dacumDomain: "EI",
      dacumCode: "EI-6",
      stem: "A 68-year-old heavy smoker who recently stayed at a hotel with an older cooling-tower spa develops severe multilobar pneumonia, confusion, diarrhea, hyponatremia (Na⁺ 128 mmol/L), and CRP 210 mg/L. A rapid urinary Legionella antigen test returns NEGATIVE, and the routine sputum Gram stain shows 18 squamous epithelial cells/LPF with no predominant bacteria. What is the CRITICAL 2026 Canadian laboratory interpretation and next step?",
      options: [
        "A negative urinary Legionella antigen assay definitively rules out all Legionella infections with 100% negative predictive value, and the sputum must be rejected for Legionella culture under Murray-Washington criteria (>10 squamous cells/LPF)",
        "DO NOT rule out legionellosis! Rapid urinary antigen tests detect ONLY Legionella pneumophila serogroup 1 (~80–85% of cases) and miss non-serogroup 1 L. pneumophila and other Legionella species; DO NOT reject the sputum by Murray-Washington criteria — perform Legionella PCR and culture on BCYE-α agar (L-cysteine + ferric iron, humid 35°C up to 14 days, confirming cysteine dependence of cut-glass colonies)",
        "Inoculate the sputum onto 5% Sheep Blood Agar and MacConkey agar after diluting in sterile saline, because Legionella thrives on routine blood agar in 24 hours",
        "Report the case as Pontiac fever and institute strict airborne negative-pressure isolation because Legionella spreads rapidly person-to-person between hospital roommates",
      ],
      correctIndex: 1,
      analogyRationale:
        "Two massive Canadian exam traps rolled into one case! First (2026 Update): rapid urinary Legionella antigen detects ONLY L. pneumophila SEROGROUP 1—missing ~15–20% of infections caused by serogroups 2–15 and non-pneumophila species (e.g., L. micdadei, L. longbeachae)! Second (Pre-analytical QC): Legionella is NEVER normal oral flora, so Canadian labs DO NOT reject sputum for Legionella (or TB) using Murray-Washington >10 squamous epithelial cells/LPF! Avoid saline/buffers (inhibitory!), run PCR, and plate onto selective/non-selective BCYE-α (buffered charcoal yeast extract with α-ketoglutarate, L-cysteine, and ferric iron → cut-glass/mottled iridescent colonies in 2–3d, hold 14d, confirm cysteine dependence!).",
      distractorNotes: [
        "Urinary antigen misses all non-serogroup 1 Legionella strains, AND Murray-Washington squamous cell rejection NEVER applies to Legionella or AFB sputum requests!",
        "Legionella will NOT grow on SBA or MacConkey agar, and sterile saline/transport media actually INHIBIT Legionella recovery (MI905 p. 27)!",
        "Pontiac fever is mild non-pneumonic flu-like illness without pulmonary infiltrates, and Legionella is acquired exclusively from environmental water aerosols—NO person-to-person transmission occurs!",
      ],
      sourceCitation:
        "Michener MI905 Module 5 Unit 1 (pp. 26–29); PHAC / PHO Canadian Legionellosis Laboratory Testing Guidelines; CAMLPR DACUM PT-5, PT-10, EI-6.",
      is2026Update: true,
      canadaUpdateNote:
        "Because urinary antigen detects L. pneumophila serogroup 1 ONLY, Canadian reference guidelines require BCYE-α culture and/or PCR on lower respiratory specimens to catch non-serogroup 1 disease and enable outbreak WGS source matching.",
      difficulty: "case",
    },
    {
      id: "mb6-q11",
      discipline: "microbiology",
      moduleId: "mb-6",
      dacumDomain: "PT",
      dacumCode: "PT-6",
      stem: "A Canadian camper develops bloody diarrhea, fever, and abdominal cramps 3 days after eating undercooked chicken. Stool transported in Cary-Blair is plated onto selective Campy-BAP and incubated at 42°C. At 48 hours, gray-pink spreading mucoid colonies appear that are oxidase-positive, catalase-positive, show rapid darting motility, and fail to grow at 25°C. Which atmosphere, Gram-stain counterstain, and biochemical test confirm Campylobacter jejuni (versus C. coli and Helicobacter pylori)?",
      options: [
        "Standard candle jar (~18% O₂), safranin counterstain, and extremely rapid urease positivity within 5 minutes",
        "Strict anaerobic jar (0% O₂), methylene blue counterstain, and positive lactose fermentation on MacConkey agar",
        "Microaerophilic atmosphere (5% O₂, 10% CO₂, 85% N₂ via Campy Gas Pak — candle jars fail at 17–19% O₂!), CARBOL FUCHSIN counterstain revealing curved 'gull-wing' GN rods, and POSITIVE HIPPURATE HYDROLYSIS (confirming C. jejuni vs. hippurate-negative C. coli; contrast cephalothin-inhibited, rapid urease-positive H. pylori!)",
        "5% CO₂ ambient incubator (20% O₂), standard safranin counterstain, and negative hippurate hydrolysis with nalidixic acid resistance",
      ],
      correctIndex: 2,
      analogyRationale:
        "Seagulls at 42°C (Michener MI905 M7U2 pp. 7–13)! Campylobacter jejuni demands true microaerophilic gas (5% O₂, 10% CO₂, 85% N₂ — candle jars retain 17–19% O₂ and FAIL!) at 42°C (suppresses fecal flora!). Because safranin stains Campylobacter very faintly, Michener specifically recommends CARBOL FUCHSIN counterstain to highlight classic curved S-shaped and 'gull-wing' rods! Finally, HIPPURATE HYDROLYSIS is the ONLY classic biochemical test separating hippurate-POSITIVE C. jejuni from hippurate-NEGATIVE C. coli (while C. lari is hippurate− and nalidixic acid-R, and gastric H. pylori is inhibited by cephalothin in Blaser Campy-BAP and is EXTREMELY RAPID UREASE-POSITIVE)!",
      distractorNotes: [
        "Candle jars leave 17–19% O₂ (too high for Campylobacter!), safranin counterstains poorly, and rapid urease is the signature of H. pylori (not C. jejuni!).",
        "Campylobacter is microaerophilic (not strictly anaerobic), does not grow on MacConkey, and uses carbol fuchsin on Gram stain.",
        "20% O₂ inhibits Campylobacter, and hippurate-negative plus nalidixic-acid-resistant describes Campylobacter lari, not C. jejuni!",
      ],
      sourceCitation:
        "Michener MI905 Module 7 Unit 2: Campylobacter, Vibrio, Aeromonas and Similar Organisms (2023, pp. 7–13, 17–18); CAMLPR DACUM PT-3, PT-6, PT-10.",
      difficulty: "case",
    },
    {
      id: "mb6-q12",
      discipline: "microbiology",
      moduleId: "mb-6",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "A clinical microbiology bench compares three OXIDASE-POSITIVE, glucose-fermenting Gram-negative rods isolated in the same week:\n• Isolate 1 (traveler with profuse gray mucus-flecked 'rice-water' stool): curved GN rod, YELLOW sucrose-positive colonies on TCBS, grows in 0% NaCl broth, 0.5% sodium deoxycholate String Test(+), O/129-SUSCEPTIBLE.\n• Isolate 2 (cirrhotic patient with severe bullous cellulitis and septicemia after eating raw oysters): curved GN rod, GREEN sucrose-negative colonies on TCBS, HALOPHILIC (no growth in 0% NaCl), ONPG/lactose(+), O/129-SUSCEPTIBLE.\n• Isolate 3 (lake-water laceration & watery diarrhea): straight GN rod, β-hemolytic on SBA, grows on Ampicillin Blood Agar & CIN agar, grows in 0% NaCl, String Test(−), O/129-RESISTANT.\nWhich identification row is 100% ACCURATE?",
      options: [
        "1 = Vibrio parahaemolyticus · 2 = Vibrio cholerae · 3 = Escherichia coli",
        "1 = Vibrio vulnificus · 2 = Vibrio alginolyticus · 3 = Plesiomonas shigelloides",
        "1 = Aeromonas hydrophila · 2 = Vibrio cholerae · 3 = Shigella sonnei",
        "1 = Vibrio cholerae · 2 = Vibrio vulnificus · 3 = Aeromonas hydrophila",
      ],
      correctIndex: 3,
      analogyRationale:
        "Salty Comma Surfers vs. Freshwater Impersonator (Michener MI905 M7U2 pp. 14–16)! Isolate 1 = Vibrio cholerae (rice-water stool, TCBS YELLOW sucrose+, non-halophilic 0% NaCl+, String+, O/129-S — mandatory Canadian Public Health notification!). Isolate 2 = Vibrio vulnificus (raw oysters/seawater wounds, ~50% sepsis mortality in liver disease, TCBS GREEN sucrose−, HALOPHILIC, ONPG+/lactose+, O/129-S!). Isolate 3 = Aeromonas hydrophila (freshwater/sink traps, β-hemolytic, CIN & Amp-BA 10 µg/mL, 0% NaCl+, String−, O/129-RESISTANT — spot oxidase prevents misreporting as E. coli!)!",
      distractorNotes: [
        "V. parahaemolyticus is TCBS green and halophilic (not yellow/0% NaCl), and E. coli is oxidase-NEGATIVE.",
        "V. vulnificus is TCBS green (not yellow), V. alginolyticus is TCBS yellow (grows in 10% NaCl), and Plesiomonas shigelloides is O/129-SUSCEPTIBLE (not resistant).",
        "Aeromonas is O/129-resistant/string-negative, and Shigella is oxidase-NEGATIVE.",
      ],
      sourceCitation:
        "Michener MI905 Module 7 Unit 2 (pp. 14–17); PHAC Nationally Notifiable Diseases (Cholera); CAMLPR DACUM EI-1, PT-6.",
      difficulty: "case",
    },
    {
      id: "mb6-q13",
      discipline: "microbiology",
      moduleId: "mb-6",
      dacumDomain: "SF",
      dacumCode: "SF-4",
      stem: "An aerobic blood culture from a veterinarian who recently returned from the Mediterranean after consuming unpasteurized goat cheese flags positive at 96 hours. Subculture yields pinpoint, smooth, non-hemolytic colonies on Chocolate and Blood agar at 48 hours (NO growth on MacConkey agar). Gram stain reveals TINY, faintly staining Gram-negative coccobacilli resembling 'fine sand.' Inside containment, limited sentinel screening shows non-motile, catalase-positive, oxidase-positive, and RAPID UREASE-POSITIVE (pink within 30 minutes). What is the suspected pathogen and MANDATORY Canadian sentinel response?",
      options: [
        "Suspect Risk Group 3 Brucella species (#1 bacterial lab-acquired aerosol pathogen!); keep ALL plates strictly inside a certified Class II BSC, DO NOT sniff plates, DO NOT put on MALDI-TOF MS (aerosol hazard + misIDs as Ochrobactrum!) or Vitek/automated panels, tape plates shut, notify supervisor/medical microbiologist & Provincial PHL / NML Winnipeg immediately, and ship via Transport Canada TDG Category A (UN 2814, P620)",
        "Suspect Bordetella bronchiseptica; spot onto the open-bench MALDI-TOF MS target and set up a Vitek GN card with Kirby-Bauer disk diffusion on the routine bench",
        "Suspect Haemophilus influenzae; subculture onto TSA with X/V strips on the open bench and report as a routine Risk Group 2 respiratory isolate",
        "Suspect Brucella species; ship sealed plates as Routine Exempt Human Specimens or Category B (UN 3373) via standard clinic courier after running an open-bench API 20E strip",
      ],
      correctIndex: 0,
      analogyRationale:
        "The Fine-Sand Red Alert Vault! Slow-growing (≥48h) blood culture isolates showing NO MacConkey growth, tiny faintly staining 'fine-sand' Gram-negative coccobacilli, non-motile, catalase(+), oxidase(+), and RAPID UREASE(+) in a vet or unpasteurized-dairy traveler scream Risk Group 3 BRUCELLA! Per Michener MI905 M5U1 and PHAC CBS 3rd Ed., Brucella is the #1 laboratory-acquired bacterial aerosol infection. Frontline Canadian sentinel labs MUST stay inside a certified Class II BSC, NEVER sniff plates, NEVER run MALDI-TOF (commercial libraries misidentify Brucella as Ochrobactrum anthropi!) or Vitek/API panels, tape plates shut, alert leadership & Provincial PHL / NML Winnipeg, and ship strictly as TDG Category A UN 2814 (P620)!",
      distractorNotes: [
        "B. bronchiseptica grows rapidly in 24h on MacConkey and is MOTILE; open-bench MALDI-TOF/Vitek on suspect Brucella triggers a severe laboratory exposure!",
        "H. influenzae requires X+V (no growth on plain SBA), is rapid urease-negative, and never excuses bypassing RG3 sentinel containment.",
        "Cultured RG3 Brucella isolates MUST ship as TDG Category A UN 2814 (never Category B UN 3373 or Exempt!), and open-bench API strips generate deadly aerosols!",
      ],
      sourceCitation:
        "Michener MI905 Module 5 Unit 1 (pp. 30–32, Table 5); PHAC Canadian Biosafety Standard (3rd Ed.); CPHLN / NML Winnipeg Sentinel Guidelines; Transport Canada TDG UN 2814; CAMLPR SF-3, SF-4, SF-8, RC-7.",
      is2026Update: true,
      canadaUpdateNote:
        "2026 Canadian sentinel protocols strictly prohibit open-bench MALDI-TOF MS (which misIDs Brucella as Ochrobactrum anthropi while creating aerosols) and automated Vitek/Phoenix cards on suspect RG3 Brucella; seal in Class II BSC and ship TDG Cat A UN 2814.",
      difficulty: "case",
    },
    {
      id: "mb6-q14",
      discipline: "microbiology",
      moduleId: "mb-6",
      dacumDomain: "SF",
      dacumCode: "SF-3",
      stem: "Compare two additional Canadian Risk Group 3 zoonotic sentinel Gram-negative scenarios:\n• Case A (Canadian hunter with a painful finger ulcer and axillary lymphadenopathy after skinning wild rabbits): slow (3-day) blue-gray mucoid colonies ONLY on cysteine-enriched Chocolate agar (IsoVitaleX) and BCYE (NO growth on SBA or MacConkey!), tiny faintly staining GN coccobacilli, OXIDASE-NEGATIVE, weakly catalase-positive, UREASE-NEGATIVE, β-lactamase-positive.\n• Case B (diabetic traveler returning from Southeast Asia with cavitary pneumonia & sepsis): wrinkled colonies, bipolar 'safety-pin' GN rods, OXIDASE-POSITIVE, motile, resistant to polymyxin/colistin and gentamicin, susceptible to amoxicillin-clavulanate.\nWhich identification and Canadian TDG/biosafety rule covers BOTH cases?",
      options: [
        "Case A = Pasteurella multocida (RG2); Case B = Pseudomonas aeruginosa (RG2) — process on the open bench and ship TDG Category B (UN 3373)",
        "Case A = Francisella tularensis (ulceroglandular tularemia — penetrates intact skin, wear gloves!); Case B = Burkholderia pseudomallei (melioidosis — contrast non-motile equine B. mallei); BOTH are RG3 sentinel agents requiring immediate Class II BSC containment, ZERO sniffing/MALDI-TOF/Vitek, urgent Provincial PHL / NML Winnipeg notification, and TDG Category A (UN 2814, P620) transport",
        "Case A = Brucella suis (rapid urease-positive, oxidase-positive); Case B = Stenotrophomonas maltophilia (oxidase-negative); verify by open-bench MALDI-TOF extraction",
        "Case A = Haemophilus ducreyi; Case B = Burkholderia cepacia complex — confirm X-factor satellitism on open bench and discard in routine sharps waste",
      ],
      correctIndex: 1,
      analogyRationale:
        "Complete RG3 Zoonotic Sentinel Shield! Case A is Francisella tularensis (Michener MI905 M5U1 pp. 34–36): cottontail rabbits/ticks causing ulceroglandular tularemia (70–85%), requires cysteine (IsoVitaleX-Chocolate/BCYE ONLY — NO SBA or MacConkey!), tiny GN coccobacilli, OXIDASE-NEGATIVE, UREASE-NEGATIVE, β-lactamase(+), and can penetrate intact skin (gloves + Class II BSC!). Case B is Burkholderia pseudomallei (melioidosis, SE Asia/Australia; bipolar safety-pin, Ox+, motile, polymyxin/gentamicin-R, amox-clav-S; contrast non-motile equine B. mallei). Under PHAC CBS 3rd Ed. & CPHLN, BOTH demand immediate Class II BSC containment, ZERO open-bench sniffing/MALDI-TOF/Vitek, urgent PHL / NML Winnipeg referral, and Transport Canada TDG Category A UN 2814 (P620)!",
      distractorNotes: [
        "Pasteurella multocida grows rapidly in 24h on SBA and is oxidase-positive; P. aeruginosa is gentamicin/polymyxin-susceptible (typically) and not a bipolar safety-pin melioidosis agent.",
        "Brucella is oxidase-POSITIVE and rapid urease-POSITIVE (Case A is Ox−/Urea−/cysteine-dependent!), and Stenotrophomonas is oxidase-NEGATIVE.",
        "H. ducreyi causes genital chancroid (not rabbit ulceroglandular disease) and neither RG3 isolate may ever be manipulated on the open bench!",
      ],
      sourceCitation:
        "Michener MI905 Module 5 Unit 1 (pp. 34–36) & Module 7 Unit 1 (p. 11); PHAC CBS 3rd Ed.; CPHLN Sentinel Guidelines; Transport Canada TDG UN 2814; CAMLPR SF-1, SF-3, SF-4, RC-7.",
      is2026Update: true,
      canadaUpdateNote:
        "Cultured isolates of F. tularensis, B. pseudomallei, and B. mallei are Risk Group 3 agents excluded from open-bench MALDI-TOF/automated ID and legally require Transport Canada TDG Category A (UN 2814, P620) shipment to Provincial PHL / NML Winnipeg.",
      difficulty: "case",
    },
    {
      id: "mb6-q15",
      discipline: "microbiology",
      moduleId: "mb-6",
      dacumDomain: "RC",
      dacumCode: "RC-5",
      stem: "Within 18 hours of a deep domestic cat bite to the hand, a patient develops rapidly worsening erythema, swelling, and purulent wound drainage. Wound swab culture at 24 hours (5% CO₂) yields smooth gray non-hemolytic colonies on 5% Sheep Blood Agar and Chocolate agar with NO growth on MacConkey agar. The non-motile Gram-negative coccobacilli are catalase-positive, oxidase-positive, INDOLE-POSITIVE, and sucrose-positive. Simultaneously, a second patient's extended-incubation blood culture (subacute endocarditis after dental work) grows a fastidious CO₂-dependent, MacConkey-negative Gram-negative rod that PITS the agar and smells like BLEACH (oxidase+, catalase−). Identify BOTH organisms and the appropriate reporting/treatment pearl:",
      options: [
        "Cat bite = Francisella tularensis (streptomycin; RG3 stop); Endocarditis = Cardiobacterium hominis (pitting agar, catalase-positive)",
        "Cat bite = Brucella canis (rapid urease+, doxycycline + gentamicin); Endocarditis = Kingella kingae (non-hemolytic, bleach odor, catalase-positive)",
        "Cat bite = Pasteurella multocida (oral flora of 70–90% of cats; PENICILLIN / amoxicillin-clavulanate drug of choice); Endocarditis = Eikenella corrodens (HACEK fastidious Gram-negative rod — pits agar, bleach odor, oxidase+, catalase−; alert clinician & extend blood culture communication per SOP!)",
        "Cat bite = Pseudomonas aeruginosa (grape odor, cetrimide+); Endocarditis = Haemophilus influenzae (grows rapidly on MacConkey agar)",
      ],
      correctIndex: 2,
      analogyRationale:
        "Animal Bite vs. HACEK Endocarditis Classic (Michener MI905 M5U1 pp. 33–38)! Pasteurella multocida colonizes the mouths of 70–90% of healthy cats (40–66% of dogs) and triggers explosive cellulitis within 24 hours of a bite/scratch: grows readily on SBA & Chocolate (NO MacConkey!), non-motile GN coccobacilli, Cat(+), Ox(+), INDOLE(+), sucrose(+), and PENICILLIN (or amoxicillin-clavulanate) is the drug of choice! Meanwhile, Eikenella corrodens is the classic 'E' of the slow blood-culture HACEK endocarditis group (Haemophilus/Aggregatibacter, Cardiobacterium, Eikenella, Kingella): normal oral flora causing dental/human-bite/endocarditis infections, unmistakably PITTING the agar with a BLEACH odor (oxidase+, catalase−, asaccharolytic)!",
      distractorNotes: [
        "F. tularensis does NOT grow in 24h on SBA and is oxidase-negative/indole-negative; Cardiobacterium hominis forms Gram-variable rosettes/teardrops rather than agar pitting with bleach odor.",
        "Brucella is slow-growing (≥48h) and indole-negative; Kingella kingae is β-hemolytic (though it can pit agar) and lacks the hallmark bleach odor of Eikenella.",
        "P. aeruginosa grows strongly on MacConkey agar and is indole-negative; H. influenzae never grows on MacConkey agar.",
      ],
      sourceCitation:
        "Michener MI905 Module 5 Unit 1 (pp. 33–34, 37–38, Appendix: HACEK Organisms); CAMLPR DACUM PT-6, EI-1, RC-3, RC-5.",
      difficulty: "case",
    },
  ],
  sources: [
    "CAMLPR Clinical Microbiology Competency Profile / DACUM (Feb 2025) — PT-3 to PT-10, EI-1 to EI-7, SF-1 to SF-8, RC-1 to RC-8",
    "Michener Institute of Education at UHN — MI905 Tutorials in Microbiology, Module 3 Unit 3: Neisseria and Moraxella catarrhalis (2023)",
    "Michener Institute of Education at UHN — MI905 Tutorials in Microbiology, Module 5 Unit 1: Fastidious Gram-Negative Bacteria (2023)",
    "Michener Institute of Education at UHN — MI905 Tutorials in Microbiology, Module 7 Unit 1: Pseudomonas and Related Organisms (2023)",
    "Michener Institute of Education at UHN — MI905 Tutorials in Microbiology, Module 7 Unit 2: Campylobacter, Vibrio, Aeromonas and Similar Organisms (2023)",
    "Public Health Agency of Canada (PHAC) — Canadian Biosafety Standard (3rd Edition), Canadian STI Guidelines, & Nationally Notifiable Diseases",
    "National Microbiology Laboratory (NML Winnipeg) / CPHLN — Risk Group 3 Sentinel Rule-Out Guidelines (Brucella, Francisella tularensis, Burkholderia mallei/pseudomallei)",
    "Transport Canada — Transportation of Dangerous Goods (TDG) Regulations, Category A Infectious Substances (UN 2814, P620)",
    "CLSI M100 (2024–2026) — Performance Standards for Antimicrobial Susceptibility Testing (Stenotrophomonas maltophilia, Non-Fermenters, Haemophilus & Neisseria)",
  ],
};
