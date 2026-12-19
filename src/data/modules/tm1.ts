import type { StudyModule } from "@/types/portal";

export const TM1_MODULE: StudyModule = {
  id: "tm-1",
  code: "TM-1",
  discipline: "transfusion",
  order: 1,
  title: "Immunohematology Foundations, IgM vs. IgG, AHG/Coombs & Tube vs. Gel",
  subtitle:
    "Rebuilding Blood Bank intuition: genetics & inheritance, zeta potential, why IgM clumps directly while IgG needs an AHG bridge, DAT vs. IAT, Coombs check cells, and Canadian 2026 CBS/CSA Z902 specimen & reagent QC.",
  status: "ready",
  releasePhase: 1,
  estimatedMinutes: 90,
  dacumDomains: ["SC", "PT", "EI", "QA"],
  dacumSummary:
    "SC-1 to SC-10 · PT-1 to PT-10 · EI-1, EI-2, EI-4, EI-6 · QA-2 to QA-8 (Feb 2025 CAMLPR Transfusion DACUM)",
  audioUrl: "/audio/tm-1.mp3",
  audioDurationSec: 1380,
  podcastChapters: [
    {
      index: 0,
      title: "Genetics, Dosage & The Repelling Magnets of Zeta Potential",
      startSec: 0,
      analogyId: "tm1-a1",
      summary:
        "Phenotype vs. genotype, codominance, homozygous dosage effect (Rh C/c/E/e, Kidd, Duffy, MNS), and how sialic acid creates the 20–25 nm RBC zeta potential moat.",
    },
    {
      index: 1,
      title: "Giant 5-Star Bridge (IgM) vs. Short-Armed Monomer (IgG)",
      startSec: 260,
      analogyId: "tm1-a1",
      summary:
        "Stage 1 sensitization vs. Stage 2 lattice formation, why 30 nm IgM pentamers clump directly at room temperature while 14 nm IgG monomers require 37°C incubation and an AHG bridge.",
    },
    {
      index: 2,
      title: "DAT vs. IAT & The Coombs Check Cell Security Gate",
      startSec: 560,
      analogyId: "tm1-a2",
      treeId: "tm1-tree-1",
      summary:
        "In vivo DAT vs. in vitro IAT, polyspecific vs. monospecific anti-IgG, elution vs. adsorption, polyagglutination vs. panagglutination, and troubleshooting negative IgG Check Cells.",
    },
    {
      index: 3,
      title: "Gel Sieves, Potentiators (LISS/PEG/Enzymes) & Zone Traps",
      startSec: 860,
      analogyId: "tm1-a3",
      treeId: "tm1-tree-2",
      summary:
        "Column Agglutination Gel grading (0 to 4+ and mixed-field), fibrin false-positive traps, solid-phase monolayers, LISS vs. PEG vs. ficin/papain enzymes, and prozone vs. postzone.",
    },
    {
      index: 4,
      title: "Canadian 2026 CSA Z902 Rules & 5-Question Rapid-Fire Quiz",
      startSec: 1140,
      analogyId: "tm1-a3",
      treeId: "tm1-tree-2",
      summary:
        "Zero-tolerance two-identifier labeling, 96-hour specimen validity, hemolysis rejection, reagent lot-to-lot QC, 2026 CBS platelet/irradiated RBC preview, and a 5-question oral drill.",
    },
  ],
  podcastTranscript: [
    // CHAPTER 0: Genetics, Dosage & Zeta Potential (Turns 1-11)
    {
      id: "tm1-t1",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Welcome to Transfusion Medicine Module One! Today we are rebuilding Blood Bank intuition from scratch: genetics, red cell zeta potential, I g M versus I g G, antihuman globulin testing, gel cards, and the twenty twenty six Canadian standards you need for C A M L P R.",
    },
    {
      id: "tm1-t2",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Dr. Maya, I am excited and nervous! Fifteen years out of school, Blood Bank still feels like the highest-stakes bench in the hospital. I remember washing tubes until my wrist ached and holding my breath waiting for those Coombs check cells to clump!",
    },
    {
      id: "tm1-t3",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "That muscle memory is gold, Sam. Blood Bank only feels scary when you memorize isolated charts. Once you picture the physical story of why red cells behave the way they do, every single bench rule clicks logically. Let us start with genetics.",
    },
    {
      id: "tm1-t4",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Hit me with the core genetics terms first! Exam questions love to trip us up on phenotype, genotype, homozygous, and heterozygous.",
    },
    {
      id: "tm1-t5",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Picture a house. The phenotype is the name tag on the front door, what we actually see when we test red cells with antisera. The genotype is the architectural blueprint locked inside the vault, the actual alleles inherited from mom and dad. So a Group A front door can hide either an A A or an A O blueprint inside.",
    },
    {
      id: "tm1-t6",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Because the O allele is a silent amorph! Whereas inheriting A from one parent and B from the other puts both equally on the front door as Group A B. That is codominant inheritance.",
    },
    {
      id: "tm1-t7",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Exactly! Almost all blood group alleles are codominant, like Kidd, Duffy, and M N S. Two identical alleles, like J k a from both parents, make you homozygous with a double dose of antigen. Two different alleles, J k a and J k b, make you heterozygous with a single dose of each.",
    },
    {
      id: "tm1-t8",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Which brings back dosage! Like a double scoop of ice cream versus a single scoop, an antibody grabs way harder onto a homozygous red cell than a heterozygous one.",
    },
    {
      id: "tm1-t9",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Spot on! A double scoop gives a booming three plus reaction, while a single scoop can whisper weak plus or hide as a false negative! Lock in the four classic dosage families: R h, specifically big C, little c, big E, and little e, but never big D; Kidd; Duffy; and M N S. Big D never shows dosage because little d is not a real antigen, just absence of the R H D gene. Also keep two quick genetics terms handy: linked genes riding together on the same chromosome are inherited as a haplotype, like the R h genes, and cis versus trans describes whether two genes sit on the same chromosome or opposite chromosomes. Classic exam pearl: a big C gene sitting in trans opposite a big D gene actually weakens big D expression!",
    },
    {
      id: "tm1-t10",
      speaker: "Sam",
      chapterIndex: 0,
      text: "That saves me from a classic trap! Now picture red blood cells suspended in saline. Why don't they just clump together on their own?",
    },
    {
      id: "tm1-t11",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Picture two bar magnets floating in soup with their negative poles facing each other. Sialic acid residues coat every red blood cell with a strong negative surface charge. Positively charged sodium ions swarm around each cell, creating an electrical repulsion moat called the zeta potential that pushes neighboring red cells twenty to twenty five nanometers apart.",
    },

    // CHAPTER 1: Giant 5-Star Bridge (IgM) vs Short-Armed Monomer (IgG) (Turns 12-23)
    {
      id: "tm1-t12",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Twenty to twenty five nanometers of magnetic repulsion! So to make visible clumps in my test tube, an antibody has to reach all the way across that moat.",
    },
    {
      id: "tm1-t13",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "You nailed the physics! Agglutination has two stages. Stage one is sensitization: the antibody attaches to a single red cell, completely invisible to your eyes. Stage two is lattice formation: cross-linking multiple red cells into visible clumps. Whether an antibody crosses stage two alone depends on its wingspan.",
    },
    {
      id: "tm1-t14",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Start with the giant first: I g M.",
    },
    {
      id: "tm1-t15",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Picture I g M as a giant five-star suspension bridge. It is a huge pentamer, five antibody units linked by a J chain, giving it ten binding hands and a thirty nanometer wingspan. Thirty nanometers easily beats the twenty five nanometer zeta potential gap, so I g M bridges two repelling red cells directly!",
    },
    {
      id: "tm1-t16",
      speaker: "Sam",
      chapterIndex: 1,
      text: "So I g M clumps directly at room temperature, right at immediate spin! No incubator and no extra reagents needed.",
    },
    {
      id: "tm1-t17",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Right! I g M is a complete, direct agglutinin reacting best at twenty to twenty four degrees Celsius or colder. Because it is massive, it cannot cross the placenta and does not cause hemolytic disease of the fetus and newborn. Even better: just ONE single I g M molecule can activate complement C one q!",
    },
    {
      id: "tm1-t18",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Wait, let me flag a trap! Cold I g M antibodies like Lewis, P one, big I, and N are usually clinically insignificant, right? Yet A B O antibodies are mostly I g M too, and those can kill a patient in minutes!",
    },
    {
      id: "tm1-t19",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Never assume all I g M is harmless! Naturally occurring A B O antibodies, stimulated by gut flora without transfusion, react strongly at thirty seven degrees Celsius and trigger the entire complement cascade to C nine, causing fatal intravascular hemolysis! By contrast, cold I g M antibodies like Lewis, P one, I, and N stay inactive at thirty seven degrees Celsius and are typically insignificant.",
    },
    {
      id: "tm1-t20",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Now contrast that giant five-star I g M bridge with I g G.",
    },
    {
      id: "tm1-t21",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Picture I g G as a short-armed monomer, a single letter Y with two hands and a wingspan of only fourteen nanometers. Fourteen nanometers cannot cross a twenty five nanometer magnetic moat! So I g G completes stage one sensitization at thirty seven degrees Celsius silently, while the tube still looks totally negative.",
    },
    {
      id: "tm1-t22",
      speaker: "Sam",
      chapterIndex: 1,
      text: "And those sneaky warm I g G antibodies are immune-stimulated by past transfusions or pregnancies, small enough to cross the placenta causing H D F N, and include our heavy hitters: R h, Kell, Duffy, Kidd, big S, and little s! Plus I remember from immunology that the F a b tips of the Y grab the red cell antigen, while the F c stem talks to macrophages, complement, and the placenta!",
    },
    {
      id: "tm1-t23",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Every single detail is right on target! And connect that to primary versus secondary immune responses, because Canadian exam cases test this constantly. In a primary immune response, the very first time a patient sees a foreign red cell antigen, it takes weeks to build antibody, starting with I g M and slowly switching to I g G. In a secondary, or anamnestic, immune response, memory B cells already know the culprit and flood the bloodstream with warm I g G in as little as three to seven days, classic for a delayed hemolytic transfusion reaction! Remember I g G needs two adjacent molecules to fix complement, strongest in I g G three and I g G one, none in I g G four. To reveal those invisible fourteen nanometer I g G coats on the bench, we add antihuman globulin, or Coombs reagent, to build a handshake bridge linking the F c tails of two I g G molecules!",
    },

    // CHAPTER 2: DAT vs IAT & Coombs Check Cells (Turns 24-35)
    {
      id: "tm1-t24",
      speaker: "Sam",
      chapterIndex: 2,
      text: "The A H G handshake bridge! Animal antibodies trained to grab human I g G or complement C three d and pull sensitized cells together. Now straighten out D A T versus I A T for me once and for all.",
    },
    {
      id: "tm1-t25",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Think of D A T, the Direct Antiglobulin Test, as checking whether the patient's red cells are ALREADY wearing a winter coat inside the body! D equals Direct equals Done in vivo. We wash the patient's own red cells three to four times in saline, add A H G, spin, and read. Zero thirty seven degree incubation because sensitization already happened inside the patient!",
    },
    {
      id: "tm1-t26",
      speaker: "Sam",
      chapterIndex: 2,
      text: "D equals Direct equals Done inside the body! And why do we prefer an E D T A tube for D A T?",
    },
    {
      id: "tm1-t27",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Because E D T A chelates calcium and magnesium, blocking complement activation in the tube! Refrigerate a clotted red-top tube overnight and harmless cold autoantibodies can bind fake complement in vitro! If polyspecific A H G, containing anti-I g G and anti-C three d, comes back positive, we test monospecific anti-I g G and anti-C three d separately.",
    },
    {
      id: "tm1-t28",
      speaker: "Sam",
      chapterIndex: 2,
      text: "And the four big clinical clues for a positive D A T are H D F N in a newborn, a hemolytic transfusion reaction, autoimmune hemolytic anemia, and drug-induced immune hemolysis!",
    },
    {
      id: "tm1-t29",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Four for four! Now flip to I A T, the Indirect Antiglobulin Test: fishing for free-floating I g G suspects in the patient's serum or plasma in vitro! We mix plasma with reagent or donor red cells, incubate at thirty seven degrees Celsius so suspects attach, wash three to four times, and add monospecific anti-I g G. Uses: antibody screen, antibody I D panel, A H G crossmatch, weak D, and phenotyping.",
    },
    {
      id: "tm1-t30",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Why monospecific anti-I g G for I A T instead of polyspecific A H G?",
    },
    {
      id: "tm1-t31",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "So Canadian blood banks catch dangerous warm I g G without getting buried in false alarms from cold complement-binding autoantibodies like anti-I! Before we hit check cells, let us nail two high-yield recall pairs: elution versus adsorption, and polyagglutination versus panagglutination.",
    },
    {
      id: "tm1-t32",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Yes please! I always mixed those pairs up on practice tests.",
    },
    {
      id: "tm1-t33",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Elution is the dry cleaner: it strips bound I g G off sensitized red cells after a positive D A T so you can identify it on a panel. Adsorption is a sponge: you add red cells to patient serum to soak up autoantibodies and uncover hidden alloantibodies left behind! And panagglutination means patient serum clumps all reagent cells, while polyagglutination means the patient's OWN red cells are clumped by virtually all adult sera due to exposed cryptantigens like T or T n!",
    },
    {
      id: "tm1-t34",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Dry cleaner versus sponge, and poly means patient's own red cells! Now hit the classic tube nightmare: my A H G tube is negative, I add I g G Coombs check cells, spin, and read zero. No clumps at all!",
    },
    {
      id: "tm1-t35",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Picture Coombs check cells as an airport security gate check-in! Check cells are Group O R h positive red cells pre-coated with I g G anti-D. Every negative tube anti-I g G test MUST yield at least two plus with check cells, proving A H G was added, active, and un-neutralized. If check cells read zero, the test is INVALID! Never report negative! The number one cause is incomplete washing: just one drop of a one-to-four-thousand serum dilution neutralizes two drops of A H G! Other culprits are forgetting A H G, expired reagent, or delayed centrifugation where bound I g G pops back off. Discard the tube and repeat the ENTIRE test from scratch! And on the flip side, remember the classic causes of false-POSITIVE A H G reactions: dirty glassware or colloidal silica, bacterial contamination of saline, over-centrifugation, fibrin microclots, or cold complement binding in refrigerated clotted specimens.",
    },

    // CHAPTER 3: Gel Sieves, Potentiators & Zone Traps (Turns 36-46)
    {
      id: "tm1-t36",
      speaker: "Sam",
      chapterIndex: 3,
      text: "One drop of a one-to-four-thousand serum dilution wipes out A H G! No wonder we decanted saline buttons dry! Now bring me into modern Canadian labs: how do automated Gel Cards actually work?",
    },
    {
      id: "tm1-t37",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Picture a kitchen strainer or pasta colander! Column Agglutination Technology packs tiny microtubes with microscopic gel or glass beads soaked in anti-I g G. You pipette zero point eight percent L I S S red cells and patient plasma into the top chamber, then incubate at thirty seven degrees Celsius.",
    },
    {
      id: "tm1-t38",
      speaker: "Sam",
      chapterIndex: 3,
      text: "And when the card spins in the centrifuge, heavy red cells get driven straight down into the strainer!",
    },
    {
      id: "tm1-t39",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Yes! Single uncoated cells slip right through to a smooth button at the very bottom, grade zero. Big clumps get trapped at the top! Memorize the gel ladder: four plus is a solid red band at the very top; three plus sits mostly in the upper half; two plus spreads throughout the column; one plus sits in the lower half with a bottom button; and mixed-field shows a sharp band at the top PLUS a distinct smooth button at the bottom!",
    },
    {
      id: "tm1-t40",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Mixed-field pops right out in gel! When does a patient show mixed-field on the exam?",
    },
    {
      id: "tm1-t41",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Classic recent transfusion of donor red cells, stem cell transplant, fetomaternal hemorrhage, or an A three subgroup! Two huge gel traps: first, we NEVER add check cells to negative gel wells because low-density plasma stays trapped in the upper chamber and never touches the gel anti-I g G; daily Q C validates the cards instead. Second, fibrin strands from poorly clotted serum snag red cells at the top like a fake positive! Always prefer well-centrifuged E D T A plasma and inspect cards for dried gel, bubbles, or cracked foil.",
    },
    {
      id: "tm1-t42",
      speaker: "Sam",
      chapterIndex: 3,
      text: "And remind me about Solid-Phase Red Cell Adherence, like Immucor Echo, because I always flip positive and negative!",
    },
    {
      id: "tm1-t43",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Picture a Velcro carpet lining a bowl! Red cell membranes coat the microplate well. If patient I g G binds, anti-I g G indicator cells stick everywhere across the Velcro carpet, forming a diffuse red monolayer, that is POSITIVE! If no antibody bound, indicator cells roll into a tight compact center button, that is NEGATIVE. Opposite look of a test tube!",
    },
    {
      id: "tm1-t44",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Diffuse carpet equals positive, tight button equals negative! Now walk me through the big three tube potentiators: L I S S, P E G, and proteolytic enzymes.",
    },
    {
      id: "tm1-t45",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "First, remember in manual tube testing we grade from zero and weak plus up through four plus, AND we always inspect the supernatant first for hemolysis, because hemolysis is a POSITIVE antigen-antibody reaction! Now for our potentiators. L I S S lowers sodium chloride to zero point two percent, thinning the repelling ion cloud so thirty seven degree incubation shrinks from thirty to sixty minutes down to ten to fifteen minutes; just protect the exact serum-to-L I S S ratio! Old textbooks also mention twenty two percent bovine albumin, which lowers the dielectric constant, though L I S S, P E G, and gel have largely replaced it in Canadian labs. Second, P E G acts like a thirsty super-sponge removing water by steric exclusion to concentrate weak Kidd, Duffy, or R h antibodies. Two ironclad P E G rules: NEVER spin or read P E G at thirty seven degrees Celsius because it precipitates proteins, and ALWAYS use monospecific anti-I g G!",
    },
    {
      id: "tm1-t46",
      speaker: "Sam",
      chapterIndex: 3,
      text: "And third, proteolytic enzymes like ficin and papain act like a chef's knife slicing off sialic acid! They ENHANCE R h, Kidd, Lewis, I, and P one, while chopping up and DESTROYING Duffy, F y a and F y b, and M N S! Enzymes chop up Duffy's M and Ms! Quick analogy for prozone versus postzone before we hit Canada rules?",
    },

    // CHAPTER 4: Canadian 2026 CSA Z902 Rules & 5-Question Rapid-Fire Quiz (Turns 47-58)
    {
      id: "tm1-t47",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Picture a dance floor! Prozone is antibody excess, like a packed subway car where separate antibodies hog every antigen site so nobody bridges two cells: false negative, fixed by DILUTING the serum! Postzone is antigen excess, a huge empty dance floor with way too many cells: fixed by increasing the serum-to-cell ratio and verifying a two to five percent red cell suspension!",
    },
    {
      id: "tm1-t48",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Packed subway equals prozone, dilute serum! Empty dance floor equals postzone, add more serum! Now patch my twenty twelve US Harmening textbook with the twenty twenty six Canadian C S A Z nine oh two, C S T M, and Canadian Blood Services rules!",
    },
    {
      id: "tm1-t49",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Upgrade one: Zero-Tolerance Pre-Transfusion Labeling, like an international airline boarding pass! Under C S A Z nine oh two, tube and requisition must carry at least two matching unique patient identifiers with exact spelling, plus date, time, and collector identity. NEVER relabel a mismatched tube away from the bedside, because Wrong Blood in Tube causes fatal A B O reactions! Always reject, log in the L I S, and redraw. And confirm a historical check-in-two A B O group before issuing non-Group O red cells.",
    },
    {
      id: "tm1-t50",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Zero tolerance, never relabel, always reject and redraw! What is Canadian upgrade two?",
    },
    {
      id: "tm1-t51",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "The ninety six hour specimen validity rule! Harmening twenty twelve teaches seventy two hours. In Canada under C S A Z nine oh two and C S T M, pre-transfusion specimens expire at ninety six hours when the patient was transfused or pregnant within the past three months, or if history is unknown, to catch fast anamnestic antibodies! Upgrade three is integrity and Q C: reject grossly hemolyzed pre-transfusion specimens since fake hemolysis hides lytic antibodies, except keep hemolyzed tubes during a transfusion reaction workup! Run daily Q C, perform lot-to-lot validation on every new reagent lot number, and check manufacturer product inserts for reagent limitations.",
    },
    {
      id: "tm1-t52",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Ninety six hours in Canada instead of seventy two! And what is upgrade four from Canadian Blood Services?",
    },
    {
      id: "tm1-t53",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Our twenty twenty six C B S component preview! First, Canada moved to one hundred percent pathogen-reduced platelets using amotosalen and U V A light, extending shelf life from five days in old books to SEVEN days at twenty to twenty four degrees Celsius with agitation, and inactivating donor T cells so extra gamma irradiation is not needed! Second, while Harmening gives twenty eight days post-irradiation for red cells, Canadian C S A Z nine oh two caps irradiated red cells at FOURTEEN days post-irradiation OR TWENTY EIGHT days from collection, whichever comes first, to protect against potassium leakage!",
    },
    {
      id: "tm1-t54",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Seven-day pathogen-reduced platelets with no extra irradiation, and irradiated red cells capped at fourteen days post-irradiation or twenty eight days from collection! Hit me with a five-question rapid-fire oral drill right now!",
    },
    {
      id: "tm1-t55",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Let us roll! Rapid-fire question one: Your manual tube A H G antibody screen is negative, and when you add I g G check cells, they also read zero. What is the number one cause, and what is your mandatory bench action?",
    },
    {
      id: "tm1-t56",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Incomplete washing left residual free plasma I g G that neutralized the A H G reagent! That test is completely INVALID, never report it negative, fix the washing, and repeat the entire test from scratch!",
    },
    {
      id: "tm1-t57",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Boom, one for one! Question two: A two plus L I S S antibody screen drops completely to zero after ficin enzyme treatment. Which two blood group systems get destroyed by proteolytic enzymes, and which two classic systems get enhanced?",
    },
    {
      id: "tm1-t58",
      speaker: "Sam",
      chapterIndex: 4,
      text: "The chef's knife chopped up Duffy's M and Ms! Duffy, meaning F y a and F y b, and M N S get destroyed by ficin and papain, while R h and Kidd get strongly enhanced!",
    },
    {
      id: "tm1-t59",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Two for two! Now questions three, four, and five together: Three, what gel grade shows a solid red band at the top AND a distinct compact button at the bottom, and do we add check cells to negative gel columns? Four, how do you fix a false-negative prozone reaction? And five, a patient transfused two weeks ago has a one hundred and two hour old E D T A specimen. Can you crossmatch with it in Canada under C S A Z nine oh two?",
    },
    {
      id: "tm1-t60",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Three: That is mixed-field, classic after a recent transfusion, and NO check cells in gel because low-density plasma stays trapped in the upper chamber! Four: Prozone is the packed subway of antibody excess, so you dilute the serum! And five: NO! Under Canadian C S A Z nine oh two standards, any patient transfused within the past three months has a strict ninety six hour validity window, so one hundred and two hours is expired and requires a fresh, bedside-verified redraw! Five for five, Dr. Maya! Head to the Analogy Deck, practice both interactive Decision Trees, and crush the fifteen-question Mastery Quiz right after this episode!",
    },
  ],
  analogies: [
    {
      id: "tm1-a1",
      title: "Zeta Potential, Dosage & Why IgM Clumps Directly While IgG Needs an AHG Bridge",
      metaphorTitle: "Repelling Magnets · Giant 5-Star Bridge (IgM) vs. Short-Armed Monomer (IgG)",
      everydayParallel:
        "Imagine red blood cells as floating magnets with negative poles facing outward (sialic acid), surrounded by a 20–25 nm electrical moat (zeta potential) that shoves them apart. IgM is a giant 5-star suspension bridge (30 nm wide, 10 hands) that stretches effortlessly across the moat at room temperature. IgG is a short-armed monomer (14 nm wide, 2 hands) that can hug one cell at 37°C (sensitization) but cannot reach across to a second cell without an Antihuman Globulin (AHG) handshake bridge! Meanwhile, genetics dosage works like double-scoop vs. single-scoop ice cream: homozygous RBCs pack twice the target sites of heterozygous RBCs.",
      labReality:
        "Stage 1 (Sensitization) binds antibody Fab regions to RBC antigens invisibly; Stage 2 (Lattice Formation) produces macroscopic agglutination. IgM pentamers (~900 kDa, ~30 nm) directly agglutinate RBCs at Immediate Spin / 20–24°C, fix complement with 1 molecule, and cannot cross the placenta (ABO, Lewis, P1, I, M, N). IgG monomers (~150 kDa, ~14 nm) react optimally at 37°C, cross the placenta (causing HDFN), fix complement only with 2 adjacent molecules (IgG3 > IgG1 > IgG2; IgG4 none), and require AHG to bridge sensitized cells (Rh, Kell, Duffy, Kidd, S, s). Dosage affects Rh (C, c, E, e — NOT D), Kidd (Jka/Jkb), Duffy (Fya/Fyb), and MNS.",
      svgType: "igg-igm-bridge",
      keyTakeaways: [
        "Sialic acid gives RBCs a negative surface charge; the surrounding Na+ ion cloud creates a 20–25 nm Zeta Potential repulsion zone.",
        "IgM = Pentamer (~30 nm) · RT/IS direct agglutinin · 1 molecule activates C1q · Does NOT cross placenta · ABO IgM is clinically lethal at 37°C, whereas most other cold IgM (P1, Lea, Leb, I, N) are clinically insignificant.",
        "IgG = Monomer (~14 nm) · 37°C + AHG · Crosses placenta (HDFN) · Clinically significant immune antibodies (Rh, Kell, Duffy, Kidd, S, s).",
        "Dosage Effect = stronger reactivity on homozygous (double-dose) vs. heterozygous (single-dose) RBCs — classic in Rh (C/c/E/e, NOT D), Kidd, Duffy, and MNS.",
      ],
      canadaUpdate2026: {
        title: "Modern Canadian 37°C / Monospecific Anti-IgG Screening (CSTM / CBS)",
        legacyNote:
          "Older US tube protocols in Harmening 6th Ed. (2012) often included routine Immediate Spin (IS) and 37°C readings plus polyspecific AHG during antibody screening, frequently flagging benign cold IgM antibodies.",
        modernRule:
          "Modern Canadian hospital transfusion services (CSTM / CBS) run antibody screens directly through 37°C + monospecific anti-IgG (usually via automated Gel or Solid-Phase platforms), intentionally bypassing room-temperature cold IgM noise while maximizing detection of clinically significant IgG alloantibodies.",
      },
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 1–3; CAMLPR Transfusion DACUM (Feb 2025) PT-6, PT-7, EI-1; Transfusion 100 Recalls Q12, Q15, Q22.",
    },
    {
      id: "tm1-a2",
      title: "DAT vs. IAT, Elution vs. Adsorption & The Coombs Check Cell Security Gate",
      metaphorTitle: "Already Wearing a Coat (DAT) vs. Free-Floating Suspects (IAT) · Airport Security Gate Check",
      everydayParallel:
        "Think of the DAT as walking up to a patient's red blood cells and asking: 'Are you ALREADY wearing an antibody or complement coat that you put on inside the body?' No 37°C fitting room needed! Think of the IAT as casting a fishing net into the patient's serum/plasma in a test tube to catch free-floating IgG suspects at 37°C. And when any manual tube AHG test looks negative, IgG Check Cells act like an Airport Security Gate Check-In: if the scanner doesn't beep (≥2+ clumps) when you hand it known IgG-coated metal keys, the scanner was turned off or jammed — you CANNOT clear the passenger!",
      labReality:
        "DAT detects IN VIVO sensitization on EDTA patient RBCs (EDTA chelates Ca2+/Mg2+, blocking in vitro complement binding during storage): wash 3–4× → add polyspecific AHG → spin (NO 37°C incubation). Positive DAT triggers monospecific anti-IgG and anti-C3d testing (classic in HDFN, HTR, AIHA, Drug-induced hemolysis) and Elution (strips bound IgG off RBCs for ID). IAT detects IN VITRO serum/plasma IgG (Ab Screen, Ab ID, AHG Crossmatch, Weak D, phenotyping): incubate 37°C → wash 3–4× dry → add monospecific anti-IgG. Every negative tube anti-IgG test MUST get IgG Check Cells (Group O Rh+ RBCs coated with IgG anti-D) and yield ≥2+. Negative (0) Check Cells = INVALID test (most commonly incomplete washing leaving trace serum IgG — 1 drop of 1:4,000 serum neutralizes 2 drops AHG!) → MUST repeat entire test from scratch.",
      svgType: "ahg-coombs",
      keyTakeaways: [
        "DAT = Direct = Done IN VIVO (EDTA RBCs, wash 3–4×, NO 37°C incubation) → HDFN, HTR, AIHA, Drug-induced hemolysis.",
        "IAT = Indirect = IN VITRO serum/plasma (37°C incubation → wash 3–4× → monospecific anti-IgG) → Ab Screen, Ab ID, Crossmatch, Weak D.",
        "Negative Tube AHG + Negative IgG Check Cells = INVALID! #1 cause is inadequate washing (free serum IgG neutralizes AHG). Never report negative — repeat from scratch!",
        "Elution = dissociates IgG off sensitized RBCs for ID · Adsorption = uses RBCs to soak autoantibody out of serum · Polyagglutination = RBCs clumped by all adult sera · Panagglutination = serum clumps all RBCs.",
      ],
      canadaUpdate2026: {
        title: "Tube Check Cells vs. Gel CAT Validation & EDTA DAT Standard (CSA Z902 / CSTM)",
        legacyNote:
          "Harmening 6th Ed. (2012) emphasizes clotted serum tubes for routine blood banking and focuses heavily on manual tube polyspecific AHG washes with Check Cells on every test.",
        modernRule:
          "Under 2026 Canadian practice (CSA Z902 / CSTM), EDTA (pink/lavender) is the universal standard for DAT and automated pre-transfusion testing (preventing in vitro complement fixation and fibrin interference). IgG Check Cells remain mandatory on every negative manual tube anti-IgG test, but are NOT added to negative Gel (CAT) columns because density separation prevents unbound plasma from contacting gel AHG.",
      },
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 4; CAMLPR Transfusion DACUM (Feb 2025) PT-3, PT-7, EI-2, QA-4; Transfusion 100 Recalls Q8, Q9, Q18, Q27.",
    },
    {
      id: "tm1-a3",
      title: "Gel Column Sieves, Potentiators (LISS/PEG/Enzymes), Zones & 2026 Canadian Specimen Rules",
      metaphorTitle: "Kitchen Strainer (Gel Cards) · Chef's Knife (Enzymes) · Airline Boarding Pass (CSA Z902)",
      everydayParallel:
        "Picture a Gel Card microtube as a miniature kitchen strainer: single unagglutinated RBCs slip right through to a bottom button (0), huge clumps lodge on top (4+), and two mixed populations leave a top band PLUS a bottom button (mixed-field)! For potentiators: LISS clears the salty fog, PEG acts like a water-absorbing super-sponge, and Enzymes (ficin/papain) act like a chef's knife slicing off negative sialic acid — chopping up Duffy's M&Ms while exposing Rh and Kidd! For zones: Prozone is a packed subway (too much antibody → dilute serum!); Postzone is an empty dance floor (too many cells → add more serum!). And in Canada, pre-transfusion labeling works like an international airline boarding pass: ZERO tolerance for typos or relabeling!",
      labReality:
        "Gel CAT (0.8% RBCs in LISS) grades 4+ (top band), 3+ (upper half), 2+ (throughout), 1+ (lower half), 0 (bottom button), and mf (top band + bottom button); beware fibrin clots causing false positives! Solid-phase (SPRCA) flips the visual: diffuse monolayer = POSITIVE, tight central button = NEGATIVE. LISS (~0.2% NaCl) shortens 37°C incubation to 10–15 min (keep exact serum:LISS ratio). PEG excludes water (NEVER spin/read at 37°C; use monospecific anti-IgG only!). Ficin/Papain enhance Rh, Kidd, Lewis, I, P1 and DESTROY Duffy (Fya/Fyb) & MNS (M, N, S, ±s). Prozone = antibody excess (fix: dilute serum); Postzone = antigen excess (fix: increase serum-to-cell ratio / verify 2–5% RBCs).",
      svgType: "ahg-coombs",
      keyTakeaways: [
        "Gel Card Grading: 4+ top band · 3+ upper half · 2+ throughout · 1+ lower half · 0 bottom button · mf = top band + bottom button (recent transfusion / HSCT / A3). Fibrin = false positive!",
        "Potentiators: LISS = 10–15 min at 37°C · PEG = water exclusion (NEVER read at 37°C, monospecific anti-IgG only!) · Enzymes (Ficin/Papain) = ENHANCE Rh & Kidd, DESTROY Duffy & MNS!",
        "Prozone (Antibody excess) → Dilute serum · Postzone (Antigen excess) → Increase serum:cell ratio & verify 2–5% RBC suspension.",
        "Zero-Tolerance Canadian Specimen Rule (SC-3, SC-9): ≥2 unique IDs matching identically + collector ID + date/time → NEVER relabel! Reject & redraw. Reject grossly hemolyzed pre-transfusion tubes (except HTR workups).",
      ],
      canadaUpdate2026: {
        title: "2026 CBS / CSA Z902 / CSTM Patch vs. Harmening 6th Ed. (2012 US)",
        legacyNote:
          "Harmening 6th Ed. (2012 US AABB) teaches a 3-day (72-hour) pre-transfusion specimen validity rule, 5-day room-temp platelets requiring gamma irradiation for TA-GVHD risk, and irradiated RBC expiry of 28 days post-irradiation.",
        modernRule:
          "2026 Canada (CSA Z902 / CSTM / CBS): (1) Pre-transfusion specimen validity is 96 hours if transfused or pregnant in the past 3 months (or history unknown), with zero-tolerance labeling and historical check-in-two ABO verification; (2) CBS supplies 100% pathogen-reduced platelets (Intercept amotosalen + UVA) with a 7-day shelf life (20–24°C, agitated) that do NOT require extra gamma irradiation; (3) CSA Z902 irradiated RBCs may be irradiated up to 28 days from collection and expire 14 days post-irradiation OR 28 days from collection, whichever comes first.",
      },
      sourceCitation:
        "CSA Z902 Blood and Blood Components; CSTM Standards for Hospital Transfusion Services; CBS Clinical Guide to Transfusion (2025–2026); Harmening 6th Ed. Ch. 4; CAMLPR DACUM SC-1 to SC-10, PT-3, PT-8, QA-6.",
    },
  ],
  decisionTrees: [
    {
      id: "tm1-tree-1",
      title: "Tube AHG Negative → IgG Check Cells Negative! Troubleshooting Tree",
      subtitle:
        "Step-by-step Canadian bench troubleshooting when Coombs Control Cells fail to agglutinate after a negative tube DAT or IAT.",
      dacumCodes: ["PT-3", "PT-7", "EI-2", "QA-4", "QA-5"],
      startNodeId: "t1-n1",
      nodes: {
        "t1-n1": {
          id: "t1-n1",
          prompt:
            "You finish a manual tube LISS-IAT antibody screen and read 0 (no agglutination) at the AHG phase. You add 1 drop of IgG-sensitized Check Cells, centrifuge, and read 0 (smooth button, NO clumps). What is the immediate status of this patient's Antibody Screen?",
          analogyHint:
            "Airport Security Gate Check-In: you pushed known IgG-coated metal keys through the scanner and the alarm stayed completely silent!",
          options: [
            {
              label: "INVALID result — DO NOT report as negative; hold reporting and troubleshoot the failure",
              nextId: "t1-n2",
              isBestPractice: true,
              feedback:
                "Correct! Without ≥2+ IgG Check Cell agglutination, you have zero proof that active anti-IgG was present and un-neutralized.",
            },
            {
              label: "Valid negative — both patient AHG and Check Cells are 0, so release 'Antibody Screen Negative'",
              nextId: "t1-n1-fix",
              isBestPractice: false,
              feedback:
                "Hold on! Releasing a negative tube AHG without positive Check Cells can miss a lethal anti-K or anti-Jka!",
            },
          ],
        },
        "t1-n1-fix": {
          id: "t1-n1-fix",
          prompt:
            "Patient Safety Alert: Negative Check Cells prove the AHG reaction FAILED! If the patient actually has a clinically significant IgG antibody (like anti-Kell or anti-Jka), neutralized or missing AHG would make it look falsely negative and risk a hemolytic transfusion reaction. What must you do right now?",
          analogyHint:
            "Never clear a passenger through an unplugged security scanner — stop and inspect what broke the gate!",
          options: [
            {
              label: "Quarantine the result as INVALID and investigate the bench root cause immediately",
              nextId: "t1-n2",
              isBestPractice: true,
              feedback:
                "Safe call! Every negative tube anti-IgG test requires ≥2+ Check Cell agglutination to be valid under CSTM / CSA Z902.",
            },
          ],
        },
        "t1-n2": {
          id: "t1-n2",
          prompt:
            "You audit your bench steps to find why the IgG Check Cells failed to agglutinate. Which failure mode should you check FIRST as the #1 most frequent technical cause in manual tube AHG testing?",
          analogyHint:
            "Remember the 1:4,000 dilution rule — even a tiny invisible trace of unwashed plasma IgG floods and disables the AHG bridge!",
          options: [
            {
              label: "Incomplete RBC washing / poor saline decanting leaving residual free serum IgG that neutralized AHG",
              nextId: "t1-n3",
              isBestPractice: true,
              feedback:
                "Spot on! Inadequate washing (residual unbound human plasma IgG neutralizing anti-IgG) is the #1 cause of false-negative AHG and negative Check Cells.",
            },
            {
              label: "Washing was verified spotless and dry — inspect AHG reagent addition, potency, timing, and Check Cell QC instead",
              nextId: "t1-n4",
              isBestPractice: true,
              feedback:
                "Good systematic QA check — if washing is verified completely dry (3–4 full fills), move immediately to reagent and timing audits.",
            },
          ],
        },
        "t1-n3": {
          id: "t1-n3",
          prompt:
            "You inspect the automated cell washer and notice residual saline/plasma fluid wasn't fully decanted before AHG was added. Even 1 drop of a 1:4,000 serum dilution neutralizes 2 drops of anti-IgG! What is the ONLY valid corrective action?",
          analogyHint:
            "Once the test tube is contaminated with neutralized immune complexes and check cells, can you patch it up or must you start fresh?",
          options: [
            {
              label: "Discard the tube, verify/fix cell washer decanting, and repeat the ENTIRE IAT from Step 1 with 3–4 thorough dry washes",
              nextId: "t1-term-wash",
              isBestPractice: true,
              feedback:
                "Textbook Canadian QA! Never try to salvage a compromised tube — repeat the entire test from scratch.",
            },
            {
              label: "Add 2 extra drops of fresh AHG directly into the same tube and re-centrifuge",
              nextId: "t1-n5-fix",
              isBestPractice: false,
              feedback:
                "Danger! Adding extra AHG to a tube that already contains Check Cells or neutralized complexes violates manufacturer IFU and cannot validate the patient reaction.",
            },
          ],
        },
        "t1-n5-fix": {
          id: "t1-n5-fix",
          prompt:
            "Stop! That tube already has IgG-coated Check Cells mixed in — adding fresh AHG now will clump the Check Cells even if the patient's own antibody was washed away or never bound properly! What is the mandatory SOP corrective step?",
          analogyHint:
            "In Blood Bank, a failed QC tube goes straight into the biohazard bin — start completely clean!",
          options: [
            {
              label: "Discard the tube, check washer maintenance, and repeat the entire IAT from scratch",
              nextId: "t1-term-wash",
              isBestPractice: true,
              feedback:
                "Exact right move — clean tube, fresh aliquot, verified 3–4× dry washing, and documented QC.",
            },
          ],
        },
        "t1-n4": {
          id: "t1-n4",
          prompt:
            "Washing was completely clean and decanted dry. You now audit the AHG reagent bottle, centrifugation timing, and IgG Check Cell vial. Which defect do you identify on the bench?",
          analogyHint:
            "Anti-IgG dissociates if left sitting too long after adding reagent, and omitted or expired AHG cannot build bridges.",
          options: [
            {
              label: "AHG reagent was accidentally omitted, expired/contaminated, OR centrifugation was delayed after adding AHG",
              nextId: "t1-term-reagent",
              isBestPractice: true,
              feedback:
                "Exact match! Omitted AHG, inactive/expired AHG, or delayed centrifugation (allowing bound IgG to elute off) all produce negative Check Cells.",
            },
            {
              label: "Daily QC reveals the IgG Check Cells themselves lost reactivity or were improperly stored",
              nextId: "t1-term-qc",
              isBestPractice: true,
              feedback:
                "Sharp QA instinct — always verify Check Cell potency against fresh AHG as part of reagent QC.",
            },
          ],
        },
        "t1-term-wash": {
          id: "t1-term-wash",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Resolved: Incomplete Washing Neutralized AHG → Full Test Repeat",
          outcomeAction:
            "Discard the invalid tube, inspect/calibrate the automated cell washer (or switch to validated manual 3–4× saline washes with complete button resuspension and dry blotting), and repeat the ENTIRE IAT from Step 1. Confirm ≥2+ IgG Check Cell agglutination on every negative tube before releasing the result.",
          canadaRule:
            "CSA Z902 / CSTM & CAMLPR QA-4: Every negative manual tube anti-IgG test MUST be validated with IgG-sensitized Check Cells (≥2+). Document cell-washer corrective action in the equipment maintenance log.",
        },
        "t1-term-reagent": {
          id: "t1-term-reagent",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Resolved: Omitted, Inactive, or Delayed AHG → Quarantine Lot & Repeat",
          outcomeAction:
            "Check AHG expiration date, storage temperature (2–8°C), and visual clarity (no turbidity/precipitate). If reagent potency is suspect, quarantine the vial, test a validated replacement lot (lot-to-lot QC), spin immediately after adding AHG to prevent antibody elution, and repeat the entire test from scratch.",
          canadaRule:
            "CAMLPR QA-3, QA-4 & QA-6: Never release patient results if reagent potency is unverified. Log reagent lot changes, expiry dates, and non-conformances in the LIS/QC logbook.",
        },
        "t1-term-qc": {
          id: "t1-term-qc",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Resolved: Check Cell Reagent Failure → Replace Lot, Run QC & Repeat",
          outcomeAction:
            "Quarantine the failed Check Cell vial, open a new validated vial (perform lot-to-lot QC against known active anti-IgG to confirm ≥2+ reactivity), verify if any prior patient tubes on the same shift were affected, and repeat the patient IAT from scratch.",
          canadaRule:
            "CAMLPR QA-2 & QA-6: If a defective reagent affected previously reported results, notify the supervisor/clinician immediately and issue formal amended LIS reports.",
        },
      },
    },
    {
      id: "tm1-tree-2",
      title: "Pre-Transfusion Specimen Acceptance & DAT vs. IAT Selection Tree",
      subtitle:
        "Apply Canadian CSA Z902 zero-tolerance labeling, 96-hour specimen validity, hemolysis checks, and DAT vs. IAT bench selection.",
      dacumCodes: ["SC-2", "SC-3", "SC-4", "SC-9", "PT-7", "PT-8"],
      startNodeId: "t2-n1",
      nodes: {
        "t2-n1": {
          id: "t2-n1",
          prompt:
            "A pink-top EDTA specimen arrives at the Canadian hospital Blood Bank for Group & Screen. The tube label says 'Smith, John · PHN 9144-228-103' with NO collector initials or collection time, while the requisition says 'Smith, Jon · PHN 9144-228-103'. What is your mandatory FIRST action?",
          analogyHint:
            "International Airline Boarding Pass rule: a name typo or missing security stamp means ZERO boarding — never fix it with a pen at the gate!",
          options: [
            {
              label: "Apply Zero-Tolerance Policy: REJECT specimen immediately, log discrepancy in LIS, and order a fresh redraw",
              nextId: "t2-term-reject-label",
              isBestPractice: true,
              feedback:
                "100% Canadian CSA Z902 gold standard! Spelling mismatch + missing collector ID/time = automatic rejection.",
            },
            {
              label: "Phone the nursing unit and let the nurse come down to correct the spelling and sign the tube",
              nextId: "t2-n1-fix",
              isBestPractice: false,
              feedback:
                "CRITICAL SAFETY TRAP! Relabeling or altering a Blood Bank tube away from the bedside causes fatal Wrong Blood in Tube (WBIT) ABO transfusion reactions!",
            },
            {
              label: "Skip ahead: assume a properly verified redraw just arrived with matching 2 unique IDs + collector ID/date/time",
              nextId: "t2-n2",
              isBestPractice: true,
              feedback:
                "Great — with two matching unique identifiers and traceable collector ID/date/time confirmed, move to specimen integrity & 96-hour age checks.",
            },
          ],
        },
        "t2-n1-fix": {
          id: "t2-n1-fix",
          prompt:
            "Zero-Tolerance Safety Stop! Under CSA Z902 and CSTM standards, pre-transfusion Blood Bank tubes can NEVER be relabeled or edited after leaving the patient's bedside. Even one Wrong Blood in Tube (WBIT) error can trigger fatal ABO intravascular hemolysis. Choose the compliant Canadian action:",
          analogyHint:
            "When in doubt, throw it out and redraw at the bedside with active two-identifier verification!",
          options: [
            {
              label: "Reject the discrepant specimen immediately and document in the LIS",
              nextId: "t2-term-reject-label",
              isBestPractice: true,
              feedback:
                "Exactly right! Patient safety always overrides convenience.",
            },
            {
              label: "Receive the newly redrawn, perfectly labeled EDTA tube and inspect integrity & validity",
              nextId: "t2-n2",
              isBestPractice: true,
              feedback:
                "Proceeding with the compliant redraw to check visual integrity and the Canadian 96-hour clock!",
            },
          ],
        },
        "t2-n2": {
          id: "t2-n2",
          prompt:
            "The properly labeled EDTA specimen is centrifuged. Patient history shows they received 2 units of RBCs 10 days ago. Before running compatibility testing, what visual integrity and specimen-age criteria must this tube pass?",
          analogyHint:
            "Check two Canadian gates: (1) Could fake red plasma hide complement-mediated antibody hemolysis? (2) What is the CSA Z902 specimen expiry clock after recent transfusion?",
          options: [
            {
              label: "Tube is grossly hemolyzed OR was collected >96 hours ago (for routine pre-transfusion testing)",
              nextId: "t2-term-reject-integrity",
              isBestPractice: true,
              feedback:
                "Correct! Either gross hemolysis (masks in vitro antibody hemolysis) or exceeding 96 hours post-collection requires rejection and redraw.",
            },
            {
              label: "Plasma is clear/non-hemolyzed EDTA AND specimen is <96 hours old — ready to select DAT vs. IAT",
              nextId: "t2-n3",
              isBestPractice: true,
              feedback:
                "Passed all CSA Z902 pre-analytical gates! Now match the clinical question to DAT vs. IAT.",
            },
          ],
        },
        "t2-n3": {
          id: "t2-n3",
          prompt:
            "Specimen accepted! Now align the clinical request to the right antiglobulin assay and platform workflow. What clinical question are you answering?",
          analogyHint:
            "DAT = 'Already Wearing a Coat Inside the Body' (in vivo RBCs). IAT = 'Free-Floating Suspects in Plasma' (in vitro 37°C).",
          options: [
            {
              label: "Suspected IN VIVO RBC coating (acute/delayed HTR, newborn HDFN, AIHA, or drug-induced hemolysis)",
              nextId: "t2-term-dat",
              isBestPractice: true,
              feedback:
                "Direct Antiglobulin Test (DAT)! Test washed EDTA patient RBCs directly — NO 37°C incubation.",
            },
            {
              label: "Screen IN VITRO plasma for unexpected IgG alloantibodies via Gel Card (CAT) anti-IgG column",
              nextId: "t2-term-iat-gel",
              isBestPractice: true,
              feedback:
                "Gel CAT Indirect Antiglobulin Test (IAT) — modern Canadian high-sensitivity workflow!",
            },
            {
              label: "Screen IN VITRO plasma for unexpected IgG alloantibodies via Manual Tube LISS/PEG IAT",
              nextId: "t2-term-iat-tube",
              isBestPractice: true,
              feedback:
                "Manual Tube IAT — remember 37°C incubation, dry washing, monospecific anti-IgG, and mandatory Check Cells!",
            },
          ],
        },
        "t2-term-reject-label": {
          id: "t2-term-reject-label",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Zero-Tolerance Specimen Rejection Completed (CSA Z902 / SC-9)",
          outcomeAction:
            "Reject the mismatched/incomplete tube immediately, notify the care unit without delay, log the non-conformance in the LIS, and request a fresh redraw verified at the bedside with ≥2 matching unique patient identifiers, exact spelling, date/time, and traceable collector ID.",
          canadaRule:
            "CSA Z902 & CAMLPR SC-3 / SC-9 / SC-10: Pre-transfusion specimens are never relabeled after leaving the patient. Before issuing non-Group O RBCs, verify a second independent ABO/Rh determination (historical check-in-two).",
        },
        "t2-term-reject-integrity": {
          id: "t2-term-reject-integrity",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Specimen Rejected for Integrity / 96-Hour Expiry (CSA Z902 / SC-4)",
          outcomeAction:
            "Reject the grossly hemolyzed or >96-hour specimen, document the reason in the LIS (PT-10 / SC-9), and collect a fresh EDTA tube. Note the critical exception: if a suspected acute transfusion reaction is being investigated, NEVER reject a hemolyzed post-transfusion tube — visual hemolysis is a key Phase 1 diagnostic sign!",
          canadaRule:
            "2026 Canadian CSA Z902 / CSTM Update: Pre-transfusion specimens expire at 96 hours from collection when the patient has been transfused or pregnant within the past 3 months (or if history is uncertain), replacing older 72-hour US textbook rules.",
        },
        "t2-term-dat": {
          id: "t2-term-dat",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Execute DAT (Direct Antiglobulin Test) on EDTA RBCs",
          outcomeAction:
            "Wash patient EDTA RBCs 3–4× in saline, add polyspecific AHG (anti-IgG + anti-C3d), spin, and read immediately (NO 37°C incubation!). If positive, run monospecific anti-IgG and anti-C3d separately (and consider an Elution if IgG-positive). Add IgG Check Cells to any negative tube anti-IgG / polyspecific reaction.",
          canadaRule:
            "CAMLPR PT-7 & EI-3: EDTA whole blood is preferred over clotted serum for DAT because EDTA chelates Ca2+/Mg2+, preventing artifactual in vitro complement attachment during refrigerated storage.",
        },
        "t2-term-iat-gel": {
          id: "t2-term-iat-gel",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Execute Gel Column (CAT) IAT — Read Top-to-Bottom, No Check Cells",
          outcomeAction:
            "Inspect gel card for dried gel, bubbles, or damaged foil. Pipette 0.8% LISS-suspended reagent/donor RBCs + clear EDTA plasma (avoid fibrin strands!), incubate at 37°C, centrifuge, and grade 0 (bottom button) to 4+ (top band) or mixed-field (top band + bottom button). Do NOT add Check Cells to negative gel wells — daily platform QC validates card AHG potency.",
          canadaRule:
            "CAMLPR PT-3, PT-8 & EI-6: Always inspect commercial gel kits for expiry/integrity and ensure well-centrifuged EDTA plasma to avoid fibrin false positives.",
        },
        "t2-term-iat-tube": {
          id: "t2-term-iat-tube",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Execute Manual Tube IAT — Mandatory IgG Check Cells on All Negatives",
          outcomeAction:
            "Combine patient serum/plasma + 2–5% RBCs + potentiator (LISS 10–15 min at 37°C, OR PEG 15 min at 37°C — NEVER spin/read PEG at 37°C!). Wash 3–4× decanting completely dry, add monospecific anti-IgG, spin immediately, and grade. Add IgG Check Cells to EVERY negative tube and verify ≥2+ before reporting.",
          canadaRule:
            "CSTM / CSA Z902 & CAMLPR QA-4: Negative tube AHG results without ≥2+ IgG Check Cell agglutination are invalid and must never be reported.",
        },
      },
    },
  ],
  cheatSheet: [
    {
      category: "IgM vs. IgG Foundations",
      rule: "IgM = Pentamer (~30 nm) spanning the 20–25 nm RBC zeta potential directly at RT/IS; 1 molecule fixes C1q; does NOT cross placenta. IgG = Monomer (~14 nm) reacting at 37°C + AHG; crosses placenta (HDFN); needs 2 molecules for C1q (IgG3 > IgG1 > IgG2).",
      siValue: "IgM: 20–24°C / IS · IgG: 37°C + AHG",
      examTrap:
        "Don't assume all IgM antibodies are harmless! ABO IgM (anti-A/anti-B) activates full complement at 37°C causing fatal intravascular hemolysis, whereas most other cold IgM (Lea, Leb, P1, I, N) are clinically insignificant.",
    },
    {
      category: "DAT vs. IAT (Coombs)",
      rule: "DAT detects IN VIVO RBC sensitization (HDFN, HTR, AIHA, Drug-induced) using washed EDTA RBCs with NO 37°C incubation. IAT detects IN VITRO serum/plasma IgG (Ab Screen, Ab ID, AHG Crossmatch, Weak D, phenotyping) using 37°C incubation + monospecific anti-IgG.",
      siValue: "Wash 3–4× in 0.85–0.9% NaCl; EDTA preferred",
      examTrap:
        "Refrigerating a clotted serum tube for DAT allows cold autoantibodies to bind complement IN VITRO (false-positive C3d DAT). Always prefer EDTA whole blood because it chelates Ca2+/Mg2+!",
    },
    {
      category: "IgG Check Cells (Tube QC)",
      rule: "Group O Rh+ RBCs pre-coated with IgG anti-D added to EVERY negative manual tube anti-IgG test. Must produce ≥2+ agglutination. If 0 (negative) → test is INVALID and must be repeated entirely from scratch.",
      siValue: "1 drop of 1:4,000 serum neutralizes 2 drops AHG",
      examTrap:
        "#1 cause of negative Check Cells = incomplete washing leaving trace free serum IgG! Never add extra AHG to a failed tube and never add Check Cells to negative Gel (CAT) columns.",
    },
    {
      category: "Potentiators: LISS vs. PEG",
      rule: "LISS (~0.2% NaCl) reduces the Na+ ionic cloud around RBCs, cutting 37°C incubation to 10–15 min. PEG excludes water (steric exclusion) to concentrate weak IgG antibodies (Rh, Kidd, Duffy) right onto RBC membranes.",
      siValue: "LISS: 10–15 min @ 37°C · PEG: 15 min @ 37°C",
      examTrap:
        "NEVER centrifuge or read PEG tests at 37°C (causes nonspecific protein precipitation/clumping), and NEVER use polyspecific AHG with PEG — always wash straight after 37°C and use monospecific anti-IgG!",
    },
    {
      category: "Proteolytic Enzymes (Ficin/Papain)",
      rule: "Enzymes cleave sialic acid from RBC membranes, reducing zeta potential. They ENHANCE Rh, Kidd (Jka/Jkb), Lewis, I, and P1 — and DESTROY Duffy (Fya/Fyb) and MNS (M, N, S, ±s)!",
      siValue: "Mnemonic: Enzymes chop up Duffy's M&Ms",
      examTrap:
        "If an antibody reacts at AHG in LISS/Gel but vanishes completely (0) on enzyme-treated panel cells, immediately suspect anti-Fya, anti-Fyb, anti-M, anti-N, or anti-S (Kell is unaffected).",
    },
    {
      category: "Dosage, Prozone & Postzone",
      rule: "Dosage = stronger reaction on homozygous (double-dose) vs. heterozygous RBCs (Rh C/c/E/e [NOT D], Kidd, Duffy, MNS). Prozone = antibody excess → false negative (fix: DILUTE serum). Postzone = antigen excess → false negative (fix: increase serum:cell ratio).",
      siValue: "Standard tube RBC suspension: 2–5% (Gel: 0.8%)",
      examTrap:
        "Rh D does NOT show dosage because 'd' is an amorph (no antithetical antigen). Also distinguish Polyagglutination (patient RBCs clumped by all adult sera) vs. Panagglutination (patient serum clumps all RBCs).",
    },
    {
      category: "Gel (CAT) & Solid-Phase Grading",
      rule: "Gel CAT: 4+ solid band at top · 3+ upper half · 2+ throughout column · 1+ lower half · 0 compact bottom button · Mixed-field (mf) = top band + bottom button. Solid-Phase (SPRCA): diffuse monolayer = POSITIVE; tight central button = NEGATIVE.",
      siValue: "Gel: No manual washing & NO Check Cells needed",
      examTrap:
        "Fibrin strands or microclots in incompletely clotted serum trap RBCs at the top of the gel matrix, causing a false-positive 3+/4+ band! Use well-centrifuged EDTA plasma and inspect cards for dried gel or bubbles.",
    },
    {
      category: "Canadian 2026 CSA Z902 / CBS Rules",
      rule: "Zero-tolerance labeling (≥2 unique matching IDs + collector ID/date/time — NEVER relabel!). 96-hour pre-transfusion specimen validity if transfused/pregnant in past 3 months. Historical check-in-two ABO before non-O RBCs. CBS: 7-day pathogen-reduced platelets (no extra irradiation); CSA Z902 irradiated RBCs max 14d post-irradiation / 28d from collection.",
      siValue: "Validity: ≤96 h · PR Platelets: 7 d @ 20–24°C · Irrad RBC: ≤14 d / max 28 d",
      examTrap:
        "Harmening 6th Ed. (2012 US) cites 72-hour specimen validity, 5-day platelets, and 28-day post-irradiation RBCs — always choose the 2026 Canadian CSA Z902 / CBS numbers on the CAMLPR exam!",
      is2026Update: true,
    },
  ],
  questions: [
    {
      id: "tm1-q1",
      discipline: "transfusion",
      moduleId: "tm-1",
      dacumDomain: "PT",
      dacumCode: "PT-7",
      difficulty: "foundational",
      stem: "In saline tube testing at room temperature (immediate spin), anti-A readily produces macroscopic 4+ agglutination of Group A red blood cells, whereas IgG anti-D only sensitizes D-positive red cells without visible clumping. Which structural and biophysical property best explains this difference?",
      options: [
        "IgG anti-D binds exclusively at 4°C and cannot attach to RBC membranes at room temperature.",
        "IgM is a ~30 nm pentamer able to span the 20–25 nm RBC zeta potential repulsion gap directly, whereas IgG is a ~14 nm monomer too short to bridge adjacent negatively charged RBCs.",
        "IgM cleaves sialic acid from RBC membranes enzymatically, while IgG increases the negative surface charge.",
        "IgG has ten antigen-binding sites that cause steric hindrance, preventing lattice formation in saline.",
      ],
      correctIndex: 1,
      analogyRationale:
        "Picture RBCs as repelling negative magnets kept 20–25 nm apart by their sialic acid zeta potential moat. IgM is a Giant 5-Star Suspension Bridge (~30 nm wide, 10 binding sites) that spans the moat directly at room temperature. IgG is a Short-Armed Monomer (~14 nm wide, 2 sites) — it completes Stage 1 sensitization at 37°C but physically cannot reach across to a second RBC without an AHG handshake bridge!",
      distractorNotes: [
        "Option A is backwards: IgG reacts optimally at 37°C (warm), while cold IgM antibodies react at RT or 4°C.",
        "Option C confuses IgM with proteolytic enzymes (ficin/papain), which cleave sialic acid.",
        "Option D swaps antibody structures: IgM (pentamer) has 10 binding sites, while IgG (monomer) has only 2.",
      ],
      sourceCitation: "Harmening Modern Blood Banking 6th Ed. Ch. 3 (Antigen-Antibody Reactions); CAMLPR DACUM PT-7.",
    },
    {
      id: "tm1-q2",
      discipline: "transfusion",
      moduleId: "tm-1",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "foundational",
      stem: "A newborn with jaundice born to a Group O mother has a 3+ positive Direct Antiglobulin Test (DAT) using polyspecific AHG on an EDTA cord blood specimen. What does a positive DAT directly demonstrate, and why is EDTA preferred over a clotted serum tube?",
      options: [
        "In vitro sensitization of donor RBCs with patient serum; EDTA enhances complement binding.",
        "In vitro neutralization of AHG reagent; EDTA prevents fibrin formation at 37°C.",
        "In vivo sensitization of the patient's RBCs with IgG and/or complement; EDTA chelates Ca2+/Mg2+ to prevent artifactual in vitro complement attachment.",
        "In vivo binding of free plasma antigen to RBCs; EDTA prevents spontaneous IgM hemolysis.",
      ],
      correctIndex: 2,
      analogyRationale:
        "Remember D = Direct = Done INSIDE the body! The DAT asks whether the baby's RBCs are 'already wearing a maternal IgG coat' put on in vivo. We draw EDTA because EDTA chelates calcium and magnesium, shutting down the complement cascade in the test tube so refrigerated cold autoantibodies cannot attach fake C3d in vitro!",
      distractorNotes: [
        "Option A describes an IAT (in vitro sensitization) and reverses EDTA's effect on complement.",
        "Option B confuses DAT with AHG neutralization/fibrin artifacts in gel.",
        "Option D is a classic recall distractor (Transfusion 100 Q18): RBCs are sensitized by antibody/complement, not by free antigen.",
      ],
      sourceCitation: "Transfusion 100 Recall Q18; Harmening 6th Ed. Ch. 4 (Antiglobulin Test); CAMLPR DACUM EI-1.",
    },
    {
      id: "tm1-q3",
      discipline: "transfusion",
      moduleId: "tm-1",
      dacumDomain: "QA",
      dacumCode: "QA-4",
      difficulty: "case",
      stem: "During a manual tube LISS-IAT antibody screen, Screening Cells I and II both read 0 at the AHG phase. The MLT adds 1 drop of IgG-sensitized Coombs Check Cells to each tube, centrifuges, and observes 0 (smooth unagglutinated button) in both tubes. What is the most likely cause and required action?",
      options: [
        "Incomplete RBC washing left residual unbound serum IgG that neutralized the AHG reagent; declare the test INVALID and repeat the entire IAT from scratch.",
        "The patient has a true negative antibody screen; report 'Negative' because neither the AHG phase nor the Check Cells agglutinated.",
        "The patient has a cold IgM autoantibody blocking the Check Cells; warm the tubes to 37°C for 10 minutes and re-read.",
        "Add 2 additional drops of fresh anti-IgG directly to the same tubes, re-centrifuge, and report negative if Check Cells now clump.",
      ],
      correctIndex: 0,
      analogyRationale:
        "Airport Security Gate Check-In! You fed known IgG-coated metal keys (Check Cells) through the tube and got zero beep (0 clumps). The #1 bench culprit is incomplete washing: just 1 drop of a 1:4,000 dilution of human serum neutralizes 2 drops of AHG! Because active AHG was never proven, the test is INVALID — discard the tubes, verify thorough 3–4× dry washing, and repeat the entire test from Step 1.",
      distractorNotes: [
        "Option B is a critical patient safety error: releasing an unvalidated negative tube IAT can miss a fatal anti-K or anti-Jka.",
        "Option C is wrong: cold autoantibodies cause false positives or spontaneous clumping, not negative Check Cells.",
        "Option D violates SOP/IFU: adding extra AHG to a tube already containing Check Cells will clump the Check Cells without proving the patient cells were ever properly tested.",
      ],
      sourceCitation: "Harmening 6th Ed. Ch. 4 (Sources of Error in AHG); CSTM Standards; CAMLPR DACUM QA-4.",
    },
    {
      id: "tm1-q4",
      discipline: "transfusion",
      moduleId: "tm-1",
      dacumDomain: "SC",
      dacumCode: "SC-3",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "Under Canadian CSA Z902 & CSTM standards, pre-transfusion Blood Bank specimens carry a strict ZERO-TOLERANCE rejection policy for any identifier mismatch or missing collector traceability — relabeling away from the bedside is prohibited.",
      stem: "An EDTA tube labeled 'Kaur, Harpreet · PHN 8821-409-312' arrives at a Canadian hospital Blood Bank for a pre-operative Type & Screen. The accompanying requisition reads 'Kaur, Harprit · PHN 8821-409-312', and the tube lacks the phlebotomist's initials and collection time. Under CSA Z902 / CSTM standards, what is the ONLY acceptable action?",
      options: [
        "Proceed with ABO/Rh typing only while calling the unit to confirm the spelling before crossmatching.",
        "Ask the collecting nurse to come to the Blood Bank to correct the surname spelling and initial the tube label.",
        "Accept the specimen because the unique Personal Health Number (PHN) matches identically on both the tube and requisition.",
        "Reject the specimen immediately, document the discrepancy in the LIS, notify the clinical team, and require a fresh bedside-verified redraw.",
      ],
      correctIndex: 3,
      analogyRationale:
        "International Airline Boarding Pass rule! In Transfusion Medicine, there is ZERO tolerance for name spelling discrepancies or missing collector traceability. Allowing a tube to be 'fixed' or relabeled after leaving the patient's bedside is a leading root cause of fatal Wrong Blood in Tube (WBIT) ABO transfusion reactions. Reject, document in LIS, notify, and redraw!",
      distractorNotes: [
        "Option A violates CSA Z902: never perform or report pre-transfusion testing on an unverified/discrepant specimen.",
        "Option B is a classic exam trap: Blood Bank tubes must NEVER be relabeled or amended away from the bedside.",
        "Option C is insufficient: both unique patient identifiers (including exact spelling of full name) PLUS collector ID and date/time must match completely.",
      ],
      sourceCitation: "CSA Z902 Blood and Blood Components; CSTM Standards; CAMLPR Transfusion DACUM SC-3, SC-9, SC-10.",
    },
    {
      id: "tm1-q5",
      discipline: "transfusion",
      moduleId: "tm-1",
      dacumDomain: "SC",
      dacumCode: "SC-2",
      difficulty: "applied",
      is2026Update: true,
      canadaUpdateNote:
        "2026 Canadian CSA Z902 / CSTM standard sets pre-transfusion specimen validity at 96 hours (vs. 72 hours / 3 days in Harmening 6th Ed. 2012 US AABB) for patients transfused or pregnant within the past 3 months.",
      stem: "A surgical patient received 2 units of packed RBCs 18 days ago. Today the physician orders 2 more units of crossmatched RBCs. The patient's last valid Group & Screen EDTA specimen in the Blood Bank was collected 104 hours ago. According to Canadian CSA Z902 / CSTM standards, how should the MLT proceed?",
      options: [
        "Use the existing specimen because it is within the 7-day pre-surgical window.",
        "Reject the 104-hour specimen as expired and request a fresh EDTA redraw, because validity is capped at 96 hours when transfused or pregnant within the past 3 months.",
        "Use the specimen for an immediate-spin crossmatch only and skip the antibody screen.",
        "Extend validity to 120 hours because the previous antibody screen was negative.",
      ],
      correctIndex: 1,
      analogyRationale:
        "Think of the 96-hour Canadian clock as an immune radar refresh! Because this patient received donor RBCs within the past 3 months, a rapid anamnestic alloantibody (like sneaky anti-Jka!) can surge from undetectable to clinically lethal within days. Under CSA Z902 / CSTM, the sample expired at 96 hours — at 104 hours, you MUST collect a fresh EDTA specimen before crossmatching!",
      distractorNotes: [
        "Option A applies only to select non-transfused, non-pregnant pre-op clinic patients under specific medical director policies — never within 3 months of transfusion.",
        "Option C is dangerous: an immediate-spin crossmatch misses warm IgG alloantibodies formed after the transfusion 18 days ago.",
        "Option D violates CSA Z902: a prior negative screen does NOT protect against newly emerging antibodies.",
      ],
      sourceCitation: "CSA Z902; CSTM Standards for Hospital Transfusion Services; CAMLPR DACUM SC-2, SC-4.",
    },
    {
      id: "tm1-q6",
      discipline: "transfusion",
      moduleId: "tm-1",
      dacumDomain: "PT",
      dacumCode: "PT-3",
      difficulty: "applied",
      stem: "An MLT sets up a tube antibody identification panel using Polyethylene Glycol (PEG) as the enhancement medium to detect a suspected weak anti-Jka. Which technical protocol MUST be followed when using PEG?",
      options: [
        "Centrifuge and read at Immediate Spin, 37°C, and polyspecific AHG to maximize complement detection.",
        "Incubate at 37°C for 60 minutes, read macroscopically at 37°C, and skip washing before adding AHG.",
        "Incubate at 37°C without centrifuging or reading at the 37°C phase, wash 3–4× thoroughly, and use monospecific anti-IgG (not polyspecific AHG).",
        "Use a 10% RBC suspension in serum to overcome water exclusion and prevent prozone.",
      ],
      correctIndex: 2,
      analogyRationale:
        "PEG acts like a thirsty super-sponge that removes water around RBCs (steric exclusion) to concentrate weak IgG antibodies right onto the membrane. Because PEG precipitates plasma proteins if spun at 37°C — and causes false-positive C3d/nonspecific clumping with polyspecific AHG — the two ironclad PEG rules are: (1) NEVER spin or read at 37°C, and (2) ALWAYS wash and use monospecific anti-IgG!",
      distractorNotes: [
        "Option A triggers massive false-positive nonspecific clumping from reading at 37°C and using polyspecific AHG.",
        "Option B skips washing (free IgG neutralizes AHG!) and reads at 37°C (false positives).",
        "Option D uses a far too heavy RBC suspension (standard is 2–5%), causing postzone weak/false-negative reactions.",
      ],
      sourceCitation: "Harmening Modern Blood Banking 6th Ed. Ch. 4 (Potentiators — PEG); CAMLPR DACUM PT-3.",
    },
    {
      id: "tm1-q7",
      discipline: "transfusion",
      moduleId: "tm-1",
      dacumDomain: "EI",
      dacumCode: "EI-4",
      difficulty: "case",
      stem: "A patient's plasma reacts 2+ at the AHG phase with four panel cells using LISS tube methodology. When the same panel cells are pre-treated with the proteolytic enzyme ficin, all four previously reactive cells drop completely to 0 (non-reactive). Which antibody specificity is most consistent with this reactivity pattern?",
      options: [
        "Anti-Fya (Duffy system)",
        "Anti-E (Rh system)",
        "Anti-Jka (Kidd system)",
        "Anti-K (Kell system)",
      ],
      correctIndex: 0,
      analogyRationale:
        "Picture ficin and papain as a Chef's Knife slicing sialic acid right off the red cell membrane: it ENHANCES Rh and Kidd antibodies, leaves Kell unchanged, and completely CHOPS UP Duffy's M&Ms — destroying Fya, Fyb, M, N, and S! Watching a 2+ LISS-AHG reaction vanish to 0 after ficin treatment is the textbook fingerprint of anti-Fya!",
      distractorNotes: [
        "Option B (Anti-E, Rh system) is strongly ENHANCED by ficin/papain enzymes, not destroyed.",
        "Option C (Anti-Jka, Kidd system) is ENHANCED by proteolytic enzymes.",
        "Option D (Anti-K, Kell system) is generally unaffected by standard ficin/papain treatment (note: Kell antigens are destroyed by sulfhydryl reagents like DTT/2-ME/AET, not ficin!).",
      ],
      sourceCitation: "Harmening 6th Ed. Ch. 4 & 8 (Proteolytic Enzymes); CAMLPR DACUM EI-4.",
    },
    {
      id: "tm1-q8",
      discipline: "transfusion",
      moduleId: "tm-1",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "applied",
      stem: "On an antibody identification panel, a patient's plasma reacts 3+ at AHG with reagent cells phenotyping as Jk(a+b-) and only weak+ (w+) with cells phenotyping as Jk(a+b+). Which genetic phenomenon explains this difference in reaction strength?",
      options: [
        "Prozone phenomenon caused by antibody excess on heterozygous cells.",
        "Polyagglutination caused by bacterial alteration of Jka cryptantigens.",
        "Recessive amorphic suppression of the Jka allele by Jkb.",
        "Dosage effect: stronger reactivity with homozygous (double-dose) RBCs than heterozygous (single-dose) RBCs.",
      ],
      correctIndex: 3,
      analogyRationale:
        "Double-Scoop vs. Single-Scoop Ice Cream! Because Jka and Jkb are codominant alleles, Jk(a+b-) cells are homozygous (two copies of JK*A → double dose of Jka antigen → loud 3+ reaction), while Jk(a+b+) cells are heterozygous (one copy of JK*A → single dose → faint w+ reaction). Always check homozygous cells when ruling out Kidd, Rh (C/c/E/e), Duffy, and MNS antibodies!",
      distractorNotes: [
        "Option A (prozone) happens when antibody excess weakens reactions at high antibody concentrations, not selectively on heterozygous cells.",
        "Option B (polyagglutination) is agglutination of patient RBCs by virtually all normal adult sera.",
        "Option C is wrong: Jka and Jkb are codominant, not recessive.",
      ],
      sourceCitation: "Harmening 6th Ed. Ch. 2 (Blood Group Genetics); Transfusion 100 Recall Q15; CAMLPR DACUM EI-1.",
    },
    {
      id: "tm1-q9",
      discipline: "transfusion",
      moduleId: "tm-1",
      dacumDomain: "PT",
      dacumCode: "PT-8",
      difficulty: "case",
      stem: "An automated Column Agglutination Technology (Gel Card) anti-IgG DAT on a patient who received 3 units of packed RBCs five days ago shows a crisp solid band of red cells trapped at the very top of the gel column AND a distinct compact pellet of unagglutinated cells sitting at the very bottom. How should the MLT grade this reaction and interpret it?",
      options: [
        "Grade 2+ — uniform dispersion of weak agglutinates throughout the gel column.",
        "Mixed-field (mf) — two distinct RBC populations, consistent with circulating antibody-coated donor RBCs alongside the patient's own uncoated RBCs.",
        "Grade 4+ — complete agglutination of all red blood cells at the top of the column.",
        "Grade 0 (Negative) — cells at the bottom always override cells trapped at the top.",
      ],
      correctIndex: 1,
      analogyRationale:
        "Kitchen Strainer analogy! In a Gel Card, big clumps stay locked at the top of the sieve while free uncoated RBCs pass cleanly down to the bottom button. Seeing BOTH a sharp band at the top AND a button at the bottom is the unmistakable signature of Mixed-Field (mf) reactivity — classic when a patient mounts an alloantibody coating recently transfused donor RBCs (delayed hemolytic transfusion reaction) while their own RBCs remain uncoated!",
      distractorNotes: [
        "Option A (2+) shows scattered agglutinates throughout the entire length of the gel column without a sharp dual top-and-bottom split.",
        "Option C (4+) has ALL cells locked in a solid band at the top with ZERO button at the bottom.",
        "Option D is dangerously wrong: ignoring the agglutinated top band would miss a delayed hemolytic transfusion reaction!",
      ],
      sourceCitation: "Harmening 6th Ed. Ch. 4 (Column Agglutination Technology); CAMLPR DACUM PT-8, EI-3.",
    },
    {
      id: "tm1-q10",
      discipline: "transfusion",
      moduleId: "tm-1",
      dacumDomain: "PT",
      dacumCode: "PT-3",
      difficulty: "applied",
      stem: "A technologist returning to Blood Bank after 15 years asks why IgG-sensitized Coombs Check Cells are NOT added to negative anti-IgG Gel Card (CAT) columns, and how a positive reaction looks on a Solid-Phase Red Cell Adherence (SPRCA) microplate. Which statement is correct?",
      options: [
        "Gel cards use IgM anti-human globulin instead of IgG; SPRCA positive shows a compact central button.",
        "Gel cards contain built-in Check Cells at the bottom of every well; SPRCA positive shows a red top band.",
        "In Gel CAT, density separation keeps unbound plasma in the upper incubation chamber so it never neutralizes gel anti-IgG (daily QC validates cards); in SPRCA, a positive reaction forms a diffuse red monolayer across the well.",
        "Check Cells actually MUST be pipetted into every negative gel column before centrifugation; SPRCA negative shows a diffuse monolayer.",
      ],
      correctIndex: 2,
      analogyRationale:
        "Two awesome visual anchors! First, in Gel CAT (Kitchen Strainer), low-density patient plasma floats above the gel barrier while denser RBCs centrifuge down into the anti-IgG matrix — so free plasma IgG never neutralizes the AHG and no Check Cells are needed (daily QC validates the cards instead!). Second, in Solid-Phase (Velcro Carpet), positive indicator cells adhere everywhere in a diffuse red monolayer, while negative cells roll into a tight central button!",
      distractorNotes: [
        "Option A is false on both counts: gel AHG uses anti-IgG, and a compact central button in SPRCA is NEGATIVE.",
        "Option B is false: gel microtubes do not contain pre-loaded Check Cells.",
        "Option D reverses both platform rules — never pipette Check Cells into negative gel microtubes, and a diffuse monolayer in SPRCA is POSITIVE.",
      ],
      sourceCitation: "Harmening 6th Ed. Ch. 4 (Gel & Solid-Phase Technology); CAMLPR DACUM PT-3, EI-6.",
    },
    {
      id: "tm1-q11",
      discipline: "transfusion",
      moduleId: "tm-1",
      dacumDomain: "EI",
      dacumCode: "EI-2",
      difficulty: "applied",
      stem: "A patient with a known high-titer antibody yields an unexpectedly weak/negative tube reaction when tested with undiluted serum, but produces strong 4+ agglutination when the serum is diluted 1:16 in saline and retested. What serologic phenomenon occurred and what is its standard bench remedy?",
      options: [
        "Prozone phenomenon (antibody excess preventing cross-linking); resolved by diluting the serum/plasma.",
        "Postzone phenomenon (antigen excess); resolved by adding more reagent red blood cells.",
        "Zeta potential collapse; resolved by adding 22% bovine albumin.",
        "Rouleaux artifact; resolved by washing the red cells three times in cold saline.",
      ],
      correctIndex: 0,
      analogyRationale:
        "Packed Subway Car = Prozone! When there is extreme antibody excess, separate antibodies hog every single antigen site on the RBCs so no single antibody can stretch across to link two cells — producing a paradoxical false negative! Diluting the serum restores the Zone of Equivalence so lattice clumps snap into a booming 4+!",
      distractorNotes: [
        "Option B (postzone) is antigen excess (too many RBCs / too little antibody) and is fixed by increasing serum-to-cell ratio, not by adding even more RBCs.",
        "Option C is wrong: reducing zeta potential enhances agglutination rather than causing prozone.",
        "Option D (rouleaux) causes false-positive 'coin-stack' pseudoagglutination (fixed by saline replacement), not a false negative cured by serum dilution.",
      ],
      sourceCitation: "Harmening 6th Ed. Ch. 3 (Zone of Equivalence / Prozone); CAMLPR DACUM EI-2.",
    },
    {
      id: "tm1-q12",
      discipline: "transfusion",
      moduleId: "tm-1",
      dacumDomain: "PT",
      dacumCode: "PT-7",
      difficulty: "foundational",
      stem: "Match the specialized immunohematology concept correctly: which procedure is specifically used to dissociate IgG antibodies from sensitized red blood cells so they can be identified, and what term describes a patient's own RBCs being agglutinated by virtually all normal adult sera regardless of ABO type?",
      options: [
        "Adsorption; Panagglutination",
        "Neutralization; Rouleaux",
        "Autoabsorption; Cold agglutination",
        "Elution; Polyagglutination",
      ],
      correctIndex: 3,
      analogyRationale:
        "Dry-Cleaner vs. Sponge! Elution strips (dissociates) IgG antibodies off sensitized RBCs (e.g., acid or heat elution after a positive DAT) so you can identify them in the eluate, whereas Adsorption uses RBCs like a sponge to soak autoantibodies out of patient serum. And Polyagglutination (Transfusion 100 Recall Q8!) is when a patient's OWN red cells are clumped by all normal adult sera (exposed T/Tn cryptantigens), whereas Panagglutination means patient serum clumps all reagent cells!",
      distractorNotes: [
        "Option A swaps both definitions: adsorption removes autoantibody from serum, and panagglutination refers to serum clumping all tested RBCs.",
        "Option B describes soluble substance neutralization (e.g., Lewis/P1) and plasma protein coin-stacking.",
        "Option C confuses autoadsorption with antibody dissociation from RBCs.",
      ],
      sourceCitation: "Transfusion 100 Recalls Q8, Q9, Q27; Harmening 6th Ed. Ch. 4 & 16; CAMLPR DACUM PT-7, EI-1.",
    },
    {
      id: "tm1-q13",
      discipline: "transfusion",
      moduleId: "tm-1",
      dacumDomain: "RC",
      dacumCode: "QA-2",
      difficulty: "case",
      stem: "During a routine shift review, an MLT discovers that a manual tube IAT antibody screen reported 'Negative' two hours earlier had no documented IgG Check Cell verification because the tube was accidentally discarded prior to adding Check Cells. What is the mandatory Canadian reporting and communication protocol?",
      options: [
        "Quietly re-run the leftover tube and update the result only if the repeat test turns positive.",
        "Immediately contact the ordering clinician/care team to place a transfusion hold, issue a formal amended report in the LIS recording the person notified plus date and time, and repeat testing with full Check Cell QC.",
        "Document a minor note in the bench logbook only, since modern reagents rarely fail.",
        "Delete the original negative report from the LIS audit trail and enter a fresh test order.",
      ],
      correctIndex: 1,
      analogyRationale:
        "Transparency protects patients! Under CAMLPR QA-2 and Canadian Reporting & Communication standards, an unvalidated negative tube IAT is a critical quality deficiency — blood might already be headed to the bedside! You immediately notify the clinical team, issue a traceable amended LIS report documenting WHO was informed plus the exact DATE and TIME, and repeat the assay properly from scratch.",
      distractorNotes: [
        "Option A risks issuing blood based on an unvalidated report during the repeat window and hides a non-conformance.",
        "Option C fails to alert clinicians or correct the medical record.",
        "Option D violates legal/CSA Z902 audit-trail integrity: never delete or erase original laboratory records — always issue an amended report!",
      ],
      sourceCitation: "CAMLPR Transfusion DACUM (Feb 2025) QA-2, QA-8, QA-9; CSA Z902 Document Control.",
    },
    {
      id: "tm1-q14",
      discipline: "transfusion",
      moduleId: "tm-1",
      dacumDomain: "QA",
      dacumCode: "QA-6",
      difficulty: "applied",
      stem: "A hospital Blood Bank receives a shipment containing a brand-new LOT NUMBER of monospecific anti-IgG reagent. Before placing this new lot into routine clinical testing, where should the MLT verify exact reagent limitations, and what quality procedure is required under CAMLPR QA standards?",
      options: [
        "Consult the lab safety manual and perform visual inspection only because the manufacturer already tested the lot.",
        "Consult the product catalog and run shipment validation using only a negative control.",
        "Consult the manufacturer's product insert (IFU) for reagent limitations and perform lot-to-lot validation verifying potency and specificity against positive and negative controls, documenting lot and expiry dates.",
        "Place the new lot immediately at the front of the refrigerator so the newest reagent is used first.",
      ],
      correctIndex: 2,
      analogyRationale:
        "Every reagent bottle comes with its own 'user manual' — the manufacturer's Product Insert (IFU), which lists exact incubation times, cell ratios, and reagent limitations (Transfusion 100 Q21!). Under CAMLPR QA-6 and QA-7, a brand-new LOT NUMBER always requires formal lot-to-lot validation (positive + negative specificity controls), full lot/expiry logging, and First-In-First-Out (FIFO) stock rotation!",
      distractorNotes: [
        "Option A is wrong: manufacturer QC never replaces onsite lot-to-lot validation, and reagent limitations live in the product insert, not the safety manual.",
        "Option B confuses shipment validation (same lot number) with lot-to-lot validation (new lot number) and omits positive controls.",
        "Option D violates QA-7 FIFO inventory rules — oldest non-expired stock closest to expiry is used first!",
      ],
      sourceCitation: "Transfusion 100 Recall Q21; CAMLPR Transfusion DACUM (Feb 2025) QA-3, QA-6, QA-7, PT-2.",
    },
    {
      id: "tm1-q15",
      discipline: "transfusion",
      moduleId: "tm-1",
      dacumDomain: "SF",
      dacumCode: "PT-9",
      difficulty: "applied",
      is2026Update: true,
      canadaUpdateNote:
        "2026 Canadian Blood Services (CBS) / CSA Z902 component safety standards patch Harmening 6th Ed. (2012 US): CBS pathogen-reduced platelets have a 7-day shelf life (no extra irradiation needed), and CSA Z902 irradiated RBCs expire 14 days post-irradiation OR 28 days from collection (whichever comes first).",
      stem: "An MLT preparing for the 2026 CAMLPR exam is reviewing Canadian Blood Services (CBS) and CSA Z902 component safety standards versus an older 2012 US textbook. Which statement accurately reflects current 2026 Canadian standards for pathogen-reduced platelets and irradiated RBCs?",
      options: [
        "CBS pathogen-reduced platelets have a 7-day shelf life (20–24°C, continuous agitation) and do not require gamma irradiation; CSA Z902 irradiated RBCs expire 14 days post-irradiation or 28 days from collection, whichever comes first.",
        "CBS pathogen-reduced platelets expire in 5 days at 1–6°C and still require gamma irradiation for immunocompromised recipients.",
        "Under CSA Z902, RBCs irradiated on day 25 of storage may be safely kept for 28 additional days post-irradiation (up to day 53).",
        "Grossly hemolyzed pre-transfusion EDTA specimens are preferred for Gel CAT crossmatching because free hemoglobin enhances anti-IgG binding.",
      ],
      correctIndex: 0,
      analogyRationale:
        "Two giant 2026 Canadian safety wins! First, CBS INTERCEPT pathogen reduction (amotosalen + UVA) neutralizes bacteria AND donor T-lymphocytes — extending platelet shelf life to 7 days (vs. 5 days in Harmening 2012) while making extra gamma irradiation unnecessary! Second, irradiation damages RBC membranes and leaks potassium, so CSA Z902 enforces a strict double ceiling: 14 days post-irradiation OR 28 days max from collection, whichever arrives first!",
      distractorNotes: [
        "Option B gets temperature (platelets are stored at 20–24°C, never 1–6°C!), shelf life (7 days, not 5), and irradiation requirement wrong.",
        "Option C mixes in the older US AABB 28-day post-irradiation rule AND exceeds the 42-day / 28-day Canadian cap — an RBC unit irradiated on day 25 expires on day 28 from collection!",
        "Option D is completely backwards: grossly hemolyzed pre-transfusion tubes MUST be rejected because they mask complement-mediated antibody hemolysis.",
      ],
      sourceCitation:
        "Canadian Blood Services Circular of Information (2025–2026); CSA Z902; NAC Irradiation Guidelines; Transfusion 100 Recall Q2; CAMLPR DACUM PT-9, PT-10.",
    },
  ],
  sources: [
    "CAMLPR Transfusion Medicine DACUM Competency Profile (Feb 2025): SC-1 to SC-10, PT-1 to PT-10, EI-1 to EI-6, QA-1 to QA-9",
    "Harmening D.M., Modern Blood Banking & Transfusion Practices, 6th Ed. (2012) — Ch. 1–4",
    "CSA Z902: Blood and Blood Components & CSTM Standards for Hospital Transfusion Services (2026 Canadian Standard)",
    "Canadian Blood Services (CBS) Clinical Guide to Transfusion & Circular of Information (2025–2026)",
    "OCR-Verified Transfusion 100 Exam Recalls (Q2, Q8, Q9, Q12, Q15, Q18, Q21, Q22, Q27)",
  ],
};
