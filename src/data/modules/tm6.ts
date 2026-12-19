import type { StudyModule } from "@/types/portal";

export const TM6_MODULE: StudyModule = {
  id: "tm-6",
  code: "TM-6",
  discipline: "transfusion",
  order: 6,
  title: "Compatibility Testing, Electronic Crossmatch & Massive Transfusion",
  subtitle:
    "Immediate-spin vs. AHG vs. CSA Z902 electronic crossmatch criteria, uncrossmatched O-neg emergency release.",
  status: "ready",
  releasePhase: 4,
  estimatedMinutes: 90,
  dacumDomains: ["SC", "PT", "RC"],
  dacumSummary:
    "SC-1, SC-3, SC-4, SC-9, SC-10 · PT-1, PT-7, PT-8, PT-9, PT-10 · RC-1, RC-2, RC-3, RC-6 (Feb 2025 CAMLPR Transfusion DACUM)",
  audioUrl: "/audio/tm-6.mp3",
  audioDurationSec: 1560,
  podcastChapters: [
    {
      index: 0,
      title: "The Airport Boarding Gate: Positive ID, Hemolysis & The 96-Hour CSA Z902 Clock",
      startSec: 0,
      analogyId: "tm6-a1",
      summary:
        "Zero-tolerance Blood Bank patient identification (2 independent identifiers, never relabeling WBIT tubes), EDTA preference and hemolysis rejection, 7-day post-transfusion storage, and CSA Z902 96-hour specimen validity vs. legacy US 72-hour textbooks.",
    },
    {
      index: 1,
      title: "Automated E-Gate vs. Full Pat-Down: Electronic, Immediate-Spin & Full AHG Crossmatch",
      startSec: 260,
      analogyId: "tm6-a1",
      treeId: "tm6-tree-1",
      summary:
        "CSA Z902 electronic crossmatch requirements (2 separate concordant ABO/Rh records, negative current screen, zero antibody history, validated LIS), Immediate-Spin ABO-only scope, and mandatory antigen-negative full 37°C/AHG crossmatch for current or historical IgG antibodies.",
    },
    {
      index: 2,
      title: "Emergency Runway Clearance: Uncrossmatched Release & Canadian O-Negative Conservation",
      startSec: 520,
      analogyId: "tm6-a2",
      treeId: "tm6-tree-2",
      summary:
        "Physician-signed emergency release authorization, pulling donor segments and completing retrospective crossmatches STAT, reserving O-negative (K-negative) RBCs for females ≤45 years and pediatrics, and issuing O-positive RBCs to males and females >45 years.",
    },
    {
      index: 3,
      title: "Massive Transfusion Protocol (MTP): 1:1:1 Balance, Lethal Triad & The Switch-Back Trap",
      startSec: 780,
      analogyId: "tm6-a2",
      treeId: "tm6-tree-2",
      summary:
        "Balanced 1:1:1 resuscitation, TXA, Canadian fibrinogen concentrate, Lethal Triad, blood warmers, citrate hypocalcemia and hyperkalemia, ABO switch-back IS crossmatch check, RBC cold-chain limits (1–6°C storage, 1–10°C shipping/return), and discarding unused autologous blood.",
    },
    {
      index: 4,
      title: "The Newborn Nursery Vault: Neonates (<4 Months), IUT & The 14-Day Canadian Irradiation Clock",
      startSec: 1040,
      analogyId: "tm6-a3",
      treeId: "tm6-tree-2",
      summary:
        "Neonatal forward-only ABO and repeat crossmatch exemption (<4 months), IUT Group O Rh-negative fresh HbS-negative CMV-seronegative rules, CBS universal leukoreduction CMV-safe policy, and CSA Z902 irradiated RBC expiry (14 days post-irradiation or 28 days from collection, whichever comes first).",
    },
    {
      index: 5,
      title: "Bench Wrap-Up & 5-Question Canadian CAMLPR Rapid-Fire Oral Drill",
      startSec: 1300,
      analogyId: "tm6-a1",
      treeId: "tm6-tree-1",
      summary:
        "High-speed 5-question oral CAMLPR review locking in CSA Z902 96-hour validity, electronic vs. full AHG crossmatch, Canadian O-positive emergency conservation, MTP switch-back traps, and the 14-day/28-day irradiated RBC clock.",
    },
  ],
  podcastTranscript: [
    // CHAPTER 0: The Airport Boarding Gate: Positive ID, Hemolysis & The 96-Hour CSA Z902 Clock (Turns 01-10)
    {
      id: "tm6-t01",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Welcome to Transfusion Medicine Module Six! Today we step up to the highest-stakes bench in the entire hospital: compatibility testing, electronic crossmatching, emergency uncrossmatched release, massive transfusion protocols, and neonatal plus intrauterine blood selection under Canadian C S A Z nine oh two standards.",
    },
    {
      id: "tm6-t02",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Dr. Maya, this is the chapter where every tiny detail feels like life or death! I remember from my study notes that older American textbooks disagree with Canada on specimen expiry times and irradiated red cell dates, so I really want to lock down the exact twenty twenty six Canadian rules.",
    },
    {
      id: "tm6-t03",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "You are thinking like a sharp Canadian M L T already, Sam! Picture compatibility testing as an international airport security gate. Before any passenger boards an aircraft, we verify identity with zero tolerance, inspect the boarding pass expiry window, and then route them either through the fast automated E-gate or a full manual security pat-down.",
    },
    {
      id: "tm6-t04",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Let us start right at the check-in desk with positive patient identification. What makes a Blood Bank specimen label acceptable, and what happens when a busy emergency nurse accidentally misspells the last name or forgets the second identifier?",
    },
    {
      id: "tm6-t05",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Here is Rule Number One of Transfusion Medicine: clerical errors and Wrong Blood in Tube kill far more patients than rare antibodies! Every tube requires at least two independent unique identifiers, like full legal name plus date of birth or personal health number, matching the requisition identically, plus collection date, time, and collector identity.",
    },
    {
      id: "tm6-t06",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Wait, what if the nurse swears she drew it herself ten minutes ago and offers to walk down to the Blood Bank to fix the label or rewrite the health card number so we do not poke the patient again?",
    },
    {
      id: "tm6-t07",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Zero tolerance, Sam! Never, ever relabel, amend, or correct a mislabeled Blood Bank tube! You reject the specimen immediately, notify the clinical team, document the noncompliance, and demand a fresh recollection with bedside two-identifier verification. One tiny shortcut on a label can hand Group A blood to a Group O patient and trigger fatal intravascular hemolysis.",
    },
    {
      id: "tm6-t08",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Locked in! Zero relabeling, ever. Now suppose the label is spotless, we centrifuge our pink-top E D T A tube, and the plasma looks cherry-pink from in-vitro hemolysis. Why do we reject hemolyzed samples for compatibility testing?",
    },
    {
      id: "tm6-t09",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Classic C A M L P R exam favorite! First, E D T A plasma is preferred over clotted serum because E D T A chelates calcium and prevents in-vitro complement attachment during refrigerator storage. Second, gross hemolysis makes a sample unacceptable because free hemoglobin masks true antibody-mediated complement hemolysis during serologic testing! You would completely miss a lethal hemolytic antibody reacting in your tube.",
    },
    {
      id: "tm6-t10",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Oh, that makes total sense: you cannot spot a red smoke signal inside a room already filled with red smoke! Now hit me with the specimen expiry clock. My older textbook said seventy two hours if recently transfused or pregnant, yet someone wrote ninety six hours in the margin!",
    },
    // CHAPTER 1: Automated E-Gate vs. Full Pat-Down: Electronic, Immediate-Spin & Full AHG Crossmatch (Turns 11-20)
    {
      id: "tm6-t11",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Bless that margin note, Sam, because that is a huge twenty twenty six Canada Update! Legacy Harmening and American rules used seventy two hours. Under Canadian C S A Z nine oh two standards, if a patient was transfused or pregnant within the past three months, or if history is unknown, the specimen stays valid for ninety six hours, four full days!",
    },
    {
      id: "tm6-t12",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Ninety six hours in Canada versus seventy two hours in older American books! And why do we enforce that ninety six hour window after transfusion or pregnancy? Because foreign red cells can spark a brand-new or anamnestic I g G antibody surge within days! Plus, how long do we keep the patient specimen and donor segments after transfusion?",
    },
    {
      id: "tm6-t13",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Spot on! Under C S A Z nine oh two, we store both the recipient pre-transfusion specimen and the crossmatched donor red cell segments at one to six degrees Celsius for at least seven days post-transfusion so we can immediately investigate any delayed hemolytic transfusion reaction. Now walk through our three Airport Security crossmatch lanes!",
    },
    {
      id: "tm6-t14",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Let us start with Lane One, the sleek automated E-gate: the Electronic or Computer Crossmatch! On the C A M L P R exam, what exact four pillars must ALL be satisfied before Canadian C S A Z nine oh two lets a computer clear red blood cells with zero wet crossmatch tubes?",
    },
    {
      id: "tm6-t15",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Memorize all four pillars cold! Pillar One: two separate concordant A B O and R h determinations on the patient, current plus historical record or a second independent check sample. Pillar Two: negative current antibody screen. Pillar Three: zero history of clinically significant antibodies. Pillar Four: validated L I S with automatic A B O alerts and confirmed donor A B O and R h!",
    },
    {
      id: "tm6-t16",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Whoa, check out Pillar One again! Even if a brand-new patient arrives with a negative antibody screen and zero antibody history, if they only have ONE A B O determination on file, they CANNOT use Electronic Crossmatch until a second independent check sample confirms their A B O type! That catches Wrong Blood in Tube right at the gate!",
    },
    {
      id: "tm6-t17",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Exactly! And what if the L I S is down, or you only have one A B O sample and need blood fast for a patient with a negative screen and zero antibody history? Then you step into Lane Two: the Immediate-Spin crossmatch! Mix patient plasma with donor red cells at room temperature, spin, and read right away. Remember, Immediate-Spin detects A B O I g M incompatibility ONLY!",
    },
    {
      id: "tm6-t18",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Now let us expose the deadliest trap in Lane Three! Suppose a patient has two concordant Group A positive records and today's antibody screen is completely NEGATIVE, but four years ago our L I S documented anti J k a. Can we use Electronic or Immediate-Spin crossmatch since today's screen is negative?",
    },
    {
      id: "tm6-t19",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "NEVER! Sound every alarm! Kidd antibodies love hiding in the shadows and dropping below detection! Whenever a patient has a current OR historical clinically significant warm I g G antibody, Electronic and Immediate-Spin crossmatches are permanently banned. You MUST select antigen-negative donor units AND run a Full thirty seven degrees Celsius A H G crossmatch, confirming negative tube reactions with I g G Check Cells!",
    },
    {
      id: "tm6-t20",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Wait, one quick bench troubleshooting question before we sprint to the Trauma Bay! Suppose a patient has a negative antibody screen and a negative autocontrol, yet a single donor unit reacts two plus at A H G in the crossmatch with zero reactivity at immediate spin. What is causing that incompatible crossmatch?",
    },
    // CHAPTER 2: Emergency Runway Clearance: Uncrossmatched Release & Canadian O-Negative Conservation (Turns 21-30)
    {
      id: "tm6-t21",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Classic Transfusion recall! Negative autocontrol rules out autoantibody and rouleaux; zero immediate spin rules out A B O mismatch. A two plus A H G reaction against one specific donor unit means the patient has a warm I g G alloantibody reacting with an antigen on that donor's cells, most classically an antibody to a low-incidence antigen absent from screening cells, or a weak dosage antibody hitting a homozygous donor cell!",
    },
    {
      id: "tm6-t22",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Beautiful detective work! Now drop the routine crossmatch rack because the Trauma Bay red phone just screamed! A motor-vehicle collision patient is exsanguinating with hemoglobin fifty eight grams per liter, and the trauma surgeon demands blood RIGHT NOW before we even finish a Group and Screen!",
    },
    {
      id: "tm6-t23",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Welcome to Analogy Two: Trauma Air-Traffic Control! When a patient will bleed to death waiting thirty to forty five minutes for a Group and Screen, we grant Emergency Runway Clearance with uncrossmatched Group O red cells. First safety checkpoint: who holds the legal authority to authorize uncrossmatched emergency blood release?",
    },
    {
      id: "tm6-t24",
      speaker: "Sam",
      chapterIndex: 2,
      text: "The physician MUST sign the Emergency Release Authorization form! Never the M L T alone! Once we have physician authorization, we attach a bold tag reading UNCROSSMATCHED EMERGENCY RELEASE to every bag, pull and retain donor segments before the units leave the bench, and collect a pre-transfusion patient E D T A specimen immediately!",
    },
    {
      id: "tm6-t25",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Flawless! And never stop testing once the runner leaves! Immediately finish A B O, R h, antibody screen, and full retrospective crossmatches on those saved segments. If an incompatibility appears while a unit is infusing, telephone the bedside physician and Transfusion Medicine Physician immediately so they can stop or evaluate the transfusion right away!",
    },
    {
      id: "tm6-t26",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Now pause right here for a huge twenty twenty six Canadian inventory policy! Back in older textbooks, every single trauma patient automatically received Group O R h-negative red cells. Why do Canadian Blood Services and the National Advisory Committee push a smarter sex and age triage rule today?",
    },
    {
      id: "tm6-t27",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Because Group O R h-negative donors make up roughly seven percent of the Canadian population, yet hospitals constantly face critical O-negative shortages! Under twenty twenty six Canadian N A C and C B S guidelines, we fiercely guard Group O R h-negative, ideally K-negative, red cells for females of childbearing potential, generally forty five years old or younger, pediatric patients, and patients whose sex or age is unknown.",
    },
    {
      id: "tm6-t28",
      speaker: "Sam",
      chapterIndex: 2,
      text: "And who safely receives Group O R h-positive red cells in an uncrossmatched emergency or massive hemorrhage?",
    },
    {
      id: "tm6-t29",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Adult males AND females over forty five years old, provided they have no known anti-D! Think of the risk-benefit math: even if an older man or seventy year old woman is R h-negative, they cannot suffer fetal disease, their alloimmunization risk is modest, and conserving O-negative blood saves the next twenty four year old woman or premature newborn!",
    },
    {
      id: "tm6-t30",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Wait, what if an R h-negative female of childbearing potential accidentally receives a small volume of R h-positive red cells or R h-positive platelets during an emergency shortage? That ties straight into another classic recall: we immediately consult the Transfusion Medicine Physician about R h Immune Globulin, because R h I g blocks primary anti-D immunization when given within seventy two hours, though massive volumes of R h-positive red cells exceed practical R h I g dosing!",
    },
    // CHAPTER 3: Massive Transfusion Protocol (MTP): 1:1:1 Balance, Lethal Triad & The Switch-Back Trap (Turns 31-40)
    {
      id: "tm6-t31",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "You nailed that clinical nuance, Sam! Now the trauma team activates a full Massive Transfusion Protocol, or M T P, defined classically as replacing one entire blood volume within twenty four hours, or transfusing roughly ten units of red cells in twenty four hours or four to five units rapidly during uncontrolled hemorrhage. Why do we NEVER just pump ten bags of red cells alone?",
    },
    {
      id: "tm6-t32",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Because red cells carry oxygen, NOT clotting factors or platelets! If you only pour red cells and crystalloids into a bleeding patient, you wash out their platelets and coagulation factors and trigger severe dilutional coagulopathy! So modern M T P delivers a balanced hemostatic fuel mix right from Box One!",
    },
    {
      id: "tm6-t33",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Spot on! Target a balanced one to one to one ratio of red cells, plasma, and platelets, or two to one red cells to plasma early on, paired with early tranexamic acid, T X A, given within three hours of injury. For uncrossmatched emergency plasma, we issue universal Group A B plasma or, under modern Canadian trauma protocols, low-titre Group A thawed plasma so scarce A B plasma does not run dry!",
    },
    {
      id: "tm6-t34",
      speaker: "Sam",
      chapterIndex: 3,
      text: "And what about fibrinogen? I know fibrinogen is the very first clotting factor to crash during massive hemorrhage, dropping below one point five grams per liter fast! How do Canadian hospitals replace fibrinogen differently from older American texts?",
    },
    {
      id: "tm6-t35",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Another great Canadian clinical update! While older texts leaned exclusively on frozen cryoprecipitate, Canadian hospitals widely use pathogen-reduced Fibrinogen Concentrate alongside or instead of cryoprecipitate to restore plasma fibrinogen above one point five to two point zero grams per liter rapidly, with zero thawing delay and zero A B O matching required!",
    },
    {
      id: "tm6-t36",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Now walk me through the metabolic landmines and the Lethal Triad during massive transfusion! Why does rapid infusion of cold red cell bags make the trauma bay team watch core temperature, calcium, and potassium like hawks?",
    },
    {
      id: "tm6-t37",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Picture the Lethal Triad: Hypothermia, Acidosis, and Coagulopathy feeding off each other! Cold blood freezes clotting enzymes, so use an approved blood warmer, NEVER a microwave or hot water bath! Second, citrate chelates ionized calcium, causing citrate hypocalcemia and worse clotting unless you give intravenous calcium! Third, stored red cells leak potassium, causing hyperkalemia!",
    },
    {
      id: "tm6-t38",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Now spring the famous A B O Switch-Back Trap on me! Suppose our trauma patient received eight units of uncrossmatched Group O red cells plus Group O plasma, and two concordant samples now confirm she is Group A R h-positive. Can we immediately switch her over to Group A red cells electronically?",
    },
    {
      id: "tm6-t39",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Watch your step! Yes, switch to Group A red cells once safe to save Group O stock, EXCEPT after large volumes of Group O plasma or whole blood containing anti-A! First draw a fresh post-transfusion specimen and run an Immediate-Spin crossmatch with Group A donor cells to confirm passive anti-A is gone. If incompatible, stay on Group O!",
    },
    {
      id: "tm6-t40",
      speaker: "Sam",
      chapterIndex: 3,
      text: "That Switch-Back Trap is pure gold! And before we leave the adult bench, let us nail three classic operational cold-chain recalls: red cells store at one to six degrees Celsius, ship at one to ten degrees Celsius, any unused returned unit must NEVER exceed ten degrees Celsius, classically thirty minutes outside temperature control, and unused autologous blood must be discarded after expiry and NEVER crossed over to general trauma stock!",
    },
    // CHAPTER 4: The Newborn Nursery Vault: Neonates (<4 Months), IUT & The 14-Day Canadian Irradiation Clock (Turns 41-50)
    {
      id: "tm6-t41",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Three for three on cold chain and autologous policy! Now lower your voice and walk gently into Analogy Three: the Newborn Nursery Vault, covering neonates under four months old and Intrauterine Transfusions, or I U T! Why do we completely change our pre-transfusion testing playbook for babies under four months of age?",
    },
    {
      id: "tm6-t42",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Because newborns live under a Borrowed Maternal Shield! Their own immune systems have not yet started producing anti-A, anti-B, or new red cell alloantibodies! Any I g G antibody floating in a baby's plasma came directly across the placenta from Mom!",
    },
    {
      id: "tm6-t43",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Spot on! That single biology rule unlocks every neonatal C A M L P R question. First, for a newborn or cord blood specimen, we perform A B O forward grouping ONLY, never reverse grouping, plus R h D typing, plus ONE initial antibody screen using either maternal plasma, which is preferred because maternal titers are stronger, or infant plasma.",
    },
    {
      id: "tm6-t44",
      speaker: "Sam",
      chapterIndex: 4,
      text: "And what happens when a premature N I C U baby needs three more tiny aliquots of Group O red cells over the next six weeks of the same admission? Do we keep poking the baby every ninety six hours for repeat crossmatches?",
    },
    {
      id: "tm6-t45",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "No! Since neonates under four months rarely form new alloantibodies, if the initial maternal or infant screen is negative and we transfuse Group O red cells, or A B O-compatible cells proven free of maternal I g G anti-A or anti-B at A H G, NO repeat screen or crossmatch is required for the rest of that admission up to four months! Use sterile-docked Pedi-Packs from one donor bag.",
    },
    {
      id: "tm6-t46",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Wait, what if a Group A baby born to a Group O mother is going to receive Group A red cells instead of Group O? Then we MUST test the baby's or mother's plasma against A cells at A H G first to rule out passive maternal I g G anti-A! Now unlock the ultimate triple-locked vault: Intrauterine Transfusion, or I U T, and neonatal exchange transfusion!",
    },
    {
      id: "tm6-t47",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "When fetal blood type is unknown during an Intrauterine Transfusion, we select Group O R h-negative red cells, antigen-negative for any maternal antibody and A H G crossmatch-compatible with maternal serum. Now stack the four special locks: fresh red cells five to seven days old or less for peak two three D P G and low potassium, Hemoglobin S negative to prevent sickling, C M V-seronegative specifically for I U T, and gamma or X-ray irradiated at twenty five Gray!",
    },
    {
      id: "tm6-t48",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Hold everything! Two giant Canadian exam updates just flashed in neon lights right there! First, why did you say C M V-seronegative specifically for I U T, and what do routine N I C U babies and immunocompromised patients get in Canada?",
    },
    {
      id: "tm6-t49",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Because Canadian Blood Services performs one hundred percent universal pre-storage leukoreduction, removing white blood cells that harbor latent C M V! Under twenty twenty six Canadian National Advisory Committee guidelines, standard C B S leukoreduced red cells are C M V-safe for routine neonates and transplant patients, reserving special C M V-seronegative units strictly for Intrauterine Transfusions!",
    },
    {
      id: "tm6-t50",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Now hit the BIGGEST Canada versus United States exam trap in all of Transfusion Medicine! We irradiate red cells at twenty five Gray to stop donor T-lymphocytes from causing fatal Transfusion-Associated Graft-versus-Host Disease, or T A G V H D. Harmening's American textbook says irradiated red cells expire twenty eight days post-irradiation. What is the mandatory Canadian C S A Z nine oh two rule?",
    },
    // CHAPTER 5: Bench Wrap-Up & 5-Question Canadian CAMLPR Rapid-Fire Oral Drill (Turns 51-60)
    {
      id: "tm6-t51",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Engrave this in gold, Sam! Irradiation damages red cell membranes and accelerates potassium leakage. Under Canadian C S A Z nine oh two standards, irradiated red cells expire FOURTEEN DAYS post-irradiation OR TWENTY EIGHT DAYS from collection, WHICHEVER COMES FIRST! Never twenty eight days post-irradiation! And for I U T or neonatal exchange, transfuse within twenty four hours of irradiation to prevent lethal hyperkalemia!",
    },
    {
      id: "tm6-t52",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Fourteen days post-irradiation OR twenty eight days from collection, whichever comes first, and twenty four hours for I U T and neonatal exchange! Wait: if a unit was collected on May first and irradiated on May twentieth, Day nineteen of collection, fourteen days later would be June third, but Day twenty eight from collection is May twenty ninth, so it expires May twenty ninth! I am ready for our five-question Canadian C A M L P R Rapid-Fire Drill!",
    },
    {
      id: "tm6-t53",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Boom, you just aced the hardest expiry math question before I even asked it! Rapid-Fire Question One: A patient transfused two weeks ago has a clear E D T A specimen collected eighty six hours ago, while a second patient's tube arrives mislabeled and visibly hemolyzed. Which sample is valid in Canada, and what do you do with the second tube?",
    },
    {
      id: "tm6-t54",
      speaker: "Sam",
      chapterIndex: 5,
      text: "The eighty six hour sample is completely VALID under Canadian C S A Z nine oh two because Canada uses ninety six hours, not seventy two hours! And for the mislabeled hemolyzed tube: REJECT immediately, zero relabeling ever to stop Wrong Blood in Tube, and hemolysis masks antibody-mediated complement lysis!",
    },
    {
      id: "tm6-t55",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Question Two! A surgical patient has two concordant Group O positive records and a completely NEGATIVE antibody screen today, yet her five year old L I S record notes anti J k a. Can you issue red cells by Electronic Crossmatch or Immediate-Spin?",
    },
    {
      id: "tm6-t56",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Absolutely NOT! Any current OR historical clinically significant warm I g G antibody permanently disqualifies both Electronic and Immediate-Spin crossmatch! Even with a negative current screen, Kidd hides in the shadows, so she MUST receive J k a-negative donor red cells with a Full thirty seven degrees Celsius A H G crossmatch!",
    },
    {
      id: "tm6-t57",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Question Three! Two hemorrhaging trauma patients arrive with zero records on file: a twenty three year old woman and a sixty four year old man. Who authorizes uncrossmatched emergency blood, which R h type does each receive under twenty twenty six Canadian conservation guidelines, and what must the bench M L T save?",
    },
    {
      id: "tm6-t58",
      speaker: "Sam",
      chapterIndex: 5,
      text: "The physician signs the emergency release authorization, never the M L T alone! The twenty three year old woman gets Group O R h-negative, ideally K-negative, to protect future pregnancies, while the sixty four year old man safely gets Group O R h-positive to conserve scarce O-negative stock! And the bench M L T tags the bags uncrossmatched, pulls and saves donor segments, and finishes retrospective crossmatches STAT!",
    },
    {
      id: "tm6-t59",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Double-barrel Finale, Questions Four and Five! First, during a Massive Transfusion Protocol, what ratio do we target, what two electrolytes swing wildly, and what check is required before switching a Group A patient back from large-volume Group O blood? Second, name the exact I U T red cell specs and the Canadian C S A Z nine oh two irradiated expiry rule!",
    },
    {
      id: "tm6-t60",
      speaker: "Sam",
      chapterIndex: 5,
      text: "In M T P: balanced one to one to one red cells, plasma, and platelets with T X A, blood warmer, and Canadian fibrinogen concentrate; citrate causes hypocalcemia while stored cells leak potassium; and check Immediate-Spin on a fresh specimen before switching back to Group A! For I U T: O-negative, maternal A H G compatible, fresh five to seven days, H b S negative, C M V seronegative, and irradiated expiring fourteen days post-irradiation or twenty eight days from collection, whichever comes first, within twenty four hours for I U T! Five for five!",
    },
  ],
  analogies: [
    {
      id: "tm6-a1",
      title:
        "The Airport Boarding Gate: Positive ID, 96-Hour Pass & Electronic vs. Full AHG Crossmatch",
      metaphorTitle:
        "Zero-Tolerance ID Desk + 96-Hour Boarding Pass + Automated E-Gate vs. Full Pat-Down",
      everydayParallel:
        "Imagine boarding an international flight. Step 1 is the ID desk: two independent government IDs must match your ticket letter-for-letter — nobody is allowed to scribble over a wrong name with a Sharpie! Step 2 is your boarding pass clock: under Canada's CSA Z902 rule, your pass stays valid for 96 hours (not the old US 72 hours!). Step 3 is security routing: clean travelers with two verified passport scans and zero watchlist history breeze through the Automated E-Gate (Electronic Crossmatch), travelers with only one scan get a quick ID check (Immediate-Spin), and anyone with a current OR past red flag gets a Full Pat-Down (Antigen-Negative + 37°C/AHG Crossmatch)!",
      labReality:
        "Clerical Wrong Blood in Tube (WBIT) errors cause the majority of fatal ABO hemolytic transfusion reactions; mislabelled tubes are strictly rejected (never relabelled) and grossly hemolyzed EDTA specimens are rejected because free hemoglobin masks complement-mediated antibody hemolysis. CSA Z902 sets a 96-hour specimen validity window when transfused/pregnant within 3 months (or unknown) and requires 7-day post-transfusion storage (1–6°C) of recipient sample and donor segments. Electronic crossmatch requires 2 separate concordant patient ABO/Rh determinations, a negative current screen, zero history of clinically significant antibodies, and a validated LIS with confirmed donor ABO/Rh; ANY current or historical warm IgG antibody mandates antigen-negative RBCs and a full 37°C/AHG crossmatch.",
      svgType: "crossmatch-massive-tx",
      keyTakeaways: [
        "Zero-Tolerance ID: ≥2 independent unique identifiers + collector ID + date/time; NEVER relabel/correct a Blood Bank tube; reject hemolyzed tubes (masks in-vitro antibody lysis).",
        "CSA Z902 96-Hour Rule: Specimen valid for 96 hours (4 days) if transfused or pregnant within past 3 months (or unknown); retain specimen & donor segments ≥7 days at 1–6°C.",
        "Electronic Crossmatch (4 CSA Z902 Pillars): (1) 2 separate concordant patient ABO/Rh records, (2) negative current screen, (3) ZERO historical clinically significant antibodies, (4) validated LIS + confirmed donor ABO/Rh.",
        "Immediate-Spin (IS) detects ABO IgM incompatibility ONLY; Full 37°C/AHG Crossmatch + Antigen-Negative RBCs is MANDATORY for ANY current or historical clinically significant IgG antibody (e.g., anti-Jkᵃ, even if current screen is negative!).",
      ],
      canadaUpdate2026: {
        title: "CSA Z902 96-Hour Specimen Validity & Two-Sample Electronic Crossmatch Gate",
        legacyNote:
          "Harmening 6th Ed. (2012) and legacy US AABB standards enforced a 72-hour specimen validity window after transfusion/pregnancy and historically relied on single-sample ABO checks before modern WBIT safeguards.",
        modernRule:
          "Under 2026 CSA Z902 and CSTM Canadian standards, pre-transfusion specimens for patients transfused or pregnant within the past 3 months are valid for 96 hours (4 days) from collection, and Electronic Crossmatch strictly requires 2 separate concordant ABO/Rh determinations (current + historical OR 2nd independent check sample) to intercept Wrong Blood in Tube (WBIT) before blood ever leaves the bench.",
      },
      sourceCitation:
        "CSA Z902: Blood and Blood Components (2026); CSTM Standards for Hospital Transfusion Services; Harmening 6th Ed. Ch. 16; Transfusion 100 Recall Q48, Q49, Q53, Q62, Q70, Q82; CAMLPR DACUM SC-3, SC-9, PT-1, PT-8.",
    },
    {
      id: "tm6-a2",
      title:
        "Trauma Air-Traffic Control: Emergency Uncrossmatched Release & Massive Transfusion Protocol",
      metaphorTitle:
        "Emergency Runway Clearance, Universal Passport Conservation & Balanced 1:1:1 Fuel Mix",
      everydayParallel:
        "When an aircraft declares a Mayday with failing engines, Air-Traffic Control clears the emergency runway immediately under the Captain's signed command (physician emergency release!) while the tower logs tail numbers (donor segments!) and completes safety checks in flight. Because VIP universal passes (Group O-negative) are ultra-rare, controllers save them for high-risk flights (females ≤45y & children) while clearing males and older females on Group O-positive! Meanwhile, refuelers pump a balanced 1:1:1 mixture (RBCs, plasma, platelets + fibrinogen) through warm hoses (blood warmer) so the engines never freeze into the Lethal Triad!",
      labReality:
        "Uncrossmatched emergency RBC release requires a signed physician authorization (never MLT alone), explicit 'UNCROSSMATCHED — EMERGENCY RELEASE' tags, retained donor segments, a pre-transfusion EDTA specimen, and STAT retrospective ABO/Rh, screen, and crossmatch completion (with immediate telephone notification if incompatible). Massive Transfusion Protocols (≥1 blood volume/24h or rapid severe hemorrhage) use balanced 1:1:1 RBC:Plasma:Platelets, early TXA (<3h), AB or low-titre Group A thawed plasma, and Canadian fibrinogen concentrate/cryo (target fibrinogen >1.5–2.0 g/L) while combating hypothermia (approved blood warmers), acidosis, coagulopathy, citrate hypocalcemia (give IV Ca²⁺), and storage hyperkalemia. Before switching a non-O patient back to ABO-specific RBCs after large-volume Group O infusion, confirm absence of passive anti-A/B via fresh-sample IS crossmatch!",
      svgType: "abo-discrepancy-passport",
      keyTakeaways: [
        "Emergency Release: Requires signed physician authorization (NEVER MLT!), 'UNCROSSMATCHED' tags, saved donor segments, pre-transfusion sample, and STAT retrospective crossmatches.",
        "2026 CBS/NAC O-Neg Conservation: Reserve O-negative (K-negative) for females of childbearing potential (≤45 yrs) & pediatrics; issue O-positive to males & females >45 yrs (no known anti-D).",
        "MTP Resuscitation: Balanced 1:1:1 (RBC:Plasma:Platelets) + early TXA (<3h) + Canadian fibrinogen concentrate/cryo (target >1.5–2.0 g/L) + approved blood warmer + IV Ca²⁺ for citrate toxicity.",
        "Switch-Back & Cold Chain: Run IS crossmatch on a fresh specimen before switching back to Group A/B after large-volume Group O; store RBCs 1–6°C, ship 1–10°C, return ≤10°C (30 min), discard unused autologous units at expiry!",
      ],
      canadaUpdate2026: {
        title: "2026 CBS / NAC Group O-Pos Trauma Conservation, Fibrinogen Concentrate & Low-Titre Group A Plasma",
        legacyNote:
          "Older US texts (Harmening 2012) defaulted to universal Group O-negative RBCs for all emergency trauma releases, Group AB-only emergency plasma, and cryoprecipitate-only fibrinogen replacement.",
        modernRule:
          "2026 Canadian NAC / CBS trauma guidelines actively authorize uncrossmatched Group O-positive RBCs for males and females >45 years (without known anti-D) to protect critically scarce O-negative stock for females ≤45 years and pediatrics, adopt low-titre Group A thawed plasma to conserve Group AB plasma, and utilize pathogen-reduced Fibrinogen Concentrate (RiaSTAP/Fibryga) alongside cryoprecipitate for rapid MTP fibrinogen restoration (>1.5–2.0 g/L).",
      },
      sourceCitation:
        "Canadian Blood Services (CBS) Clinical Guide to Transfusion — Massive Hemorrhage & O-Neg Conservation (2025–2026); NAC Recommendations; Harmening 6th Ed. Ch. 16–17; Transfusion 100 Recall Q50, Q52, Q80, Q83, Q84, Q86; CAMLPR DACUM PT-8, PT-9, RC-2, RC-3.",
    },
    {
      id: "tm6-a3",
      title:
        "The Newborn Nursery Vault: Neonates (<4 Months), IUT & The 14-Day Canadian Irradiation Clock",
      metaphorTitle:
        "Borrowed Maternal Shield + Triple-Locked Tiny Vault + Stricter 14-Day Canadian Countdown",
      everydayParallel:
        "Picture a newborn under 4 months old living inside a protected nursery under a Borrowed Maternal Shield: babies haven't printed their own anti-A/B or alloantibodies yet, so any IgG security guard in their circulation was lent by Mom! Once we check the baby's own ID badge (forward ABO/Rh only!) and confirm Mom's shield is clear (negative maternal/infant screen), we don't keep stopping the baby at security for every Group O feeding during the stay. For an Intrauterine Transfusion (IUT), we double-bolt the vault with fresh, HbS-negative, CMV-seronegative, irradiated O-negative cells — watching Canada's stricter 14-day/28-day potassium countdown clock!",
      labReality:
        "Neonates (<4 months) receive initial ABO forward grouping ONLY (no reverse grouping!) + RhD + maternal (preferred) or infant antibody screen. If screen is negative and Group O (or maternal-compatible with no IgG anti-A/B at AHG) RBCs are transfused, no repeat screen or repeat crossmatch is needed during the admission (up to 4 months). IUT (unknown fetal type) requires Group O Rh-negative RBCs compatible with maternal serum at AHG, fresh (≤5–7 days), HbS-negative, CMV-seronegative (whereas routine NICU uses CBS universal pre-storage leukoreduced CMV-safe RBCs), and irradiated (25 Gy) to prevent TA-GVHD. Under CSA Z902, irradiated RBCs expire 14 days post-irradiation OR 28 days from collection, whichever comes first (and within 24 hours of irradiation for IUT/neonatal exchange to prevent hyperkalemia).",
      svgType: "igg-igm-bridge",
      keyTakeaways: [
        "Neonates (<4 Months): Initial ABO FORWARD-ONLY (no reverse!) + RhD + maternal/infant screen; if negative & Group O (or no maternal IgG anti-A/B at AHG), NO repeat crossmatch for rest of admission (≤4 mo)!",
        "IUT (Unknown Fetal Type): Group O Rh-negative, AHG-compatible with maternal serum, fresh (≤5–7d), HbS-negative, CMV-seronegative, and gamma/X-ray irradiated (25 Gy) within 24 hours of infusion.",
        "2026 Canada CMV-Safe Rule: CBS 100% universal pre-storage leukoreduction (<5 × 10⁶ WBCs) provides CMV-safe RBCs for routine NICU/immunocompromised patients; CMV-seronegative is reserved strictly for IUT!",
        "CRITICAL CSA Z902 Irradiated RBC Expiry: 14 days post-irradiation OR 28 days from collection, WHICHEVER COMES FIRST (vs. Harmening US 28 days post-irradiation!) due to membrane K⁺ leakage.",
      ],
      canadaUpdate2026: {
        title: "CSA Z902 14-Day/28-Day Irradiated RBC Expiry & NAC CMV-Safe Leukoreduction Standard",
        legacyNote:
          "Harmening 6th Ed. (2012) / US AABB specifies irradiated RBC expiry as 28 days post-irradiation (not exceeding original expiry) and historically required CMV-seronegative blood for all low-birth-weight neonates.",
        modernRule:
          "CSA Z902 / Canadian Blood Services strictly caps irradiated RBC shelf life at 14 days post-irradiation OR 28 days from original collection, whichever comes first (and ≤24 hours post-irradiation for IUT and neonatal exchange/large-volume transfusions due to rapid K⁺ efflux). Under NAC guidelines, CBS universal pre-storage leukoreduced RBCs are CMV-safe for routine NICU/transplant care, reserving CMV-seronegative units solely for Intrauterine Transfusions (IUT).",
      },
      sourceCitation:
        "CSA Z902: Blood and Blood Components (2026); CBS Clinical Guide to Transfusion — Neonatal/Pediatric & Irradiated Components (2025–2026); NAC CMV Statement; Harmening 6th Ed. Ch. 17; Transfusion 100 Recall Q64, Q78; CAMLPR DACUM PT-7, PT-9, RC-1.",
    },
  ],
  decisionTrees: [
    {
      id: "tm6-tree-1",
      title: "Pre-Transfusion Specimen Validity & Crossmatch Selection Tree",
      subtitle:
        "Enforce zero-tolerance ID/hemolysis checks, the CSA Z902 96-hour clock, historical antibody flags, and Electronic vs. IS vs. Full AHG crossmatch selection.",
      dacumCodes: ["SC-3", "SC-4", "SC-9", "PT-1", "PT-8"],
      startNodeId: "t1-start",
      nodes: {
        "t1-start": {
          id: "t1-start",
          prompt:
            "A pink-top EDTA Group & Screen tube arrives at the Blood Bank bench with a crossmatch request for 2 units of RBCs. Step 1 (Airport ID Desk): inspect the tube label, requisition, and centrifuged plasma. What do you observe?",
          analogyHint:
            "Check 2 independent patient IDs + collector/date/time + visual plasma clarity FIRST! Never relabel a Blood Bank tube, and never test grossly hemolyzed plasma!",
          options: [
            {
              label:
                "Tube label is missing the 2nd identifier (or misspelled) OR centrifuged plasma shows gross pink-red hemolysis",
              nextId: "t1-term-reject",
              isBestPractice: true,
              feedback:
                "Correct safety catch! Both mislabelled specimens (WBIT risk) and grossly hemolyzed specimens (masks complement-mediated antibody hemolysis) require immediate rejection!",
            },
            {
              label:
                "Tube label has a wrong health card number, so you call the ward nurse down to relabel the existing tube",
              nextId: "t1-relabel-trap",
              isBestPractice: false,
              feedback:
                "STOP — ZERO-TOLERANCE VIOLATION! Relabelling a Blood Bank specimen is strictly forbidden because it hides Wrong Blood in Tube (WBIT) errors!",
            },
            {
              label:
                "Label matches requisition identically (2 unique IDs + date/time + collector ID) AND plasma is clear/non-hemolyzed",
              nextId: "t1-validity",
              isBestPractice: true,
              feedback:
                "Specimen passes ID and visual integrity inspection! Proceed to the CSA Z902 specimen validity clock.",
            },
          ],
        },
        "t1-relabel-trap": {
          id: "t1-relabel-trap",
          prompt:
            "ALARM BELL! Under CSA Z902 and CSTM standards, why is allowing anyone to relabel or alter an existing Blood Bank tube strictly prohibited, and what must you do right now?",
          analogyHint:
            "Wrong Blood in Tube (WBIT) is the #1 cause of fatal ABO hemolytic transfusion reactions — if the label is wrong, you can never trust whose blood is inside!",
          options: [
            {
              label:
                "Reject the tube immediately, log a specimen noncompliance/occurrence report, and order a brand-new draw with strict bedside 2-ID check",
              nextId: "t1-term-reject",
              isBestPractice: true,
              feedback:
                "Exact right recovery! Never compromise on Blood Bank patient identification — reject, document, and recollect.",
            },
            {
              label:
                "Run ABO/Rh anyway to see if it matches the patient's historical blood group before deciding",
              nextId: "t1-term-reject",
              isBestPractice: false,
              feedback:
                "Dangerous trap! Two different patients frequently share the same ABO/Rh (~40% are O-pos/A-pos!), so a matching ABO NEVER proves the blood belongs to the right patient. Always reject immediately!",
            },
          ],
        },
        "t1-validity": {
          id: "t1-validity",
          prompt:
            "Step 2 (CSA Z902 Validity Clock): Chart review shows the patient received 2 units of RBCs 3 weeks ago (within the past 3 months). Check the specimen collection timestamp — how old is this specimen?",
          analogyHint:
            "2026 Canada Update: CSA Z902 gives 96 hours (4 days) after transfusion or pregnancy within 3 months — NOT the legacy US Harmening 72-hour rule!",
          options: [
            {
              label:
                "Collected 84 hours ago (within the 96-hour CSA Z902 validity window)",
              nextId: "t1-ab-history",
              isBestPractice: true,
              feedback:
                "Valid under Canadian CSA Z902! At 84 hours (≤96 hours), the specimen is acceptable — contrast with older US 72-hour textbooks.",
            },
            {
              label:
                "Collected 108 hours ago (exceeds the 96-hour CSA Z902 validity window)",
              nextId: "t1-term-expired",
              isBestPractice: true,
              feedback:
                "Expired! Any specimen >96 hours old in a patient transfused or pregnant within the past 3 months (or unknown history) cannot be used for crossmatching.",
            },
          ],
        },
        "t1-ab-history": {
          id: "t1-ab-history",
          prompt:
            "Step 3 (Antibody Screen & Historical LIS Watchlist): You check BOTH today's antibody screen AND the patient's permanent historical Blood Bank record in the LIS. What do you find?",
          analogyHint:
            "Remember 'Kidd hides in the shadows'! A HISTORICAL clinically significant antibody (like anti-Jkᵃ) counts just as much as a positive current screen!",
          options: [
            {
              label:
                "Current antibody screen is POSITIVE — OR current screen is NEGATIVE, but LIS history flags a prior warm IgG antibody (e.g., anti-Jkᵃ or anti-K)",
              nextId: "t1-term-full-ahg",
              isBestPractice: true,
              feedback:
                "High-risk immunologic flag! Electronic and Immediate-Spin crossmatches are strictly prohibited — proceed directly to Antigen-Negative Full AHG Crossmatch!",
            },
            {
              label:
                "Current antibody screen is NEGATIVE AND permanent LIS history shows ZERO clinically significant antibodies",
              nextId: "t1-elec-check",
              isBestPractice: true,
              feedback:
                "Clean antibody profile! Now verify whether the patient meets all CSA Z902 criteria for the Automated E-Gate (Electronic Crossmatch).",
            },
          ],
        },
        "t1-elec-check": {
          id: "t1-elec-check",
          prompt:
            "Step 4 (Automated E-Gate Check): Confirm the remaining CSA Z902 Electronic Crossmatch requirements — does the patient have TWO separate concordant ABO/Rh determinations on file (current + historical OR 2nd independent check sample) in a validated LIS with confirmed CBS donor ABO/Rh?",
          analogyHint:
            "Electronic Crossmatch = 2 separate ABO/Rh determinations + Negative current screen + Zero historical antibodies + Validated LIS!",
          options: [
            {
              label:
                "YES — 2 separate concordant patient ABO/Rh records, validated LIS logic, confirmed donor ABO/Rh, and no unresolved ABO discrepancy",
              nextId: "t1-term-electronic",
              isBestPractice: true,
              feedback:
                "Green light for the E-Gate! All four CSA Z902 Electronic Crossmatch pillars are fully satisfied.",
            },
            {
              label:
                "NO — First-time patient with only ONE ABO/Rh specimen on file (or LIS computer downtime)",
              nextId: "t1-term-is-xm",
              isBestPractice: true,
              feedback:
                "Cannot use Electronic Crossmatch with only 1 ABO record or during LIS downtime! Use Immediate-Spin crossmatch (and collect a 2nd independent ABO check sample per hospital SOP).",
            },
          ],
        },
        "t1-term-reject": {
          id: "t1-term-reject",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Specimen Rejected — Zero-Tolerance WBIT & Hemolysis Protocol",
          outcomeAction:
            "Do NOT test and NEVER allow relabelling of a mislabelled Blood Bank specimen (prevents fatal Wrong Blood in Tube ABO HTR). Reject grossly hemolyzed EDTA specimens because free hemoglobin masks in-vitro complement-mediated antibody hemolysis. Immediately notify the clinical unit, document a quality noncompliance/occurrence report, and request a freshly drawn EDTA specimen with strict 2-identifier bedside verification.",
          canadaRule:
            "CSA Z902 / CSTM Standards & CAMLPR SC-3, SC-9, PT-10, RC-6: Two independent patient identifiers + date/time + collector ID are non-negotiable; zero specimen relabelling is permitted in Canadian Transfusion Services.",
        },
        "t1-term-expired": {
          id: "t1-term-expired",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Specimen Expired (>96 Hours) — Fresh Recollection Mandatory",
          outcomeAction:
            "Reject the 108-hour-old specimen for compatibility testing and request a freshly collected EDTA Group & Screen sample. Recent RBC exposure (transfusion or pregnancy within 3 months) can stimulate rapid anamnestic IgG alloantibody formation within days, making older plasma blind to newly emerging antibodies.",
          canadaRule:
            "2026 CSA Z902 / CSTM Standard (Canada Update): Maximum pre-transfusion specimen validity is 96 hours (4 days) if transfused or pregnant within the past 3 months (or history unknown) — replacing the legacy Harmening/US AABB 72-hour rule.",
        },
        "t1-term-full-ahg": {
          id: "t1-term-full-ahg",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Mandatory Antigen-Negative RBCs + Full 37°C/AHG Crossmatch",
          outcomeAction:
            "Electronic and Immediate-Spin crossmatches are STRICTLY PROHIBITED! Select ABO/Rh-compatible donor units phenotyped NEGATIVE for all current AND historical clinically significant antibodies (e.g., Jk(a−) for historical anti-Jkᵃ even when today's screen is negative!). Perform a Full 37°C/AHG (IAT) crossmatch (gel, solid-phase, or tube with IgG Check Cells validating every negative tube AHG), and retain the recipient specimen + crossmatched donor segments at 1–6°C for ≥7 days post-transfusion.",
          canadaRule:
            "CSA Z902 / CSTM Standards & CAMLPR PT-8, EI-4: Once a clinically significant warm IgG alloantibody is documented in the LIS, lifelong antigen-negative RBCs and full AHG crossmatching are mandatory.",
        },
        "t1-term-electronic": {
          id: "t1-term-electronic",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "CSA Z902 Electronic (Computer) Crossmatch Approved",
          outcomeAction:
            "Issue ABO/Rh-compatible RBCs via validated LIS computer comparison (zero wet crossmatch tubes required!). Confirm donor segment ABO/Rh verification is logged in inventory, verify computer check passes with no ABO mismatch alerts, attach patient-specific compatibility tag, and retain patient sample and donor segments at 1–6°C for ≥7 days post-transfusion.",
          canadaRule:
            "CSA Z902 Electronic Crossmatch Standard & CAMLPR PT-8: Requires 2 separate concordant patient ABO/Rh determinations, negative current antibody screen, ZERO history of clinically significant antibodies, validated LIS logic, and confirmed donor ABO/Rh.",
        },
        "t1-term-is-xm": {
          id: "t1-term-is-xm",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Immediate-Spin (IS) Serologic Crossmatch (ABO Compatibility Only)",
          outcomeAction:
            "Mix recipient EDTA plasma with a 2–5% donor RBC suspension at room temperature, centrifuge immediately, and examine macroscopically for agglutination or hemolysis (confirming ABO IgM compatibility ONLY!). Acceptable ONLY because the current screen is negative and historical antibody records are clear. Request a 2nd independent ABO check specimen per hospital policy to unlock Electronic Crossmatch for subsequent transfusions.",
          canadaRule:
            "CSA Z902 / CSTM Standards & CAMLPR PT-8: Immediate-Spin crossmatch verifies ABO IgM compatibility only; never rely on IS when any current or historical clinically significant IgG antibody exists.",
        },
      },
    },
    {
      id: "tm6-tree-2",
      title: "Emergency Uncrossmatched Release, MTP & Neonatal/IUT Selection Tree",
      subtitle:
        "Triage O-neg vs. O-pos emergency trauma blood, manage 1:1:1 MTP and the ABO switch-back trap, and lock in neonatal/IUT + 14d/28d Canadian irradiation rules.",
      dacumCodes: ["SC-8", "PT-7", "PT-8", "PT-9", "RC-2", "RC-3"],
      startNodeId: "t2-start",
      nodes: {
        "t2-start": {
          id: "t2-start",
          prompt:
            "High-acuity STAT alert on the Blood Bank bench! Select the urgent clinical scenario arriving right now:",
          analogyHint:
            "Trauma STAT = Emergency Release O-neg vs. O-pos triage. Active MTP = 1:1:1 + Calcium/Temp + Switch-back IS check. NICU/MFM = Newborn (<4 mo) vs. IUT 14d/28d clock!",
          options: [
            {
              label:
                "Trauma Bay STAT: Exsanguinating patient needs immediate uncrossmatched RBCs (no Group & Screen on file)",
              nextId: "t2-trauma-sex",
              isBestPractice: true,
              feedback:
                "Emergency Runway Clearance activated! Verify signed physician authorization and apply Canadian RhD conservation triage.",
            },
            {
              label:
                "Active Massive Transfusion Protocol (MTP): Confirmed Group A Rh-positive patient just received 8 units of Group O RBCs/plasma",
              nextId: "t2-switchback",
              isBestPractice: true,
              feedback:
                "MTP resuscitation & ABO switch-back branch! Watch for passive anti-A, the Lethal Triad, and citrate hypocalcemia.",
            },
            {
              label:
                "NICU / Maternal-Fetal Medicine request: Premature neonate (<4 months) OR Intrauterine Transfusion (IUT)",
              nextId: "t2-neo-type",
              isBestPractice: true,
              feedback:
                "Newborn Nursery Vault branch! Separate routine <4-month neonatal testing from triple-locked IUT/exchange protocols.",
            },
          ],
        },
        "t2-trauma-sex": {
          id: "t2-trauma-sex",
          prompt:
            "The trauma physician signs the mandatory Emergency Release Authorization form (never MLT-only!). Before pulling Group O RBCs, check the patient's sex and childbearing potential under 2026 Canadian CBS/NAC inventory conservation rules:",
          analogyHint:
            "Guard scarce O-negative (and K-negative) RBCs for females of childbearing potential (≤45 yrs) & children; issue O-positive to males & females >45 yrs!",
          options: [
            {
              label:
                "Female of childbearing potential (≤45 years), pediatric patient, or unknown sex/age",
              nextId: "t2-term-oneg-trauma",
              isBestPractice: true,
              feedback:
                "Strict Group O Rh-negative (and K-negative) priority to prevent anti-D and anti-K HDFN in future pregnancies!",
            },
            {
              label:
                "Adult male OR female beyond childbearing potential (>45 years) with no known anti-D",
              nextId: "t2-term-opos-trauma",
              isBestPractice: true,
              feedback:
                "Smart 2026 Canadian conservation! Group O Rh-positive RBCs are safe and recommended here to protect scarce O-negative stock.",
            },
          ],
        },
        "t2-switchback": {
          id: "t2-switchback",
          prompt:
            "Two concordant pre-transfusion samples confirm the MTP patient is Group A Rh-positive after receiving 8 units of uncrossmatched Group O blood (including Group O plasma). How do you safely switch to Group A RBCs and manage massive transfusion physiology?",
          analogyHint:
            "Watch the Switch-Back Trap: large volumes of Group O plasma leave passive anti-A! Always check IS crossmatch on a FRESH specimen and infuse through an approved blood warmer!",
          options: [
            {
              label:
                "Draw a FRESH current specimen and run an Immediate-Spin (IS) crossmatch with Group A RBCs (stay on Group O if incompatible!), maintain 1:1:1 RBC:Plasma:Platelets + TXA + fibrinogen concentrate, use an approved blood warmer, and monitor ionized Ca²⁺ & K⁺",
              nextId: "t2-term-mtp-switch",
              isBestPractice: true,
              feedback:
                "Master-level Canadian MTP management! Checking IS on a fresh sample prevents passive anti-A hemolysis while balanced 1:1:1 and warming break the Lethal Triad.",
            },
            {
              label:
                "Switch immediately to Group A RBCs electronically without testing a fresh specimen, and infuse units rapidly straight from the 4°C refrigerator",
              nextId: "t2-mtp-trap",
              isBestPractice: false,
              feedback:
                "DOUBLE MTP TRAP! Passive anti-A from Group O blood can hemolyze newly switched Group A RBCs, AND cold rapid infusion triggers hypothermia, coagulopathy, and arrhythmias!",
            },
          ],
        },
        "t2-mtp-trap": {
          id: "t2-mtp-trap",
          prompt:
            "MTP RECOVERY CHECK: How do you safely prevent hypothermia AND check for passive anti-A before switching a Group A patient back from large-volume Group O transfusion?",
          analogyHint:
            "NEVER microwave or hot-water-bath RBCs (>42°C causes thermal hemolysis!) — use ONLY an approved, temperature-monitored blood warmer!",
          options: [
            {
              label:
                "Test a fresh post-transfusion specimen by IS crossmatch with Group A donor RBCs AND infuse components through a validated, approved blood warmer while tracking Ca²⁺, K⁺, and fibrinogen",
              nextId: "t2-term-mtp-switch",
              isBestPractice: true,
              feedback:
                "Exact right correction! Approved blood warmers protect against hypothermia safely without thermal hemolysis, and fresh-sample IS crossmatch protects against passive anti-A.",
            },
            {
              label:
                "Place the RBC bag in a 45°C warm water bath for 5 minutes to warm it quickly before hanging",
              nextId: "t2-term-mtp-switch",
              isBestPractice: false,
              feedback:
                "CRITICAL SAFETY ERROR! Unmonitored warm water baths (>42°C) or microwaves cause massive thermal hemolysis and fatal hyperkalemia/renal failure. Use ONLY an approved blood warmer!",
            },
          ],
        },
        "t2-neo-type": {
          id: "t2-neo-type",
          prompt:
            "Distinguish the clinical request in the Newborn Nursery Vault: is this a routine small-volume NICU transfusion (<4 months) OR an Intrauterine Transfusion (IUT) / Neonatal Exchange Transfusion?",
          analogyHint:
            "Routine NICU (<4 mo) = Forward ABO + Rh + negative maternal/infant screen → NO repeat crossmatch! IUT/Exchange = O-neg + fresh ≤5–7d + HbS-neg + CMV-seroneg (IUT) + Irradiated (≤24h; 14d/28d CSA Z902)!",
          options: [
            {
              label:
                "Routine small-volume NICU transfusion (<4 months): initial forward ABO/Rh + negative maternal antibody screen, transfusing Group O Pedi-Pack aliquots",
              nextId: "t2-term-neo-routine",
              isBestPractice: true,
              feedback:
                "Borrowed Maternal Shield applies! Initial forward-only ABO + Rh + negative maternal/infant screen exempts repeat crossmatches for the rest of the admission (≤4 months)!",
            },
            {
              label:
                "Intrauterine Transfusion (IUT, fetal blood type unknown) OR Neonatal Exchange Transfusion",
              nextId: "t2-term-iut-exchange",
              isBestPractice: true,
              feedback:
                "Triple-Locked Vault protocol! Enforce Group O Rh-negative, maternal AHG compatibility, fresh ≤5–7d, HbS-negative, CMV-seronegative (for IUT), and CSA Z902 irradiation limits!",
            },
          ],
        },
        "t2-term-oneg-trauma": {
          id: "t2-term-oneg-trauma",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Emergency Uncrossmatched Group O Rh-Negative (K-Negative) Release",
          outcomeAction:
            "Verify signed physician emergency release authorization, label units conspicuously 'UNCROSSMATCHED — EMERGENCY RELEASE', pull and retain donor segments before issue, obtain a pre-transfusion patient EDTA tube, and immediately perform ABO/Rh, antibody screen, and retrospective crossmatches. If any incompatibility emerges later, telephone the bedside physician and Transfusion Medicine Physician immediately!",
          canadaRule:
            "2026 CBS / NAC Guidelines & CAMLPR PT-8, RC-2, RC-3: Strictly prioritize Group O Rh-negative (and K-negative) uncrossmatched RBCs for females of childbearing potential (≤45 yrs), pediatrics, and unknown sex/age.",
        },
        "t2-term-opos-trauma": {
          id: "t2-term-opos-trauma",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Emergency Uncrossmatched Group O Rh-Positive Release (2026 Conservation)",
          outcomeAction:
            "Issue Group O Rh-positive RBCs under signed physician emergency authorization, tag 'UNCROSSMATCHED — EMERGENCY RELEASE', pull donor segments, draw pre-transfusion EDTA sample, and complete ABO/Rh, antibody screen, and retrospective crossmatches STAT. Switch to ABO/Rh-specific units once 2 concordant determinations are confirmed!",
          canadaRule:
            "2026 Canadian NAC / CBS O-Negative Conservation Standard: Uncrossmatched Group O Rh-positive RBCs are safe and recommended for males and females >45 years (without known anti-D) during hemorrhage/shortage to protect O-negative supply.",
        },
        "t2-term-mtp-switch": {
          id: "t2-term-mtp-switch",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Balanced 1:1:1 MTP Resuscitation & Safe ABO Switch-Back Protocol",
          outcomeAction:
            "Confirm compatibility with Group A donor RBCs by Immediate-Spin (IS) crossmatch on a freshly drawn post-transfusion specimen before switching (stay on Group O if incompatible due to passive anti-A!). Deliver balanced 1:1:1 RBC:Plasma:Platelets (AB or low-titre Group A plasma), early TXA (<3h), and fibrinogen concentrate/cryo (target fibrinogen >1.5–2.0 g/L). Infuse via approved blood warmer, replace ionized Ca²⁺ for citrate toxicity, monitor K⁺, and accept returned unused RBCs ONLY if unbroken and ≤10°C (≤30 min).",
          canadaRule:
            "2026 CBS Clinical Guide & CSA Z902: Canadian MTP integrates 1:1:1 ratios, low-titre Group A plasma, fibrinogen concentrate, blood warmers, fresh-sample switch-back checks, and strict 1–6°C storage / 1–10°C shipping & return limits.",
        },
        "t2-term-neo-routine": {
          id: "t2-term-neo-routine",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Neonatal (<4 Months) Exempt Repeat-Crossmatch & CMV-Safe Protocol",
          outcomeAction:
            "Perform initial ABO forward-only grouping (NO reverse grouping!) + RhD + maternal (preferred) or infant antibody screen. Because the screen is negative and Group O RBCs are used (or non-O proven free of passive maternal IgG anti-A/B at AHG), NO repeat antibody screen or repeat crossmatch is needed for the rest of the admission up to 4 months! Issue sterile-docked Pedi-Pack aliquots from one donor unit to minimize donor exposure.",
          canadaRule:
            "2026 CSA Z902 / NAC Standards & CAMLPR PT-7, PT-8: Standard CBS universal pre-storage leukoreduced RBCs (<5 × 10⁶ WBCs) are CMV-safe for routine NICU transfusions; CMV-seronegative units are reserved strictly for IUT.",
        },
        "t2-term-iut-exchange": {
          id: "t2-term-iut-exchange",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "IUT / Exchange Triple-Locked RBCs & CSA Z902 14d/28d Irradiation Clock",
          outcomeAction:
            "Select Group O Rh-negative RBCs (when fetal type is unknown), antigen-negative for all maternal antibodies, AHG crossmatch-compatible with maternal serum, fresh (≤5–7 days for peak 2,3-DPG & low K⁺), HbS-negative (prevents sickling), CMV-seronegative specifically for IUT, and gamma/X-ray irradiated (25 Gy to prevent fatal TA-GVHD). Transfuse within 24 hours of irradiation (or wash) for IUT/neonatal exchange to prevent lethal hyperkalemia!",
          canadaRule:
            "2026 CSA Z902 / CBS CRITICAL CANADA RULE: General irradiated RBCs expire 14 days post-irradiation OR 28 days from collection, WHICHEVER COMES FIRST (stricter than Harmening US 28 days post-irradiation!), AND ≤24 hours post-irradiation for IUT/neonatal exchange!",
        },
      },
    },
  ],
  cheatSheet: [
    {
      category: "Positive ID, Hemolysis & CSA Z902 96-Hour Specimen Validity",
      rule: "Require ≥2 independent unique patient IDs + collector ID + collection date/time matching requisition identically. ZERO relabelling/amending of mislabelled tubes (WBIT = #1 fatal ABO HTR cause!). Reject grossly hemolyzed specimens (masks complement-mediated antibody hemolysis). Prefer EDTA over clotted serum (prevents in-vitro C3 binding). Valid for 96 hours (4 days) if transfused or pregnant within past 3 months (or unknown). Store patient specimen + donor segments ≥7 days post-transfusion at 1–6°C.",
      siValue: "CSA Z902 Validity: 96 Hours (4 Days) · Retention: ≥7 Days at 1–6°C",
      examTrap:
        "Legacy Harmening 2012 / US AABB says 72 hours — Canada (CSA Z902 / CSTM) uses 96 hours! Never let a nurse 'fix' a Blood Bank label: always reject and recollect!",
      is2026Update: true,
    },
    {
      category: "CSA Z902 Electronic (Computer) Crossmatch — All 4 Pillars",
      rule: "Computer comparison of patient & donor ABO/Rh with zero wet crossmatch tubes. Allowed ONLY when ALL 4 pillars are met: (1) 2 separate concordant patient ABO/Rh determinations (current + historical OR 2nd independent check specimen), (2) NEGATIVE current antibody screen, (3) ZERO historical clinically significant antibodies, (4) validated LIS with automatic ABO mismatch alert + confirmed CBS donor segment ABO/Rh.",
      siValue: "2 Concordant ABO/Rh + Neg Screen + 0 Ab History + Validated LIS",
      examTrap:
        "First-time patient with only ONE ABO specimen on file CANNOT receive Electronic Crossmatch until a 2nd independent ABO check sample confirms their blood group (prevents WBIT)!",
      is2026Update: true,
    },
    {
      category: "Immediate-Spin (IS) vs. Mandatory Full 37°C/AHG Crossmatch",
      rule: "Immediate-Spin (IS) crossmatch (patient plasma + donor RBCs at RT) detects ABO (IgM) incompatibility ONLY — permitted only when screen is negative and zero history of clinically significant antibodies (e.g., LIS downtime or 1 ABO record). Full 37°C/AHG crossmatch + antigen-negative donor units is MANDATORY whenever the patient has ANY current OR historical clinically significant warm IgG antibody (e.g., anti-Jkᵃ, anti-K, anti-E) — even if today's antibody screen is negative!",
      siValue: "IS = ABO IgM Only · Current OR Historical IgG Ab = Ag-Neg + Full AHG",
      examTrap:
        "Negative screen + Negative autocontrol + 2+ AHG incompatible donor unit (IS = 0) → Warm IgG alloantibody in patient plasma against a donor low-incidence antigen (or homozygous dosage cell)!",
    },
    {
      category: "Emergency Uncrossmatched Release & 2026 Canadian O-Pos Triage",
      rule: "Requires SIGNED PHYSICIAN authorization (NEVER MLT alone!). Tag units 'UNCROSSMATCHED — EMERGENCY RELEASE', pull & retain donor segments before issue, draw pre-transfusion EDTA sample, and complete ABO/Rh, screen & retrospective crossmatches STAT (call MD immediately if incompatible!). 2026 CBS/NAC conservation: reserve O-negative (K-negative) for females of childbearing potential (≤45 yrs) & pediatrics; issue O-positive to males & females >45 yrs (no known anti-D).",
      siValue: "O-Neg (K−): Females ≤45y & Pediatrics · O-Pos: Males & Females >45y",
      examTrap:
        "Transfusion 100 Q83 & Q52 classic: MLT NEVER authorizes emergency release (physician signs!), and O-positive IS feasible/recommended for older females (>45y) & males in emergency shortages!",
      is2026Update: true,
    },
    {
      category: "Massive Transfusion Protocol (MTP), Lethal Triad & Switch-Back",
      rule: "MTP (≥1 blood volume/24h or rapid severe hemorrhage): balanced 1:1:1 RBC:Plasma:Platelets (AB or Canadian low-titre Group A thawed plasma) + early TXA (<3h) + Canadian fibrinogen concentrate (or cryo) targeting fibrinogen >1.5–2.0 g/L. Break the Lethal Triad (hypothermia, acidosis, coagulopathy) with an APPROVED blood warmer (NEVER microwave/hot water bath!). Treat citrate hypocalcemia with IV Ca²⁺ and monitor storage hyperkalemia. Before switching a non-O patient back to ABO-specific RBCs after large-volume Group O blood, confirm IS compatibility on a FRESH post-transfusion sample!",
      siValue: "Ratio 1:1:1 · Target Fibrinogen >1.5–2.0 g/L · Monitor Ionized Ca²⁺ & K⁺",
      examTrap:
        "ABO Switch-Back Trap: Large-volume Group O whole blood/plasma leaves passive anti-A/B that can hemolyze newly switched Group A/B RBCs — always verify IS crossmatch on a fresh specimen first!",
      is2026Update: true,
    },
    {
      category: "RBC Cold Chain (Storage/Shipping/Return) & Autologous Discard",
      rule: "RBC storage: 1–6°C (CPDA-1 = 35 days; AS-1/AS-3/SAGM = 42 days). RBC shipping: 1–10°C. Unused RBCs returned from ward may re-enter inventory ONLY if seal is unbroken, visual inspection passes (no hemolysis/clots/purple discoloration), AND temperature has NOT exceeded 10°C (classic 30-min out-of-fridge threshold). Unused autologous blood MUST be discarded after expiry — NEVER crossed over to general, trauma, or neonatal inventory!",
      siValue: "Storage: 1–6°C · Shipping & Max Return Temp: 1–10°C (≤30 min)",
      examTrap:
        "Transfusion 100 Q50, Q80 & Q86 triple-recall: Storage is 1–6°C, shipping/return ceiling is 10°C (NOT 4°C or 6°C!), and unused autologous units are ALWAYS discarded at expiry!",
    },
    {
      category: "Neonatal (<4 Months) Compatibility & Repeat-XM Exemption",
      rule: "Neonates (<4 months) lack mature isoagglutinins and rarely form new alloantibodies; circulating IgG antibodies are maternal. Initial workup: ABO FORWARD grouping ONLY (NO reverse grouping!) + RhD + antibody screen (maternal serum/plasma preferred, or infant). If screen is negative and Group O (or maternal-compatible with no IgG anti-A/B at AHG) RBCs are transfused, NO repeat screen or repeat crossmatch is needed for the remainder of the admission (up to 4 months). Use sterile-docked Pedi-Packs from 1 donor unit.",
      siValue: "Neonates <4 Mo: Forward ABO Only + 1 Initial Screen → Exempt Repeat XM",
      examTrap:
        "Transfusion 100 Q78 classic: Reverse grouping is NOT performed on cord/neonatal blood because newborns have not yet synthesized their own anti-A/anti-B! Always check maternal/infant AHG anti-A/B if switching a Group A baby of a Group O mother to Group A RBCs!",
    },
    {
      category: "IUT Specs, CMV-Safe Leukoreduction & CSA Z902 14d/28d Irradiation",
      rule: "IUT (unknown fetal type): Group O Rh-negative, AHG-compatible with maternal serum, fresh (≤5–7 days), HbS-negative (also for exchange & Sickle Cell!), CMV-seronegative (CBS universal pre-storage leukoreduction <5×10⁶ WBCs is CMV-safe for routine NICU/immunocompromised per NAC!), and irradiated (25 Gy) to prevent fatal TA-GVHD. CSA Z902 Irradiated RBC Expiry = 14 days post-irradiation OR 28 days from collection, WHICHEVER COMES FIRST (and ≤24h post-irradiation for IUT/neonatal exchange due to K⁺ leak!).",
      siValue: "CSA Z902 Irradiated RBC: 14d Post-Irrad OR 28d From Collection (First!) · IUT ≤24h",
      examTrap:
        "#1 Canada vs. US Board Trap: Harmening 2012 US AABB says 28 days post-irradiation — Canadian CSA Z902 strictly caps irradiated RBCs at 14 days post-irradiation OR 28 days from collection, whichever comes first!",
      is2026Update: true,
    },
  ],
  questions: [
    {
      id: "tm6-q01",
      discipline: "transfusion",
      moduleId: "tm-6",
      dacumDomain: "SC",
      dacumCode: "SC-9",
      difficulty: "applied",
      stem: "Two pre-transfusion pink-top EDTA specimens arrive at the Blood Bank bench. Specimen A has a misspelled last name and lacks a second unique patient identifier; the ward nurse offers to walk down and relabel the tube. Specimen B is accurately labelled with two unique identifiers, date/time, and collector ID, but after centrifugation the plasma is grossly cherry-red (hemolyzed). What is the mandatory action for BOTH specimens under CSA Z902?",
      options: [
        "Allow the nurse to relabel Specimen A after signing a waiver, and test Specimen B using gel crossmatching because hemolysis only affects tube tests.",
        "Reject BOTH specimens immediately, prohibit any relabelling of Specimen A, document the discrepancies, and request fresh EDTA recollections (hemolysis in Specimen B masks antibody-mediated in-vitro complement hemolysis).",
        "Test Specimen A for ABO/Rh to confirm whether it matches historical LIS records before deciding, and wash the RBCs of Specimen B to proceed with compatibility testing.",
        "Accept Specimen A because the requisition has the correct health card number, and dilute Specimen B 1:4 in saline to clear the pink plasma.",
      ],
      correctIndex: 1,
      analogyRationale:
        "Remember our Airport ID Desk! Zero tolerance protects lives: (1) NEVER relabel or amend a Blood Bank tube — Wrong Blood in Tube (WBIT) is the leading cause of fatal ABO hemolytic transfusion reactions, and matching a historical ABO never proves identity since ~40% of patients share O-pos or A-pos! (2) Grossly hemolyzed specimens MUST be rejected because free hemoglobin in the plasma masks true antibody-mediated complement hemolysis in vitro (Transfusion 100 Q48)!",
      distractorNotes: [
        "Option A violates two zero-tolerance rules: waivers never authorize relabelling a Blood Bank tube, and gross hemolysis invalidates compatibility testing across all platforms.",
        "Option C is dangerous: historical ABO matching cannot rule out WBIT, and washing RBCs does not fix hemolyzed patient plasma needed for antibody screening and crossmatching.",
        "Option D violates CSA Z902 labeling integrity and destroys test sensitivity by diluting patient antibodies 1:4.",
      ],
      sourceCitation:
        "CSA Z902: Blood and Blood Components; OCR-Verified Transfusion 100 Recall Q48 (Hemolyzed Specimen); CAMLPR Transfusion DACUM SC-3, SC-9, PT-10.",
    },
    {
      id: "tm6-q02",
      discipline: "transfusion",
      moduleId: "tm-6",
      dacumDomain: "SC",
      dacumCode: "SC-3",
      difficulty: "foundational",
      is2026Update: true,
      canadaUpdateNote:
        "CSA Z902 / CSTM Canadian standards establish a 96-hour (4-day) pre-transfusion specimen validity window for patients transfused or pregnant within the past 3 months (or unknown history), updating the older Harmening 2012 / US AABB 72-hour rule.",
      stem: "A 66-year-old inpatient received 2 units of RBCs 18 days ago and now drops to hemoglobin 74 g/L, prompting a new order for 2 units of RBCs. Her current properly labelled EDTA Group & Screen specimen in the Blood Bank refrigerator was collected 86 hours ago. Under 2026 Canadian CSA Z902 standards, is this specimen still valid for crossmatching?",
      options: [
        "No — pre-transfusion specimens expire strictly at 24 hours whenever a patient has been transfused within the past year.",
        "No — pre-transfusion specimens expire strictly at 72 hours (3 days) if transfused or pregnant within the past 3 months.",
        "Yes — pre-transfusion specimens remain valid for 14 days regardless of recent transfusion or pregnancy history.",
        "Yes — under Canadian CSA Z902 standards, specimens from patients transfused or pregnant within the past 3 months remain valid for up to 96 hours (4 days) from collection.",
      ],
      correctIndex: 3,
      analogyRationale:
        "Major 2026 Canada vs. US exam distinction! Older US textbooks (Harmening 2012 / AABB) taught a 72-hour (3-day) window — even the OCR Transfusion 100 Q70 sheet had a Canadian student's margin note 'it's 96 hrs now actually'! Under CSA Z902 and CSTM standards in Canada, a pre-transfusion specimen for a patient transfused or pregnant within the past 3 months (or with unknown history) is valid for 96 hours (4 days) from collection, so 86 hours is completely valid!",
      distractorNotes: [
        "Option A is false: 24 hours is the post-irradiation transfusion limit for IUT/neonatal exchange, not general adult specimen validity.",
        "Option B reflects the legacy US AABB / Harmening 2012 72-hour rule rather than the current Canadian CSA Z902 96-hour standard.",
        "Option C is dangerous: extended 14–30 day pre-admission windows apply ONLY when there has been NO transfusion or pregnancy within the past 3 months.",
      ],
      sourceCitation:
        "CSA Z902: Blood and Blood Components (2026); CSTM Standards for Hospital Transfusion Services; OCR-Verified Transfusion 100 Recall Q62 & Q70; CAMLPR DACUM SC-3, SC-4.",
    },
    {
      id: "tm6-q03",
      discipline: "transfusion",
      moduleId: "tm-6",
      dacumDomain: "PT",
      dacumCode: "PT-8",
      difficulty: "applied",
      is2026Update: true,
      canadaUpdateNote:
        "CSA Z902 Electronic (Computer) Crossmatch requires 2 separate concordant patient ABO/Rh determinations (current + historical OR 2nd independent check sample), negative current screen, zero historical clinically significant antibodies, and a validated LIS with confirmed donor ABO/Rh.",
      stem: "A Canadian hospital Blood Bank operates a validated Laboratory Information System (LIS) with confirmed CBS donor segment ABO/Rh records. Which of the following four patients strictly qualifies for an Electronic (Computer) Crossmatch under CSA Z902?",
      options: [
        "A 52-year-old male (Hb 76 g/L) with a current Group B Rh-positive result matching a separate historical LIS Group B Rh-positive record, a negative current antibody screen, and zero history of clinically significant antibodies.",
        "A 40-year-old first-time patient (Hb 72 g/L) with ONE Group O Rh-positive specimen on file, a negative current antibody screen, and no known antibody history.",
        "A 61-year-old female (Hb 75 g/L) with two concordant Group A Rh-positive records and a negative current antibody screen, whose 2021 LIS record documents anti-E.",
        "A 48-year-old male (Hb 70 g/L) with two concordant Group O Rh-negative records and a 2+ positive current antibody screen pending panel identification.",
      ],
      correctIndex: 0,
      analogyRationale:
        "Walk right through the 4 CSA Z902 Automated E-Gate pillars! Patient A passes ALL FOUR: (1) 2 separate concordant ABO/Rh determinations (current + historical), (2) negative current antibody screen, (3) zero historical clinically significant antibodies, and (4) validated LIS with confirmed donor ABO/Rh! Every other patient breaks a mandatory pillar!",
      distractorNotes: [
        "Option B fails Pillar 1: a first-time patient with only ONE ABO/Rh determination on file cannot use Electronic Crossmatch until a 2nd independent ABO check sample confirms their blood group (WBIT protection).",
        "Option C fails Pillar 3: a historical clinically significant warm IgG antibody (anti-E) permanently disqualifies Electronic Crossmatch even when today's screen is negative — requires E-negative RBCs + full AHG crossmatch!",
        "Option D fails Pillar 2: a positive current antibody screen strictly prohibits Electronic Crossmatch.",
      ],
      sourceCitation:
        "CSA Z902: Blood and Blood Components (Electronic Crossmatch Criteria); OCR-Verified Transfusion 100 Recall Q82; CAMLPR Transfusion DACUM PT-8, EI-4.",
    },
    {
      id: "tm6-q04",
      discipline: "transfusion",
      moduleId: "tm-6",
      dacumDomain: "PT",
      dacumCode: "PT-8",
      difficulty: "foundational",
      stem: "During a planned LIS computer downtime, an MLT must manually crossmatch 2 units of RBCs for a patient who has a negative current antibody screen and zero history of clinically significant antibodies. The MLT performs an Immediate-Spin (IS) crossmatch. What specific antibodies are detected by the Immediate-Spin crossmatch?",
      options: [
        "Warm-reactive IgG Rh antibodies (anti-D, anti-C, anti-E, anti-c, anti-e).",
        "Kell and Kidd IgG alloantibodies (anti-K, anti-Jkᵃ, anti-Jkᵇ).",
        "ABO antibodies (IgM anti-A, anti-B, and anti-A,B) confirming ABO compatibility only.",
        "High-titre, low-avidity (HTLA) antibodies and complement-dependent IgG Duffy antibodies.",
      ],
      correctIndex: 2,
      analogyRationale:
        "Direct Transfusion 100 Q49 recall! Mixing recipient plasma with donor RBCs at room temperature and spinning immediately (Immediate-Spin) detects cold/RT-reactive IgM ABO antibodies (anti-A, anti-B, anti-A,B) ONLY! That is why an IS crossmatch is permitted strictly when the patient has a negative current antibody screen AND zero history of clinically significant warm IgG antibodies!",
      distractorNotes: [
        "Option A is wrong: Rh antibodies are predominantly warm IgG antibodies requiring 37°C incubation and AHG — they are missed at immediate spin.",
        "Option B is wrong: Kell and Kidd are classic 37°C/AHG warm IgG danger systems that require a full IAT/AHG crossmatch, never immediate spin.",
        "Option D is wrong: Duffy and HTLA antibodies react at the AHG phase, not immediate spin.",
      ],
      sourceCitation:
        "OCR-Verified Transfusion 100 Recall Q49 (Immediate-Spin Crossmatch); Harmening Modern Blood Banking 6th Ed. Ch. 16; CAMLPR DACUM PT-8.",
    },
    {
      id: "tm6-q05",
      discipline: "transfusion",
      moduleId: "tm-6",
      dacumDomain: "PT",
      dacumCode: "PT-8",
      difficulty: "case",
      stem: "A 59-year-old woman scheduled for hip arthroplasty (Hb 78 g/L) has two concordant Group A Rh-positive determinations and a completely NEGATIVE current antibody screen. However, a historical LIS alert from 4 years ago documents a previously identified anti-Jkᵃ. What donor unit selection and crossmatch method are mandatory?",
      options: [
        "Select Group A (or O) Jk(a−) antigen-negative donor RBCs AND perform a Full 37°C/AHG crossmatch (confirming negative tube AHG reactions with IgG Check Cells).",
        "Issue standard Group A RBCs via CSA Z902 Electronic Crossmatch because the current antibody screen is negative.",
        "Issue standard Group A RBCs via Immediate-Spin crossmatch since anti-Jkᵃ has clearly disappeared from circulation.",
        "Perform an Immediate-Spin crossmatch using Jk(a+) donor RBCs pretreated with Ficin to test whether anti-Jkᵃ returns.",
      ],
      correctIndex: 0,
      analogyRationale:
        "Classic 'Kidd hides in the shadows' compatibility trap! Anti-Jkᵃ rapidly drops below serologic detection in plasma, producing a deceptively negative antibody screen years later — yet re-exposure to Jk(a+) RBCs unleashes a fierce, potentially fatal anamnestic C3d/IgG Delayed Hemolytic Transfusion Reaction 5–14 days later! Any historical clinically significant warm IgG antibody permanently bans Electronic and IS crossmatching and mandates lifelong antigen-negative (Jk(a−)) RBCs PLUS a full 37°C/AHG crossmatch!",
      distractorNotes: [
        "Option B violates Pillar 3 of CSA Z902 Electronic Crossmatch (zero history of clinically significant antibodies) and risks a lethal DHTR.",
        "Option C ignores the immunological memory of IgG alloantibodies: an invisible plasma titer does not mean the patient's memory B-cells are gone!",
        "Option D dangerously proposes giving Jk(a+) blood to a patient with documented anti-Jkᵃ!",
      ],
      sourceCitation:
        "CSA Z902 / CSTM Standards for Hospital Transfusion Services; Harmening 6th Ed. Ch. 8 & 16; CAMLPR Transfusion DACUM PT-8, EI-4.",
    },
    {
      id: "tm6-q06",
      discipline: "transfusion",
      moduleId: "tm-6",
      dacumDomain: "PT",
      dacumCode: "PT-8",
      difficulty: "case",
      stem: "An MLT performs a full tube crossmatch on a Group O Rh-positive patient whose current antibody screen is negative and whose autocontrol is negative. Donor Unit #1 is compatible at all phases, whereas Donor Unit #2 yields: IS = 0, 37°C = 0, AHG = 2+ (Check Cells = Not Applicable). What is the most probable cause of this incompatible crossmatch with Unit #2?",
      options: [
        "An ABO grouping error in either the patient or Donor Unit #2.",
        "Warm autoantibody or multiple myeloma rouleaux in the patient's plasma.",
        "A warm IgG alloantibody in patient plasma reacting with an antigen present on Donor Unit #2 RBCs (e.g., an antibody to a low-incidence antigen absent on screening cells, or a dosage antibody reacting with homozygous donor cells).",
        "A positive Direct Antiglobulin Test (DAT) on the patient's own red blood cells.",
      ],
      correctIndex: 2,
      analogyRationale:
        "Grounded directly in Transfusion 100 Q53! Read every clue systematically: (1) IS = 0 rules out ABO IgM mismatch and rouleaux; (2) Negative Autocontrol rules out warm autoantibody and patient DAT positivity; (3) Unit #1 compatible while Unit #2 reacts 2+ at AHG points squarely to a warm IgG alloantibody in patient plasma targeting an antigen carried specifically by Donor Unit #2 (classically a low-incidence antigen like Kpᵃ/Wrᵃ/Cw missing from commercial screening cells, OR a weak dosage antibody reacting only with a homozygous donor cell — also verify donor unit DAT isn't positive!).",
      distractorNotes: [
        "Option A is wrong: ABO incompatibility manifests strongly (3+/4+ or hemolysis) at Immediate-Spin (IS), not IS = 0 / AHG = 2+.",
        "Option B is ruled out by the NEGATIVE autocontrol (warm autoantibodies and rouleaux react with the patient's own cells too, and rouleaux disperses upon saline washing prior to AHG!).",
        "Option D is wrong: a positive patient DAT would cause a positive autocontrol, whereas the patient's own RBCs are not even in the major crossmatch tube (patient plasma + donor RBCs)!",
      ],
      sourceCitation:
        "OCR-Verified Transfusion 100 Recall Q53 (Incompatible AHG Crossmatch); Harmening 6th Ed. Ch. 16 (Troubleshooting Incompatible Crossmatches); CAMLPR DACUM PT-8, EI-2.",
    },
    {
      id: "tm6-q07",
      discipline: "transfusion",
      moduleId: "tm-6",
      dacumDomain: "RC",
      dacumCode: "RC-2",
      difficulty: "applied",
      stem: "A trauma patient arrives in hemorrhagic shock (Hb 56 g/L, BP 74/42 mmHg) with no Group & Screen on file. The emergency physician demands 4 units of uncrossmatched Group O RBCs immediately. Which Blood Bank workflow strictly complies with CSA Z902 and Canadian CSTM standards?",
      options: [
        "The MLT independently signs the emergency release authorization, issues 4 untagged Group O units, and skips crossmatching since the blood will already be transfused.",
        "Obtain signed physician authorization for emergency release, label each unit 'UNCROSSMATCHED — EMERGENCY RELEASE', pull and retain donor segments before issue, obtain a pre-transfusion patient EDTA sample, and complete ABO/Rh, antibody screen, and retrospective crossmatches STAT.",
        "Refuse to release any RBCs until a full 45-minute ABO/Rh, antibody screen, and AHG crossmatch are finished because uncrossmatched blood is prohibited by CSA Z902.",
        "Release the 4 units immediately without saving donor segments, and run ABO/Rh ONLY on the patient sample the next morning.",
      ],
      correctIndex: 1,
      analogyRationale:
        "Direct Transfusion 100 Q83 & CSA Z902 emergency release protocol! Remember Trauma Air-Traffic Control: (1) Only a PHYSICIAN may authorize uncrossmatched emergency release (NEVER the MLT!); (2) Tag every bag clearly as 'UNCROSSMATCHED — EMERGENCY RELEASE'; (3) Pull and retain donor segments before the units leave the bench; (4) Collect a pre-transfusion patient EDTA specimen and complete ABO/Rh, antibody screen, and retrospective crossmatches STAT — calling the physician immediately if an incompatibility is detected!",
      distractorNotes: [
        "Option A fails both legal authorization (MLT cannot authorize emergency release) and post-release retrospective testing requirements.",
        "Option C causes fatal preventable hemorrhage: CSA Z902 explicitly provides an emergency uncrossmatched release pathway when delay threatens life.",
        "Option D breaks CSA Z902 traceability: without pulled donor segments, you cannot perform retrospective crossmatches or investigate an acute transfusion reaction!",
      ],
      sourceCitation:
        "CSA Z902 / CSTM Standards (Urgent & Emergency Release); OCR-Verified Transfusion 100 Recall Q83; CAMLPR Transfusion DACUM SC-8, PT-8, RC-2.",
    },
    {
      id: "tm6-q08",
      discipline: "transfusion",
      moduleId: "tm-6",
      dacumDomain: "PT",
      dacumCode: "PT-9",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "2026 Canadian NAC and CBS Group O-Negative Conservation guidelines strictly reserve uncrossmatched Group O Rh-negative (and K-negative) RBCs for females of childbearing potential (≤45 years) and pediatric patients, while authorizing Group O Rh-positive RBCs for males and females >45 years without known anti-D.",
      stem: "A Canadian trauma centre is experiencing a critical shortage of Group O Rh-negative RBCs (only 4 units left in stock) when three critically bleeding uncrossmatched trauma patients arrive simultaneously (none have known anti-D): Patient 1 is a 24-year-old female; Patient 2 is a 56-year-old male; Patient 3 is a 71-year-old female. Under 2026 Canadian NAC / CBS conservation guidelines, which uncrossmatched RBC allocation is optimal?",
      options: [
        "Issue Group O Rh-negative RBCs to all three patients equally because O-positive blood may never be given to any patient with unknown Rh type.",
        "Issue Group O Rh-positive RBCs to the 24-year-old female and reserve Group O Rh-negative exclusively for the 71-year-old female.",
        "Issue Group AB Rh-negative RBCs to all three patients because AB is the universal RBC donor.",
        "Reserve Group O Rh-negative (ideally K-negative) RBCs strictly for the 24-year-old female (childbearing potential ≤45 years), and issue Group O Rh-positive RBCs to both the 56-year-old male and the 71-year-old female.",
      ],
      correctIndex: 3,
      analogyRationale:
        "Pure 2026 Canadian CBS/NAC stewardship grounded in Transfusion 100 Q52! Group O Rh-negative blood (~7% of donors) must be fiercely protected for females of childbearing potential (≤45 years) and pediatrics to prevent anti-D (and anti-K) alloimmunization and severe HDFN in future pregnancies! Adult males and females beyond childbearing potential (>45 years) without known anti-D safely receive Group O Rh-positive RBCs during massive hemorrhage or shortage!",
      distractorNotes: [
        "Option A exhausts the last 4 O-negative units unnecessarily, jeopardizing the 24-year-old woman and future obstetric/pediatric emergencies.",
        "Option B completely inverts childbearing-potential priority — exposing a 24-year-old woman to anti-D HDFN risk!",
        "Option C confuses RBCs with plasma: Group AB is the universal PLASMA donor, whereas Group O is the universal RBC donor (giving AB RBCs to an O patient causes lethal AHTR!).",
      ],
      sourceCitation:
        "Canadian Blood Services (CBS) & National Advisory Committee (NAC) Group O-Negative Conservation Guidelines (2025–2026); OCR-Verified Transfusion 100 Recall Q52; CAMLPR DACUM PT-9, EI-5.",
    },
    {
      id: "tm6-q09",
      discipline: "transfusion",
      moduleId: "tm-6",
      dacumDomain: "PT",
      dacumCode: "PT-8",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "Modern Canadian Massive Hemorrhage Protocols emphasize balanced 1:1:1 RBC:Plasma:Platelets, early TXA (<3h), low-titre Group A or AB plasma, and pathogen-reduced Fibrinogen Concentrate (or cryo) targeting fibrinogen >1.5–2.0 g/L.",
      stem: "During a Massive Transfusion Protocol (MTP) for severe pelvic trauma, a patient has rapidly received 10 units of cold stored RBCs. Stat labs show fibrinogen 1.0 g/L, platelets 48 ×10⁹/L, ionized calcium 0.80 mmol/L (Ref: 1.15–1.32 mmol/L), potassium 5.9 mmol/L, and core temperature 34.6°C. Which comprehensive Canadian MTP strategy best addresses both hemostasis and these metabolic complications?",
      options: [
        "Deliver balanced 1:1:1 RBC:Plasma:Platelets + early TXA (<3h) + Canadian fibrinogen concentrate (or cryo) targeting fibrinogen >1.5–2.0 g/L; infuse through an approved blood warmer to break the Lethal Triad; administer IV calcium to reverse citrate toxicity; and monitor/treat hyperkalemia.",
        "Continue infusing RBCs alone without plasma or platelets until hemoglobin exceeds 120 g/L, warm the RBC bags in a 45°C water bath, and withhold calcium to prevent thrombosis.",
        "Administer EDTA chelator to lower potassium and wait 4 hours for frozen cryoprecipitate before giving any plasma or fibrinogen.",
        "Switch exclusively to 0.9% normal saline crystalloid boluses to dilute the elevated potassium and restore clotting factors.",
      ],
      correctIndex: 0,
      analogyRationale:
        "Every hallmark of Massive Transfusion Physiology in one Canadian SI case! (1) Balanced 1:1:1 (RBC:Plasma:Platelets) + early TXA (<3h) + Fibrinogen Concentrate/cryo (target fibrinogen >1.5–2.0 g/L) corrects dilutional coagulopathy; (2) An APPROVED blood warmer breaks the Lethal Triad (hypothermia + acidosis + coagulopathy); (3) Citrate anticoagulant chelates ionized Ca²⁺ (0.80 mmol/L!), impairing both cardiac contractility and coagulation — give IV calcium!; (4) Stored RBCs leak K⁺ (5.9 mmol/L) — monitor ECG/K⁺ closely!",
      distractorNotes: [
        "Option B is fatal: RBCs alone worsen dilutional coagulopathy, 45°C water baths cause catastrophic thermal hemolysis (>42°C), and severe hypocalcemia (0.80 mmol/L) causes cardiac arrest and coagulopathy!",
        "Option C worsens hypocalcemia (EDTA chelates Ca²⁺!) and dangerously delays critical fibrinogen replacement.",
        "Option D worsens dilutional coagulopathy, acidosis, and hypothermia!",
      ],
      sourceCitation:
        "Canadian Blood Services (CBS) Clinical Guide to Transfusion — Massive Hemorrhage Protocol (2025–2026); Harmening 6th Ed. Ch. 17; CAMLPR DACUM PT-8, EI-5.",
    },
    {
      id: "tm6-q10",
      discipline: "transfusion",
      moduleId: "tm-6",
      dacumDomain: "RC",
      dacumCode: "RC-3",
      difficulty: "case",
      stem: "A trauma patient receives 8 units of uncrossmatched Group O RBCs and Group O whole blood/plasma during initial resuscitation. Two concordant pre-transfusion specimens now confirm the patient's native blood type is Group A Rh-positive (negative antibody screen). Before switching the patient back to Group A Rh-positive RBCs to conserve Group O stock, what critical bench check MUST the MLT perform?",
      options: [
        "Perform an elution on the patient's pre-transfusion sample and type the patient for Duffy and Kidd antigens.",
        "Switch immediately to Group A RBCs via Electronic Crossmatch using the pre-transfusion sample because the patient's native blood group is Group A.",
        "Collect a FRESH current post-transfusion specimen and perform an Immediate-Spin (IS) crossmatch with Group A donor RBCs to confirm no residual passive anti-A is present (staying on Group O RBCs if incompatible!).",
        "Keep the patient permanently on Group O RBCs for the rest of their life whenever more than 2 units of Group O blood are transfused.",
      ],
      correctIndex: 2,
      analogyRationale:
        "The classic MTP ABO Switch-Back Trap! Whenever a non-Group O patient (Group A, B, or AB) receives large volumes of Group O blood containing donor plasma (anti-A/anti-B), circulating passive anti-A can persist in the patient's bloodstream and hemolyze newly infused Group A RBCs! Therefore, draw a FRESH post-transfusion specimen and verify compatibility with Group A donor RBCs via Immediate-Spin crossmatch before switching back — if incompatible, remain on Group O RBCs until passive anti-A clears!",
      distractorNotes: [
        "Option A is irrelevant to ABO switch-back compatibility.",
        "Option B is dangerous: the pre-transfusion tube reflects plasma BEFORE Group O infusion and cannot detect passive donor anti-A now circulating in the patient!",
        "Option D is overly restrictive and wastes Group O stock: once passive anti-A clears (IS-compatible on a fresh specimen), patients safely switch back to their native Group A!",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 17 (Massive Transfusion & ABO Switching); CBS Clinical Guide to Transfusion; CAMLPR DACUM PT-8, RC-3.",
    },
    {
      id: "tm6-q11",
      discipline: "transfusion",
      moduleId: "tm-6",
      dacumDomain: "SC",
      dacumCode: "SC-4",
      difficulty: "foundational",
      stem: "Two operational inventory questions arise on the evening Blood Bank shift: (1) A ward nurse returns an unopened allogeneic RBC unit 15 minutes after issue because the transfusion was cancelled; (2) An unused autologous RBC unit collected for a patient's surgery reaches its expiration date in the Blood Bank refrigerator. What are the exact temperature limits and disposition rules for these two units?",
      options: [
        "RBCs store at 1–6°C and ship at 1–10°C; the returned unit may re-enter inventory ONLY if temperature did NOT exceed 4°C; the unused autologous unit may be crossed over to adult trauma inventory.",
        "RBCs store at 1–6°C and ship at 1–10°C; the returned unit may re-enter inventory ONLY if unbroken, visually normal, and temperature has NOT exceeded 10°C (classic 30-min rule); the unused autologous unit MUST be discarded after expiry (never crossed over).",
        "RBCs store at 20–24°C and ship at 1–6°C; the returned unit may re-enter inventory up to 22°C; the unused autologous unit may be aliquoted for NICU neonates.",
        "RBCs store at 2–8°C and ship at 2–8°C; returned RBC units must always be discarded after 5 minutes out of the Blood Bank; unused autologous units are donated to research automatically.",
      ],
      correctIndex: 1,
      analogyRationale:
        "Triple-recall mastery from Transfusion 100 Q50, Q80, and Q86! Lock all three numbers cleanly: (1) RBC STORAGE = 1–6°C (CPDA-1 35 days; AS-1/AS-3/SAGM 42 days); (2) RBC SHIPPING & MAX RETURN TEMPERATURE = 1–10°C (classic 30-minute rule out of temperature control, unbroken seal, normal visual check before re-entry); (3) Unused AUTOLOGOUS units are NEVER crossed over to general, trauma, or neonatal allogeneic inventory — they MUST be discarded after expiry (because autologous donors do not meet identical allogeneic screening/safety criteria)!",
      distractorNotes: [
        "Option A sets the return ceiling too low (10°C, not 4°C!) and dangerously violates autologous non-crossover policy.",
        "Option C confuses RBC storage (1–6°C) with platelet storage (20–24°C with continuous agitation!) and violates autologous discard rules.",
        "Option D uses incorrect storage/shipping ranges (1–6°C / 1–10°C, not 2–8°C) and invents a 5-minute discard cutoff.",
      ],
      sourceCitation:
        "CSA Z902: Blood and Blood Components; OCR-Verified Transfusion 100 Recalls Q50 (Shipping 1–10°C), Q80 (Autologous Discard) & Q86 (Return ≤10°C); CAMLPR DACUM SC-4, PT-9, QA-7.",
    },
    {
      id: "tm6-q12",
      discipline: "transfusion",
      moduleId: "tm-6",
      dacumDomain: "PT",
      dacumCode: "PT-7",
      difficulty: "applied",
      stem: "A 3-week-old NICU infant (Hb 82 g/L) had initial admission blood bank testing showing Group A Rh-positive (forward grouping only; no reverse grouping) and a negative maternal antibody screen. The baby received one sterile-docked aliquot of Group O Rh-positive RBCs 10 days ago and now needs a second Group O aliquot during the same hospital admission (now age 4.5 weeks). What pre-transfusion testing is required under CSA Z902?",
      options: [
        "No repeat antibody screen and no repeat crossmatch are required for the remainder of the hospital admission (up to 4 months of age) because the initial screen was negative and Group O RBCs are being transfused.",
        "A fresh infant EDTA specimen is mandatory every 96 hours for repeat ABO forward/reverse grouping and full AHG crossmatching.",
        "Reverse ABO grouping must now be added to detect the infant's mature IgM anti-B antibodies before issuing Group O RBCs.",
        "A repeat maternal antibody screen is mandatory before every single neonatal RBC aliquot regardless of age.",
      ],
      correctIndex: 0,
      analogyRationale:
        "Welcome to the Newborn Nursery Vault! Infants under 4 months of age do not reliably synthesize their own ABO isoagglutinins (so NO reverse grouping on cord/neonatal blood — Transfusion 100 Q78!) nor form new RBC alloantibodies. Therefore, once initial forward ABO + RhD + maternal (preferred) or infant antibody screen is NEGATIVE, NO repeat antibody screen or repeat crossmatch is required for Group O (or maternal-compatible AHG-negative anti-A/B) RBC transfusions for the entire remainder of the admission up to 4 months of age!",
      distractorNotes: [
        "Option B applies the adult 96-hour repeat-draw rule to a <4-month neonate, causing unnecessary iatrogenic blood loss/anemia in a tiny baby!",
        "Option C is wrong: newborns generally do not produce detectable ABO isoagglutinins until ~4–6 months of age (reverse grouping is omitted under 4 months!).",
        "Option D is unnecessary once the initial maternal/infant antibody screen is negative and Group O RBCs are selected during the same admission (≤4 months).",
      ],
      sourceCitation:
        "CSA Z902 / CSTM Standards (Neonatal Pre-Transfusion Testing <4 Months); OCR-Verified Transfusion 100 Recall Q78; Harmening 6th Ed. Ch. 17; CAMLPR DACUM PT-7, PT-8.",
    },
    {
      id: "tm6-q13",
      discipline: "transfusion",
      moduleId: "tm-6",
      dacumDomain: "PT",
      dacumCode: "PT-9",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "Under 2026 Canadian NAC and CBS guidelines, CBS universal pre-storage leukoreduction (<5 × 10⁶ WBCs) renders standard RBCs CMV-safe for routine neonates and immunocompromised patients, reserving CMV-seronegative RBCs specifically for Intrauterine Transfusions (IUT).",
      stem: "A 27-week fetus with severe anti-D HDFN (fetal blood type unknown; maternal serum contains 1:256 IgG anti-D) requires an urgent Intrauterine Transfusion (IUT) at a Canadian tertiary centre. Which RBC product specification is completely accurate under 2026 Canadian CBS / NAC standards?",
      options: [
        "Group AB Rh-positive RBCs, aged 35 days, crossmatch-compatible with paternal serum, non-irradiated.",
        "Group O Rh-positive RBCs, standard 28-day expiry post-irradiation, HbS-positive acceptable, routine leukoreduced only.",
        "Group A Rh-negative RBCs, fresh ≤5–7 days, non-irradiated, crossmatch-compatible with maternal serum at immediate spin only.",
        "Group O Rh-negative RBCs, crossmatch-compatible with maternal serum at AHG, fresh (≤5–7 days), HbS-negative, CMV-seronegative (specifically reserved for IUT in Canada!), and gamma/X-ray irradiated (25 Gy; transfused within 24 hours of irradiation).",
      ],
      correctIndex: 3,
      analogyRationale:
        "Every lock on the Triple-Locked IUT Vault! (1) Unknown fetal type → Group O Rh-negative (Transfusion 100 Q64!) and antigen-negative/AHG-compatible with maternal serum (anti-D!); (2) Fresh ≤5–7 days → maximal 2,3-DPG oxygen unloading + minimal K⁺; (3) HbS-negative → prevents fetal sickling; (4) CMV-seronegative → under 2026 Canadian NAC guidelines, IUT is the ONE specific indication still requiring CMV-seronegative RBCs (whereas CBS universal pre-storage leukoreduction is CMV-safe for routine NICU!); (5) Gamma/X-ray irradiated (25 Gy) → prevents fatal TA-GVHD, transfused within 24 hours of irradiation to avoid hyperkalemia!",
      distractorNotes: [
        "Option A fails every lock: AB Rh-positive causes lethal anti-D/ABO hemolysis in the fetus, 35-day cells have dangerous K⁺, and non-irradiated cells risk fatal TA-GVHD!",
        "Option B gives Rh-positive cells against maternal anti-D, uses the wrong US 28-day post-irradiation rule, and allows HbS-positive cells!",
        "Option C gives Group A cells when fetal ABO is unknown (risking maternal IgG anti-A lysis!), omits AHG crossmatch, and omits mandatory irradiation!",
      ],
      sourceCitation:
        "Canadian Blood Services (CBS) Clinical Guide to Transfusion & NAC CMV Statement (2025–2026); CSA Z902; OCR-Verified Transfusion 100 Recall Q64; CAMLPR DACUM PT-9, EI-5.",
    },
    {
      id: "tm6-q14",
      discipline: "transfusion",
      moduleId: "tm-6",
      dacumDomain: "RC",
      dacumCode: "RC-1",
      difficulty: "applied",
      is2026Update: true,
      canadaUpdateNote:
        "CRITICAL Canada vs. US distinction: CSA Z902 / CBS mandates irradiated RBC expiry = 14 days post-irradiation OR 28 days from original collection, WHICHEVER COMES FIRST (contrasting sharply with Harmening 2012 / US AABB 28 days post-irradiation!).",
      stem: "A unit of leukoreduced SAGM red blood cells was collected by Canadian Blood Services on May 1 (normal 42-day expiry: June 12). On May 20 (Day 19 after collection), the unit is gamma-irradiated at 25 Gy for an adult hematopoietic stem-cell transplant recipient. Under Canadian CSA Z902 standards, what is the NEW mandatory expiration date to document on the bag and LIS, and why does irradiation shorten shelf life?",
      options: [
        "June 3 (14 days after irradiation on May 20) — irradiation depletes plasma albumin in the unit.",
        "May 29 (28 days from collection on May 1, because CSA Z902 enforces 14 days post-irradiation OR 28 days from collection, whichever comes first!) — irradiation prevents donor T-cell TA-GVHD but accelerates RBC membrane potassium (K⁺) leakage and lowers RBC survival.",
        "June 12 (original 42-day expiry, capped by 28 days post-irradiation = June 17) — irradiation only affects platelets, not RBC shelf life.",
        "May 21 (strictly 24 hours post-irradiation for ALL adult and pediatric recipients).",
      ],
      correctIndex: 1,
      analogyRationale:
        "The #1 highest-yield Canada vs. US calculation on the CAMLPR Transfusion exam! Apply BOTH legs of the CSA Z902 Irradiated RBC rule and pick WHICHEVER COMES FIRST: Leg 1 = 14 days post-irradiation (May 20 + 14 days = June 3); Leg 2 = 28 days from collection (May 1 + 28 days = May 29). May 29 arrives BEFORE June 3, so the unit expires May 29 (only 9 days post-irradiation)! Gamma/X-ray irradiation (25 Gy) prevents fatal TA-GVHD by damaging donor T-lymphocyte DNA, yet simultaneously injures the RBC membrane, driving rapid potassium (K⁺) efflux and decreasing 24-hour post-transfusion RBC recovery!",
      distractorNotes: [
        "Option A falls for the half-rule trap: adding 14 days to May 20 gives June 3, forgetting to check the 28-days-from-collection cap (May 29)!",
        "Option C applies the outdated Harmening 2012 / US AABB 28-days-post-irradiation rule — strictly non-compliant under Canadian CSA Z902!",
        "Option D confuses the 24-hour post-irradiation limit reserved specifically for IUT and neonatal exchange/large-volume transfusions with general adult transplant RBC storage!",
      ],
      sourceCitation:
        "CSA Z902: Blood and Blood Components (Irradiated RBC Expiry Standard, 2026); CBS Clinical Guide to Transfusion; CAMLPR Transfusion DACUM PT-9, RC-1, QA-7.",
    },
    {
      id: "tm6-q15",
      discipline: "transfusion",
      moduleId: "tm-6",
      dacumDomain: "RC",
      dacumCode: "RC-6",
      difficulty: "case",
      stem: "Twenty-five minutes after issuing 2 units of uncrossmatched Group O Rh-negative RBCs under signed physician emergency release for a bleeding trauma patient, the MLT completes retrospective testing on the pre-transfusion sample and saved donor segments. The patient's antibody screen is positive (anti-c identified), and retrospective AHG crossmatch with Unit #1 (already halfway infused!) is 3+ incompatible. What is the immediate priority action under CSA Z902 and CAMLPR RC-3 / RC-6?",
      options: [
        "Wait until both emergency units finish infusing so the patient's blood pressure stabilizes, then add a routine comment in the chart tomorrow.",
        "Discard the pre-transfusion specimen and donor segments immediately to prevent contamination, and re-run the antibody screen in 96 hours.",
        "Immediately telephone the bedside physician and Transfusion Medicine Physician to halt/evaluate the incompatible infusion, initiate transfusion reaction monitoring/workup, issue c-negative AHG-compatible RBCs for ongoing resuscitation, document all critical communications in the LIS, and retain the pre-transfusion specimen + donor segments at 1–6°C for ≥7 days.",
        "Switch the patient immediately to Group AB Rh-positive RBCs via Electronic Crossmatch because the emergency release form waived further compatibility rules.",
      ],
      correctIndex: 2,
      analogyRationale:
        "High-stakes CAMLPR RC-3 / RC-6 critical communication mastery! When retrospective compatibility testing uncovers an incompatible antibody (anti-c, 3+ AHG against an infusing unit!), EVERY SECOND COUNTS: (1) Immediately telephone the bedside physician AND Transfusion Medicine Physician so the incompatible infusion is stopped/managed and transfusion reaction monitoring begins; (2) Immediately select c-negative, AHG-compatible RBCs for any ongoing transfusion needs; (3) Document every critical notification (who was notified, exact result, date/time) in the LIS; and (4) Preserve the pre-transfusion specimen + donor segments at 1–6°C for ≥7 days!",
      distractorNotes: [
        "Option A causes severe preventable acute/delayed hemolysis by letting an incompatible 3+ AHG unit finish infusing without warning the physician!",
        "Option B destroys mandatory CSA Z902 forensic/investigation specimens (must retain ≥7 days post-transfusion at 1–6°C!).",
        "Option D is catastrophic: giving AB Rh-positive RBCs causes fatal ABO mismatch, and an emergency release form NEVER waives retrospective safety action once an antibody is discovered!",
      ],
      sourceCitation:
        "CSA Z902 / CSTM Standards (Emergency Release Follow-Up & Critical Notification); CAMLPR Transfusion DACUM RC-2, RC-3, RC-6, PT-8.",
    },
  ],
  sources: [
    "CAMLPR Transfusion Medicine DACUM Competency Profile (Feb 2025): SC-1, SC-3, SC-4, SC-8, SC-9, SC-10, PT-1, PT-7, PT-8, PT-9, PT-10, RC-1, RC-2, RC-3, RC-6",
    "CSA Z902: Blood and Blood Components & CSTM Standards for Hospital Transfusion Services (2025–2026: 96-Hour Specimen Validity, Electronic Crossmatch Criteria, 7-Day Specimen/Segment Retention & 14-Day/28-Day Irradiated RBC Expiry)",
    "Canadian Blood Services (CBS) Clinical Guide to Transfusion & National Advisory Committee (NAC) Recommendations (2025–2026: Group O-Negative Conservation, Massive Hemorrhage Protocol, Fibrinogen Concentrate & CMV-Safe Leukoreduction)",
    "Harmening D.M., Modern Blood Banking & Transfusion Practices, 6th Ed. (2012) — Chapters 16 & 17 (Pretransfusion Compatibility Testing, Emergency Release, Massive Transfusion & Neonatal/IUT Transfusion)",
    "OCR-Verified Transfusion 100 Exam Recalls (Q48, Q49, Q50, Q52, Q53, Q62, Q64, Q70, Q78, Q80, Q82, Q83, Q84, Q86) and ML7111 Transfusion Science Syllabus",
  ],
};
