import type { StudyModule } from "@/types/portal";

export const TM2_MODULE: StudyModule = {
  id: "tm-2",
  code: "TM-2",
  discipline: "transfusion",
  order: 2,
  title: "ABO & Hh Blood Group Systems — Bombay, Subgroups & Discrepancy Resolution",
  subtitle:
    "Immunodominant sugars (fucose, GalNAc, galactose), FUT1/FUT2 secretors, Bombay Oh phenotype, A1/A2 subgroups and lectins, Landsteiner's rule, and Group I–IV ABO forward/reverse discrepancy troubleshooting.",
  status: "ready",
  releasePhase: 2,
  estimatedMinutes: 95,
  dacumDomains: ["PT", "EI", "QA"],
  dacumSummary:
    "PT-1, PT-3, PT-6, PT-7, PT-9 · EI-1, EI-2, EI-4, EI-5 · QA-2, QA-4, QA-8 (Feb 2025 CAMLPR Transfusion DACUM)",
  audioUrl: "/audio/tm-2.mp3",
  audioDurationSec: 1380,
  podcastChapters: [
    {
      index: 0,
      title: "Birthday Cake Frosting: Hh/ABO Sugars, Secretors & Bombay (Oh)",
      startSec: 0,
      analogyId: "tm2-a1",
      summary:
        "Type 2 RBC vs. Type 1 secretory chains, FUT1/FUT2 fucosyltransferases, L-fucose (H), GalNAc (A), D-galactose (B), H-antigen hierarchy, and the Bombay Oh (hh) anti-H signature.",
    },
    {
      index: 1,
      title: "VIP vs. Standard Subgroups (A1/A2), Lectins, Landsteiner's Rule & Compatibility",
      startSec: 260,
      analogyId: "tm2-a3",
      summary:
        "A1 vs. A2/A3 subgroups, Dolichos biflorus (anti-A1) and Ulex europaeus (anti-H) lectins, Landsteiner's rule, Group O IgG anti-A,B, and RBC vs. Plasma compatibility inversion.",
    },
    {
      index: 2,
      title: "Passport vs. Boarding Pass: Technical Checks, Group I & Group II Discrepancies",
      startSec: 560,
      analogyId: "tm2-a2",
      treeId: "tm2-tree-1",
      summary:
        "Auditing clerical/technical errors first, resolving Group I weak/missing reverse typing (newborns, elderly, immunodeficiency), and Group II weak/extra forward typing including Acquired B.",
    },
    {
      index: 3,
      title: "Group III Rouleaux (Saline Replacement) & Group IV Extra Reverse Reactions",
      startSec: 860,
      analogyId: "tm2-a2",
      treeId: "tm2-tree-1",
      summary:
        "Recognizing Multiple Myeloma stacked-coin rouleaux and dispersing it via Saline Replacement, plus separating anti-A1, cold autoantibodies (anti-I), and unexpected IgM alloantibodies.",
    },
    {
      index: 4,
      title: "2026 Canada CSA Z902 Rules, Bombay Rare Blood & 5-Question Rapid-Fire Quiz",
      startSec: 1140,
      analogyId: "tm2-a3",
      treeId: "tm2-tree-2",
      summary:
        "CSA Z902 mandatory check-in-two ABO verification, emergency Group O RBC / AB Plasma release, CBS Rare Blood Program for Bombay Oh, monoclonal anti-B updates, and a 5-question oral drill.",
    },
  ],
  podcastTranscript: [
    // CHAPTER 0: Birthday Cake Frosting — Hh/ABO Sugars, Secretors & Bombay Oh (Turns 1-12)
    {
      id: "tm2-t1",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Welcome to Transfusion Medicine Module Two! Today we conquer the highest-stakes duo on the C A M L P R exam: the A B O and H h blood group systems, from immunodominant sugars and Bombay O sub h to every Group One through Four discrepancy!",
    },
    {
      id: "tm2-t2",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Dr. Maya, I feel comfortable with basic A, B, A B, and O until a forward and reverse mismatch hits on night shift or an exam drops Bombay O sub h and sugar transferases! Please tell me you have a sticky analogy for this.",
    },
    {
      id: "tm2-t3",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "You will love this one, Sam. Picture baking a Birthday Cake! Every red blood cell starts as a plain, bare cake sponge on its membrane. Biochemically, that bare sponge is the Type two precursor oligosaccharide chain anchored to membrane lipids and proteins.",
    },
    {
      id: "tm2-t4",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Plain bare sponge equals the Type two precursor chain on red cells! Before any sprinkles stick on top, I need a sticky layer of base frosting, right?",
    },
    {
      id: "tm2-t5",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Bingo! That base frosting is the H antigen, encoded indirectly by the F U T one gene at the H locus on chromosome nineteen. F U T one makes an enzyme called alpha one two fucosyltransferase that attaches L fucose onto the terminal galactose of that Type two precursor chain. Without L fucose, there is zero base frosting on the red blood cell!",
    },
    {
      id: "tm2-t6",
      speaker: "Sam",
      chapterIndex: 0,
      text: "So the H locus on chromosome nineteen builds the fucose base frosting first, and then the A and B genes on chromosome nine bring out the toppings! Give me a foolproof memory hook so I never mix up the A sugar and the B sugar under exam pressure.",
    },
    {
      id: "tm2-t7",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Easy memory hook: A is for Acetyl! The A gene encodes alpha one three N acetylgalactosaminyltransferase, which transfers N acetylgalactosamine onto the H frosting. The B gene encodes a galactose transferase that adds plain D galactose with no acetyl group. Inherit both A and B codominantly, and your red cell cake carries both toppings side by side!",
    },
    {
      id: "tm2-t8",
      speaker: "Sam",
      chapterIndex: 0,
      text: "A for Acetyl in N acetylgalactosamine, and B for plain D galactose! Now here is a sneaky question students always stumble over: what sugar does the O allele add?",
    },
    {
      id: "tm2-t9",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Nothing at all! The O allele is a silent amorph making zero active transferase enzyme, so a Group O red blood cell leaves all of its H base frosting completely untouched and exposed! That creates the famous H antigen density hierarchy from most untouched H frosting down to least: Group O first, then A two, then B, then A two B, then A one, and finally A one B with the least H left exposed!",
    },
    {
      id: "tm2-t10",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Wait a second, where do Secretors and the F U T two gene fit into our Birthday Cake bakery? I remember seeing secretor saliva testing in the N C B I H h reference!",
    },
    {
      id: "tm2-t11",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Picture F U T one as your red cell bakery and F U T two, the secretor gene big S little e on chromosome nineteen, as your liquid catering kitchen! About eighty percent of people inherit at least one functional secretor allele and attach L fucose onto Type one precursor chains in saliva and body fluids. So a Group A secretor secretes soluble A and H substances, whereas a non-secretor, homozygous little s e little s e, still expresses completely normal H, A, and B on their red cells via F U T one, just none in saliva! And bonus preview: F U T two also regulates the Lewis blood group system!",
    },
    {
      id: "tm2-t12",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Now hit me with the dramatic twist: Bombay O sub h! A Bombay patient inherits two broken little h little h copies of F U T one and usually little s e little s e, giving them a completely bare cake with zero H frosting on red cells or saliva!",
    },
    // CHAPTER 1: Bombay Deep Dive, A1/A2 Subgroups, Lectins, Landsteiner's Rule & Compatibility (Turns 13-24)
    {
      id: "tm2-t13",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Exactly! Even if a Bombay individual inherits a functional A or B gene, the toppings slide right off that bare sponge because there is zero H frosting to anchor them! That is the classic General Hospital soap opera paternity twist from the N C B I H h textbook: a Group A mother and Group A B father who are both H h carriers can have a Bombay little h little h child who forward-types as Group O!",
    },
    {
      id: "tm2-t14",
      speaker: "Sam",
      chapterIndex: 1,
      text: "So on forward typing, Bombay reads zero with anti A and zero with anti B, disguised as Group O! How rare is it, and how do we catch it?",
    },
    {
      id: "tm2-t15",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Bombay O sub h occurs in roughly one in ten thousand people in India, one in eight thousand in Taiwan, and one in a million in Europe. Their plasma blows their cover immediately: lacking H, A, and B, they make potent I g M and I g G anti A, anti B, AND potent anti H! Reverse typing reacts four plus with A one, B, AND Group O screening cells, while the autocontrol stays negative!",
    },
    {
      id: "tm2-t16",
      speaker: "Sam",
      chapterIndex: 1,
      text: "And because anti H activates complement at thirty seven degrees Celsius, giving normal Group O red cells with maximum H frosting triggers fatal acute intravascular hemolysis! How do we confirm Bombay and distinguish Para-Bombay?",
    },
    {
      id: "tm2-t17",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Test patient red cells with Ulex europaeus, our anti H lectin! Group O clumps four plus; Bombay O sub h reads zero! They can ONLY receive autologous blood or rare donor O sub h units via a matched sibling or the Canadian Blood Services Rare Blood Program. Para-Bombay has trace red cell H, optional salivary H if secretor, and serum anti H still needing compatible rare units.",
    },
    {
      id: "tm2-t18",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Speaking of lectins, why do we split Group A into A one and A two subgroups?",
    },
    {
      id: "tm2-t19",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Picture a gym with V I P Platinum Membership for A one, about eighty percent of Group A, and Standard Membership for A two, about twenty percent! A one carries about one million branched plus linear antigen sites; A two carries about two hundred fifty thousand mostly linear sites. So A one and A two differ BOTH quantitatively and qualitatively!",
    },
    {
      id: "tm2-t20",
      speaker: "Sam",
      chapterIndex: 1,
      text: "And since A two leaves plenty of H frosting uncovered, it ranks second only to Group O in H density! Which lectin separates A one from A two?",
    },
    {
      id: "tm2-t21",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Dolichos biflorus! Lock both plant lectins in: Dolichos biflorus is anti A one lectin, clumping A one and A one B while reading zero with A two and A two B. Ulex europaeus is anti H lectin, strongest with O and A two and zero with Bombay O sub h! Also remember A three shows classic mixed field agglutination with anti A and anti A B, while A x reads zero with anti A, reacts with anti A B, and confirms via adsorption and elution!",
    },
    {
      id: "tm2-t22",
      speaker: "Sam",
      chapterIndex: 1,
      text: "And because A two cells lack those branched A one epitopes, one to eight percent of A two and up to thirty five percent of A two B people make naturally occurring anti A one! Let us connect that to Landsteiner's rule!",
    },
    {
      id: "tm2-t23",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Landsteiner's rule says healthy people over four to six months naturally make reciprocal antibodies against whichever A or B antigen their red cells lack, stimulated by gut bacteria and environmental sugars. Crucially, Group A and B make mostly I g M, whereas Group O makes I g M PLUS placental-crossing I g G anti A, anti B, and inseparable I g G anti A B! That is why A B O hemolytic disease of the newborn hits almost exclusively Group O mothers with an A or B baby, even in pregnancy number one!",
    },
    {
      id: "tm2-t24",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Now lock in the red cell versus Plasma Mirror Flip! For red cells, match donor antigens to patient plasma: Group O is universal red cell donor and Group A B is universal red cell recipient. For Plasma, flip it completely: Group A B carries zero anti A or anti B, making A B the universal Plasma donor and Group O the universal Plasma recipient! And Canadian White phenotype frequency runs O, then A, then B, then A B.",
    },
    // CHAPTER 2: Passport vs Boarding Pass — Technical Checks, Group I & Group II Discrepancies (Turns 25-36)
    {
      id: "tm2-t25",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Nailed the mirror flip, Sam! Now let us master the heart of Blood Bank troubleshooting: A B O forward and reverse discrepancies. Ready for our second big analogy?",
    },
    {
      id: "tm2-t26",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Ready! Give me the mental picture!",
    },
    {
      id: "tm2-t27",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Think of A B O typing like Airport Customs! Forward cell typing is the passenger's Passport, showing antigens on their red cells. Reverse plasma typing is their Boarding Pass, showing reciprocal antibodies in plasma. Passport and Boarding Pass MUST match one hundred percent! If they clash, freeze the gate: never guess and never report an unresolved A B O group!",
    },
    {
      id: "tm2-t28",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Before I chase exotic subgroups or Bombay when my Passport and Boarding Pass disagree, what is mandatory Step Zero?",
    },
    {
      id: "tm2-t29",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Step Zero is ALWAYS checking technical and clerical errors first! In busy Canadian hospital labs, human or bench error causes way more A B O discrepancies than rare biology. Verify tube labels against the requisition, rule out Wrong Blood in Tube, check the L I S delta check for historical A B O records, confirm you actually added plasma and antisera, verify two to five percent tube red cell suspension and centrifuge spin time, and inspect reverse tubes carefully for hemolysis! Remember, complement-mediated hemolysis in a reverse tube means potent anti A or anti B blew the reagent cells apart, so hemolysis counts as a POSITIVE reaction!",
    },
    {
      id: "tm2-t30",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Missed hemolysis looking like zero in a reverse tube is such a sneaky bench trap! Okay, once all technical and clerical errors are ruled out and repeat testing with washed red cells confirms a solid biological mismatch, we sort it into Groups One through Four. Start with Group One!",
    },
    {
      id: "tm2-t31",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Group One is the most frequent biological discrepancy: weak or missing reactions in REVERSE typing! Your passenger's Passport looks crisp and clear, say Group O zero and zero or Group A four plus and zero on forward typing, yet their Boarding Pass looks faded or completely blank because expected isoagglutinins are missing or too weak to agglutinate at immediate spin.",
    },
    {
      id: "tm2-t32",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Let me list the classic Group One patients right off the top of my head! Newborns and infants under four to six months who have not built their own native A B O antibodies yet, very elderly patients whose antibody titers have naturally waned, and immunocompromised patients with hypogammaglobulinemia, chronic lymphocytic leukemia, chemotherapy, or recent massive plasma exchange!",
    },
    {
      id: "tm2-t33",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Every single one! Remember, we skip routine reverse typing in neonates under four months because any A B O antibody present is merely borrowed maternal I g G. For an adult Group One discrepancy, boost sleepy antibodies by incubating patient plasma with A one and B cells for fifteen to thirty minutes at room temperature, and you can also increase the plasma-to-cell ratio to four drops of plasma! Still negative? Incubate at four degrees Celsius for fifteen to thirty minutes WITH an autocontrol and Group O screening cells right beside it, and both controls MUST stay zero to prove you woke up true anti A or anti B rather than a benign cold autoantibody!",
    },
    {
      id: "tm2-t34",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Now flip to Group Two: weak, missing, or unexpected extra reactions on the FORWARD Passport side! What causes Group Two?",
    },
    {
      id: "tm2-t35",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Group Two means altered red cell antigens! Causes include weak A or B subgroups like A three mixed field or A x, acute myeloid leukemia or Hodgkin lymphoma weakening antigen expression, excess soluble mucinous tumor substance neutralizing antisera, recent non-identical red cell transfusion or stem cell transplant giving mixed field clumps, and the ultimate exam legend: Acquired B!",
    },
    {
      id: "tm2-t36",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Yes! Walk me through Acquired B! It strikes Group A one patients with colon cancer, bowel obstruction, or E coli O eighty six sepsis, right?",
    },
    // CHAPTER 3: Acquired B, Group III Rouleaux & Group IV Extra Reverse Reactions (Turns 37-48)
    {
      id: "tm2-t37",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Back to our Birthday Cake! Group A one carries N acetylgalactosamine. Bacterial deacetylase from E coli O eighty six clips off the acetyl group, turning it into galactosamine, which closely mimics D galactose, the B sugar! Older anti B reagents react weakly one plus or two plus forward, while the patient's own plasma still shows four plus anti B and a negative autocontrol!",
    },
    {
      id: "tm2-t38",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Their own anti B knows that fake B is not real! How do we resolve Acquired B versus weak subgroups in Group Two?",
    },
    {
      id: "tm2-t39",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "For Acquired B, check the chart for colon disease, test acidified anti B at p H six point zero where Acquired B drops to zero while true B stays positive, or use specific monoclonal anti B, and transfuse Group A or O red cells! For weak subgroups, leukemia, or soluble substance, wash red cells three times, incubate forward typing at room temperature or four degrees Celsius for thirty minutes, test anti A B, or run adsorption and elution!",
    },
    {
      id: "tm2-t40",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Now bring on Group Three: abnormal plasma proteins causing Rouleaux! What gives Rouleaux away immediately?",
    },
    {
      id: "tm2-t41",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Group Three is protein-driven pseudoagglutination seen in Multiple Myeloma, Waldenstrom macroglobulinemia, high fibrinogen, Dextran or starch expanders, and Wharton's jelly in cord blood. Sticky proteins glue red cells across ALL tubes, forward, reverse, and autocontrol! Under the microscope, cells line up smoothly like stacked coins rather than irregular true immune clumps!",
    },
    {
      id: "tm2-t42",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Just like that classic recall of a Group A B patient with weak reverse clumping and stacked coins! How do we clear Forward versus Reverse in Group Three?",
    },
    {
      id: "tm2-t43",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Keep Forward and Reverse totally separate! For Forward typing, wash the patient's red cells three to four times in normal saline to strip away sticky plasma proteins, or six to eight times in warm saline to remove Wharton's jelly from umbilical cord blood. For Reverse typing, you cannot wash away plasma beforehand because the plasma carries the antibodies! Instead, use the famous Saline Replacement Technique: centrifuge the reverse tube, carefully pipette off ALL sticky serum or plasma without disturbing the cell button, add two drops of zero point nine percent normal saline, gently resuspend, and re-read! Rouleaux disperses completely into smooth free cells, whereas true I g M agglutination stays tightly clumped!",
    },
    {
      id: "tm2-t44",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Spin, pull off the sticky plasma, replace with normal saline, gently resuspend: rouleaux melts away, true immune clumps stay intact! Never just dump saline on top without removing the plasma first, because leaving sticky paraproteins behind fails to break up rouleaux! Now bring us home with Group Four!",
    },
    {
      id: "tm2-t45",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Group Four covers miscellaneous extra reactions, mainly unexpected extra clumps in REVERSE typing, plus bacterial T-activation polyagglutination! Culprit one is anti A one in an A two or A two B patient: forward is Group A four plus and zero, yet reverse reacts two plus with A one cells and four plus with B cells while autocontrol stays zero. How do you prove it?",
    },
    {
      id: "tm2-t46",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Test patient red cells with Dolichos biflorus anti A one lectin: zero confirms A two! Then repeat reverse typing with reagent A two cells: zero confirms anti A one! Unless reactive at thirty seven degrees Celsius, it is clinically insignificant.",
    },
    {
      id: "tm2-t47",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Spot on! Culprit two is a potent cold autoantibody, classically anti I after Mycoplasma pneumoniae or in Cold Hemagglutinin Disease. It clumps A one, B, and O cells WITH a strong POSITIVE autocontrol and spontaneous forward clumping! Fix: wash patient red cells in warm thirty seven degrees Celsius saline for forward typing, and strictly prewarm plasma and reagent cells separately to thirty seven degrees Celsius, or run cold autoadsorption, for reverse typing!",
    },
    {
      id: "tm2-t48",
      speaker: "Sam",
      chapterIndex: 3,
      text: "And Culprit three is an unexpected cold I g M alloantibody like anti M, anti P one, or anti Lewis a reacting with reverse cells carrying that antigen, where autocontrol stays NEGATIVE! Run an identification panel and re-test reverse with antigen-negative A one and B cells! Best exam shortcut ever: Cold Anti I versus Bombay O sub h! Both clump A one, B, and O cells four plus, but Cold Anti I has a POSITIVE autocontrol and four plus Ulex lectin, while Bombay has a NEGATIVE autocontrol and ZERO Ulex lectin!",
    },
    // CHAPTER 4: 2026 Canadian CSA Z902 Rules, Emergency Protocol & 5-Question Rapid-Fire Quiz (Turns 49-60)
    {
      id: "tm2-t49",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "That one-second split saves points and lives! Now let us lock in our Twenty Twenty Six Canada Update under C S A Z nine oh two, C S T M, and Canadian Blood Services!",
    },
    {
      id: "tm2-t50",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Hit me with the four must-know twenty twenty six Canadian rules for A B O verification, emergency release, Bombay blood, and anti B reagents!",
    },
    {
      id: "tm2-t51",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Rule One under C S A Z nine oh two and C S T M is mandatory Check-in-Two A B O verification! Before a Canadian hospital Blood Bank can release ANY non-Group O red blood cells, meaning Group A, Group B, or Group A B units, the patient's A B O and R h group MUST be confirmed by two independent determinations: either matching a verified historical record in the L I S or testing a second, independently drawn blood specimen! That single policy prevents catastrophic Wrong Blood in Tube tragedies.",
    },
    {
      id: "tm2-t52",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Check-in-Two before releasing any non-Group O red blood cells! Now what about Rule Two when a trauma patient arrives actively hemorrhaging at night and has an UNRESOLVED A B O discrepancy?",
    },
    {
      id: "tm2-t53",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Never guess an A B O group and never delay lifesaving resuscitation! While an A B O discrepancy remains unresolved, Canadian standards direct you to issue Group O red blood cells, O negative for females of childbearing potential or unknown, and Group A B Plasma! Rule Three: for a confirmed Bombay O sub h patient, NEVER issue Group O red cells; immediately contact the Canadian Blood Services Rare Blood Program to source frozen or fresh O sub h units, test biological siblings, and arrange preoperative autologous donation when elective!",
    },
    {
      id: "tm2-t54",
      speaker: "Sam",
      chapterIndex: 4,
      text: "And Rule Four on reagents: modern Canadian hospital labs use targeted monoclonal anti B clones formulated at controlled p H so they rarely cross-react with Acquired B compared to older twenty twelve Harmening polyclonal antisera, yet C A M L P R still tests the classic E coli O eighty six bacterial deacetylase mechanism and acidified anti B confirmation! Ready for our five-question rapid-fire oral quiz, Dr. Maya?",
    },
    {
      id: "tm2-t55",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Love the energy! Question One: Name the three immunodominant sugars for H, A, and B in order, plus which normal A B O group has the MOST exposed H antigen and which has the LEAST!",
    },
    {
      id: "tm2-t56",
      speaker: "Sam",
      chapterIndex: 4,
      text: "H is L fucose via F U T one, A is N acetylgalactosamine, and B is D galactose! Group O has the MOST H antigen, descending O, A two, B, A two B, A one, and A one B has the LEAST!",
    },
    {
      id: "tm2-t57",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Boom! Questions Two and Three: Two, forward typing is zero and zero, reverse reacts four plus with A one, B, AND Group O screening cells, autocontrol is zero, and Ulex europaeus is zero. Phenotype and safe red cells? Three, a Group A one colon cancer patient reacts one plus with anti B forward, four plus with B reverse, and negative autocontrol. Cause and enzyme?",
    },
    {
      id: "tm2-t58",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Two: Confirmed Bombay O sub h with potent anti H! NEVER give Group O red cells; ONLY rare donor O sub h via the Canadian Blood Services Rare Blood Program or autologous blood! Three: Group Two Acquired B phenomenon from E coli O eighty six bacterial deacetylase turning N acetylgalactosamine into galactosamine mimicking D galactose!",
    },
    {
      id: "tm2-t59",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Three for three! Final two: Four, a Multiple Myeloma Group A B patient shows weak reverse clumping with stacked coins microscopically. Discrepancy group and exact bench fix? Five, a bleeding trauma patient has an unresolved A B O discrepancy at two A M. Which red cells and plasma do you issue right now, and what C S A Z nine oh two rule applies later before releasing Group A red cells?",
    },
    {
      id: "tm2-t60",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Four: Group Three rouleaux! Resolve reverse typing by Saline Replacement: spin, remove sticky plasma, replace with normal saline, and gently resuspend so rouleaux disperses while real clumps remain! Five: Issue Group O red cells and Group A B Plasma right now! Later, once resolved to Group A, C S A Z nine oh two demands Check-in-Two from verified L I S history or a second independent specimen before releasing Group A red cells! Five for five! Dive into the Analogy Deck, both Decision Trees, and the fifteen-question Mastery Quiz!",
    },
  ],
  analogies: [
    {
      id: "tm2-a1",
      title: "Hh & ABO Immunodominant Sugars, Secretors (FUT1/FUT2) & Bombay (Oh) Phenotype",
      metaphorTitle: "Birthday Cake Base Frosting (H / L-Fucose) & Toppings (GalNAc vs. D-Galactose)",
      everydayParallel:
        "Picture every red blood cell as a plain Birthday Cake sponge (Type 2 oligosaccharide chain). Before you can stick A or B sprinkles on top, the FUT1 (H) baker must spread a sticky base layer of frosting called H antigen (L-fucose). Next, the A chef adds Acetyl sprinkles (N-acetylgalactosamine), the B chef adds plain D-galactose sprinkles, and an AB cake gets both! Group O has no topping chef, leaving 100% untouched H base frosting. Meanwhile, FUT2 (Se) runs a separate liquid catering kitchen making soluble H frosting in saliva (~80% secretors). A Bombay (Oh, hh) patient has a completely BARE cake with ZERO H frosting — so even if they inherited an A or B gene, toppings slide right off, and their immune system violently attacks EVERY frosted cake on Earth (including Group O)!",
      labReality:
        "The H locus (FUT1, Ch. 19) encodes α-1,2-fucosyltransferase that attaches L-fucose to terminal galactose on Type 2 RBC precursor chains to build H antigen (ISBT 018, present on >99.9% of RBCs). On Ch. 9, codominant A transferase attaches N-acetylgalactosamine (GalNAc), B transferase attaches D-galactose (Gal), and O is a silent amorph leaving unmodified H (H density hierarchy: O > A2 > B > A2B > A1 > A1B). FUT2 (Se, Ch. 19) attaches L-fucose to Type 1 chains in secretions (Se/Se or Se/se = ~80% secretors; se/se = non-secretors who STILL express RBC H/A/B via FUT1). Classical Bombay (Oh, hh se/se; ~1:10,000 India, ~1:8,000 Taiwan, ~1:1,000,000 Europe) lacks RBC and salivary H, forward-types as O (0/0), reverse-types 4+ with A1, B, AND Group O screening cells (Autocontrol = 0), reads 0 with Ulex europaeus anti-H lectin, and carries potent complement-binding IgM/IgG anti-H that causes fatal intravascular hemolysis with Group O RBCs. Para-Bombay has trace RBC H (weak/0 Ulex) with or without salivary H.",
      svgType: "abo-hh-sugars",
      keyTakeaways: [
        "Immunodominant sugars: H = L-fucose (FUT1) · A = N-acetylgalactosamine (GalNAc) · B = D-galactose (Gal) · O = silent amorph (untouched H).",
        "H-antigen density hierarchy (most → least): O > A2 > B > A2B > A1 > A1B (Bombay Oh has ZERO H!).",
        "Epistasis pearl (NCBI NBK2268): An hh Bombay child can inherit an A or B allele from an AB parent yet forward-type as Group O because A/B transferases require H precursor!",
        "Bombay Oh signature: Forward 0/0 · Reverse 4+ A1, 4+ B, AND 4+ O screening cells · Autocontrol 0 · Ulex europaeus anti-H lectin = 0 → transfuse ONLY Oh or autologous RBCs!",
      ],
      sourceCitation:
        "NCBI Bookshelf NBK2268 (Dean L., Ch. 6: The Hh Blood Group); Harmening Modern Blood Banking 6th Ed. Ch. 6 (ABO Blood Group System); CAMLPR Transfusion DACUM (Feb 2025) PT-6, EI-1, EI-4.",
    },
    {
      id: "tm2-a2",
      title: "Group I–IV ABO Forward/Reverse Discrepancies — Troubleshooting Playbook",
      metaphorTitle: "Airport Passport (Forward RBC Typing) vs. Boarding Pass (Reverse Plasma Typing)",
      everydayParallel:
        "At Airport Customs, Forward RBC typing is the passenger's Passport (what antigens are stamped on their red cells) and Reverse plasma typing is their Boarding Pass (what reciprocal antibodies they carry). They MUST match 100%! If they clash, Step Zero is checking for human/clerical errors (wrong passenger, smudged ink, or missed hemolysis). Once technical error is ruled out, sort the mystery into 4 custom lanes: Group I = faded/blank Boarding Pass (missing reverse antibodies in babies or seniors); Group II = damaged or forged Passport (weak subgroups, leukemia, or bacteria disguising an A1 passport as Acquired B); Group III = sticky maple syrup gluing ALL documents together (Multiple Myeloma rouleaux stacked coins → rinse off with Saline Replacement!); Group IV = extra surprise stamps on the Boarding Pass (anti-A1 in an A2 patient, cold autoantibody anti-I, or unexpected cold alloantibodies).",
      labReality:
        "ALWAYS rule out technical/clerical errors FIRST (WBIT, reagent omission, wrong RBC %, missed complement hemolysis in reverse typing, historical LIS mismatch). Group I (weak/missing reverse — most common): newborns <4–6 mo, elderly, hypogammaglobulinemia, CLL, immunosuppression → incubate plasma + A1/B cells 15–30 min at RT (then 4°C) alongside negative Autocontrol & O screening cells. Group II (weak/missing/extra forward): subgroups (A3 mf, Ax), AML/Hodgkin, soluble plasma substance, recent transfusion/HSCT, or Acquired B (Group A1 + colon cancer / E. coli O86 bacterial deacetylase turning GalNAc → galactosamine mimicking D-galactose; AC = 0) → wash RBCs 3×, RT/4°C incubation, adsorption-elution, or acidified anti-B (pH 6.0 drops Acquired B to 0). Group III (protein/rouleaux — Myeloma, Waldenström, Dextran, Wharton's jelly): 'stacked coins' under microscope → wash RBCs 3–4× (6–8× warm for cord blood) for forward; perform SALINE REPLACEMENT on reverse (spin, remove sticky plasma, add 2 drops 0.9% NaCl → rouleaux disperses, true IgM stays!). Group IV (extra reverse): Anti-A1 in A2/A2B (AC 0; confirm Dolichos biflorus = 0 & A2 cells = 0), Cold AutoAb Anti-I (AC+; warm 37°C saline wash + 37°C prewarm or cold autoadsorption), or cold IgM alloAb (anti-M/P1/Lea; AC 0 → Ab panel + Ag-negative A1/B cells).",
      svgType: "abo-discrepancy-passport",
      keyTakeaways: [
        "Step 0 ALWAYS = audit technical/clerical errors (labels/WBIT, LIS history, reagent addition, hemolysis = POSITIVE reaction!) before calling Groups I–IV.",
        "Group I (missing reverse): RT/4°C 15–30 min + negative AC & O cells · Group II (forward anomaly): subgroups, leukemia, Acquired B (A1 + E. coli O86 deacetylase → acidified anti-B drops to 0).",
        "Group III (Rouleaux / stacked coins in Multiple Myeloma): wash RBCs for forward + SALINE REPLACEMENT for reverse (must remove sticky plasma BEFORE adding saline!).",
        "Group IV (extra reverse): AC = 0 in Group A with A1+ → test Dolichos biflorus & A2 cells (anti-A1). AC = + across A1/B/O → Cold AutoAb Anti-I (warm wash + 37°C prewarm).",
      ],
      canadaUpdate2026: {
        title: "Modern Monoclonal Anti-B Reagents & Emergency Unresolved Discrepancy Policy (CSTM / CSA Z902)",
        legacyNote:
          "Harmening 6th Ed. (2012) highlights frequent Acquired B false-positive forward reactions encountered with older human polyclonal anti-B and specific ES-4 murine monoclonal blends at higher pH.",
        modernRule:
          "Modern Canadian hospital blood banks use targeted low-pH / non-cross-reacting monoclonal anti-B reagents and automated Gel/Solid-Phase analyzers that rarely falsely react with Acquired B, though CAMLPR still tests the classic E. coli O86 deacetylase mechanism. Under CSTM/CSA Z902, NEVER report an unresolved ABO group — if emergency transfusion cannot wait, issue Group O RBCs and Group AB Plasma.",
      },
      sourceCitation:
        "Harmening 6th Ed. Ch. 6 (ABO Discrepancies); Transfusion 100 Recalls Q40, Q51, Q54; CSTM Standards; CAMLPR Transfusion DACUM (Feb 2025) PT-3, PT-6, EI-2.",
    },
    {
      id: "tm2-a3",
      title: "A1/A2 Subgroups, Lectins, Landsteiner's Rule & ABO Component Compatibility",
      metaphorTitle: "VIP Platinum (A1) vs. Standard (A2) Club · The RBC vs. Plasma Mirror Flip",
      everydayParallel:
        "Group A comes in two main club tiers: A1 is VIP Platinum (~80% of Group A, ~1,000,000 branched + linear sites) and A2 is Standard (~20%, ~250,000 mostly linear sites). Two plant bouncers check IDs: Dolichos biflorus only lets VIP A1 cells in, while Ulex europaeus checks how much untouched H base frosting is showing (O and A2 glow brightest; Bombay Oh shows zero!). Because A2 members lack VIP A1 badges, up to 8% of A2 (and 22–35% of A2B) people naturally develop anti-A1. Meanwhile, Landsteiner's rule ensures healthy adults carry antibodies against whichever A/B antigens they lack — and for blood components, picture a mirror flip: RBC compatibility matches Donor Antigens to Patient Plasma (O = universal RBC donor, AB = universal RBC recipient), whereas Plasma compatibility FLIPS to match Donor Plasma to Patient RBCs (AB = universal Plasma donor, O = universal Plasma recipient)!",
      labReality:
        "A1 (~80%) vs. A2 (~20%) differ both quantitatively (~10^6 vs. ~2.5×10^5 sites/RBC) and qualitatively (branched vs. linear chains). Dolichos biflorus lectin = anti-A1 (agglutinates A1/A1B; 0 with A2/A2B). Ulex europaeus lectin = anti-H (strongest O > A2 > B > A2B > A1 > A1B; 0 with Bombay Oh). Weak subgroups: A3 shows hallmark mixed-field (mf) agglutination with anti-A and anti-A,B; Ax reacts 0 with anti-A, positive with anti-A,B, confirmed by adsorption-elution. Landsteiner's rule isoagglutinins are stimulated by gut flora/environmental carbohydrates starting at 4–6 months (peak age 5–10 yrs, wane in elderly). Group A/B make mostly IgM; Group O makes IgM + IgG anti-A, anti-B, and inseparable IgG anti-A,B (crosses placenta → ABO HDFN almost exclusively in Group O mothers, even in 1st pregnancy!). Phenotype frequencies (White/Canadian pop.): O (~45%) > A (~40%) > B (~11%) > AB (~4%). Compatibility: RBCs → O universal donor / AB universal recipient; Plasma → AB universal donor / O universal recipient.",
      svgType: "abo-hh-sugars",
      keyTakeaways: [
        "Lectin locks: Dolichos biflorus = Anti-A1 (splits A1 from A2) · Ulex europaeus = Anti-H (confirms Bombay Oh = 0).",
        "A3 subgroup hallmark = mixed-field (mf) agglutination with anti-A & anti-A,B (also seen after recent non-identical RBC transfusion or HSCT!).",
        "Group O produces IgG anti-A,B that crosses the placenta → ABO HDFN occurs almost exclusively in Group O mothers (Group A or B infant) and can occur in pregnancy #1.",
        "Compatibility Mirror Flip: RBCs = O universal donor / AB universal recipient · Plasma = AB universal donor / O universal recipient!",
      ],
      canadaUpdate2026: {
        title: "CSA Z902 Mandatory Check-in-Two ABO Verification & CBS Rare Blood Program (2026 Canada)",
        legacyNote:
          "Older single-specimen verification practices allowed issuing group-specific (non-O) RBCs from one newly typed tube if clerical checks passed, leaving patients vulnerable to bedside Wrong Blood in Tube (WBIT) errors.",
        modernRule:
          "Under 2026 CSA Z902 / CSTM Canadian standards: (1) Before issuing ANY non-Group O RBCs (Group A, B, or AB), the patient's ABO/Rh MUST be verified by TWO independent determinations — matching a verified historical LIS record OR testing a second independently collected specimen ('check-in-two'). (2) For confirmed Bombay (Oh) patients, NEVER transfuse Group O RBCs — immediately contact the Canadian Blood Services (CBS) Rare Blood Program for frozen/fresh Oh units, evaluate siblings, and arrange autologous donation when elective.",
      },
      sourceCitation:
        "CSA Z902 Blood and Blood Components; CSTM Standards; CBS Rare Blood Program & Clinical Guide (2025–2026); Harmening 6th Ed. Ch. 6; Transfusion 100 Recalls Q47, Q51, Q56; CAMLPR DACUM PT-1, PT-6, PT-7, EI-5.",
    },
  ],
  decisionTrees: [
    {
      id: "tm2-tree-1",
      title: "ABO Forward/Reverse Discrepancy Resolution Tree (Groups I–IV)",
      subtitle:
        "Step-by-step Canadian Blood Bank bench algorithm: technical audit first, then targeted Group I, II, III, or IV resolution.",
      dacumCodes: ["PT-1", "PT-3", "PT-6", "PT-7", "EI-2", "QA-4"],
      startNodeId: "t1-n1",
      nodes: {
        "t1-n1": {
          id: "t1-n1",
          prompt:
            "You run routine manual/gel ABO grouping on a hospitalized adult and notice the Forward typing (patient RBCs) does NOT agree with the Reverse typing (patient plasma). What is your mandatory FIRST step before classifying this as a Group I–IV biological discrepancy?",
          analogyHint:
            "Airport Customs Step Zero: before arresting the passenger for a forged passport, check whether the scanner was unplugged or two boarding passes were swapped!",
          options: [
            {
              label:
                "Audit technical & clerical errors first (labels/WBIT, LIS historical ABO, reagent addition, RBC %, missed hemolysis) and repeat with washed RBCs",
              nextId: "t1-n2",
              isBestPractice: true,
              feedback:
                "100% textbook Canadian Blood Bank practice! Technical/clerical error is the #1 cause of ABO discrepancies — always rule it out first.",
            },
            {
              label:
                "Skip technical review — immediately incubate all reverse tubes at 4°C for 30 minutes to enhance weak antibodies",
              nextId: "t1-n1-fix",
              isBestPractice: false,
              feedback:
                "Hold on! Chilling a tube before checking labels, WBIT, reagent addition, or hemolysis risks waking up benign cold agglutinins and missing a fatal sample mix-up!",
            },
          ],
        },
        "t1-n1-fix": {
          id: "t1-n1-fix",
          prompt:
            "Safety Stop! Never jump straight to special serological manipulations (4°C incubation, lectins, or adsorptions) before verifying specimen ID, checking historical LIS ABO records, confirming reagents/plasma were added properly, and inspecting reverse tubes for complement-mediated hemolysis (which IS a positive reaction!). What must you do first?",
          analogyHint:
            "Always verify the tube, the reagents, and the chart before blaming the patient's immune system!",
          options: [
            {
              label:
                "Complete clerical/technical audit, check patient history & LIS delta check, and repeat ABO typing cleanly",
              nextId: "t1-n2",
              isBestPractice: true,
              feedback:
                "Great recovery! Now that technical and clerical causes are ruled out, inspect the exact reaction pattern.",
            },
          ],
        },
        "t1-n2": {
          id: "t1-n2",
          prompt:
            "Clerical checks, LIS history, hemolysis inspection, and repeat testing confirm a TRUE biological ABO discrepancy. Examine your Forward vs. Reverse pattern — which discrepancy category matches?",
          analogyHint:
            "Group I = Missing Reverse · Group II = Weak/Extra Forward · Group III = All Positive + Stacked Coins · Group IV = Extra Reverse Reactions.",
          options: [
            {
              label:
                "Weak or MISSING Reverse reaction (e.g., Forward 0/0 or 4+/0, Reverse 0/0 in a newborn <4–6 mo, elderly, or immunosuppressed patient)",
              nextId: "t1-term-g1",
              isBestPractice: true,
              feedback:
                "Group I Discrepancy! The most common biological category — expected isoagglutinins are missing or depressed.",
            },
            {
              label:
                "Weak, missing, mixed-field, or unexpected EXTRA Forward reaction (e.g., A3/Ax subgroup, AML, or weak 1+ anti-B in a Group A1 GI cancer patient)",
              nextId: "t1-term-g2",
              isBestPractice: true,
              feedback:
                "Group II Discrepancy! RBC surface antigens are weakened, mixed, or altered (including Acquired B).",
            },
            {
              label:
                "Fuzzy clumping across forward & reverse tubes + positive autocontrol; microscope reveals 'stacked coins' (Multiple Myeloma / Wharton's jelly)",
              nextId: "t1-term-g3",
              isBestPractice: true,
              feedback:
                "Group III Discrepancy! Protein-induced rouleaux pseudoagglutination — time for Saline Replacement!",
            },
            {
              label:
                "Unexpected EXTRA reaction in Reverse typing (e.g., Group A patient reacting 2+ with A1 cells, OR 4+ with A1, B, and O cells)",
              nextId: "t1-n3",
              isBestPractice: true,
              feedback:
                "Group IV Discrepancy! Next step: check the Autocontrol and Dolichos biflorus lectin to separate anti-A1, cold autoantibodies, and cold alloantibodies.",
            },
          ],
        },
        "t1-n3": {
          id: "t1-n3",
          prompt:
            "Group IV Discrepancy (Extra Reverse Reactions). You check the Autocontrol, O screening cells, and Dolichos biflorus (anti-A1 lectin). Which pattern emerges?",
          analogyHint:
            "Anti-A1 in an A2 patient only hits A1 cells (AC = 0, Dolichos = 0). Cold AutoAb (Anti-I) hits EVERYTHING including the patient's own cells (AC = +)!",
          options: [
            {
              label:
                "Forward is Group A (4+/0), Reverse is 2+ with A1 cells & 4+ with B cells, Autocontrol = 0, and Dolichos biflorus lectin = 0",
              nextId: "t1-term-g4-a1",
              isBestPractice: true,
              feedback:
                "Textbook Group A2 (or A2B) patient with naturally occurring anti-A1!",
            },
            {
              label:
                "Reverse reacts with A1, B, AND O screening cells WITH a POSITIVE Autocontrol (cold autoantibody anti-I) — OR AC = 0 with O screening cell positive (cold IgM alloantibody)",
              nextId: "t1-term-g4-cold",
              isBestPractice: true,
              feedback:
                "Exact match! Distinguish cold autoantibody (AC+, needs warm wash + 37°C prewarm) from cold IgM alloantibody (AC−, needs Ab ID panel + Ag-negative A1/B cells).",
            },
          ],
        },
        "t1-term-g1": {
          id: "t1-term-g1",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Group I Resolved: Weak / Missing Reverse Typing (RT / 4°C Incubation + Controls)",
          outcomeAction:
            "Check patient age (newborns <4–6 months lack native isoagglutinins — routine reverse typing is omitted in neonates!), elderly age, hypogammaglobulinemia, CLL, or recent plasma exchange. For adults: incubate patient plasma + A1 and B cells for 15–30 minutes at room temperature (and increase plasma:cell ratio if needed). If still negative, incubate at 4°C for 15–30 minutes WITH an Autocontrol and Group O screening cells (both MUST stay 0 to validate the reverse typing!).",
          canadaRule:
            "CAMLPR PT-6, EI-2 & CSTM: Always document the clinical correlation (age/immunodeficiency) and validate negative Autocontrol/O-cell controls before releasing the resolved ABO group.",
        },
        "t1-term-g2": {
          id: "t1-term-g2",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Group II Resolved: Subgroups, Leukemia, Mixed-Field & Acquired B Workup",
          outcomeAction:
            "Review diagnosis & transfusion/HSCT history! (1) Acquired B (Group A1 + GI cancer / E. coli O86 bacterial deacetylase turning GalNAc → galactosamine; weak anti-B forward, 4+ anti-B reverse, AC = 0): confirm with acidified anti-B (pH 6.0 → drops to 0) or non-cross-reacting monoclonal anti-B; report Group A and transfuse Group A or O RBCs. (2) Weak Subgroups (A3 mf, Ax) / Leukemia / Soluble Substance: wash patient RBCs 3× in saline, incubate forward typing at RT/4°C for 30 min (with controls), test with anti-A,B, or perform adsorption-elution for ultra-weak variants.",
          canadaRule:
            "2026 Canada Update: Modern Canadian monoclonal anti-B reagents minimize Acquired B false positives, but CAMLPR still requires knowing the E. coli O86 deacetylase mechanism and acidified anti-B confirmation.",
        },
        "t1-term-g3": {
          id: "t1-term-g3",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Group III Resolved: Rouleaux (Stacked Coins) → Wash Forward + Saline Replacement Reverse",
          outcomeAction:
            "Classic in Multiple Myeloma, Waldenström macroglobulinemia, Dextran/HES expanders, and cord blood Wharton's jelly. (1) Forward typing: wash patient RBCs 3–4× in saline (6–8× in warm saline for cord blood) to remove sticky proteins. (2) Reverse typing: perform SALINE REPLACEMENT — centrifuge the reverse tube, carefully remove all sticky serum/plasma, add 2 drops of 0.9% normal saline, gently resuspend, and re-read. Rouleaux disperses completely into free RBCs, while true IgM agglutination remains intact!",
          canadaRule:
            "Transfusion 100 Q40 & Q54 / CAMLPR PT-3: Never dilute plasma without removing it first — true Saline Replacement requires aspirating the sticky plasma after centrifugation!",
        },
        "t1-term-g4-a1": {
          id: "t1-term-g4-a1",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Group IV Resolved: Anti-A1 in an A2 (or A2B) Patient (Lectin + A2 Cells)",
          outcomeAction:
            "Dolichos biflorus (anti-A1 lectin) reading 0 confirms the patient lacks A1 antigen (A2 or A2B phenotype). Repeat reverse typing using reagent A2 cells instead of A1 cells — a 0 reaction confirms anti-A1 and resolves the discrepancy! Report Group A (or AB). Anti-A1 is clinically insignificant unless reactive at 37°C (in which case select A2 or Group O RBCs).",
          canadaRule:
            "CAMLPR PT-6 & EI-4: Always confirm clinically insignificant room-temperature anti-A1 is non-reactive at 37°C before ignoring it for crossmatching.",
        },
        "t1-term-g4-cold": {
          id: "t1-term-g4-cold",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Group IV Resolved: Cold Autoantibody (Anti-I) vs. Cold IgM Alloantibody",
          outcomeAction:
            "(1) Cold Autoantibody (e.g., Anti-I; Autocontrol POSITIVE): wash patient RBCs 3–4× in warm 37°C saline (or DTT-treat if refractory) to obtain valid forward typing; for reverse typing, strictly PREWARM patient plasma and reagent A1/B cells separately to 37°C before mixing (or perform cold autoadsorption at 4°C). (2) Unexpected Cold IgM Alloantibody (e.g., Anti-M, -N, -P1, -Lea; Autocontrol NEGATIVE): identify the alloantibody via an antibody ID panel, then repeat reverse typing using antigen-negative A1 and B reagent cells!",
          canadaRule:
            "CAMLPR EI-1 & EI-2: If an ABO discrepancy cannot be resolved before urgent transfusion is needed, NEVER guess — issue Group O RBCs and Group AB Plasma!",
        },
      },
    },
    {
      id: "tm2-tree-2",
      title: "Bombay (Oh) vs. Group O & Emergency Transfusion Selection Tree",
      subtitle:
        "Differentiate rare Bombay (Oh) from Group O + cold autoantibody, escalate to the CBS Rare Blood Program, and apply safe emergency ABO release.",
      dacumCodes: ["PT-1", "PT-6", "PT-7", "EI-4", "EI-5", "QA-8"],
      startNodeId: "t2-n1",
      nodes: {
        "t2-n1": {
          id: "t2-n1",
          prompt:
            "A preoperative patient forward-types 0 with anti-A and 0 with anti-B (appears Group O), yet reverse typing reacts 4+ with A1 cells, 4+ with B cells, AND 4+ with Group O antibody screening cells at immediate spin! What is your FIRST diagnostic action?",
          analogyHint:
            "Hold the phone! Normal Group O plasma NEVER clumps Group O screening cells at 4+! Could this be a Bare Cake Bombay (Oh) or a sticky Cold Autoantibody?",
          options: [
            {
              label:
                "Run an Autocontrol AND test the patient's washed RBCs with Ulex europaeus (anti-H lectin) immediately",
              nextId: "t2-n2",
              isBestPractice: true,
              feedback:
                "Spot on! Autocontrol + Ulex europaeus anti-H lectin splits Bombay (Oh) from Cold Anti-I in under 5 minutes!",
            },
            {
              label:
                "Assume the patient is normal Group O with a harmless cold antibody and crossmatch Group O Rh-negative RBCs",
              nextId: "t2-n1-fix",
              isBestPractice: false,
              feedback:
                "LETHAL TRAP! If this patient is Bombay (Oh), Group O RBCs have MAXIMUM H antigen and will cause fatal acute intravascular hemolysis!",
            },
            {
              label:
                "Branch to Emergency Scenario: A bleeding trauma patient has a routine UNRESOLVED ABO discrepancy right now",
              nextId: "t2-n4",
              isBestPractice: true,
              feedback:
                "Jumping to urgent unresolved ABO component selection under Canadian CSA Z902 / CSTM standards!",
            },
          ],
        },
        "t2-n1-fix": {
          id: "t2-n1-fix",
          prompt:
            "CRITICAL PATIENT SAFETY STOP! Never assume a 4+ reaction with Group O screening cells is benign! Normal Group O red blood cells carry the HIGHEST density of H antigen in the entire human species (O > A2 > B > A2B > A1 > A1B). If this patient has the Bombay (Oh, hh) phenotype, their potent complement-activating anti-H will violently lyse Group O RBCs intravascularly! What must you test immediately?",
          analogyHint:
            "Check whether the patient's own RBCs carry H frosting (Ulex europaeus) and whether their plasma attacks their own RBCs (Autocontrol)!",
          options: [
            {
              label:
                "Test patient's washed RBCs with Ulex europaeus (anti-H lectin) AND run an Autocontrol right now",
              nextId: "t2-n2",
              isBestPractice: true,
              feedback:
                "Lifesaving pause! Let us inspect the Autocontrol and Ulex europaeus results.",
            },
          ],
        },
        "t2-n2": {
          id: "t2-n2",
          prompt:
            "Your Autocontrol and Ulex europaeus (anti-H lectin) tubes finish spinning. Which reaction profile do you observe?",
          analogyHint:
            "Bombay Oh = Bare Cake (Ulex = 0) and does NOT attack itself (Autocontrol = 0). Group O + Cold Anti-I = Frosted O Cake (Ulex = 4+) and DOES attack itself (Autocontrol = 4+)!",
          options: [
            {
              label:
                "Autocontrol = 0 (NEGATIVE) AND Ulex europaeus anti-H lectin = 0 (NO H antigen on patient RBCs!)",
              nextId: "t2-n3",
              isBestPractice: true,
              feedback:
                "CONFIRMED BOMBAY (Oh / hh) PHENOTYPE! Zero H antigen on RBCs + potent naturally occurring IgM/IgG anti-H in plasma!",
            },
            {
              label:
                "Autocontrol = 4+ (POSITIVE) AND Ulex europaeus anti-H lectin = 4+ (abundant normal H antigen present!)",
              nextId: "t2-term-cold",
              isBestPractice: true,
              feedback:
                "True Group O patient with a potent cold autoantibody (such as anti-I) — NOT Bombay!",
            },
          ],
        },
        "t2-n3": {
          id: "t2-n3",
          prompt:
            "Bombay (Oh, hh) phenotype is confirmed! The surgeon calls asking for 2 units of packed RBCs for tomorrow's procedure. Which blood supply pathway is SAFE in Canada?",
          analogyHint:
            "Only another completely Bare Cake (Oh) matches a Bare Cake! Group O is the worst possible match!",
          options: [
            {
              label:
                "NEVER transfuse Group O RBCs! Contact Canadian Blood Services (CBS) Rare Blood Program for Oh units, screen siblings, and consider autologous donation",
              nextId: "t2-term-bombay",
              isBestPractice: true,
              feedback:
                "100% Canadian gold standard! Only H-deficient Oh (or autologous) RBCs are compatible.",
            },
            {
              label:
                "Check emergency component selection rules for a non-Bombay patient with an unresolved ABO discrepancy",
              nextId: "t2-n4",
              isBestPractice: true,
              feedback:
                "Moving to the emergency unresolved ABO component selection gate!",
            },
          ],
        },
        "t2-n4": {
          id: "t2-n4",
          prompt:
            "Trauma Bay calls demanding immediate RBCs AND Plasma for a massively hemorrhaging patient (non-Bombay) whose routine ABO discrepancy is still UNRESOLVED. Which blood components are safe to release right now?",
          analogyHint:
            "Remember the Mirror Flip! Safe universal RBCs have NO A/B antigens; safe universal Plasma has NO anti-A/anti-B antibodies!",
          options: [
            {
              label:
                "Issue Group O RBCs (O-neg for females of childbearing potential/unknown) AND Group AB Plasma until resolved",
              nextId: "t2-term-emergency",
              isBestPractice: true,
              feedback:
                "Exact right call! Group O RBCs carry no A/B antigens, and Group AB Plasma carries no anti-A or anti-B antibodies.",
            },
            {
              label:
                "Issue Group AB RBCs (matches any antigen) AND Group O Plasma (universal donor)",
              nextId: "t2-n4-fix",
              isBestPractice: false,
              feedback:
                "BACKWARDS! You just inverted RBCs and Plasma — Group AB RBCs will be fatally destroyed by anti-A/anti-B, and Group O Plasma contains anti-A, anti-B, and IgG anti-A,B!",
            },
          ],
        },
        "t2-n4-fix": {
          id: "t2-n4-fix",
          prompt:
            "Component Compatibility Inversion Alert! Never mix up universal RBCs with universal Plasma! Group AB RBCs carry BOTH A and B antigens (destroyed by any anti-A or anti-B), while Group O Plasma carries BOTH anti-A and anti-B (attacks A, B, and AB patients!). Choose the safe emergency combination:",
          analogyHint:
            "O = Universal RBC Donor (bare of A & B). AB = Universal Plasma Donor (free of anti-A & anti-B)!",
          options: [
            {
              label: "Issue Group O RBCs AND Group AB Plasma while resolving the ABO discrepancy",
              nextId: "t2-term-emergency",
              isBestPractice: true,
              feedback:
                "Locked in! Never invert RBC vs. Plasma compatibility again.",
            },
          ],
        },
        "t2-term-bombay": {
          id: "t2-term-bombay",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Bombay (Oh) Escalation: CBS Rare Blood Program, Sibling Typing & Autologous Plan",
          outcomeAction:
            "Flag the patient permanently in the LIS as Bombay (Oh, hh) with potent IgM/IgG anti-H. NEVER issue Group O, A, B, or AB RBCs (every normal ABO unit carries H antigen and triggers fatal intravascular hemolysis!). Immediately notify the Transfusion Medicine Physician and Canadian Blood Services (CBS) Rare Blood Program to locate frozen/fresh Oh donor units, test biological siblings (25% chance of matching Oh if parents are Hh carriers), and postpone elective surgery for preoperative autologous blood collection if clinically feasible. (Note: Para-Bombay with clinically significant anti-H also requires compatible rare-donor support.)",
          canadaRule:
            "CBS Rare Blood Program & NCBI NBK2268 / CAMLPR EI-4, EI-5: Bombay Oh patients require Oh RBCs exclusively — never assume Group O is universally safe!",
        },
        "t2-term-cold": {
          id: "t2-term-cold",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "True Group O + Cold Autoantibody (Anti-I) — Warm Wash & 37°C Prewarm Protocol",
          outcomeAction:
            "Positive Autocontrol (4+) plus strong 4+ Ulex europaeus anti-H lectin rules out Bombay and proves the patient is normal Group O carrying a potent cold autoantibody (classically anti-I). Wash patient RBCs in warm 37°C saline for forward confirmation, and repeat reverse typing using strictly 37°C prewarmed plasma + reagent cells (or cold autoadsorption). Issue crossmatch-compatible Group O RBCs (warm through a blood warmer if clinically indicated for severe Cold Hemagglutinin Disease).",
          canadaRule:
            "CAMLPR EI-1 & EI-2: Always distinguish Bombay (AC = 0, Ulex = 0) from Cold Autoantibody (AC = +, Ulex = 4+) before requesting rare units or releasing Group O blood.",
        },
        "t2-term-emergency": {
          id: "t2-term-emergency",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Emergency Unresolved ABO Release: Group O RBCs + Group AB Plasma & CSA Z902 Check-in-Two",
          outcomeAction:
            "Issue uncrossmatched/emergency Group O RBCs (O-negative for females of childbearing potential or unknown; O-positive per hospital massive-hemorrhage policy for males/non-childbearing when O-neg inventory is constrained) AND Group AB Plasma while completing the discrepancy workup. Never release an unverified ABO group into the LIS. Once the discrepancy is resolved to a non-Group O type (A, B, or AB), enforce CSA Z902 Check-in-Two verification (historical LIS match OR second independently drawn specimen) before switching to group-specific RBCs!",
          canadaRule:
            "2026 CSA Z902 / CSTM & CAMLPR PT-1, EI-5, QA-8: Mandatory two-determination ABO/Rh check prevents fatal Wrong Blood in Tube (WBIT) errors prior to issuing non-Group O RBCs.",
        },
      },
    },
  ],
  cheatSheet: [
    {
      category: "Immunodominant Sugars & Transferases",
      rule: "Ch. 19 FUT1 (H) attaches L-fucose to Type 2 RBC chains → H antigen. Ch. 19 FUT2 (Se) attaches L-fucose to Type 1 chains in saliva (~80% secretors). Ch. 9 A transferase adds N-acetylgalactosamine (GalNAc); B transferase adds D-galactose (Gal); O is a silent amorph leaving H intact.",
      siValue: "H = L-Fucose · A = GalNAc · B = D-Galactose",
      examTrap:
        "Memory hook: 'A is for Acetyl' (N-acetylgalactosamine); B is plain D-galactose. Non-secretors (se/se) STILL have normal H/A/B on their RBCs via FUT1 — they only lack soluble antigens in saliva!",
    },
    {
      category: "H-Antigen Concentration Hierarchy",
      rule: "Because A1 transferase converts H antigen far more efficiently than A2 or B transferases, unmodified H antigen decreases across normal ABO phenotypes in strict descending order: O > A2 > B > A2B > A1 > A1B.",
      siValue: "Most H → Least H: O > A2 > B > A2B > A1 > A1B",
      examTrap:
        "Don't place A1 above B! Group A1 has LESS remaining H antigen than Group B and Group A2B, and Bombay (Oh) has ZERO H antigen.",
    },
    {
      category: "Bombay (Oh, hh) vs. Para-Bombay",
      rule: "Classical Bombay (hh se/se; ~1:10,000 India, 1:8,000 Taiwan, 1:1,000,000 Europe) has NO H, A, or B on RBCs or saliva. Forward = 0/0; Reverse = 4+ A1, 4+ B, AND 4+ O screening cells; Autocontrol = 0; Ulex europaeus = 0. Plasma carries potent complement-binding IgM/IgG anti-H → transfuse ONLY Oh or autologous RBCs! Para-Bombay expresses trace RBC H (± salivary H if Se) and also makes anti-H.",
      siValue: "Bombay: AC = 0 & Ulex = 0 (vs. Cold Anti-I: AC = 4+ & Ulex = 4+)",
      examTrap:
        "NEVER transfuse Group O RBCs to a Bombay patient! Group O carries the highest H antigen density and triggers fatal acute intravascular hemolysis. Contact CBS Rare Blood Program!",
    },
    {
      category: "Lectin Specificities & A1/A2/A3 Subgroups",
      rule: "Dolichos biflorus lectin = anti-A1 (agglutinates ~80% A1/A1B; 0 with ~20% A2/A2B). Ulex europaeus lectin = anti-H (strongest with O & A2; 0 with Bombay Oh). A1 (~10^6 sites, branched+linear) vs. A2 (~2.5×10^5 sites, linear) differ quantitatively AND qualitatively. A3 = classic mixed-field (mf) with anti-A & anti-A,B; Ax = 0 anti-A, + anti-A,B, confirm via adsorption-elution.",
      siValue: "Anti-A1 occurs in 1–8% of A2 & 22–35% of A2B patients",
      examTrap:
        "An A2 patient with anti-A1 causes a Group IV discrepancy (extra reaction with A1 reverse cells). Confirm with Dolichos biflorus = 0 and repeat reverse with A2 cells = 0!",
    },
    {
      category: "Landsteiner's Rule & ABO Antibodies",
      rule: "Healthy adults (>4–6 months) produce naturally occurring reciprocal isoagglutinins (anti-A, anti-B) stimulated by gut bacteria and environmental carbohydrates. Group A & B produce predominantly IgM; Group O produces IgM + IgG anti-A, anti-B, and inseparable IgG anti-A,B.",
      siValue: "Onset: 4–6 mo · Peak: 5–10 yrs · Wanes in elderly",
      examTrap:
        "Because Group O makes placental-crossing IgG anti-A,B, ABO HDFN occurs almost exclusively in Group O mothers carrying a Group A or B infant — and CAN occur during the FIRST pregnancy without prior sensitization!",
    },
    {
      category: "ABO RBC vs. Plasma Compatibility (Mirror Flip)",
      rule: "RBC Compatibility (match Donor Ag to Patient Ab): Group O = Universal RBC Donor; Group AB = Universal RBC Recipient. Plasma Compatibility (match Donor Ab to Patient Ag — INVERTED!): Group AB = Universal Plasma Donor (no anti-A/B); Group O = Universal Plasma Recipient.",
      siValue: "Phenotype Freq (White/Canada): O (~45%) > A (~40%) > B (~11%) > AB (~4%)",
      examTrap:
        "Exam classic: Giving Group O Plasma to a Group A or AB patient delivers high-titer anti-A/anti-B and causes hemolysis! Always flip your chart when switching from RBCs to Plasma.",
    },
    {
      category: "Group I–IV ABO Discrepancy Matrix",
      rule: "Step 0 = ALWAYS audit clerical/technical errors (WBIT, hemolysis = positive!) first. Group I (weak/missing reverse: newborns, elderly, hypogammaglobulinemia) → incubate RT/4°C 15–30 min + negative AC & O cells. Group II (weak/extra forward: subgroups, leukemia, Acquired B via E. coli O86 deacetylase in A1 GI cancer) → wash RBCs, RT/4°C, acidified anti-B (pH 6.0). Group III (Rouleaux stacked coins: Myeloma, Wharton's jelly) → wash forward + SALINE REPLACEMENT reverse. Group IV (extra reverse: anti-A1, cold anti-I, cold IgM alloAb) → lectin/A2 cells, 37°C warm wash & prewarm, or Ag-negative cells.",
      siValue: "Rouleaux Fix: Spin → Remove Plasma → Add 2 Drops 0.9% NaCl",
      examTrap:
        "In Group III Rouleaux, never just drop saline into sticky plasma — true Saline Replacement requires centrifuging and removing the abnormal plasma BEFORE resuspending the button in 0.9% NaCl!",
    },
    {
      category: "2026 Canadian CSA Z902 Check-in-Two & Emergency Rule",
      rule: "Before issuing ANY non-Group O RBCs (A, B, AB), CSA Z902 / CSTM mandates TWO independent ABO/Rh determinations (verified LIS history OR a 2nd separately collected specimen). For an UNRESOLVED ABO discrepancy during active hemorrhage, issue Group O RBCs & Group AB Plasma. Modern monoclonal anti-B reagents minimize Acquired B false positives; CBS Rare Blood Program supplies Oh units.",
      siValue: "Non-O RBCs = 2 Independent ABO Checks · Unresolved = O RBCs + AB Plasma",
      examTrap:
        "Never guess an ABO type or bypass Check-in-Two for a newly admitted surgical patient with no historical LIS record — Wrong Blood in Tube (WBIT) is the leading preventable cause of fatal ABO HTR!",
      is2026Update: true,
    },
  ],
  questions: [
    {
      id: "tm2-q1",
      discipline: "transfusion",
      moduleId: "tm-2",
      dacumDomain: "PT",
      dacumCode: "PT-6",
      difficulty: "foundational",
      stem: "In the biosynthesis of the Hh and ABO blood group antigens on red blood cell membranes, which sequence accurately pairs each glycosyltransferase gene with the immunodominant monosaccharide it attaches?",
      options: [
        "FUT1 adds D-galactose (H antigen); A gene adds L-fucose; B gene adds N-acetylgalactosamine.",
        "FUT1 adds L-fucose to Type 2 precursor chains (H antigen); A gene adds N-acetylgalactosamine (GalNAc); B gene adds D-galactose; O is an amorph leaving H unmodified.",
        "FUT2 adds L-fucose exclusively to RBC Type 2 chains; A gene adds D-galactose; B gene adds sialic acid; O gene adds D-glucose.",
        "FUT1 adds N-acetylgalactosamine directly to lipid membranes; A and B genes cleave L-fucose to expose Group A and Group B epitopes.",
      ],
      correctIndex: 1,
      analogyRationale:
        "Picture the Birthday Cake Frosting! FUT1 (chromosome 19) spreads the base H frosting by attaching L-fucose to the terminal galactose of Type 2 RBC chains. Then on chromosome 9, A transferase adds 'Acetyl' sprinkles (N-acetylgalactosamine / GalNAc), B transferase adds plain D-galactose, and the silent amorph O allele adds nothing — leaving the H base frosting completely exposed!",
      distractorNotes: [
        "Option A scrambles all three immunodominant sugars across the H, A, and B genes.",
        "Option C confuses FUT2 (Type 1 secretory chains in saliva) with FUT1 (Type 2 RBC chains) and invents an O-gene sugar.",
        "Option D reverses biosynthesis: A and B transferases add terminal sugars ON TOP of H — they never cleave L-fucose off.",
      ],
      sourceCitation:
        "NCBI Bookshelf NBK2268 (The Hh Blood Group); Harmening Modern Blood Banking 6th Ed. Ch. 6; CAMLPR DACUM PT-6.",
    },
    {
      id: "tm2-q2",
      discipline: "transfusion",
      moduleId: "tm-2",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "foundational",
      stem: "An MLT tests six donor red blood cell suspensions of different normal ABO phenotypes with Ulex europaeus lectin (anti-H). Which sequence correctly ranks the strength of H antigen reactivity from GREATEST to LEAST?",
      options: [
        "A1B > A1 > A2B > B > A2 > O",
        "O > A1 > A2 > B > A1B > A2B",
        "O > A2 > B > A2B > A1 > A1B",
        "O > B > A1 > A2 > A2B > A1B",
      ],
      correctIndex: 2,
      analogyRationale:
        "Think of how much Birthday Cake H base frosting remains uncovered! Group O has no A or B toppings, so it has the MOST H antigen. A2 transferase is much weaker than A1 transferase, leaving abundant H exposed — even more than Group B! Meanwhile A1 and A1B convert nearly all H frosting into A (and B) toppings, leaving the LEAST H: O > A2 > B > A2B > A1 > A1B!",
      distractorNotes: [
        "Option A is completely inverted (least to greatest).",
        "Option B wrongly puts A1 ahead of A2 — A1 is the strongest converter of H and therefore has far LESS unmodified H remaining than A2.",
        "Option D puts B and A1 ahead of A2, forgetting that A2 always sits right behind Group O.",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 6 (H Antigen Concentration); NCBI NBK2268; CAMLPR DACUM EI-1.",
    },
    {
      id: "tm2-q3",
      discipline: "transfusion",
      moduleId: "tm-2",
      dacumDomain: "EI",
      dacumCode: "EI-4",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "Confirmed Bombay (Oh) patients in Canada must be flagged permanently in the LIS and escalated immediately to the Canadian Blood Services (CBS) Rare Blood Program for Oh donor units (or autologous/matched-sibling blood) — NEVER transfuse Group O RBCs.",
      stem: "A 42-year-old surgical patient yields the following immediate-spin ABO typing and screen results: Forward — Anti-A: 0, Anti-B: 0; Reverse — A1 cells: 4+, B cells: 4+; Antibody Screen (Group O cells I & II): 4+ at IS and 37°C/AHG; Autocontrol: 0. Follow-up testing of patient RBCs with Ulex europaeus lectin reads 0. What is the patient's blood group, and what RBC product is safe for transfusion in Canada?",
      options: [
        "Bombay (Oh, hh) phenotype with potent anti-H; transfuse ONLY rare-donor Oh RBCs via the Canadian Blood Services Rare Blood Program or autologous blood — NEVER Group O RBCs.",
        "Group O with a benign cold autoantibody (anti-I); prewarm and transfuse Group O Rh-negative RBCs.",
        "Group A2 with high-titer anti-A1; transfuse crossmatch-compatible Group O RBCs.",
        "Para-Bombay secretor with clinically insignificant anti-H; transfuse washed Group O RBCs.",
      ],
      correctIndex: 0,
      analogyRationale:
        "Classic Bare Cake Bombay (Oh, hh) signature! Forward looks like Group O (0/0), Reverse clumps A1, B, AND Group O screening cells at 4+ (reacting even at 37°C!), Autocontrol is 0 (patient's bare cells have no H!), and Ulex europaeus anti-H lectin is 0! Because Group O RBCs carry the MAXIMUM density of H antigen, transfusing Group O causes fatal acute intravascular hemolysis. Only Oh units (via CBS Rare Blood Program / sibling) or autologous blood are safe!",
      distractorNotes: [
        "Option B misses two decisive clues: Cold anti-I gives a POSITIVE autocontrol and 4+ Ulex europaeus reactivity, not 0/0!",
        "Option C is wrong: an A2 patient forward-types 4+ with anti-A and does NOT react 4+ with Group O screening cells.",
        "Option D is dangerous: washed Group O RBCs still carry maximum membrane H antigen and will be violently hemolyzed by potent anti-H.",
      ],
      sourceCitation:
        "NCBI Bookshelf NBK2268 (Bombay Phenotype); Canadian Blood Services Rare Blood Program; Harmening 6th Ed. Ch. 6; CAMLPR DACUM EI-4, EI-5.",
    },
    {
      id: "tm2-q4",
      discipline: "transfusion",
      moduleId: "tm-2",
      dacumDomain: "PT",
      dacumCode: "PT-6",
      difficulty: "applied",
      stem: "A biological mother types as Group A (genotype AO, Hh) and the biological father types as Group AB (genotype AB, Hh). Their healthy newborn forward-types as Group O (0 with anti-A and 0 with anti-B), yet molecular testing confirms both parents are the true biological parents. Which genetic mechanism explains this apparent exclusion?",
      options: [
        "The child inherited the non-secretor genotype (se/se) at the FUT2 locus, which blocks all A and B antigen expression on RBC membranes.",
        "The father underwent an Acquired B mutation in germ cells that deleted his A and B alleles.",
        "Newborns never express A or B antigens on their RBC membranes until 6 months of age.",
        "Epistasis at the Hh locus: the child inherited hh (two inactive FUT1 alleles), preventing H-antigen precursor synthesis so the inherited A or B allele cannot be expressed on RBCs (Bombay Oh).",
      ],
      correctIndex: 3,
      analogyRationale:
        "This is the exact 'General Hospital' soap opera paternity riddle highlighted in NCBI Bookshelf NBK2268! Even though the AB father MUST pass either an A or a B allele to the child, both parents are Hh carriers and both passed an inactive h allele (FUT1). Without H base frosting (hh), the A or B transferase has no substrate to attach its sugar onto — classic epistasis making an A- or B-gene carrier forward-type as Group O!",
      distractorNotes: [
        "Option A confuses FUT2 (Se/se secretor status in saliva) with FUT1 (H/h on RBCs) — non-secretors (se/se) still express full A and B antigens on their RBCs!",
        "Option B is fictitious: Acquired B is a somatic, transient bacterial modification on RBCs, not a germline mutation.",
        "Option C confuses antigens with antibodies: newborns express A and B antigens at birth (slightly weaker than adults), whereas ABO antibodies are absent until 4–6 months.",
      ],
      sourceCitation:
        "NCBI Bookshelf NBK2268 (The Hh Blood Group — Epistasis & Paternity Case); Harmening 6th Ed. Ch. 6; CAMLPR DACUM PT-6.",
    },
    {
      id: "tm2-q5",
      discipline: "transfusion",
      moduleId: "tm-2",
      dacumDomain: "PT",
      dacumCode: "PT-7",
      difficulty: "foundational",
      stem: "Which statement accurately describes the development and immunoglobulin class of naturally occurring ABO antibodies according to Landsteiner's rule?",
      options: [
        "ABO antibodies are stimulated by gut bacteria and environmental antigens starting at 4–6 months of age; Group A and B individuals form predominantly IgM, while Group O individuals also form significant IgG anti-A,B capable of causing first-pregnancy ABO HDFN.",
        "ABO antibodies are fully synthesized in utero by the fetus at 20 weeks gestation and remain at constant titers throughout a person's entire lifespan.",
        "Group AB individuals naturally produce high-titer IgG anti-A,B to protect against Gram-negative bacterial infections.",
        "Group A and Group B individuals form exclusively IgG antibodies, whereas Group O individuals form exclusively IgM antibodies that cannot cross the placenta.",
      ],
      correctIndex: 0,
      analogyRationale:
        "Grounded right in Transfusion 100 Q47 and Harmening! Newborns don't make their own ABO antibodies until 4–6 months as gut flora and environmental carbohydrates stimulate their immune system (peaking around ages 5–10 and waning in the elderly). Group A and B make mostly pentameric IgM, whereas Group O produces IgM PLUS placental-crossing IgG anti-A, anti-B, and inseparable IgG anti-A,B — explaining why ABO HDFN happens almost exclusively in Group O mothers, even in pregnancy #1!",
      distractorNotes: [
        "Option B fails two facts: newborns lack native ABO isoagglutinins (routine reverse typing is skipped under 4 months), and titers decline significantly in elderly patients.",
        "Option C violates Landsteiner's rule: Group AB carries both A and B antigens on RBCs and makes NO anti-A or anti-B.",
        "Option D completely reverses the IgM vs. IgG distribution between Group A/B and Group O.",
      ],
      sourceCitation:
        "Transfusion 100 Recall Q47; Harmening Modern Blood Banking 6th Ed. Ch. 6 (ABO Antibodies); CAMLPR DACUM PT-7.",
    },
    {
      id: "tm2-q6",
      discipline: "transfusion",
      moduleId: "tm-2",
      dacumDomain: "EI",
      dacumCode: "EI-5",
      difficulty: "applied",
      stem: "A Canadian hospital Blood Bank is temporarily out of Group B Frozen Plasma (FP) for a Group B Rh-positive patient with coagulopathy, and simultaneously needs compatible RBCs for a Group A Rh-negative patient when Group A RBCs are depleted. Which substitute blood components are ABO-compatible?",
      options: [
        "Group O Plasma for the Group B patient; Group AB RBCs for the Group A patient.",
        "Group A Plasma for the Group B patient; Group B RBCs for the Group A patient.",
        "Group AB Plasma for the Group B patient; Group O RBCs for the Group A patient.",
        "Group O Plasma for the Group B patient; Group O RBCs for the Group A patient.",
      ],
      correctIndex: 2,
      analogyRationale:
        "Apply the RBC vs. Plasma Mirror Flip! For Plasma, match DONOR plasma antibodies to PATIENT RBC antigens: Group AB Plasma contains ZERO anti-A or anti-B, making Group AB the universal Plasma donor safe for our Group B patient! For RBCs, match DONOR RBC antigens to PATIENT plasma antibodies: Group O RBCs carry ZERO A or B antigens, making Group O the universal RBC donor safe for our Group A patient!",
      distractorNotes: [
        "Option A completely inverts RBC and Plasma compatibility — both transfusions would cause severe hemolysis!",
        "Option B delivers anti-B (in Group A plasma) to a Group B patient and B antigens (Group B RBCs) to a Group A patient carrying anti-B!",
        "Option D is a classic exam trap: Group O Plasma contains both anti-A and anti-B and is ONLY compatible with Group O recipients!",
      ],
      sourceCitation:
        "CBS Clinical Guide to Transfusion; Harmening 6th Ed. Ch. 6 (ABO Component Selection); CAMLPR DACUM EI-5.",
    },
    {
      id: "tm2-q7",
      discipline: "transfusion",
      moduleId: "tm-2",
      dacumDomain: "PT",
      dacumCode: "PT-7",
      difficulty: "applied",
      stem: "An adult surgical patient produces the following immediate-spin ABO typing results: Forward — Anti-A: 4+, Anti-B: 0; Reverse — A1 cells: 2+, B cells: 4+; Antibody Screen (O cells): 0; Autocontrol: 0. Which discrepancy group does this represent, and what follow-up reagent combination confirms and resolves it?",
      options: [
        "Group I discrepancy; incubate patient plasma with A1 and B cells at 4°C for 30 minutes.",
        "Group IV discrepancy (anti-A1 in an A2 patient); test patient RBCs with Dolichos biflorus lectin (expect 0) and repeat reverse typing using reagent A2 cells (expect 0).",
        "Group II discrepancy (Acquired B); acidify anti-A reagent to pH 6.0 and repeat forward typing.",
        "Group III discrepancy (Rouleaux); perform Saline Replacement on the A1 reverse tube.",
      ],
      correctIndex: 1,
      analogyRationale:
        "VIP Platinum (A1) vs. Standard (A2) club! This Group A patient has an unexpected extra reaction with A1 reverse cells while their Autocontrol and O screening cells are completely negative — textbook Group IV discrepancy from naturally occurring anti-A1 in an A2 individual (~1–8% of A2 people!). Prove it cleanly in two steps: Dolichos biflorus (anti-A1 lectin) reads 0 on patient RBCs (confirming A2), and repeating reverse typing with A2 cells reads 0!",
      distractorNotes: [
        "Option A is wrong: Group I is missing reverse reactions, whereas here we have an EXTRA reverse reaction (and 4°C would make anti-A1 even stronger!).",
        "Option C confuses anti-A1 with Acquired B (which shows an extra reaction with anti-B in FORWARD typing).",
        "Option D is wrong: Rouleaux causes positive reactions in ALL tubes plus a positive autocontrol with stacked coins, not a clean isolated A1 reaction with AC = 0.",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 6 (Subgroups of A & Group IV Discrepancies); CAMLPR DACUM PT-6, PT-7.",
    },
    {
      id: "tm2-q8",
      discipline: "transfusion",
      moduleId: "tm-2",
      dacumDomain: "EI",
      dacumCode: "EI-2",
      difficulty: "case",
      stem: "An 88-year-old nursing home resident with chronic lymphocytic leukemia (CLL) and hypogammaglobulinemia yields the following ABO results: Forward — Anti-A: 0, Anti-B: 0; Reverse — A1 cells: 0, B cells: 0. Clerical checks and reagent additions are verified correct, and there is no hemolysis. What discrepancy group is this, and what is the proper bench resolution?",
      options: [
        "Group II discrepancy; wash patient RBCs 6 times in warm saline and perform adsorption-elution with anti-A.",
        "Group III discrepancy; perform Saline Replacement on both A1 and B reverse tubes.",
        "Group IV discrepancy; prewarm patient plasma and reagent cells to 37°C to eliminate cold agglutinins.",
        "Group I discrepancy (weak/missing reverse antibodies); incubate patient plasma with A1 and B cells for 15–30 minutes at RT (and 4°C if still negative) alongside a negative Autocontrol and Group O screening cells.",
      ],
      correctIndex: 3,
      analogyRationale:
        "Faded Boarding Pass = Group I Discrepancy! Advanced age, CLL, and hypogammaglobulinemia all depress native anti-A and anti-B titers so they miss at immediate spin. To boost those weak isoagglutinins, incubate the reverse tubes 15–30 minutes at room temperature (and optionally increase the plasma-to-cell ratio); if still negative, incubate at 4°C for 15–30 minutes WITH an Autocontrol and Group O screening cells (both must remain 0 so you don't get fooled by a nonspecific cold autoantibody!).",
      distractorNotes: [
        "Option A targets a Group II forward-typing defect — here forward typing (0/0) is clean while reverse typing is missing expected antibodies.",
        "Option B applies Saline Replacement, which disperses Group III Rouleaux false positives, not missing antibodies.",
        "Option C warms the reaction to 37°C, which weakens IgM ABO isoagglutinins even further!",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 6 (Group I Discrepancies); CAMLPR Transfusion DACUM EI-2, PT-6.",
    },
    {
      id: "tm2-q9",
      discipline: "transfusion",
      moduleId: "tm-2",
      dacumDomain: "EI",
      dacumCode: "EI-2",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "Modern Canadian monoclonal anti-B reagents are specially formulated to minimize false-positive Acquired B reactions compared to legacy polyclonal anti-B in Harmening (2012), yet CAMLPR still tests the classic E. coli O86 bacterial deacetylase mechanism and acidified anti-B confirmation.",
      stem: "A 68-year-old male admitted for obstructing colorectal carcinoma and Gram-negative bacteremia (Escherichia coli O86) types as follows using a polyclonal/cross-reacting anti-B blend: Forward — Anti-A: 4+, Anti-B: 1+; Reverse — A1 cells: 0, B cells: 4+; Autocontrol: 0. What is the mechanism of this Group II discrepancy, and which RBC group should be transfused?",
      options: [
        "Acquired B phenomenon: bacterial deacetylase removes the acetyl group from N-acetylgalactosamine on Group A1 RBCs, forming galactosamine that mimics D-galactose; confirm with acidified anti-B (pH 6.0 → 0) or specific monoclonal anti-B, and transfuse Group A (or O) RBCs.",
        "Group AB patient with weakened B antigen due to leukemia; transfuse Group AB RBCs only.",
        "Bombay (Oh) phenotype with weak anti-B; transfuse Oh RBCs from the CBS Rare Blood Program.",
        "Group B patient who acquired A antigen from colon flora; transfuse Group B RBCs.",
      ],
      correctIndex: 0,
      analogyRationale:
        "The all-time Group II board exam legend: Acquired B! E. coli O86 releases a bacterial deacetylase that clips the acetyl group off Group A1's N-acetylgalactosamine (GalNAc), leaving galactosamine — which looks just enough like D-galactose (the B sugar) to cause a weak 1+–2+ forward reaction with certain anti-B antisera! Meanwhile, the patient's own plasma still carries 4+ anti-B and does NOT clump their own cells (AC = 0). Confirm with acidified anti-B (pH 6.0 drops Acquired B to 0) or non-cross-reacting monoclonal anti-B, report Group A, and transfuse Group A or O RBCs!",
      distractorNotes: [
        "Option B is fatal! Giving Group AB RBCs to a true Group A patient whose plasma carries 4+ anti-B triggers an acute hemolytic transfusion reaction!",
        "Option C does not match the serology: Bombay forward-types 0/0 and reacts 4+ with A1, B, and O cells.",
        "Option D reverses the biology: Acquired B occurs in Group A1 patients (never Group B acquiring A via deacetylase).",
      ],
      sourceCitation:
        "Harmening 6th Ed. Ch. 6 (Acquired B Phenomenon); CSTM / Modern Monoclonal Reagent Practice (2026); CAMLPR DACUM PT-6, EI-2.",
    },
    {
      id: "tm2-q10",
      discipline: "transfusion",
      moduleId: "tm-2",
      dacumDomain: "PT",
      dacumCode: "PT-3",
      difficulty: "case",
      stem: "Reverse grouping is performed on a patient with Multiple Myeloma whose washed forward grouping types cleanly as Group AB (Anti-A: 4+, Anti-B: 4+). In the reverse tubes (A1 and B cells), the MLT observes weak macroscopic clumping that appears as 'stacked coins' under the microscope. Which discrepancy group and bench technique resolve this reverse typing?",
      options: [
        "Group I discrepancy; incubate the reverse tubes at 4°C for 30 minutes.",
        "Group III discrepancy (Rouleaux); perform the Saline Replacement Technique — centrifuge, remove the sticky plasma completely, replace with 2 drops of 0.9% normal saline, and gently resuspend.",
        "Group IV discrepancy; add 2 drops of LISS directly into the plasma without removing it and re-centrifuge.",
        "Group II discrepancy; treat the reagent A1 and B cells with ficin enzyme and repeat reverse typing.",
      ],
      correctIndex: 1,
      analogyRationale:
        "Directly grounded in Transfusion 100 Q40 and Q54! Multiple Myeloma floods the plasma with abnormal monoclonal immunoglobulin (paraprotein), causing RBCs to stack like rolls of coins (rouleaux = Group III discrepancy). Washing patient RBCs clears forward typing, while Reverse typing requires SALINE REPLACEMENT: spin the tube, pipette off the sticky plasma, add 2 drops of normal 0.9% saline, and gently resuspend! Rouleaux melts away into smooth free cells, whereas true IgM agglutination stays tightly clumped!",
      distractorNotes: [
        "Option A is wrong: 4°C incubation is for Group I missing antibodies and will worsen protein precipitation/rouleaux.",
        "Option C is a critical bench trap: adding LISS or saline WITHOUT removing the sticky plasma first leaves the paraprotein behind and fails to disperse rouleaux!",
        "Option D confuses rouleaux with enzyme enhancement — enzymes do not solve paraprotein pseudoagglutination.",
      ],
      sourceCitation:
        "Transfusion 100 Recalls Q40 & Q54; Harmening Modern Blood Banking 6th Ed. Ch. 6 (Group III Discrepancies); CAMLPR DACUM PT-3, PT-6.",
    },
    {
      id: "tm2-q11",
      discipline: "transfusion",
      moduleId: "tm-2",
      dacumDomain: "EI",
      dacumCode: "EI-2",
      difficulty: "case",
      stem: "A patient recovering from Mycoplasma pneumoniae pneumonia yields the following immediate-spin ABO grouping: Forward — Anti-A: 4+, Anti-B: 4+, Rh Control: 3+; Reverse — A1 cells: 4+, B cells: 4+, Group O Screening Cells: 4+, Autocontrol: 4+. What is the most probable cause and correct resolution?",
      options: [
        "Bombay (Oh) phenotype; request rare Oh units from Canadian Blood Services immediately.",
        "Group III Rouleaux from high fibrinogen; add 2 drops of PEG and incubate at 37°C.",
        "Group IV discrepancy caused by a potent cold autoantibody (likely anti-I); wash patient RBCs with warm (37°C) saline for forward typing, and strictly prewarm plasma and reagent cells separately to 37°C (or perform cold autoadsorption) for reverse typing.",
        "Group A2B patient with anti-A1; test patient RBCs with Dolichos biflorus lectin.",
      ],
      correctIndex: 2,
      analogyRationale:
        "Look at the two giant clues: Mycoplasma pneumoniae (classic trigger of potent cold IgM anti-I!) AND a screaming 4+ POSITIVE Autocontrol (plus positive Rh control from spontaneous RBC autoagglutination!). That separates Cold Anti-I from Bombay (AC = 0) instantly! Wash the patient's RBCs in warm 37°C saline to strip the cold autoantibody off the forward cells, and strictly prewarm the plasma and reagent A1/B cells separately to 37°C (or run cold autoadsorption at 4°C) to reveal the true reverse typing!",
      distractorNotes: [
        "Option A misses the 4+ Autocontrol and 4+/4+ forward reactions: Bombay has a NEGATIVE autocontrol and 0/0 forward typing.",
        "Option B misidentifies cold IgM autoagglutination as Rouleaux — and remember from Module 1, you NEVER spin or read PEG at 37°C!",
        "Option D cannot explain why Group B cells, Group O screening cells, and the Autocontrol all reacted 4+.",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 6 (Group IV Discrepancies & Cold Autoagglutinins); CAMLPR DACUM EI-1, EI-2.",
    },
    {
      id: "tm2-q12",
      discipline: "transfusion",
      moduleId: "tm-2",
      dacumDomain: "PT",
      dacumCode: "PT-6",
      difficulty: "applied",
      stem: "While grading an ABO forward typing in both manual tube and Gel (CAT) format (a top red band PLUS a distinct compact bottom button), the MLT observes classic mixed-field (mf) agglutination with anti-A reagent. Which set of clinical/serologic conditions most classically produces mixed-field agglutination in ABO forward grouping?",
      options: [
        "Multiple Myeloma paraproteinemia, Dextran infusion, and cord blood Wharton's jelly.",
        "Cold IgM autoantibody (anti-I), bacterial T-polyagglutination, and Acquired B phenomenon.",
        "Hypogammaglobulinemia, neonatal age (<4 months), and elderly waning titers.",
        "Recent transfusion of Group O RBCs to a Group A patient, ABO-mismatched hematopoietic stem cell transplantation (HSCT), chimerism, or the rare A3 subgroup.",
      ],
      correctIndex: 3,
      analogyRationale:
        "Mixed-field (mf) literally means TWO distinct red cell populations coexisting in the same sample — some clumping strongly at the top of the gel card and others dropping freely to the bottom! Grounded in Transfusion 100 Q51 and Q54, the classic ABO causes are: recent non-group-specific RBC transfusion (e.g., Group O RBCs circulating inside a Group A patient), engrafting ABO-mismatched HSCT/bone marrow transplant, genetic chimerism, or the hallmark A3 subgroup!",
      distractorNotes: [
        "Option A lists Group III Rouleaux causes (uniform stacked coins, not two discrete RBC populations).",
        "Option B lists Group IV/II phenomena that do not produce classic dual-population mixed-field banding.",
        "Option C lists Group I missing reverse antibody causes, which affect plasma rather than forward RBC populations.",
      ],
      sourceCitation:
        "Transfusion 100 Recalls Q51 & Q54; Harmening 6th Ed. Ch. 6 (Subgroups & Mixed-Field Agglutination); CAMLPR DACUM PT-6.",
    },
    {
      id: "tm2-q13",
      discipline: "transfusion",
      moduleId: "tm-2",
      dacumDomain: "QA",
      dacumCode: "QA-4",
      difficulty: "applied",
      stem: "An MLT performs manual tube ABO grouping on a freshly centrifuged specimen. Forward typing reads Anti-A: 0, Anti-B: 0. When examining the Reverse typing tubes after immediate spin, the B-cell tube shows a crisp 4+ button, while the A1-cell tube shows bright pink-red supernatant with almost no remaining cell button. How must the MLT interpret the A1 reverse tube, and what daily QA control confirms reagent validity?",
      options: [
        "Interpret A1 reverse as 0 (negative) and report a Group I discrepancy; run reagent QC once per month.",
        "Interpret hemolysis in the A1 reverse tube as a POSITIVE reaction (complement-activating anti-A lysed the A1 cells → valid Group O!), and verify daily QC reactivity of antisera and reagent A1/B cells.",
        "Interpret A1 reverse as Group III Rouleaux and perform Saline Replacement on the hemolyzed supernatant.",
        "Report the patient immediately as Group A because intact red cell clumps were only seen in the B-cell tube.",
      ],
      correctIndex: 1,
      analogyRationale:
        "Never overlook hemolysis in a reverse typing tube! Potent IgM anti-A (especially in fresh serum containing active complement) can completely lyse reagent A1 cells right at immediate spin, leaving a cherry-red supernatant and zero visible button. Hemolysis IS a positive antigen-antibody reaction — confirming Group O! Under CAMLPR QA-3/QA-4 and CSA Z902, Blood Bank antisera and reagent A1/B cells undergo documented DAILY positive and negative QC before patient testing.",
      distractorNotes: [
        "Option A makes the classic bench mistake of scoring hemolysis as '0' and misstates QC frequency (Blood Bank reagent QC is DAILY, not monthly!).",
        "Option C confuses complement lysis with protein rouleaux — Saline Replacement cannot resurrect lysed RBCs.",
        "Option D is a dangerous reporting error: misreporting a Group O patient as Group A could lead to a fatal ABO-incompatible transfusion!",
      ],
      sourceCitation:
        "Harmening 6th Ed. Ch. 6 (Technical Errors in ABO Grouping); CSTM Standards; CAMLPR Transfusion DACUM PT-7, QA-3, QA-4.",
    },
    {
      id: "tm2-q14",
      discipline: "transfusion",
      moduleId: "tm-2",
      dacumDomain: "SC",
      dacumCode: "PT-1",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "Under 2026 Canadian CSA Z902 & CSTM standards, before issuing ANY non-Group O RBCs (Group A, B, or AB), the patient's ABO/Rh MUST be verified by two independent determinations ('check-in-two') — either matching a verified historical LIS record or testing a second independently collected specimen.",
      stem: "A 55-year-old patient admitted for elective hip arthroplasty has NO prior transfusion or laboratory history in your Canadian hospital's LIS. Their first properly labeled EDTA Group & Screen types cleanly as Group A Rh-positive with a negative antibody screen. The orthopedic ward requests 2 units of Group A Rh-positive RBCs on standby. Under CSA Z902 / CSTM standards, what is required BEFORE releasing Group A RBCs?",
      options: [
        "Obtain and test a SECOND independently collected blood specimen to confirm the patient's ABO/Rh group ('check-in-two') before issuing any non-Group O RBCs.",
        "Re-test the same EDTA specimen a second time using a different technologist — one tube is sufficient to release Group A RBCs.",
        "Issue Group A RBCs immediately after performing an electronic crossmatch because the first forward and reverse typing matched cleanly.",
        "Test the patient's saliva for secretor status before issuing Group A RBCs.",
      ],
      correctIndex: 0,
      analogyRationale:
        "Canada's lifesaving 'Check-in-Two' safety gate (CSA Z902 / CSTM)! Even when forward and reverse typing match 100% on Tube #1, a bedside Wrong Blood in Tube (WBIT) miscollection looks serologically flawless! Requiring a verified historical LIS record OR a SECOND independently collected specimen before releasing any non-Group O RBCs (and before enabling electronic crossmatch) catches WBIT errors before a fatal ABO transfusion reaction can ever happen!",
      distractorNotes: [
        "Option B fails to detect bedside WBIT — re-testing the exact same miscollected tube twice simply repeats the wrong patient's blood type twice!",
        "Option C violates CSA Z902: electronic crossmatch itself requires TWO concordant ABO/Rh determinations on record (one historical or two independent draws).",
        "Option D is irrelevant: salivary secretor testing is never required for routine RBC release.",
      ],
      sourceCitation:
        "CSA Z902 Blood and Blood Components; CSTM Standards for Hospital Transfusion Services (2026); CAMLPR DACUM PT-1, QA-8.",
    },
    {
      id: "tm2-q15",
      discipline: "transfusion",
      moduleId: "tm-2",
      dacumDomain: "RC",
      dacumCode: "EI-5",
      difficulty: "case",
      stem: "A trauma patient with active life-threatening hemorrhage arrives in the Emergency Department and exhibits an UNRESOLVED ABO forward/reverse discrepancy on initial bench testing. The trauma team urgently requests both RBCs and Plasma right now while the discrepancy workup continues. Which components should the MLT issue, and what is the normal ABO phenotype frequency order (most to least common) in the White/Canadian population?",
      options: [
        "Issue Group AB RBCs and Group O Plasma; frequency order A > O > B > AB.",
        "Hold all blood products until the ABO discrepancy is 100% resolved to avoid clerical error; frequency order O > B > A > AB.",
        "Issue Group O RBCs (O-negative for females of childbearing potential/unknown) and Group AB Plasma; frequency order O > A > B > AB.",
        "Issue Group O RBCs and Group O Plasma; frequency order O > A > AB > B.",
      ],
      correctIndex: 2,
      analogyRationale:
        "Two high-yield Canadian Blood Bank lifesavers combined! First, NEVER guess an unresolved ABO group AND never let an actively bleeding patient exsanguinate while you resolve it: issue Group O RBCs (no A/B antigens — O-negative for females of childbearing potential or unknown) and Group AB Plasma (no anti-A or anti-B antibodies)! Second, grounded in Transfusion 100 Q56 and NCBI NBK2268, ABO phenotype frequency in the White/Canadian population runs O (~45%) > A (~40%) > B (~11%) > AB (~4%)!",
      distractorNotes: [
        "Option A catastrophically inverts RBCs and Plasma and puts A ahead of O.",
        "Option B endangers a hemorrhaging patient by withholding universal emergency blood components, and swaps B ahead of A.",
        "Option D issues Group O Plasma (dangerous anti-A/anti-B if the patient turns out to be A, B, or AB!) and swaps AB ahead of B.",
      ],
      sourceCitation:
        "Transfusion 100 Recall Q56; CSTM Emergency Transfusion Standards; NCBI NBK2268; Harmening 6th Ed. Ch. 6; CAMLPR DACUM EI-5.",
    },
  ],
  sources: [
    "CAMLPR Transfusion Medicine DACUM Competency Profile (Feb 2025): PT-1, PT-3, PT-6, PT-7, PT-9, EI-1, EI-2, EI-4, EI-5, QA-2, QA-4, QA-8",
    "NCBI Bookshelf NBK2268: Dean L., Blood Groups and Red Cell Antigens (2005) — Chapter 6, The Hh Blood Group",
    "Harmening D.M., Modern Blood Banking & Transfusion Practices, 6th Ed. (2012) — Chapter 6 (The ABO Blood Group System)",
    "CSA Z902: Blood and Blood Components, CSTM Standards & Canadian Blood Services Rare Blood Program (2025–2026 Canadian Standards)",
    "OCR-Verified Transfusion 100 Exam Recalls (Q40, Q42, Q47, Q51, Q54, Q56)",
  ],
};
