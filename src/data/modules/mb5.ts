import type { StudyModule } from "@/types/portal";

export const MB5_MODULE: StudyModule = {
  id: "mb-5",
  code: "MB-5",
  discipline: "microbiology",
  order: 5,
  title: "Enterobacterales, Biochemical SOP (TSI/LIA/IMViC), Stool & ESBL/CPE",
  subtitle:
    "Lactose fermenters vs. non-fermenters, XLD/HE/SMAC/CIN stool algorithms, mCIM/eCIM carbapenemases.",
  status: "ready",
  releasePhase: 4,
  estimatedMinutes: 90,
  dacumDomains: ["SC", "PT", "EI", "RC"],
  dacumSummary:
    "Maps directly to CAMLPR Clinical Microbiology DACUM (Feb 2025) Specimen Collection (SC-1, SC-4, SC-7, SC-9), Preparation & Testing (PT-2, PT-5, PT-6, PT-10), Evaluation & Interpretation (EI-1, EI-2, EI-5, EI-6, EI-7), and Reporting & Communication (RC-1, RC-3, RC-5, RC-7, RC-8), integrated with Michener Institute MI905 Module 6 Units 1–3 (Enterobacteriaceae, Laboratory Identification & Biochemical Principles 2025), Microbiology SOP for Biochemical Tests, CLSI M100 (ESBL, AmpC, mCIM/eCIM), and Canadian IPC / PHAC / PulseNet Canada reporting standards.",
  audioUrl: "/audio/mb-5.mp3",
  audioDurationSec: 1560,
  podcastChapters: [
    {
      index: 0,
      title:
        "Order Enterobacterales Passport, MacConkey LF vs. NLF & Urine SI Loops",
      startSec: 0,
      analogyId: "mb5-a1",
      treeId: "mb5-tree-1",
      summary:
        "Modern Order Enterobacterales taxonomy (including Klebsiella aerogenes), the four-point passport check (oxidase-negative, glucose fermenter, nitrate-to-nitrite positive, MacConkey growth), rapid lactose fermenters vs. non-lactose fermenters, Serratia brick-red pigment trap, and Canadian SI urine quantitation (0.001 mL loop: 1 colony = 1 × 10⁶ CFU/L).",
    },
    {
      index: 1,
      title:
        "The Three-Sugar Kitchen Pantry (TSI) & Purple Lysine Elevator (LIA)",
      startSec: 260,
      analogyId: "mb5-a1",
      treeId: "mb5-tree-1",
      summary:
        "TSI 10:10:1 sugar ratios (1% lactose, 1% sucrose, 0.1% glucose), phenol red, aerobic slant reversion, loose-cap and 18–24 h reading rules, H₂S black FeS, and LIA bromcresol purple reactions (K/K Salmonella, K/A Citrobacter/Shigella, R/A Proteus/Providencia/Morganella).",
    },
    {
      index: 2,
      title:
        "IMViC Passport, ONPG, Weighted Triads (PPM/KES/H₂S) & MALDI-TOF E. coli/Shigella Trap",
      startSec: 520,
      analogyId: "mb5-a1",
      treeId: "mb5-tree-1",
      summary:
        "Spot Indole DMACA from blood agar (never MacConkey), Kovac's vs. Ehrlich's, MR/VP split broth, Simmons citrate carryover trap, ONPG late lactose fermenters, Moeller decarboxylase mineral-oil and control QA, PAD/VP/H₂S triads, rapid urease, and MALDI-TOF E. coli vs. Shigella confirmation rules.",
    },
    {
      index: 3,
      title:
        "The Stool Media Buffet: XLD, HE, SMAC O157:H7, CIN Yersinia & Vi Boiling",
      startSec: 780,
      analogyId: "mb5-a2",
      treeId: "mb5-tree-2",
      summary:
        "Cary-Blair stool transport, XLD and Hektoen Enteric differentiation, SMAC sorbitol-negative MUG-negative E. coli O157:H7 and HUS antibiotic stewardship, CIN bull's-eye Yersinia enterocolitica at 25°C, Shigella A–D O-serogrouping, and boiling away Salmonella Typhi's Vi capsule for 15 minutes.",
    },
    {
      index: 4,
      title:
        "The Three-Tier Beta-Lactamase Shield: ESBL vs. AmpC vs. CPE (mCIM & eCIM)",
      startSec: 1040,
      analogyId: "mb5-a3",
      treeId: "mb5-tree-2",
      summary:
        "Class A ESBL (cefoxitin-S, ≥5 mm clavulanate zone increase), Class C inducible/derepressed AmpC (cefoxitin-R, clavulanate-negative, cefepime-sparing), and CPE carbapenemases (KPC, NDM/VIM/IMP, OXA-48) confirmed by CLSI M100 mCIM and EDTA eCIM replacing the obsolete Modified Hodge Test.",
    },
    {
      index: 5,
      title:
        "2026 Canadian IPC, Public Health Stewardship & Rapid-Fire Oral CAMLPR Drill",
      startSec: 1300,
      analogyId: "mb5-a3",
      treeId: "mb5-tree-2",
      summary:
        "Mandatory Canadian IPC Contact Precautions for CPE, multiplex GI PCR with reflex culture for PulseNet Canada WGS, nationally notifiable enteric alerts, and Sam's rapid-fire oral bench drill covering every Enterobacterales trap.",
    },
  ],
  podcastTranscript: [
    // ==================== CHAPTER 0 (10 turns) ====================
    {
      id: "mb5-t01",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Welcome back to Clinical Microbiology Module Five! I am Dr. Maya, here with Sam to conquer the largest workhorse group on any Canadian hospital bench: the Order Enterobacterales. Grounded in Michener M I nine zero five Module Six Units One through Three, our Canadian biochemical S O P, and twenty twenty-six C L S I rules, let us turn these enteric rods into pure intuition.",
    },
    {
      id: "mb5-t02",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Maya, I am so glad we are starting with the taxonomy update right away! When I trained years ago, everybody called the whole gang Family Enterobacteriaceae. What changed for twenty twenty-six Canadian exams, and which species got renamed?",
    },
    {
      id: "mb5-t03",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Great catch, Sam! Whole-genome sequencing elevated the classic group to the Order Enterobacterales, splitting out families like Morganellaceae for Proteus, Providencia, and Morganella, plus Yersiniaceae for Yersinia and Serratia. Also circle one big species rename: old Enterobacter aerogenes is now Klebsiella aerogenes! And Plesiomonas shigelloides joined the order as the rare oxidase-positive exception.",
    },
    {
      id: "mb5-t04",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Hold onto that Klebsiella aerogenes rename! Now, before I memorize twenty different genera, give me the core passport check from Michener Module Six Unit Two that proves an isolate belongs to typical Enterobacterales.",
    },
    {
      id: "mb5-t05",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Every typical member of the Order Enterobacterales carries four identical passport stamps. First, it is a Gram-negative straight rod, never curved or coccoid. Second, it is cytochrome oxidase negative. Third, it ferments glucose anaerobically and aerobically. Fourth, it reduces nitrate to nitrite. And on the bench, virtually all grow readily on MacConkey agar!",
    },
    {
      id: "mb5-t06",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Wait, let us check a classic bench safety and quality trap on cytochrome oxidase! If I grab a bright pink colony straight off MacConkey agar and rub it onto oxidase filter paper, what goes wrong?",
    },
    {
      id: "mb5-t07",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Never test oxidase directly from MacConkey agar! Acid from lactose fermentation can suppress the enzyme, and the neutral red dye carries over pink color that mimics a false-positive dark pink reaction. Always pick colonies from five percent sheep blood agar or another non-sugar plate, and use a plastic loop or platinum wire, never a nichrome loop that auto-oxidizes the reagent!",
    },
    {
      id: "mb5-t08",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Such an easy exam point to bank! Now walk me through how MacConkey agar splits Enterobacterales right on day one. Bile salts and crystal violet inhibit Gram-positive cocci, lactose is the sugar, and neutral red turns bright pink or fuchsia when acid drops the pH. Who are the rapid lactose fermenters versus the non-lactose fermenters?",
    },
    {
      id: "mb5-t09",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Think of the rapid lactose fermenters as the pink opportunistic crowd: Escherichia coli, Klebsiella, and Enterobacter, plus variable Citrobacter. The colourless non-lactose fermenters hold our major stool pathogens Salmonella, Shigella, and Yersinia, along with Proteus, Providencia, Morganella, Edwardsiella, and Serratia. Watch out for Serratia marcescens though: its brick-red prodigiosin pigment can fool tired eyes into calling it a lactose fermenter!",
    },
    {
      id: "mb5-t10",
      speaker: "Sam",
      chapterIndex: 0,
      text: "And for urine cultures, our top extraintestinal specimen, lock in Canadian S I loop math! With a zero point zero zero one millilitre calibrated loop, one colony equals one times ten to the six C F U per litre, so one hundred colonies equals one times ten to the eight C F U per litre. Refrigerate urine if delayed past two hours!",
    },

    // ==================== CHAPTER 1 (10 turns) ====================
    {
      id: "mb5-t11",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Spot on with Canadian S I urine quantitation! Now let us walk into our first big visual analogy: the Three-Sugar Kitchen Pantry for Triple Sugar Iron agar, or T S I. Picture a tiny kitchen pantry stocked with ten big jars of lactose, ten big jars of sucrose, and just one tiny single-serve snack pack of glucose.",
    },
    {
      id: "mb5-t12",
      speaker: "Sam",
      chapterIndex: 1,
      text: "I remember those exact Michener numbers from Biochemical Principles twenty twenty-five! One percent lactose, one percent sucrose, and zero point one percent glucose, with phenol red as the pH indicator, plus sodium thiosulfate and ferrous sulfate to catch hydrogen sulfide as a black ferrous sulfide precipitate. Why only one-tenth as much glucose?",
    },
    {
      id: "mb5-t13",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Because every bacterium grabs the simple monosaccharide glucose first! Within a few hours, the whole tube turns yellow from glucose acid. If the organism can only ferment glucose, like Salmonella or Shigella, it burns through that tiny zero point one percent snack pack quickly. On the oxygen-rich slant, it switches to digesting peptone proteins, releasing alkaline amines that flip the slant back to red!",
    },
    {
      id: "mb5-t14",
      speaker: "Sam",
      chapterIndex: 1,
      text: "That alkaline flip on the slant is called reversion, giving an alkaline over acid reaction, red slant over yellow butt! Meanwhile deep down in the anaerobic butt, protein breakdown stalls, so the butt stays yellow. Wait: what happens if a busy technologist accidentally screws the T S I cap down tightly or reads the tube early at ten hours?",
    },
    {
      id: "mb5-t15",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Two giant CAMLPR traps! A tight cap blocks oxygen from the slant, stopping aerobic reversion so Shigella falsely appears acid over acid! Reading before eighteen hours misses reversion, while reading past twenty-four hours lets lactose fermenters revert too. Always loosen caps and read strictly between eighteen and twenty-four hours!",
    },
    {
      id: "mb5-t16",
      speaker: "Sam",
      chapterIndex: 1,
      text: "And remember the proper tube geometry from Michener: a slant of three point seven centimetres and a deep butt of two point five centimetres, inoculated by stabbing down the centre to half a centimetre from the bottom and zigzagging the slant. Now rattle off the four classic T S I patterns!",
    },
    {
      id: "mb5-t17",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Acid over acid with gas fits E coli, Klebsiella, and Enterobacter, plus sucrose-fermenting Serratia, Yersinia, and Proteus vulgaris! Alkaline over acid with gas and heavy black H two S flags non-typhoidal Salmonella, Proteus mirabilis, Citrobacter, or Edwardsiella. Alkaline over acid with no gas and no H two S screams Shigella! And alkaline over alkaline means a non-fermenter like Pseudomonas, never Enterobacterales.",
    },
    {
      id: "mb5-t18",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Do not forget the Salmonella Typhi signature on T S I: alkaline over acid, NO gas, and just a tiny whisper of black H two S right along the stab line! Now let us step out of the kitchen pantry into the Purple Lysine Elevator: Lysine Iron Agar, or L I A!",
    },
    {
      id: "mb5-t19",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Imagine an elevator painted deep purple with bromcresol purple indicator, stocked with lysine and a tiny zero point one percent glucose starter, inoculated by double-stabbing the butt and streaking the slant. Every glucose fermenter turns the butt yellow first. If the bacterium makes lysine decarboxylase, it generates alkaline cadaverine, lifting the butt right back up to purple: K over K, purple over purple!",
    },
    {
      id: "mb5-t20",
      speaker: "Sam",
      chapterIndex: 1,
      text: "And L I A solves two big stool headaches fast! Salmonella is lysine positive, giving K over K with black H two S, whereas Citrobacter freundii is lysine negative, giving K over A with black H two S! And a burgundy-red slant over yellow butt, R over A, proves lysine deaminase, tagging the P P M tribe: Proteus, Providencia, and Morganella!",
    },

    // ==================== CHAPTER 2 (10 turns) ====================
    {
      id: "mb5-t21",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "That K over K versus K over A versus R over A elevator is pure bench magic! Now let us stamp the I M V i C passport: Indole, Methyl Red, Voges-Proskauer, and Citrate. How do you separate Escherichia coli from Klebsiella and Enterobacter in two seconds?",
    },
    {
      id: "mb5-t22",
      speaker: "Sam",
      chapterIndex: 2,
      text: "E coli is plus, plus, minus, minus: Indole positive, Methyl Red positive, Voges-Proskauer negative, Citrate negative! Klebsiella and Enterobacter flip the exact mirror image to minus, minus, plus, plus: Indole negative, Methyl Red negative, Voges-Proskauer positive, Citrate positive. Except remember Klebsiella oxytoca breaks the rule because it is Indole positive!",
    },
    {
      id: "mb5-t23",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Love that K oxytoca pearl! Let us nail the reagent S O P details from our Canadian Biochemical Manual. For tube indole in tryptophan broth or S I M medium, Kovac reagent with para-dimethylaminobenzaldehyde forms a bright pink-red ring at the top. For rapid spot indole on filter paper, cinnamaldehyde reagent turns blue-green within seconds, but ONLY pick colonies from blood or chocolate agar, NEVER MacConkey!",
    },
    {
      id: "mb5-t24",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Because MacConkey lacks free tryptophan and carries over pink dye! And for Methyl Red and Voges-Proskauer, we split one incubated glucose broth into two tubes. Methyl Red turns immediate red when mixed acids plunge pH to four point two or below. Voges-Proskauer detects neutral acetoin using alpha-naphthol and forty percent potassium hydroxide, shaken well for oxygen and read after ten minutes for a red top layer!",
    },
    {
      id: "mb5-t25",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Then Simmons Citrate uses bromthymol blue turning from green to bright royal blue ONLY when an organism uses citrate as its sole carbon source. Remember the S O P warning: use a tiny light inoculum with a flamed wire, because heavy carryover of dead cells or agar nutrients causes a false-positive blue colour without true growth!",
    },
    {
      id: "mb5-t26",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Now explain two bench tests that constantly trip up exam candidates: the O N P G test for late lactose fermenters, and the Moeller decarboxylase mineral-oil overlay!",
    },
    {
      id: "mb5-t27",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "To ferment lactose rapidly on MacConkey, bacteria need two inducible enzymes: beta-galactoside permease to haul lactose through the membrane, and beta-galactosidase to split it. Late lactose fermenters like Shigella sonnei or Citrobacter have beta-galactosidase but lack permease! Small colourless O N P G diffuses right inside without permease and splits into bright yellow ortho-nitrophenol. Grow isolates on lactose-containing media first so the enzyme is induced!",
    },
    {
      id: "mb5-t28",
      speaker: "Sam",
      chapterIndex: 2,
      text: "And in Moeller lysine or ornithine decarboxylase broths, we MUST run an amino-acid-free glucose control tube AND layer sterile mineral oil over every tube! Without the oil overlay, aerobic peptone breakdown turns the purple bromcresol purple indicator falsely alkaline. And if the glucose control tube fails to turn yellow first, the whole test is invalid!",
    },
    {
      id: "mb5-t29",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Now lock in Michener's weighted screening triads! Phenylalanine Deaminase positive turning dark green with ten percent ferric chloride is ONLY Proteus, Providencia, and Morganella. Proteus makes H two S and swarms, with Proteus mirabilis Indole negative and Proteus vulgaris Indole positive. Morganella is Ornithine positive and Citrate negative, while Providencia flips to Citrate positive and Ornithine negative!",
    },
    {
      id: "mb5-t30",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Second, Voges-Proskauer positive is our K E S trio: Klebsiella is non-motile, ornithine negative, and slow urease positive; Enterobacter is motile and ornithine positive; Serratia is D Nase and gelatinase positive! Third, never forget the twenty twenty-six MALDI-TOF warning: MALDI-TOF cannot reliably distinguish E coli from Shigella because their ribosomal proteins are nearly identical! Always confirm suspected Shigella with lactose, motility, gas, lysine decarboxylase, and O-serogrouping!",
    },

    // ==================== CHAPTER 3 (10 turns) ====================
    {
      id: "mb5-t31",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "That MALDI-TOF E coli versus Shigella catch saves lives and outbreaks! Now let us grab our lunch tray for Analogy Two: the Stool Pathogen Media Buffet. First, pre-analytical CAMLPR rules: fresh stool beats rectal swabs every time, and it should be plated within two hours. If transport is delayed, what preservative MUST be used for bacterial culture?",
    },
    {
      id: "mb5-t32",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Cary-Blair transport medium! Never formalin or P V A fixatives, which kill bacteria and are strictly for ova and parasites. And remember timing in enteric fever: with Salmonella Typhi, blood cultures are highest yield in week one of illness, while stool and urine cultures turn positive in weeks two and three!",
    },
    {
      id: "mb5-t33",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Textbook Michener! Now scan the four colour-coded trays on our stool buffet. Tray One is Xylose-Lysine-Deoxycholate agar, X L D. Normal coliforms ferment sugars into acid and turn bright yellow. Shigella ferments nothing and stays colourless or red. Salmonella ferments xylose briefly, then decarboxylates lysine back to alkaline red while making H two S, creating unmistakable red colonies with jet-black centres!",
    },
    {
      id: "mb5-t34",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Tray Two is Hektoen Enteric agar, or H E. Same clean logic with cooler colours: normal coliforms turn bright yellow-orange or salmon from lactose, sucrose, and salicin; Shigella stays smooth blue-green with no black; and Salmonella shines blue-green with jet-black centres! Notice how Proteus can mimic Salmonella on both plates, which is why rapid urease and phenylalanine deaminase screen out normal-flora Proteus immediately!",
    },
    {
      id: "mb5-t35",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Now slide to Tray Three, Sorbitol-MacConkey agar, or S M A C, built specifically for Shiga toxin-producing E coli O one fifty-seven H seven. S M A C swaps lactose for D-sorbitol. Ninety-five percent of normal gut E coli ferment sorbitol and grow pink, whereas E coli O one fifty-seven H seven is sorbitol-negative and stands out as colourless clear colonies!",
    },
    {
      id: "mb5-t36",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Two huge S M A C exam traps! First, E coli O one fifty-seven H seven is also M U G negative, and we MUST confirm colourless colonies biochemically as E coli before trusting O one fifty-seven latex because other enteric rods cross-react! Second, what about non-O one fifty-seven S T E C, and why avoid antibiotics?",
    },
    {
      id: "mb5-t37",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "S M A C misses over one hundred sorbitol-positive non-O one fifty-seven S T E C serotypes! So modern Canadian labs run Shiga toxin immunoassays or multiplex gastrointestinal P C R for s t x genes, followed by reflex culture. About six percent of O one fifty-seven patients develop Hemolytic Uremic Syndrome with hemolytic anemia, thrombocytopenia, and acute kidney failure. Antibiotics increase Shiga toxin release and worsen H U S, so we avoid them in uncomplicated S T E C diarrhea!",
    },
    {
      id: "mb5-t38",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Now hit Tray Four: C I N agar, Cefsulodin-Irgasan-Novobiocin, incubated at twenty-five degrees Celsius for Yersinia enterocolitica! Mannitol fermentation forms a deep red bull's-eye centre ringed by a translucent clear border. Think undercooked pork, acute mesenteric lymphadenitis mimicking appendicitis, and fatal sepsis from cold-stored red blood cell units! Plus Yersinia is motile ONLY at twenty-two to twenty-five degrees Celsius, non-motile at thirty-five, and urease positive!",
    },
    {
      id: "mb5-t39",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Before we leave the stool bench, let us nail enteric slide agglutination serotyping! Always test from a non-sugar agar like sheep blood agar alongside a saline autoagglutination control, and ALWAYS confirm biochemically first. For Shigella, four O-serogroups match the four species: A is dysenteriae, B is flexneri, C is boydii, and D is sonnei, the most common Canadian isolate, which is also O N P G and ornithine positive!",
    },
    {
      id: "mb5-t40",
      speaker: "Sam",
      chapterIndex: 3,
      text: "And for Salmonella Typhi, picture Boiling Away the Hat! Unheated Salmonella Typhi wears a thick heat-labile Vi capsular antigen that physically blocks Group D somatic O antiserum, giving Vi positive and Group D negative. Boil the saline suspension in a water bath for fifteen minutes, cool it down, and retest: the heat-labile Vi hat melts away, and heat-stable Group D O-antigen suddenly clumps strongly positive!",
    },

    // ==================== CHAPTER 4 (10 turns) ====================
    {
      id: "mb5-t41",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Boiling away the Vi hat is a guaranteed CAMLPR classic! Now shift to the highest-stakes antimicrobial resistance section in twenty twenty-six Canadian microbiology: our third analogy, the Three-Tier Beta-Lactamase Castle Shield. Tier One is Extended-Spectrum Beta-Lactamases, or E S B L; Tier Two is AmpC beta-lactamases; and Tier Three is Carbapenemase-Producing Enterobacterales, or C P E!",
    },
    {
      id: "mb5-t42",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Let us unlock Tier One first: the Clavulanate Keyhole for E S B L! These are plasmid-borne Ambler Class A enzymes, mostly C T X-M, T E M, and S H V variants, seen commonly in E coli and Klebsiella pneumoniae. What drugs do E S B L enzymes destroy, and which two drug classes do they spare?",
    },
    {
      id: "mb5-t43",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "E S B L enzymes hydrolyze penicillins, first through third generation cephalosporins like cefotaxime, ceftriaxone, and ceftazidime, plus the monobactam aztreonam. Crucially, they SPARE cephamycins like cefoxitin, so E S B L isolates test cefoxitin susceptible, and they SPARE carbapenems! Best of all, beta-lactamase inhibitors like clavulanic acid lock right into the keyhole and shut the enzyme off!",
    },
    {
      id: "mb5-t44",
      speaker: "Sam",
      chapterIndex: 4,
      text: "And that keyhole is the exact C L S I M one hundred E S B L confirmatory disk test from Michener Module Six Unit One! On Mueller-Hinton agar, we pair ceftazidime thirty micrograms and cefotaxime thirty micrograms alone versus combined with ten micrograms of clavulanic acid. An increase in zone diameter of five millimetres or greater with clavulanate confirms an E S B L!",
    },
    {
      id: "mb5-t45",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Now climb to Tier Two: the Inducible Trapdoor, Ambler Class C AmpC beta-lactamases! Chromosomal inducible AmpC lives inside Enterobacter cloacae, Citrobacter freundii, Klebsiella aerogenes, Serratia marcescens, Morganella morganii, Providencia, and Hafnia alvei, and plasmid AmpC can jump into E coli or Klebsiella. How does AmpC immediately look different from E S B L on your susceptibility plate?",
    },
    {
      id: "mb5-t46",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Three crisp differences! First, AmpC hydrolyzes cephamycins, so it tests cefoxitin RESISTANT! Second, clavulanic acid does NOT inhibit AmpC, so the clavulanate disk zone grows by less than five millimetres. Third, AmpC poorly hydrolyzes fourth-generation cefepime and spares carbapenems! Plus, treating an inducible AmpC bug like Enterobacter cloacae with ceftriaxone can select stably derepressed mutants and cause treatment failure on therapy!",
    },
    {
      id: "mb5-t47",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Brilliant clinical pharmacology, Sam! Now reach Tier Three, the ultimate hospital infection control emergency: the Zinc-Locked Carbapenem Vault, or Carbapenemase-Producing Enterobacterales, C P E. When an Enterobacterales isolate shows reduced susceptibility to meropenem or ertapenem, we must distinguish non-carbapenemase porin-loss resistance from true transmissible carbapenemases. What are the Big Five enzymes in Canada?",
    },
    {
      id: "mb5-t48",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Class A serine K P C; Class B zinc metallo-beta-lactamases N D M, V I M, and I M P; and Class D serine O X A forty-eight like! And C L S I M one hundred retired the old Modified Hodge Test due to AmpC false positives and poor N D M sensitivity. What replaced it?",
    },
    {
      id: "mb5-t49",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "The C L S I Modified Carbapenem Inactivation Method, mCIM, paired with E D T A-modified eCIM! For mCIM, incubate a ten-microgram meropenem disk in tryptic soy broth with the test isolate for four hours at thirty-five degrees Celsius, then place it on a Mueller-Hinton lawn of susceptible E coli A T C C two five nine two two. A tiny zone of six to fifteen millimetres, or pinpoint colonies in sixteen to eighteen millimetres, proves carbapenemase destroyed the drug!",
    },
    {
      id: "mb5-t50",
      speaker: "Sam",
      chapterIndex: 4,
      text: "And ONLY when mCIM is positive do you interpret the paired eCIM tube containing five millimolar E D T A! E D T A chelates zinc inside metallo-beta-lactamases like N D M, V I M, and I M P, rescuing the disk so eCIM expands by five millimetres or greater! An increase of four millimetres or less indicates a serine carbapenemase like K P C or O X A forty-eight!",
    },

    // ==================== CHAPTER 5 (10 turns) ====================
    {
      id: "mb5-t51",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Exact C L S I cutoffs, Sam! Telling metallo N D M from serine K P C guides therapy directly: N D M resists ceftazidime-avibactam alone yet spares aztreonam, while K P C is inhibited by avibactam or vaborbactam. Now, what Canadian operational actions fire the instant you detect C P E?",
    },
    {
      id: "mb5-t52",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Immediate communication under CAMLPR Reporting and Communication! Phone Infection Prevention and Control right away for strict Contact Precautions, patient isolation, and unit contact screening, confirm the exact carbapenemase gene by lateral-flow assay or multiplex P C R, and report to provincial Public Health authorities and Canadian Nosocomial Infection Surveillance Program registries per mandatory provincial regulations!",
    },
    {
      id: "mb5-t53",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "And tie that right back to Canadian enteric reporting too: Salmonella, Shigella, and both O one fifty-seven and non-O one fifty-seven Shiga toxin-producing E coli are nationally notifiable in Canada! Even when a hospital uses rapid multiplex gastrointestinal P C R, we perform reflex culture so living isolates go to provincial public health laboratories for PulseNet Canada whole-genome sequencing outbreak tracking!",
    },
    {
      id: "mb5-t54",
      speaker: "Sam",
      chapterIndex: 5,
      text: "All right Maya, hit me with a rapid-fire five-question oral CAMLPR drill to test every neural pathway we just built! No hints!",
    },
    {
      id: "mb5-t55",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Rapid-Fire One! A stool isolate grows colourless on MacConkey, red with black centres on X L D, alkaline over acid with heavy H two S on T S I, and phenylalanine deaminase negative. On L I A, it gives a purple slant over a yellow butt with blackening, K over A plus H two S, and tests O N P G positive. Salmonella or Citrobacter freundii?",
    },
    {
      id: "mb5-t56",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Citrobacter freundii! Salmonella is lysine decarboxylase positive, K over K on L I A, and O N P G negative, whereas Citrobacter freundii is lysine negative, K over A, and O N P G positive! Hit me with Rapid-Fire Two!",
    },
    {
      id: "mb5-t57",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Rapid-Fire Two and Three together! First, a bloody stool isolate grows colourless on S M A C, tests M U G negative and O one fifty-seven positive after E coli confirmation: do you recommend routine ciprofloxacin? Second, an unheated blood isolate suspected to be Salmonella Typhi agglutinates in Vi antiserum but stays negative in Group D O antiserum: what is your exact bench fix?",
    },
    {
      id: "mb5-t58",
      speaker: "Sam",
      chapterIndex: 5,
      text: "For E coli O one fifty-seven H seven, NO routine antibiotics for uncomplicated diarrhea because antimicrobials increase Shiga toxin release and Hemolytic Uremic Syndrome risk! For Salmonella Typhi, boil the dense saline suspension in a water bath for fifteen minutes to strip off the heat-labile Vi capsular hat, cool it, and retest Group D O antiserum, which now clumps positive!",
    },
    {
      id: "mb5-t59",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Rapid-Fire Four and Five to close it out! Fourth, a urine isolate swarms across sheep blood agar, turns L I A burgundy-red over yellow, R over A, turns urea bright pink in three hours, and is Indole negative: name the species! Fifth, a carbapenem-resistant Klebsiella gives an mCIM zone of six millimetres and an eCIM zone of twenty-one millimetres: serine or metallo carbapenemase?",
    },
    {
      id: "mb5-t60",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Swarming, R over A, rapid urease, Indole negative is classic Proteus mirabilis, while Indole positive would be Proteus vulgaris! And an eCIM zone jump of fifteen millimetres, well above the five-millimetre C L S I cutoff, confirms a zinc-dependent metallo-beta-lactamase like N D M, triggering immediate I P C isolation and Canadian Public Health reporting! What a powerhouse module, Maya. See everyone in Module Six!",
    },
  ],
  analogies: [
    {
      id: "mb5-a1",
      title:
        "Enterobacterales Biochemical Kitchen & Passport SOP (TSI, LIA, IMViC & ONPG)",
      metaphorTitle:
        "The 3-Sugar Kitchen Pantry (TSI), Purple Lysine Elevator (LIA) & IMViC Passport Stamp",
      everydayParallel:
        "Picture every Enterobacterales isolate checking into a busy hospital kitchen. At the front door, the bouncer checks 4 passport stamps: Gram-negative straight rod, Oxidase(−), Glucose fermenter, Nitrate→Nitrite(+). Next it enters the 3-Sugar Pantry (TSI: 10 jars lactose, 10 jars sucrose, 1 tiny snack pack of 0.1% glucose): rapid sugar eaters stay yellow top-to-bottom (A/A), while glucose-only eaters burn through the snack pack and chew peptones on the airy top shelf, flipping the slant back to red (K/A reversion)! Finally, step into the Purple Lysine Elevator (LIA): lysine decarboxylase lifts the butt back to purple (K/K = Salmonella), no enzyme leaves it yellow (K/A = Citrobacter/Shigella), and lysine deaminase paints the roof burgundy-red (R/A = Proteus/Providencia/Morganella)!",
      labReality:
        "MacConkey agar (bile salts + crystal violet; lactose + neutral red) splits Enterobacterales into pink Lactose Fermenters (E. coli, Klebsiella, Enterobacter, variable Citrobacter) and colourless Non-Lactose Fermenters (Salmonella, Shigella, Yersinia, Proteus, Providencia, Morganella, Edwardsiella, Serratia—beware brick-red prodigiosin pigment!). TSI (1% lactose, 1% sucrose, 0.1% glucose; phenol red; Na₂S₂O₃ + FeSO₄ for black FeS H₂S; 3.7 cm slant / 2.5 cm butt) MUST be loosely capped and read at 18–24 h to avoid false A/A (no O₂ reversion) or late reversion. LIA (bromcresol purple) separates K/K + H₂S Salmonella from K/A + H₂S Citrobacter freundii and R/A (PAD+) Proteus/Providencia/Morganella. IMViC stamps E. coli (++−−; Spot Indole DMACA blue-green from BAP ONLY, never MAC; MUG+) vs. Klebsiella/Enterobacter (−−++; K. oxytoca Indole+; separate non-motile/ODC−/urease+ Klebsiella from motile/ODC+ Enterobacter and DNase+/gelatinase+ Serratia). ONPG detects β-galactosidase in late LF lacking permease (S. sonnei, Citrobacter).",
      svgType: "enterobacterales-biochem",
      keyTakeaways: [
        "Core Enterobacterales Passport: GNR, Oxidase(−) [test from BAP, NEVER MAC or nichrome wire!], Glucose fermenter, Nitrate → Nitrite(+), grows on MacConkey.",
        "TSI (10:10:1 = 1% Lac : 1% Suc : 0.1% Gluc): Loose cap + read strictly 18–24 h! A/A (E. coli/Kleb/Ent + sucrose-fermenting Serratia/Yersinia/P. vulgaris), K/A + H₂S (Salmonella/P. mirabilis/Citrobacter), K/A no gas/no H₂S (Shigella), K/NC (non-fermenter).",
        "LIA (Purple Elevator): K/K = LDC+ (Salmonella K/K + H₂S vs. Citrobacter K/A + H₂S!); K/A = LDC− (Shigella/Citrobacter); R/A = Lysine deaminase+ = PPM tribe (Proteus/Providencia/Morganella, all PAD+ green w/ 10% FeCl₃!).",
        "IMViC & Weighted Triads: E. coli = ++−− (Spot Indole DMACA green from BAP); Kleb/Ent = −−++ (VP+ KES: Kleb non-motile/ODC−, Ent motile/ODC+, Serratia DNase+); Rapid Urease (1–6 h) = Proteus (P. mirabilis Indole− vs. P. vulgaris Indole+).",
        "Decarboxylase & Citrate QA: Moeller LDC/ODC REQUIRES sterile mineral oil overlay (blocks aerobic false-purple) + yellow glucose-only control; Simmons Citrate requires light inoculum (heavy carryover = false blue!).",
      ],
      canadaUpdate2026: {
        title:
          "2026 Order Enterobacterales Taxonomy, Klebsiella aerogenes Rename & MALDI-TOF E. coli / Shigella Trap",
        legacyNote:
          "Older MI905 texts grouped all enteric rods under Family Enterobacteriaceae, named Klebsiella aerogenes as Enterobacter aerogenes, and did not address MALDI-TOF MS ribosomal cross-identification.",
        modernRule:
          "CLSI M100 and Canadian laboratories use the modern Order Enterobacterales (splitting Morganellaceae [Proteus/Providencia/Morganella] and Yersiniaceae [Yersinia/Serratia], renaming Enterobacter aerogenes → Klebsiella aerogenes, and placing oxidase-positive Plesiomonas shigelloides in the order). Critically, MALDI-TOF MS CANNOT reliably distinguish E. coli from Shigella species—Canadian SOPs mandate biochemical testing (lactose, motility, gas, LDC, ODC) plus Shigella O-serogrouping!",
      },
      sourceCitation:
        "Michener MI905 Module 6 Units 1–3 (2023/2025); Microbiology SOP for Biochemical Tests (TSI, SIM, Spot Indole, Citrate, Urease, API 20E); CLSI M100; CAMLPR PT-5, PT-6, EI-6.",
    },
    {
      id: "mb5-a2",
      title: "Stool Pathogen Media Buffet (XLD, HE, SMAC, CIN) & Enteric Serotyping",
      metaphorTitle:
        "The Colour-Coded Stool Cafeteria Tray: Black Bull's-Eyes, Clear Sorbitol Traps & Boiling Away the Hat",
      everydayParallel:
        "Walk down a Canadian microbiology stool bench like a cafeteria buffet with four colour-coded trays. On XLD and Hektoen trays, normal gut flora glow bright yellow/orange like harmless mac-and-cheese, Shigella hides plain red or blue-green, and Salmonella flashes unmistakable black-eyed centres! On the Sorbitol-MacConkey tray, normal E. coli drinks sorbitol pink while deadly E. coli O157:H7 stays ghost-clear! On the chilled 25°C CIN tray, Yersinia enterocolitica paints red bull's-eyes! And if Salmonella Typhi wears a thick Vi 'winter hat' blocking Group D O-antibody, drop it in a boiling water bath for 15 minutes to melt the hat right off!",
      labReality:
        "Fresh stool is preferred over rectal swabs; process within 2 h or preserve in Cary-Blair transport medium (never formalin/PVA!). XLD: coliforms yellow, Shigella red/colourless (no black), Salmonella red with black centres (lysine decarboxylation reversion + H₂S). HE: coliforms yellow-orange, Shigella blue-green, Salmonella blue-green with black centres. SMAC: replaces lactose with D-sorbitol so STEC E. coli O157:H7 grows colourless (sorbitol−) and is MUG− (β-glucuronidase−); MUST confirm biochemically as E. coli before O157 latex (avoids cross-reactions!) and refer for H7/stx PCR. Avoid routine antibiotics for uncomplicated STEC diarrhea (~6% risk of HUS: MAHA, thrombocytopenia, acute renal failure). CIN at 25°C isolates Yersinia enterocolitica (mannitol+ red bull's-eye with clear rim; motile at 22–25°C ONLY, urease+, pseudo-appendicular mesenteric lymphadenitis from undercooked pork, cold-stored RBC transfusion sepsis). Always confirm Salmonella/Shigella biochemically before slide agglutination from non-sugar agar + saline control (Shigella A–D; boil Vi-masked S. Typhi 15 min → Group D+).",
      svgType: "culture-media-buffet",
      keyTakeaways: [
        "Specimen Stability: Plate stool or urine within 2 h; delay >2 h → Cary-Blair for stool, refrigerate (4°C) for urine. Typhoidal Salmonella: Blood cultures week 1, Stool/Urine weeks 2–3!",
        "XLD & HE Patterns: Salmonella = XLD red w/ black centre, HE blue-green w/ black centre; Shigella = XLD red/clear, HE blue-green (NO black); Coliforms = yellow / yellow-orange.",
        "STEC E. coli O157:H7 (SMAC): Colourless (sorbitol−), MUG(−), confirm biochemically as E. coli BEFORE O157 latex! Antibiotics CONTRAINDICATED in uncomplicated STEC (triggers HUS!).",
        "Yersinia enterocolitica (CIN @ 25°C): Deep red 'bull's-eye' with translucent rim, motile at 22–25°C ONLY (non-motile at 35°C!), urease+, TSI A/A (sucrose+, no gas, no H₂S).",
        "Enteric Serotyping & Boiling the Vi Hat: Shigella O-groups A (dysenteriae), B (flexneri), C (boydii), D (sonnei—most common in Canada, ONPG+/ODC+). S. Typhi Vi(+) / Group D(−) → boil 15 min, cool, retest → Group D(+)!",
      ],
      canadaUpdate2026: {
        title:
          "2026 Canadian Multiplex GI PCR + Reflex Culture, Non-O157 STEC & PulseNet Canada WGS",
        legacyNote:
          "Relying solely on SMAC agar missed >100 sorbitol-fermenting non-O157 STEC serotypes, and legacy labs relied on slow phenotypic phage/PFGE typing for outbreak tracking.",
        modernRule:
          "Canadian diagnostic laboratories increasingly pair Shiga toxin EIA or multiplex GI PCR (capturing stx1/stx2 in both O157 and non-O157 STEC, Salmonella, Shigella/EIEC, and Yersinia) with mandatory REFLEX CULTURE so viable isolates are submitted to provincial PHLs and PulseNet Canada for whole-genome sequencing (WGS). Salmonella, Shigella, and STEC are nationally notifiable in Canada!",
      },
      sourceCitation:
        "Michener MI905 Module 6 Unit 1 (pp. 7–16, 22–24) & Unit 2 (pp. 15–16); PHAC Nationally Notifiable Diseases & PulseNet Canada; CAMLPR SC-4, PT-10, RC-5, RC-7.",
    },
    {
      id: "mb5-a3",
      title:
        "Beta-Lactamase Resistance Shield Ladder: ESBL vs. AmpC vs. CPE (mCIM / eCIM)",
      metaphorTitle:
        "The Three-Tier Castle Shield: Clavulanate Keyhole (ESBL), Inducible Trapdoor (AmpC) & Zinc-Locked Carbapenem Vault (CPE)",
      everydayParallel:
        "Think of Gram-negative resistance like upgrading a medieval castle shield through three tiers. Tier 1 (ESBL) blocks penicillins and 3rd-gen cephalosporins, yet leaves a clavulanate keyhole—insert clavulanic acid and the shield drops wide open (≥5 mm zone gain) while cefoxitin walks right past! Tier 2 (AmpC) is a sneaky inducible trapdoor hidden inside Enterobacter and Citrobacter: cefoxitin slams straight into the wall (cefoxitin-R), clavulanate cannot unlock it (<5 mm), yet 4th-gen cefepime and carbapenems still vault over! Tier 3 (CPE) builds a fortified Carbapenem Vault: drop a meropenem disk in broth with the bug (mCIM) to see if it chews the drug up, then add EDTA (eCIM) to steal zinc—if the vault collapses (+≥5 mm), it is a zinc Metallo-β-lactamase (NDM/VIM/IMP); if it holds firm (≤4 mm), it is a Serine carbapenemase (KPC/OXA-48)!",
      labReality:
        "ESBLs (Ambler Class A: CTX-M, TEM, SHV; common in E. coli/K. pneumoniae) hydrolyze penicillins, 1st–3rd gen cephalosporins, and aztreonam, SPARE cefoxitin and carbapenems, and are INHIBITED by clavulanate (CLSI confirmatory disk test: ≥5 mm zone increase with ceftazidime 30/10 µg or cefotaxime 30/10 µg + clavulanate vs. agent alone). AmpC β-lactamases (Ambler Class C: inducible chromosomal in Enterobacter cloacae, Citrobacter freundii, Klebsiella aerogenes, Serratia marcescens, Morganella, Providencia, Hafnia; or plasmid AmpC) are CEFOXITIN-RESISTANT, NOT inhibited by clavulanate (<5 mm), SPARE cefepime/carbapenems, and risk derepressed mutant selection during 3rd-gen cephalosporin therapy. CPE (Carbapenemase-Producing Enterobacterales) split into Class A serine (KPC), Class B zinc metallo-β-lactamases (NDM, VIM, IMP—hydrolyze all β-lactams except aztreonam), and Class D serine (OXA-48-like). CLSI M100 mCIM (4 h TSB + 10 µg meropenem disk → E. coli ATCC 25922 lawn: 6–15 mm or pinpoint colonies in 16–18 mm = carbapenemase+) + eCIM (TSB + 5 mM EDTA, interpreted ONLY if mCIM+: ≥5 mm increase = MBL; ≤4 mm = serine carbapenemase).",
      svgType: "gram-stain-wall",
      keyTakeaways: [
        "ESBL (Class A: CTX-M/TEM/SHV): Hydrolyzes 3GC + aztreonam; CEFOXITIN-S; carbapenem-S; CLSI confirmation = ≥5 mm zone increase with clavulanic acid (ceftazidime & cefotaxime pairs)!",
        "AmpC (Class C: E. cloacae, C. freundii, K. aerogenes, Serratia, Morganella): CEFOXITIN-R; NOT inhibited by clavulanate (<5 mm); SPARES cefepime & carbapenems; 3GC therapy selects derepressed mutants!",
        "CLSI mCIM (Carbapenemase Screen): 10 µg meropenem disk in TSB + isolate × 4 h → E. coli ATCC 25922 lawn. Positive = 6–15 mm (or pinpoint colonies inside 16–18 mm); Negative = ≥19 mm.",
        "CLSI eCIM (MBL vs. Serine — ONLY read if mCIM+!): Parallel TSB + 5 mM EDTA. ≥5 mm zone increase over mCIM = Metallo-β-lactamase (NDM, VIM, IMP); ≤4 mm = Serine carbapenemase (KPC, OXA-48-like).",
        "Canadian IPC Emergency: Any confirmed CPE triggers immediate Infection Prevention & Control notification (Contact Precautions + screening) and mandatory provincial Public Health / CNISP reporting!",
      ],
      canadaUpdate2026: {
        title:
          "CLSI M100 mCIM/eCIM Replacing Obsolete Modified Hodge Test & Mandatory Canadian CPE Reporting",
        legacyNote:
          "Older clinical guidelines relied on the Modified Hodge Test (MHT) to detect carbapenemases—now retired by CLSI due to frequent false positives with AmpC/porin loss and poor sensitivity for NDM metallo-β-lactamases.",
        modernRule:
          "In 2026 Canadian laboratories, CLSI M100 mCIM + eCIM (often paired with rapid lateral-flow immunochromatography [e.g., NG-Test CARBA 5] or multiplex PCR for blaKPC, blaNDM, blaOXA-48, blaVIM, blaIMP) is the gold-standard carbapenemase workflow. Confirmed CPE is mandatorily reportable to hospital IPC and provincial Public Health authorities (e.g., Ontario Health Protection and Promotion Act / PHAC CNISP surveillance).",
      },
      sourceCitation:
        "Michener MI905 Module 6 Unit 1 (pp. 24–26); CLSI M100 (ESBL, AmpC & mCIM/eCIM Performance Standards); PHAC CNISP & Provincial CPE IPC Guidelines; CAMLPR EI-5, RC-3, RC-7.",
    },
  ],
  decisionTrees: [
    {
      id: "mb5-tree-1",
      title:
        "Enterobacterales Biochemical Bench Identification Tree (MacConkey → TSI/LIA/IMViC & MALDI-TOF)",
      subtitle:
        "Stepwise MI905 & Canadian Biochemical SOP workflow separating Lactose Fermenters, Non-Lactose Fermenters, PPM tribe, Salmonella vs. Citrobacter, and MALDI-TOF E. coli/Shigella verification.",
      dacumCodes: ["PT-5", "PT-6", "EI-1", "EI-6", "RC-5"],
      startNodeId: "start",
      nodes: {
        start: {
          id: "start",
          prompt:
            "A urine, blood, or stool specimen grows Gram-negative straight bacilli on 5% Sheep Blood Agar and MacConkey Agar at 24 hours. Perform cytochrome oxidase (from SBA using plastic/platinum loop!) and inspect MacConkey agar + TSI (18–24 h, loose cap). Which triage result do you observe?",
          analogyHint:
            "Remember the Passport Bouncer! Oxidase(−) separates Enterobacterales from Pseudomonas/Aeromonas/Vibrio—and NEVER pick oxidase from pink MacConkey!",
          options: [
            {
              label:
                "Oxidase-POSITIVE (from SBA), colourless on MAC, TSI K/NC (red slant / red butt, no glucose fermentation).",
              nextId: "terminal-nonfermenter",
              isBestPractice: true,
              feedback:
                "Exits Order Enterobacterales! Proceed to non-fermenter workup (e.g., Pseudomonas aeruginosa, Burkholderia).",
            },
            {
              label:
                "Oxidase-NEGATIVE (from SBA), bright PINK Lactose Fermenter on MacConkey agar, TSI A/A with gas (loose cap, 18–24 h).",
              nextId: "lf-branch",
              isBestPractice: true,
              feedback:
                "Classic rapid Lactose-Fermenting Enterobacterales! Stamp its IMViC passport, Spot Indole (from BAP!), motility, and ODC next.",
            },
            {
              label:
                "Oxidase-NEGATIVE (from SBA), COLOURLESS Non-Lactose Fermenter on MacConkey agar (TSI K/A ± H₂S/gas, or A/A if sucrose-fermenter).",
              nextId: "nlf-branch",
              isBestPractice: true,
              feedback:
                "Non-Lactose Fermenting Enterobacterales! Immediately run PAD, LIA, Urease, and Motility to separate normal flora from enteric pathogens.",
            },
            {
              label:
                "Run cytochrome oxidase directly on a bright pink colony picked off MacConkey agar using a nichrome wire loop.",
              nextId: "start",
              isBestPractice: false,
              feedback:
                "BENCH QA TRAP! Pink neutral red dye from MacConkey mimics a false-positive oxidase reaction, lactose acid inhibits cytochrome oxidase, and nichrome wire auto-oxidizes the reagent! Re-pick from 5% Sheep Blood Agar.",
            },
          ],
        },
        "lf-branch": {
          id: "lf-branch",
          prompt:
            "Your Oxidase(−) Pink Lactose Fermenter (TSI A/A + gas) is tested with Spot Indole (from SBA), IMViC, Motility, ODC, and Christensen Urease. Which profile do you observe?",
          analogyHint:
            "Compare E. coli (++−−) against the mirror-image VP+ Klebsiella/Enterobacter (−−++) crowd!",
          options: [
            {
              label:
                "Flat dry pink MAC colonies (precipitated bile halo), Spot Indole(+) blue-green (DMACA from BAP), IMViC ++−−, Motile, Urease(−), MUG(+).",
              nextId: "terminal-ecoli",
              isBestPractice: true,
              feedback:
                "Unmistakable Escherichia coli! Remember 1 colony on a 0.001 mL urine loop = 1 × 10⁶ CFU/L.",
            },
            {
              label:
                "IMViC −−++ (VP+, Citrate+): either LARGE MUCOID non-motile, ODC(−), slow urease(+) [note K. oxytoca is Indole+!] OR MOTILE, ODC(+), urease(−) [inducible AmpC risk!].",
              nextId: "terminal-kleb-ent",
              isBestPractice: true,
              feedback:
                "VP-positive Klebsielleae group! Motility + ODC instantly splits non-motile Klebsiella from motile Enterobacter (and DNase+ Serratia).",
            },
          ],
        },
        "nlf-branch": {
          id: "nlf-branch",
          prompt:
            "Your Oxidase(−) Colourless Non-Lactose Fermenter is inoculated to TSI (18–24 h), LIA, Phenylalanine Deaminase (PAD), and Christensen Urease. Which key bench pattern appears?",
          analogyHint:
            "Use the Purple Lysine Elevator (LIA): R/A = PPM tribe, K/K + H₂S = Salmonella, K/A + H₂S = Citrobacter, K/A no gas/no H₂S = suspect Shigella!",
          options: [
            {
              label:
                "LIA R/A (burgundy-red slant / yellow butt), PAD(+) dark green with 10% FeCl₃, rapid Urease(+) within 1–6 h (often swarming on SBA with burnt-chocolate odor).",
              nextId: "terminal-ppm",
              isBestPractice: true,
              feedback:
                "PPM Tribe confirmed (Proteus, Providencia, Morganella)! Use H₂S, Indole, Citrate, and ODC to speciate.",
            },
            {
              label:
                "TSI K/A + H₂S (black butt), PAD(−), Urease(−) → Inspect LIA and ONPG to distinguish Salmonella from Citrobacter freundii!",
              nextId: "h2s-lia-split",
              isBestPractice: true,
              feedback:
                "Critical stool/extraintestinal fork! LIA (LDC) and ONPG separate Salmonella from Citrobacter freundii cleanly.",
            },
            {
              label:
                "TSI K/A with NO gas and NO H₂S, LIA K/A (LDC−), PAD(−), Urease(−), NON-motile at 35°C (and MALDI-TOF flags 'Escherichia coli / Shigella spp.').",
              nextId: "shigella-verify",
              isBestPractice: true,
              feedback:
                "Classic Shigella suspicion AND the #1 2026 MALDI-TOF pitfall! Verify carefully before releasing.",
            },
          ],
        },
        "h2s-lia-split": {
          id: "h2s-lia-split",
          prompt:
            "Both Salmonella and Citrobacter freundii can be PAD(−), Urease(−), and TSI K/A + H₂S. Check your LIA tube and ONPG test:",
          analogyHint:
            "Salmonella rides the Purple Lysine Elevator back UP (K/K) and is ONPG(−); Citrobacter stays yellow in the basement (K/A) and is ONPG(+)!",
          options: [
            {
              label:
                "LIA K/K + H₂S (purple slant / purple butt with blackening) and ONPG(−) → Presumptive Salmonella species (confirm with O/Vi serogrouping!).",
              nextId: "terminal-salmonella",
              isBestPractice: true,
              feedback:
                "Confirmed biochemical profile for Salmonella! Proceed to polyvalent/monovalent O & Vi slide agglutination (boil 15 min if Vi masks Group D).",
            },
            {
              label:
                "LIA K/A + H₂S (purple slant / yellow butt with blackening) and ONPG(+) (late lactose fermenter) → Citrobacter freundii (non-pathogen in stool; inducible AmpC in extraintestinal sites!).",
              nextId: "terminal-kleb-ent",
              isBestPractice: true,
              feedback:
                "Excellent differentiation! LIA K/A + ONPG(+) rules out Salmonella and identifies Citrobacter freundii (watch for inducible AmpC in urine/blood!).",
            },
          ],
        },
        "shigella-verify": {
          id: "shigella-verify",
          prompt:
            "A stool isolate (MAC colourless, TSI K/A, NO gas, NO H₂S, LIA K/A, non-motile, urease−) is spotted on MALDI-TOF MS, which prints 'Escherichia coli (score 2.34) — cannot rule out Shigella spp.' What is your REQUIRED Canadian bench action?",
          analogyHint:
            "E. coli and Shigella are >98% genetically identical—MALDI-TOF CANNOT separate them safely!",
          options: [
            {
              label:
                "Perform targeted biochemical verification (lactose/ONPG, motility, gas, LDC, ODC—noting S. sonnei is ONPG+/ODC+) AND slide agglutination with Shigella O-grouping antisera A–D (starting with Group D S. sonnei; boil 15 min if non-reactive) from non-sugar agar + saline control.",
              nextId: "terminal-shigella",
              isBestPractice: true,
              feedback:
                "100% compliant 2026 Canadian bench protocol! Biochemicals + O-serogrouping are mandatory to confirm Shigella over inactive/non-motile E. coli.",
            },
            {
              label:
                "Trust the high 2.34 MALDI-TOF score, report 'Normal enteric flora (E. coli)', and discard the plates.",
              nextId: "shigella-verify",
              isBestPractice: false,
              feedback:
                "CRITICAL DIAGNOSTIC MISS! MALDI-TOF MS cannot reliably differentiate E. coli from Shigella species—never report normal E. coli on an NLF, non-motile, anaerogenic, LDC(−) stool isolate without biochemical + serologic rule-out!",
            },
          ],
        },
        "terminal-nonfermenter": {
          id: "terminal-nonfermenter",
          prompt: "Non-Enterobacterales triage complete.",
          isTerminal: true,
          outcomeTitle:
            "Oxidase-Positive Non-Fermenter (Not Order Enterobacterales)",
          outcomeAction:
            "Exit the Enterobacterales algorithm (recall: all typical Enterobacterales are Oxidase−, glucose fermenters, and nitrate→nitrite+, with Plesiomonas shigelloides being the rare Oxidase+ glucose-fermenting exception). Proceed to non-fermenter identification (e.g., Pseudomonas aeruginosa: grape-like odor, pyocyanin blue-green pigment, 42°C growth, O/F oxidative open-tube yellow only) or curved oxidase+ enteric workup (Aeromonas, Vibrio, Campylobacter).",
          canadaRule:
            "Michener MI905 Module 6 Unit 2 (p. 6) & Unit 3 (pp. 8–9, 19–20); CAMLPR PT-5, PT-6.",
        },
        "terminal-ecoli": {
          id: "terminal-ecoli",
          prompt: "Escherichia coli rapid identification workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "Escherichia coli (LF, IMViC ++−−, Spot Indole+ from BAP, MUG+)",
          outcomeAction:
            "For routine extraintestinal sites (e.g., clean-catch urine plated with 0.001 mL calibrated loop where ≥100 colonies = ≥1 × 10⁸ CFU/L), typical flat dry pink MAC colonies + Spot Indole(+) [DMACA green from SBA] + MUG(+) provide rapid presumptive ID; run CLSI AST (watch for ESBL/CPE!). Note: if isolated from bloody diarrhea, screen on SMAC—STEC E. coli O157:H7 is sorbitol(−) AND MUG(−)!",
          canadaRule:
            "Michener MI905 Module 6 Unit 2 (pp. 12, 15) & Canadian Biochemical SOP (Spot Indole); CAMLPR PT-6, EI-1.",
        },
        "terminal-kleb-ent": {
          id: "terminal-kleb-ent",
          prompt: "VP-positive / Opportunistic LF & Citrobacter workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "Klebsiella vs. Enterobacter vs. Serratia vs. Citrobacter freundii",
          outcomeAction:
            "Separate the VP(+) KES triad definitively: Klebsiella pneumoniae (mucoid, NON-motile, ODC−, slow urease ≥24 h, Indole−; K. oxytoca = Indole+); Enterobacter cloacae & Klebsiella aerogenes [formerly E. aerogenes] (MOTILE, ODC+, urease−, inducible AmpC!); Serratia marcescens (DNase+ [clear HCl / pink toluidine blue], gelatinase+, NLF/sucrose+, brick-red pigment trap!). For Citrobacter freundii (TSI K/A or A/A + H₂S, LIA K/A, ONPG+, Indole− vs. C. koseri Indole+), rule out Salmonella in stool and flag inducible AmpC risk in sterile/urine isolates!",
          canadaRule:
            "Michener MI905 Module 6 Unit 1 (pp. 18–19) & Unit 2 (pp. 10–12); 2026 CLSI Taxonomy (Klebsiella aerogenes); CAMLPR PT-6, EI-5.",
        },
        "terminal-ppm": {
          id: "terminal-ppm",
          prompt: "PPM tribe differentiation complete.",
          isTerminal: true,
          outcomeTitle:
            "PPM Tribe (LIA R/A, PAD+): Proteus vs. Morganella vs. Providencia",
          outcomeAction:
            "All three genera belong to family Morganellaceae (Order Enterobacterales) and are uniquely PAD(+) [green with 10% FeCl₃] and LIA R/A (lysine deaminase+). Separate cleanly: Proteus = H₂S(+) & swarming on SBA (P. mirabilis = Indole−, ODC+ [90% of UTIs, struvite stones via rapid 1–6 h urease]; P. vulgaris = Indole+, ODC−, sucrose+ TSI A/A H₂S). Both Morganella and Providencia are H₂S(−) and non-swarming: Morganella morganii = Citrate(−), ODC(+), Urease(+); Providencia stuartii/rettgeri = Citrate(+), ODC(−). Note: PPM are normal stool flora—do NOT work up further from routine stool screens!",
          canadaRule:
            "Michener MI905 Module 6 Unit 1 (p. 20) & Unit 2 (p. 10, Appendix B); CAMLPR PT-6, EI-1, EI-5 (note swarming AST caution!).",
        },
        "terminal-salmonella": {
          id: "terminal-salmonella",
          prompt: "Presumptive Salmonella biochemical & serologic workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "Presumptive Salmonella enterica (TSI K/A + H₂S, LIA K/K + H₂S, ONPG−)",
          outcomeAction:
            "Perform slide agglutination from non-sugar agar (SBA) with polyvalent O + Vi antisera and a saline autoagglutination control, then specific O-group antisera (A, B, C1, C2, D, E). If biochemicals match S. Typhi (K/A, NO gas, trace H₂S, Citrate−) and Vi(+) blocks Group D O-agglutination, BOIL suspension 15 min, cool, and retest Group D! Report immediately to clinician (perform AST on invasive/typhoidal isolates: ampicillin, fluoroquinolone, TMP-SMX, 3GC; avoid routine AST on uncomplicated gastroenteritis) and notify Canadian Public Health + submit isolate to provincial PHL for full H-antigen serotyping & PulseNet WGS!",
          canadaRule:
            "Michener MI905 Module 6 Unit 1 (pp. 22–24) & PHAC Nationally Notifiable Diseases; CAMLPR PT-6, RC-5, RC-7.",
        },
        "terminal-shigella": {
          id: "terminal-shigella",
          prompt: "Shigella biochemical + serologic confirmation complete.",
          isTerminal: true,
          outcomeTitle:
            "Confirmed Shigella Species (Group A–D) — Perform AST & Notify Public Health",
          outcomeAction:
            "Report species ONLY when biochemical pattern (NLF, TSI K/A, no gas, no H₂S, LIA K/A, non-motile, urease−, citrate−; S. sonnei ONPG+/ODC+) AND O-serogrouping agree: Group A = S. dysenteriae (Shiga toxin/HUS risk!), B = S. flexneri, C = S. boydii, D = S. sonnei. If non-reactive, boil 15 min to remove blocking envelope antigens and retest. Unlike uncomplicated Salmonella, ALL Shigella isolates require AST (ampicillin, fluoroquinolone, TMP-SMX, azithromycin/ceftriaxone per modern resistance trends) AND mandatory Canadian Public Health reporting + provincial PHL referral!",
          canadaRule:
            "Michener MI905 Module 6 Unit 1 (pp. 22–24) & Unit 2 (pp. 15–16); Canadian MALDI-TOF Verification Standard; CAMLPR EI-6, RC-5, RC-7.",
        },
      },
    },
    {
      id: "mb5-tree-2",
      title:
        "Stool Pathogen Buffet & MDR Resistance (ESBL / AmpC / CPE mCIM-eCIM) Escalation Tree",
      subtitle:
        "Integrated Canadian bench algorithm covering XLD/HE/SMAC/CIN stool screening, Vi boiling, STEC HUS stewardship, ESBL/AmpC differentiation, and CLSI M100 mCIM/eCIM CPE escalation.",
      dacumCodes: ["SC-4", "PT-10", "EI-5", "RC-3", "RC-5", "RC-7"],
      startNodeId: "start",
      nodes: {
        start: {
          id: "start",
          prompt:
            "Select the clinical bench challenge you are escalating on the Canadian Microbiology bench today:",
          analogyHint:
            "Choose either the Stool Pathogen Media Buffet (XLD/HE/SMAC/CIN) OR the Three-Tier Beta-Lactamase Shield (ESBL/AmpC/CPE)!",
          options: [
            {
              label:
                "Stool Culture Bench: Acute diarrhea / bloody colitis specimen (plated within 2 h or transported in Cary-Blair) inoculated onto XLD, HE, SMAC, and CIN (25°C).",
              nextId: "stool-media",
              isBestPractice: true,
              feedback:
                "Remember Cary-Blair preserves enteric pathogens if processing exceeds 2 hours—NEVER use formalin/PVA fixatives for bacterial stool culture!",
            },
            {
              label:
                "Antimicrobial Susceptibility Bench: Hospital urine or blood Enterobacterales isolate showing reduced susceptibility to 3rd-generation cephalosporins or carbapenems.",
              nextId: "mdr-triage",
              isBestPractice: true,
              feedback:
                "Activate the Three-Tier Beta-Lactamase Shield! Separate ESBL, AmpC, and CPE accurately using CLSI M100 rules.",
            },
          ],
        },
        "stool-media": {
          id: "stool-media",
          prompt:
            "Examine your selective/differential stool culture plates at 24–48 hours. Which pathogen pattern do you isolate?",
          analogyHint:
            "Match each colour-coded buffet tray: XLD/HE black-eyed vs. SMAC ghost-clear vs. CIN 25°C bull's-eye!",
          options: [
            {
              label:
                "XLD red colonies w/ black centres & HE blue-green w/ black centres (Salmonella—if S. Typhi Vi blocks Group D O-antiserum, BOIL 15 min!) OR XLD red/clear & HE blue-green without black (Shigella O-groups A–D).",
              nextId: "terminal-salm-shig",
              isBestPractice: true,
              feedback:
                "Classic Salmonella/Shigella stool screen! Always rule out PAD+/urease+ Proteus first and confirm biochemically before serotyping.",
            },
            {
              label:
                "SMAC colourless (sorbitol-negative) colonies from a child with afebrile bloody diarrhea; biochemically confirmed E. coli (Indole+, MUG−), O157 latex positive.",
              nextId: "terminal-stec",
              isBestPractice: true,
              feedback:
                "Presumptive STEC E. coli O157:H7! Urgent clinician alert (avoid antibiotics → HUS risk!) + provincial PHL referral & mandatory Canadian Public Health reporting.",
            },
            {
              label:
                "CIN agar (incubated at 25°C) yields deep red 'bull's-eye' colonies with clear translucent borders; Urease(+), motile at 22–25°C ONLY (non-motile at 35°C), from RLQ pseudo-appendicitis.",
              nextId: "terminal-yersinia",
              isBestPractice: true,
              feedback:
                "Textbook Yersinia enterocolitica! Temperature-dependent 25°C motility + CIN bull's-eye nails the identification.",
            },
            {
              label:
                "Report 'Confirmed E. coli O157:H7' directly from a colourless SMAC colony + O157 latex WITHOUT biochemical E. coli ID, and recommend immediate empiric ciprofloxacin.",
              nextId: "stool-media",
              isBestPractice: false,
              feedback:
                "DOUBLE EXAM TRAP! Other enteric rods (e.g., E. hermannii, Citrobacter) cross-react with O157 latex—ALWAYS confirm biochemically as E. coli first! AND antibiotics are CONTRAINDICATED in uncomplicated STEC because they increase Shiga toxin release and HUS risk!",
            },
          ],
        },
        "mdr-triage": {
          id: "mdr-triage",
          prompt:
            "Inspect the Mueller-Hinton AST profile of your resistant Enterobacterales isolate (ceftriaxone/ceftazidime, cefoxitin, clavulanate synergy, and meropenem/ertapenem):",
          analogyHint:
            "Check carbapenems FIRST! If carbapenem-S, compare Cefoxitin + Clavulanate (ESBL vs. AmpC); if carbapenem-NS, run CLSI mCIM + eCIM!",
          options: [
            {
              label:
                "Carbapenem-SUSCEPTIBLE, CEFOXITIN-SUSCEPTIBLE; ceftazidime/clavulanate or cefotaxime/clavulanate disk zone increases by ≥5 mm over cephalosporin alone (e.g., E. coli or K. pneumoniae).",
              nextId: "terminal-esbl",
              isBestPractice: true,
              feedback:
                "Clavulanate Keyhole unlocked! Confirmed Class A ESBL (CTX-M/TEM/SHV).",
            },
            {
              label:
                "Carbapenem-SUSCEPTIBLE, CEFOXITIN-RESISTANT, clavulanate disk increase <5 mm, CEFEPIME-SUSCEPTIBLE (e.g., Enterobacter cloacae, Citrobacter freundii, Klebsiella aerogenes, Serratia, Morganella).",
              nextId: "terminal-ampc",
              isBestPractice: true,
              feedback:
                "Inducible/Derepressed Class C AmpC Trapdoor identified! Cefoxitin-R + no clavulanate inhibition cleanly separates AmpC from ESBL.",
            },
            {
              label:
                "Elevated ertapenem or meropenem MIC (or reduced carbapenem disk zone) → Proceed immediately to CLSI M100 mCIM + eCIM phenotypic carbapenemase testing!",
              nextId: "cpe-mcim",
              isBestPractice: true,
              feedback:
                "Correct 2026 CLSI escalation! Run paired mCIM (TSB) and eCIM (TSB + 5 mM EDTA) to detect and classify CPE.",
            },
            {
              label:
                "Perform the Modified Hodge Test (MHT) on a cloverleaf Mueller-Hinton plate to confirm carbapenemase production.",
              nextId: "mdr-triage",
              isBestPractice: false,
              feedback:
                "OBSOLETE METHOD TRAP! CLSI M100 retired the Modified Hodge Test due to high false-positive rates with AmpC/porin loss and poor sensitivity for NDM metallo-β-lactamases—select mCIM + eCIM instead!",
            },
          ],
        },
        "cpe-mcim": {
          id: "cpe-mcim",
          prompt:
            "After 4 h incubation of 10 µg meropenem disks in TSB (mCIM) and TSB + 5 mM EDTA (eCIM) followed by 18–24 h on an E. coli ATCC 25922 lawn, read your zone diameters:",
          analogyHint:
            "mCIM 6–15 mm = Carbapenemase POSITIVE! Then check eCIM: ≥5 mm jump = Zinc Metallo (NDM/VIM/IMP); ≤4 mm = Serine (KPC/OXA-48)!",
          options: [
            {
              label:
                "mCIM = 6 mm (POSITIVE carbapenemase) AND eCIM = 21 mm (zone increases by ≥5 mm when EDTA chelates zinc!).",
              nextId: "terminal-cpe-mbl",
              isBestPractice: true,
              feedback:
                "Zinc-Locked Carbapenem Vault opened by EDTA = Metallo-β-Lactamase (MBL) CPE (NDM, VIM, or IMP)!",
            },
            {
              label:
                "mCIM = 6 mm (POSITIVE carbapenemase) AND eCIM = 8 mm (zone increase ≤4 mm; EDTA has no inhibitory effect).",
              nextId: "terminal-cpe-serine",
              isBestPractice: true,
              feedback:
                "EDTA did not restore meropenem = Serine Carbapenemase CPE (KPC or OXA-48-like)!",
            },
            {
              label:
                "mCIM = 23 mm (NEGATIVE, ≥19 mm) AND eCIM = 24 mm → Report 'Serine Carbapenemase Positive' because eCIM increased by ≤4 mm.",
              nextId: "cpe-mcim",
              isBestPractice: false,
              feedback:
                "CLSI M100 INTERPRETATION TRAP! NEVER interpret eCIM when mCIM is negative (≥19 mm)! A negative mCIM means NO carbapenemase was detected (carbapenem resistance is likely ESBL/AmpC + porin loss). Re-select a valid mCIM-positive interpretation!",
            },
          ],
        },
        "terminal-salm-shig": {
          id: "terminal-salm-shig",
          prompt: "Salmonella / Shigella stool escalation complete.",
          isTerminal: true,
          outcomeTitle:
            "Salmonella / Shigella Confirmed — Vi Boiling (15 min), Targeted AST & Public Health Alert",
          outcomeAction:
            "For Salmonella (TSI K/A + H₂S, LIA K/K, ONPG−): screen polyvalent O + Vi from SBA + saline control; if Vi(+) blocks Group D O-agglutination (S. Typhi), BOIL suspension 15 min, cool, and retest Group D! Perform AST on invasive/typhoidal Salmonella (not uncomplicated gastroenteritis). For Shigella (TSI K/A no gas/no H₂S, LIA K/A, non-motile): confirm biochemically (never rely on MALDI-TOF alone!) + O-groups A–D and perform AST on ALL isolates. Notify Canadian Public Health & forward isolates for PulseNet Canada WGS!",
          canadaRule:
            "Michener MI905 Module 6 Unit 1 (pp. 22–24) & PHAC Nationally Notifiable Diseases / PulseNet Canada; CAMLPR RC-5, RC-7.",
        },
        "terminal-stec": {
          id: "terminal-stec",
          prompt: "STEC E. coli O157:H7 public health workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "Presumptive STEC E. coli O157:H7 — Urgent Alert, NO Routine Antibiotics (HUS!) & PHL Referral",
          outcomeAction:
            "Telephone the clinician urgently with presumptive E. coli O157 results and notify provincial Public Health immediately (nationally notifiable!). Forward the isolate to the provincial PHL for H7 flagellar confirmation, stx1/stx2 PCR, and PulseNet Canada WGS outbreak linkage. Remind clinical stewardship teams that routine antimicrobial therapy is NOT recommended for uncomplicated STEC enteritis because it increases Shiga toxin release and progression to Hemolytic Uremic Syndrome (~6% risk). Pair SMAC with Shiga toxin EIA or GI PCR so sorbitol-positive non-O157 STEC is never missed!",
          canadaRule:
            "Michener MI905 Module 6 Unit 1 (pp. 12–13, 22–24) & PHAC STEC/PulseNet Canada Guidelines; CAMLPR RC-3, RC-7.",
        },
        "terminal-yersinia": {
          id: "terminal-yersinia",
          prompt: "Yersinia enterocolitica identification workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "Yersinia enterocolitica — CIN Bull's-Eye (25°C), Motile at 25°C ONLY & Cold-Growth Alert",
          outcomeAction:
            "Confirm Y. enterocolitica via CIN bull's-eye morphology (incubated at 25°C), Urease(+), TSI A/A (sucrose+, no gas, no H₂S), ONPG(+), ODC(+), and temperature-dependent motility (MOTILE at 22–25°C, NON-motile at 35°C!). Correlate with clinical mesenteric lymphadenitis (pseudo-appendicular RLQ pain after undercooked pork/raw milk). Uncomplicated enteritis is usually self-limited (doxycycline or TMP-SMX for complicated/immunocompromised cases). Remember its psychrotrophic 4°C growth also makes it a classic cause of fatal cold-stored RBC transfusion-associated sepsis!",
          canadaRule:
            "Michener MI905 Module 6 Unit 1 (pp. 10, 14, 16, 24) & Unit 2 (p. 12); CAMLPR PT-10, EI-1, RC-3.",
        },
        "terminal-esbl": {
          id: "terminal-esbl",
          prompt: "ESBL confirmation and reporting workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "Confirmed ESBL-Producing Enterobacterales (Class A: Cefoxitin-S, ≥5 mm Clavulanate)",
          outcomeAction:
            "Document CLSI M100 ESBL confirmation (≥5 mm zone increase with ceftazidime 30/10 µg or cefotaxime 30/10 µg + clavulanate; cefoxitin-S). Apply CLSI M100 / institutional clinical breakpoints and stewardship comments: carbapenems (e.g., meropenem, ertapenem) remain the gold-standard therapy for severe invasive ESBL bacteremia/sepsis, while nitrofurantoin or fosfomycin may treat uncomplicated lower ESBL cystitis. Apply institutional IPC precautions per local Canadian hospital policy.",
          canadaRule:
            "Michener MI905 Module 6 Unit 1 (pp. 24–26) & CLSI M100 ESBL Guidance; CAMLPR EI-5, RC-3.",
        },
        "terminal-ampc": {
          id: "terminal-ampc",
          prompt: "AmpC beta-lactamase stewardship workflow complete.",
          isTerminal: true,
          outcomeTitle:
            "Inducible / Derepressed AmpC β-Lactamase (Class C: Cefoxitin-R, Clavulanate-Neg, Cefepime-S)",
          outcomeAction:
            "Recognize the classic AmpC signature: cefoxitin-RESISTANT, <5 mm clavulanate zone change, and cefepime/carbapenem susceptible. For high-risk inducible chromosomal AmpC species (Enterobacter cloacae complex, Citrobacter freundii, Klebsiella aerogenes), append an antimicrobial stewardship warning: even if initial 3rd-generation cephalosporin (ceftriaxone/ceftazidime) MICs test susceptible, therapy can select stably derepressed AmpC-hyperproducing mutants causing clinical relapse—cefepime or carbapenems are preferred for serious invasive infections!",
          canadaRule:
            "Michener MI905 Module 6 Unit 1 (pp. 24–25) & IDSA/CLSI M100 AmpC Guidance; CAMLPR EI-5, RC-3.",
        },
        "terminal-cpe-mbl": {
          id: "terminal-cpe-mbl",
          prompt: "Metallo-beta-lactamase CPE emergency escalation complete.",
          isTerminal: true,
          outcomeTitle:
            "CPE EMERGENCY — Metallo-β-Lactamase (mCIM+, eCIM+ ≥5 mm: NDM / VIM / IMP)",
          outcomeAction:
            "IMMEDIATELY telephone the clinician and hospital Infection Prevention & Control (IPC) for strict Contact Precautions, private room isolation, and unit contact screening! Confirm the specific MBL gene (blaNDM, blaVIM, blaIMP) via rapid lateral-flow assay (e.g., NG-Test CARBA 5) or multiplex PCR and submit the isolate to the provincial PHL / NML Winnipeg (mandatory provincial Public Health & CNISP reporting!). Alert ID/pharmacy: MBLs hydrolyze ceftazidime-avibactam alone yet SPARE aztreonam (guiding combination ceftazidime-avibactam + aztreonam or cefiderocol therapy).",
          canadaRule:
            "CLSI M100 (mCIM/eCIM Table 3C), PHAC CNISP & Mandatory Provincial CPE Reporting; CAMLPR EI-5, RC-3, RC-5, RC-7.",
        },
        "terminal-cpe-serine": {
          id: "terminal-cpe-serine",
          prompt: "Serine carbapenemase CPE emergency escalation complete.",
          isTerminal: true,
          outcomeTitle:
            "CPE EMERGENCY — Serine Carbapenemase (mCIM+, eCIM− ≤4 mm: KPC / OXA-48-like)",
          outcomeAction:
            "IMMEDIATELY notify the clinician and hospital Infection Prevention & Control (IPC) for strict Contact Precautions and contact screening, and report to provincial Public Health / CNISP per mandatory Canadian protocols! Forward isolate for molecular/immunochromatographic confirmation differentiating Class A KPC (inhibited by avibactam/vaborbactam → ceftazidime-avibactam or meropenem-vaborbactam) from Class D OXA-48-like (often subtle meropenem MIC elevation, inhibited by avibactam but NOT vaborbactam, high-level temocillin resistant).",
          canadaRule:
            "CLSI M100 (mCIM/eCIM Table 3C), PHAC CNISP & Mandatory Provincial CPE Reporting; CAMLPR EI-5, RC-3, RC-5, RC-7.",
        },
      },
    },
  ],
  cheatSheet: [
    {
      category: "Order Enterobacterales Passport & Urine SI Loop Quantitation",
      rule: "All typical Enterobacterales: Gram-negative straight rods, Oxidase(−), Glucose fermenters, Nitrate → Nitrite(+), grow on MacConkey agar (bile salts + crystal violet select GNRs; lactose + neutral red: pink LF vs. colourless NLF). Urine quantitative plating with 0.001 mL (1 µL) calibrated loop: multiply colony count × 10⁶ for CFU/L (e.g., 100 colonies = 1.0 × 10⁸ CFU/L). Refrigerate urine at 4°C if plating delayed >2 h!",
      siValue:
        "0.001 mL (1 µL) Loop: 1 col = 1 × 10⁶ CFU/L | 100 col = 1 × 10⁸ CFU/L",
      examTrap:
        "NEVER run oxidase from MacConkey pink colonies or with nichrome wire (false positive/negative!). 2026 Taxonomy: Enterobacter aerogenes → Klebsiella aerogenes; Plesiomonas shigelloides = rare Oxidase(+) Enterobacterales!",
      is2026Update: true,
    },
    {
      category: "TSI (Triple Sugar Iron) 10:10:1 Ratios & Reversion SOP",
      rule: "Contains 1% lactose (10 g/L) : 1% sucrose (10 g/L) : 0.1% glucose (1 g/L), phenol red, Na₂S₂O₃ + FeSO₄ (black FeS H₂S), 3.7 cm slant / 2.5 cm butt. Stab to 0.5 cm from bottom + zigzag slant; LOOSEN CAP; read strictly 18–24 h at 35°C! A/A (± gas) = LF (E. coli, Kleb, Ent) or sucrose+ NLF (Serratia, Yersinia, P. vulgaris); K/A + H₂S + gas = non-typhoidal Salmonella, P. mirabilis, Citrobacter; K/A trace H₂S no gas = S. Typhi; K/A no gas/H₂S = Shigella; K/NC = non-fermenter.",
      siValue: "10 g/L Lac : 10 g/L Suc : 1 g/L Gluc | Read 18–24 h @ 35°C",
      examTrap:
        "Screwing the TSI cap tightly blocks O₂, stopping aerobic peptone reversion on the slant so a glucose-only pathogen (Shigella/Salmonella) gives a FALSE A/A reaction! Early read (<18 h) also gives false A/A!",
    },
    {
      category: "LIA (Lysine Iron Agar) & PAD-Positive PPM Tribe",
      rule: "Bromcresol purple indicator + 0.1% glucose + lysine + ferric ammonium citrate + Na₂S₂O₃ (double stab butt + streak slant). K/K (purple/purple) = Lysine decarboxylase (+) → Salmonella (K/K + H₂S!), E. coli, Klebsiella. K/A (purple/yellow) = LDC (−) → Shigella, Citrobacter freundii (K/A + H₂S!). R/A (burgundy-red slant / yellow butt) = Lysine deaminase (+) → ONLY PPM tribe (Proteus, Providencia, Morganella = all PAD+ green w/ 10% FeCl₃!).",
      siValue:
        "Salmonella = LIA K/K + H₂S (ONPG−) | Citrobacter = LIA K/A + H₂S (ONPG+)",
      examTrap:
        "Proteus mirabilis is swarming, rapid urease+ (1–6 h), H₂S+, INDOLE(−) vs. P. vulgaris INDOLE(+). Separate H₂S(−) Morganella (Citrate−, ODC+) from Providencia (Citrate+, ODC−)!",
    },
    {
      category: "IMViC, Spot Indole, ONPG & Moeller Decarboxylase QA",
      rule: "IMViC: E. coli = ++−− (Indole+, MR+ pH ≤4.2, VP−, Citrate−); Klebsiella/Enterobacter = −−++ (VP+ acetoin w/ α-naphthol + 40% KOH, Citrate+ blue; note K. oxytoca = Indole+!). Separate VP+ KES: Klebsiella (non-motile, ODC−, slow urease+), Enterobacter (motile, ODC+), Serratia (DNase+, gelatinase+, brick-red pigment trap!). ONPG detects β-galactosidase (yellow o-nitrophenol) in late LF lacking permease (S. sonnei, Citrobacter).",
      siValue: "MR Cutoff: pH ≤4.2 | VP Wait: 10 min w/ Aeration | ONPG: Yellow",
      examTrap:
        "Spot Indole (DMACA blue-green) MUST come from BAP/Chocolate agar—NEVER MacConkey! Moeller decarboxylases REQUIRE sterile mineral oil overlay (prevents aerobic false purple) + yellow glucose control tube!",
    },
    {
      category: "Stool Media Buffet: XLD, HE, SMAC (O157:H7) & CIN (Yersinia)",
      rule: "Fresh stool > rectal swab; process ≤2 h or transport in Cary-Blair (NEVER formalin!). XLD: Coliforms yellow, Shigella red/clear, Salmonella red w/ black centre. HE: Coliforms yellow-orange, Shigella blue-green, Salmonella blue-green w/ black centre. SMAC: normal E. coli pink (sorbitol+), STEC E. coli O157:H7 COLOURLESS (sorbitol−) & MUG(−). CIN @ 25°C: Yersinia enterocolitica red 'bull's-eye' w/ clear border, Urease(+), motile 22–25°C ONLY!",
      siValue: "Stool Delay >2 h → Cary-Blair | Yersinia CIN & Motility: 22–25°C",
      examTrap:
        "Confirm SMAC colourless colonies biochemically as E. coli BEFORE O157 latex! Antibiotics are CONTRAINDICATED in uncomplicated STEC (~6% HUS risk!), and SMAC misses sorbitol+ non-O157 STEC (use stx EIA/PCR)!",
      is2026Update: true,
    },
    {
      category: "Enteric Serotyping, Boiling Vi Hat & MALDI-TOF E. coli/Shigella Trap",
      rule: "ALWAYS confirm Salmonella/Shigella biochemically BEFORE slide agglutination; use colonies from non-sugar agar (SBA) + saline autoagglutination control. Shigella O-serogroups: A = S. dysenteriae, B = S. flexneri, C = S. boydii, D = S. sonnei (most common in Canada; ONPG+, ODC+). Salmonella Typhi: heat-labile Vi capsule blocks Group D O-antiserum → BOIL suspension 15 min, cool, retest → Group D O turns POSITIVE!",
      siValue: "Vi Capsule Removal: Boil 15 min | S. Typhi: Blood Wk 1, Stool Wk 2–3",
      examTrap:
        "2026 MALDI-TOF MS CANNOT reliably distinguish E. coli from Shigella species—ALWAYS confirm suspect stool isolates by lactose/motility/gas/LDC biochemicals + Shigella O-serogrouping!",
      is2026Update: true,
    },
    {
      category: "ESBL (Class A) vs. Inducible AmpC (Class C) β-Lactamases",
      rule: "ESBL (CTX-M, TEM, SHV; E. coli/K. pneumoniae): Hydrolyzes penicillins, 1st–3rd gen cephalosporins, aztreonam; CEFOXITIN-SUSCEPTIBLE; carbapenem-S; INHIBITED by clavulanate (CLSI confirmation: ≥5 mm zone gain on ceftazidime or cefotaxime 30/10 µg + clavulanate). AmpC (E. cloacae, C. freundii, K. aerogenes, Serratia, Morganella, Providencia): CEFOXITIN-RESISTANT; NOT inhibited by clavulanate (<5 mm); SPARES cefepime & carbapenems!",
      siValue:
        "ESBL Confirm: ≥5 mm Clavulanate Zone Increase | AmpC: Cefoxitin-R, <5 mm",
      examTrap:
        "Treating inducible chromosomal AmpC organisms (E. cloacae, C. freundii, K. aerogenes) with 3rd-gen cephalosporins selects stably derepressed mutants causing clinical relapse—use cefepime or carbapenems for invasive disease!",
    },
    {
      category: "CPE Detection (CLSI mCIM / eCIM) & Canadian IPC / Public Health",
      rule: "CLSI M100 mCIM (10 µg meropenem disk in TSB + isolate × 4 h → E. coli ATCC 25922 lawn): 6–15 mm (or pinpoint colonies in 16–18 mm) = Carbapenemase POSITIVE; ≥19 mm = Negative. Paired eCIM (TSB + 5 mM EDTA — interpret ONLY if mCIM+!): ≥5 mm increase over mCIM = Metallo-β-lactamase (NDM, VIM, IMP; spares aztreonam!); ≤4 mm = Serine carbapenemase (KPC, OXA-48-like). Immediately alert IPC (Contact Precautions + screening) & Provincial Public Health / CNISP!",
      siValue:
        "mCIM+: 6–15 mm | eCIM MBL+: ≥5 mm vs. mCIM (5 mM EDTA) | Serine: ≤4 mm",
      examTrap:
        "Modified Hodge Test (MHT) is OBSOLETE (retired by CLSI M100)! Never interpret eCIM when mCIM is negative (≥19 mm)—that indicates non-carbapenemase porin loss + ESBL/AmpC!",
      is2026Update: true,
    },
  ],
  questions: [
    {
      id: "mb5-q01",
      discipline: "microbiology",
      moduleId: "mb-5",
      dacumDomain: "PT",
      dacumCode: "PT-6",
      stem: "A Canadian hospital laboratory isolates an aerobic/facultative Gram-negative straight bacillus growing readily on MacConkey agar. Under modern 2026 CLSI M100 / Michener MI905 criteria, which core biochemical profile defines typical members of the Order Enterobacterales, AND which recent taxonomic update is TRUE?",
      options: [
        "Cytochrome oxidase-negative, glucose fermenter, reduces nitrate to nitrite; old Enterobacter aerogenes is renamed Klebsiella aerogenes, Proteus/Providencia/Morganella sit in family Morganellaceae, and Plesiomonas shigelloides is the rare oxidase-positive exception within the order",
        "Cytochrome oxidase-positive, strict glucose oxidizer (O/F open tube only), nitrate-negative; Proteus mirabilis is renamed Klebsiella mirabilis",
        "Cytochrome oxidase-negative, non-fermenter of glucose (TSI K/NC), reduces nitrate beyond nitrite to nitrogen gas; Shigella sonnei is reclassified into Pseudomonas",
        "Catalase-negative, cytochrome oxidase-positive, fails to grow on MacConkey agar; Klebsiella pneumoniae is renamed Enterobacter pneumoniae",
      ],
      correctIndex: 0,
      analogyRationale:
        "Order Enterobacterales Front-Door Passport! Every typical member passes four tests: Gram-negative straight rod, cytochrome oxidase-NEGATIVE (tested from blood/non-sugar agar!), glucose fermenter (O/F both tubes yellow), and nitrate-to-nitrite reduction (nitrate+), growing well on MacConkey agar. Under modern 2026 CLSI taxonomy, the classic family was elevated to Order Enterobacterales, splitting Morganellaceae (Proteus, Providencia, Morganella) and Yersiniaceae (Yersinia, Serratia), renaming Enterobacter aerogenes → Klebsiella aerogenes, and admitting oxidase-positive Plesiomonas shigelloides!",
      distractorNotes: [
        "Oxidase-positive strict glucose oxidizers describe non-fermenters like Pseudomonas aeruginosa, not typical Enterobacterales, and P. mirabilis was never renamed Klebsiella mirabilis.",
        "Enterobacterales always ferment glucose (never TSI K/NC) and reduce nitrate only to nitrite (not completely to N₂ gas, which is characteristic of Pseudomonas aeruginosa).",
        "Enterobacterales are catalase-positive (except rare S. dysenteriae type 1), oxidase-negative, and grow readily on MacConkey agar.",
      ],
      sourceCitation:
        "Michener MI905 Module 6 Unit 1 (p. 6) & Unit 2 (p. 6); CLSI M100 Order Enterobacterales Taxonomy; CAMLPR PT-6.",
      is2026Update: true,
      canadaUpdateNote:
        "2026 Canadian labs and CLSI M100 report Order Enterobacterales taxonomy, including Klebsiella aerogenes (formerly Enterobacter aerogenes) and oxidase-positive Plesiomonas shigelloides.",
      difficulty: "foundational",
    },
    {
      id: "mb5-q02",
      discipline: "microbiology",
      moduleId: "mb-5",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "A clean-catch midstream urine specimen arrives at a Canadian laboratory 45 minutes after collection and is plated onto 5% Sheep Blood Agar and MacConkey Agar using a calibrated 0.001 mL (1 µL) loop. At 24 hours, 120 uniform, flat, dry, bright-pink lactose-fermenting colonies with a precipitated bile halo grow on MacConkey agar. A technologist performs a rapid Spot Indole test (DMACA) from a blood agar colony (turns blue-green in 20 seconds) and MUG fluorescence is positive. What is the correct Canadian SI quantitative count, probable organism, and specimen stability rule?",
      options: [
        "1.2 × 10⁶ CFU/L; Klebsiella pneumoniae; hold delayed urine specimens at 35°C if plating takes longer than 2 hours",
        "1.2 × 10⁸ CFU/L; Escherichia coli (note Spot Indole MUST be performed from blood/chocolate agar, never MacConkey!); refrigerate urine at 4°C if plating will be delayed beyond 2 hours",
        "1.2 × 10⁷ CFU/L; Enterobacter cloacae; perform Spot Indole directly from the pink MacConkey colony to maximize tryptophan availability",
        "1.2 × 10⁹ CFU/L; Proteus mirabilis; freeze unpreserved urine at −20°C if transport exceeds 2 hours",
      ],
      correctIndex: 1,
      analogyRationale:
        "Canadian SI Urine Quantitation + E. coli Rapid Bench ID! A 0.001 mL (1 µL) calibrated loop multiplies each colony by 1,000 for CFU/mL and by 1,000,000 (1 × 10⁶) for Canadian SI CFU/L: 120 colonies × 10⁶ = 1.2 × 10⁸ CFU/L (clearly ≥10⁸ CFU/L, clinically significant bacteriuria!). Flat dry pink LF colonies + Spot Indole(+) [blue-green DMACA from blood agar ONLY—MacConkey causes dye carryover and lacks tryptophan!] + MUG(+) rapidly identify Escherichia coli! Per MI905, urine delayed >2 h MUST be refrigerated at 4°C (or collected in boric acid preservative) to prevent bacterial overgrowth!",
      distractorNotes: [
        "1.2 × 10⁶ CFU/L is off by 100-fold (120 × 10⁶ = 1.2 × 10⁸ CFU/L), K. pneumoniae is mucoid and Indole(−), and holding urine at 35°C causes massive false-high overgrowth!",
        "1.2 × 10⁷ CFU/L is off by 10-fold, E. cloacae is Indole(−), and Spot Indole must NEVER be performed from MacConkey agar.",
        "1.2 × 10⁹ CFU/L is off by 10-fold, P. mirabilis is NLF and Indole(−), and freezing kills vegetative bacteria.",
      ],
      sourceCitation:
        "Michener MI905 Module 6 Unit 1 (p. 14) & Unit 2 (p. 15); Microbiology SOP for Biochemical Tests (Spot Indole, pp. 116–118); CAMLPR SC-4, PT-6, EI-1.",
      difficulty: "applied",
    },
    {
      id: "mb5-q03",
      discipline: "microbiology",
      moduleId: "mb-5",
      dacumDomain: "PT",
      dacumCode: "PT-5",
      stem: "A student technologist inoculates a Triple Sugar Iron (TSI) agar slant (1% lactose, 1% sucrose, 0.1% glucose; phenol red) with a confirmed non-lactose-fermenting Shigella flexneri isolate, but accidentally screws the tube cap down tightly before incubating at 35°C for 20 hours. Which erroneous TSI reaction is most likely to occur, and WHY?",
      options: [
        "False K/NC (red slant / red butt) because tightly sealed caps prevent glucose fermentation in the anaerobic butt",
        "False K/A + H₂S (black butt) because anaerobic incubation induces sodium thiosulfate breakdown in Shigella",
        "False A/A (yellow slant / yellow butt) because excluding atmospheric oxygen blocks aerobic peptone degradation and alkaline reversion on the slant after the 0.1% glucose is exhausted",
        "No error occurs because TSI requires strictly anaerobic sealed conditions for all reactions",
      ],
      correctIndex: 2,
      analogyRationale:
        "The 3-Sugar Kitchen Pantry Reversion Rule! TSI has 10× more lactose/sucrose (1% each) than glucose (0.1%). Glucose-only fermenters like Shigella ferment the 0.1% glucose in a few hours, turning the whole tube yellow. Between 12 and 24 hours, in the presence of OXYGEN on the slant, the organism switches to aerobic peptone catabolism, producing alkaline amines that flip the slant back to red (K/A reversion)! A tight screw cap traps CO₂ and blocks O₂ from entering the tube—preventing reversion so Shigella falsely appears A/A (yellow/yellow)!",
      distractorNotes: [
        "Glucose fermentation is an anaerobic/facultative pathway—tight caps do not stop glucose acid production in the butt.",
        "Shigella species lack thiosulfate reductase and never produce H₂S blackening in TSI regardless of cap tightness.",
        "MI905 and Canadian Biochemical SOP explicitly state caps MUST be loosened during TSI incubation and tubes read strictly at 18–24 h!",
      ],
      sourceCitation:
        "Michener MI905 Module 6 Unit 3 (pp. 21–24); Microbiology SOP for Biochemical Tests (TSI, pp. 169–172); CAMLPR PT-5, EI-6.",
      difficulty: "applied",
    },
    {
      id: "mb5-q04",
      discipline: "microbiology",
      moduleId: "mb-5",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      stem: "A stool culture from a patient with acute diarrhea yields colourless colonies on MacConkey agar and red colonies with black centres on XLD. Screening tubes show Cytochrome Oxidase(−), TSI K/A + H₂S + gas, Phenylalanine Deaminase(−), and Christensen Urease(−). Which pair of biochemical results DEFINITIVELY differentiates Salmonella enterica from Citrobacter freundii?",
      options: [
        "Salmonella: LIA R/A (red slant/yellow butt) and ONPG(+); Citrobacter freundii: LIA K/K + H₂S and ONPG(−)",
        "Salmonella: LIA K/A + H₂S and Indole(+); Citrobacter freundii: LIA K/K + H₂S and Indole(−)",
        "Salmonella: VP(+) and DNase(+); Citrobacter freundii: VP(−) and PAD(+)",
        "Salmonella: LIA K/K + H₂S (purple slant / purple butt with blackening, LDC+) and ONPG(−); Citrobacter freundii: LIA K/A + H₂S (purple slant / yellow butt with blackening, LDC−) and ONPG(+)",
      ],
      correctIndex: 3,
      analogyRationale:
        "Purple Lysine Elevator (LIA) + ONPG! Both Salmonella and Citrobacter freundii are Oxidase(−), PAD(−), Urease(−), and produce TSI K/A + H₂S + gas—making C. freundii the classic false-alarm Salmonella mimic in stool! Two tests split them instantaneously: Salmonella is Lysine Decarboxylase POSITIVE (LIA K/K + H₂S, purple/purple) and ONPG NEGATIVE (0–2% positive), whereas Citrobacter freundii is Lysine Decarboxylase NEGATIVE (LIA K/A + H₂S, purple/yellow) and ONPG POSITIVE (~95%, late lactose fermenter)!",
      distractorNotes: [
        "LIA R/A (lysine deaminase+) is exclusive to Proteus, Providencia, and Morganella—never Salmonella—and Salmonella is ONPG(−).",
        "Reverses LIA reactions! Salmonella is LIA K/K (LDC+) and Indole(−); C. freundii is LIA K/A (LDC−).",
        "Neither Salmonella nor C. freundii is VP(+), DNase(+) [Serratia], or PAD(+) [PPM tribe].",
      ],
      sourceCitation:
        "Michener MI905 Module 6 Unit 1 (p. 18) & Unit 2 (pp. 11–12); CAMLPR PT-6, EI-1.",
      difficulty: "case",
    },
    {
      id: "mb5-q05",
      discipline: "microbiology",
      moduleId: "mb-5",
      dacumDomain: "PT",
      dacumCode: "PT-6",
      stem: "An elderly resident with an indwelling urinary catheter develops an alkaline urine (pH 8.5) with struvite crystals. Urine culture (0.001 mL loop) grows >1.0 × 10⁸ CFU/L of an Oxidase(−) Gram-negative rod that swarms in concentric waves across 5% Sheep Blood Agar, forms colourless colonies on MacConkey, gives LIA R/A (burgundy-red slant / yellow butt), turns dark green on Phenylalanine Deaminase (PAD) agar after adding 10% FeCl₃, turns Christensen Urea bright pink in 3 hours, produces H₂S on TSI, and is Spot Indole NEGATIVE. What is the organism, and how does it differ from Morganella and Providencia?",
      options: [
        "Proteus mirabilis (Indole−, ODC+, H₂S+, swarming; contrast P. vulgaris Indole+); Morganella morganii and Providencia species are also PAD(+)/LIA R/A but are H₂S(−) and non-swarming (Morganella = Citrate−/ODC+, Providencia = Citrate+/ODC−)",
        "Proteus vulgaris (Indole−, ODC+, swarming); Morganella and Providencia are PAD(−) and LIA K/K",
        "Providencia stuartii (H₂S+, swarming, Citrate−); Proteus mirabilis is always PAD(−) and Urease(−)",
        "Morganella morganii (H₂S+, swarming, Indole−); Proteus species never hydrolyze urea within 6 hours",
      ],
      correctIndex: 0,
      analogyRationale:
        "PPM Tribe Mastery (Family Morganellaceae)! LIA R/A (lysine deaminase+) + PAD(+) dark green with 10% FeCl₃ + rapid urease (1–6 h) instantly pinpoint Proteus, Providencia, or Morganella. Swarming + H₂S(+) confirms genus Proteus, and Spot Indole NEGATIVE (with ODC+) confirms Proteus mirabilis (the #1 cause of alkaline Proteus UTIs and struvite renal stones—P. vulgaris is Indole+ and sucrose+!). Morganella morganii and Providencia are H₂S(−) and non-swarming, separated cleanly by Citrate and Ornithine (Morganella: Citrate−, ODC+; Providencia: Citrate+, ODC−)!",
      distractorNotes: [
        "Proteus vulgaris is Indole POSITIVE and ODC(−), and both Morganella and Providencia ARE PAD(+) and LIA R/A.",
        "Providencia stuartii is H₂S(−), non-swarming, and Citrate(+), whereas P. mirabilis is strongly PAD(+) and rapid Urease(+).",
        "Morganella morganii is H₂S(−), non-swarming, and Indole(+), and Proteus species famously turn Christensen urea bright pink in 1–6 hours!",
      ],
      sourceCitation:
        "Michener MI905 Module 6 Unit 1 (p. 18) & Unit 2 (p. 10, Appendix B); Microbiology SOP for Biochemical Tests (Urease, pp. 173–174); CAMLPR PT-6, EI-1.",
      difficulty: "foundational",
    },
    {
      id: "mb5-q06",
      discipline: "microbiology",
      moduleId: "mb-5",
      dacumDomain: "EI",
      dacumCode: "EI-6",
      stem: "A technologist sets up Moeller Lysine and Ornithine Decarboxylase broths (containing 0.5% glucose, amino acid, and bromcresol purple indicator) alongside an amino-acid-free Moeller glucose control tube. After 24 hours at 35°C, the technologist realizes sterile mineral oil was NEVER layered over the broths, and ALL three tubes (Lysine, Ornithine, AND the glucose-only Control) appear turbid and PURPLE. What is the correct quality-assurance interpretation?",
      options: [
        "Report Lysine(+) and Ornithine(+) because turbid purple tubes always indicate vigorous amino acid decarboxylation",
        "The test is INVALID and MUST be repeated with sterile mineral oil overlay: omitting the oil permits aerobic peptone oxidation causing false-positive purple alkaline reversion, and a valid decarboxylase run requires the amino-acid-free glucose control tube to turn YELLOW first (proving organism viability and glucose fermentation)",
        "Report Lysine(−) and Ornithine(−) because bromcresol purple turns yellow when alkaline amines accumulate",
        "Add 5 drops of 10% ferric chloride to the control tube to convert the purple color to yellow",
      ],
      correctIndex: 1,
      analogyRationale:
        "Michener MI905 Unit 3 Table 1 Exact Decarboxylase QA Rule! Bromcresol purple starts purple (alkaline) and turns YELLOW in acid. Every valid Moeller run requires two safeguards: (1) a glucose-only control tube MUST turn YELLOW (confirming the isolate is viable and ferments glucose to generate the acidic pH that triggers decarboxylase enzymes), and (2) sterile MINERAL OIL overlay (creating anaerobic conditions so decarboxylase-negative organisms cannot aerobically degrade peptones into alkaline false-purple!). Because the oil was omitted AND the control is purple instead of yellow, the entire run is INVALID!",
      distractorNotes: [
        "A purple control tube proves nonspecific aerobic alkaline reversion (false positive), NOT valid decarboxylation!",
        "Bromcresol purple is YELLOW in acid and PURPLE in alkaline conditions—the exact opposite.",
        "10% FeCl₃ is the reagent for Phenylalanine Deaminase (PAD/TDA), completely unrelated to Moeller decarboxylase QA.",
      ],
      sourceCitation:
        "Michener MI905 Module 6 Unit 3 (pp. 12–14, Table 1); Microbiology SOP for Biochemical Tests (Decarboxylase & API 20E underlined mineral-oil wells); CAMLPR PT-2, PT-5, EI-6.",
      difficulty: "applied",
    },
    {
      id: "mb5-q07",
      discipline: "microbiology",
      moduleId: "mb-5",
      dacumDomain: "PT",
      dacumCode: "PT-6",
      stem: "Compare three Voges-Proskauer (VP)-positive, Citrate-positive, Oxidase-negative hospital respiratory/urine isolates:\n• Isolate 1: Large mucoid pink LF on MAC, IMViC −−++, NON-motile, ODC(−), slow Urease(+) at 24 h, Spot Indole(−)\n• Isolate 2: Pink LF on MAC, IMViC −−++, MOTILE, ODC(+), Urease(−), cefoxitin-resistant\n• Isolate 3: Colourless (brick-red pigmented at 22°C) NLF on MAC, TSI A/A (sucrose+), MOTILE, DNase(+) (pink zone on toluidine blue agar), Gelatinase(+)\nWhat is the correct identification of Isolates 1, 2, and 3?",
      options: [
        "Isolate 1 = Enterobacter cloacae; Isolate 2 = Klebsiella pneumoniae; Isolate 3 = Proteus vulgaris",
        "Isolate 1 = Escherichia coli; Isolate 2 = Serratia marcescens; Isolate 3 = Klebsiella oxytoca",
        "Isolate 1 = Klebsiella pneumoniae; Isolate 2 = Enterobacter species (or Klebsiella aerogenes); Isolate 3 = Serratia marcescens",
        "Isolate 1 = Klebsiella oxytoca; Isolate 2 = Shigella sonnei; Isolate 3 = Salmonella enterica",
      ],
      correctIndex: 2,
      analogyRationale:
        "VP-Positive KES Triad Mastery (Michener MI905 Unit 2, pp. 10–11)! All three are VP(+)/Citrate(+) opportunistic hospital Enterobacterales. Isolate 1 is classic mucoid, NON-motile, ODC(−), slow Urease(+), Indole(−) Klebsiella pneumoniae (note: Indole+ mucoid = K. oxytoca!). Isolate 2 is MOTILE, ODC(+), Urease(−), cefoxitin-R (inducible AmpC) Enterobacter species (or renamed Klebsiella aerogenes, which is also motile/ODC+!). Isolate 3 is Serratia marcescens—uniquely separated from Klebsiella/Enterobacter by DNase(+) [clear w/ 1 N HCl or metachromatic pink w/ toluidine blue] and Gelatinase(+), plus its NLF brick-red prodigiosin pigment trap!",
      distractorNotes: [
        "Swaps non-motile/ODC(−) Klebsiella with motile/ODC(+) Enterobacter, and P. vulgaris is VP(−), H₂S(+), PAD(+).",
        "E. coli is IMViC ++−− (VP−, Citrate−), not −−++.",
        "K. oxytoca is Indole(+), while Shigella and Salmonella are VP(−) and Citrate(−)/H₂S+.",
      ],
      sourceCitation:
        "Michener MI905 Module 6 Unit 1 (pp. 18–19), Unit 2 (pp. 7, 10–11), & Unit 3 (pp. 17–18); CAMLPR PT-6, EI-1.",
      difficulty: "applied",
    },
    {
      id: "mb5-q08",
      discipline: "microbiology",
      moduleId: "mb-5",
      dacumDomain: "EI",
      dacumCode: "EI-2",
      stem: "An Oxidase(−) enteric isolate forms COLOURLESS colonies on MacConkey agar at 24 hours, yet produces a bright YELLOW reaction within 2 hours in the ONPG (o-nitrophenyl-β-D-galactopyranoside) test. Which biochemical mechanism explains this result, AND which medium should be used to pick the inoculum for rapid ONPG testing?",
      options: [
        "The organism has β-galactoside permease but lacks β-galactosidase; pick colonies strictly from sugar-free Blood Agar to prevent lactose interference",
        "The organism ferments sucrose rather than lactose; pick colonies from Simmons Citrate slant to maximize bromthymol blue alkalinity",
        "The organism produces phenylalanine deaminase that cleaves ONPG into phenylpyruvic acid; add 10% FeCl₃ after 24 hours",
        "The organism is a 'late lactose fermenter' (e.g., Shigella sonnei or Citrobacter) that possesses β-galactosidase but lacks β-galactoside permease—small colourless ONPG diffuses passively into the cell and splits into yellow o-nitrophenol; pick inoculum from a LACTOSE-containing medium (MacConkey or TSI) because β-galactosidase is an inducible enzyme!",
      ],
      correctIndex: 3,
      analogyRationale:
        "Pure Michener MI905 Unit 3 (p. 10) Biochemical Principles gold! Rapid lactose fermentation requires TWO inducible enzymes: β-galactoside permease (transport gate) and β-galactosidase (splitting scissors). Late/slow lactose fermenters (like Shigella sonnei and some Citrobacter) lack permease so lactose cannot enter quickly on MacConkey (colourless at 24 h!), yet they DO possess β-galactosidase! Small colourless ONPG slips in passively without permease and gets cleaved into yellow o-nitrophenol. Because β-galactosidase is INDUCIBLE, picking from lactose-containing MacConkey or TSI gives the fastest ONPG reaction—the exact opposite of Oxidase and Spot Indole, which MUST come from non-sugar Blood Agar!",
      distractorNotes: [
        "Reverses the two enzymes (late LF HAVE β-galactosidase and LACK permease) and misses that lactose-containing media induce β-galactosidase for rapid ONPG.",
        "ONPG specifically tests β-galactosidase (lactose-splitting activity), not sucrose fermentation or citrate utilization.",
        "PAD/FeCl₃ detects phenylpyruvic acid (green), completely unrelated to ONPG hydrolysis (yellow o-nitrophenol).",
      ],
      sourceCitation:
        "Michener MI905 Module 6 Unit 3 (p. 10, Figure 2); Microbiology SOP for Biochemical Tests (ONPG, p. 130); CAMLPR PT-5, EI-2.",
      difficulty: "applied",
    },
    {
      id: "mb5-q09",
      discipline: "microbiology",
      moduleId: "mb-5",
      dacumDomain: "SC",
      dacumCode: "SC-4",
      stem: "A rural clinic in northern Ontario collects a watery diarrheal stool specimen from a patient after eating undercooked poultry; courier delivery to the regional microbiology lab will take 5 hours. Which transport container is REQUIRED for bacterial stool culture, AND which colony appearance on XLD and Hektoen Enteric (HE) agars flags presumptive non-typhoidal Salmonella?",
      options: [
        "Cary-Blair transport medium (preserves enteric viability without overgrowth when delayed >2 h); XLD = RED colonies with BLACK centres, HE = BLUE-GREEN colonies with BLACK centres",
        "10% buffered formalin vial; XLD = YELLOW colonies without black centres, HE = YELLOW-ORANGE colonies",
        "Polyvinyl alcohol (PVA) fixative; XLD = COLOURLESS/RED colonies without black centres, HE = BLUE-GREEN colonies without black centres",
        "Dry cotton rectal swab held at 35°C; XLD = BRIGHT PINK colonies, HE = SALMON-PINK mucoid colonies",
      ],
      correctIndex: 0,
      analogyRationale:
        "Stool Pre-Analytical Integrity + XLD/HE Media Buffet! Ideally, fresh stool (preferred over rectal swabs) is cultured within 2 hours; when transport exceeds 2 hours, Cary-Blair transport medium preserves viability and prevents normal flora overgrowth (acid drop kills Shigella!). Never use formalin or PVA—those fixatives kill bacteria and are strictly for O&P microscopy! On XLD, Salmonella ferments xylose briefly then decarboxylates lysine back to alkaline red + H₂S → RED colonies with BLACK centres; on HE, it does not ferment lactose/sucrose/salicin and produces H₂S → BLUE-GREEN colonies with BLACK centres!",
      distractorNotes: [
        "10% formalin kills bacterial pathogens (used only for O&P!), and yellow XLD / yellow-orange HE colonies represent normal lactose/sucrose-fermenting coliforms.",
        "PVA kills bacteria (parasitology permanent smears only!), and red/clear XLD + blue-green HE WITHOUT black centres describes Shigella, not H₂S-producing non-typhoidal Salmonella.",
        "Dry swabs desiccate enteric pathogens and 35°C causes normal flora overgrowth.",
      ],
      sourceCitation:
        "Michener MI905 Module 6 Unit 1 (pp. 14–16); CAMLPR Clinical Microbiology DACUM SC-1, SC-4, SC-7, PT-10.",
      difficulty: "case",
    },
    {
      id: "mb5-q10",
      discipline: "microbiology",
      moduleId: "mb-5",
      dacumDomain: "RC",
      dacumCode: "RC-5",
      stem: "A daycare worker presents with severe abdominal cramps, fever, and bloody mucoid diarrhea. Stool plates yield colourless colonies on MacConkey, colourless/red colonies on XLD, and smooth blue-green colonies (no black) on HE. Tube screens show Oxidase(−), TSI K/A (NO gas, NO H₂S), LIA K/A (LDC−), Urease(−), Citrate(−), and NON-motile in SIM. When spotted onto MALDI-TOF MS, the instrument reports 'Escherichia coli (score 2.31)'. What is the REQUIRED 2026 Canadian laboratory action?",
      options: [
        "Accept the high 2.31 MALDI-TOF MS identification immediately and finalize the stool report as 'No Salmonella, Shigella, Campylobacter, or E. coli O157 isolated'",
        "Do NOT accept MALDI-TOF alone—MALDI-TOF MS cannot reliably distinguish E. coli from Shigella species! Confirm with targeted biochemicals (motility, gas, lactose, LDC, ONPG/ODC) and slide agglutination using Shigella O-grouping antisera A–D (starting with Group D S. sonnei), perform AST on all confirmed Shigella isolates, and notify Canadian Public Health",
        "Report 'Shigella dysenteriae confirmed' solely from the TSI K/A reaction without serotyping or antimicrobial susceptibility testing",
        "Subculture onto CIN agar at 42°C microaerophilically to rule out Campylobacter jejuni before reporting",
      ],
      correctIndex: 1,
      analogyRationale:
        "The #1 2026 Canadian MALDI-TOF Enteric Warning! Genetically, Escherichia coli and Shigella species are essentially a single species (>98% ribosomal similarity), so MALDI-TOF MS routinely identifies Shigella as 'E. coli' with a high green confidence score! Whenever a stool isolate fits the Shigella biochemical fingerprint (NLF, TSI K/A, NO gas, NO H₂S, LIA K/A, non-motile, urease−), Canadian labs MUST verify biochemically (note: S. sonnei is ONPG+/ODC+) AND perform Shigella O-serogrouping (A dysenteriae, B flexneri, C boydii, D sonnei—test from SBA + saline control; boil 15 min if non-reactive!). Unlike uncomplicated Salmonella, ALL Shigella require AST AND mandatory Canadian Public Health notification!",
      distractorNotes: [
        "Accepting a MALDI-TOF 'E. coli' call on an NLF, anaerogenic, non-motile stool isolate causes a catastrophic missed Shigella outbreak in a daycare!",
        "Shigella must NEVER be reported without both biochemical and serologic confirmation, and AST is mandatory for all Shigella isolates due to widespread resistance.",
        "CIN at 25°C isolates Yersinia enterocolitica; Campylobacter requires Campy-BAP/Skirrow at 42°C microaerophilic (curved Oxidase+ rods).",
      ],
      sourceCitation:
        "Michener MI905 Module 6 Unit 1 (pp. 22–24) & Unit 2 (pp. 12, 15–16); 2026 Canadian MALDI-TOF Verification SOP; CAMLPR EI-6, RC-5, RC-7.",
      is2026Update: true,
      canadaUpdateNote:
        "Commercial MALDI-TOF MS databases cannot reliably separate E. coli from Shigella spp.—Canadian laboratories enforce mandatory biochemical + Shigella O-serogrouping confirmation and PHL referral.",
      difficulty: "case",
    },
    {
      id: "mb5-q11",
      discipline: "microbiology",
      moduleId: "mb-5",
      dacumDomain: "PT",
      dacumCode: "PT-6",
      stem: "A traveler returning from South Asia has 7 days of sustained high fever (39.8°C) and relative bradycardia. Blood cultures (highest yield in week 1!) flag positive with an Oxidase(−) NLF giving TSI K/A, NO gas, a faint whisper of H₂S along the stab line, LIA K/K, Urease(−), and Citrate(−). Slide agglutination from SBA is strongly POSITIVE with Vi antiserum, NEGATIVE with Group D O-antiserum, and smooth in saline control. What is your IMMEDIATE bench step to confirm the O-serogroup?",
      options: [
        "Discard the isolate as non-pathogenic Edwardsiella tarda because Group D O-agglutination was negative",
        "Repeat slide agglutination directly from a pink MacConkey colony incubated in 10% CO₂",
        "Heat a dense saline suspension of the isolate in a boiling water bath for 15 minutes, cool, and retest—boiling destroys the heat-labile Vi capsular antigen that was masking the heat-stable somatic Group D O-antigen, turning Group D strongly POSITIVE (Salmonella enterica serovar Typhi)!",
        "Add 5 drops of 3% hydrogen peroxide to dissolve the Vi capsule before retesting",
      ],
      correctIndex: 2,
      analogyRationale:
        "Boiling Away the Vi Hat! Salmonella enterica serovar Typhi exhibits a classic atypical Salmonella biochemical profile: TSI K/A, NO gas, only a trace line of H₂S, LIA K/K, and Citrate(−) (and blood cultures peak in week 1, stool/urine in weeks 2–3!). Its thick polysaccharide Vi (virulence/capsular) antigen is HEAT-LABILE and physically masks the underlying HEAT-STABLE Group D somatic O-antigen. Boiling the saline suspension for 15 minutes strips away the Vi hat—once cooled, Vi agglutination disappears and Group D O-antiserum clumps strongly positive! Report STAT to the clinician (perform invasive AST: ampicillin, fluoroquinolone, TMP-SMX, 3GC/azithromycin) and notify Public Health!",
      distractorNotes: [
        "Edwardsiella tarda is Indole(+), heavy H₂S(+), and Vi(−)—never discard a Vi-positive blood culture isolate!",
        "Serotyping should be performed from non-sugar agar (SBA) to avoid autoagglutination, and MacConkey does not remove the Vi capsule.",
        "3% hydrogen peroxide tests catalase and does NOT remove bacterial capsular polysaccharides.",
      ],
      sourceCitation:
        "Michener MI905 Module 6 Unit 1 (pp. 6, 12, 20, 22) & Unit 2 (pp. 8–9, 12, 15); CAMLPR PT-6, RC-3, RC-7.",
      difficulty: "case",
    },
    {
      id: "mb5-q12",
      discipline: "microbiology",
      moduleId: "mb-5",
      dacumDomain: "RC",
      dacumCode: "RC-7",
      stem: "A 6-year-old child presents to a Canadian emergency department with severe abdominal cramping and grossly bloody diarrhea WITHOUT fever 4 days after eating an undercooked beef burger. Stool plated on Sorbitol-MacConkey (SMAC) agar grows COLOURLESS colonies that are confirmed biochemically as Escherichia coli (Indole+, lactose+), MUG(−), and strongly positive with O157 latex antiserum. Which clinical, diagnostic, and public health statement is TRUE?",
      options: [
        "Start empiric oral TMP-SMX or ciprofloxacin immediately to prevent Hemolytic Uremic Syndrome (HUS), and no public health report is needed unless H7 typing returns positive",
        "Because SMAC detected this isolate, SMAC agar alone reliably captures 100% of all clinically significant Shiga toxin-producing E. coli (STEC) serotypes in Canada",
        "Sorbitol-negative MUG-positive colonies rule out E. coli O157:H7 and confirm Enterotoxigenic E. coli (ETEC)",
        "Report presumptive E. coli O157 urgently to the clinician and provincial Public Health (nationally notifiable; forward to provincial PHL for H7/stx PCR & PulseNet Canada WGS), note antibiotics are NOT recommended for uncomplicated STEC enteritis due to increased HUS risk (~6% develop MAHA, thrombocytopenia, acute renal failure), and remember SMAC misses sorbitol-fermenting non-O157 STEC (detected via Shiga toxin EIA/NAAT)!",
      ],
      correctIndex: 3,
      analogyRationale:
        "STEC E. coli O157:H7 Complete Canadian Stewardship! Afebrile bloody diarrhea after ground beef + SMAC colourless (sorbitol−) + biochemically confirmed E. coli + MUG(−) + O157 latex(+) is textbook O157 STEC (verotoxin/Shiga toxin). Per MI905 and Canadian public health standards: (1) alert clinician & provincial Public Health urgently (nationally notifiable, PulseNet Canada WGS!), (2) forward isolate to PHL for H7 & stx1/stx2 confirmation, (3) avoid antimicrobial therapy in uncomplicated STEC enteritis because antibiotics boost Shiga toxin release and increase HUS (~6% develop microangiopathic hemolytic anemia, thrombocytopenia, and acute kidney failure!), and (4) remember >100 non-O157 STEC serotypes ferment sorbitol and require Shiga toxin EIA or GI PCR!",
      distractorNotes: [
        "Antimicrobials are CONTRAINDICATED in uncomplicated STEC diarrhea (worsen HUS risk!), and presumptive O157 must be reported immediately—never delayed!",
        "SMAC misses >100 non-O157 STEC serotypes that ferment sorbitol—that is why modern Canadian labs run Shiga toxin EIA or multiplex GI PCR + reflex culture.",
        "E. coli O157:H7 is MUG NEGATIVE (lacks β-glucuronidase), and ETEC causes non-bloody watery traveler's diarrhea via LT/ST enterotoxins.",
      ],
      sourceCitation:
        "Michener MI905 Module 6 Unit 1 (pp. 12–13, 16, 22–24) & Unit 2 (pp. 15–16); PHAC Nationally Notifiable Diseases & PulseNet Canada; CAMLPR RC-3, RC-5, RC-7.",
      is2026Update: true,
      canadaUpdateNote:
        "2026 Canadian laboratories pair SMAC with Shiga toxin EIA or multiplex GI PCR (stx1/stx2) plus reflex culture so both O157 and non-O157 STEC are captured for PulseNet Canada WGS.",
      difficulty: "case",
    },
    {
      id: "mb5-q13",
      discipline: "microbiology",
      moduleId: "mb-5",
      dacumDomain: "PT",
      dacumCode: "PT-10",
      stem: "A 14-year-old presents with fever, diarrhea, and sharp right lower quadrant abdominal pain initially mistaken for acute appendicitis (mesenteric lymphadenitis) after eating undercooked pork. Stool inoculated onto Cefsulodin-Irgasan-Novobiocin (CIN) agar incubated at 25°C grows distinctive 'bull's-eye' colonies (deep red mannitol-fermenting centre with a translucent clear rim). The Oxidase(−) isolate is TSI A/A (no gas, no H₂S), Urease(+), ONPG(+), ODC(+), MOTILE at 22–25°C, and NON-motile at 35°C. What is the organism, AND what unique blood-bank hazard is linked to its cold growth?",
      options: [
        "Yersinia enterocolitica; because it thrives at 4°C refrigerator temperatures (psychrotrophic), it is also a classic cause of fatal septic transfusion reactions from cold-stored red blood cell units!",
        "Shigella sonnei; it grows preferentially on CIN agar at 42°C and causes cold agglutinin disease",
        "Salmonella enterica serovar Enteritidis; it produces bull's-eye colonies on CIN due to H₂S precipitation and requires 4°C cold enrichment",
        "Aeromonas hydrophila; it is cytochrome oxidase-negative and never grows on CIN agar",
      ],
      correctIndex: 0,
      analogyRationale:
        "CIN Bull's-Eye + Pseudo-Appendicitis + Cold-Growth Transfusion Pearl! Yersinia enterocolitica causes mesenteric lymphadenitis mimicking acute appendicitis (especially in children/teens after undercooked pork or unpasteurized milk). On CIN agar at 25°C, mannitol fermentation creates classic red 'bull's-eye' colonies with clear rims. Biochemically, it ferments sucrose (TSI A/A, no gas, no H₂S), is Urease(+), ONPG(+), ODC(+), and shows iconic temperature-dependent motility: MOTILE at 22–25°C, NON-motile at 35°C! Because it multiplies at 4°C, asymptomatic donor bacteremia can proliferate inside refrigerated RBC units, causing lethal endotoxin-mediated septic transfusion reactions!",
      distractorNotes: [
        "Shigella sonnei does NOT grow on CIN agar, is Urease(−), is non-motile at ALL temperatures, and gives TSI K/A.",
        "Salmonella does not grow on CIN agar, is Urease(−), and is motile at 35°C.",
        "Aeromonas hydrophila CAN mimic bull's-eye colonies on CIN agar—but Aeromonas is CYTOCHROME OXIDASE-POSITIVE (immediately ruled out by our Oxidase− result!).",
      ],
      sourceCitation:
        "Michener MI905 Module 6 Unit 1 (pp. 10, 14, 16, 18–19) & Unit 2 (p. 12); Canadian Transfusion Medicine / Bacterial Contamination of RBCs; CAMLPR PT-6, PT-10, EI-1.",
      difficulty: "case",
    },
    {
      id: "mb5-q14",
      discipline: "microbiology",
      moduleId: "mb-5",
      dacumDomain: "EI",
      dacumCode: "EI-5",
      stem: "Compare two carbapenem-susceptible hospital Enterobacterales isolates tested on Mueller-Hinton agar per CLSI M100:\n• Isolate A (Urine, Klebsiella pneumoniae): Ceftazidime 30 µg = 15 mm; Ceftazidime/Clavulanate 30/10 µg = 22 mm (+7 mm increase); Cefoxitin = 21 mm (Susceptible); Meropenem = 26 mm (Susceptible).\n• Isolate B (Blood, Enterobacter cloacae): Ceftazidime 30 µg = 14 mm; Ceftazidime/Clavulanate 30/10 µg = 15 mm (+1 mm); Cefoxitin = 10 mm (Resistant); Cefepime = 25 mm (Susceptible); Meropenem = 25 mm (Susceptible).\nWhich resistance mechanism explains each isolate?",
      options: [
        "Isolate A = Inducible AmpC β-lactamase (clavulanate-inhibited); Isolate B = Class A ESBL (cefoxitin-resistant)",
        "Isolate A = Confirmed Class A ESBL (cefoxitin-susceptible, ≥5 mm zone increase with clavulanate); Isolate B = Class C AmpC β-lactamase (cefoxitin-resistant, NOT inhibited by clavulanate [<5 mm], spares cefepime and carbapenems—avoid 3rd-gen cephalosporins due to derepressed mutant selection!)",
        "Both isolates are Carbapenemase-Producing Enterobacterales (CPE) requiring immediate mCIM/eCIM confirmation",
        "Isolate A = Normal wild-type penicillinase; Isolate B = Metallo-β-lactamase (NDM)",
      ],
      correctIndex: 1,
      analogyRationale:
        "Castle Shield Tier 1 (ESBL) vs. Tier 2 (AmpC)! Isolate A unlocks with the Clavulanate Keyhole: Cefoxitin-SUSCEPTIBLE + ≥5 mm zone expansion with clavulanic acid (15 mm → 22 mm = +7 mm) confirms a Class A ESBL (e.g., CTX-M/TEM/SHV). Isolate B springs the Class C AmpC Trapdoor inside Enterobacter cloacae: CEFOXITIN-RESISTANT (10 mm!), NOT inhibited by clavulanate (+1 mm, <5 mm), yet SPARES 4th-gen cefepime (25 mm) and meropenem! Remember: treating serious E. cloacae, C. freundii, or K. aerogenes infections with 3rd-gen cephalosporins risks selecting stably derepressed AmpC mutants!",
      distractorNotes: [
        "Reverses ESBL and AmpC! ESBLs are inhibited by clavulanate and spare cefoxitin; AmpC is cefoxitin-resistant and NOT inhibited by clavulanate.",
        "Both isolates have wide susceptible meropenem zones (25–26 mm)—neither shows carbapenem resistance.",
        "Wild-type SHV-1 penicillinase in K. pneumoniae only hydrolyzes ampicillin (not ceftazidime!), and NDM hydrolyzes meropenem and cefepime.",
      ],
      sourceCitation:
        "Michener MI905 Module 6 Unit 1 (pp. 24–26); CLSI M100 ESBL & AmpC Guidance; CAMLPR EI-5, RC-3.",
      difficulty: "case",
    },
    {
      id: "mb5-q15",
      discipline: "microbiology",
      moduleId: "mb-5",
      dacumDomain: "RC",
      dacumCode: "RC-7",
      stem: "An ICU patient transferred to a Canadian tertiary hospital after abdominal surgery abroad has a blood culture growing Klebsiella pneumoniae with meropenem MIC 16 mg/L (Resistant) and ertapenem MIC >4 mg/L (Resistant). The laboratory runs CLSI M100 phenotypic carbapenemase assays (replacing the retired Modified Hodge Test): mCIM zone = 6 mm (no zone around the meropenem disk on the E. coli ATCC 25922 lawn), and paired eCIM (TSB + 5 mM EDTA) zone = 21 mm (+15 mm increase!). How do you interpret this result, AND what Canadian operational action is REQUIRED?",
      options: [
        "Negative for carbapenemase (porin loss + ESBL only); release routine LIS report without Infection Prevention & Control notification",
        "Serine carbapenemase positive (KPC or OXA-48-like) because EDTA enlarged the zone by ≥5 mm; treat empirically with ceftazidime-avibactam alone",
        "Metallo-β-Lactamase (MBL) Carbapenemase-Producing Enterobacterales (CPE) POSITIVE (e.g., NDM, VIM, or IMP—mCIM 6–15 mm proves carbapenemase, and eCIM ≥5 mm increase proves zinc-dependent MBL inhibited by EDTA!); IMMEDIATELY notify clinician & hospital IPC (strict Contact Precautions + screening), confirm enzyme gene (lateral-flow/PCR), and report to provincial Public Health / CNISP!",
        "Invalid test because eCIM should only be performed when mCIM is ≥19 mm; repeat using the Modified Hodge Test",
      ],
      correctIndex: 2,
      analogyRationale:
        "Zinc-Locked Carbapenem Vault (CLSI M100 mCIM + eCIM)! Step 1: mCIM zone = 6 mm (within 6–15 mm) proves the isolate destroyed the 10 µg meropenem disk in TSB → Carbapenemase POSITIVE! Step 2: Because mCIM is positive, we interpret eCIM (TSB + 5 mM EDTA): EDTA chelated the active-site zinc of a Class B Metallo-β-Lactamase (NDM, VIM, or IMP), rescuing the meropenem disk and expanding the zone by +15 mm (well above the ≥5 mm CLSI threshold!). (Serine carbapenemases like KPC/OXA-48 show ≤4 mm eCIM change!) Operationally in Canada, CPE triggers IMMEDIATE clinician & IPC escalation (Contact Precautions, patient screening), gene confirmation (e.g., NG-Test CARBA 5 / PCR—vital since MBLs resist ceftazidime-avibactam alone yet spare aztreonam!), and mandatory provincial Public Health / CNISP reporting!",
      distractorNotes: [
        "A 6 mm mCIM zone is strongly carbapenemase-positive (negative is ≥19 mm!), and failing to alert IPC for an ICU CPE risks a devastating hospital outbreak!",
        "EDTA inhibition (≥5 mm eCIM increase) specifically identifies zinc-dependent Metallo-β-lactamases (NDM/VIM/IMP), NOT serine KPC/OXA-48 (≤4 mm)—and ceftazidime-avibactam ALONE fails against NDM!",
        "Reverses the CLSI rule: eCIM is interpreted ONLY when mCIM is POSITIVE (6–15 mm), never when mCIM is negative (≥19 mm), and the Modified Hodge Test is obsolete!",
      ],
      sourceCitation:
        "CLSI M100 Table 3C (mCIM/eCIM); PHAC Canadian Nosocomial Infection Surveillance Program (CNISP) & Provincial CPE Guidelines; CAMLPR EI-5, RC-3, RC-5, RC-7.",
      is2026Update: true,
      canadaUpdateNote:
        "CLSI M100 mCIM + eCIM replaced the obsolete Modified Hodge Test; confirmed CPE requires immediate IPC Contact Precautions and mandatory provincial Public Health / CNISP reporting in Canada.",
      difficulty: "case",
    },
  ],
  sources: [
    "The Michener Institute of Education at UHN — MI905 Tutorials in Microbiology, Module 6 Unit 1: Enterobacteriaceae (2023)",
    "The Michener Institute of Education at UHN — MI905 Tutorials in Microbiology, Module 6 Unit 2: Introduction to the Laboratory Identification of the Enterobacteriaceae (2023)",
    "The Michener Institute of Education at UHN — MI905 Tutorials in Microbiology, Module 6 Unit 3: Overview of Principles of Biochemical Tests for Bacterial Identification (2025)",
    "Canadian Clinical Microbiology Standard Operating Procedures for Biochemical and Other Identification Tests (TSI, SIM, Spot Indole, Citrate, Urease, Decarboxylase, ONPG, PAD, API 20E)",
    "CAMLPR Medical Laboratory Technologist Fields-of-Practice Competency Profile & DACUM — Clinical Microbiology (Feb 2025)",
    "CLSI M100 Performance Standards for Antimicrobial Susceptibility Testing (Order Enterobacterales Taxonomy, ESBL, AmpC & mCIM/eCIM Table 3C)",
    "Public Health Agency of Canada (PHAC) — Nationally Notifiable Diseases (Salmonella, Shigella, STEC), PulseNet Canada WGS, and Canadian Nosocomial Infection Surveillance Program (CNISP) CPE IPC Guidelines",
  ],
};
