import type { StudyModule } from "@/types/portal";

export const MB2_MODULE: StudyModule = {
  id: "mb-2",
  code: "MB-2",
  discipline: "microbiology",
  order: 2,
  title: "Pre-Analytical Microbiology, Specimen Rejection, Gram Stain & Culture Media",
  subtitle:
    "Site-specific Canadian specimen acceptance/rejection (sputum Bartlett score, urine 2-hr & SI loop math, blood cultures), Michener MI905 Gram stain chemistry, primary & anaerobic culture media, and incubation atmospheres.",
  status: "ready",
  releasePhase: 2,
  estimatedMinutes: 95,
  dacumDomains: ["SC", "PT", "QA"],
  dacumSummary:
    "Maps directly to CAMLPR Clinical Microbiology DACUM (Feb 2025) Specimen Collection (SC-1 to SC-10), Preparation & Testing (PT-1 to PT-7, PT-10 to PT-12), and Quality Assurance (QA-2, QA-4, QA-6, QA-8, QA-9), integrated with Michener Institute MI905 Module 1 Unit 2 (Gram Stain Theory) and Module 2 Units 2–3 (Overview of Culture Media & Anaerobic Culture Media), CLSI M40/M22, and Canadian SI urine colony count reporting.",
  audioUrl: "/audio/mb-2.mp3",
  audioDurationSec: 1380,
  podcastChapters: [
    {
      index: 0,
      title: "The Bouncer at the Lab Door: Specimen Acceptance, Rejection & Irreplaceable Samples",
      startSec: 0,
      analogyId: "mb2-a3",
      treeId: "mb2-tree-1",
      summary:
        "Two unique patient identifiers, chain of custody, standard rejection triggers (dry swabs, leaking tubes, formed stool for C. difficile, inpatient >3-day stool rule, poor anaerobic sites), and the irreplaceable CSF/tissue physician-waiver rule.",
    },
    {
      index: 1,
      title: "Site-Specific Triage: Sputum Scores, Urine 2-Hr & SI Loop Math, Blood & CSF",
      startSec: 260,
      analogyId: "mb2-a3",
      treeId: "mb2-tree-1",
      summary:
        "NEVER-refrigerate trio (CSF, Neisseria gonorrhoeae, anaerobes) vs. 4°C storage (urine, sputum), Bartlett sputum SEC/PMN screening, urine 2-hr RT cutoff & Canadian SI calibrated loop math (×10⁶ CFU/L), and blood culture SPS/volume rules.",
    },
    {
      index: 2,
      title: "Brick Wall vs. Lipid Fence: Michener MI905 Gram Stain Chemistry & Troubleshooting",
      startSec: 560,
      analogyId: "mb2-a1",
      treeId: "mb2-tree-2",
      summary:
        "Peptidoglycan vs. outer LPS lipid composition, methanol vs. heat fixation, crystal violet → iodine mordant → critical acetone-alcohol decolorizer → safranin, decolorizer speeds, old/antibiotic-damaged GP traps, and ATCC QC troubleshooting.",
    },
    {
      index: 3,
      title: "Restaurant Buffet, Bouncer & Oxygen-Zone Hotel: Primary & Anaerobic Media",
      startSec: 860,
      analogyId: "mb2-a2",
      treeId: "mb2-tree-2",
      summary:
        "MI905 agar concentrations & distilled water, 5% defibrinated sheep blood (α/β/γ hemolysis), Chocolate (X & V factors), MacConkey (bile/CV + lactose/neutral red), CNA/PEA, MTM, and anaerobic PRAS/BBE/KVLB/Thioglycollate boiling rules.",
    },
    {
      index: 4,
      title: "Climate-Controlled Rooms: Incubation Atmospheres, Plate Panels & Rapid-Fire Quiz",
      startSec: 1140,
      analogyId: "mb2-a2",
      treeId: "mb2-tree-2",
      summary:
        "Ambient vs. capnophilic (5–10% CO₂) vs. microaerophilic (5% O₂ at 42°C for Campylobacter) vs. anaerobic atmospheres, site-specific primary plate panels, plus a 5-question oral rapid-fire exam drill.",
    },
  ],
  podcastTranscript: [
    // ==================== CHAPTER 0 (11 turns) ====================
    {
      id: "mb2-t01",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Welcome back to Clinical Microbiology Module Two! I am Dr. Maya, and right across the desk with a fresh notebook is Sam. In Module One we locked down Canadian biosafety and lab quality. Today we tackle the heartbeat of bench microbiology: pre-analytical specimen acceptance and rejection, Michener M I nine zero five Gram stain chemistry, primary and anaerobic culture media, and incubation atmospheres.",
    },
    {
      id: "mb2-t02",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Honestly, Maya, back in school I thought real microbiology only started once colonies grew on a plate! Yet looking at the February twenty twenty five CAMLPR DACUM blueprint, Specimen Collection and Pre-Analytical Triage cover ten full competencies. Why does the Canadian exam grill us so hard on specimen rejection?",
    },
    {
      id: "mb2-t03",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Because of the most unforgiving rule in clinical microbiology: garbage in equals misleading antibiotics out. Even a modern MALDI-TOF mass spectrometer cannot rescue a swab that dried out in transit or a sputum cup filled with cheek saliva. Picture yourself at the accessioning window as the Bouncer at the Lab Door. Your velvet rope protects patient care before a single agar plate is ever touched.",
    },
    {
      id: "mb2-t04",
      speaker: "Sam",
      chapterIndex: 0,
      text: "I love the Lab Door Bouncer image! Okay, I am standing at the velvet rope checking IDs at accessioning. What is my non-negotiable identity check before any container crosses the threshold?",
    },
    {
      id: "mb2-t05",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Every specimen container and its matching requisition must carry at least two identical unique patient identifiers, such as full legal name, date of birth, or provincial personal health number. Microbiology also demands the exact anatomic source, collection date and time, and clinical history. A vague label reading just wound is useless because a superficial skin swab and a deep surgical joint aspirate require completely different media and interpretation.",
    },
    {
      id: "mb2-t06",
      speaker: "Sam",
      chapterIndex: 0,
      text: "And if a forensic or legal swab comes through, such as a sexual assault kit, strict chain of custody under S C five applies: tamper-evident packaging, every single handoff signed and timed, unbroken documentation in the L I S, and locked storage.",
    },
    {
      id: "mb2-t07",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Spot on! Now memorize the classic automatic rejections our Lab Door Bouncer turns away immediately. First: unlabeled or mislabeled routine containers. Second: grossly leaking containers or cracked vials, which endanger staff and invite environmental contamination. Third: specimens placed in formalin fixative, because formalin kills every viable microbe on contact. Fourth: dry swabs without transport medium, where fragile pathogens desiccate rapidly.",
    },
    {
      id: "mb2-t08",
      speaker: "Sam",
      chapterIndex: 0,
      text: "What about stool and anaerobic specimen rejections? I know Canadian hospitals enforce really strict stewardship rules on both of those.",
    },
    {
      id: "mb2-t09",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Huge exam favourites! First, reject any formed or solid stool submitted for Clostridioides difficile testing. Notice the modern taxonomy: Clostridioides difficile, no longer Clostridium. Only unformed liquid or soft stool conforming to the container shape is tested, because testing formed stool detects harmless asymptomatic carriers. Second, enforce the Canadian three-day inpatient rule: reject routine bacterial stool culture and ova and parasites after more than three days in hospital, because nosocomial diarrhea is overwhelmingly Clostridioides difficile.",
    },
    {
      id: "mb2-t10",
      speaker: "Sam",
      chapterIndex: 0,
      text: "And for obligate anaerobes, you reject swabs from sites already packed with indigenous normal anaerobic flora, like throat swabs, vaginal swabs, expectorated sputum, voided urine, or routine stool! Wait, Maya: what if an unlabeled specimen is cerebrospinal fluid or a surgical brain biopsy? Does the Lab Door Bouncer throw it away?",
    },
    {
      id: "mb2-t11",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Never, ever discard an irreplaceable specimen! That is a golden Canadian exam rule. For invasive, non-repeatable specimens like cerebrospinal fluid, intraoperative surgical tissue, deep bone aspirates, or positive blood cultures, hold the sample safely at the proper temperature, contact the ordering physician or operating room immediately for documented signed identification attestation, process urgently without delaying care, log an occurrence report, and append a permanent identification disclaimer on the final report.",
    },

    // ==================== CHAPTER 1 (12 turns) ====================
    {
      id: "mb2-t12",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Holding an irreplaceable surgical biopsy with physician sign-off while rejecting an unlabeled routine urine cup is crystal clear. Now let us triage five specimens hitting my bench at once: cerebrospinal fluid, midstream urine, sputum, a throat swab, and a stool container. Who jumps straight to priority number one?",
    },
    {
      id: "mb2-t13",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Cerebrospinal fluid wins STAT priority every single time! Acute meningitis can turn fatal in hours, so process cerebrospinal fluid immediately inside a certified Class two biosafety cabinet to shield yourself from meningococcal aerosols. And memorize the Never-Refrigerate Trio cold: cerebrospinal fluid, Neisseria gonorrhoeae genital or throat swabs, and obligate anaerobic aspirates or tissues are NEVER placed in the four degrees Celsius refrigerator!",
    },
    {
      id: "mb2-t14",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Why does the four degrees Celsius refrigerator destroy those three specimens when urine and sputum love being chilled?",
    },
    {
      id: "mb2-t15",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Two very clear mechanisms! Fastidious pathogens like Neisseria meningitidis, Neisseria gonorrhoeae, and Haemophilus influenzae suffer lethal cold shock at four degrees Celsius, so if there is any brief delay, hold cerebrospinal fluid and gonococcal swabs at room temperature or in a thirty five degrees Celsius incubator. For anaerobes, cold liquids actually dissolve MORE oxygen than warm liquids, poisoning strict anaerobes, so keep anaerobic gassed-out tubes strictly at room temperature and plate within twenty minutes.",
    },
    {
      id: "mb2-t16",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Cold liquids trap more dissolved gas, just like cold ginger ale stays fizzy longer than warm soda! Now contrast that with urine and sputum.",
    },
    {
      id: "mb2-t17",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Urine and sputum contain low-level contaminants that double rapidly at room temperature and ruin your clinical interpretation. Memorize the strict Canadian urine timeline: unpreserved urine must be plated within two hours at room temperature. If it cannot reach the bench within two hours at room temperature, keep it up to twenty four hours refrigerated at four degrees Celsius, or collect it into a grey-top boric acid preservative tube stable for forty eight hours. Unpreserved urine sitting more than two hours at room temperature must be rejected!",
    },
    {
      id: "mb2-t18",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Speaking of urine, let us drill Canadian S I urine colony counts! Older American study books report colony forming units per milliliter. How do Canadian labs convert calibrated loop counts into S I units?",
    },
    {
      id: "mb2-t19",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Keep this conversion razor sharp because it appears directly in Microbiology one hundred question forty five! Canadian hospital labs report quantitative urine counts in times ten to the six colony forming units per liter. Because one liter equals one thousand milliliters, multiply any milliliter count by one thousand. On a standard zero point zero zero one milliliter calibrated loop, one colony equals one thousand per milliliter, which equals one times ten to the six colony forming units per liter. Therefore, one hundred colonies on a zero point zero zero one milliliter loop equals one hundred times ten to the six, or ten to the eight colony forming units per liter, our classic Canadian UTI threshold matching legacy ten to the five per milliliter!",
    },
    {
      id: "mb2-t20",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Now let me run the trickier zero point zero one milliliter calibrated loop used for sterile catheter or cystoscopy urines! Suppose I inoculate a cystoscopy urine with a zero point zero one milliliter loop and count one hundred twenty colonies on Sheep Blood Agar. One colony equals one hundred per milliliter, which equals zero point one times ten to the six per liter. Multiply one hundred twenty by zero point one, and I report twelve times ten to the six colony forming units per liter!",
    },
    {
      id: "mb2-t21",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Spot on! Always double-check loop volume so you do not fall for the one hundred twenty times ten to the six trap. Now quick check on expectorated sputum screening: before you waste agar plates, scan a direct Gram stain under ten times low power. What is the Bartlett or Murray-Washington rejection rule?",
    },
    {
      id: "mb2-t22",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Squamous epithelial cells come from the cheeks and mouth, while neutrophils come from infected lungs! If I see more than twenty five squamous epithelial cells per low power field, or more than ten squamous epithelial cells with few neutrophils under stricter Bartlett scoring, that sample is saliva, not lung sputum, so I reject it and request a deep early-morning cough. Quality sputum shows fewer than ten squamous epithelial cells and more than twenty five neutrophils per low power field.",
    },
    {
      id: "mb2-t23",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Exactly right, remembering never to reject acid-fast, Legionella, or cystic fibrosis specimens based on epithelial counts. Finish site triage with blood cultures and stool transport: for adult blood cultures, prep the skin with two percent chlorhexidine in seventy percent alcohol to stop skin contamination, then draw two to three sets of twenty to thirty milliliters split equally between aerobic and anaerobic bottles containing zero point zero two five to zero point zero five percent S P S anticoagulant to prevent clotting and neutralize complement and phagocytes. An anaerobic bottle alone misses strict aerobes and yeasts like Candida albicans! For delayed bacterial stool cultures, use Cary-Blair transport medium at four degrees Celsius.",
    },

    // ==================== CHAPTER 2 (12 turns) ====================
    {
      id: "mb2-t24",
      speaker: "Sam",
      chapterIndex: 2,
      text: "That Candida anaerobic bottle reminder and Cary-Blair rule connect everything cleanly! Now let us move to the staining sink for Michener M I nine zero five Module One Unit Two: Gram Stain Theory. Give me an unforgettable analogy for WHY Gram-positives stay purple and Gram-negatives turn pink!",
    },
    {
      id: "mb2-t25",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Picture the Thick Brick Wall versus the Thin Lipid Fence! Per Michener M I nine zero five, Gram-positive bacteria wear a massive cell wall made of roughly ninety percent thick cross-linked peptidoglycan with almost zero lipid, just zero to two percent. Gram-negative bacteria wear a thin five to twenty percent peptidoglycan layer wrapped inside an outer lipopolysaccharide and lipoprotein lipid fence making up ten to twenty percent of the wall.",
    },
    {
      id: "mb2-t26",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Before adding crystal violet, how does Michener recommend preparing and fixing the smear so we do not distort bacteria or neutrophils?",
    },
    {
      id: "mb2-t27",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Roll swabs gently or emulsify a tiny touch of colony in saline to keep chains and clusters intact, spread a thin air-dried monolayer, and fix so cells stick to the glass and most microbes are killed. You can pass gently over heat without scorching cells, or better yet immerse the slide in ninety five percent methanol for two minutes to preserve super crisp bacteria and human neutrophils.",
    },
    {
      id: "mb2-t28",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Ninety five percent methanol for two minutes! Now walk me step by step through all four Gram stain reagents on our Brick Wall and Lipid Fence, plus what happens if someone accidentally skips a bottle!",
    },
    {
      id: "mb2-t29",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Step one is the primary stain, crystal violet, for one minute. Because crystal violet is a positively charged basic dye, it diffuses into EVERY cell and forms ionic bonds with negatively charged cellular groups like nucleic acid phosphates. After rinsing gently with water, both Gram-positives and Gram-negatives look purple. Obviously, omitting crystal violet leaves everything pink after counterstaining!",
    },
    {
      id: "mb2-t30",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Step two is Gram's iodine for one minute, called a mordant or trapping agent. What is iodine physically doing inside the cell?",
    },
    {
      id: "mb2-t31",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Iodine binds crystal violet inside the cell to create a bulky crystal violet-iodine complex, C V I, like inflating a huge beach ball inside a small room so it cannot fit back out the door! If a technologist omits Gram's iodine or uses old decomposed iodine, that bulky complex never forms, crystal violet flushes straight out during decolorization, and Gram-positive Staphylococcus turns falsely pink!",
    },
    {
      id: "mb2-t32",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Now step three, the critical decolorization step with acetone-alcohol! Give me Michener's decolorizer speed ranking and the exact wall chemistry.",
    },
    {
      id: "mb2-t33",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Decolorization lasts roughly five to twenty seconds until blue runoff stops, halted immediately with water. Per Michener, ninety five percent ethanol is slowest, fifty-fifty acetone-ethanol is intermediate, and pure acetone is fastest. Always drain excess rinse water first because fifty to seventy five percent aqueous alcohol actually decolorizes FASTER than ninety five percent ethanol! In Gram-negatives, solvent extracts the outer lipid fence, widening pores so C V I washes out colorless. In Gram-positives, alcohol dehydrates the thick peptidoglycan brick wall, shrinking pores tightly shut and trapping C V I inside! Skip decolorizer and everything stays purple.",
    },
    {
      id: "mb2-t34",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Step four is safranin counterstain for thirty to sixty seconds, or dilute carbol fuchsin for faint Campylobacter or Bacteroides! Skip safranin and Gram-negatives stay colorless and invisible. Now drill me on the two big Q C troubleshooting traps.",
    },
    {
      id: "mb2-t35",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Always check our daily control slide: Staphylococcus aureus A T C C twenty five nine twenty three and Escherichia coli A T C C twenty five nine twenty two, plus pink human neutrophils as a built-in internal check. Trap one: pink Staphylococcus aureus means over-decolorization, undrained slide water, omitted or expired iodine, OR an old culture over twenty four to forty eight hours or beta-lactam antibiotic-damaged Gram-positive walls where porous bricks leak C V I. Trap two: purple Escherichia coli and purple neutrophils mean under-decolorization or a smear made too thick! Never release patient results when Q C fails; repeat immediately. Also remember K O H clears skin keratin for fungi, Calcofluor white binds fungal chitin, and acid-fast stains detect mycolic acids.",
    },

    // ==================== CHAPTER 3 (12 turns) ====================
    {
      id: "mb2-t36",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Every single Michener Gram stain trap is locked in! Now let us cross over to Michener M I nine zero five Module Two Units Two and Three: Culture Media. How do I keep enriched, selective, differential, enrichment, and anaerobic media crystal clear?",
    },
    {
      id: "mb2-t37",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Welcome to the Restaurant Buffet, Velvet-Rope Bouncer, and Oxygen-Zone Hotel! First nail two Michener prep rules: use distilled water with electrical resistance at least five hundred thousand ohms per centimeter, never tap water loaded with inhibitory copper or chlorine, and rely on enzymatic peptones rather than acid hydrolysates to preserve amino acids and vitamins. Second, seaweed agar melts at ninety to one hundred degrees Celsius and solidifies at thirty eight to forty two degrees Celsius. Memorize the concentration ladder: zero point zero five to zero point one percent slows oxygen currents in thioglycollate broth; zero point two to zero point five percent makes semi-solid motility agar; one to two percent gives solid plates; and above two percent stops Proteus swarming!",
    },
    {
      id: "mb2-t38",
      speaker: "Sam",
      chapterIndex: 3,
      text: "That agar concentration ladder is gold! Now seat me at the Enriched Restaurant Buffet: Sheep Blood Agar and Chocolate Agar.",
    },
    {
      id: "mb2-t39",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Sheep Blood Agar is both enriched AND differential! Cool autoclaved Columbia or Trypticase Soy agar to forty five to fifty degrees Celsius, then aseptically add five percent defibrinated sheep blood. Glass-bead defibrination halts clotting without inhibitory anticoagulants, and human blood is avoided because it carries antibodies and antibiotics! Intact sheep red cells let you read hemolysis under transmitted light: alpha is partial green-brown lysis like Streptococcus pneumoniae, beta is complete transparent clearing like Streptococcus pyogenes and Staphylococcus aureus, and gamma is zero hemolysis like Enterococcus faecalis.",
    },
    {
      id: "mb2-t40",
      speaker: "Sam",
      chapterIndex: 3,
      text: "And if someone accidentally adds sheep blood while the molten agar is still eighty five degrees Celsius, they burst the red cells and invent Chocolate Agar!",
    },
    {
      id: "mb2-t41",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Exactly! Chocolate agar uses heated lysed blood around eighty five degrees Celsius, or purified hemoglobin plus IsoVitaleX, releasing Factor X hemin and Factor V N A D for picky VIPs like Haemophilus influenzae and Neisseria gonorrhoeae. Note that Michener also contrasts heated blood with laked blood, made without heat by freeze-thawing, saponin, or sterile water so heat-sensitive nutrients survive. And remember: because red cells are already lysed brown, Chocolate agar NEVER shows hemolysis!",
    },
    {
      id: "mb2-t42",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Now bring on the Velvet-Rope Bouncer plus Color-Coded Wristbands: MacConkey agar, C N A, P E A, and Modified Thayer-Martin!",
    },
    {
      id: "mb2-t43",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "On MacConkey agar, bile salts and crystal violet act as bouncers blocking Gram-positives so only Gram-negative rods enter. Inside, lactose plus the pH indicator neutral red turns acid-producing lactose fermenters like Escherichia coli and Klebsiella bright pink to red, while non-lactose fermenters like Salmonella, Shigella, Proteus, and Pseudomonas stay clear and colorless! Conversely, Columbia C N A with colistin and nalidixic acid, and P E A with phenylethyl alcohol, block Gram-negatives so Gram-positive cocci grow cleanly from mixed swabs.",
    },
    {
      id: "mb2-t44",
      speaker: "Sam",
      chapterIndex: 3,
      text: "And Modified Thayer-Martin or New York City agar uses vancomycin, colistin, nystatin, and trimethoprim to isolate Neisseria gonorrhoeae from flora-heavy throat or rectal swabs! Quickly contrast enriched plates with enrichment broths.",
    },
    {
      id: "mb2-t45",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Enriched solid plates like Blood and Chocolate add extra nutrients for fastidious pathogens. Enrichment media are selective LIQUID broths like Selenite F, Tetrathionate, or L I M broth that suppress background flora while amplifying scarce Salmonella or Group B Streptococcus before you subculture onto solid plates. Now let us check into the Oxygen-Zone Hotel for anaerobic media!",
    },
    {
      id: "mb2-t46",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Hit me with every high-yield Michener Unit Three anaerobic rule: redox potential, selective plates, thioglycollate oxygen zones, and the resazurin boiling rule!",
    },
    {
      id: "mb2-t47",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Strict anaerobes lack catalase and superoxide dismutase, needing low redox potential below minus one hundred to minus three hundred millivolts maintained by reducing agents like thioglycollic acid, L-cysteine hydrochloride, or glutathione in cooked meat, plus hemin and vitamin K. Pre-reduced anaerobically sterilized, P R A S, media last over a year. Key anaerobic plates are Brucella blood agar, Bacteroides Bile Esculin or B B E for Bacteroides fragilis, and Kanamycin Vancomycin Laked Blood or K V L B enhancing pigment in Prevotella and Porphyromonas. In thioglycollate broth, aerobes hug the top, microaerophiles hover just beneath the surface, anaerobes stay at the bottom, and facultatives grow throughout. Store at room temperature in the dark. Resazurin turns pink when oxidized, while methylene blue turns blue. If the pink resazurin band exceeds thirty percent, or one centimeter, loosen the cap, boil ten minutes, cool rapidly, tighten the cap, and use within one day. NEVER boil twice!",
    },

    // ==================== CHAPTER 4 (13 turns) ====================
    {
      id: "mb2-t48",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Never boil thioglycollate twice and never put it in the fridge! Now bring home Chapter Four with our Four Climate-Controlled Rooms for incubation atmospheres, primary specimen plate panels, and our five-question oral rapid-fire quiz!",
    },
    {
      id: "mb2-t49",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Room One is Ambient Air at thirty five degrees Celsius: twenty one percent oxygen and zero point zero three percent carbon dioxide, ideal for MacConkey plates, routine urine cultures, Staphylococcus, and Enterobacterales. Room Two is the Capnophilic Suite at thirty five degrees Celsius: five to ten percent carbon dioxide and about fifteen percent oxygen, or three percent in a candle jar, needed by Haemophilus, Neisseria, and Streptococcus pneumoniae on primary blood and chocolate plates.",
    },
    {
      id: "mb2-t50",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Now give me Room Three and Room Four: Microaerophilic and the Strict Anaerobic Vault!",
    },
    {
      id: "mb2-t51",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Room Three is Microaerophilic: reduced five percent oxygen, ten percent carbon dioxide, and eighty five percent nitrogen. Crank the temperature to forty two degrees Celsius for Campylobacter jejuni to suppress competing fecal flora, or thirty five to thirty seven degrees Celsius for Helicobacter pylori. Room Four is the Anaerobic Vault at thirty five degrees Celsius: zero percent oxygen, five to ten percent carbon dioxide, five to ten percent hydrogen, and eighty to ninety percent nitrogen using a palladium catalyst and a colorless methylene blue or resazurin indicator strip!",
    },
    {
      id: "mb2-t52",
      speaker: "Sam",
      chapterIndex: 4,
      text: "And matching specimen sites to primary plate panels feels totally logical now: cerebrospinal fluid and sputum get Blood, Chocolate, and MacConkey agar plus thioglycollate for sterile cerebrospinal fluid; urine gets Blood and MacConkey; a throat swab for Neisseria gonorrhoeae gets Chocolate plus Modified Thayer-Martin in carbon dioxide; and a deep abscess gets aerobic plus anaerobic Brucella, B B E, K V L B, and thioglycollate! Ready for our five-question rapid-fire quiz!",
    },
    {
      id: "mb2-t53",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Rapid-fire question one: An unpreserved midstream urine sat four hours at room temperature, while a cerebrospinal fluid tube arrives beside it. Which specimen do you reject, which runs STAT first, and should either enter the four degrees Celsius refrigerator?",
    },
    {
      id: "mb2-t54",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Reject the unpreserved urine immediately because it exceeded two hours at room temperature! Process the cerebrospinal fluid STAT first inside a Class two biosafety cabinet, and NEVER refrigerate cerebrospinal fluid because cold shock kills Neisseria meningitidis and Haemophilus influenzae!",
    },
    {
      id: "mb2-t55",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "One for one! Rapid-fire question two: You inoculate a cystoscopy urine with a zero point zero one milliliter calibrated loop and count one hundred twenty colonies on Blood agar. What exact Canadian S I count do you report, and what if an expectorated sputum Gram stain shows thirty squamous epithelial cells per low power field?",
    },
    {
      id: "mb2-t56",
      speaker: "Sam",
      chapterIndex: 4,
      text: "On a zero point zero one milliliter loop, one hundred twenty colonies equals twelve times ten to the six colony forming units per liter! And thirty squamous epithelial cells per low power field exceeds twenty five, meaning saliva contamination, so reject that sputum and request a deep early-morning cough!",
    },
    {
      id: "mb2-t57",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Two for two! Rapid-fire question three: On your daily Gram stain Q C slide, Escherichia coli AND patient neutrophils stain dark purple, while on another day Staphylococcus aureus turns pink. Diagnose both failures!",
    },
    {
      id: "mb2-t58",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Purple Escherichia coli and purple neutrophils mean under-decolorization or a smear made too thick! Pink Staphylococcus aureus means over-decolorization, undrained rinse water, expired or omitted iodine, or an old antibiotic-damaged culture! In both cases, hold patient smears and repeat Q C!",
    },
    {
      id: "mb2-t59",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Three for three! Now finish strong with questions four and five! Question four: on MacConkey agar, what selective agents inhibit Gram-positives and why do Escherichia coli colonies turn bright pink? And question five: your thioglycollate broth is forty percent pink with resazurin, plus you need to incubate a Campylobacter jejuni stool plate. What two bench actions do you take?",
    },
    {
      id: "mb2-t60",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Question four: bile salts and crystal violet block Gram-positives on MacConkey agar, while lactose fermentation produces acid turning neutral red bright pink! Question five: loosen the thioglycollate cap, boil ten minutes, cool rapidly, tighten the cap, and use within one day without ever boiling twice, then incubate Campylobacter jejuni in a microaerophilic five percent oxygen, ten percent carbon dioxide room at forty two degrees Celsius! Five for five! Check out the interactive analogies, decision trees, and fifteen exam questions below before we tackle Aerobic Gram-Positive Cocci in Module Three!",
    },
  ],
  analogies: [
    {
      id: "mb2-a1",
      title: "Gram Stain Chemistry & Troubleshooting (Michener MI905)",
      metaphorTitle: "The Thick Brick Wall vs. The Thin Lipid Fence",
      everydayParallel:
        "Imagine pouring purple paint and foam-expanding glue into two sheds, then spraying both with paint thinner. Shed A has a massive, thick sponge-brick wall—when solvent hits it, the bricks dry out and clamp shut, locking the bulky purple paint-glue balls permanently inside. Shed B is just a thin wooden frame wrapped in a wax-plastic fence—the paint thinner instantly dissolves the wax fence, blowing wide holes so all the purple paint flushes straight out, leaving bare walls ready to soak up bright pink paint.",
      labReality:
        "Per Michener MI905 Module 1 Unit 2, Gram-positive cell walls contain ~90% thick peptidoglycan and only 0–2% lipid, whereas Gram-negative walls contain 5–20% thin peptidoglycan plus a 10–20% outer lipid (LPS/lipoprotein) membrane. (1) Basic positively charged crystal violet binds negatively charged cellular groups (e.g., nucleic acid phosphates). (2) Gram's iodine (mordant/trapping agent) complexes with crystal violet into a bulky CV-I molecule. (3) Acetone-alcohol (CRITICAL step; slowest = 95% ethanol, intermediate = 50:50 acetone-alcohol, fastest = pure acetone; drain water first!) extracts GN lipids (enlarging pores so CV-I escapes) while dehydrating GP peptidoglycan (shrinking pores to trap CV-I). (4) Safranin (or dilute carbol fuchsin for faint anaerobes/Campylobacter) counterstains decolorized GN cells pink/red.",
      svgType: "gram-stain-wall",
      keyTakeaways: [
        "Sequence & timing: Crystal violet (1 min) → Gram's iodine mordant (1 min) → Acetone-alcohol decolorizer (5–20 sec until blue stops running) → Safranin (30–60 sec). Fix gently with heat or 95% methanol (2 min).",
        "Drain ALL rinse water before decolorizing: 50–75% aqueous alcohol decolorizes FASTER than 95% ethanol, causing false pink Gram-positives!",
        "GP falsely PINK: over-decolorization, omitted/expired iodine, or aged (>24–48 hr) / beta-lactam-damaged Gram-positive cell walls.",
        "GN falsely PURPLE: under-decolorization or overly thick mucoid smear (watch human PMNs—they have no peptidoglycan and MUST stain pink!).",
        "Daily QC slide: Staphylococcus aureus ATCC 25923 (GP purple cocci) + Escherichia coli ATCC 25922 (GN pink rods). Never release patient smears if QC fails!",
      ],
      sourceCitation:
        "Michener Institute MI905 Module 1 Unit 2 (Gram Stain Theory, 2023); CAMLPR DACUM PT-3, PT-4, PT-7, QA-9; Microbiology 100 Q6.",
    },
    {
      id: "mb2-a2",
      title: "Enriched, Selective, Differential & Anaerobic Media (MI905)",
      metaphorTitle: "The Restaurant Buffet, Velvet-Rope Bouncer & Oxygen-Zone Hotel",
      everydayParallel:
        "Think of microbiology plates as three hospitality venues. Enriched media (SBA, Chocolate) are an all-you-can-eat gourmet buffet welcoming picky VIPs—Chocolate even pre-cracks the lobster shells (lysed RBCs) for Factor X and V! Selective-differential media (MacConkey) post a strict velvet-rope bouncer at the door to block Gram-positives, then hand lactose-eaters bright pink wristbands while non-fermenters stay clear. Finally, Thioglycollate broth is a vertical Oxygen-Zone Hotel: oxygen-loving aerobes book the penthouse, strict anaerobes hide in the airless basement, and a pink resazurin alarm warns if oxygen leaks too far downstairs.",
      labReality:
        "Per Michener MI905 Module 2 Units 2–3, use high-purity distilled water (≥500,000 ohm-cm) and inert seaweed agar (melts 90–100°C, solidifies 38–42°C; 0.05–0.1% liquid anti-convection in Thio, 0.2–0.5% semi-solid motility, 1–2% solid plates, >2% inhibits Proteus swarming). Add 5% defibrinated sheep blood (never human blood) at 45–50°C for SBA (α partial green, β complete clear, γ no hemolysis). Chocolate agar (heated ~85°C or hemoglobin + IsoVitaleX) supplies X (hemin) + V (NAD) for Haemophilus/Neisseria. MacConkey uses bile salts + crystal violet (selective) and lactose + neutral red (pink LF vs. clear NLF). CNA (colistin + nalidixic acid) and PEA select Gram-positives; MTM/NYC selects N. gonorrhoeae. Anaerobic media maintain low Eh (< −100 to −300 mV) via reducing agents (thioglycollic acid, L-cysteine HCl), PRAS prep, Brucella (Vit K/hemin), BBE (B. fragilis), and KVLB (laked blood for Prevotella/Porphyromonas).",
      svgType: "culture-media-buffet",
      keyTakeaways: [
        "Enriched vs. Enrichment: Enriched solid plates (SBA, Chocolate) supply extra growth factors; Enrichment liquid broths (Selenite F, Tetrathionate, LIM) inhibit normal flora to amplify scarce pathogens before subculture.",
        "Chocolate agar = lysed RBCs (X + V factors) → NEVER read hemolysis on Chocolate agar!",
        "MacConkey: Bile salts + Crystal Violet inhibit GP; Lactose + Neutral Red turn LF pink (E. coli, Klebsiella) and NLF clear (Salmonella, Shigella, Proteus, Pseudomonas).",
        "Thioglycollate broth: Store at RT in the dark. Resazurin turns pink when oxidized (Eo −42 mV; methylene blue turns blue at −11 mV). If pink band >30% (or >1 cm), loosen cap, boil 10 min, cool quickly, tighten cap, use within 1 day—NEVER boil twice!",
      ],
      sourceCitation:
        "Michener Institute MI905 Module 2 Units 2–3 (Overview of Culture Media & Anaerobic Culture Media, 2023); CAMLPR DACUM PT-2, PT-10, PT-11.",
    },
    {
      id: "mb2-a3",
      title: "Pre-Analytical Rejection, SI Urine Colony Counts & Atmospheres",
      metaphorTitle: "The Bouncer at the Lab Door & Four Climate-Controlled Rooms",
      everydayParallel:
        "A smart lab technologist combines a strict nightclub bouncer with a luxury hotel concierge. At the front door, the bouncer refuses unlabeled cups, leaking bottles, saliva masquerading as lung sputum, solid stool ordered for C. difficile, and warm 4-hour-old urines—except irreplaceable VIPs (like CSF or brain biopsies), who are escorted safely inside while the surgeon signs an identity affidavit. Inside, each bacterial guest is booked into the exact climate-controlled room it needs to survive: Ambient Air, Capnophilic CO₂, hot Microaerophilic 42°C, or the airless Anaerobic Vault.",
      labReality:
        "Verify ≥2 unique patient identifiers + anatomic site + collection time. Reject unlabeled/leaking routine containers, dry swabs, formalin samples, sputum >25 SEC/LPF (or >10 SEC with few PMNs), unpreserved urine >2 hr at RT (refrigerate 4°C ≤24 hr or boric acid ≤48 hr), formed stool for C. difficile, routine stool C&S/O&P after >3 inpatient days, and normal-flora swabs for anaerobes. NEVER refrigerate CSF, N. gonorrhoeae, or anaerobes! Calculate Canadian SI urine counts in ×10⁶ CFU/L (0.001 mL loop: colonies × 10⁶ CFU/L; 0.01 mL loop: colonies × 10⁵ = 0.1 × 10⁶ CFU/L). Match incubation atmospheres precisely: Ambient (21% O₂, 35°C), Capnophilic (5–10% CO₂, 35°C), Microaerophilic (5% O₂ / 10% CO₂, 42°C for Campylobacter), and Anaerobic (0% O₂, palladium catalyst).",
      svgType: "culture-media-buffet",
      keyTakeaways: [
        "NEVER Refrigerate Trio: CSF (STAT #1 inside BSC!), Neisseria gonorrhoeae swabs, and obligate anaerobes—keep at RT or 35°C (cold shock + higher O₂ solubility!).",
        "Irreplaceable Exception: NEVER discard unlabeled CSF, surgical tissue, deep aspirates, or blood cultures—hold safely, get physician signed attestation, and append an LIS disclaimer.",
        "Canadian SI Urine Math: ≥10⁸ CFU/L (= ≥100 × 10⁶ CFU/L) = significant bacteriuria. Watch the 0.01 mL cystoscopy loop: 120 colonies = 12 × 10⁶ CFU/L (NOT 120 × 10⁶)!",
        "Blood Cultures: 2–3 adult sets (20–30 mL/set) split aerobic + anaerobic (0.025–0.05% SPS). An anaerobic bottle alone misses strict aerobes and Candida albicans!",
      ],
      canadaUpdate2026: {
        title: "2026 Canadian Pre-Analytical Standards: SI Urine Reporting, C. difficile & Automated Workflows",
        legacyNote:
          "Older US textbooks report urine colony counts in CFU/mL (e.g., ≥10⁵ CFU/mL), refer to Clostridium difficile, and rely on delayed manual biochemical panels for primary identification.",
        modernRule:
          "Canadian labs report quantitative urines strictly in SI units (×10⁶ CFU/L, where ≥10⁸ CFU/L = ≥100 × 10⁶ CFU/L = ≥10⁵ CFU/mL), reject formed stool for Clostridioides difficile and routine stool cultures after >3 hospital days, and pair automated continuous-monitoring blood culture systems (aerobic + anaerobic pairs) with rapid MALDI-TOF MS and molecular diagnostics.",
      },
      sourceCitation:
        "CAMLPR Clinical Microbiology DACUM (Feb 2025) SC-1 to SC-10, PT-1, PT-11; Microbiology 100 Q42, Q45, Q51; ANAEROBIC_BACTERIA Reference.",
    },
  ],
  decisionTrees: [
    {
      id: "mb2-tree-1",
      title: "Microbiology Specimen Acceptance vs. Rejection & Storage Triage Tree",
      subtitle:
        "Pre-analytical accessioning workflow covering labeling defects, irreplaceable waivers, sputum Bartlett scores, urine 2-hr rules, CSF temperature rules, and C. difficile stool triage.",
      dacumCodes: ["SC-2", "SC-3", "SC-4", "SC-7", "SC-8", "SC-9", "PT-1", "QA-8"],
      startNodeId: "start",
      nodes: {
        start: {
          id: "start",
          prompt:
            "You are staffing the Canadian microbiology accessioning window (the Bouncer at the Lab Door). Select the incoming pre-analytical challenge to triage:",
          analogyHint:
            "Check identity, container integrity, specimen quality, and temperature stability before touching a single culture plate.",
          options: [
            {
              label:
                "Container / Identity Defect: An unlabeled specimen container or grossly leaking transport vial arrives at the window.",
              nextId: "id-leak-triage",
              isBestPractice: true,
              feedback:
                "First rule for labeling or container defects: immediately determine whether the specimen is routine/re-collectible OR invasive/irreplaceable!",
            },
            {
              label:
                "Specimen Quality & Suitability Screen: Expectorated sputum, delayed unpreserved urine, or formed stool for C. difficile arrives.",
              nextId: "sputum-urine-triage",
              isBestPractice: true,
              feedback:
                "Apply site-specific Canadian rejection rules—never waste plates or mislead clinicians with saliva, overgrown urine, or asymptomatic C. difficile colonization!",
            },
            {
              label:
                "STAT CSF Storage & Priority Triage: Clear CSF tube #2 arrives for meningitis C&S while routine specimens are queued.",
              nextId: "csf-storage",
              isBestPractice: true,
              feedback:
                "CSF is an immediate life-safety STAT priority with strict temperature and biosafety rules!",
            },
          ],
        },
        "id-leak-triage": {
          id: "id-leak-triage",
          prompt:
            "A specimen arrives unlabeled (missing 2 unique patient identifiers) or in a leaking container. Is it a routine re-collectible sample or an irreplaceable invasive specimen?",
          analogyHint:
            "The Lab Door Bouncer rejects routine unlabeled cups—but NEVER throws an irreplaceable CSF or brain biopsy in the trash!",
          options: [
            {
              label:
                "Routine re-collectible specimen (e.g., unlabeled midstream urine cup or leaking routine throat swab).",
              nextId: "terminal-reject-recollect",
              isBestPractice: true,
              feedback:
                "Correct! Routine unlabeled or leaking specimens must be rejected and recollected immediately to protect patient safety and technologist biosafety.",
            },
            {
              label:
                "Irreplaceable invasive specimen (e.g., CSF, intraoperative surgical tissue biopsy, deep bone/abscess aspirate, or blood culture).",
              nextId: "terminal-irreplaceable-waiver",
              isBestPractice: true,
              feedback:
                "Crucial Canadian exception! Hold the irreplaceable sample safely, obtain physician signed identification attestation, process urgently, and append a report disclaimer.",
            },
          ],
        },
        "sputum-urine-triage": {
          id: "sputum-urine-triage",
          prompt:
            "Select which incoming specimen fails Canadian pre-analytical suitability criteria:",
          analogyHint:
            "Check sputum epithelial count (10× LPF), urine room-temperature elapsed time (2-hr limit), and stool consistency for C. difficile.",
          options: [
            {
              label:
                "Expectorated sputum: Direct Gram stain (10× LPF) reveals >25 squamous epithelial cells (SEC)/LPF and <10 PMNs/LPF.",
              nextId: "terminal-sputum-reject",
              isBestPractice: true,
              feedback:
                "That is saliva from the oropharynx, NOT deep lower-respiratory sputum! Reject per Bartlett/Murray-Washington criteria.",
            },
            {
              label:
                "Unpreserved midstream urine collected 3.5 hours ago and held at room temperature (22°C) without boric acid.",
              nextId: "terminal-reject-recollect",
              isBestPractice: true,
              feedback:
                "Exceeds the strict 2-hour room temperature urine cutoff! Bacterial overgrowth invalidates quantitative Canadian SI (×10⁶ CFU/L) counts.",
            },
            {
              label:
                "Formed, solid brown stool submitted for Clostridioides difficile toxin / NAAT testing (or routine stool C&S on inpatient Day 6).",
              nextId: "terminal-cdiff-reject",
              isBestPractice: true,
              feedback:
                "Classic 2026 Canadian rejection! Formed stool detects harmless colonization, and routine inpatient stool C&S after >3 days is low-yield.",
            },
          ],
        },
        "csf-storage": {
          id: "csf-storage",
          prompt:
            "Clear CSF tube #2 arrives for bacterial meningitis C&S and Gram stain. How do you prioritize, contain, and store it if there is a brief processing delay?",
          analogyHint:
            "Remember the NEVER-Refrigerate Trio (CSF, N. gonorrhoeae, anaerobes) and Class II BSC aerosol protection!",
          options: [
            {
              label:
                "Process IMMEDIATELY as #1 STAT priority inside a certified Class II BSC; NEVER refrigerate (hold only at 35°C or room temperature if brief delay).",
              nextId: "terminal-csf-stat",
              isBestPractice: true,
              feedback:
                "100% textbook Canadian triage! Protects fastidious N. meningitidis / H. influenzae from cold shock and protects you from meningococcal aerosols.",
            },
            {
              label:
                "Place the CSF tube in the 4°C refrigerator while you finish plating routine urines so contaminating bacteria do not overgrow.",
              nextId: "csf-storage",
              isBestPractice: false,
              feedback:
                "CRITICAL ERROR! Never refrigerate CSF at 4°C—cold shock kills Neisseria meningitidis and Haemophilus influenzae, causing fatal false-negative meningitis cultures! Re-select the safe protocol.",
            },
          ],
        },
        "terminal-reject-recollect": {
          id: "terminal-reject-recollect",
          prompt: "Routine specimen rejection and recollection workflow complete.",
          isTerminal: true,
          outcomeTitle: "Specimen Rejected & Recollection Requested (SC-4 / SC-9)",
          outcomeAction:
            "Do NOT culture unlabeled/mislabeled routine containers, grossly leaking containers, or unpreserved urine >2 hours at room temperature (bacterial multiplication falsely elevates Canadian SI ×10⁶ CFU/L counts). Document the rejection reason in the LIS, notify the clinical unit promptly so collection is repeated, and instruct staff that delayed urines must be refrigerated at 4°C (≤24 hr) or collected in a boric acid gray-top tube (≤48 hr).",
          canadaRule:
            "CAMLPR SC-3, SC-4, SC-9 & QA-8: Two unique patient identifiers are mandatory; unpreserved urine is valid for ≤2 hours at RT or ≤24 hours at 4°C.",
        },
        "terminal-irreplaceable-waiver": {
          id: "terminal-irreplaceable-waiver",
          prompt: "Irreplaceable specimen identification waiver protocol complete.",
          isTerminal: true,
          outcomeTitle: "Irreplaceable Specimen Preserved — Physician Waiver & LIS Disclaimer",
          outcomeAction:
            "NEVER discard an irreplaceable invasive specimen (CSF, surgical biopsy, bone/deep abscess aspirate, or blood culture). Hold it securely at the proper temperature (RT/35°C for CSF/anaerobes), immediately contact the ordering physician or OR nurse to verify identity and complete a signed institutional identification waiver/attestation, process urgently without delaying care, log a QA non-conforming event, and append a permanent identification disclaimer to the final report.",
          canadaRule:
            "CAMLPR SC-9, PT-1 & QA-2: Irreplaceable specimens follow formal physician sign-off and disclaimer rules—never auto-discard without clinical authorization.",
        },
        "terminal-sputum-reject": {
          id: "terminal-sputum-reject",
          prompt: "Sputum quality rejection workflow complete.",
          isTerminal: true,
          outcomeTitle: "Sputum Rejected as Oropharyngeal Saliva (>25 SEC/LPF)",
          outcomeAction:
            "Reject the expectorated sputum for routine bacterial culture because >25 squamous epithelial cells (SEC)/LPF with <10 PMNs/LPF proves upper-respiratory saliva contamination rather than lower-respiratory secretions. Report 'Specimen rejected — excessive squamous epithelial cells consistent with oropharyngeal contamination; please submit deep early-morning cough specimen.' Note: Do NOT apply SEC rejection to AFB (mycobacteria), Legionella, or cystic fibrosis specimens.",
          canadaRule:
            "CAMLPR SC-4 & PT-4: Quality expectorated sputum requires <10 SEC/LPF and >25 PMNs/LPF on 10× LPF Gram stain screen (Bartlett / Murray-Washington criteria).",
        },
        "terminal-cdiff-reject": {
          id: "terminal-cdiff-reject",
          prompt: "Stool appropriateness rejection workflow complete.",
          isTerminal: true,
          outcomeTitle: "Formed C. difficile Stool / >3-Day Inpatient Routine Stool Rejected",
          outcomeAction:
            "Reject formed/solid stool submitted for Clostridioides difficile—only unformed liquid or soft stool conforming to the container (Bristol types 6–7) is accepted to avoid detecting asymptomatic colonization. Likewise, apply the Canadian 3-day inpatient rule: reject routine bacterial enteric stool C&S and O&P ordered >3 days after hospital admission (unless specific outbreak/travel/immunocompromised exception is approved by the microbiologist).",
          canadaRule:
            "2026 Canadian Microbiology Standards & CAMLPR SC-2/SC-4: Modern nomenclature is Clostridioides difficile; formed-stool and >3-day inpatient routine stool rejections prevent overtreatment and wasted lab resources.",
        },
        "terminal-csf-stat": {
          id: "terminal-csf-stat",
          prompt: "STAT CSF processing and temperature preservation complete.",
          isTerminal: true,
          outcomeTitle: "STAT CSF Processed Inside Class II BSC (NEVER Refrigerated)",
          outcomeAction:
            "Process CSF immediately as Priority #1 inside a certified Class II BSC (preventing aerosol exposure to Neisseria meningitidis). Centrifuge safely in sealed cups, prepare a cytospin/concentrated Gram stain (call any positive organisms immediately as a STAT critical value with read-back!), and inoculate SBA + Chocolate + MAC (plus Thioglycollate broth) into 5–10% CO₂ at 35°C. Never refrigerate CSF, N. gonorrhoeae swabs, or obligate anaerobes!",
          canadaRule:
            "CAMLPR SC-7, SC-8, SF-4 & Microbiology 100 Q14/Q51: CSF is #1 STAT priority, processed in a Class II BSC, and NEVER refrigerated at 4°C.",
        },
      },
    },
    {
      id: "mb2-tree-2",
      title: "Gram Stain QC & Media Plate Selection Decision Tree",
      subtitle:
        "Interactive troubleshooting for daily Gram stain QC failures (S. aureus / E. coli) and optimal primary aerobic & anaerobic media panel selection.",
      dacumCodes: ["PT-3", "PT-4", "PT-5", "PT-6", "PT-10", "PT-11", "QA-9"],
      startNodeId: "start",
      nodes: {
        start: {
          id: "start",
          prompt:
            "You are working the primary microscopy and bench-setup station. Choose which diagnostic workflow to resolve:",
          analogyHint:
            "Use Brick Wall vs. Lipid Fence for Gram QC failures, and Restaurant Buffet / Oxygen-Zone Hotel for primary culture panels.",
          options: [
            {
              label:
                "Daily Gram Stain QC Failure: Your S. aureus ATCC 25923 or E. coli ATCC 25922 control slide stained the wrong color!",
              nextId: "gram-qc-fault",
              isBestPractice: true,
              feedback:
                "HOLD all patient Gram smears immediately—never release patient slides from a failed staining batch (QA-9)!",
            },
            {
              label:
                "Primary Media & Atmosphere Selection: Assign the exact culture plate panel for CSF/sputum, urine, or a deep abscess.",
              nextId: "media-site",
              isBestPractice: true,
              feedback:
                "Match each body site's expected fastidious, Gram-negative, Gram-positive, and anaerobic pathogens to the right buffet and climate room!",
            },
          ],
        },
        "gram-qc-fault": {
          id: "gram-qc-fault",
          prompt:
            "Examine the failed daily Gram stain QC slide (S. aureus ATCC 25923 + E. coli ATCC 25922) and patient smear background. Which error pattern do you see?",
          analogyHint:
            "Remember: human PMNs have no peptidoglycan and act as a built-in pink internal control on clinical smears!",
          options: [
            {
              label:
                "S. aureus QC cocci (normally purple) stained PINK/RED alongside pink E. coli.",
              nextId: "terminal-gram-over",
              isBestPractice: true,
              feedback:
                "Classic loss of crystal violet from Gram-positive walls! Identify over-decolorization, iodine issues, or aged/damaged cells.",
            },
            {
              label:
                "E. coli QC bacilli (normally pink) AND human neutrophils (PMNs) stained DARK PURPLE/BLUE.",
              nextId: "terminal-gram-under",
              isBestPractice: true,
              feedback:
                "Classic crystal violet retention in Gram-negative cells and PMNs! Diagnose under-decolorization or an overly thick smear.",
            },
            {
              label:
                "Ignore the QC slide failure and report the patient smears anyway since you can still recognize cocci vs. bacilli shapes.",
              nextId: "gram-qc-fault",
              isBestPractice: false,
              feedback:
                "QA-9 violation! Reporting a false Gram reaction (e.g., calling Pseudomonas 'Gram-positive bacilli') triggers wrong empiric antibiotics. Select the observed QC failure pattern to troubleshoot!",
            },
          ],
        },
        "media-site": {
          id: "media-site",
          prompt:
            "Choose the clinical specimen site to select its optimal Canadian primary plating panel and incubation atmosphere:",
          analogyHint:
            "Ask: Could fastidious Haemophilus/Neisseria be here? Need selective Gram-negative MAC? Need anaerobic plates & Thioglycollate?",
          options: [
            {
              label:
                "CSF or Expectorated Sputum (suspected S. pneumoniae, H. influenzae, N. meningitidis, or Gram-negative bacilli).",
              nextId: "terminal-panel-csf-sputum",
              isBestPractice: true,
              feedback:
                "Must include Chocolate agar for Factor X/V fastidious pathogens alongside SBA and MacConkey in 5–10% CO₂!",
            },
            {
              label:
                "Clean-Catch Midstream Urine (quantitative SI colony count + routine Enterobacterales/Gram-positive uropathogens).",
              nextId: "terminal-panel-urine",
              isBestPractice: true,
              feedback:
                "Calibrated loop onto SBA + MAC (or chromogenic UTI agar) incubated in ambient air at 35°C—no Chocolate needed for routine urine!",
            },
            {
              label:
                "Deep Intra-Abdominal / Brain Abscess Aspirate in an anaerobic gassed-out transport tube.",
              nextId: "abscess-storage-thio",
              isBestPractice: true,
              feedback:
                "Polymicrobial aerobic + strict anaerobic site! Verify storage temperature and Thioglycollate redox status next.",
            },
          ],
        },
        "abscess-storage-thio": {
          id: "abscess-storage-thio",
          prompt:
            "Before inoculating the deep abscess aspirate, you see the Thioglycollate broth tube has a bright pink resazurin band covering 45% of the broth. Choose the compliant Canadian bench workflow:",
          analogyHint:
            "Cold liquid traps MORE toxic oxygen, and oxidized pink resazurin >30% (>1 cm) requires one-time boiling and rapid cooling!",
          options: [
            {
              label:
                "Keep specimen at RT (NEVER refrigerate); loosen Thio cap, boil 10 min, cool rapidly ONCE (never boil twice), tighten cap; plate aerobic SBA+CHOC+MAC PLUS anaerobic Brucella blood agar, BBE, KVLB/PEA, and reduced Thio.",
              nextId: "terminal-panel-anaerobic",
              isBestPractice: true,
              feedback:
                "Textbook Michener MI905 anaerobic bench mastery! Low Eh preserved, zero oxygen shock, full polymicrobial coverage.",
            },
            {
              label:
                "Refrigerate the abscess aspirate at 4°C until afternoon shift, inoculate only SBA + MAC in ambient air, and use the 45% pink Thioglycollate tube as-is.",
              nextId: "abscess-storage-thio",
              isBestPractice: false,
              feedback:
                "Triple error! Refrigeration increases dissolved O₂ toxicity, skipping anaerobic plates misses Bacteroides/Clostridium, and 45% pink resazurin means oxidized broth. Choose the compliant protocol!",
            },
          ],
        },
        "terminal-gram-over": {
          id: "terminal-gram-over",
          prompt: "Gram stain over-decolorization / iodine troubleshooting complete.",
          isTerminal: true,
          outcomeTitle: "QC Failure Resolved: False-Pink Gram-Positives (Over-Decolorization / Iodine)",
          outcomeAction:
            "HOLD all patient smears in this batch. Root causes when S. aureus turns pink: (1) acetone-alcohol decolorizer left on too long (remember pure acetone is fastest, 95% ethanol slowest), (2) rinse water NOT drained before ethanol (50–75% aqueous alcohol decolorizes faster than 95%!), (3) Gram's iodine mordant omitted or expired/oxidized so CV-I never formed, or (4) old (>24–48 hr) or antibiotic-damaged GP cultures with porous walls. Replace expired iodine, verify decolorizer timing, re-stain fresh QC + patient smears, and log corrective action (QA-4/QA-9).",
          canadaRule:
            "Michener MI905 Module 1 Unit 2 & CAMLPR QA-9: Always drain water before alcohol, verify iodine potency, and repeat QC before releasing any patient Gram stain.",
        },
        "terminal-gram-under": {
          id: "terminal-gram-under",
          prompt: "Gram stain under-decolorization troubleshooting complete.",
          isTerminal: true,
          outcomeTitle: "QC Failure Resolved: False-Purple Gram-Negatives & PMNs (Under-Decolorized)",
          outcomeAction:
            "HOLD all patient smears—NEVER report 'Gram-positive bacilli' when E. coli QC or human PMNs appear blue/purple! Root causes: (1) acetone-alcohol decolorization step too brief so CV-I failed to wash out of Gram-negative cells, or (2) clinical smear (e.g., mucoid sputum) spread too thickly for solvent penetration. Prepare thinner air-dried monolayers, decolorize until blue dye runoff clears, rinse promptly with water, counterstain with safranin, confirm purple S. aureus + pink E. coli/PMNs, and document QC resolution.",
          canadaRule:
            "Microbiology 100 Q6 & CAMLPR QA-9: Blue/purple human PMNs + blue bacilli on a clinical smear = classic under-decolorized slide requiring immediate repeat.",
        },
        "terminal-panel-csf-sputum": {
          id: "terminal-panel-csf-sputum",
          prompt: "CSF / sputum primary culture panel selected.",
          isTerminal: true,
          outcomeTitle: "Primary Panel Set: SBA + Chocolate + MacConkey (5–10% CO₂ @ 35°C)",
          outcomeAction:
            "Inoculate Sheep Blood Agar (enriched + α/β/γ hemolysis), Chocolate Agar (lysed RBCs supplying Factor X hemin + Factor V NAD for Haemophilus influenzae & Neisseria meningitidis), and MacConkey Agar (selective/differential for Gram-negative bacilli), plus Thioglycollate enrichment broth for sterile CSF. Incubate SBA and Chocolate in a capnophilic 5–10% CO₂ incubator at 35°C (MAC in ambient air at 35°C).",
          canadaRule:
            "Michener MI905 Module 2 Unit 2 & CAMLPR PT-10/PT-11: Fastidious respiratory/CSF pathogens require Chocolate agar (X + V) and capnophilic 5–10% CO₂.",
        },
        "terminal-panel-urine": {
          id: "terminal-panel-urine",
          prompt: "Quantitative urine plating workflow selected.",
          isTerminal: true,
          outcomeTitle: "Quantitative Urine Panel: Calibrated Loop onto SBA + MAC (Ambient 35°C)",
          outcomeAction:
            "Inoculate well-mixed urine using a calibrated 0.001 mL loop (routine midstream: 1 colony = 1 × 10⁶ CFU/L) or 0.01 mL loop (sterile catheter/cystoscopy: 1 colony = 0.1 × 10⁶ CFU/L) onto SBA (grows Gram-positive + Gram-negative uropathogens for colony count) and MacConkey (selects and differentiates Gram-negative rods). Incubate in ambient air at 35°C for 18–24 hours and report in Canadian SI units (×10⁶ CFU/L; significant bacteriuria typically ≥10⁸ CFU/L = ≥100 × 10⁶ CFU/L).",
          canadaRule:
            "Microbiology 100 Q45 & Canadian SI Reporting: Standard urine plating uses SBA + MAC in ambient air; always adjust SI multiplier for 0.001 mL vs. 0.01 mL loops!",
        },
        "terminal-panel-anaerobic": {
          id: "terminal-panel-anaerobic",
          prompt: "Deep abscess aerobic + anaerobic workflow complete.",
          isTerminal: true,
          outcomeTitle: "Full Polymicrobial & Anaerobic Abscess Panel Set (0% O₂ Vault + Reduced Thio)",
          outcomeAction:
            "Never refrigerate anaerobic specimens. After boiling the oxidized Thioglycollate tube once (loose cap 10 min, rapid cool, tighten cap, discard unused boiled tubes after 1 day), inoculate aerobic SBA + CHOC + MAC (5–10% CO₂ / ambient) PLUS anaerobic Brucella blood agar (Vitamin K + hemin), BBE (Bacteroides fragilis group), KVLB (laked blood for pigmented Prevotella/Porphyromonas) or anaerobic PEA, and reduced Thioglycollate broth. Incubate anaerobic plates in 0% O₂ / 5–10% CO₂ / 5–10% H₂ / 80–90% N₂ with palladium catalyst and verify a colorless methylene blue/resazurin strip.",
          canadaRule:
            "Michener MI905 Module 2 Unit 3 & CAMLPR PT-10/PT-11: Keep anaerobes at RT, boil oxidized Thioglycollate (>30% / >1 cm pink) ONCE only, and incubate in verified 0% O₂ anaerobiosis.",
        },
      },
    },
  ],
  cheatSheet: [
    {
      category: "Specimen Storage Exceptions: NEVER 4°C vs. 4°C",
      rule: "NEVER refrigerate CSF (STAT #1 inside Class II BSC), Neisseria gonorrhoeae swabs, or obligate anaerobes (deep aspirates/gassed-out tubes)—hold at RT or 35°C. Refrigerate at 4°C (2–8°C) for unpreserved urine (≤24 hr), sputum, and short-delay stool/viral swabs. Hold blood culture bottles at RT until loaded into automated incubator.",
      siValue: "NEVER 4°C: CSF · GC · Anaerobes | 4°C: Urine (≤24h) · Sputum",
      examTrap:
        "Refrigerating CSF or GC at 4°C causes lethal cold shock to N. meningitidis, N. gonorrhoeae, and H. influenzae; refrigerating anaerobes increases dissolved toxic oxygen!",
    },
    {
      category: "Sputum Quality Screen (Bartlett / Murray-Washington)",
      rule: "Evaluate direct sputum Gram stain under 10× low-power field (LPF) prior to culturing. Reject as saliva if >25 squamous epithelial cells (SEC)/LPF (or >10 SEC with <25 PMNs under stricter Bartlett criteria). Accept lower-respiratory sputum showing <10 SEC/LPF and >25 PMNs/LPF.",
      siValue: "Accept: <10 SEC & >25 PMNs / LPF | Reject: >25 SEC / LPF",
      examTrap:
        "Never reject AFB (mycobacteria), Legionella, or cystic fibrosis respiratory specimens based on squamous epithelial cell counts!",
    },
    {
      category: "Urine 2-Hr Rule & Canadian SI Calibrated Loop Math",
      rule: "Unpreserved urine must be plated within 2 hours at RT, refrigerated at 4°C up to 24 hours, or collected in boric acid gray-top up to 48 hours. Canadian SI counts report in ×10⁶ CFU/L: on a 0.001 mL (1 µL) loop, 1 colony = 1 × 10⁶ CFU/L; on a 0.01 mL (10 µL) loop, 1 colony = 10⁵ CFU/L (= 0.1 × 10⁶ CFU/L).",
      siValue: "0.001 mL: Col × 10⁶ CFU/L | 0.01 mL: Col × 10⁵ CFU/L | UTI ≥10⁸ CFU/L",
      examTrap:
        "120 colonies on a 0.01 mL cystoscopy loop = 12 × 10⁶ CFU/L (NOT 120 × 10⁶ — Micro 100 Q45!). Note ≥10⁸ CFU/L = ≥100 × 10⁶ CFU/L = legacy US ≥10⁵ CFU/mL.",
      is2026Update: true,
    },
    {
      category: "Gram Stain Reagents, Timings & QC Strains (MI905)",
      rule: "1. Crystal violet basic primary dye (1 min) → 2. Gram's iodine mordant forming bulky CV-I complex (1 min) → 3. Acetone-alcohol decolorizer (5–20 sec; 95% ethanol slowest, 50:50 intermediate, pure acetone fastest; drain water first!) → 4. Safranin counterstain (30–60 sec; or dilute carbol fuchsin). Daily QC: S. aureus ATCC 25923 (+) + E. coli ATCC 25922 (−).",
      siValue: "GP: 90% Peptidoglycan / 0–2% Lipid | GN: 5–20% PG / 10–20% Lipid",
      examTrap:
        "Over-decolorized, undrained water (50–75% alcohol acts faster!), expired/omitted iodine, or aged (>24–48h)/antibiotic-treated GP cells turn PINK; under-decolorized/thick smears turn GN + human PMNs PURPLE!",
    },
    {
      category: "Primary Culture Media: Selective & Differential Agents (MI905)",
      rule: "SBA (5% defibrinated sheep blood—never human blood; enriched + hemolysis). Chocolate (heated ~85°C RBCs or hemoglobin + IsoVitaleX → X hemin + V NAD for Haemophilus/Neisseria). MacConkey (bile salts + CV inhibit GP; lactose + neutral red → pink LF, clear NLF). CNA (colistin + nalidixic acid) & PEA (phenylethyl alcohol) select GP. MTM/NYC (vancomycin, colistin, nystatin, trimethoprim) selects pathogenic Neisseria.",
      siValue: "Agar: 1–2% Solid · 0.2–0.5% Motility · >2% Stops Proteus Swarming",
      examTrap:
        "Chocolate agar has lysed RBCs and NEVER demonstrates hemolysis! A throat swab for N. gonorrhoeae requires BOTH Chocolate and selective Modified Thayer-Martin agar (Micro 100 Q42).",
    },
    {
      category: "Blood Agar Hemolysis Patterns (α, β, γ)",
      rule: "Read with transmitted light on 5% defibrinated sheep blood agar (cooled to 45–50°C before adding blood). Alpha (α): partial lysis with greenish-brown zone (S. pneumoniae, viridans Strep). Beta (β): complete transparent clearing around colonies (S. pyogenes GAS, S. agalactiae GBS, S. aureus, Listeria). Gamma (γ): no lysis (Enterococcus faecalis, S. epidermidis).",
      siValue: "5% Defibrinated Sheep Blood · Cool Agar Base to 45–50°C",
      examTrap:
        "Adding whole sheep blood while molten agar is still 85°C lyses RBCs and accidentally converts SBA into Chocolate agar!",
    },
    {
      category: "Thioglycollate Broth, Resazurin Indicator & Boiling Rule (MI905)",
      rule: "Anaerobes require low redox potential (Eh < −100 to −300 mV) via reducing agents (thioglycollic acid, L-cysteine HCl, glutathione) + 0.05–0.1% agar to stop O₂ convection. Zones: strict aerobes top, strict anaerobes bottom, facultative throughout. Resazurin Eh dye: colorless reduced → pink oxidized (Eo −42 mV; methylene blue → blue at −11 mV). Store at RT in dark.",
      siValue: "Pink Band >30% (or >1 cm) → Loosen Cap, Boil 10 min, Cool ONCE",
      examTrap:
        "NEVER boil Thioglycollate twice (destroys heat-labile nutrients), NEVER refrigerate Thio, and discard boiled tubes unused after 1 day! Anaerobic plates: Brucella (Vit K/hemin), BBE, KVLB (laked blood).",
    },
    {
      category: "Incubation Atmospheres & 2026 Canadian Stool Rejection",
      rule: "Ambient air (21% O₂, 0.03% CO₂, 35°C): routine MAC/urine/Staph. Capnophilic (5–10% CO₂, ~15% O₂, 35°C; candle jar ~3%): Haemophilus, Neisseria, S. pneumoniae. Microaerophilic (5% O₂, 10% CO₂, 85% N₂): Campylobacter jejuni at 42°C (H. pylori 35–37°C). Anaerobic (0% O₂, 5–10% CO₂, 5–10% H₂, 80–90% N₂ + palladium catalyst). Reject formed stool for C. difficile & >3-day inpatient routine stool C&S/O&P.",
      siValue: "Ambient 21% O₂ | Capno 5–10% CO₂ | Campy 5% O₂ @ 42°C | Anaero 0% O₂",
      examTrap:
        "Incubating Campylobacter in ambient air at 35°C misses growth (needs 5% O₂ at 42°C!), and an anaerobic blood bottle alone misses Candida albicans and strict aerobes!",
      is2026Update: true,
    },
  ],
  questions: [
    {
      id: "mb2-q1",
      discipline: "microbiology",
      moduleId: "mb-2",
      dacumDomain: "SC",
      dacumCode: "SC-8",
      stem: "Five microbiology specimens arrive simultaneously at the hospital laboratory accessioning bench: a clear cerebrospinal fluid (CSF) tube for bacterial C&S, a clean-catch midstream urine in a sterile cup, an expectorated sputum cup, a throat swab in Amies transport gel, and a stool container in Cary-Blair medium. Which specimen MUST be prioritized and processed FIRST, and what is its required holding temperature if a brief delay occurs?",
      options: [
        "Cerebrospinal fluid (CSF) processed STAT inside a Class II BSC; NEVER refrigerate (hold at 35°C or room temperature only)",
        "Clean-catch midstream urine processed first; hold CSF in the 4°C refrigerator to preserve cell morphology",
        "Expectorated sputum processed first; freeze CSF at −20°C until microbiology technologist is free",
        "Throat swab processed first; hold CSF on crushed ice to prevent bacterial overgrowth",
      ],
      correctIndex: 0,
      analogyRationale:
        "At the Lab Door Bouncer triage desk, CSF is always #1 STAT life-safety priority! Acute bacterial meningitis progresses rapidly, and fastidious CSF pathogens (Neisseria meningitidis, Haemophilus influenzae, Streptococcus pneumoniae) die from cold shock at 4°C. Process CSF immediately inside a Class II BSC (aerosol protection) and NEVER refrigerate it!",
      distractorNotes: [
        "Urine is routine and can be safely refrigerated at 4°C for up to 24 hours; refrigerating CSF kills N. meningitidis and H. influenzae.",
        "Freezing CSF at −20°C lyses vegetative bacterial cells and destroys culture viability.",
        "Crushed ice (0–4°C) induces fatal cold shock in fastidious meningitis pathogens, and a routine throat swab in Amies gel is stable for hours.",
      ],
      sourceCitation:
        "Microbiology 100 Verified Q&A (Q51); CAMLPR Clinical Microbiology DACUM (Feb 2025) SC-7, SC-8, SF-4.",
      difficulty: "foundational",
    },
    {
      id: "mb2-q2",
      discipline: "microbiology",
      moduleId: "mb-2",
      dacumDomain: "SC",
      dacumCode: "SC-4",
      stem: "A technologist examines a direct Gram stain of an expectorated sputum specimen submitted for routine bacterial C&S. Under low-power magnification (10× LPF), the smear demonstrates an average of 35 squamous epithelial cells (SEC)/LPF, 4 polymorphonuclear leukocytes (PMNs)/LPF, and abundant mixed Gram-positive and Gram-negative flora. What is the appropriate action?",
      options: [
        "Inoculate SBA, Chocolate, and MacConkey agar immediately and work up all predominant oral colonies",
        "Reject the specimen as contaminated with oropharyngeal saliva (per Bartlett/Murray-Washington criteria) and request a fresh deep-cough lower-respiratory specimen",
        "Refrigerate the sputum at 4°C for 24 hours to allow epithelial cells to lyse, then re-smear and culture",
        "Plate exclusively onto anaerobic BBE and KVLB plates because mixed flora indicates lung abscess",
      ],
      correctIndex: 1,
      analogyRationale:
        "The Lab Door Bouncer checks sputum quality before plating! Squamous epithelial cells line the cheeks and mouth, whereas PMNs migrate to infected lungs. Seeing >25 SEC/LPF with minimal PMNs proves the cup is saliva—culturing saliva only yields meaningless oral flora and drives wrong antibiotic choices. Reject and request a deep morning cough (quality sputum = <10 SEC & >25 PMNs/LPF).",
      distractorNotes: [
        "Culturing saliva-contaminated sputum produces misleading mixed oropharyngeal flora and violates Canadian specimen acceptability standards.",
        "Refrigeration does not remove squamous epithelial cells or turn saliva into lower-respiratory sputum.",
        "Expectorated sputum is ALWAYS unacceptable for anaerobic culture because it passes through the heavily anaerobe-colonized mouth!",
      ],
      sourceCitation:
        "CAMLPR Clinical Microbiology DACUM (Feb 2025) SC-4, PT-4; Bartlett / Murray-Washington Sputum Screening Guidelines.",
      difficulty: "applied",
    },
    {
      id: "mb2-q3",
      discipline: "microbiology",
      moduleId: "mb-2",
      dacumDomain: "SC",
      dacumCode: "SC-9",
      stem: "Two unlabeled containers arrive at accessioning accompanied by electronic requisitions: Specimen A is a routine clean-catch midstream urine cup, and Specimen B is an intraoperative neurosurgical brain abscess tissue biopsy. Which combined action adheres to Canadian CAMLPR specimen discrepancy standards?",
      options: [
        "Discard both specimens immediately in biohazard waste because zero-tolerance labeling rules prohibit accepting any unlabeled sample",
        "Accept and label both containers using the electronic requisition stickers so patient care is not delayed",
        "Reject Specimen A (urine) and request recollection; HOLD Specimen B (irreplaceable brain tissue) without discarding, notify the surgeon/OR immediately for documented signed identification attestation/waiver, process urgently, and append a permanent LIS disclaimer",
        "Hold Specimen A at room temperature until the patient returns, and place Specimen B in 10% neutral buffered formalin until the surgeon calls back",
      ],
      correctIndex: 2,
      analogyRationale:
        "Know the Lab Door Bouncer's VIP Exception! Routine re-collectible samples (midstream urine) lacking 2 unique patient identifiers are ALWAYS rejected and recollected. However, irreplaceable invasive surgical specimens (brain tissue, CSF, deep bone aspirates) are NEVER discarded: preserve safely, get physician signed attestation per waiver policy, process urgently, and document a permanent identification disclaimer on the report.",
      distractorNotes: [
        "Discarding an irreplaceable intraoperative brain biopsy would require repeat neurosurgery and cause severe patient harm.",
        "Technologists must NEVER retroactively label routine unlabeled specimens from requisitions without verified chain/waiver.",
        "Placing a microbiology tissue biopsy into formalin kills all viable bacteria and destroys culture recovery!",
      ],
      sourceCitation:
        "CAMLPR Clinical Microbiology DACUM (Feb 2025) SC-3, SC-9, PT-1, QA-2, QA-8.",
      difficulty: "case",
    },
    {
      id: "mb2-q4",
      discipline: "microbiology",
      moduleId: "mb-2",
      dacumDomain: "PT",
      dacumCode: "PT-6",
      stem: "A sterile cystoscopy urine specimen is inoculated onto Sheep Blood Agar (SBA) and MacConkey agar using a calibrated 0.01 mL (10 µL) inoculating loop. After 24 hours of incubation at 35°C, exactly 120 isolated colonies are counted on the SBA plate. How should this colony count be reported in Canadian SI units?",
      options: [
        ">100 × 10⁶ CFU/L",
        "120 × 10⁶ CFU/L",
        "1.2 × 10⁶ CFU/L",
        "12 × 10⁶ CFU/L",
      ],
      correctIndex: 3,
      analogyRationale:
        "Master Canadian SI calibrated loop math! On a 0.01 mL (10 µL) loop, 1 colony = 1 / 0.01 mL = 100 CFU/mL. Because 1 liter = 1,000 mL, multiply by 1,000: 1 colony = 100,000 CFU/L = 10⁵ CFU/L (= 0.1 × 10⁶ CFU/L). Therefore, 120 colonies × 10⁵ CFU/L = 12,000,000 CFU/L = 12 × 10⁶ CFU/L!",
      distractorNotes: [
        ">100 × 10⁶ CFU/L (≥10⁸ CFU/L) would require ≥1,000 colonies on a 0.01 mL loop (or ≥100 colonies on a 0.001 mL loop).",
        "120 × 10⁶ CFU/L is the classic exam trap from mistakenly using the 0.001 mL (1 µL) loop factor instead of the 0.01 mL (10 µL) loop!",
        "1.2 × 10⁶ CFU/L is off by a factor of 10 (would correspond to 12 colonies on a 0.01 mL loop).",
      ],
      sourceCitation:
        "Microbiology 100 Verified Q&A (Q45); Canadian SI Clinical Microbiology Reporting Standards; CAMLPR DACUM PT-6.",
      is2026Update: true,
      canadaUpdateNote:
        "Canadian hospital laboratories report quantitative urine cultures in SI units (×10⁶ CFU/L), where ≥10⁸ CFU/L (= ≥100 × 10⁶ CFU/L) corresponds to legacy US ≥10⁵ CFU/mL.",
      difficulty: "applied",
    },
    {
      id: "mb2-q5",
      discipline: "microbiology",
      moduleId: "mb-2",
      dacumDomain: "SC",
      dacumCode: "SC-4",
      stem: "An unpreserved midstream urine specimen collected in a sterile plastic cup at an outpatient clinic sat on the courier counter at room temperature (22°C) for 4.5 hours before reaching the microbiology laboratory. What is the correct laboratory action and rationale?",
      options: [
        "Reject the specimen and request recollection; beyond 2 hours at room temperature, multiplying bacteria falsely elevate quantitative SI (×10⁶ CFU/L) counts—future delayed urines require 4°C refrigeration (≤24 hr) or a boric acid gray-top preservative tube",
        "Accept and inoculate with a 0.01 mL loop, dividing the final colony count in half to adjust for room-temperature growth",
        "Accept and culture normally because unpreserved urine remains quantitatively stable for up to 12 hours at room temperature",
        "Centrifuge the urine and perform a Gram stain only, since bacterial counts decrease sharply after 2 hours at room temperature",
      ],
      correctIndex: 0,
      analogyRationale:
        "Enforce the strict 2-hour room-temperature urine rule! Urine is an excellent liquid broth at 22°C: small numbers of periurethral contaminants double rapidly, turning an insignificant <10 × 10⁶ CFU/L count into a false-positive ≥100 × 10⁶ CFU/L UTI. Beyond 2 hours at RT without refrigeration (4°C ≤24 hr) or boric acid preservative (≤48 hr), reject and recollect!",
      distractorNotes: [
        "You can NEVER apply an arbitrary mathematical correction factor to an overgrown pre-analytically compromised specimen.",
        "Unpreserved urine is stable for a MAXIMUM of 2 hours at room temperature, NOT 12 hours.",
        "Bacterial counts increase (overgrow)—they do not decrease—when unpreserved urine sits warm at room temperature.",
      ],
      sourceCitation:
        "CAMLPR Clinical Microbiology DACUM (Feb 2025) SC-1, SC-4, SC-7; Canadian Urinalysis & Urine Culture Pre-Analytical Standards.",
      is2026Update: true,
      canadaUpdateNote:
        "Canadian labs enforce ≤2 hr RT / ≤24 hr at 4°C (or boric acid gray-top tube ≤48 hr) to preserve accurate SI quantitative urine reporting (×10⁶ CFU/L).",
      difficulty: "applied",
    },
    {
      id: "mb2-q6",
      discipline: "microbiology",
      moduleId: "mb-2",
      dacumDomain: "SC",
      dacumCode: "SC-2",
      stem: "A solid, well-formed stool specimen arrives from an adult medical ward patient on Hospital Day 6 with orders for BOTH Clostridioides difficile toxin/NAAT testing and a routine bacterial enteric stool culture (Salmonella/Shigella/Campylobacter). Which pre-analytical decision aligns with 2026 Canadian microbiology standards?",
      options: [
        "Accept both tests because hospitalized patients are at high risk for bacterial gastroenteritis",
        "Reject BOTH orders: formed stool is unacceptable for Clostridioides difficile (must be unformed/conforming to container), and routine bacterial enteric stool culture is rejected after >3 days of hospitalization unless an approved exception applies",
        "Accept Clostridioides difficile testing on the formed stool, but reject the routine bacterial stool culture",
        "Accept the routine bacterial stool culture, but reject Clostridioides difficile testing because it only occurs in outpatients",
      ],
      correctIndex: 1,
      analogyRationale:
        "Two high-yield 2026 Canadian stool rules in one case! First, Clostridioides difficile testing requires unformed (liquid/soft) stool taking the shape of the container—testing formed stool detects asymptomatic colonization and triggers unnecessary antibiotics. Second, the Canadian 3-day inpatient rule rejects routine enteric stool C&S and O&P after >3 hospital days because nosocomial diarrhea is almost never community Salmonella/Shigella/Campylobacter!",
      distractorNotes: [
        "Running both tests on formed Day-6 stool wastes reagents and produces clinically misleading C. difficile colonization results.",
        "Formed stool MUST be rejected for C. difficile testing under Canadian IPAC and laboratory stewardship standards.",
        "C. difficile is the #1 healthcare-associated infectious diarrhea (not limited to outpatients), whereas routine community enteric cultures are rejected after >3 inpatient days.",
      ],
      sourceCitation:
        "CAMLPR Clinical Microbiology DACUM (Feb 2025) SC-2, SC-4; AMMI Canada / Choosing Wisely Canada Microbiology Guidelines.",
      is2026Update: true,
      canadaUpdateNote:
        "Updated taxonomy uses Clostridioides difficile (formerly Clostridium difficile). Both formed-stool rejection and the >3-day inpatient routine stool rejection rule are core Canadian stewardship standards.",
      difficulty: "case",
    },
    {
      id: "mb2-q7",
      discipline: "microbiology",
      moduleId: "mb-2",
      dacumDomain: "SC",
      dacumCode: "SC-1",
      stem: "A septic patient suspected of fungemia with Candida albicans had ONLY an anaerobic blood culture bottle drawn and incubated for 5 days, yielding no growth. Why is pairing an aerobic bottle with an anaerobic bottle (20–30 mL/set containing 0.025–0.05% SPS) essential in adult blood cultures, and what is the next step?",
      options: [
        "SPS kills Candida in anaerobic bottles, so replace SPS with EDTA and re-incubate the same bottle",
        "Report the blood culture definitively negative because Candida albicans is a strict anaerobe that always flags within 48 hours",
        "Request collection of proper paired aerobic and anaerobic blood culture sets (or prepare an aerobic blood culture bottle); yeasts such as Candida albicans and strict aerobes like Pseudomonas aeruginosa fail to grow reliably in anaerobic bottles alone, while SPS prevents clotting and neutralizes complement/phagocytes",
        "Subculture the negative anaerobic bottle directly onto MacConkey agar and incubate anaerobically for 14 days",
      ],
      correctIndex: 2,
      analogyRationale:
        "Canadian microbiology recall classic! Yeasts like Candida albicans and strict aerobic bacilli (Pseudomonas aeruginosa) require oxygen to grow briskly—an anaerobic blood bottle alone frequently gives a false-negative result even after 5 days! Standard adult blood cultures collect 2–3 sets (20–30 mL/set) split evenly between aerobic and anaerobic bottles containing 0.025–0.05% sodium polyanethole sulfonate (SPS) to prevent clotting, neutralize complement/lysozyme/phagocytes, and neutralize aminoglycosides.",
      distractorNotes: [
        "EDTA is toxic to many bacteria and is NEVER used as a blood culture anticoagulant; SPS (0.025–0.05%) is the standard blood culture anticoagulant.",
        "Candida albicans is NOT a strict anaerobe—reporting definitively negative from an anaerobic-only draw misses life-threatening candidemia!",
        "Candida does not grow on MacConkey agar and incubating anaerobically does not rescue an oxygen-requiring yeast.",
      ],
      sourceCitation:
        "Canadian Microbiology Recall Bank (Anaerobic Bottle Candida Case); CAMLPR DACUM SC-1, SC-4, PT-5.",
      difficulty: "applied",
    },
    {
      id: "mb2-q8",
      discipline: "microbiology",
      moduleId: "mb-2",
      dacumDomain: "PT",
      dacumCode: "PT-3",
      stem: "According to Michener MI905 Gram Stain Theory, which biochemical mechanism BEST explains why Gram-positive bacteria remain purple while Gram-negative bacteria stain pink/red after completion of the Gram stain?",
      options: [
        "Crystal violet chemically binds only to Gram-positive cell walls and cannot enter Gram-negative cells",
        "Safranin physically dissolves the crystal violet–iodine complex out of Gram-negative bacteria",
        "Gram-positive bacteria contain 10–20% outer lipopolysaccharide that blocks acetone-alcohol from entering the cell",
        "Gram's iodine mordant forms a bulky CV-I complex in all cells; during decolorization, acetone-alcohol dehydrates and shrinks pores in the thick (~90%) Gram-positive peptidoglycan wall trapping CV-I, while extracting the 10–20% Gram-negative outer lipid membrane to enlarge pores so CV-I washes out and safranin counterstains them pink",
      ],
      correctIndex: 3,
      analogyRationale:
        "Brick Wall vs. Thin Lipid Fence! Per Michener MI905, positively charged crystal violet enters BOTH cell types and complexes with Gram's iodine (mordant/trapping agent) into bulky CV-I. Decolorizer (acetone-alcohol) does two opposite things at once: it dehydrates and shrinks the pores of the thick ~90% peptidoglycan GP brick wall (locking CV-I inside), while extracting the 10–20% outer lipid membrane of GN cells (creating huge pores so CV-I escapes and safranin fills the empty binding sites).",
      distractorNotes: [
        "Crystal violet enters and initially stains BOTH Gram-positive and Gram-negative bacteria uniformly blue-purple.",
        "Acetone-alcohol decolorizer—not safranin—removes the CV-I complex from Gram-negative bacteria.",
        "Gram-negative (not Gram-positive) bacteria have the 10–20% outer lipid/LPS membrane; Gram-positives have only 0–2% lipid.",
      ],
      sourceCitation:
        "Michener Institute MI905 Module 1 Unit 2 (Gram Stain Theory, 2023, Table 1 & pp. 8–14); CAMLPR DACUM PT-3.",
      difficulty: "foundational",
    },
    {
      id: "mb2-q9",
      discipline: "microbiology",
      moduleId: "mb-2",
      dacumDomain: "QA",
      dacumCode: "QA-9",
      stem: "While reviewing your daily Gram stain QC slide containing Staphylococcus aureus (ATCC 25923) and Escherichia coli (ATCC 25922), you observe that BOTH the S. aureus cocci in clusters and the E. coli bacilli appear pink/red. Which set of errors BEST explains this QC failure and what is your immediate action?",
      options: [
        "Over-decolorization (excess acetone-alcohol or rinse water left on slide creating faster-acting 50–75% alcohol), omitted/expired Gram's iodine mordant, or an aged (>24–48 hr)/damaged S. aureus culture; HOLD all patient smears, correct reagents/timing, and repeat QC",
        "Under-decolorization or an overly thick smear; hold patient smears and extend acetone-alcohol decolorization to 45 seconds",
        "Excessive safranin counterstain concentration; release all patient Gram stains because S. aureus cluster morphology is still recognizable",
        "Methanol fixation for 2 minutes instead of heat fixation; switch to scorching the slide directly in a flame until glass glows",
      ],
      correctIndex: 0,
      analogyRationale:
        "When the Gram-positive Brick Wall QC strain (S. aureus) turns pink, CV-I escaped! Per Michener MI905, the top causes are over-decolorization (including forgetting to drain water before ethanol, since 50–75% aqueous alcohol decolorizes faster than 95%!), missing/degraded Gram's iodine mordant, or an old (>24–48 hr) / cell-wall-damaged GP culture. Under CAMLPR QA-9, ALWAYS hold patient smears and pass repeat QC before reporting!",
      distractorNotes: [
        "Under-decolorization causes the exact opposite failure: E. coli (and human PMNs) stay falsely purple.",
        "Safranin cannot displace trapped CV-I from intact Gram-positive cells, and you must NEVER release patient results after a failed QC check.",
        "95% methanol for 2 minutes is an ideal, approved MI905 fixation method; excessive heat distorts and damages bacterial cell walls!",
      ],
      sourceCitation:
        "Michener Institute MI905 Module 1 Unit 2 (Gram Stain Theory, pp. 10–15); CAMLPR DACUM QA-4, QA-9.",
      difficulty: "case",
    },
    {
      id: "mb2-q10",
      discipline: "microbiology",
      moduleId: "mb-2",
      dacumDomain: "PT",
      dacumCode: "PT-10",
      stem: "A pharyngeal (throat) swab is submitted specifically for a Neisseria gonorrhoeae culture. Which primary media panel and incubation atmosphere should the technologist select?",
      options: [
        "Inoculate Sheep Blood Agar and MacConkey agar only, incubating in ambient air at 35°C",
        "Include Chocolate agar AND a selective gonococcal medium (Modified Thayer-Martin or New York City agar), incubating at 35°C in 5–10% CO₂",
        "Perform a direct throat Gram stain only and reject the culture because N. gonorrhoeae cannot infect the pharynx",
        "Inoculate CNA and Hektoen Enteric agar, incubating anaerobically at 42°C",
      ],
      correctIndex: 1,
      analogyRationale:
        "Microbiology 100 Q42 exact bench scenario! Pharyngeal swabs carry heavy commensal normal flora (including saprophytic Neisseria) that would quickly overgrow fastidious N. gonorrhoeae. Selective Modified Thayer-Martin (vancomycin, colistin, nystatin, trimethoprim) or New York City agar suppresses normal flora, while Chocolate agar catches rare vancomycin-susceptible GC strains—both incubated in capnophilic 5–10% CO₂ at 35°C!",
      distractorNotes: [
        "N. gonorrhoeae does NOT grow on routine SBA or MacConkey agar and requires 5–10% CO₂ (not ambient air).",
        "N. gonorrhoeae definitely causes pharyngeal gonorrhea, and direct throat Gram stains are NOT diagnostic because normal mouth flora contains commensal Gram-negative diplococci!",
        "CNA selects Gram-positives, Hektoen is for enteric stool pathogens, and 42°C anaerobic conditions will kill N. gonorrhoeae.",
      ],
      sourceCitation:
        "Microbiology 100 Verified Q&A (Q42 & Q48); Michener MI905 Module 2 Unit 2; CAMLPR DACUM PT-10, PT-11.",
      difficulty: "applied",
    },
    {
      id: "mb2-q11",
      discipline: "microbiology",
      moduleId: "mb-2",
      dacumDomain: "PT",
      dacumCode: "PT-2",
      stem: "During in-house media preparation following Michener MI905 guidelines, a student accidentally adds sterile 5% defibrinated sheep blood to autoclaved molten Columbia agar while it is still at 85°C rather than cooling it to 45–50°C. What happens to the finished medium, and what agar concentration is used when a firm gel is specifically needed to prevent Proteus swarming?",
      options: [
        "The agar fails to solidify below 85°C; 0.05–0.1% agar prevents Proteus swarming",
        "The medium remains bright red intact Sheep Blood Agar; 0.2–0.5% semi-solid agar prevents Proteus swarming",
        "The 85°C heat lyses the sheep red blood cells (releasing Factor X and V and turning the medium brown Chocolate agar, unusable for hemolysis); increasing agar concentration above 2% (2–5%) reduces free surface water to inhibit Proteus swarming",
        "The 85°C heat sterilizes the blood so defibrination is unnecessary; 1% agar completely halts all Gram-negative motility",
      ],
      correctIndex: 2,
      analogyRationale:
        "Pure Michener MI905 Module 2 Unit 2 media chemistry! Seaweed agar melts at 90–100°C, stays molten at 45–50°C (the safe window to add intact 5% defibrinated sheep blood or heat-labile antibiotics), and solidifies at 38–42°C. Adding blood at 85°C thermally lyses RBCs into brown Chocolate agar! Meanwhile, Michener Table 3 shows: 0.05–0.1% liquid (Thioglycollate), 0.2–0.5% semi-solid (motility), 1–2% standard solid plates, and >2% (2–5%) extra-firm agar to block Proteus swarming.",
      distractorNotes: [
        "Agar solidifies at 38–42°C regardless of blood lysis, and 0.05–0.1% agar is liquid (used in Thioglycollate to slow O₂ convection, not to stop swarming).",
        "RBCs lyse well below 85°C (turning brown, not bright red), and 0.2–0.5% semi-solid agar actually facilitates motility testing rather than stopping swarming.",
        "85°C does NOT sterilize endospores (requires 121°C/15 psi), defibrination is still needed to prevent fibrin clots, and Proteus readily swarms across standard 1–1.5% blood agar.",
      ],
      sourceCitation:
        "Michener Institute MI905 Module 2 Unit 2 (Overview of Culture Media, pp. 10–13 & Table 3); CAMLPR DACUM PT-2.",
      difficulty: "foundational",
    },
    {
      id: "mb2-q12",
      discipline: "microbiology",
      moduleId: "mb-2",
      dacumDomain: "EI",
      dacumCode: "PT-12",
      stem: "A surgical wound swab inoculated onto SBA, MacConkey (MAC), and Columbia CNA agar grows two distinct morphotypes after 24 hours: Isolate 1 produces beta-hemolytic colonies on SBA and CNA with NO growth on MAC; Isolate 2 produces bright pink/red colonies on MAC and grey colonies on SBA with NO growth on CNA. Which interpretation is CORRECT?",
      options: [
        "Isolate 1 is a non-lactose-fermenting Gram-negative bacillus; Isolate 2 is a Gram-positive coccus",
        "Isolate 1 is a fastidious Haemophilus species; Isolate 2 is Shigella species",
        "Isolate 1 is Pseudomonas aeruginosa inhibited by lactose; Isolate 2 is Enterococcus faecalis",
        "Isolate 1 is a beta-hemolytic Gram-positive organism selected by CNA (colistin + nalidixic acid) and inhibited by MAC (bile salts + crystal violet); Isolate 2 is a lactose-fermenting Gram-negative bacillus turning MAC's neutral red indicator pink/red from acid production",
      ],
      correctIndex: 3,
      analogyRationale:
        "Velvet-Rope Bouncer + Color-Coded Wristbands in action! Columbia CNA contains colistin and nalidixic acid to block Gram-negatives while allowing Gram-positives (Isolate 1, e.g., S. aureus or GAS) to grow and show beta-hemolysis. MacConkey contains bile salts and crystal violet to block Gram-positives while allowing Gram-negative rods (Isolate 2, e.g., E. coli or Klebsiella) to ferment lactose, drop pH, and turn neutral red bright pink/red!",
      distractorNotes: [
        "Completely reversed: Gram-negative bacilli are inhibited on CNA and grow on MAC, whereas Gram-positives grow on CNA and are inhibited on MAC.",
        "Haemophilus does not grow on SBA, MAC, or CNA (requires Chocolate X/V), and Shigella is a non-lactose fermenter (clear/colorless on MAC, not pink).",
        "Pseudomonas aeruginosa is a Gram-negative rod (grows clear on MAC, inhibited on CNA), and Enterococcus is Gram-positive (grows on CNA, inhibited on MAC).",
      ],
      sourceCitation:
        "Michener Institute MI905 Module 2 Unit 2 (pp. 10, 14, 18); Microbiology 100 Q26 concept; CAMLPR DACUM PT-12.",
      difficulty: "applied",
    },
    {
      id: "mb2-q13",
      discipline: "microbiology",
      moduleId: "mb-2",
      dacumDomain: "PT",
      dacumCode: "PT-11",
      stem: "Before inoculating a deep liver abscess aspirate into Thioglycollate broth containing resazurin indicator, you notice the top 45% (nearly half the tube) has turned bright pink. Following Michener MI905 anaerobic media standards, what does this color change mean and what is the correct procedure?",
      options: [
        "Oxygen has diffused deeply into the broth, raising the redox potential (Eh) above resazurin's Eo (−42 mV); loosen the screw cap, boil in a water bath for 10 minutes to drive off O₂, cool rapidly to room temperature, tighten the cap, and use within 1 day (NEVER boil a second time)",
        "The broth is perfectly reduced and ready for immediate anaerobic inoculation because pink resazurin confirms zero oxygen",
        "Place the tightly capped tube into the 4°C refrigerator for 2 hours so cold temperatures restore anaerobic conditions",
        "Autoclave the tube twice more at 121°C and store it in bright fluorescent bench light until the pink disappears",
      ],
      correctIndex: 0,
      analogyRationale:
        "Oxygen-Zone Hotel alarm! Per Michener MI905 Module 2 Unit 3, resazurin is colorless when reduced (anaerobic) and turns pink/red when oxidized above −42 mV. When oxidation exceeds 30% of the broth (or >1 cm depth per MI905 bench check), loosen the screw cap, boil for 10 minutes to drive off dissolved O₂, cool rapidly to RT, tighten the cap, and use within 1 day. Never boil twice—repeated boiling destroys heat-labile growth factors!",
      distractorNotes: [
        "Pink/red resazurin indicates the OXIDIZED (oxygen-present) state; reduced anaerobic broth is amber/colorless.",
        "Refrigerating Thioglycollate increases oxygen solubility and worsens oxidation—always store Thio at room temperature in the dark!",
        "Repeated high-heat autoclaving destroys heat-labile nutrients, and light accelerates peroxide formation in anaerobic media.",
      ],
      sourceCitation:
        "Michener Institute MI905 Module 2 Unit 3 (Anaerobic Culture Media, pp. 6–10); CAMLPR DACUM PT-2, PT-11.",
      difficulty: "case",
    },
    {
      id: "mb2-q14",
      discipline: "microbiology",
      moduleId: "mb-2",
      dacumDomain: "PT",
      dacumCode: "PT-11",
      stem: "A diarrheal stool specimen is plated onto selective Campy-BAP (or Skirrow) agar to recover Campylobacter jejuni. Which incubation atmosphere and temperature combination is REQUIRED?",
      options: [
        "Ambient air (21% O₂, 0.03% CO₂) at 35°C",
        "Microaerophilic atmosphere (~5% O₂, 10% CO₂, 85% N₂) at 42°C",
        "Capnophilic atmosphere (5–10% CO₂, ~15% O₂) at 35°C",
        "Strict anaerobic atmosphere (0% O₂, 5–10% H₂, 5–10% CO₂) at 25°C",
      ],
      correctIndex: 1,
      analogyRationale:
        "Climate-Controlled Room #3! Campylobacter jejuni is a classic thermophilic microaerophile: ambient 21% oxygen is toxic, yet zero oxygen prevents growth. It demands reduced ~5% O₂ with ~10% CO₂ (85% N₂) AND elevated 42°C incubation, which selectively suppresses normal competing fecal flora!",
      distractorNotes: [
        "Ambient 21% O₂ at 35°C inhibits Campylobacter jejuni and allows competing bowel flora to overgrow.",
        "Capnophilic 5–10% CO₂ (~15% O₂) at 35°C is ideal for Haemophilus, Neisseria, and S. pneumoniae—not Campylobacter.",
        "Strict 0% O₂ at 25°C fails to support thermophilic microaerophilic Campylobacter jejuni (note 25°C is associated with Yersinia motility/cold enrichment, not Campy!).",
      ],
      sourceCitation:
        "ANAEROBIC_BACTERIA Oxygen Categories Reference (p. 2); CAMLPR DACUM PT-10, PT-11.",
      difficulty: "applied",
    },
    {
      id: "mb2-q15",
      discipline: "microbiology",
      moduleId: "mb-2",
      dacumDomain: "RC",
      dacumCode: "SC-4",
      stem: "An emergency physician orders 'Aerobic AND Anaerobic Culture & Susceptibility' on four specimens from different patients. Which specimen is UNACCEPTABLE for anaerobic culture and MUST be rejected with a clear explanation to the clinician?",
      options: [
        "A needle-aspirated pleural empyema fluid injected into an anaerobic gassed-out transport vial and kept at room temperature",
        "A deep surgical intra-abdominal abscess tissue biopsy transported immediately in an anaerobic pouch at room temperature",
        "A routine expectorated sputum specimen or pharyngeal (throat) swab collected through the oral cavity",
        "A suprapubic bladder aspirate collected aseptically by needle syringe with air expelled and transported in an anaerobic vial",
      ],
      correctIndex: 2,
      analogyRationale:
        "Normal-flora contamination rule! Expectorated sputum, throat swabs, vaginal/cervical swabs, voided urine, and routine stool pass through mucous membranes already densely colonized by indigenous normal anaerobic bacteria—performing anaerobic culture on them yields meaningless normal flora and wastes expensive BBE/KVLB/Brucella media. Only deep sterile-site aspirates, surgical tissue, or suprapubic aspirates bypassing mucosal flora are valid for anaerobic culture!",
      distractorNotes: [
        "Needle-aspirated pleural empyema fluid in a gassed-out anaerobic vial at RT is an ideal specimen for anaerobic culture.",
        "Deep surgical intra-abdominal tissue transported anaerobically at RT is a gold-standard anaerobic specimen.",
        "A suprapubic bladder aspirate bypasses distal urethral flora completely and is the ONLY urine specimen acceptable for anaerobic culture!",
      ],
      sourceCitation:
        "Michener Institute MI905 Module 2 Unit 3; CAMLPR Clinical Microbiology DACUM (Feb 2025) SC-2, SC-4, RC-1.",
      difficulty: "case",
    },
  ],
  sources: [
    "CAMLPR Clinical Microbiology Competency Profile / DACUM (Feb 2025) — SC-1 to SC-10, PT-1 to PT-12, QA-2 to QA-9",
    "Michener Institute of Education at UHN — MI905 Tutorials in Microbiology, Module 1 Unit 2: Gram Stain Theory (2023)",
    "Michener Institute of Education at UHN — MI905 Tutorials in Microbiology, Module 2 Unit 2: Overview of Culture Media (2023)",
    "Michener Institute of Education at UHN — MI905 Tutorials in Microbiology, Module 2 Unit 3: Anaerobic Culture Media (2023)",
    "Canadian Microbiology 100 Verified Q&A Recall Bank (Q6, Q26, Q42, Q45, Q48, Q51) & Clinical Recall Notes",
    "AMMI Canada / Choosing Wisely Canada — Clostridioides difficile Formed-Stool & >3-Day Inpatient Stool Stewardship Standards",
    "Clinical Anaerobic Bacteriology & Oxygen Requirement Reference (ANAEROBIC_BACTERIA)",
  ],
};
