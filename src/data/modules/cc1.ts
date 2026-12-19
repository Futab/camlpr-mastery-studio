import type { StudyModule } from "@/types/portal";

export const CC1_MODULE: StudyModule = {
  id: "cc-1",
  code: "CC-1",
  discipline: "chemistry",
  order: 1,
  title: "Canadian Lab Safety, Specimen Integrity & Pre-Analytical Order of Draw",
  subtitle:
    "Rebuilding pre-analytical foundations from scratch: WHMIS 2015/GHS, phlebotomy order of draw, EDTA/hemolysis/glycolysis traps, chain of custody, and Canadian SI specimen rules.",
  status: "ready",
  releasePhase: 1,
  estimatedMinutes: 90,
  dacumDomains: ["SC", "SF", "PR", "QA"],
  dacumSummary:
    "Covers CAMLPR Clinical Chemistry DACUM Specimen Collection (SC-1 to SC-10), Safety (SF-1 to SF-10), Professionalism (PR-1, PR-5, PR-6), and Quality Assurance (QA-3, QA-9, QA-10): WHMIS 2015/GHS hazard communication, TDG UN3373 packaging, emergency spill and centrifuge protocols, CLSI GP41 order of draw, pre-analytical interferences (EDTA, hemolysis, glycolysis, lipemia, temperature/light stability), legal chain of custody, and LIS discrepancy documentation in Canadian SI units.",
  audioUrl: "/audio/cc-1.mp3",
  audioDurationSec: 1380,
  podcastChapters: [
    {
      index: 0,
      title: "Welcome Back & WHMIS 2015 / GHS Safety",
      startSec: 0,
      analogyId: "cc1-a2",
      treeId: "cc1-tree-2",
      summary:
        "Why pre-analytical errors drive 60–70% of lab mistakes, airport-signage WHMIS 2015/GHS vs. legacy WHMIS 1988 traps, 16-section SDS, acid-to-water, dry picric acid, sharps, bloody gloves, and TDG UN3373.",
    },
    {
      index: 1,
      title: "The Kitchen Spice-Jar Rule: Order of Draw",
      startSec: 260,
      analogyId: "cc1-a1",
      treeId: "cc1-tree-1",
      summary:
        "CLSI GP41 Canadian order of draw, butterfly discard tube rule, 9:1 citrate fill ratio, serum vs. plasma potassium, and the unmistakable K₂EDTA carryover signature (↑↑K⁺, ↓↓Ca²⁺, ↓Mg²⁺, ↓ALP).",
    },
    {
      index: 2,
      title: "Leaking Bucket & Ice Chest: Stability & HIL",
      startSec: 560,
      analogyId: "cc1-a3",
      treeId: "cc1-tree-1",
      summary:
        "Delayed centrifugation glycolysis (↓0.3–0.6 mmol/L/h), hemolysis vs. chilling whole blood for K⁺, ammonia/lactate on ice slurry, bilirubin photodegradation, tourniquet hemoconcentration, and lipemia pseudohyponatremia.",
    },
    {
      index: 3,
      title: "Bank Vault Double-Key: ID, Custody & Emergencies",
      startSec: 860,
      analogyId: "cc1-a2",
      treeId: "cc1-tree-2",
      summary:
        "Two unique patient identifiers, strict unlabeled routine rejection vs. irreplaceable specimens, forensic ethanol chain of custody (no alcohol swab!), 30-minute centrifuge breakage rule, amended reports, and PHIPA/PIPEDA confidentiality.",
    },
    {
      index: 4,
      title: "Oral Rapid-Fire Drill: 5 Classic CAMLPR Traps",
      startSec: 1140,
      analogyId: "cc1-a1",
      treeId: "cc1-tree-1",
      summary:
        "Sam tackles five high-yield Canadian exam scenarios live with Dr. Maya to cement EDTA carryover, WHMIS 2015, glycolysis, centrifuge aerosols, and legal blood alcohol collection.",
    },
  ],
  podcastTranscript: [
    // === CHAPTER 0: Welcome Back & WHMIS 2015 / GHS Safety (Turns 1-12) ===
    {
      id: "cc1-t1",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Welcome to Clinical Chemistry Module One, and welcome back to the lab! If it has been fifteen years since you stood in front of an analyzer, take a deep breath. You are not starting from zero; you are dusting off solid scientific instincts and updating them for the Canadian CAMLPR exam.",
    },
    {
      id: "cc1-t2",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Hearing that takes a huge weight off my shoulders, Maya. Looking at Canadian competency profiles and SI units after years away felt intimidating. Where do we start so everything sticks?",
    },
    {
      id: "cc1-t3",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "We start before the sample ever touches an analyzer: Laboratory Safety and the Pre-Analytical Phase. Roughly sixty to seventy percent of all clinical laboratory errors happen before analysis even begins. Wrong patient, wrong tube, delayed spinning, hemolysis, or unsafe chemical handling. Master this foundation first, and you protect both the patient and yourself.",
    },
    {
      id: "cc1-t4",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Sixty to seventy percent! Even a million-dollar analyzer is helpless if the specimen arrived damaged. Let us start with Canadian safety, because older notes talk about WHMIS Class A through Class F and an MSDS. Has that changed?",
    },
    {
      id: "cc1-t5",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Huge catch right out of the gate! Picture walking through Toronto Pearson Airport or Tokyo Narita. International airport security signs work because anyone instantly recognizes a bold red-bordered warning icon without memorizing local letter codes. That is exactly what WHMIS 2015 did when Canada aligned with the Globally Harmonized System, or GHS.",
    },
    {
      id: "cc1-t6",
      speaker: "Sam",
      chapterIndex: 0,
      text: "So goodbye to the old WHMIS 1988 letters like Class D3 and Class F?",
    },
    {
      id: "cc1-t7",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Exactly! Legacy WHMIS 1988 used black-and-white circle symbols, Classes A through F, and nine-section Material Safety Data Sheets called MSDS. Modern Canadian WHMIS 2015 uses red-bordered diamond pictograms like the Flame, Corrosion, Skull and Crossbones, Health Hazard, and Exclamation Mark, plus two signal words: Danger for severe hazards and Warning for less severe ones. Every controlled product now requires a standardized sixteen-section Safety Data Sheet, simply called an SDS.",
    },
    {
      id: "cc1-t8",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Wait, did Canada keep any symbol that is unique to WHMIS compared to international GHS?",
    },
    {
      id: "cc1-t9",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Yes, great catch! Canada retained the Biohazardous Infectious Materials hazard class and its classic biohazard symbol, since standard GHS does not cover infectious agents. Also remember an all-time Canadian exam classic: what is the single most important first step in safely handling any hazardous chemical? Proper labeling! An unlabeled clear bottle could be deionized water, methanol, or concentrated sulfuric acid—without a valid supplier label or, when you pour into a secondary bottle, a workplace label listing the product name, safe handling notes, and Safety Data Sheet reference, you cannot safely handle or dispose of it.",
    },
    {
      id: "cc1-t10",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Workplace labels on every decanted bottle, got it! Speaking of concentrated acid, what bench emergency rules and engineering controls show up most often on Canadian safety questions?",
    },
    {
      id: "cc1-t11",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Lock in five rapid rules. First, diluting concentrated acids: do what you oughta, add acid to water, slowly inside an externally exhausted chemical fume hood—never inside a recirculating Class Two Biological Safety Cabinet, because a biological safety cabinet filters infectious particles, not volatile acid fumes! Adding water to concentrated acid causes violent exothermic splattering. Second, chemical splash in eyes: escort straight to the eyewash and flush continuously for at least fifteen minutes BEFORE stopping to read the Safety Data Sheet, and never neutralize acid in an eye with a base. Third, if an old bottle of picric acid, used in classic Jaffe creatinine reagents, dries into yellow crusts around the cap, do NOT touch or twist the cap! Dry picric acid is shock- and friction-sensitive and can detonate. Evacuate and call HazMat.",
    },
    {
      id: "cc1-t12",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Never unscrew crusty yellow picric acid—noted forever! And what are rules four and five?",
    },
    // === CHAPTER 1: The Kitchen Spice-Jar Rule: Order of Draw (Turns 13-24) ===
    {
      id: "cc1-t13",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Rules four and five cover biological exposures and shipping. If your gloves become visibly bloody cleaning a spill, immediately remove them carefully, wash your hands with soap and water—because IPAC Canada requires soap and water instead of alcohol rub whenever hands are visibly soiled—and put on fresh gloves. Never recap, bend, or break needles; activate the safety shield and drop sharps immediately into a puncture-resistant, leak-proof sharps container. And when shipping routine diagnostic specimens in Canada under Transport of Dangerous Goods rules, send them as UN 3373 Biological Substance Category B in triple packaging: leak-proof primary tube, leak-proof secondary with absorbent, and a rigid outer box.",
    },
    {
      id: "cc1-t14",
      speaker: "Sam",
      chapterIndex: 1,
      text: "UN 3373 Category B triple packaging, soap and water for bloody hands, no recapping sharps. Now let us tackle phlebotomy! Why is the order of draw tested on almost every Canadian MLT exam?",
    },
    {
      id: "cc1-t15",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Picture baking in your kitchen with six spice jars lined up and only one tasting spoon. If you plunge that spoon into kosher salt and cayenne pepper first, then dip it straight into sweet vanilla pudding, you just ruined dessert! A multi-sample phlebotomy needle works the exact same way, puncturing stopper after stopper where tiny additive droplets can hitchhike into the next tube.",
    },
    {
      id: "cc1-t16",
      speaker: "Sam",
      chapterIndex: 1,
      text: "The kitchen spice-jar tasting spoon! That immediately clicks. Walk me through the exact CLSI and Canadian order of draw from first to last.",
    },
    {
      id: "cc1-t17",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Number one is Blood Cultures, yellow SPS bottles or tubes, drawn first so the needle stays completely sterile. Number two is Light Blue, three point two percent sodium citrate for coagulation tests like INR and aPTT, mixed gently three to four times. Number three is Red or Gold Serum Separator Tubes, called SST, with clot activator and optional gel, inverted five times. Number four is Green, lithium or sodium heparin for fast chemistry plasma, inverted eight to ten times. Number five is Lavender, dipotassium EDTA for hematology, inverted eight to ten times. And number six is Grey, sodium fluoride and potassium oxalate for glucose or lactate, also gently inverted eight to ten times—never shaken!",
    },
    {
      id: "cc1-t18",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Wait a second, Maya! What if I draw ONLY a Light Blue coagulation tube with a winged butterfly set? Is there a trap there?",
    },
    {
      id: "cc1-t19",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Love that you caught the butterfly trap! Butterfly tubing holds dead-space air. Plugging a Light Blue tube straight onto an empty butterfly line sucks air into the tube and causes a short draw. Sodium citrate demands a strict nine parts blood to one part anticoagulant ratio, filled to at least ninety percent. Underfilling leaves excess citrate that binds extra calcium during testing and falsely prolongs PT, INR, and aPTT! Whenever Light Blue goes first on a butterfly, pull a plain or citrate discard tube first to push out the air.",
    },
    {
      id: "cc1-t20",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Clear the air out of the butterfly straw first! Now tell me about the single biggest disaster in chemistry order of draw: dipping into Lavender EDTA before Chemistry.",
    },
    {
      id: "cc1-t21",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Brace yourself, because this clinical vignette is a Canadian SI classic. Imagine a calm outpatient walks into the clinic, feels totally fine, and their clear, non-hemolyzed green-top lithium heparin plasma comes off the analyzer showing potassium nine point two millimoles per liter, normal being three point five to five point one, alongside total calcium zero point four two millimoles per liter, normal being two point one five to two point five five!",
    },
    {
      id: "cc1-t22",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Hold on! Anyone with a true potassium of nine point two and calcium of zero point four two would be in cardiac arrest, not sitting in a waiting room! Why did both move in opposite directions?",
    },
    {
      id: "cc1-t23",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Because Lavender tubes contain dipotassium EDTA! If potassium EDTA contaminates a chemistry tube from reversed draw order or pouring purple blood into a green tube, it hits twice. First, the potassium salt dumps massive potassium into the plasma, shooting it past seven, eight, or nine millimoles per liter. Second, EDTA acts like a molecular claw that grabs divalent cations: it chelates calcium below one millimole per liter, drops magnesium, and strips magnesium and zinc cofactors off alkaline phosphatase, crushing ALP too.",
    },
    {
      id: "cc1-t24",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Clear plasma, sky-high potassium, rock-bottom calcium, plus low magnesium and low alkaline phosphatase equals potassium EDTA contamination every single time! Before we leave tubes, what is the quick difference between serum and heparin plasma?",
    },
    // === CHAPTER 2: Leaking Bucket & Ice Chest: Stability & HIL (Turns 25-36) ===
    {
      id: "cc1-t25",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Serum comes from clotted blood, so you wait roughly thirty minutes for clotting before spinning; it lacks fibrinogen, and platelet release during clotting makes serum potassium run about zero point three to zero point five millimoles per liter higher than plasma. Green lithium heparin plasma needs no clotting wait, giving faster STAT chemistry turnaround, and retains fibrinogen, raising plasma total protein by two to four grams per liter. Just watch the salt attached to your heparin: never measure a lithium drug level from a lithium heparin tube, and never measure sodium from a sodium heparin tube!",
    },
    {
      id: "cc1-t26",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Measuring lithium out of a lithium heparin tube would be like measuring sugar after stirring with a candy cane! Now what happens if a clean sample just sits around waiting to be processed?",
    },
    {
      id: "cc1-t27",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Cue our second big visual: the Leaking Bucket and the Picnic Ice Chest! Imagine an unspun blood tube sitting warm on a counter as a picnic cooler packed with hungry living red and white cells, each red cell holding a bucket full of potassium. While those cells stay in contact with serum or plasma at room temperature, they keep eating glucose through glycolysis, dropping blood glucose five to seven percent every hour—roughly zero point three to zero point six millimoles per liter per hour.",
    },
    {
      id: "cc1-t28",
      speaker: "Sam",
      chapterIndex: 2,
      text: "So a normal fasting glucose of four millimoles per liter sitting unspun for four hours could drop below two point five and look like critical hypoglycemia!",
    },
    {
      id: "cc1-t29",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Exactly! That is a famous Canadian biochemistry recall: delayed processing most reliably causes decreased blood glucose. Separate serum or plasma within two hours, ideally within thirty to sixty minutes, or draw a Grey-top sodium fluoride tube, which inhibits enolase—just remember fluoride takes one to two hours to fully halt glycolysis, so prompt spinning still wins.",
    },
    {
      id: "cc1-t30",
      speaker: "Sam",
      chapterIndex: 2,
      text: "And what happens to those potassium buckets inside red cells when handling gets rough?",
    },
    {
      id: "cc1-t31",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Intracellular potassium is twenty to twenty-five times higher inside red blood cells than in plasma. If red cells rupture—called in-vitro hemolysis—from a tiny needle, hard syringe pulling, vigorous shaking, or freezing whole blood, potassium dumps straight into the plasma alongside lactate dehydrogenase, AST, phosphate, magnesium, and iron. Free hemoglobin turns plasma pink or cherry red and interferes optically. Unlike EDTA carryover, hemolyzed plasma looks visibly red and has normal calcium. One clinical pearl: if a fresh, cleanly redrawn sample is STILL pink and haptoglobin is depleted, that is true in-vivo hemolysis inside the patient's bloodstream—alert the physician immediately!",
    },
    {
      id: "cc1-t32",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Got it! So to slow down glycolysis and preserve chemistry tubes, can I just toss every whole-blood tube onto ice before spinning?",
    },
    {
      id: "cc1-t33",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Stop right there—you just stepped on a classic Canadian exam landmine! NEVER chill uncentrifuged whole blood intended for potassium! The sodium-potassium ATPase pump on red cell membranes needs warmth to keep potassium inside. Refrigerating or icing whole blood before spinning slows that pump, potassium leaks out of intact cells, and you create false hyperkalemia with completely clear, non-hemolyzed plasma!",
    },
    {
      id: "cc1-t34",
      speaker: "Sam",
      chapterIndex: 2,
      text: "What a save! Chilling unspun whole blood slows the pump and leaks potassium out. So which analytes actually belong in the picnic ice chest on an ice-water slurry?",
    },
    {
      id: "cc1-t35",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Reserve immediate ice-water slurry transport, at one to four degrees Celsius, for ultra-labile analytes: Ammonia, Lactate, Pyruvate, Blood Gases delayed over thirty minutes, and fragile peptides like ACTH, PTH, and gastrin. Unchilled ammonia climbs fast from cellular amino acid deamination, so an ammonia tube arriving warm after forty-five minutes must be rejected! Pair that with light protection: wrap Bilirubin, Porphyrins, and Vitamin A in foil or amber tubes, because bright light destroys thirty to fifty percent of bilirubin per hour—potentially missing critical neonatal jaundice above two hundred fifty-six micromoles per liter.",
    },
    {
      id: "cc1-t36",
      speaker: "Sam",
      chapterIndex: 2,
      text: "That neonatal bilirubin image will stick forever. Before Chapter Three, what about prolonged tourniquets and milky lipemic samples?",
    },
    // === CHAPTER 3: Bank Vault Double-Key: ID, Custody & Emergencies (Turns 37-46) ===
    {
      id: "cc1-t37",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Three quick high-yield hits! First, leaving a tourniquet tight longer than one minute acts like squeezing a leaky garden hose: water exits the vein while large molecules stay trapped, causing hemoconcentration that falsely raises total protein, albumin, total calcium, cholesterol, and hematocrit. And fist pumping dumps forearm muscle potassium and lactate right into the draw, raising potassium by up to one point five millimoles per liter! Second, never draw above an active intravenous infusion line—IV fluid dilutes blood cells and electrolytes while spiking whatever is in the drip bag, like dextrose or saline; always draw from the opposite arm or follow hospital IV-pause protocol. Third, analyzers scan HIL indices—Hemolysis, Icterus, and Lipemia. Grossly milky lipemia causes pseudohyponatremia on indirect ion-selective electrodes because lipid droplets displace water during dilution; always confirm true sodium using direct ISE or high-speed ultracentrifugation.",
    },
    {
      id: "cc1-t38",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Indirect ISE gets fooled by lipid displacement, direct ISE measures true undiluted sodium! Now let us enter the bank vault: patient ID, specimen rejection, and chain of custody.",
    },
    {
      id: "cc1-t39",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Picture a bank vault needing two separate keys turned together before opening. Under Canadian Specimen Collection competencies, every specimen container and matching requisition must display at least two unique patient identifiers—full legal name plus date of birth or provincial personal health number—verified verbally with the patient and matched to their wristband. Never rely on a room or bed number.",
    },
    {
      id: "cc1-t40",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Classic hospital trap: an unlabeled gold-top tube arrives with a labeled requisition, and a ward nurse phones saying, 'I just drew that on Mr. Patel, please slap his sticker on it.' What do I say?",
    },
    {
      id: "cc1-t41",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Zero tolerance for routine recollectable blood! Reject the unlabeled or mislabeled tube immediately, log the discrepancy in the Laboratory Information System, notify the unit politely, and request a fresh properly labeled redraw. Never allow retrospective relabeling of an unverified routine blood tube. The ONLY exception is a truly irreplaceable specimen—like cerebrospinal fluid, bone marrow, or surgical biopsy—which requires a strict physician-signed disclaimer protocol per lab policy.",
    },
    {
      id: "cc1-t42",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Double-key stays locked for routine blood, physician disclaimer only for irreplaceable specimens like CSF. What extra vault locks apply to legal specimens like a forensic blood alcohol draw?",
    },
    {
      id: "cc1-t43",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "That is Specimen Collection competency five, Chain of Custody! First, verify and document either informed patient consent OR a valid judicial warrant in the medical record. Second, NEVER wipe the arm with an alcohol swab before a legal blood alcohol test—use alcohol-free aqueous benzalkonium chloride or plain soap and water. Third, apply tamper-evident seals and keep an unbroken chronological trail where every person collecting, transferring, or testing the sample signs with exact date and time. One missing signature ruins its standing in a Canadian court.",
    },
    {
      id: "cc1-t44",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Alcohol-free cleanser, documented consent or warrant, tamper seals, and zero gaps in the signature trail! One more emergency before our quiz: a glass blood tube shatters inside a spinning centrifuge.",
    },
    {
      id: "cc1-t45",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Think of a dust storm inside a sealed snow globe. Immediately switch power off and unplug the centrifuge, then leave the lid tightly CLOSED for thirty full minutes with a warning sign so infectious aerosols settle safely! Then don full PPE, open carefully, and pick up broken glass strictly with forceps, tongs, or a brush and dustpan—never gloved fingers—into a sharps container. Disinfect the rotor and cups with freshly diluted one-to-ten bleach or approved disinfectant, and file a formal safety incident report under Safety competency ten.",
    },
    {
      id: "cc1-t46",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Thirty-minute closed-lid wait, forceps never fingers, disinfect, and file the incident report. Before our rapid-fire quiz, how does CAMLPR test workflow triage and bedside patient care in pre-analytical chemistry?",
    },
    {
      id: "cc1-t47",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Think of an airport air-traffic controller prioritizing incoming planes. Under Specimen Collection competencies seven and eight plus Professionalism competency two, you triage specimens by clinical urgency and chemical stability—running STAT emergency orders and unstable ice-slurry tubes like ammonia, lactate, and blood gases ahead of routine fasting lipids! And at the bedside under Professionalism competencies four and six, always introduce yourself warmly, use plain jargon-free language, practice cultural humility without bias, and respect a patient's right to ask questions or decline collection.",
    },
    {
      id: "cc1-t48",
      speaker: "Sam",
      chapterIndex: 3,
      text: "That blends sharp technical triage with genuine human care. And quickly, Maya, what if an erroneous critical result slips out before we catch it, or a coworker asks us to peek at her mom's labs in the LIS?",
    },
    // === CHAPTER 4: Oral Rapid-Fire Drill: 5 Classic CAMLPR Traps (Turns 49-60) ===
    {
      id: "cc1-t49",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Under Quality Assurance competency three, phone the ordering clinician immediately, issue a traceable amended report keeping the original value in the audit log, and document who was notified with exact date and time. And under Professionalism competency one plus Canadian privacy laws like PHIPA and PIPEDA, accessing any patient record outside your direct circle of care is a reportable privacy breach—even for family or coworkers! Ready for our five-question oral rapid-fire bench drill, Sam?",
    },
    {
      id: "cc1-t50",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Bring it on, Maya! Spice jars, airport signs, ice chest, and vault keys are locked and loaded!",
    },
    {
      id: "cc1-t51",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Question One! An outpatient's green-top lithium heparin plasma is crystal clear with hemolysis index zero, yet reports potassium nine point three millimoles per liter, total calcium zero point four five millimoles per liter, and low magnesium and alkaline phosphatase. What happened, and what do you do?",
    },
    {
      id: "cc1-t52",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Kitchen spice-jar spoon disaster! Clear plasma rules out hemolysis, while sky-high potassium paired with crushed calcium, magnesium, and ALP is unmistakable potassium EDTA contamination from reversed order of draw or decanting. Hold the results, document in the LIS, and request an immediate redraw in CLSI order!",
    },
    {
      id: "cc1-t53",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Nailed it! Question Two! An older exam flashcard mentions 'MSDS' and 'WHMIS Class D3 and Class F'. What replaces those on the 2026 Canadian CAMLPR exam?",
    },
    {
      id: "cc1-t54",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Airport security signage! Under Canadian WHMIS 2015 aligned with GHS, the nine-section MSDS became the standardized sixteen-section Safety Data Sheet, or SDS, and legacy Classes A through F became GHS hazard classes with red-bordered diamond pictograms and signal words Danger or Warning—while Canada retained the Biohazardous Infectious Materials class and symbol!",
    },
    {
      id: "cc1-t55",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Flawless! Question Three! A routine SST tube sits uncentrifuged at twenty-two degrees Celsius for four hours. What happens to glucose and potassium, and why must you never chill whole blood on ice before spinning for potassium?",
    },
    {
      id: "cc1-t56",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Hungry campers in the leaking bucket! Cellular glycolysis drops glucose by roughly zero point three to zero point six millimoles per liter per hour—five to seven percent hourly—while potassium creeps up. And never ice whole blood before spinning for potassium because cold slows the sodium-potassium ATPase pump, leaking potassium out into clear plasma!",
    },
    {
      id: "cc1-t57",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "On fire! Question Four! A glass serum tube shatters inside your spinning centrifuge. You flip the power off. What are your exact next three moves?",
    },
    {
      id: "cc1-t58",
      speaker: "Sam",
      chapterIndex: 4,
      text: "First, leave the lid tightly closed for thirty full minutes with a warning sign so aerosols settle. Second, wear full PPE and pick up glass strictly with forceps or tongs—never gloved fingers—into a sharps container. Third, disinfect with freshly prepared one-to-ten bleach or approved disinfectant and submit an incident report!",
    },
    {
      id: "cc1-t59",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Final buzzer beater, Question Five! Police arrive with a valid court warrant for a forensic blood alcohol level. How do you prep the skin, and what keeps the sample legally valid?",
    },
    {
      id: "cc1-t60",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Never use an alcohol swab! Clean the site with alcohol-free aqueous benzalkonium chloride or soap and water, document the warrant in the medical record, apply tamper-evident seals, and maintain an unbroken Chain of Custody with dated, timed signatures at every handoff. I already feel twenty times sharper—bring on the decision trees and Module One quiz!",
    },
  ],
  analogies: [
    {
      id: "cc1-a1",
      title: "Phlebotomy Order of Draw & Additive Carryover",
      metaphorTitle: "The Kitchen Spice-Jar Tasting Spoon",
      everydayParallel:
        "Imagine baking with six spice jars lined up on the counter and only one tasting spoon. If you scoop kosher salt and chili flakes first and then dip that same spoon straight into sweet vanilla pudding, you instantly ruin the dessert. A multi-sample phlebotomy needle works the exact same way as it punctures tube stoppers back-to-back.",
      labReality:
        "Every evacuated blood tube contains a specific chemical additive. Following CLSI GP41 order prevents additive carryover on the needle sleeve: (1) Blood Culture (sterile yellow SPS) → (2) Light Blue (3.2% Na Citrate, strict 9:1 fill) → (3) Red/Gold SST (clot activator ± gel) → (4) Green (Li/Na Heparin) → (5) Lavender (K₂EDTA) → (6) Grey (NaF/K-Oxalate). Drawing Lavender K₂EDTA before Green/Red contaminates chemistry with massive potassium AND chelates calcium, magnesium, and ALP cofactors.",
      svgType: "order-of-draw",
      keyTakeaways: [
        "Butterfly draw with Light Blue FIRST? Always pull a plain/citrate discard tube first to clear tubing dead-space air and preserve the 9:1 blood-to-citrate ratio (≥90% full).",
        "Textbook K₂EDTA carryover fingerprint: Clear plasma (H-index 0) + falsely ↑↑ K⁺ (>7.0 mmol/L) + falsely ↓↓ Total Ca²⁺ (<1.0 mmol/L) + ↓ Mg²⁺ and ↓ ALP.",
        "Serum (SST, wait 30 min to clot) has slightly higher K⁺ (~0.3–0.5 mmol/L from platelet release) and no fibrinogen; Heparin plasma gives faster STAT chemistry turnaround (never test lithium level in a lithium heparin tube!).",
        "Never decant (pour) blood from a Lavender tube into a Green or Red tube to 'top up' a short draw.",
      ],
      canadaUpdate2026: {
        title: "Canadian SI Units & CLSI GP41 Order Alignment",
        legacyNote:
          "Older US textbooks and legacy recalls list Ca²⁺ in mg/dL (8.5–10.5 mg/dL), K⁺ in mEq/L, and occasionally omit the butterfly discard tube requirement for sodium citrate.",
        modernRule:
          "On the 2026 CAMLPR exam, always interpret chemistry in Canadian SI units (K⁺ 3.5–5.1 mmol/L; Total Ca²⁺ 2.15–2.55 mmol/L; Mg²⁺ 0.65–1.05 mmol/L) and follow CLSI GP41 strictly: Blood Culture → Light Blue (with butterfly discard) → Red/SST → Green → Lavender → Grey.",
      },
      sourceCitation:
        "CLSI GP41 (7th Ed.); Bishop Clinical Chemistry 9th Ed. (2023), Ch. 2; CAMLPR Chemistry DACUM SC-1 & SC-9 (Feb 2025).",
    },
    {
      id: "cc1-a2",
      title: "WHMIS 2015 / GHS Hazard Communication & Bench Safety",
      metaphorTitle: "International Airport Security Signage",
      everydayParallel:
        "Walk through Toronto Pearson, London Heathrow, or Tokyo Narita and you never have to memorize a secret local code letter to spot a flame, skull, or hazard warning—universal red-bordered icons speak instantly, and every hazardous cargo crate travels with a standardized 16-page flight manifest.",
      labReality:
        "Canada's WHMIS 2015 aligned with the Globally Harmonized System (GHS): red-bordered diamond pictograms (Flame, Corrosion, Skull & Crossbones, Health Hazard, Exclamation Mark, Gas Cylinder, Flame Over Circle, Exploding Bomb), two signal words ('Danger' > 'Warning'), mandatory Supplier/Workplace labels (the #1 step in safe chemical handling), and standardized 16-section Safety Data Sheets (SDS). Canada specifically retained the Biohazardous Infectious Materials class/pictogram. On the bench: add Acid to Water in a fume hood, flush eyes ≥15 min FIRST, never touch crusty dry picric acid (explosive!), remove bloody gloves immediately + wash hands with soap and water (IPAC Canada), never recap sharps, and ship routine specimens under TDG UN3373 Category B triple packaging.",
      svgType: "whmis-safety",
      keyTakeaways: [
        "Proper chemical LABELING is the single most critical first step in handling any hazardous reagent (Biochem 100 Recall #2).",
        "Chemical splash in eyes → flush continuously ≥ 15 min FIRST (never neutralize with acid/base!), then consult SDS Section 4 and seek medical care.",
        "Dry crystallized picric acid (<10% water) is shock- and friction-sensitive: DO NOT twist the cap or move it — evacuate and call HazMat.",
        "Broken tube in spinning centrifuge → turn off, keep lid CLOSED 30 minutes for aerosols to settle, don PPE, use forceps/tongs (never fingers), disinfect (1:10 bleach), and file SF-10 incident report.",
      ],
      canadaUpdate2026: {
        title: "WHMIS 2015 / GHS Replaces Legacy WHMIS 1988 (Classes A–F)",
        legacyNote:
          "Older NAIT notes and Biochemistry CSMLS 100 Q&A recalls still reference 9-section 'MSDS' sheets and legacy WHMIS 1988 circle symbols with Classes A–F (e.g., Class D3 biohazard, Class F dangerously reactive).",
        modernRule:
          "2026 CAMLPR strictly tests Health Canada WHMIS 2015 / GHS: standardized 16-section SDS (Safety Data Sheets), red-bordered GHS diamond pictograms, signal words ('Danger' / 'Warning'), GHS Rev. 7 HPR updates, and Canada's retained Biohazardous Infectious Materials symbol.",
      },
      sourceCitation:
        "Health Canada WHMIS 2015 / Hazardous Products Regulations (GHS); Transport Canada TDG (UN3373); IPAC Canada; CAMLPR Chemistry DACUM SF-1 to SF-10 (Feb 2025).",
    },
    {
      id: "cc1-a3",
      title: "Pre-Analytical Stability: Glycolysis, Hemolysis, Light & Temperature",
      metaphorTitle: "The Leaking Bucket & Picnic Ice Chest",
      everydayParallel:
        "Think of an unspun blood tube as a warm picnic cooler packed with hungry campers holding buckets of potassium. Leave them unseparated at room temperature and they eat the glucose snacks (glycolysis) and spill potassium out of their buckets (RBC leakage/hemolysis). Meanwhile, fragile ice cream melts unless buried in ice slurry (ammonia/lactate), while bright sunlight bleaches film (bilirubin).",
      labReality:
        "Uncentrifuged whole blood loses glucose at 5–7%/hour (~0.3–0.6 mmol/L/h at 22°C); spin and separate within 2 hours (ideally ≤60 min) or draw Grey-top NaF (inhibits enolase, though full effect takes 1–2 h). Ruptured RBCs (hemolysis) leak intracellular K⁺ (~20–25× plasma), LD, AST, PO₄, and Mg²⁺ (pink/red plasma, normal Ca²⁺). Pack Ammonia, Lactate, Pyruvate, ACTH, Gastrin, PTH, and delayed blood gases immediately on an ice-water slurry (1–4°C) — NEVER chill whole blood prior to spinning for K⁺ (cold slows Na⁺/K⁺-ATPase → pseudohyperkalemia!). Shield Bilirubin and Porphyrins from light (bilirubin drops 30–50%/h in bright light). Release tourniquet within 1 min and stop fist pumping; confirm lipemic pseudohyponatremia using direct ISE or ultracentrifugation.",
      svgType: "order-of-draw",
      keyTakeaways: [
        "Delayed centrifugation = ↓ Glucose (~0.3–0.6 mmol/L/h) + ↑ K⁺ + ↑ Lactate + ↓ pH (Biochem 100 Recall #8).",
        "Ice Slurry MUST-HAVES: Ammonia, Lactate, Pyruvate, ACTH, PTH, Gastrin, delayed Blood Gases. NEVER ice whole blood before spinning for Potassium!",
        "Light-Sensitive MUST-WRAPS (foil/amber): Bilirubin (critical neonatal >256 µmol/L!), Porphyrins, Vitamins A & B6.",
        "Gross lipemia (milky serum) causes pseudohyponatremia (<136 mmol/L) on indirect ISE via solvent exclusion — resolve with direct ISE or ultracentrifugation.",
      ],
      canadaUpdate2026: {
        title: "Canadian SI Stability Thresholds & Automated HIL Indexing",
        legacyNote:
          "Older study guides quote glucose loss as '5–10 mg/dL per hour' and rely on subjective naked-eye pinkness checks for hemolysis.",
        modernRule:
          "Modern Canadian labs track glycolysis in SI units (↓ 0.3–0.6 mmol/L/h), enforce automated quantitative HIL (Hemolysis, Icterus, Lipemia) index rejection limits, and use direct ISE or ultracentrifugation to correct lipemic pseudohyponatremia.",
      },
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 2 & 5; CAMLPR Chemistry DACUM SC-4, SC-7, SC-8; Biochemistry CSMLS 100 Q&A Recall #8.",
    },
  ],
  decisionTrees: [
    {
      id: "cc1-tree-1",
      title: "Specimen Rejection & Pre-Analytical Triage Tree",
      subtitle:
        "Triage real Canadian accessioning red flags: unlabeled tubes, K₂EDTA carryover vs. hemolysis, unchilled ammonia, and prolonged tourniquet stasis.",
      dacumCodes: ["SC-2", "SC-3", "SC-4", "SC-8", "SC-9", "QA-9"],
      startNodeId: "start",
      nodes: {
        start: {
          id: "start",
          prompt:
            "You are working the central chemistry receiving bench at a Canadian hospital lab. Four incoming samples trigger immediate pre-analytical alerts. Which specimen issue will you triage first?",
          analogyHint:
            "Use your three mental gates: Bank Vault Double-Key (ID), Kitchen Spice-Jar (EDTA vs. Hemolysis), and Picnic Ice Chest / Garden Hose (Stability & Tourniquet).",
          options: [
            {
              label: "Unlabeled or mislabeled blood tube (name/PHN mismatch with requisition)",
              nextId: "id-check",
              isBestPractice: true,
              feedback:
                "Patient identification is the #1 safety gate — first determine if the sample is routine or irreplaceable.",
            },
            {
              label: "Critical K⁺ 9.2 mmol/L — distinguish K₂EDTA carryover from in-vitro hemolysis",
              nextId: "k-ca-split",
              isBestPractice: true,
              feedback:
                "Always pair K⁺ with Plasma Appearance (H-index) and Total Calcium to nail the exact pre-analytical cause.",
            },
            {
              label: "Unchilled Ammonia tube (45 min at room temp) OR 4-minute tourniquet draw",
              nextId: "stability-split",
              isBestPractice: true,
              feedback:
                "Temperature and venous stasis silently corrupt results before testing even starts.",
            },
          ],
        },
        "id-check": {
          id: "id-check",
          prompt:
            "A gold-top SST serum tube arrives with NO label inside a bag containing a requisition for 'Mr. Patel'. The ward nurse phones asking you to stick his label on it. What is your decision?",
          analogyHint:
            "Bank Vault Double-Key Rule: routine recollectable blood tubes have zero tolerance; only irreplaceable specimens (CSF, surgical biopsy) allow a physician-signed disclaimer SOP.",
          options: [
            {
              label:
                "Reject immediately (routine blood is recollectable), log in LIS, notify ward, and request a fresh properly labeled draw.",
              nextId: "term-reject-id",
              isBestPractice: true,
              feedback:
                "Spot on! Zero-tolerance rejection for unlabeled routine blood prevents fatal wrong-blood-in-tube errors.",
            },
            {
              label:
                "Let the nurse come to the lab to apply the label since she remembers drawing Mr. Patel.",
              nextId: "term-reject-id",
              isBestPractice: false,
              feedback:
                "TRAP! Never allow retrospective relabeling of an unverified routine blood tube — memory is never an acceptable substitute for bedside positive patient ID.",
            },
          ],
        },
        "k-ca-split": {
          id: "k-ca-split",
          prompt:
            "An outpatient's lithium heparin chemistry sample flags K⁺ 9.2 mmol/L (Ref: 3.5–5.1 mmol/L). Inspect the plasma H-index and Total Calcium (Ref: 2.15–2.55 mmol/L) to identify the artifact:",
          analogyHint:
            "Spice-Jar Spoon vs. Leaking Bucket: EDTA leaves plasma crystal clear while crushing Ca²⁺, Mg²⁺, and ALP; Hemolysis turns plasma pink/red while leaving Ca²⁺ normal.",
          options: [
            {
              label:
                "Plasma is CLEAR (H-index 0), Total Ca²⁺ is 0.42 mmol/L, Mg²⁺ is 0.30 mmol/L, and ALP is low.",
              nextId: "term-edta",
              isBestPractice: true,
              feedback:
                "Unmistakable K₂EDTA signature! Clear plasma rules out hemolysis, and chelated Ca²⁺/Mg²⁺/ALP proves EDTA contamination.",
            },
            {
              label:
                "Plasma is bright CHERRY-RED (H-index 4+), Total Ca²⁺ is 2.32 mmol/L, and LD/AST are markedly elevated.",
              nextId: "term-hemolysis",
              isBestPractice: true,
              feedback:
                "Textbook in-vitro hemolysis! Ruptured RBCs release free Hb (red plasma), K⁺, LD, and AST without chelating calcium.",
            },
          ],
        },
        "stability-split": {
          id: "stability-split",
          prompt:
            "Two pre-analytical handling deviations are reported at receiving. Choose the active scenario to apply the Canadian SOP:",
          analogyHint:
            "Ice Chest vs. Garden Hose: Ammonia spoils rapidly without ice slurry; prolonged venous stasis pushes water out of the vein and concentrates proteins/calcium while fist pumping releases K⁺.",
          options: [
            {
              label:
                "EDTA plasma tube for STAT Ammonia arrived at room temperature (22°C) 45 minutes after draw (no ice slurry).",
              nextId: "term-ammonia",
              isBestPractice: true,
              feedback:
                "Unchilled ammonia climbs rapidly from cellular deamination and cannot be salvaged.",
            },
            {
              label:
                "Tourniquet remained tight for 4 minutes while the patient repeatedly pumped their fist during draw for K⁺, Albumin, and Ca²⁺.",
              nextId: "term-tourniquet",
              isBestPractice: true,
              feedback:
                "Stasis >1 min causes hemoconcentration (↑ protein/albumin/Ca²⁺) and fist clenching spikes K⁺ and lactate.",
            },
          ],
        },
        "term-reject-id": {
          id: "term-reject-id",
          prompt: "Resolution reached: Unlabeled or mislabeled routine blood specimen.",
          isTerminal: true,
          outcomeTitle: "Strict Specimen Rejection & LIS Discrepancy Documentation",
          outcomeAction:
            "Reject the unlabeled or mislabeled routine blood tube immediately — never run it with a disclaimer or allow someone to relabel it retroactively. Record full discrepancy details in the LIS (SC-9, QA-9), contact the clinical unit promptly, and request a redraw verified with at least two unique patient identifiers (Full Name + DOB and/or PHN). Reserve physician-signed disclaimer SOPs strictly for irreplaceable specimens (e.g., CSF, surgical tissue, bone marrow).",
          canadaRule:
            "CAMLPR SC-3, SC-9, SC-10 & QA-9: Minimum two unique patient identifiers must match identically across patient, tube, and requisition prior to testing.",
        },
        "term-edta": {
          id: "term-edta",
          prompt: "Resolution reached: K₂EDTA additive carryover detected.",
          isTerminal: true,
          outcomeTitle: "K₂EDTA Carryover Confirmed — Hold Results & Redraw in Order",
          outcomeAction:
            "Do NOT release K⁺ 9.2 mmol/L or Ca²⁺ 0.42 mmol/L — reporting spurious criticals could trigger lethal emergency therapy in a healthy outpatient! Hold the results, document EDTA contamination in the LIS, educate the collector on CLSI GP41 order of draw (Green Heparin MUST precede Lavender K₂EDTA; never pour blood between tubes), and request an immediate redraw.",
          canadaRule:
            "CLSI GP41 & CAMLPR SC-1/SC-9: Clear plasma + ↑↑ K⁺ (>7 mmol/L) + ↓↓ Ca²⁺ (<1.0 mmol/L) + ↓ Mg²⁺/ALP = K₂EDTA contamination.",
        },
        "term-hemolysis": {
          id: "term-hemolysis",
          prompt: "Resolution reached: In-vitro hemolysis confirmed.",
          isTerminal: true,
          outcomeTitle: "In-Vitro Hemolysis — Reject Affected Analytes & Request Gentle Redraw",
          outcomeAction:
            "Suppress and reject hemolysis-sensitive results (K⁺, LD, AST, Mg²⁺, phosphate, iron) whenever the automated H-index exceeds method limits — never release a dangerously false high K⁺ with just a footnote! Notify the unit for a gentle redraw (appropriate needle gauge, avoid forceful syringe draw or vigorous shaking). If a cleanly redrawn specimen remains hemolyzed with depleted haptoglobin, suspect true IN-VIVO hemolysis and alert the physician.",
          canadaRule:
            "CAMLPR SC-4 & Bishop 9th Ed.: RBC intracellular K⁺ is ~20–25× plasma; quantify via automated H-index and reject above cutoff.",
        },
        "term-ammonia": {
          id: "term-ammonia",
          prompt: "Resolution reached: Unchilled ammonia temperature violation.",
          isTerminal: true,
          outcomeTitle: "Temperature Violation — Reject Unchilled Ammonia Specimen",
          outcomeAction:
            "Reject the unchilled tube immediately and request a fresh STAT collection into a pre-chilled EDTA (or heparin per SOP) tube submerged right away in an ice-water slurry (1–4°C), delivered immediately, and centrifuged cold within 15–30 minutes. Warm standing causes rapid cellular amino acid deamination, creating falsely elevated ammonia that mimics hepatic encephalopathy.",
          canadaRule:
            "CAMLPR SC-4 & SC-7: Ammonia, lactate, pyruvate, and ACTH require immediate ice-slurry cooling; conversely, NEVER chill whole blood prior to spinning for K⁺.",
        },
        "term-tourniquet": {
          id: "term-tourniquet",
          prompt: "Resolution reached: Prolonged tourniquet stasis and fist pumping.",
          isTerminal: true,
          outcomeTitle: "Venous Stasis & Fist Pumping Artifact — Recollect Properly",
          outcomeAction:
            "Reject and recollect affected chemistry analytes (K⁺, lactate, total calcium, albumin, total protein, cholesterol). Coach the collector to release the tourniquet within 1 minute (as soon as blood flow begins) and prohibit fist clenching/pumping, which releases forearm muscle potassium and elevates K⁺ by up to 1.0–1.5 mmol/L.",
          canadaRule:
            "CLSI GP41 & CAMLPR SC-1: Tourniquet time must be < 1 minute without fist pumping to prevent hemoconcentration and pseudohyperkalemia.",
        },
      },
    },
    {
      id: "cc1-tree-2",
      title: "Chemical Splash, Broken Centrifuge Tube & Acid Spill Emergency Tree",
      subtitle:
        "Execute exact Canadian CAMLPR laboratory emergency protocols under WHMIS 2015/GHS, IPAC Canada, and SF-1 through SF-10.",
      dacumCodes: ["SF-1", "SF-4", "SF-5", "SF-8", "SF-9", "SF-10"],
      startNodeId: "start",
      nodes: {
        start: {
          id: "start",
          prompt:
            "A high-priority safety incident just happened on the Clinical Chemistry bench! Choose the active emergency to follow the exact Canadian response sequence:",
          analogyHint:
            "Remember the three golden reflexes: Flush FIRST (15 min), Settle Aerosols FIRST (30 min lid closed), and NEVER touch dry explosive picric acid.",
          options: [
            {
              label: "Corrosive reagent splashed directly into a coworker's eyes",
              nextId: "eye-branch",
              isBestPractice: true,
              feedback: "Immediate flushing saves eyesight — act before reading paperwork!",
            },
            {
              label: "Sharp cracking sound inside a spinning benchtop centrifuge",
              nextId: "centrifuge-branch",
              isBestPractice: true,
              feedback: "Aerosol containment comes first — power off and do NOT pop the lid!",
            },
            {
              label: "Acid prep/spill, crusty dry picric acid bottle, or bloody gloves during spill cleanup",
              nextId: "chem-branch",
              isBestPractice: true,
              feedback: "Check the specific chemical or biological hazard to select the exact SOP.",
            },
          ],
        },
        "eye-branch": {
          id: "eye-branch",
          prompt:
            "Concentrated sodium hydroxide reagent splashes into a technologist's eyes beside the chemistry analyzer. What is your FIRST immediate step?",
          analogyHint:
            "Put out the fire on the person BEFORE reading the manual or trying chemical tricks!",
          options: [
            {
              label:
                "Escort immediately to the eyewash station, hold eyelids open, and flush continuously with water for at least 15 minutes.",
              nextId: "term-eyewash",
              isBestPractice: true,
              feedback:
                "Correct! Continuous 15-minute flushing immediately dilutes and washes away the caustic alkali.",
            },
            {
              label:
                "Read Section 4 of the SDS first, rinse with dilute acetic acid to neutralize the base, then flush with water for 2 minutes.",
              nextId: "term-eyewash",
              isBestPractice: false,
              feedback:
                "DANGER! Never neutralize chemical splashes in eyes (exothermic heat worsens corneal burns) and never delay flushing to look up an SDS first!",
            },
          ],
        },
        "centrifuge-branch": {
          id: "centrifuge-branch",
          prompt:
            "A glass serum tube shatters inside a spinning centrifuge. You immediately turn off and unplug the centrifuge. What must you do NEXT?",
          analogyHint:
            "Dust storm inside a sealed snow globe: opening right away blasts infectious aerosols straight into the room.",
          options: [
            {
              label:
                "Keep the lid tightly CLOSED for 30 minutes (post warning sign) to let aerosols settle, then open with full PPE and forceps.",
              nextId: "term-centrifuge",
              isBestPractice: true,
              feedback:
                "Exact Canadian biosafety standard! 30-minute settling + mechanical tools (forceps/tongs) prevents aerosol inhalation and cuts.",
            },
            {
              label:
                "Open the lid as soon as the rotor stops and pick up the large glass shards carefully using double-gloved fingers.",
              nextId: "term-centrifuge",
              isBestPractice: false,
              feedback:
                "Double safety violation! Opening immediately exposes you to aerosols, and NEVER handle broken glass with fingers — use forceps, tongs, or brush/dustpan.",
            },
          ],
        },
        "chem-branch": {
          id: "chem-branch",
          prompt: "Identify the exact bench hazard to apply the right Canadian safety control:",
          analogyHint:
            "Acid goes into Water (A→W), dry yellow picric acid behaves like a shock-sensitive landmine, and bloody gloves come off immediately.",
          options: [
            {
              label: "Diluting concentrated H₂SO₄ or cleaning up an acid spill on the bench",
              nextId: "term-acid",
              isBestPractice: true,
              feedback: "Always add Acid slowly into Water in a fume hood; neutralize spills per SDS Section 6.",
            },
            {
              label: "Finding an old bottle of Jaffe reagent picric acid dried into yellow crusts on the cap",
              nextId: "term-picric",
              isBestPractice: true,
              feedback: "STOP! Never twist the cap — dry picric acid is shock- and friction-explosive!",
            },
            {
              label: "Gloves become visibly bloody while cleaning a patient blood spill",
              nextId: "term-blood-gloves",
              isBestPractice: true,
              feedback: "Immediate glove removal + soap-and-water hand hygiene (IPAC Canada) before resuming cleanup.",
            },
          ],
        },
        "term-eyewash": {
          id: "term-eyewash",
          prompt: "Resolution reached: Ocular chemical splash protocol.",
          isTerminal: true,
          outcomeTitle: "Flush Eyes ≥ 15 Minutes → SDS Section 4 & Medical Care → Incident Report",
          outcomeAction:
            "Flush continuously at an ANSI-compliant eyewash station for at least 15 minutes, rolling eyes and holding eyelids open (remove contact lenses while flushing if safe). Have a colleague retrieve Section 4 (First-Aid Measures) of the 16-section WHMIS 2015 SDS while flushing continues, obtain prompt emergency medical assessment, and complete a formal workplace incident report (SF-10).",
          canadaRule:
            "CAMLPR SF-5, SF-8 & SF-10: Minimum 15-minute continuous eyewash flush first; never chemically neutralize eyes/skin; follow 16-section SDS.",
        },
        "term-centrifuge": {
          id: "term-centrifuge",
          prompt: "Resolution reached: Broken tube inside spinning centrifuge.",
          isTerminal: true,
          outcomeTitle: "30-Minute Closed-Lid Aerosol Settle → PPE + Forceps → Disinfect & Report",
          outcomeAction:
            "Leave the powered-off centrifuge CLOSED for 30 minutes with a warning sign posted. Don full PPE (lab coat, utility/double gloves, eye/face protection), open cautiously, and remove broken glass strictly with forceps, tongs, or brush/dustpan into a puncture-resistant sharps container — NEVER with gloved fingers. Decontaminate cups and chamber with freshly diluted 1:10 household bleach (~0.5% NaOCl) or approved non-corrosive virucidal disinfectant per SOP, then file an incident report (SF-10).",
          canadaRule:
            "CAMLPR SF-4, SF-6, SF-7 & SF-9: Sealed safety cups + 30-min aerosol wait + mechanical sharps removal protect against bloodborne aerosols and percutaneous injury.",
        },
        "term-acid": {
          id: "term-acid",
          prompt: "Resolution reached: Corrosive acid dilution and spill protocol.",
          isTerminal: true,
          outcomeTitle: "Add Acid to Water (A→W) in Fume Hood & Neutralize Spill Per SDS",
          outcomeAction:
            "When preparing dilute acid, ALWAYS add Acid slowly INTO Water ('Do what you oughta, add acid to water') inside a certified chemical fume hood wearing chemical-resistant gloves, apron, and face shield — adding water to concentrated acid causes violent exothermic splashing. For acid spills, isolate the zone, consult Section 6 (Accidental Release Measures) of the 16-section SDS, apply an appropriate acid neutralizer/spill kit (e.g., sodium bicarbonate), and dispose as hazardous chemical waste.",
          canadaRule:
            "CAMLPR SF-4, SF-5 & SF-9: Corrosive chemicals carry the red-bordered GHS Corrosion pictogram; follow SDS Sections 6 & 8.",
        },
        "term-picric": {
          id: "term-picric",
          prompt: "Resolution reached: Dry crystallized picric acid explosion hazard.",
          isTerminal: true,
          outcomeTitle: "DO NOT TOUCH or Twist Cap! Evacuate Area & Call HazMat",
          outcomeAction:
            "NEVER move, bump, scrape, or unscrew a dried or crusty bottle of picric acid (2,4,6-trinitrophenol, used in classical Jaffe creatinine reagents and Bouin's fixative). When water content drops below 10%, picric acid and metallic picrate salts on cap threads become highly shock- and friction-sensitive explosives that can detonate on turning the lid! Evacuate and isolate the area immediately, notify the lab safety officer, and contact specialized HazMat disposal.",
          canadaRule:
            "CAMLPR SF-5 & SF-8: Store picric acid wetted with ≥10–30% water, inspect regularly, and treat dry crystals as an active explosive hazard.",
        },
        "term-blood-gloves": {
          id: "term-blood-gloves",
          prompt: "Resolution reached: Bloody gloves during biohazard spill cleanup.",
          isTerminal: true,
          outcomeTitle: "Remove Bloody Gloves Immediately → Soap & Water Wash → Fresh Gloves",
          outcomeAction:
            "Immediately remove the bloody gloves using safe doffing technique (avoid snapping), wash hands thoroughly with soap and water (IPAC Canada mandates soap and water rather than alcohol rub when hands are visibly soiled or potentially blood-contaminated), put on a fresh pair of gloves, and finish decontaminating the spill using absorbent towels followed by freshly diluted 1:10 household bleach (~0.5% NaOCl) for the SOP contact time (typically 10 minutes). Never wash disposable gloves for reuse.",
          canadaRule:
            "CAMLPR SF-1, SF-2, SF-7 & SF-9 (Biochem 100 Recall #3): Immediately remove bloody gloves and perform hand hygiene; dispose of contaminated materials as biohazard waste.",
        },
      },
    },
  ],
  cheatSheet: [
    {
      category: "WHMIS 2015 / GHS Hazard System",
      rule: "Standardized 16-section SDS (Safety Data Sheet), red-bordered GHS diamond pictograms, 2 signal words ('Danger' > 'Warning'), Supplier/Workplace Labels (#1 step in safe chemical handling), plus Canada-retained Biohazardous Infectious Materials class.",
      siValue: "16 SDS sections · 2 signal words",
      examTrap:
        "Legacy WHMIS 1988 Classes A–F (e.g., Class D3 biohazard, Class F reactive) and 9-section 'MSDS' appear in older NAIT/CSMLS banks — ALWAYS pick WHMIS 2015/GHS terms and 16-section SDS on the 2026 CAMLPR.",
      is2026Update: true,
    },
    {
      category: "CLSI GP41 / Canadian Order of Draw",
      rule: "1. Blood Culture (sterile yellow SPS) → 2. Light Blue (3.2% Na Citrate) → 3. Red / Gold SST (clot activator ± gel) → 4. Green (Li/Na Heparin) → 5. Lavender (K₂EDTA) → 6. Grey (NaF/K-Oxalate).",
      siValue: "9:1 blood:citrate ratio (≥90% full)",
      examTrap:
        "Lavender before Green/Red transfers K₂EDTA → clear plasma with ↑↑ K⁺ (>7.0 mmol/L), ↓↓ Ca²⁺ (<1.0 mmol/L), ↓ Mg²⁺, ↓ ALP. Butterfly draw with Light Blue first requires a discard tube to clear tubing air!",
    },
    {
      category: "Glycolysis & Centrifugation Delay",
      rule: "Living RBCs/WBCs consume glucose continuously in unseparated blood; centrifuge and separate within 2 hours (ideally 30–60 min) or use Grey-top NaF (inhibits enolase; takes 1–2 h for full block).",
      siValue: "↓ 0.3–0.6 mmol/L/h (5–7%/h at 22°C)",
      examTrap:
        "Biochem 100 Recall #8: Delayed processing causes DECREASED glucose (plus gradual ↑ K⁺, ↑ lactate, ↓ pH) — NOT decreased K⁺ or increased pH!",
    },
    {
      category: "Hemolysis vs. Venous Stasis vs. Chilling K⁺",
      rule: "Hemolysis leaks RBC K⁺ (~20–25× plasma), LD, AST, PO₄, Mg²⁺ (pink/red plasma, normal Ca²⁺). Tourniquet >1 min causes hemoconcentration (↑ protein, albumin, total Ca²⁺, cholesterol); fist pumping spikes K⁺ & lactate.",
      siValue: "K⁺ 3.5–5.1 · Ca²⁺ 2.15–2.55 mmol/L",
      examTrap:
        "NEVER chill whole blood on ice before spinning for K⁺! Cold inhibits the RBC Na⁺/K⁺-ATPase pump → K⁺ leaks out into CLEAR plasma (pseudohyperkalemia).",
    },
    {
      category: "Ice-Slurry & Light-Sensitive Analytes",
      rule: "Immediate Ice-Water Slurry (1–4°C): Ammonia, Lactate, Pyruvate, Blood Gases (>30 min delay), ACTH, Gastrin, PTH. Protect from Light (foil/amber): Bilirubin, Porphyrins, Vitamins A & B6.",
      siValue: "Bilirubin loss: 30–50%/h in bright light",
      examTrap:
        "Leaving a neonatal bilirubin tube under bench lights rapidly photodegrades bilirubin (neonate critical >256 µmol/L), risking missed kernicterus! Unchilled ammonia (>15–30 min) must be rejected.",
    },
    {
      category: "Patient ID & Legal Chain of Custody",
      rule: "Verify ≥2 unique patient identifiers (Full Name + DOB and/or PHN) matching patient wristband/verbal ID, tube, and requisition. Legal specimens (SC-5): documented consent or court warrant, tamper-evident seals, unbroken chronological transfer signatures.",
      siValue: "≥2 unique IDs · 0% tolerance routine blood",
      examTrap:
        "NEVER use an alcohol swab for forensic blood ethanol — use aqueous benzalkonium chloride or soap/water! Never relabel an unlabeled routine blood tube by phone (physician disclaimer applies ONLY to irreplaceable specimens like CSF/biopsy).",
    },
    {
      category: "Emergency Safety & Decontamination",
      rule: "Eye splash: flush ≥15 min FIRST (no neutralizers). Broken centrifuge tube: power off, lid CLOSED 30 min, PPE + forceps (never fingers). Acid dilution: Acid → Water in fume hood. Bloody gloves: remove immediately + soap/water wash. Sharps: never recap.",
      siValue: "≥15 min flush · 30 min lid · 1:10 bleach",
      examTrap:
        "Dry crusty picric acid (<10% water) is shock-explosive — NEVER twist the cap! IPAC Canada requires soap and water (not alcohol hand rub) when hands are visibly soiled.",
    },
    {
      category: "TDG Packaging, HIL Lipemia & Amended Reports",
      rule: "Routine diagnostic specimens ship as TDG UN3373 Category B in triple packaging (leakproof primary + leakproof secondary/absorbent + rigid outer). Severe lipemia causes pseudohyponatremia on indirect ISE → confirm via direct ISE or ultracentrifugation. Released error → phone clinician + issue traceable amended report (QA-3).",
      siValue: "UN3373 (Cat B) · Na⁺ 136–145 mmol/L",
      examTrap:
        "Indirect ISE dilutes lipemic plasma, causing electrolyte exclusion (false low Na⁺) — direct ISE measures undiluted plasma water accurately. Accessing any patient LIS record outside circle of care violates PHIPA/PIPEDA (PR-1).",
      is2026Update: true,
    },
  ],
  questions: [
    {
      id: "cc1-q1",
      discipline: "chemistry",
      moduleId: "cc-1",
      dacumDomain: "SF",
      dacumCode: "SF-5",
      stem: "A technologist is preparing a corrosive chemistry reagent and needs authoritative Canadian instructions on first-aid measures, compatible PPE, and spill containment. Under current WHMIS 2015 / GHS regulations, what is the single most critical first step in handling the container and where are these hazard details located?",
      options: [
        "Verify the container has a WHMIS 1988 Class E label and consult the 9-section Material Safety Data Sheet (MSDS)",
        "Confirm the container's WHMIS 2015 / GHS label identity first and consult its standardized 16-section Safety Data Sheet (SDS)",
        "Check the Bloodborne Pathogen Standard binder and confirm the container displays an NFPA diamond",
        "Consult the Laboratory Policy Manual and verify the technologist's annual proficiency testing log",
      ],
      correctIndex: 1,
      analogyRationale:
        "Think of Airport Security Signage: proper labeling is step #1 because an unlabeled clear bottle could be deionized water, methanol, or concentrated acid—without a valid WHMIS 2015/GHS label you cannot even pull the matching 16-section Safety Data Sheet (SDS) for spill (Section 6), PPE (Section 8), and first-aid (Section 4) guidance.",
      distractorNotes: [
        "Option A uses obsolete legacy WHMIS 1988 letter classes (Class E) and 9-section MSDS terminology replaced by WHMIS 2015/GHS.",
        "Option C mixes US-centric Bloodborne Pathogen Standards and NFPA fire diamonds, which do not replace Canadian WHMIS 2015 SDS chemical safety requirements.",
        "Option D refers to administrative policy and proficiency logs, neither of which provides chemical-specific hazard, spill, or first-aid procedures.",
      ],
      sourceCitation:
        "Health Canada WHMIS 2015 / HPR; CAMLPR Chemistry DACUM SF-5; Biochemistry CSMLS 100 Q&A Recalls #1 & #2.",
      is2026Update: true,
      canadaUpdateNote:
        "Older Canadian recalls still say 'MSDS' and WHMIS 1988 Classes A–F. On the 2026 CAMLPR exam, always select WHMIS 2015 / GHS labels and standardized 16-section Safety Data Sheets (SDS).",
      difficulty: "foundational",
    },
    {
      id: "cc1-q2",
      discipline: "chemistry",
      moduleId: "cc-1",
      dacumDomain: "SF",
      dacumCode: "SF-3",
      stem: "A rural Canadian clinic must courier routine diagnostic patient serum tubes (suspected diabetes and renal panel) by road to a regional hospital laboratory, while updating its safety posters from legacy WHMIS 1988. Which statement correctly reflects current Canadian TDG and WHMIS 2015/GHS rules?",
      options: [
        "Ship as UN2814 Category A in a single zip-top bag; WHMIS 2015 eliminated the biohazard symbol completely in Canada",
        "Ship as UN3373 Biological Substance, Category B in triple packaging; WHMIS 2015 uses red-bordered GHS pictograms while Canada retained the Biohazardous Infectious Materials class",
        "Ship as Exempt Human Specimen with no outer box; WHMIS 2015 still classifies biohazards as Class D, Division 3",
        "Ship as UN3373 Category B wrapped only in bubble wrap; WHMIS 2015 uses 'Caution' and 'Extreme' as its two signal words",
      ],
      correctIndex: 1,
      analogyRationale:
        "Like international airport signage paired with secure cargo boxing, Canada aligned WHMIS 2015 with red-bordered GHS diamond pictograms ('Danger' / 'Warning') while specifically retaining the Biohazardous Infectious Materials symbol. Under Transport Canada TDG, routine diagnostic patient specimens travel as UN3373 Biological Substance, Category B inside compliant triple packaging (leak-proof primary + leak-proof secondary with absorbent + rigid outer box).",
      distractorNotes: [
        "Option A misclassifies routine chemistry serum as UN2814 Category A (reserved for high-consequence pathogens like Ebola/Lassa) and falsely claims Canada dropped the biohazard symbol.",
        "Option C uses obsolete WHMIS 1988 'Class D, Division 3' terminology and omits rigid outer packaging required for TDG UN3373.",
        "Option D omits required triple packaging and cites incorrect signal words (WHMIS 2015/GHS uses strictly 'Danger' and 'Warning').",
      ],
      sourceCitation:
        "Transport Canada TDG Regulations (UN3373); Health Canada WHMIS 2015 / GHS; CAMLPR Chemistry DACUM SF-3 & SF-5.",
      is2026Update: true,
      canadaUpdateNote:
        "Canada retained the Biohazardous Infectious Materials class under WHMIS 2015 even though international GHS excludes biohazards, and enforces TDG UN3373 triple packaging for diagnostic transport.",
      difficulty: "applied",
    },
    {
      id: "cc1-q3",
      discipline: "chemistry",
      moduleId: "cc-1",
      dacumDomain: "SF",
      dacumCode: "SF-1",
      stem: "While cleaning up a spilled patient serum tube on the pre-analytical counter, an MLT notices their nitrile gloves have become visibly bloody, and also spots an uncapped used venipuncture needle lying on the tray. What is the correct immediate sequence of safety actions?",
      options: [
        "Immediately remove the bloody gloves carefully, wash hands thoroughly with soap and water, don fresh gloves, and place the sharp directly into a puncture-resistant sharps container without recapping",
        "Wash the bloody gloves with soap and warm water to keep using them, then carefully recap the needle with two hands before placing it in biohazard red-bag waste",
        "Apply alcohol-based hand sanitizer directly over the visibly bloody gloves, then bend the needle tip before dropping it in the sharps bin",
        "Finish disinfecting the entire counter with the bloody gloves on, then remove gloves and use alcohol hand rub without soap and water",
      ],
      correctIndex: 0,
      analogyRationale:
        "Routine practices (universal precautions) treat every drop of blood as potentially infectious: compromised or bloody gloves come off immediately, visibly soiled hands require soap and water (IPAC Canada—alcohol rub does not penetrate organic soil), and contaminated sharps NEVER get recapped, bent, or tossed in soft bags—straight into a puncture-resistant, leak-proof sharps container!",
      distractorNotes: [
        "Option B violates three cardinal rules: never wash disposable gloves for reuse, never recap contaminated needles, and never put sharps into soft biohazard bags.",
        "Option C is dangerous: never sanitize disposable gloves, and bending/breaking needles causes severe needlestick injuries.",
        "Option D spreads blood contamination across the bench and relies on alcohol rub when soap and water is mandatory for visibly soiled or blood-exposed hands.",
      ],
      sourceCitation:
        "IPAC Canada Hand Hygiene Guidelines; CAMLPR Chemistry DACUM SF-1, SF-2 & SF-6; Biochemistry CSMLS 100 Q&A Recalls #3 & #4.",
      difficulty: "foundational",
    },
    {
      id: "cc1-q4",
      discipline: "chemistry",
      moduleId: "cc-1",
      dacumDomain: "SF",
      dacumCode: "SF-8",
      stem: "While centrifuging unsealed glass serum tubes at 3,000 rpm, you hear a sharp crack inside the closed benchtop centrifuge. You immediately turn off and unplug the unit. What is the mandatory next step?",
      options: [
        "Open the lid as soon as the rotor stops spinning, spray 70% ethanol inside, and lift out large glass shards with double-gloved fingers",
        "Restart the centrifuge for 30 seconds at low speed to push broken fragments to the bottom of the bucket before opening",
        "Leave the centrifuge lid tightly closed for 30 minutes to let infectious aerosols settle, then wear full PPE and remove glass strictly with forceps or tongs before disinfecting",
        "Carry the closed centrifuge into the hallway fume hood immediately and dump the rotor buckets directly into regular garbage",
      ],
      correctIndex: 2,
      analogyRationale:
        "Picture a dust storm trapped inside a sealed snow globe: popping the lid early blasts invisible infectious blood aerosols straight into your breathing zone! Turning off the unit and waiting 30 full minutes with the lid CLOSED lets aerosols settle safely; then full PPE plus forceps/tongs (never gloved fingers!) protects you from percutaneous glass cuts before 1:10 bleach/approved disinfection and SF-10 incident reporting.",
      distractorNotes: [
        "Option A exposes staff to airborne bloodborne aerosols immediately and risks severe glass-cut exposure by using fingers instead of forceps.",
        "Option B worsens aerosolization and mechanical rotor damage.",
        "Option D spreads hazard during transport and improperly disposes of blood-contaminated sharps in regular trash.",
      ],
      sourceCitation:
        "PHAC Canadian Biosafety Standard (3rd Ed.); Bishop Clinical Chemistry 9th Ed. (2023), Ch. 1; CAMLPR Chemistry DACUM SF-4, SF-8, SF-9 & SF-10.",
      difficulty: "case",
    },
    {
      id: "cc1-q5",
      discipline: "chemistry",
      moduleId: "cc-1",
      dacumDomain: "SF",
      dacumCode: "SF-5",
      stem: "During a chemistry storage audit, you discover an old bottle of picric acid (formerly used for manual Jaffe creatinine assays) whose liquid has evaporated, leaving dry yellow crystals crusted around the cap threads. In the same shift, a student asks how to dilute concentrated sulfuric acid. Which paired response is correct?",
      options: [
        "Moisten the picric acid cap with hot water and gently twist it open; add water slowly into concentrated sulfuric acid on an open bench",
        "Do NOT touch, move, or unscrew the dry picric acid bottle—isolate the area and contact HazMat; dilute concentrated sulfuric acid by adding Acid slowly into Water inside a fume hood",
        "Sweep the dry yellow picric acid crystals into a metal dustpan for chemical waste; add acid and water simultaneously inside a Class II BSC",
        "Neutralize the dry picric acid bottle with sodium bicarbonate before opening; pour water rapidly into acid while wearing safety glasses only",
      ],
      correctIndex: 1,
      analogyRationale:
        "Dry picric acid (<10% water) forms shock- and friction-sensitive explosive crystals—twisting that crusty cap acts like stepping on a landmine, so DO NOT TOUCH IT and call HazMat! For concentrated acid dilution, remember the kitchen hot-oil rule: 'Do what you oughta, add Acid to Water' slowly inside a chemical fume hood (never a recirculating BSC!).",
      distractorNotes: [
        "Option A triggers two catastrophic hazards: twisting a dry picric acid cap can detonate it, and adding water to concentrated acid causes violent exothermic splattering.",
        "Option C creates friction/metal picrate detonation hazard (metal dustpan!) and misuses a Class II Biological Safety Cabinet (which recirculates volatile chemical vapors instead of exhausting them like a chemical fume hood).",
        "Option D risks detonation by disturbing dry picric acid and causes severe acid burns from pouring water into concentrated acid.",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 1; Health Canada WHMIS 2015; CAMLPR Chemistry DACUM SF-4, SF-5 & SF-8.",
      difficulty: "applied",
    },
    {
      id: "cc1-q6",
      discipline: "chemistry",
      moduleId: "cc-1",
      dacumDomain: "SC",
      dacumCode: "SC-1",
      stem: "Using a winged butterfly infusion set, a phlebotomist must collect the following five tests from one venipuncture: Blood Cultures, INR (Light Blue), STAT Electrolytes (Green Lithium Heparin), CBC (Lavender K₂EDTA), and Fasting Glucose (Grey NaF/K-Oxalate). Which collection order follows CLSI GP41 Canadian standards?",
      options: [
        "Blood Cultures → Light Blue (Na Citrate) → Green (Heparin) → Lavender (K₂EDTA) → Grey (NaF/K-Oxalate)",
        "Light Blue (Na Citrate) → Blood Cultures → Lavender (K₂EDTA) → Green (Heparin) → Grey (NaF/K-Oxalate)",
        "Blood Cultures → Lavender (K₂EDTA) → Light Blue (Na Citrate) → Green (Heparin) → Grey (NaF/K-Oxalate)",
        "Discard tube → Green (Heparin) → Light Blue (Na Citrate) → Grey (NaF/K-Oxalate) → Blood Cultures",
      ],
      correctIndex: 0,
      analogyRationale:
        "Kitchen Spice-Jar Tasting Spoon! Blood Cultures ALWAYS go first to prevent microbial/additive contamination—and bonus: drawing blood cultures first automatically purges the air out of the butterfly tubing, so the Light Blue sodium citrate tube drawn second fills properly to its strict 9:1 ratio without needing an extra discard tube! Then Chemistry Green (Heparin) precedes Lavender (K₂EDTA), finishing with Grey (NaF/K-Oxalate).",
      distractorNotes: [
        "Option B contaminates blood cultures with citrate/non-sterile stoppers and puts Lavender K₂EDTA ahead of Green Heparin, ruining electrolytes.",
        "Option C places Lavender K₂EDTA second, contaminating both coagulation (chelated Ca²⁺ prolongs INR) and chemistry (↑↑K⁺, ↓↓Ca²⁺).",
        "Option D puts Heparin ahead of Light Blue (heparin carryover falsely prolongs coagulation) and draws blood cultures dead last.",
      ],
      sourceCitation:
        "CLSI GP41 (7th Ed.); Bishop Clinical Chemistry 9th Ed. (2023), Ch. 2; CAMLPR Chemistry DACUM SC-1.",
      difficulty: "applied",
    },
    {
      id: "cc1-q7",
      discipline: "chemistry",
      moduleId: "cc-1",
      dacumDomain: "EI",
      dacumCode: "SC-9",
      stem: "An asymptomatic outpatient's lithium heparin plasma is completely clear (Hemolysis Index = 0), yet automated chemistry returns: Na⁺ 141 mmol/L (136–145), K⁺ 9.1 mmol/L (3.5–5.1), Total Ca²⁺ 0.44 mmol/L (2.15–2.55), Mg²⁺ 0.32 mmol/L (0.65–1.05), and ALP 18 U/L (40–130). What is the most likely explanation and appropriate MLT action?",
      options: [
        "Acute tumour lysis syndrome; immediately phone the critical potassium and calcium values to the family physician",
        "Severe in-vitro hemolysis from a narrow-gauge needle; release results with a 'hemolyzed specimen' comment",
        "Specimen was chilled on ice before centrifugation; warm the tube to 37°C and re-run the same plasma",
        "K₂EDTA contamination (order-of-draw error or tube decanting); hold results, document in LIS, and request an immediate redraw",
      ],
      correctIndex: 3,
      analogyRationale:
        "Look at the Kitchen Spice-Jar fingerprint: an awake outpatient cannot survive a true K⁺ of 9.1 mmol/L with Ca²⁺ of 0.44 mmol/L! Clear plasma (H-index 0) rules out hemolysis, while dipotassium EDTA simultaneously dumps massive K⁺ into plasma AND chelates divalent cations (Ca²⁺, Mg²⁺) plus strips Zn²⁺/Mg²⁺ cofactors off ALP. Never release lethal fake criticals—hold, log, and redraw!",
      distractorNotes: [
        "Option A would trigger dangerous emergency hyperkalemia/IV calcium treatment in a healthy outpatient with an artifact incompatible with life.",
        "Option B is contradicted by the H-index of 0 (clear plasma) and the impossibly low calcium (0.44 mmol/L), which hemolysis does not cause.",
        "Option C (chilling whole blood) can raise K⁺ slightly via Na⁺/K⁺-ATPase slowdown, but NEVER drops Total Ca²⁺ to 0.44 mmol/L or chelates Mg²⁺ and ALP.",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 2; CLSI GP41; CAMLPR Chemistry DACUM SC-9 & EI.",
      is2026Update: true,
      canadaUpdateNote:
        "Recognize EDTA contamination instantly in Canadian SI units: K⁺ > 7.0 mmol/L paired with Total Ca²⁺ < 1.0 mmol/L (normal Ca²⁺ 2.15–2.55 mmol/L) in clear plasma.",
      difficulty: "case",
    },
    {
      id: "cc1-q8",
      discipline: "chemistry",
      moduleId: "cc-1",
      dacumDomain: "SC",
      dacumCode: "SC-4",
      stem: "A clinic courier delivers an uncentrifuged SST serum tube that sat at room temperature (22°C) for 4.5 hours after venipuncture. Which pre-analytical alteration is MOST likely to occur before analysis?",
      options: [
        "Falsely decreased serum potassium and increased blood pH",
        "Falsely decreased blood glucose (~0.3–0.6 mmol/L per hour) due to ongoing cellular glycolysis",
        "Falsely increased blood glucose due to RBC breakdown releasing glycogen",
        "Falsely increased serum sodium and decreased serum lactate",
      ],
      correctIndex: 1,
      analogyRationale:
        "Remember the Leaking Bucket & Hungry Campers! As long as serum stays sitting on top of living RBCs and WBCs at room temperature, those cells keep consuming glucose via glycolysis at ~5–7% per hour (~0.3–0.6 mmol/L/h), while lactic acid builds up (lowering pH) and K⁺ slowly leaks out. Separate serum/plasma within 2 hours (ideally ≤60 min) or use Grey-top NaF (inhibits enolase).",
      distractorNotes: [
        "Option A reverses both directions: delayed processing causes potassium to INCREASE (leakage from RBCs) and pH to DECREASE (lactic acid accumulation).",
        "Option C is physiologically wrong: RBCs consume glucose rather than releasing stored glycogen into serum.",
        "Option D reverses lactate (glycolysis generates lactate, driving it UP, not down).",
      ],
      sourceCitation:
        "Biochemistry CSMLS 100 Q&A Recall #8; Bishop Clinical Chemistry 9th Ed. (2023), Ch. 2; CAMLPR Chemistry DACUM SC-4.",
      is2026Update: true,
      canadaUpdateNote:
        "Canadian CAMLPR expresses glycolysis drop in SI units: roughly 0.3–0.6 mmol/L per hour (5–7%/h at room temperature), rather than US mg/dL.",
      difficulty: "foundational",
    },
    {
      id: "cc1-q9",
      discipline: "chemistry",
      moduleId: "cc-1",
      dacumDomain: "SC",
      dacumCode: "SC-4",
      stem: "During a difficult outpatient blood draw, the tourniquet remains tied tightly for 4 minutes while the patient vigorously pumps their fist to 'bring up the vein.' Which pattern of pre-analytical artifacts is expected in the resulting serum?",
      options: [
        "Falsely decreased albumin, total protein, and total calcium due to hemodilution",
        "Falsely decreased potassium and lactate due to muscular uptake",
        "Falsely elevated total protein, albumin, and total calcium (hemoconcentration) plus falsely elevated potassium and lactate",
        "No significant effect on chemistry analytes as long as the tube is gently inverted 8 times",
      ],
      correctIndex: 2,
      analogyRationale:
        "Squeezing a leaky garden hose for >1 minute pushes pure plasma water into the interstitial tissue, concentrating large molecules and protein-bound analytes left behind (↑ total protein, ↑ albumin, ↑ total calcium, ↑ cholesterol, ↑ Hct). Meanwhile, vigorous fist pumping contracts forearm muscles and releases intracellular K⁺ (up to +1.0–1.5 mmol/L) and lactate directly into the venous draw!",
      distractorNotes: [
        "Option A reverses the physiology: venous stasis causes hemoconcentration (elevating proteins/Ca²⁺), NOT hemodilution (which happens when drawing above an active IV line).",
        "Option B reverses muscular release: fist clenching dumps potassium and lactate INTO the vein, raising both.",
        "Option D is wrong: gentle inversion prevents clotting/hemolysis but cannot reverse hemoconcentration or fist-pumping potassium release.",
      ],
      sourceCitation:
        "CLSI GP41 (7th Ed.); Bishop Clinical Chemistry 9th Ed. (2023), Ch. 2; CAMLPR Chemistry DACUM SC-1 & SC-4.",
      difficulty: "case",
    },
    {
      id: "cc1-q10",
      discipline: "chemistry",
      moduleId: "cc-1",
      dacumDomain: "SC",
      dacumCode: "SC-7",
      stem: "Four STAT chemistry tubes arrive at central receiving. Which pre-analytical handling protocol is INCORRECT and risks producing a false critical result?",
      options: [
        "Packing an uncentrifuged SST whole-blood tube for serum potassium directly in an ice-water slurry for 2 hours prior to spinning",
        "Placing an EDTA plasma tube for STAT ammonia immediately into an ice-water slurry (1–4°C) for rapid cold centrifugation",
        "Wrapping a neonatal total bilirubin microtainer tightly in aluminum foil immediately after heel-stick collection",
        "Transporting a grey-top sodium fluoride/potassium oxalate tube for venous lactate on an ice-water slurry",
      ],
      correctIndex: 0,
      analogyRationale:
        "Classic Picnic Ice Chest trap! NEVER chill uncentrifuged whole blood prior to spinning for potassium: cold temperatures inhibit the RBC Na⁺/K⁺-ATPase membrane pump, allowing potassium to leak out of intact cells into clear plasma and producing pseudohyperkalemia! By contrast, ammonia and lactate MUST be iced immediately, and neonatal bilirubin MUST be light-shielded (loses 30–50%/h in light).",
      distractorNotes: [
        "Option B is CORRECT practice: ammonia climbs rapidly at room temperature via cellular deamination and requires immediate ice-water slurry cooling.",
        "Option C is CORRECT practice: bilirubin photodegrades rapidly under bench lamps (neonatal critical >256 µmol/L), so foil/amber protection is mandatory.",
        "Option D is CORRECT practice: placing lactate on ice slurry prevents ongoing RBC glycolysis from generating false-high lactic acid.",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 2 & 6; CAMLPR Chemistry DACUM SC-4 & SC-7.",
      difficulty: "applied",
    },
    {
      id: "cc1-q11",
      discipline: "chemistry",
      moduleId: "cc-1",
      dacumDomain: "EI",
      dacumCode: "SC-4",
      stem: "A patient with uncontrolled hypertriglyceridemia (triglycerides 48.0 mmol/L) has grossly milky, lipemic serum. The core chemistry analyzer (indirect ISE) reports Na⁺ 124 mmol/L (Ref: 136–145 mmol/L), whereas an undiluted whole-blood analyzer (direct ISE) reports Na⁺ 139 mmol/L. What explains this discrepancy and what is the best MLT action?",
      options: [
        "In-vitro hemolysis masked by lipids; report 124 mmol/L as a critical hyponatremia immediately",
        "Dilutional hyponatremia from an IV saline infusion; average the two results and report 131 mmol/L",
        "Direct ISE is inhibited by chylomicrons; dilute the sample 1:10 in water and repeat on the indirect ISE",
        "Pseudohyponatremia caused by the electrolyte exclusion effect on indirect ISE; report sodium measured by direct ISE (or after ultracentrifugation)",
      ],
      correctIndex: 3,
      analogyRationale:
        "Picture a measuring cup half-filled with oil marbles (lipids) and half-filled with salty water: an indirect ISE scoops a fixed total volume and dilutes it assuming 93% is water, so it under-counts sodium (pseudohyponatremia)! A direct ISE dips its electrode straight into the undiluted plasma water phase and reads the true physiologic sodium (139 mmol/L); alternatively, high-speed ultracentrifugation clears the lipid layer first.",
      distractorNotes: [
        "Option A would dangerously misreport normal sodium (139 mmol/L) as severe hyponatremia (124 mmol/L), risking improper hypertonic saline therapy.",
        "Option B is invalid—never average discordant methods without resolving the analytical interference, and normal saline IV would not lower Na⁺ to 124 mmol/L.",
        "Option C is backwards: indirect ISE (not direct ISE) suffers from solvent exclusion, and extra dilution worsens the error.",
      ],
      sourceCitation:
        "Bishop Clinical Chemistry 9th Ed. (2023), Ch. 5 & Electrolytes; CAMLPR Chemistry DACUM SC-4 & EI.",
      difficulty: "case",
    },
    {
      id: "cc1-q12",
      discipline: "chemistry",
      moduleId: "cc-1",
      dacumDomain: "SC",
      dacumCode: "SC-5",
      stem: "Police officers escort a patient into a Canadian Emergency Department with a valid judicial warrant authorizing a forensic blood ethanol collection. Which protocol properly fulfills CAMLPR SC-5 legal and Chain of Custody requirements?",
      options: [
        "Cleanse skin with 70% isopropyl alcohol, verify warrant verbally without charting it, and place the tube in the routine pneumatic tube system",
        "Document the valid warrant/consent in the medical record, cleanse skin with aqueous benzalkonium chloride or soap and water (no alcohol swab), apply tamper-evident seals, and maintain unbroken signed chronological transfers",
        "Cleanse skin with ethanol-chlorhexidine, draw into a yellow-top blood culture bottle, and ask the police officer to label the tube back at the station",
        "Refuse collection because laboratory technologists are prohibited from drawing blood under a judicial warrant without the patient's family present",
      ],
      correctIndex: 1,
      analogyRationale:
        "Bank Vault Legal Lock! A 70% alcohol swab contaminates a forensic ethanol sample and gets it thrown out in court—always use an alcohol-free skin cleanser (aqueous benzalkonium chloride or soap/water). Verify and document consent or the valid warrant, apply tamper-evident seals, and maintain an unbroken Chain of Custody with exact dated, timed signatures at every handoff!",
      distractorNotes: [
        "Option A fails twice: isopropyl alcohol invalidates forensic ethanol collection, and sending legal evidence unattended through a pneumatic tube breaks the chain of custody.",
        "Option C contaminates the puncture site with ethanol, uses the wrong container (forensic ethanol typically uses grey-top NaF/K-oxalate), and violates bedside labeling rules.",
        "Option D contradicts CAMLPR SC-5 Step 2: legal collection proceeds with either informed patient consent OR a valid judicial warrant presented by an authorized official.",
      ],
      sourceCitation:
        "CAMLPR Chemistry DACUM SC-5 (Feb 2025); Bishop Clinical Chemistry 9th Ed. (2023), Ch. 2 & Toxicology.",
      difficulty: "case",
    },
    {
      id: "cc1-q13",
      discipline: "chemistry",
      moduleId: "cc-1",
      dacumDomain: "QA",
      dacumCode: "QA-9",
      stem: "An unlabeled gold-top SST tube for routine electrolytes arrives in the same biohazard bag as a labeled requisition for 'Elena Roy (DOB 1974-06-12, PHN 9012-448-221).' A ward nurse immediately phones saying she personally drew the tube 5 minutes ago and offers to come label it. What is the mandatory Canadian laboratory action?",
      options: [
        "Allow the nurse to apply the label in the lab as long as she signs the requisition",
        "Run the electrolytes immediately to avoid delaying patient care, and append a comment stating 'Tube received unlabeled'",
        "Reject the unlabeled routine blood specimen, document the discrepancy in the LIS, notify the clinical unit, and request a freshly drawn specimen verified with at least two unique patient identifiers",
        "Match the blood type against the patient's historical LIS record to confirm identity before testing",
      ],
      correctIndex: 2,
      analogyRationale:
        "Bank Vault Double-Key Zero Tolerance! Routine venous blood is easily recollectable, so no phone call or retrospective relabeling is ever permitted—that prevents catastrophic wrong-blood-in-tube harm. Log the discrepancy thoroughly in the LIS (SC-9, QA-9), inform the ward promptly, and require a properly verified redraw. (Formal physician-signed disclaimer SOPs apply ONLY to truly irreplaceable specimens such as CSF or surgical biopsies.)",
      distractorNotes: [
        "Option A violates positive patient identification—retroactive labeling away from the bedside cannot guarantee the tube belongs to Elena Roy.",
        "Option B puts the patient at direct risk of treatment based on another patient's chemistry results; comments do not validate unverified data.",
        "Option D cannot prove identity (many patients share ABO blood types) and wastes time on an unverified routine sample.",
      ],
      sourceCitation:
        "CAMLPR Chemistry DACUM SC-3, SC-9, SC-10 & QA-9 (Feb 2025); CSMLS/CAMLPR Pre-Analytical Standards.",
      difficulty: "case",
    },
    {
      id: "cc1-q14",
      discipline: "chemistry",
      moduleId: "cc-1",
      dacumDomain: "RC",
      dacumCode: "QA-3",
      stem: "Ten minutes after an automated chemistry potassium result of 6.8 mmol/L is autoverified and released to the ward, you notice the tube had gross 4+ hemolysis whose H-index flag was accidentally bypassed during an instrument reset. What is the mandatory Canadian reporting and documentation response?",
      options: [
        "Quietly delete the 6.8 mmol/L result from the LIS database so no trace remains, and wait for the next morning's routine draw",
        "Immediately telephone the ordering clinician or clinical unit to retract the erroneous critical value, issue a traceable amended/corrected report in the LIS, and document the person notified plus exact date and time",
        "Leave the original result untouched because autoverified results cannot be modified once posted to the EMR",
        "Email the lab manager at the end of the week without contacting the ward, since the nurse will probably notice it looks high",
      ],
      correctIndex: 1,
      analogyRationale:
        "An erroneous critical K⁺ of 6.8 mmol/L can trigger emergency insulin/glucose or calcium gluconate therapy within minutes! Under CAMLPR QA-3 and RC standards, you act like an air-traffic controller catching a wrong runway call: phone the clinical team IMMEDIATELY, issue a formal amended report in the LIS keeping the audit trail transparent, and document who received the correction along with the exact date and time.",
      distractorNotes: [
        "Option A violates legal medical record integrity (never erase/overwrite audit trails) and leaves the clinical team acting on a phantom critical value.",
        "Option C risks severe iatrogenic patient harm by leaving known erroneous critical data active in the EMR.",
        "Option D introduces dangerous delay on a life-threatening critical value (K⁺ > 6.2 mmol/L).",
      ],
      sourceCitation:
        "CAMLPR Chemistry DACUM QA-3 & QA-10 (Feb 2025); Bishop Clinical Chemistry 9th Ed. (2023), Quality Management.",
      difficulty: "case",
    },
    {
      id: "cc1-q15",
      discipline: "chemistry",
      moduleId: "cc-1",
      dacumDomain: "PR",
      dacumCode: "PR-1",
      stem: "During a quiet evening shift, a close coworker from another hospital department stops by the chemistry bench and asks you to quickly check her mother's fasting glucose and HbA1c results in the LIS because she is worried and forgot her patient portal password. How must you respond under Canadian professionalism and privacy standards?",
      options: [
        "Politely refuse to access or share the results because viewing patient information outside your direct circle of care violates federal/provincial privacy legislation (PHIPA/PIPEDA) and CAMLPR PR-1",
        "Look up the results on your secure LIS login and verbally tell her 'everything looks normal' without printing a copy",
        "Let her glance at your computer screen for 10 seconds since she is immediate family and also a hospital employee",
        "Text a screenshot of the glucose result to her hospital email since it stays inside the hospital network",
      ],
      correctIndex: 0,
      analogyRationale:
        "Bank Vault Privacy Rule! Your personal LIS credentials are logged and audited for every click. Under CAMLPR PR-1 and Canadian health privacy laws (provincial PHIPA/HIA and federal PIPEDA), patient records are strictly need-to-know within the authorized healthcare team—even well-meaning peeks for family members or coworkers constitute a serious reportable privacy breach. Direct her kindly to her mother's ordering clinician or official health records/patient portal.",
      distractorNotes: [
        "Option B is still an unauthorized LIS access and verbal confidentiality breach—saying 'it's normal' discloses protected health information.",
        "Option C violates physical/visual confidentiality and exposes unauthorized LIS access under your credentials.",
        "Option D creates a documented electronic privacy breach across hospital messaging systems.",
      ],
      sourceCitation:
        "CAMLPR Chemistry DACUM PR-1 & SC-6 (Feb 2025); Provincial Health Information Privacy Legislation (PHIPA/HIA) & PIPEDA.",
      difficulty: "applied",
    },
  ],
  sources: [
    "CAMLPR Clinical Chemistry Competency Profile & DACUM Table (Feb 2025): SC-1 to SC-10, SF-1 to SF-10, PR-1 to PR-7, QA-1 to QA-10",
    "Bishop ML, Fody EP, Van Siclen C, Mistler JM, Moy M. Clinical Chemistry: Principles, Techniques, and Correlations, 9th Ed. (2023)",
    "CLSI GP41 (7th Ed.): Collection of Diagnostic Venous Blood Specimens",
    "Health Canada: Workplace Hazardous Materials Information System (WHMIS 2015 / Hazardous Products Regulations — GHS Aligned)",
    "Transport Canada: Transportation of Dangerous Goods (TDG) Regulations (UN3373 Category B)",
    "IPAC Canada: Hand Hygiene & Routine Practices Guidelines",
    "Biochemistry CSMLS 100 Q&A Recalls (OCR-Verified Pre-Analytical & Safety Items)",
  ],
};
