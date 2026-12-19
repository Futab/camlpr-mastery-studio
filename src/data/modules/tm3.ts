import type { StudyModule } from "@/types/portal";

export const TM3_MODULE: StudyModule = {
  id: "tm-3",
  code: "TM-3",
  discipline: "transfusion",
  order: 3,
  title: "Rh Blood Group System — Genetics, Weak/Partial D, HDFN & Canadian RhIG Math",
  subtitle:
    "RHD/RHCE genetics and Fisher-Race/Wiener nomenclature, immunogenicity hierarchy, Weak D (2026 RHD genotyping) vs. Partial D, Rhnull stomatocytosis, HDFN pathophysiology, Rosette/Kleihauer-Betke, and Canadian 300 µg RhIG dosing.",
  status: "ready",
  releasePhase: 3,
  estimatedMinutes: 95,
  dacumDomains: ["PT", "EI", "RC"],
  dacumSummary:
    "PT-1, PT-3, PT-6, PT-7, PT-9 · EI-1, EI-2, EI-4, EI-5, EI-6 · RC-1, RC-3, RC-5 (Feb 2025 CAMLPR Transfusion DACUM)",
  audioUrl: "/audio/tm-3.mp3",
  audioDurationSec: 1380,
  podcastChapters: [
    {
      index: 0,
      title: "Twin Badge Factories: RHD/RHCE Genetics, Fisher-Race vs. Wiener, Rhnull & LW",
      startSec: 0,
      analogyId: "tm3-a1",
      summary:
        "Chromosome 1 RHD and RHCE genes, why no d antigen exists, Fisher-Race to Wiener decoding tricks, Rhnull stomatocytosis (RHAG regulator vs. amorph), and the DTT-sensitive LW link.",
    },
    {
      index: 1,
      title: "Loudest Alarm Hierarchy (D > c > E > C > e), Warm IgG Traits & DAT+ Weak D Trap",
      startSec: 260,
      analogyId: "tm3-a3",
      treeId: "tm3-tree-1",
      summary:
        "Rh immunogenicity ranking, IgG1/IgG3 37°C + AHG behavior, Ficin/Papain enzyme enhancement, dosage on C/c/E/e, and invalidating false-positive Weak D when the Rh control or DAT is positive.",
    },
    {
      index: 2,
      title: "Dimmer Switch vs. Missing Piece: Weak D (2026 RHD Genotyping) vs. Partial D",
      startSec: 560,
      analogyId: "tm3-a2",
      treeId: "tm3-tree-1",
      summary:
        "Quantitative Weak D (genetic and C-in-trans position effect) vs. qualitative Partial D (Category DVI), donor RhD-positive labeling, and 2026 Canadian SOGC/NAC RHD genotyping for Weak D Types 1, 2, and 3.",
    },
    {
      index: 3,
      title: "Stealth Mop-Up Squad: Rh-HDFN vs. ABO-HDFN, Rosette, Kleihauer-Betke & Flow Anti-HbF",
      startSec: 860,
      analogyId: "tm3-a3",
      treeId: "tm3-tree-2",
      summary:
        "Placental IgG hemolysis and kernicterus, ABO-HDFN vs. Rh-HDFN side-by-side, Rosette test Weak D pitfalls, Kleihauer-Betke acid elution vs. 2026 Canadian flow cytometry anti-HbF.",
    },
    {
      index: 4,
      title: "Canadian 300 µg RhIG Math, Exact Rounding Rules & 5-Question Rapid-Fire Drill",
      startSec: 1140,
      analogyId: "tm3-a2",
      treeId: "tm3-tree-2",
      summary:
        "Routine 28-week and 72-hour postpartum 300 µg (1500 IU) RhIG, active vs. passive anti-D, CBS O-negative conservation, step-by-step rounding drills, and a 5-question oral rapid-fire quiz.",
    },
  ],
  podcastTranscript: [
    // CHAPTER 0: Twin Security-Badge Factories — Genetics, Nomenclature, Rhnull & LW (Turns 1-12)
    {
      id: "tm3-t1",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Welcome to Transfusion Medicine Module Three! Today we conquer the R h blood group system: chromosome one genetics, Fisher-Race versus Wiener decoding, Weak D genotyping, hemolytic disease of the fetus and newborn, and Canadian R h I G math!",
    },
    {
      id: "tm3-t2",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Dr. Maya, R h always felt like alphabet soup to me, from big R one and little r prime to Weak D versus Partial D and R h I G rounding! Give me a sticky mental picture for R h genetics.",
    },
    {
      id: "tm3-t3",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Picture Twin Security-Badge Factories sitting side by side on chromosome one! Unlike A B O sugars, R h antigens are pure, non-glycosylated multipass proteins woven twelve times through the red cell membrane. Factory One is the R H D gene making only big D. Factory Two is the R H C E gene making big C or little c together with big E or little e on one companion protein!",
    },
    {
      id: "tm3-t4",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Twin factories on chromosome one: R H D makes big D, and R H C E makes C or c plus E or e! So wait, what factory makes the little d antigen?",
    },
    {
      id: "tm3-t5",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Classic board trap! There is ZERO little d gene and ZERO little d antigen! Little d simply marks the absence of R H D! In roughly fifteen percent of White Canadians who are R h D negative, R H D is completely deleted. In African ancestry, about five to eight percent are D negative, often from a silent R H D pseudogene or hybrid, and only one percent of East Asians are D negative.",
    },
    {
      id: "tm3-t6",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Zero little d antigen, just an empty lot where R H D should stand! Now give me a two-second trick to translate Fisher-Race into Wiener notation!",
    },
    {
      id: "tm3-t7",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Four tiny rules unlock the entire chart! First, uppercase R ALWAYS has big D, while lowercase r ALWAYS has NO D! Second, the number one or a single prime ALWAYS means big C: so big R one is big D big C little e, and little r prime is little d big C little e! Third, two or double prime ALWAYS means big E: big R two is big D little c big E, and little r double prime is little d little c big E!",
    },
    {
      id: "tm3-t8",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Uppercase R has D, lowercase r has zero D, one or prime means big C, and two or double prime means big E! Finish off big R zero, plain little r, big R z, and little r y!",
    },
    {
      id: "tm3-t9",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Rule Four: big R zero and plain little r carry NEITHER big C nor big E, so big R zero is big D little c little e, and plain little r is little d little c little e! Rare z and y carry BOTH big C and big E: big R z is big D big C big E, and little r y is little d big C big E! Top frequencies: big R one is number one in White populations, big R zero is number one in Black populations, and plain little r is the top D-negative haplotype! Also remember compound antigen f is little c and little e in cis, while G sits on every D-positive or C-positive cell, so anti G mimics anti D plus anti C!",
    },
    {
      id: "tm3-t10",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Whoa, if a pregnant mom only has anti G instead of true anti D, she is NOT immunized to D yet and still needs R h I G! Now hit me with R h null and Golden Blood!",
    },
    {
      id: "tm3-t11",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Picture Missing Scaffolding on a skyscraper! Even if chromosome one prints perfect R h D and R h C E proteins, they cannot bolt into the membrane without an anchor glycoprotein called R h A G from chromosome six! In regulator-type R h null, homozygous R h A G mutations leave ZERO R h proteins on the red cell, even though normal R h genes pass to children! Rarer amorph-type R h null mutates R H C E with deleted R H D. Without R h scaffolding, red cells sag into mouth-shaped stomatocytes, show increased osmotic fragility, and cause mild-to-moderate hemolytic anemia!",
    },
    {
      id: "tm3-t12",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Missing scaffolding equals R h null syndrome: stomatocytes, increased osmotic fragility, hemolytic anemia, and anti R h twenty nine needing rare R h null or autologous blood! How does L W tie in?",
    },
    // CHAPTER 1: LW Link, Immunogenicity Hierarchy, Warm IgG Antibody Behavior & DAT+ Trap (Turns 13-24)
    {
      id: "tm3-t13",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "The Landsteiner-Wiener, or L W, gene sits on chromosome nineteen, yet L W glycoprotein needs that same R h A G scaffolding, so R h null cells are always L W a negative b negative! On the bench, L W expresses much stronger on D-positive adult cells than D-negative adult cells, so anti L W mimics anti D! How do we unmask anti L W?",
    },
    {
      id: "tm3-t14",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Treat panel cells with dithiothreitol, D T T! D T T DESTROYS L W antigens so anti L W drops to zero, whereas true anti D ignores D T T and stays four plus! Plus anti L W reacts equally with D-positive and D-negative cord cells!",
    },
    {
      id: "tm3-t15",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Nailed it! Now let us rank our Loudest Alarm Hierarchy for the five major R h antigens! Memorize this exact descending immunogenicity order: big D first, then little c, then big E, then big C, and finally little e!",
    },
    {
      id: "tm3-t16",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Big D, then little c, then big E, then big C, then little e! So little c is the second loudest R h alarm right behind big D!",
    },
    {
      id: "tm3-t17",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Exactly! Big D is so immunogenic that just zero point one to one milliliter of D-positive red cells can sensitize a D-negative recipient! Little c is runner-up inside R h and causes severe hemolytic disease of the fetus and newborn. Across all non-A B O systems, Kell slips between D and c, while inside R h it is strictly D, c, E, C, e!",
    },
    {
      id: "tm3-t18",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Give me the classic bench signature of R h antibodies so I spot them instantly on an antibody panel!",
    },
    {
      id: "tm3-t19",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Every R h antibody wears the Warm Danger uniform! They are red-cell stimulated immune I g G, mainly I g G one and I g G three, reacting optimally at thirty-seven degrees Celsius plus A H G, rarely at immediate spin! Proteolytic enzymes like ficin and papain ENHANCE R h reactivity strongly by shaving off sialic acid charge while leaving integral R h proteins untouched!",
    },
    {
      id: "tm3-t20",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Warm I g G, thirty-seven degrees Celsius plus A H G, ENHANCED by ficin and papain! What about dosage and complement?",
    },
    {
      id: "tm3-t21",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Antibodies to big C, little c, big E, and little e show classic DOSAGE, reacting stronger with homozygous screening cells like R one R one and R two R two than heterozygous cells, whereas anti D does NOT show classic dosage! Also, R h antibodies RARELY bind complement because antigen sites sit too far apart for C one q bridging, so they trigger extravascular splenic hemolysis causing delayed hemolytic transfusion reactions and severe H D F N!",
    },
    {
      id: "tm3-t22",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Wait, warn me about that notorious bench trap where a specimen types zero at immediate spin and two plus at A H G for Weak D, yet the patient is NOT actually D positive!",
    },
    {
      id: "tm3-t23",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "The Positive D A T and R h Control Trap! Whenever you perform an indirect antiglobulin Weak D test, you MUST inspect a parallel R h diluent control or D A T! If an R h D negative patient has warm autoimmune hemolytic anemia, H D F N, or a transfusion reaction with I g G already coating their red cells in vivo, adding A H G clumps BOTH the anti D tube AND the R h control two plus!",
    },
    {
      id: "tm3-t24",
      speaker: "Sam",
      chapterIndex: 1,
      text: "So a positive R h control or D A T makes that Weak D test completely INVALID, a false positive! How do we rescue the true R h D type?",
    },
    // CHAPTER 2: Dimmer Switch vs. Missing Puzzle Piece — Weak D, Partial D & 2026 Genotyping (Turns 25-36)
    {
      id: "tm3-t25",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Switch to a low-protein saline or monoclonal I g M anti D reagent that reads directly at immediate spin without A H G, OR strip bound I g G gently with chloroquine diphosphate and confirm a negative control! Also watch cord blood blocked D, where dense maternal anti D saturates every D site causing a false-negative immediate spin, resolved by gentle heat elution! Now let us enter Chapter Two: Weak D versus Partial D!",
    },
    {
      id: "tm3-t26",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Hit me with your signature analogy so I never mix up Weak D and Partial D again!",
    },
    {
      id: "tm3-t27",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Picture a Dimmer Switch versus a Missing Puzzle Piece! Think of the normal big D badge as an intact puzzle of outer epitopes poking outside the red cell. In WEAK D, EVERY puzzle piece is one hundred percent intact; somebody merely turned down the Dimmer Switch so there are fewer D badges per cell! That is a QUANTITATIVE reduction caused by transmembrane or intracellular R H D mutations, or by the C-in-trans position effect!",
    },
    {
      id: "tm3-t28",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Quick check on that C-in-trans position effect versus C-in-cis so I nail it on genetics questions!",
    },
    {
      id: "tm3-t29",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "When big C sits on the OPPOSITE chromosome across from big D, called C in trans, such as R zero little r prime, big D little c little e paired with little d big C little e, that trans big C dims big D expression down! By contrast, C in cis on the SAME chromosome, like normal R one little r, expresses normal bright D! And a C-in-trans parent still passes a completely normal R H D gene to their child!",
    },
    {
      id: "tm3-t30",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Dimmer Switch equals Weak D: quantitative, fewer intact sites, transmembrane or intracellular mutations or C in trans! Now flip to Partial D, the Missing Puzzle Piece!",
    },
    {
      id: "tm3-t31",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "In PARTIAL D, mutations hit EXTRACELLULAR loops or swap segments with R H C E, physically deleting puzzle pieces of the D mosaic! That is a QUALITATIVE defect, classically Category D six! Because Partial D patients lack specific outer D epitopes, exposing them to normal D-positive red cells via transfusion or pregnancy lets their immune system attack those missing pieces and form dangerous allo-anti D!",
    },
    {
      id: "tm3-t32",
      speaker: "Sam",
      chapterIndex: 2,
      text: "A Partial D patient can type Weak D positive in the blood bank yet STILL make allo-anti D! Can routine tube or gel serology tell Weak D apart from Partial D?",
    },
    {
      id: "tm3-t33",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "NO! And that triggers our major Twenty Twenty Six Canada Update from S O G C, the National Advisory Committee on Blood and Blood Products, and Canadian Blood Services! First, lock in the Donor Rule: ANY blood donor unit testing Weak D positive MUST ALWAYS be labeled R h D POSITIVE under C S A Z nine oh two so it never sensitizes an R h D negative recipient!",
    },
    {
      id: "tm3-t34",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Weak D donor unit equals ALWAYS R h D POSITIVE! Now what do we do in twenty twenty six for a pregnant patient or hospital recipient with weak or discrepant R h D typing?",
    },
    {
      id: "tm3-t35",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Order R H D molecular genotyping! Roughly eighty to ninety percent of weak D phenotypes in Canada are Weak D Types one, two, or three, which carry ZERO clinically significant allo-anti D risk! Under twenty twenty six Canadian S O G C and N A C guidelines, confirmed Weak D Types one, two, and three are safely managed as R h D POSITIVE: they receive R h D positive red cells, conserving scarce Canadian O-negative blood, and pregnant patients DO NOT need R h I G!",
    },
    {
      id: "tm3-t36",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Whereas confirmed Partial D like Category D six, Weak D Type four point two, rare unclassified variants, or pending genotyping MUST be managed strictly as R h D NEGATIVE: transfuse D-negative red cells and give R h I G in pregnancy! That powers Decision Tree One!",
    },
    // CHAPTER 3: Stealth Mop-Up Squad — HDFN, ABO vs. Rh-HDFN, Rosette, KB & Flow Anti-HbF (Turns 37-48)
    {
      id: "tm3-t37",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Now welcome to Chapter Three: Hemolytic Disease of the Fetus and Newborn, H D F N, and Canadian fetal bleed testing! Maternal I g G crosses the placenta via F c receptors, coats incompatible fetal red blood cells, and triggers relentless extravascular destruction inside the fetal spleen!",
    },
    {
      id: "tm3-t38",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Remind me why fetal anemia dominates BEFORE birth while toxic bilirubin dominates AFTER birth!",
    },
    {
      id: "tm3-t39",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Before birth, the placenta clears fetal bilirubin into the mother's liver, so the main danger is severe ANEMIA driving extramedullary hematopoiesis, nucleated red cells, high-output heart failure, and fluid-logged hydrops fetalis! Once the cord is cut, the newborn's immature liver cannot conjugate the bilirubin flood; unconjugated bilirubin climbing above three hundred forty micromoles per liter crosses the blood-brain barrier and causes irreversible brain injury called kernicterus!",
    },
    {
      id: "tm3-t40",
      speaker: "Sam",
      chapterIndex: 3,
      text: "And from our Canadian recalls, if an intrauterine transfusion is needed when fetal blood type is unknown, we issue fresh, irradiated, leukoreduced, hemoglobin S negative Group O R h D negative red cells! Now compare A B O H D F N versus R h H D F N side by side!",
    },
    {
      id: "tm3-t41",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Four high-yield contrasts! First, pregnancy order: A B O H D F N strikes in the VERY FIRST pregnancy because Group O mothers already carry naturally occurring I g G anti A, B! R h H D F N usually spares pregnancy one and hits the SECOND and subsequent D-positive pregnancies! Second, pairing: A B O H D F N hits Group O mothers with A or B babies, while R h H D F N hits D-negative mothers with D-positive babies!",
    },
    {
      id: "tm3-t42",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Now hit me with contrasts three and four: clinical severity, blood smear clues, and neonatal D A T!",
    },
    {
      id: "tm3-t43",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "A B O H D F N is usually MILD, treated with phototherapy, shows microspherocytes on the smear, and yields a NEGATIVE or WEAKLY POSITIVE D A T, weak plus to one plus, because fetal A and B antigens are immature and tissue cells absorb antibody! R h H D F N is SEVERE with hydrops, nucleated red cells, sky-high bilirubin, and a STRONGLY POSITIVE three plus to four plus D A T! Bonus pearl: anti Kell H D F N suppresses fetal marrow directly, causing severe anemia with lower bilirubin and lower reticulocytes!",
    },
    {
      id: "tm3-t44",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Crystal clear! Now walk me through how Canadian labs screen and measure fetal-maternal hemorrhage when an R h D negative mom delivers an R h D positive baby!",
    },
    {
      id: "tm3-t45",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Step One is the qualitative Rosette Test! Mix maternal blood with anti D, wash, and add D-positive indicator cells that cluster around coated fetal cells like rose petals! Negative Rosette rules out a bleed over ten milliliters of whole blood, so one standard three hundred microgram vial of R h I G suffices. Positive Rosette MUST reflex to quantitative testing!",
    },
    {
      id: "tm3-t46",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Wait! Lock in the two Rosette Weak D pitfalls so I never miss them on the exam!",
    },
    {
      id: "tm3-t47",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "If the BABY is Weak D, fetal cells lack enough D sites to anchor petals, causing a dangerous FALSE-NEGATIVE Rosette! If the MOTHER is Weak D, say a Partial D mother getting R h I G, anti D coats all of Mom's own cells, causing a FALSE-POSITIVE Rosette! In either Weak D case, bypass Rosette and run quantitative Kleihauer-Betke or flow cytometry!",
    },
    {
      id: "tm3-t48",
      speaker: "Sam",
      chapterIndex: 3,
      text: "And in manual Kleihauer-Betke acid elution, citric acid buffer at p H three point two dissolves adult hemoglobin A into pale ghost cells while acid-resistant fetal hemoglobin F stays bright pink! We count two thousand total red cells. What fools manual Kleihauer-Betke, and how does twenty twenty six Canadian flow cytometry fix it?",
    },
    // CHAPTER 4: 2026 Flow Anti-HbF, Canadian 300 µg RhIG Math & 5-Question Rapid-Fire Drill (Turns 49-60)
    {
      id: "tm3-t49",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Manual Kleihauer-Betke suffers from false positives in mothers with Hereditary Persistence of Fetal Hemoglobin, sickle cell disease, or beta thalassemia, plus manual counting variance! That is our Twenty Twenty Six Canada Update: major Canadian tertiary centers increasingly use automated Flow Cytometry with monoclonal anti-hemoglobin F and anti-carbonic anhydrase, counting tens of thousands of cells cleanly and separating maternal adult F-cells from true fetal red cells!",
    },
    {
      id: "tm3-t50",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Now unleash the Stealth Mop-Up Squad! Review Canadian R h I G timing, contraindications, and exact three hundred microgram dosing math!",
    },
    {
      id: "tm3-t51",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "R h I G is passive human I g G anti D that coats fetal D-positive red cells inside the MATERNAL circulation, clearing them silently before maternal B-cells mount active anti D! Canadian S O G C protocol gives one standard three hundred microgram vial, fifteen hundred international units, routinely at TWENTY-EIGHT weeks gestation AND within SEVENTY-TWO hours postpartum, with a one hundred twenty microgram option under twelve weeks. NEVER give R h I G if Mom ALREADY has active immune allo-anti D, but do NOT withhold postpartum R h I G over weak passive residual anti D from her twenty-eight week shot!",
    },
    {
      id: "tm3-t52",
      speaker: "Sam",
      chapterIndex: 4,
      text: "And remember we also use R h I G if a D-negative patient of childbearing potential crosses over to D-positive red cells during massive transfusion! Walk me through the exact three-step Canadian R h I G calculation!",
    },
    {
      id: "tm3-t53",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Step One: multiply PERCENT fetal cells by FIFTY to get milliliters of fetal whole blood! Step Two: divide by THIRTY milliliters per three hundred microgram vial, since one vial covers thirty milliliters whole blood or fifteen milliliters packed red cells! Step Three, the golden rounding rule: if the decimal is LESS than zero point five, round DOWN and ADD ONE safety vial! If the decimal is GREATER than or EQUAL to zero point five, round UP and ADD ONE safety vial!",
    },
    {
      id: "tm3-t54",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Let me test both cases! Zero point eight percent fetal cells times fifty equals forty milliliters, divided by thirty equals one point three three vials; point three three is under zero point five, so round DOWN to one plus one safety vial equals TWO vials! Now one point five percent times fifty equals seventy-five milliliters, divided by thirty equals two point five zero; point five zero equals zero point five, so round UP to three plus one equals FOUR vials! And if five or more vials are needed, Canadian WinRho can go intravenously! Hit me with our five-question rapid-fire drill!",
    },
    {
      id: "tm3-t55",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Let us roll! Question One: Convert Fisher-Race big D big C little e and big D little c big E over little d little c little e into Wiener notation, and rank all five major R h antigens from MOST to LEAST immunogenic!",
    },
    {
      id: "tm3-t56",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Big D big C little e is big R one! Big D little c big E over little d little c little e is big R two little r! And R h immunogenicity runs big D, then little c, then big E, then big C, then little e!",
    },
    {
      id: "tm3-t57",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Boom! Questions Two and Three: Two, a warm autoimmune patient reads zero at immediate spin and two plus at A H G with anti D, AND two plus on the R h control. Valid Weak D, and how do you fix it? Three, a pregnant patient's twenty twenty six R H D genotyping confirms Weak D Type Two. Give R h I G, and which red cells are safe?",
    },
    {
      id: "tm3-t58",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Two: INVALID false-positive Weak D due to positive D A T! Fix with low-protein saline monoclonal I g M anti D or strip I g G using chloroquine diphosphate! Three: Weak D Types one, two, and three are managed safely as R h D POSITIVE under twenty twenty six Canadian S O G C and N A C rules: NO R h I G, and she safely receives R h D positive red cells, conserving O-negative blood!",
    },
    {
      id: "tm3-t59",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Final two! Four: A Group O mother's first newborn is Group A with mild jaundice, spherocytes, and a weak plus D A T. A B O or R h H D F N? Five: An unsensitized D-negative mother delivers a D-positive infant; Rosette is positive and Kleihauer-Betke shows one point six percent fetal cells. Exact fetal whole blood volume and Canadian three hundred microgram R h I G vials within seventy-two hours?",
    },
    {
      id: "tm3-t60",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Four: Classic A B O H D F N in pregnancy number one! Five: One point six times fifty equals eighty milliliters fetal whole blood; eighty divided by thirty equals two point six seven vials; point six seven is over zero point five, so round UP to three plus one safety vial equals FOUR vials, twelve hundred micrograms total, within seventy-two hours! Five for five! Dive into the Analogy Cards, both Decision Trees, and the fifteen-question Mastery Quiz!",
    },
  ],
  analogies: [
    {
      id: "tm3-a1",
      title: "Rh Genetics (RHD / RHCE), Fisher-Race ↔ Wiener Decoder, Rhnull & LW Link",
      metaphorTitle: "Twin Security-Badge Factories on Chromosome 1 & Missing Membrane Scaffolding (Rhnull)",
      everydayParallel:
        "Picture Twin Security-Badge Factories sitting side by side on Chromosome 1! Unlike ABO's sugar frosting, Rh badges are pure integral proteins woven 12 times through the RBC membrane. Factory #1 (RHD) prints ONLY the VIP big-D badge — and if Factory #1 is demolished (gene deletion), there is NO 'little d' badge, just an empty lot! Factory #2 (RHCE) prints C/c and E/e together on a single companion protein. To decode Wiener shorthand in 2 seconds: Capital R = D present, lowercase r = NO D; '1' or single prime (') = big C; '2' or double prime (\") = big E; 'z/y' = BOTH C & E; '0/r' = neither (ce). Finally, both factories rely on an anchor scaffold built on Chromosome 6 (RHAG). Knock out that scaffolding and ZERO Rh badges can bolt onto the RBC (Rhnull — 'Golden Blood'), causing the membrane to sag into mouth-shaped stomatocytes!",
      labReality:
        "Two tightly linked Chromosome 1 (1p36.11) genes encode the 5 principal Rh antigens (ISBT 004): RHD encodes D (~85% White, ~92–95% Black, ~99% East Asian); RHCE encodes C/c and E/e (CE, Ce, cE, ce). Lowercase 'd' denotes absence of RHD (complete deletion in most Europeans; RHD*Ψ pseudogene or RHD-CE-Ds hybrid often seen in African ancestry). Fisher-Race ↔ Wiener: R1 = DCe (most common D+ in White), R2 = DcE, R0 = Dce (most common D+ in Black), Rz = DCE, r = dce (most common D−), r' = dCe, r\" = dcE, ry = dCE. Compound cis-antigen f = ce in cis; G sits on all D+ or C+ RBCs (anti-G mimics anti-D + anti-C — pregnant moms with anti-G alone still need RhIG!). Rhnull (---/---) arises via homozygous RHAG mutations (Ch. 6, regulator type — passes normal RHD/RHCE to kids!) or silent RHCE + deleted RHD (Ch. 1, amorph type), causing Rhnull syndrome (stomatocytes, ↑ osmotic fragility, hemolytic anemia, anti-Rh29). LW (Ch. 19) needs RhAG → Rhnull is LW(a−b−); LW expresses stronger on D+ than D− adult RBCs, so anti-LW mimics anti-D — differentiate using DTT (DESTROYS LW, spares RhD!) and cord cells (react equally D+ and D−).",
      svgType: "rh-weak-partial-rhig",
      keyTakeaways: [
        "NO 'd' antigen exists — lowercase 'd' simply marks absence of the RHD gene on Chromosome 1 (pure non-glycosylated transmembrane proteins).",
        "Wiener instant decoder: Uppercase R = D+ · lowercase r = D− · 1/' = C · 2/\" = E · z/y = CE · 0/r = ce (R1 = DCe; R2 = DcE; R0 = Dce; r = dce).",
        "Rhnull (RHAG Ch. 6 regulator > RHCE Ch. 1 amorph) = missing RBC scaffolding → stomatocytes, ↑ osmotic fragility, hemolytic anemia, anti-Rh29.",
        "LW vs. RhD trap: Anti-LW mimics anti-D on adult cells → treat panel cells with DTT (destroys LW to 0 while RhD stays 4+!).",
      ],
      canadaUpdate2026: {
        title: "Canadian Blood Services Rare Blood Program & O-Negative Conservation (2026 Canada)",
        legacyNote:
          "Older textbooks relied purely on manual serologic phenotyping and frequently defaulted all RhD-ambiguous or complex Rh-variant patients to O-negative blood, straining rare inventory.",
        modernRule:
          "Canadian Blood Services (CBS) operates molecular red cell genotyping and the national Rare Blood Program for Rhnull (anti-Rh29) and complex Rh variants (e.g., sickle cell RHCE variants), alongside strict 2026 national O-negative conservation guidelines prioritizing O-negative RBCs for females of childbearing potential and RhD-negative recipients with anti-D.",
      },
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 7 (The Rh Blood Group System); CBS Clinical Guide & Rare Blood Program (2025–2026); CAMLPR Transfusion DACUM (Feb 2025) PT-6, EI-1.",
    },
    {
      id: "tm3-a2",
      title: "Weak D vs. Partial D, Rh Control / DAT+ Trap & 2026 RHD Genotyping",
      metaphorTitle: "Dimmer Switch (Weak D) vs. Missing Puzzle Piece (Partial D)",
      everydayParallel:
        "Think of the normal RhD protein as an intricate security badge with multiple puzzle pieces poking outside the RBC membrane. In WEAK D, EVERY puzzle piece is 100% intact — somebody simply turned down the Dimmer Switch so there are fewer badges per cell (quantitative defect, from transmembrane/intracellular mutations or a neighboring C-in-trans gene dimming D down). Because their immune system recognizes ALL pieces of the badge as 'self', Weak D Types 1, 2, and 3 NEVER make anti-D! In PARTIAL D (like Category DVI), whole outer puzzle pieces are MISSING from the badge (qualitative defect)! Show a Partial D patient a normal complete D badge via transfusion or pregnancy, and their immune system attacks the missing pieces — making dangerous allo-anti-D!",
      labReality:
        "Weak D (formerly Du) = QUANTITATIVE decrease in intact D antigen sites (3 causes: genetic transmembrane/intracellular RHD mutations, C-in-trans Ceppellini position effect like R0r' [Dce/dCe] vs. normal C-in-cis R1r, or qualitative Partial D presenting weakly). Partial D = QUALITATIVE loss of extracellular D epitopes (classic Category DVI) → CAN produce allo-anti-D! CRITICAL BENCH TRAP: Always run an Rh Control / DAT alongside IAT Weak D testing — if the patient's RBCs are already IgG-coated in vivo (AIHA, HDFN, HTR), AHG clumps both anti-D and the Rh control → INVALID false-positive Weak D! Fix with low-protein saline/monoclonal IgM anti-D (IS phase) or chloroquine IgG dissociation. (Also watch cord blood 'blocked D' causing false-negative IS anti-D!). Policy split: Weak D DONOR unit MUST ALWAYS be labeled RhD-POSITIVE (CSA Z902/CBS). For pregnant patients & recipients with weak/discrepant D typing, standard serology CANNOT tell Weak D Types 1–3 from Partial D → order RHD molecular genotyping!",
      svgType: "rh-weak-partial-rhig",
      keyTakeaways: [
        "Weak D = Quantitative (Dimmer Switch — all D epitopes intact; genetic or C-in-trans R0r') · Partial D = Qualitative (Missing Puzzle Piece, e.g., DVI → CAN make allo-anti-D!).",
        "Positive Rh Control / DAT+ invalidates IAT Weak D (false-positive D!) → resolve with saline monoclonal IgM anti-D or chloroquine IgG stripping.",
        "Donor Rule (CSA Z902/CBS): ANY donor unit testing Weak D positive MUST be labeled RhD-POSITIVE to protect RhD-negative recipients.",
        "Patient Rule (2026 Canada SOGC/NAC): Genotyped Weak D Types 1, 2, 3 → RhD-POSITIVE (NO RhIG, safe for D+ RBCs!). Partial D / Weak D 4.2 / pending → RhD-NEGATIVE + RhIG!",
      ],
      canadaUpdate2026: {
        title: "2026 Canadian SOGC / NAC RHD Molecular Genotyping for Weak D Types 1, 2 & 3",
        legacyNote:
          "Harmening 6th Ed. (2012) taught treating virtually all serologic Weak D patients conservatively as RhD-negative and administering RhIG because routine serology could not distinguish Weak D from Partial D.",
        modernRule:
          "Under 2026 Canadian SOGC (Guideline No. 448), NAC, and CBS standards, pregnant patients and transfusion recipients with weak or discrepant RhD typing should undergo RHD genotyping: confirmed Weak D Types 1, 2, or 3 (~80–90% of Canadian weak D) carry zero clinically significant allo-anti-D risk and are safely managed as RhD-POSITIVE — eliminating unnecessary RhIG injections and conserving precious Canadian O-negative RBC units! Confirmed Partial D (e.g., DVI), Weak D Type 4.2 (DAR), unclassified variants, or pending results remain RhD-NEGATIVE + RhIG.",
      },
      sourceCitation:
        "SOGC Clinical Practice Guideline No. 448 (Prevention of RhD Alloimmunization, 2024–2026); NAC & CBS Weak D Genotyping Recommendations; Harmening 6th Ed. Ch. 7; CAMLPR DACUM PT-6, EI-2, RC-5.",
    },
    {
      id: "tm3-a3",
      title: "Rh Immunogenicity, HDFN (ABO vs. Rh) & Canadian 300 µg RhIG Mop-Up Squad",
      metaphorTitle: "Loudest Alarm (D > c > E > C > e) & Stealth Mop-Up Squad (RhIG Clearing Fetal RBCs)",
      everydayParallel:
        "Picture the 5 Rh badges as burglar alarms ranked loudest to quietest: D > c > E > C > e! When Rh IgG antibodies wake up, their short arms need 37°C + AHG to bridge RBCs, Ficin/Papain enzymes shave off clutter so they shine even brighter, and they cross the placenta straight into a fetus! Why does ABO-HDFN hit Baby #1 mildly while Rh-HDFN hits Baby #2 hard? Group O moms ALREADY have circulating IgG anti-A,B before pregnancy #1 (mild hemolysis, weak/neg DAT), whereas RhD-negative moms first get alarmed at Delivery #1 and unleash heavy warm IgG anti-D on Baby #2 (severe anemia, hydrops, 4+ DAT)! Enter the Stealth Mop-Up Squad — RhIG (300 µg passive IgG anti-D): it slips into Mom's bloodstream at 28 weeks and within 72 hours postpartum, quietly sweeping up stray D+ fetal RBCs BEFORE Mom's B-cells ever see them and sound the alarm!",
      labReality:
        "Rh immunogenicity hierarchy: D > c > E > C > e (as little as 0.1–1 mL D+ RBCs can sensitize). Rh antibodies are immune IgG1/IgG3, react at 37°C + AHG, are ENHANCED by Ficin/Papain, show DOSAGE on C/c/E/e (NOT D!), rarely bind complement, and cause extravascular HTR & severe HDFN (fetal anemia/hydrops in utero; neonatal unconjugated bilirubin >340 µmol/L → kernicterus; Group O RhD-negative fresh irradiated IUT). ABO-HDFN (Group O mom + A/B baby, 1st pregnancy, mild, spherocytes, weak/neg DAT) vs. Rh-HDFN (2nd+ pregnancy, severe, 3+–4+ DAT). Canadian RhIG prophylaxis: 300 µg (1500 IU) routine at 28 weeks + within 72h postpartum (120 µg option <12 wks per SOGC); NEVER give if active immune allo-anti-D already exists (residual passive 28-wk anti-D still receives postpartum RhIG!). FMH workup: Rosette qualitative screen (≥10 mL; FALSE-NEG if baby is Weak D, FALSE-POS if mom is Weak D!) → positive reflexes to Kleihauer-Betke acid elution (pH 3.2–3.3: HbF pink vs. HbA ghosts; false+ in maternal HPFH/sickle cell) or Flow Cytometry anti-HbF. Math: mL WB = (% fetal × 50) → ÷ 30 mL/vial → decimal <0.5 round DOWN + 1; ≥0.5 round UP + 1!",
      svgType: "igg-igm-bridge",
      keyTakeaways: [
        "Rh immunogenicity = D > c > E > C > e · Warm IgG (37°C + AHG) · ENHANCED by Ficin/Papain · Dosage on C/c/E/e · Rarely fix complement.",
        "ABO-HDFN = 1st pregnancy, Group O mom, mild, spherocytes, weak/neg DAT · Rh-HDFN = 2nd+ pregnancy, severe anemia/hydrops/kernicterus, 3+–4+ DAT.",
        "Rosette test detects ≥10 mL FMH but FAILS if baby is Weak D (false−) or mom is Weak D (false+) → reflex directly to KB or Flow anti-HbF!",
        "Canadian 300 µg (1500 IU) RhIG Math: (% × 50) ÷ 30 → decimal <0.5 round DOWN + 1 safety vial | decimal ≥0.5 round UP + 1 safety vial (within 72h)!",
      ],
      canadaUpdate2026: {
        title: "2026 Canadian Flow Cytometry Anti-HbF & 300 µg (1500 IU) SOGC RhIG Protocol",
        legacyNote:
          "Older 2012 US textbooks rely almost exclusively on manual 2,000-cell Kleihauer-Betke acid-elution slide counts (prone to observer error and false positives in maternal HPFH/sickle cell) and cite US 50 µg mini-doses.",
        modernRule:
          "In 2026 Canada, major tertiary hospitals and CBS reference labs increasingly deploy automated Flow Cytometry with monoclonal anti-HbF (± anti-carbonic anhydrase to exclude maternal F-cells in HPFH/sickle cell) for accurate FMH quantitation. Standard Canadian SOGC dosing uses 300 µg (1500 IU) at 28 weeks and within 72h postpartum (with 120 µg WinRho available <12 weeks, and IV WinRho preferred when ≥5 vials are calculated for massive FMH).",
      },
      sourceCitation:
        "SOGC Guideline No. 448; CBS Clinical Guide to Transfusion (HDFN & RhIG, 2025–2026); Harmening 6th Ed. Ch. 7 & Ch. 19; Transfusion 100 Recalls Q64, Q76, Q84, Q85, Q89; CAMLPR DACUM PT-7, EI-1, EI-6, RC-3.",
    },
  ],
  decisionTrees: [
    {
      id: "tm3-tree-1",
      title: "Weak / Discrepant RhD Typing (0 at IS, 2+ at AHG) — Donor vs. Pregnant Patient Decision Tree",
      subtitle:
        "Audit the Rh control / DAT trap first, separate donor labeling from recipient care, and apply 2026 Canadian RHD molecular genotyping.",
      dacumCodes: ["PT-3", "PT-6", "PT-7", "EI-1", "EI-2", "RC-5"],
      startNodeId: "t1-n1",
      nodes: {
        "t1-n1": {
          id: "t1-n1",
          prompt:
            "A routine tube/gel RhD test reads 0 at Immediate Spin (IS) with anti-D and 2+ after 37°C incubation and AHG (Weak D phase). What is your mandatory FIRST validation step before reporting or acting on this 2+ Weak D reaction?",
          analogyHint:
            "Before turning up the Dimmer Switch, make sure the RBCs aren't ALREADY coated with IgG inside the patient's body!",
          options: [
            {
              label:
                "Inspect the parallel Rh Control (diluent control) and/or DAT to verify the RBCs are NOT already IgG-coated in vivo",
              nextId: "t1-n2",
              isBestPractice: true,
              feedback:
                "100% textbook Canadian Blood Bank QC! An unchecked positive DAT causes a classic false-positive Weak D at AHG.",
            },
            {
              label:
                "Skip the Rh control — 2+ at AHG immediately proves the specimen is Weak D Positive",
              nextId: "t1-n1-fix",
              isBestPractice: false,
              feedback:
                "HOLD ON! If this patient has warm AIHA, HDFN, or a transfusion reaction (DAT+), AHG clumps EVERY tube including the Rh control — invalidating the Weak D test!",
            },
          ],
        },
        "t1-n1-fix": {
          id: "t1-n1-fix",
          prompt:
            "QC & Patient Safety Stop! Any RBC already coated with IgG in vivo (DAT-positive) will agglutinate automatically when AHG is added during Weak D testing — falsely making an RhD-negative patient look RhD-positive! Always validate the Rh Control / DAT first:",
          analogyHint:
            "No valid negative control = INVALID Weak D test!",
          options: [
            {
              label:
                "Check the parallel Rh Control / DAT right now before interpreting the 2+ AHG reaction",
              nextId: "t1-n2",
              isBestPractice: true,
              feedback:
                "Great catch! Let us inspect the Rh Control / DAT result.",
            },
          ],
        },
        "t1-n2": {
          id: "t1-n2",
          prompt:
            "You inspect the parallel Rh Control / DAT tube alongside your 2+ Weak D reaction. What result do you observe?",
          analogyHint:
            "Rh Control = 2+ means IgG was already stuck to the cells in vivo (false-positive Weak D). Rh Control = 0 confirms true Weak D reactivity!",
          options: [
            {
              label: "Rh Control / DAT is POSITIVE (2+) — RBCs are already IgG-coated in vivo",
              nextId: "t1-term-dat",
              isBestPractice: true,
              feedback:
                "INVALID Weak D test (False-Positive Trap caught)! Move to DAT-positive troubleshooting.",
            },
            {
              label: "Rh Control / DAT is NEGATIVE (0) — true Weak D reactivity is confirmed!",
              nextId: "t1-n3",
              isBestPractice: true,
              feedback:
                "Valid serologic Weak D reaction! Next critical split: Donor unit vs. Pregnant Patient / Transfusion Recipient.",
            },
          ],
        },
        "t1-n3": {
          id: "t1-n3",
          prompt:
            "Your Rh Control is cleanly 0, confirming true Weak D reactivity (0 at IS, 2+ at AHG). WHO does this blood specimen belong to?",
          analogyHint:
            "Blood banking protects BOTH sides differently: a Weak D donor badge CAN wake up an RhD-negative recipient's alarm, whereas a Weak D patient needs genotyping!",
          options: [
            {
              label: "A Blood Donor Unit being processed at Canadian Blood Services (CBS)",
              nextId: "t1-term-donor",
              isBestPractice: true,
              feedback:
                "Zero ambiguity under CSA Z902 / CBS: Weak D donor units MUST ALWAYS be labeled RhD-POSITIVE!",
            },
            {
              label: "A Pregnant Patient or Transfusion Recipient in a Canadian hospital",
              nextId: "t1-n4",
              isBestPractice: true,
              feedback:
                "Serology CANNOT distinguish safe Weak D Types 1–3 from Partial D (DVI) — time for 2026 Canadian RHD molecular genotyping!",
            },
          ],
        },
        "t1-n4": {
          id: "t1-n4",
          prompt:
            "Pregnant patient / recipient with valid Weak D or discrepant RhD typing (0 IS, 2+ AHG, or ≤2+ IS). Under 2026 Canadian SOGC / NAC standards, you refer the specimen for RHD molecular genotyping (managing provisionally as RhD-negative while pending). Which molecular genotype returns?",
          analogyHint:
            "Dimmer Switch (Weak D Types 1, 2, or 3) = all D epitopes intact → NO anti-D risk! Missing Puzzle Piece (Partial D like DVI) → CAN make allo-anti-D!",
          options: [
            {
              label: "Weak D Type 1, Weak D Type 2, or Weak D Type 3 confirmed by RHD genotyping",
              nextId: "t1-term-w123",
              isBestPractice: true,
              feedback:
                "2026 Canada gold standard! Weak D Types 1, 2, and 3 carry zero clinically significant allo-anti-D risk — safely manage as RhD-POSITIVE!",
            },
            {
              label:
                "Partial D (e.g., Category DVI), Weak D Type 4.2 (DAR), rare/unclassified variant, OR genotyping still pending",
              nextId: "t1-term-partial",
              isBestPractice: true,
              feedback:
                "Exact right safety call! Partial D (and uncharacterized/pending variants) CAN make allo-anti-D and MUST be managed as RhD-NEGATIVE + RhIG!",
            },
          ],
        },
        "t1-term-dat": {
          id: "t1-term-dat",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "INVALID Weak D (False-Positive Due to DAT+) — Use Saline Monoclonal IgM Anti-D or Chloroquine",
          outcomeAction:
            "Do NOT report RhD-positive! The 2+ AHG reaction is caused by pre-existing in vivo IgG coating (warm AIHA, HDFN, or recent HTR), NOT anti-D binding. Resolve cleanly by (1) re-testing with a low-protein saline / monoclonal IgM anti-D reagent that reacts directly at Immediate Spin without AHG (confirming negative diluent control), OR (2) dissociating bound IgG using chloroquine diphosphate (or gentle heat elution if investigating 'blocked D' false-negative IS in severely IgG-coated cord blood), verifying a negative DAT/control before reporting RhD.",
          canadaRule:
            "CSTM / CSA Z902 & CAMLPR PT-3, EI-2: Never report an IAT Weak D result when the Rh control or DAT is positive — always resolve the interference first.",
        },
        "t1-term-donor": {
          id: "t1-term-donor",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Donor Unit MUST Be Labeled RhD-POSITIVE (CSA Z902 / CBS Donor Safety Rule)",
          outcomeAction:
            "Label the donor unit strictly as RhD-POSITIVE and issue ONLY to RhD-positive recipients! Even reduced D antigen density on a Weak D or Partial D donor RBC is fully capable of sensitizing an RhD-negative recipient to produce clinically significant allo-anti-D (remember as little as 0.1–1 mL of D+ RBCs can immunize!). All donor units typing negative at IS undergo mandatory Weak D (IAT) or molecular confirmation before labeling RhD-negative.",
          canadaRule:
            "CSA Z902 & Canadian Blood Services (CBS) / CAMLPR PT-9, EI-5: Weak D positive donor RBCs are ALWAYS labeled and distributed as RhD-POSITIVE.",
        },
        "t1-term-w123": {
          id: "t1-term-w123",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "2026 Canada Update: Weak D Types 1, 2 & 3 → Manage Safely as RhD-POSITIVE (No RhIG!)",
          outcomeAction:
            "Update the patient's permanent LIS blood group record as RhD-POSITIVE (documented genotyped Weak D Type 1, 2, or 3). Because all extracellular D epitopes are completely intact, these patients do NOT form clinically significant allo-anti-D: (1) transfuse RhD-POSITIVE RBCs (conserving scarce Canadian O-negative blood), and (2) DO NOT administer antenatal or postpartum RhIG during pregnancy! Communicate the genotyped status clearly to the obstetric team.",
          canadaRule:
            "2026 SOGC Guideline No. 448, NAC & CBS / CAMLPR PT-6, RC-3, RC-5: RHD genotyping identifies Weak D Types 1–3 (~80–90% of Canadian weak D) for safe RhD-positive management.",
        },
        "t1-term-partial": {
          id: "t1-term-partial",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Partial D (e.g., DVI) / Unclassified / Pending → Manage Strictly as RhD-NEGATIVE + Give RhIG!",
          outcomeAction:
            "Flag the patient in the LIS to be managed as RhD-NEGATIVE for transfusion and pregnancy! Partial D variants (classic Category DVI) lack extracellular D epitopes and CAN produce severe allo-anti-D if exposed to normal D+ RBCs. Issue exclusively RhD-NEGATIVE RBCs for transfusion, and administer routine 28-week and within-72-hour postpartum RhIG (300 µg / 1500 IU) in pregnancy. Note: Because a Partial D mother's own RBCs may react with anti-D reagent, SKIP the Rosette test (causes false-positive!) and use Kleihauer-Betke or Flow Cytometry anti-HbF for FMH quantitation!",
          canadaRule:
            "2026 SOGC Guideline No. 448 & CSTM / CAMLPR PT-6, EI-4, RC-5: Partial D, Weak D Type 4.2 (DAR), and pending weak D variants MUST receive RhD-negative RBCs and RhIG.",
        },
      },
    },
    {
      id: "tm3-tree-2",
      title: "Postpartum RhD-Negative Mother — Rosette, Kleihauer-Betke & Canadian RhIG Dose Tree",
      subtitle:
        "Verify RhIG candidacy (rule out active immune anti-D), handle Rosette vs. Weak D limitations, and execute exact Canadian 300 µg (1500 IU) rounding math.",
      dacumCodes: ["PT-3", "PT-7", "EI-1", "EI-6", "RC-3", "RC-5"],
      startNodeId: "t2-n1",
      nodes: {
        "t2-n1": {
          id: "t2-n1",
          prompt:
            "An RhD-negative mother has just delivered an RhD-positive newborn in a Canadian hospital. What MUST you verify FIRST on the maternal postpartum specimen and LIS history before running a Rosette screen or dispensing RhIG?",
          analogyHint:
            "Before sending in the Stealth Mop-Up Squad (RhIG), check whether Mom's own immune alarm ALREADY went off in a prior pregnancy!",
          options: [
            {
              label:
                "Check the maternal Antibody Screen & antenatal history to rule out pre-existing ACTIVE immune allo-anti-D (distinguishing it from weak passive 28-week RhIG)",
              nextId: "t2-n2",
              isBestPractice: true,
              feedback:
                "Spot on! RhIG prevents primary sensitization — it cannot reverse established immune anti-D and is NOT indicated if active immune anti-D is already present.",
            },
            {
              label:
                "Skip the maternal antibody screen — give 1 vial of 300 µg RhIG automatically to every RhD-negative mother after delivery",
              nextId: "t2-n1-fix",
              isBestPractice: false,
              feedback:
                "Wait! Giving RhIG to an already actively immunized mother wastes a human plasma derivative, AND skipping FMH screening risks under-dosing a massive bleed (>30 mL)!",
            },
          ],
        },
        "t2-n1-fix": {
          id: "t2-n1-fix",
          prompt:
            "Canadian Transfusion Safety Check! Two steps are mandatory after delivery of an RhD-positive infant to an RhD-negative mother: (1) confirm she does NOT already have active immune allo-anti-D (note: residual weak passive anti-D from her 28-week RhIG shot is normal and DOES still qualify for postpartum RhIG!), and (2) screen for fetal-maternal hemorrhage (FMH) >30 mL so you don't under-dose! Start by checking the maternal antibody screen:",
          analogyHint:
            "Active immune anti-D = NO RhIG · Passive 28-week anti-D or Negative screen = Eligible for postpartum RhIG!",
          options: [
            {
              label: "Review the maternal Antibody Screen and 28-week RhIG history right now",
              nextId: "t2-n2",
              isBestPractice: true,
              feedback:
                "Locked in! Let us evaluate the maternal antibody screen result.",
            },
          ],
        },
        "t2-n2": {
          id: "t2-n2",
          prompt:
            "You review the postpartum maternal Antibody Screen and antenatal records alongside the newborn's confirmed RhD-positive cord typing. What do you find?",
          analogyHint:
            "Check whether the anti-D is active immune sensitization (strong, rising titer, no recent RhIG) vs. negative screen / weak passive residual from 28 weeks!",
          options: [
            {
              label:
                "Maternal Antibody Screen shows pre-existing ACTIVE immune allo-anti-D (documented prior sensitization — NOT passive 28-week RhIG)",
              nextId: "t2-term-immune",
              isBestPractice: true,
              feedback:
                "Correct! Active immune anti-D means sensitization has already occurred — RhIG is NOT indicated.",
            },
            {
              label:
                "Maternal Antibody Screen is NEGATIVE (or shows only weak passive anti-D from routine 28-week RhIG) and newborn is RhD-POSITIVE",
              nextId: "t2-n3",
              isBestPractice: true,
              feedback:
                "Confirmed eligible RhIG candidate! Next step: screen for fetal-maternal hemorrhage (FMH) >30 mL whole blood.",
            },
          ],
        },
        "t2-n3": {
          id: "t2-n3",
          prompt:
            "Mother is an eligible RhIG candidate! You prepare to screen for a large fetal-maternal hemorrhage (FMH) using the qualitative Rosette Test (detects ≥10 mL fetal whole blood). Watch for Weak D exceptions! Which outcome occurs?",
          analogyHint:
            "Rosette FAILS if Baby is Weak D (false-negative!) or if Mom is Partial/Weak D (false-positive!) → bypass straight to Kleihauer-Betke or Flow Cytometry!",
          options: [
            {
              label:
                "Standard RhD-negative mother + standard RhD-positive newborn: Rosette Test is NEGATIVE (no rosettes seen)",
              nextId: "t2-term-std",
              isBestPractice: true,
              feedback:
                "Negative Rosette rules out an FMH >30 mL whole blood! 1 standard Canadian 300 µg (1500 IU) vial suffices.",
            },
            {
              label:
                "Rosette Test is POSITIVE (clusters of indicator cells around fetal cells) — OR newborn/mother is Weak D (Rosette unreliable!)",
              nextId: "t2-n4",
              isBestPractice: true,
              feedback:
                "Reflex immediately to quantitative Kleihauer-Betke (acid elution) or 2026 Canadian Flow Cytometry anti-HbF!",
            },
          ],
        },
        "t2-n4": {
          id: "t2-n4",
          prompt:
            "Quantitative FMH testing completes via Kleihauer-Betke acid elution (pH 3.2–3.3: bright pink HbF fetal cells vs. pale HbA ghosts — or 2026 Flow Cytometry anti-HbF ± anti-CA, essential if Mom has HPFH or sickle cell!). You calculate: mL Fetal Whole Blood = (% Fetal Cells × 50), then Raw Vials = mL ÷ 30 mL (1 Canadian 300 µg vial covers 30 mL whole blood / 15 mL packed RBCs). Check the decimal portion of Raw Vials:",
          analogyHint:
            "Look strictly at the decimal! <0.5 → Round DOWN + 1 safety vial · ≥0.5 → Round UP + 1 safety vial!",
          options: [
            {
              label:
                "Decimal is LESS than 0.5 (Example: 0.8% fetal cells → 40 mL ÷ 30 = 1.33 vials)",
              nextId: "t2-term-down",
              isBestPractice: true,
              feedback:
                "Decimal <0.5 rule triggered: round DOWN to 1, then add 1 safety vial = 2 vials (600 µg)!",
            },
            {
              label:
                "Decimal is GREATER than OR EQUAL to 0.5 (Example: 1.5% fetal cells → 75 mL ÷ 30 = 2.50 vials; or 1.6% → 2.67 vials)",
              nextId: "t2-term-up",
              isBestPractice: true,
              feedback:
                "Decimal ≥0.5 rule triggered: round UP to 3, then add 1 safety vial = 4 vials (1200 µg)!",
            },
          ],
        },
        "t2-term-immune": {
          id: "t2-term-immune",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "RhIG NOT Indicated — Mother Already Actively Sensitized With Immune Allo-Anti-D",
          outcomeAction:
            "Do NOT dispense RhIG! Passive anti-D prophylaxis only prevents PRIMARY immunization; once the mother's immune system has produced active immune allo-anti-D, RhIG provides zero clinical benefit. Focus immediately on neonatal HDFN care: perform cord blood DAT (expect 3+–4+), ABO/Rh typing (watch for 'blocked D'!), monitor neonatal hemoglobin (g/L) and unconjugated bilirubin (µmol/L) closely for phototherapy or exchange transfusion (Group O or ABO-compatible, RhD-negative, irradiated, fresh RBCs), and alert the obstetrician/pediatrician.",
          canadaRule:
            "SOGC Guideline No. 448 & CSTM / CAMLPR EI-1, RC-3: Verify active immune anti-D vs. weak passive 28-week RhIG before withholding postpartum RhIG.",
        },
        "t2-term-std": {
          id: "t2-term-std",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Negative Rosette (<30 mL FMH) → Issue 1 Standard 300 µg (1500 IU) RhIG Vial Within 72 Hours",
          outcomeAction:
            "Dispense 1 full standard Canadian dose of 300 µg (1500 IU) RhIG (e.g., WinRho SDF or Rhophylac) to be administered within 72 hours of delivery! One 300 µg vial completely suppresses up to 30 mL of fetal whole blood (15 mL of fetal packed RBCs). Document the product lot number, dose, expiry, recipient two-identifier verification, and infant RhD status in the LIS. (If a patient ever presents past 72 hours without having received RhIG, SOGC advises still offering RhIG up to 28 days for partial protection.)",
          canadaRule:
            "SOGC Guideline No. 448 & CSA Z902 / CAMLPR PT-1, EI-6, RC-1: Standard Canadian postpartum prophylaxis is 300 µg (1500 IU) within 72 hours of delivery.",
        },
        "t2-term-down": {
          id: "t2-term-down",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Decimal < 0.5 Rule → Round DOWN + Add 1 Safety Vial (Within 72 Hours!)",
          outcomeAction:
            "Apply the exact Canadian / AABB RhIG rounding rule: when the decimal is <0.5, round DOWN to the whole integer and ADD 1 extra safety vial to buffer counting variance! Worked example: 0.8% fetal cells (16/2,000) × 50 = 40 mL fetal whole blood → 40 ÷ 30 = 1.33 vials → decimal 0.33 < 0.5 → round DOWN to 1 + 1 safety vial = 2 vials (600 µg / 3000 IU) within 72 hours! Notify the physician/obstetric ward promptly of the elevated FMH and document the calculation in the LIS.",
          canadaRule:
            "CSTM / SOGC Guideline No. 448 & CAMLPR EI-6, RC-3: Always verify the extra +1 safety vial (2 vials cover up to 60 mL whole blood, comfortably protecting a 40 mL FMH).",
        },
        "t2-term-up": {
          id: "t2-term-up",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Decimal ≥ 0.5 Rule → Round UP + Add 1 Safety Vial (Consider IV WinRho if ≥5 Vials!)",
          outcomeAction:
            "Apply the exact Canadian / AABB RhIG rounding rule: when the decimal is ≥0.5, round UP to the next whole integer and ADD 1 extra safety vial! Worked examples: (1) 1.5% fetal cells (30/2,000) × 50 = 75 mL → 75 ÷ 30 = 2.50 vials → decimal 0.50 ≥ 0.5 → round UP to 3 + 1 safety vial = 4 vials (1200 µg / 6000 IU)! (2) 1.6% fetal cells × 50 = 80 mL → 80 ÷ 30 = 2.67 → round UP to 3 + 1 = 4 vials! Administer within 72 hours. If ≥5 vials are calculated for a massive bleed, Canadian WinRho SDF can be administered intravenously (per product monograph/transfusion medicine physician guidance), and consider Flow Cytometry anti-HbF confirmation if maternal HPFH/sickle cell is suspected!",
          canadaRule:
            "2026 Canada Update (SOGC / CBS / CSTM) & CAMLPR EI-6, RC-3, RC-5: Flow cytometry anti-HbF (± anti-CA) eliminates manual KB error and maternal HPFH false positives in major Canadian centers.",
        },
      },
    },
  ],
  cheatSheet: [
    {
      category: "Fisher-Race ↔ Wiener Conversion Chart",
      rule: "Two Ch. 1 genes: RHD (D) + RHCE (C/c, E/e). Uppercase R = D present; lowercase r = NO D ('d' is NOT an antigen!). 1 or ' = big C; 2 or \" = big E; z/y = BOTH C & E; 0 or plain r = neither (ce). Complete 8 haplotypes: R1=DCe · R2=DcE · R0=Dce · Rz=DCE · r=dce · r'=dCe · r\"=dcE · ry=dCE.",
      siValue: "Most common D+: R1 (White ~42%), R0 (Black ~44%) · Most common D−: r (dce)",
      examTrap:
        "There is NO 'd' antigen and NO anti-d! Also watch compound antigens: f = ce in cis (only on Dce/dce, NOT DCe/dcE), and G sits on all D+ or C+ cells (anti-G mimics anti-D + anti-C!).",
    },
    {
      category: "Rh Immunogenicity & Antibody Traits",
      rule: "Immunogenicity order inside Rh: D > c > E > C > e (as little as 0.1–1 mL D+ RBCs can sensitize!). Rh antibodies are immune warm IgG (IgG1/IgG3), react optimally at 37°C + AHG (IAT), are ENHANCED by Ficin/Papain enzymes, show DOSAGE on C/c/E/e (NOT D!), rarely bind complement, and cause extravascular HTR (DHTR) & severe HDFN.",
      siValue: "Rh Order: D > c > E > C > e · Enzymes: ENHANCED (↑)",
      examTrap:
        "Anti-c is the 2nd most immunogenic Rh antigen and causes severe HDFN! Screening cells must include homozygous R1R1 (C+c−) and R2R2 (E+e−) cells so weak dosage-dependent Rh antibodies aren't missed.",
    },
    {
      category: "Weak D vs. Partial D vs. 2026 RHD Genotyping",
      rule: "Weak D = QUANTITATIVE (fewer intact D sites: genetic transmembrane/intracellular mutations OR C-in-trans position effect R0r' [Dce/dCe] vs. normal C-in-cis R1r). Partial D (e.g., DVI) = QUALITATIVE (missing extracellular D epitopes → CAN make allo-anti-D!). DONOR Weak D = ALWAYS RhD-POSITIVE (CSA Z902/CBS). 2026 Canadian SOGC/NAC Patient Rule: Order RHD genotyping — Weak D Types 1, 2, 3 → safely manage as RhD-POSITIVE (NO RhIG, saves O-neg blood!); Partial D / Weak D 4.2 / pending → RhD-NEGATIVE + RhIG!",
      siValue: "Weak D Types 1, 2, 3 = RhD-POS · Partial D (DVI) = RhD-NEG + RhIG",
      examTrap:
        "Routine serology (0 IS / 2+ AHG) CANNOT separate safe Weak D Types 1–3 from Partial D (DVI)! Never skip RHD genotyping and blindly declare a pregnant Weak D patient RhD-positive.",
      is2026Update: true,
    },
    {
      category: "Rh Control / DAT+ False-Positive Weak D Trap",
      rule: "Always run a parallel Rh diluent control / DAT with IAT Weak D testing! If patient RBCs are already coated with IgG in vivo (Warm AIHA, HDFN, recent HTR), AHG clumps BOTH anti-D and the Rh control → INVALID false-positive Weak D! Fix: re-test with low-protein saline / monoclonal IgM anti-D (IS phase) OR strip bound IgG with chloroquine diphosphate.",
      siValue: "Valid Weak D requires Rh Control = 0 (Negative)",
      examTrap:
        "Also watch the reverse cord-blood trap: 'Blocked D' occurs when high-titer maternal anti-D saturates EVERY fetal D site in vivo, causing a FALSE-NEGATIVE IS anti-D — confirm via 45°C/56°C heat elution (recovers anti-D in eluate) + strong 4+ DAT!",
    },
    {
      category: "Rhnull Syndrome & LW (Landsteiner-Wiener) Link",
      rule: "Rhnull (---/---, 'Golden Blood') lacks ALL Rh antigens: Regulator type (most common) = homozygous RHAG mutation (Ch. 6 — passes normal RHD/RHCE genes to kids!); Amorph type = deleted RHD + silent RHCE (Ch. 1). Missing RBC membrane scaffolding → stomatocytes, ↑ osmotic fragility, hemolytic anemia, anti-Rh29. LW (Ch. 19) depends on RhAG → Rhnull is LW(a−b−); LW expresses stronger on D+ than D− adult RBCs so anti-LW mimics anti-D!",
      siValue: "DTT Test: Anti-LW → 0 (DESTROYED!) · Anti-D → 4+ (INTACT!)",
      examTrap:
        "Classic board splitter: How do you separate anti-LW from anti-D? Treat RBCs with DTT (destroys LW, spares RhD!) AND test cord cells (anti-LW reacts equally with D+ and D− cord RBCs!).",
    },
    {
      category: "Rh-HDFN vs. ABO-HDFN Comparison",
      rule: "ABO-HDFN: Group O mother + A or B baby, hits 1st pregnancy (pre-existing IgG anti-A,B), MILD (phototherapy, rarely exchange), microspherocytes on smear, NEGATIVE or WEAK DAT (w+ to 1+), no prophylaxis. Rh-HDFN: RhD− mother + RhD+ baby, usually 2nd+ pregnancy, SEVERE (fetal anemia, hydrops fetalis, postnatal unconjugated bilirubin >340 µmol/L → kernicterus), nRBCs, STRONGLY POSITIVE DAT (3+ to 4+), prevented by RhIG! Unknown fetal type IUT = Group O RhD-negative, fresh, irradiated, HbS-neg.",
      siValue: "Kernicterus risk: Unconjugated Bilirubin > 340 µmol/L · IUT = O-Neg",
      examTrap:
        "Bonus anti-Kell (K) HDFN trap: Anti-K destroys early fetal erythroid progenitors in marrow → severe fetal anemia with LOWER bilirubin and LOWER reticulocytes than anti-D!",
    },
    {
      category: "Rosette vs. Kleihauer-Betke vs. 2026 Flow Anti-HbF",
      rule: "Rosette Test: Qualitative screen for D+ fetal RBCs in D− mom (sensitive ≥10 mL WB; negative = 1 vial 300 µg RhIG; positive → reflex to quantitation). Kleihauer-Betke (KB): Acid elution at pH 3.2–3.3 (HbA elutes → pale ghosts; acid-resistant HbF → bright pink fetal cells; count 2,000 RBCs; false+ in maternal HPFH, sickle cell, β-thal). 2026 Canada Update: Automated Flow Cytometry anti-HbF (± anti-carbonic anhydrase) in major Canadian centers eliminates manual counting variance & maternal HPFH false positives!",
      siValue: "KB Acid Buffer: pH 3.2–3.3 · Rosette threshold: ≥ 10 mL fetal WB",
      examTrap:
        "Double Rosette Weak D trap: Rosette gives FALSE-NEGATIVE if the BABY is Weak D, and FALSE-POSITIVE if the MOTHER is Weak D — bypass Rosette and go straight to KB or Flow anti-HbF!",
      is2026Update: true,
    },
    {
      category: "Canadian 300 µg (1500 IU) RhIG Dosing & Rounding",
      rule: "Mechanism: Passive IgG anti-D binds fetal D+ RBCs in MATERNAL circulation, inhibiting active anti-D formation. SOGC Schedule: 300 µg (1500 IU) routine at 28 wks + within 72h postpartum (120 µg option <12 wks). 1 vial covers 30 mL fetal WB (15 mL packed RBCs). Formula: mL WB = (% fetal × 50) → Vials = mL ÷ 30 → Decimal <0.5 round DOWN + 1 safety vial | Decimal ≥0.5 round UP + 1 safety vial! Consider IV WinRho if ≥5 vials.",
      siValue: "0.8% → 40 mL → 1.33 → 2 vials · 1.5% → 75 mL → 2.50 → 4 vials",
      examTrap:
        "NEVER give RhIG if mother ALREADY has active immune allo-anti-D! Do NOT confuse weak passive residual anti-D from her 28-week RhIG injection with active immune sensitization — passive residual still gets postpartum RhIG!",
      is2026Update: true,
    },
  ],
  questions: [
    {
      id: "tm3-q1",
      discipline: "transfusion",
      moduleId: "tm-3",
      dacumDomain: "PT",
      dacumCode: "PT-6",
      difficulty: "foundational",
      stem: "Which statement accurately describes the molecular genetics and biochemistry of the Rh blood group system?",
      options: [
        "Three linked glycosyltransferase genes (D, d, and CE) on chromosome 9 attach fucose and galactose residues to RBC membrane lipids.",
        "Two closely linked genes on chromosome 1 — RHD (encoding D) and RHCE (encoding C/c and E/e) — produce non-glycosylated multipass transmembrane proteins, while lowercase 'd' represents absence of the RHD gene rather than a physical antigen.",
        "A single gene on chromosome 6 encodes D, C, c, E, e, and a separate immunogenic 'd' glycoprotein that stimulates naturally occurring IgM anti-d.",
        "The RHD gene is located on the X chromosome and requires FUT1 (H antigen) as a precursor chain before D protein can be expressed on RBCs.",
      ],
      correctIndex: 1,
      analogyRationale:
        "Picture the Twin Security-Badge Factories on Chromosome 1! RHD manufactures the D multipass protein, RHCE right beside it manufactures C/c and E/e on a companion protein, and both are pure non-glycosylated integral membrane proteins (anchored by the independent RHAG glycoprotein from Chromosome 6). Lowercase 'd' is purely a placeholder for an absent/deleted (or nonfunctional pseudogene) RHD locus — there is ZERO 'd' antigen and ZERO anti-d!",
      distractorNotes: [
        "Option A describes ABO/Hh carbohydrate biochemistry on chromosome 9/19 — Rh antigens are pure proteins, not sugars, and there is no 'd' gene.",
        "Option C confuses Chromosome 6 (which houses the independent RHAG regulator gene, not RHD/RHCE) and invents an immunogenic 'd' antigen and IgM anti-d.",
        "Option D is incorrect: Rh inheritance is autosomal codominant on Chromosome 1 (1p36.11), completely independent of FUT1 and the X chromosome.",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 7 (Rh Genetics & Biochemistry); CAMLPR Transfusion DACUM (Feb 2025) PT-6.",
    },
    {
      id: "tm3-q2",
      discipline: "transfusion",
      moduleId: "tm-3",
      dacumDomain: "PT",
      dacumCode: "PT-6",
      difficulty: "foundational",
      stem: "Using Fisher-Race and Wiener Rh nomenclature, which pairing correctly converts the Fisher-Race genotype DCe / dcE into Wiener notation AND identifies the most common D-positive haplotype in White vs. Black populations?",
      options: [
        "R0r' ; most common D-positive haplotype is R2 in White and R1 in Black populations.",
        "R1r\" ; most common D-positive haplotype is Rz in White and R2 in Black populations.",
        "R1R2 ; most common D-positive haplotype is R0 in White and r in Black populations.",
        "R1r\" ; most common D-positive haplotype is R1 (DCe) in White (~42%) and R0 (Dce) in Black (~44%) populations.",
      ],
      correctIndex: 3,
      analogyRationale:
        "Run the 2-second Wiener decoder! First haplotype: DCe has big D (uppercase R) + big C ('1') → R1! Second haplotype: dcE has NO D (lowercase r) + big E (double prime \") → r\"! Together, DCe / dcE = R1r\"! (Watch out: R1R2 would be DCe / DcE, which has TWO big D's!) And lock in the high-yield haplotype frequencies: R1 (DCe) is #1 in White populations (~42%), R0 (Dce) is #1 in Black populations (~44%), and r (dce) is the #1 D-negative haplotype overall!",
      distractorNotes: [
        "Option A translates Dce / dCe (R0r'), not DCe / dcE, and swaps population frequencies.",
        "Option B gets R1r\" right but names ultra-rare Rz (<1%) as the most common White haplotype.",
        "Option C misses the lowercase 'd' in dcE (R2 has big D, whereas r\" has no D!) and lists r (a D-NEGATIVE haplotype) as D-positive!",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 7 (Rh Nomenclature & Frequencies); ML 7111 Topic Checklist; CAMLPR DACUM PT-6.",
    },
    {
      id: "tm3-q3",
      discipline: "transfusion",
      moduleId: "tm-3",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "foundational",
      stem: "Which statement correctly summarizes the immunogenicity hierarchy and serologic behavior of Rh blood group antibodies?",
      options: [
        "Immunogenicity ranks D > c > E > C > e; Rh antibodies are predominantly warm IgG1/IgG3 reacting at 37°C + AHG, ENHANCED by ficin/papain enzymes, exhibit dosage on C/c/E/e (not D), and rarely fix complement.",
        "Immunogenicity ranks D > C > E > c > e; Rh antibodies are naturally occurring IgM agglutinins destroyed by ficin/papain enzymes that cause rapid complement-mediated intravascular hemolysis.",
        "Immunogenicity ranks c > D > e > C > E; Rh antibodies react best at 4°C, fail to cross the placenta, and never cause HDFN.",
        "Immunogenicity ranks D > E > e > C > c; Rh antibodies show classic dosage exclusively on the D antigen and are completely eliminated by DTT treatment.",
      ],
      correctIndex: 0,
      analogyRationale:
        "Remember the Loudest Alarm Hierarchy inside Rh: D > c > E > C > e (little c is the 2nd loudest Rh alarm and causes severe HDFN!). Rh antibodies wear the Warm IgG uniform: red-cell stimulated IgG1/IgG3 reacting at 37°C + AHG, ENHANCED by Ficin/Papain (which trim negatively charged sialic acid while sparing integral Rh proteins), exhibiting DOSAGE on C/c/E/e (why Canadian screening cells include homozygous R1R1 and R2R2 cells — Transfusion 100 Q85!), and rarely fixing complement → extravascular splenic destruction (DHTR & severe HDFN)!",
      distractorNotes: [
        "Option B misorders C ahead of c, misclassifies Rh antibodies as cold IgM destroyed by enzymes, and wrongly claims intravascular complement lysis.",
        "Option C puts c ahead of D and describes cold clinically insignificant antibodies rather than warm IgG Rh antibodies.",
        "Option D gets the immunogenicity order wrong, reverses the dosage rule (D does NOT show classic dosage; C/c/E/e do!), and confuses Rh with Kell/LW (DTT destroys Kell and LW, NOT Rh!).",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 7 (Rh Antibodies); Transfusion 100 Recall Q85; CAMLPR DACUM EI-1, EI-4.",
    },
    {
      id: "tm3-q4",
      discipline: "transfusion",
      moduleId: "tm-3",
      dacumDomain: "EI",
      dacumCode: "EI-2",
      difficulty: "applied",
      stem: "A patient with mild compensated hemolytic anemia (Hb 104 g/L, elevated reticulocytes, increased osmotic fragility, and numerous stomatocytes on the peripheral blood smear) types negative for D, C, c, E, and e, and their plasma reacts 3+ at AHG with all 11 panel cells (autocontrol 0). Molecular testing shows normal RHD and RHCE coding sequences on chromosome 1, but homozygous loss-of-function mutations in RHAG on chromosome 6. What is the diagnosis and antibody specificity?",
      options: [
        "Amorph-type Rhnull syndrome producing anti-D; compatible with any O-negative donor unit.",
        "Bombay (Oh) phenotype producing anti-H; confirm with Ulex europaeus lectin.",
        "Regulator-type Rhnull syndrome producing anti-Rh29 ('anti-total Rh'); missing RhAG membrane scaffolding causes stomatocytosis, and the patient can transmit normal RHD/RHCE genes to offspring while requiring rare Rhnull or autologous RBCs.",
        "Partial D (Category DVI) with warm autoimmune hemolytic anemia; treat with chloroquine diphosphate.",
      ],
      correctIndex: 2,
      analogyRationale:
        "Missing Scaffolding! Because the RHAG glycoprotein on Chromosome 6 anchors the Rh/Band-3 macrocomplex into the RBC lipid bilayer, homozygous RHAG mutations create Regulator-type Rhnull (---/---): the patient inherits and passes normal Chromosome 1 RHD/RHCE genes to their children, yet ZERO Rh proteins can anchor into their own RBCs! Loss of that structural scaffold produces Rhnull syndrome: stomatocytes, increased osmotic fragility, compensated hemolytic anemia, and risk of anti-Rh29 ('anti-total Rh') reacting with all normal RBCs → requires autologous blood or rare Rhnull units via the CBS Rare Blood Program!",
      distractorNotes: [
        "Option A confuses Regulator-type (RHAG mutation on Ch. 6) with Amorph-type (deleted RHD + silent RHCE on Ch. 1), and wrongly states O-negative blood is compatible (O-negative still carries c and e / Rh29!).",
        "Option B describes Bombay (Oh, FUT1 hh) which does NOT cause stomatocytosis or absence of Rh antigens.",
        "Option D ignores the negative autocontrol (ruling out WAIHA) and complete absence of C, c, E, and e.",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 7 (Rhnull Syndrome); CBS Rare Blood Program; CAMLPR DACUM PT-6, EI-2.",
    },
    {
      id: "tm3-q5",
      discipline: "transfusion",
      moduleId: "tm-3",
      dacumDomain: "PT",
      dacumCode: "PT-3",
      difficulty: "applied",
      stem: "An RhD-positive patient's antibody identification panel mimics anti-D (3+ reactivity with D-positive adult cells, 1+ with D-negative adult cells), yet the patient's own RBCs type cleanly 4+ with anti-D. When the MLT treats the panel cells with dithiothreitol (DTT), ALL reactivity completely disappears (drops to 0), and untreated D-positive and D-negative umbilical cord cells react equally strongly (3+). Which antibody is present?",
      options: [
        "Allo-anti-D in a Partial D (Category DVI) patient.",
        "Anti-LW (Landsteiner-Wiener) — LW antigens express more strongly on D-positive than D-negative adult RBCs, react equally on D+/D− cord RBCs, are absent on Rhnull cells, and are DESTROYED by DTT (unlike RhD!).",
        "Anti-G reacting with both D-positive and C-positive RBCs.",
        "Auto-anti-e showing enhanced reactivity with DTT-treated cells.",
      ],
      correctIndex: 1,
      analogyRationale:
        "Classic Blood Bank impersonator unmasked! The LW glycoprotein (encoded on Chromosome 19, dependent on the RhAG complex so Rhnull cells are LW[a−b−]) expresses far more strongly on D-positive adult RBCs than on D-negative adult RBCs — causing auto- or allo-anti-LW to look almost identical to anti-D! Two instant bench proofs catch anti-LW every time: (1) DTT completely DESTROYS LW antigens (reactivity drops to 0), whereas RhD is completely resistant to DTT (stays 4+!), and (2) anti-LW reacts equally strongly with D-positive AND D-negative cord blood cells!",
      distractorNotes: [
        "Option A is ruled out by DTT: true allo-anti-D in a Partial D patient is NOT destroyed by DTT and does NOT react 3+ with D-negative cord cells!",
        "Option C (anti-G) is an Rh antigen resistant to DTT and does not react with D−C− cord cells.",
        "Option D (auto-anti-e) is an Rh antibody resistant to DTT, not destroyed by it.",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 7 (LW Blood Group System vs. Rh); CAMLPR DACUM PT-3, EI-1.",
    },
    {
      id: "tm3-q6",
      discipline: "transfusion",
      moduleId: "tm-3",
      dacumDomain: "PT",
      dacumCode: "PT-6",
      difficulty: "applied",
      stem: "Which statement accurately contrasts Weak D (including the C-in-trans position effect) with Partial D?",
      options: [
        "Weak D is a QUANTITATIVE decrease in intact D antigen sites (e.g., transmembrane/intracellular RHD mutations or C-in-trans R0r' [Dce/dCe]), whereas Partial D (e.g., Category DVI) is a QUALITATIVE loss of extracellular D epitopes that allows the patient to produce allo-anti-D.",
        "Weak D is a QUALITATIVE missing-epitope defect that always makes allo-anti-D, whereas Partial D is a harmless C-in-cis position effect.",
        "Both Weak D and Partial D can be differentiated reliably at Immediate Spin using standard routine tube saline anti-D alone.",
        "The C-in-trans position effect (R0r') permanently mutates the RHD gene so the individual can never pass a normal D antigen to their children.",
      ],
      correctIndex: 0,
      analogyRationale:
        "Dimmer Switch vs. Missing Puzzle Piece! Weak D is QUANTITATIVE — all D epitopes are completely intact, just dimmed down in site number by transmembrane/intracellular mutations or by a big C sitting on the opposite chromosome in trans (R0r' = Dce/dCe, unlike normal C-in-cis R1r = DCe/dce!). Partial D (classically Category DVI) is QUALITATIVE — extracellular D epitopes are physically missing, so exposure to normal D+ RBCs can trigger true allo-anti-D!",
      distractorNotes: [
        "Option B completely swaps the quantitative (Weak D) and qualitative (Partial D) definitions.",
        "Option C is false: routine serology CANNOT distinguish Weak D Types 1–3 from Partial D — that is precisely why 2026 Canadian guidelines require RHD molecular genotyping!",
        "Option D misunderstands Ceppellini's C-in-trans position effect: the RHD gene itself is completely normal and passes normal full-strength D to offspring who do not inherit the trans-C!",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 7 (Weak D & Partial D); SOGC Guideline No. 448; CAMLPR DACUM PT-6.",
    },
    {
      id: "tm3-q7",
      discipline: "transfusion",
      moduleId: "tm-3",
      dacumDomain: "RC",
      dacumCode: "RC-5",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "Under 2026 Canadian SOGC (Guideline No. 448), NAC, and CBS standards, pregnant patients and transfusion recipients with weak/discrepant RhD typing confirmed by RHD genotyping as Weak D Type 1, 2, or 3 have zero clinically significant allo-anti-D risk and are safely managed as RhD-POSITIVE (no RhIG required; safe for RhD-positive RBCs to conserve Canadian O-negative inventory).",
      stem: "A 29-year-old pregnant patient at 14 weeks gestation has discrepant RhD typing on automated gel testing (1+ at IS; negative Rh control; no prior anti-D). Following 2026 Canadian SOGC and NAC guidelines, the lab refers her sample for RHD molecular genotyping, which confirms Weak D Type 1. How should this patient be managed for pregnancy prophylaxis and any future RBC transfusion?",
      options: [
        "Manage strictly as RhD-negative: administer 300 µg RhIG at 28 weeks and postpartum, and transfuse exclusively O-negative RBCs.",
        "Repeat the Weak D test manually at 37°C every trimester and administer double-dose RhIG (600 µg) at 28 weeks.",
        "Withhold all transfusions until after delivery because Weak D Type 1 reacts with both RhD-positive and RhD-negative donor RBCs.",
        "Manage safely as RhD-POSITIVE: NO antenatal or postpartum RhIG is needed, and she may safely receive RhD-positive RBCs if transfusion is required (conserving Canadian O-negative inventory).",
      ],
      correctIndex: 3,
      analogyRationale:
        "Landmark 2026 Canadian clinical update (SOGC Guideline No. 448 / NAC / CBS)! Weak D Types 1, 2, and 3 account for ~80–90% of weak D phenotypes in Canada and keep ALL extracellular D epitopes intact (Dimmer Switch only — zero clinically significant allo-anti-D sensitization!). Confirming Weak D Type 1, 2, or 3 by RHD genotyping safely classifies her as RhD-POSITIVE — sparing her unnecessary human-derived RhIG injections and conserving precious Canadian O-negative red cells!",
      distractorNotes: [
        "Option A applies the pre-genotyping legacy rule (Harmening 2012) that unnecessarily wastes RhIG and scarce O-negative blood on confirmed Weak D Types 1–3.",
        "Option B repeats futile serology and invents a double-dose 28-week RhIG protocol.",
        "Option C is clinically false and dangerous: Weak D Type 1 patients safely accept standard ABO-compatible RhD-positive (or RhD-negative) RBCs.",
      ],
      sourceCitation:
        "SOGC Clinical Practice Guideline No. 448 (2024–2026); NAC & Canadian Blood Services Weak D Genotyping Standards; CAMLPR DACUM PT-6, RC-3, RC-5.",
    },
    {
      id: "tm3-q8",
      discipline: "transfusion",
      moduleId: "tm-3",
      dacumDomain: "EI",
      dacumCode: "EI-5",
      difficulty: "case",
      stem: "Compare two confirmed specimens with valid negative Rh controls (0) that both typed 0 at IS and 2+ at AHG with anti-D: Specimen X is a volunteer whole-blood DONOR unit at Canadian Blood Services, and Specimen Y is a pregnant hospital PATIENT whose RHD genotyping identifies Partial D (Category DVI). How must EACH be classified and managed?",
      options: [
        "Label Donor Unit X as RhD-NEGATIVE; manage Partial D Patient Y as RhD-POSITIVE (no RhIG).",
        "Label Donor Unit X as RhD-NEGATIVE; manage Partial D Patient Y as RhD-NEGATIVE + RhIG.",
        "Label Donor Unit X as RhD-POSITIVE (issue only to D+ recipients); manage Partial D Patient Y as RhD-NEGATIVE (transfuse D− RBCs & give RhIG in pregnancy).",
        "Label Donor Unit X as RhD-POSITIVE; manage Partial D Patient Y as RhD-POSITIVE (no RhIG).",
      ],
      correctIndex: 2,
      analogyRationale:
        "The golden Donor vs. Partial D Patient split! For DONOR Unit X (CSA Z902 / CBS): ANY donor unit testing Weak D positive MUST be labeled RhD-POSITIVE because even reduced D sites can immunize an RhD-negative recipient! For PATIENT Y with confirmed Partial D (Category DVI — Missing Puzzle Piece!): she lacks critical extracellular D epitopes and CAN manufacture allo-anti-D → she MUST be managed strictly as RhD-NEGATIVE (RhD-negative RBCs for transfusion AND routine 28-week + postpartum RhIG!).",
      distractorNotes: [
        "Option A gets BOTH policies dangerously backwards!",
        "Option B risks sensitizing an RhD-negative transfusion recipient by mislabeling a Weak D donor unit as RhD-negative.",
        "Option D treats a Partial D (DVI) patient as RhD-positive — risking allo-anti-D sensitization and future severe HDFN!",
      ],
      sourceCitation:
        "CSA Z902 Blood and Blood Components; SOGC Guideline No. 448; Harmening 6th Ed. Ch. 7; CAMLPR DACUM PT-9, EI-4, EI-5.",
    },
    {
      id: "tm3-q9",
      discipline: "transfusion",
      moduleId: "tm-3",
      dacumDomain: "EI",
      dacumCode: "EI-2",
      difficulty: "case",
      stem: "A 64-year-old patient with newly diagnosed warm autoimmune hemolytic anemia (WAIHA) yields the following manual tube RhD typing results: Anti-D at IS = 0; Anti-D at AHG (Weak D) = 2+; Parallel Rh Control at AHG = 2+; Direct Antiglobulin Test (DAT) = 3+ IgG. How must the MLT interpret this Weak D result and resolve the patient's true RhD status?",
      options: [
        "The Weak D test is INVALID (false-positive due to in vivo IgG coating / DAT+); do NOT report RhD-positive — re-type using a low-protein saline / monoclonal IgM anti-D reagent (IS phase) or dissociate bound IgG with chloroquine diphosphate and confirm a negative control.",
        "Report the patient as Weak D Positive (RhD-positive) because the anti-D AHG reaction reached 2+.",
        "Add IgG-sensitized Coombs check cells to the 2+ anti-D tube to confirm the positive result.",
        "Incubate the anti-D tube at 4°C for 30 minutes to eliminate the warm autoantibody.",
      ],
      correctIndex: 0,
      analogyRationale:
        "Classic DAT+ / Rh Control Weak D Trap! Because warm IgG autoantibodies ALREADY coat this patient's RBCs in vivo (DAT 3+ IgG), adding AHG reagent bridges the coated cells across BOTH the anti-D tube AND the Rh control tube (2+ / 2+)! That renders the Weak D test completely INVALID! Never call an unchecked positive control 'RhD-positive' — switch to a low-protein saline / monoclonal IgM anti-D that agglutinates at Immediate Spin (no AHG needed!) or strip the IgG off gently with chloroquine diphosphate and confirm a clean 0 control!",
      distractorNotes: [
        "Option B falls straight into the false-positive trap and risks giving RhD-positive blood to a truly RhD-negative WAIHA patient!",
        "Option C violates basic AHG bench protocol: IgG check cells are ONLY added to NEGATIVE tube AHG reactions, never to 2+ positive tubes.",
        "Option D (4°C incubation) does not remove in vivo warm IgG coating and risks waking up additional cold autoantibodies!",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 7 (False-Positive Weak D & DAT Interference); CSTM Standards; CAMLPR DACUM PT-3, PT-7, EI-2.",
    },
    {
      id: "tm3-q10",
      discipline: "transfusion",
      moduleId: "tm-3",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "case",
      stem: "Compare two 24-hour-old term newborns in a Canadian nursery. Newborn #1 (first-born infant of a Group O RhD-positive mother; infant is Group A RhD-positive) has mild jaundice (unconjugated bilirubin 195 µmol/L), Hb 148 g/L, prominent microspherocytes on blood smear, and a weak+ DAT. Newborn #2 (second-born infant of a Group A RhD-negative sensitized mother; infant is Group A RhD-positive) has Hb 74 g/L, unconjugated bilirubin 355 µmol/L, numerous nRBCs, and a 4+ DAT. Which pairing accurately characterizes both newborns and safe intrauterine transfusion (IUT) blood selection if fetal blood type is unknown?",
      options: [
        "Newborn #1 = Rh-HDFN (needs urgent exchange transfusion); Newborn #2 = ABO-HDFN; unknown-type IUT = Group AB RhD-positive.",
        "Newborn #1 = ABO-HDFN (Group O mom with naturally occurring IgG anti-A,B, 1st pregnancy, mild, spherocytes, weak/neg DAT); Newborn #2 = Rh-HDFN (2nd pregnancy, severe anemia/kernicterus risk >340 µmol/L, 4+ DAT); unknown-type IUT = Group O RhD-negative (fresh, irradiated, leukoreduced, HbS-negative).",
        "Both newborns have ABO-HDFN; unknown-type IUT = Group O RhD-positive.",
        "Newborn #1 = Kell HDFN (marked by high bilirubin and spherocytes); Newborn #2 = ABO-HDFN; unknown-type IUT = Group AB RhD-negative.",
      ],
      correctIndex: 1,
      analogyRationale:
        "Every textbook marker of ABO-HDFN vs. Rh-HDFN in one Canadian SI case! Newborn #1 is textbook ABO-HDFN: 1st pregnancy, Group O mom (naturally occurring IgG anti-A,B!) + Group A baby, mild jaundice (195 µmol/L), preserved Hb (148 g/L), microspherocytes, and a weak+/negative DAT! Newborn #2 is severe Rh-HDFN: 2nd pregnancy, RhD− mom + RhD+ baby, severe anemia (74 g/L), kernicterus-danger unconjugated bilirubin (355 µmol/L > 340 µmol/L!), nRBCs, and screaming 4+ DAT! And straight from Transfusion 100 Q64: when fetal blood type is unknown for an intrauterine transfusion (IUT), ALWAYS select Group O RhD-negative (fresh, irradiated, leukoreduced, HbS-negative, crossmatch-compatible with maternal plasma)!",
      distractorNotes: [
        "Option A completely swaps ABO-HDFN and Rh-HDFN and chooses fatal AB-positive blood for an IUT!",
        "Option C misses Newborn #2's classic Rh-HDFN presentation and selects O-positive blood for an unknown-type IUT (risking RhD hemolysis!).",
        "Option D misidentifies Newborn #1 as Kell HDFN (anti-K suppresses marrow erythropoiesis, causing severe anemia with LOWER bilirubin and NO spherocytosis!).",
      ],
      sourceCitation:
        "Transfusion 100 Recall Q64; Harmening Modern Blood Banking 6th Ed. Ch. 19 (HDFN); CBS Clinical Guide to Transfusion; CAMLPR DACUM EI-1, EI-5.",
    },
    {
      id: "tm3-q11",
      discipline: "transfusion",
      moduleId: "tm-3",
      dacumDomain: "PT",
      dacumCode: "PT-7",
      difficulty: "applied",
      stem: "Which statement accurately describes the physiologic mechanism, Canadian timing protocol, and key contraindication for Rh Immune Globulin (RhIG)?",
      options: [
        "RhIG crosses the placenta to block fetal bone marrow production of D antigen; it must be given within 12 hours of delivery even if the mother already has high-titer active immune anti-D.",
        "RhIG attaches to maternal RhD-negative RBCs to hide them from fetal antibodies; it is only given postpartum and never antenatally.",
        "RhIG stimulates active maternal B-cell production of protective IgM anti-D; it is contraindicated if the mother received routine 28-week RhIG.",
        "RhIG (passive human IgG anti-D) binds fetal RhD-positive RBCs in the MATERNAL circulation to clear them and inhibit primary anti-D production; routine Canadian prophylaxis is 300 µg (1500 IU) at 28 weeks gestation AND within 72 hours postpartum, and it is NOT indicated if the mother already has ACTIVE immune allo-anti-D.",
      ],
      correctIndex: 3,
      analogyRationale:
        "Stealth Mop-Up Squad! Grounded directly in Transfusion 100 Q76 and Q89 plus Canadian SOGC Guideline No. 448: RhIG is passive IgG anti-D that coats D-positive fetal RBCs inside MATERNAL circulation so macrophages clear them quietly before maternal B-cells mount primary sensitization! In Canada, give 300 µg (1500 IU) at 28 weeks gestation AND within 72 hours postpartum (also used after accidental D+ RBC transfusion in D− females of childbearing potential — Q84!). NEVER give RhIG if the mother ALREADY has active immune allo-anti-D (though weak passive residual anti-D from her 28-week shot DOES still qualify for postpartum RhIG!).",
      distractorNotes: [
        "Option A gets the site of action wrong (RhIG works in MATERNAL circulation, not fetal marrow!), misstates the window (72 hours, not 12), and wrongly gives RhIG to an actively immunized mother.",
        "Option B wrongly says RhIG binds maternal D− RBCs (they have no D!) and omits routine 28-week antenatal prophylaxis.",
        "Option C confuses passive prophylaxis with active vaccination and makes the huge exam error of withholding postpartum RhIG just because passive 28-week RhIG was given!",
      ],
      sourceCitation:
        "Transfusion 100 Recalls Q76, Q84 & Q89; SOGC Guideline No. 448; Harmening 6th Ed. Ch. 19; CAMLPR DACUM PT-7, EI-6.",
    },
    {
      id: "tm3-q12",
      discipline: "transfusion",
      moduleId: "tm-3",
      dacumDomain: "PT",
      dacumCode: "PT-3",
      difficulty: "applied",
      stem: "An RhD-negative mother delivers an infant whose cord blood types 0 at Immediate Spin and 2+ at AHG with anti-D (confirmed Weak D positive newborn, Rh control 0). Why must the MLT BYPASS the qualitative Rosette test and proceed directly to a quantitative Kleihauer-Betke or Flow Cytometry anti-HbF assay?",
      options: [
        "The Rosette test can produce a dangerous FALSE-NEGATIVE result when the newborn's RBCs are Weak D (insufficient D sites to bind anti-D and anchor indicator rosettes) — and conversely produces a FALSE-POSITIVE if the mother herself is Weak D.",
        "The Rosette test only detects ABO-incompatible fetal RBCs and cannot detect RhD-positive fetal RBCs.",
        "A Weak D newborn cannot sensitize an RhD-negative mother, so neither Rosette testing nor RhIG is needed.",
        "The Rosette test destroys fetal HbF with citric acid buffer before indicator cells can attach.",
      ],
      correctIndex: 0,
      analogyRationale:
        "One of the highest-yield methodological limitation questions on CAMLPR (PT-3 / EI-6)! The Rosette test works by coating D-positive fetal RBCs in maternal blood with anti-D, then clustering D-positive indicator cells around them like rose petals. If the BABY is Weak D, fetal cells carry too few D epitopes to anchor indicator rosettes → dangerous FALSE-NEGATIVE Rosette (missing a large bleed!). Conversely, if the MOTHER is Weak D (e.g., Partial D receiving RhIG), anti-D coats all of Mom's own RBCs → useless FALSE-POSITIVE Rosette! Skip Rosette in BOTH Weak D scenarios and go straight to Kleihauer-Betke or Flow Cytometry anti-HbF!",
      distractorNotes: [
        "Option B is backwards: the Rosette test specifically detects RhD-positive fetal RBCs in RhD-negative maternal blood.",
        "Option C is dangerous: just like Weak D donor units, a Weak D newborn's RBCs CAN immunize an RhD-negative mother, so full RhIG prophylaxis and FMH quantitation ARE required!",
        "Option D mixes up the Rosette test with Kleihauer-Betke acid elution (citric acid buffer pH 3.2–3.3 is KB, not Rosette!).",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 19 (Rosette Test Limitations); SOGC Guideline No. 448; CAMLPR DACUM PT-3, EI-6.",
    },
    {
      id: "tm3-q13",
      discipline: "transfusion",
      moduleId: "tm-3",
      dacumDomain: "EI",
      dacumCode: "EI-6",
      difficulty: "case",
      stem: "An unsensitized RhD-negative mother delivers an RhD-positive infant. Her postpartum Rosette screen is POSITIVE. On reflex Kleihauer-Betke acid elution (pH 3.2), the MLT counts 16 bright pink acid-resistant fetal RBCs among 2,000 total RBCs (0.8% fetal cells). Using Canadian standard 300 µg (1500 IU) RhIG vials (1 vial covers 30 mL fetal whole blood), what is the estimated fetal-maternal hemorrhage (FMH) volume and exact number of RhIG vials to administer within 72 hours?",
      options: [
        "20 mL fetal whole blood → 1 vial (300 µg).",
        "40 mL fetal whole blood → 3 vials (900 µg).",
        "40 mL fetal whole blood → 2 vials (600 µg / 3000 IU).",
        "80 mL fetal whole blood → 4 vials (1200 µg).",
      ],
      correctIndex: 2,
      analogyRationale:
        "Work all 3 steps cleanly! Step 1: 16 ÷ 2,000 = 0.008 = 0.8% fetal cells → mL Fetal Whole Blood = 0.8 × 50 = 40 mL! Step 2: Divide by 30 mL per 300 µg vial → 40 ÷ 30 = 1.33 vials! Step 3 (Exact Canadian/AABB Rounding Rule): The decimal 0.33 is LESS than 0.5 → round DOWN to 1, then ADD 1 safety vial → 1 + 1 = 2 vials (600 µg / 3000 IU) within 72 hours! Sanity check: 2 vials cover up to 60 mL fetal whole blood, giving a rock-solid 20 mL safety buffer over the 40 mL bleed!",
      distractorNotes: [
        "Option A forgot that % × 50 gives whole blood (20 mL is fetal PACKED RBCs, not whole blood — and 20 mL packed RBCs still exceeds 1 vial's 15 mL packed RBC capacity!).",
        "Option B wrongly rounded 1.33 UP to 2 before adding 1 safety vial — decimals <0.5 round DOWN + 1!",
        "Option D doubled the fetal percentage (1.6% instead of 0.8%).",
      ],
      sourceCitation:
        "SOGC Guideline No. 448; CSTM Standards; Harmening 6th Ed. Ch. 19 (RhIG Dose Calculation); CAMLPR DACUM EI-6, RC-3.",
    },
    {
      id: "tm3-q14",
      discipline: "transfusion",
      moduleId: "tm-3",
      dacumDomain: "RC",
      dacumCode: "RC-3",
      difficulty: "case",
      stem: "Following an emergency Cesarean delivery complicated by placental abruption, an unsensitized RhD-negative mother delivers an RhD-positive infant. Her Rosette screen is strongly positive, and quantitative FMH testing reports 1.5% fetal cells (30 bright pink fetal RBCs per 2,000 total RBCs). Using Canadian standard 300 µg (1500 IU) RhIG vials, what is the calculated fetal whole blood volume and exact number of vials required within 72 hours?",
      options: [
        "75 mL fetal whole blood → 3 vials (900 µg).",
        "75 mL fetal whole blood → 4 vials (1200 µg / 6000 IU).",
        "75 mL fetal whole blood → 2 vials (600 µg).",
        "37.5 mL fetal whole blood → 2 vials (600 µg).",
      ],
      correctIndex: 1,
      analogyRationale:
        "Master the exact ≥0.5 boundary! Step 1: 30 ÷ 2,000 = 1.5% fetal cells → mL Fetal Whole Blood = 1.5 × 50 = 75 mL! Step 2: Divide by 30 mL per 300 µg vial → 75 ÷ 30 = 2.50 vials! Step 3 (Exact Canadian/AABB Rounding Rule): The decimal 0.50 is GREATER THAN OR EQUAL TO 0.5 → round UP to 3, then ADD 1 safety vial → 3 + 1 = 4 vials (1200 µg / 6000 IU) within 72 hours! Sanity check: 3 vials would only cover 90 mL with a tight 15 mL margin, whereas the ≥0.5 rule adds a full safety cushion (4 vials = 120 mL coverage) against counting error!",
      distractorNotes: [
        "Option A is the #1 exam trap on exact .5 boundaries: it rounded 2.50 up to 3 but FORGOT to add the mandatory +1 safety vial (or wrongly rounded 2.50 down to 2 + 1)!",
        "Option C dangerously under-doses a 75 mL bleed (2 vials only cover 60 mL whole blood!).",
        "Option D calculated 37.5 mL of fetal PACKED RBCs (% × 25) and then mistakenly divided packed RBCs by 30 instead of 15 (37.5 ÷ 15 = 2.50 → still 4 vials!).",
      ],
      sourceCitation:
        "SOGC Guideline No. 448; CSTM Standards; Harmening 6th Ed. Ch. 19 (RhIG Rounding Rule); CAMLPR DACUM EI-6, RC-3.",
    },
    {
      id: "tm3-q15",
      discipline: "transfusion",
      moduleId: "tm-3",
      dacumDomain: "RC",
      dacumCode: "RC-5",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "In 2026 Canada, major hospital reference labs and CBS increasingly utilize automated Flow Cytometry with monoclonal anti-HbF (± anti-carbonic anhydrase) instead of manual Kleihauer-Betke acid elution, eliminating manual counting imprecision and distinguishing true fetal RBCs from maternal adult F-cells in HPFH, sickle cell disease, or β-thalassemia.",
      stem: "An RhD-negative mother with known Hereditary Persistence of Fetal Hemoglobin (HPFH, baseline maternal HbF 18%) delivers an RhD-positive infant after an uncomplicated birth. Her qualitative Rosette screen is NEGATIVE, yet a manual Kleihauer-Betke acid-elution slide ordered in error shows 16% pink acid-resistant cells (which would falsely suggest an 800 mL fetal hemorrhage!). What explains this discrepancy, and what modern 2026 Canadian reference method resolves maternal HbF interference cleanly?",
      options: [
        "The newborn must have suffered a lethal 800 mL hemorrhage and the Rosette test failed due to maternal ABO antibodies; administer 28 vials of RhIG immediately.",
        "Citric acid buffer at pH 3.2 failed to elute maternal HbA because the slide was not warmed to 56°C; repeat the manual KB slide at 56°C.",
        "Manual Kleihauer-Betke cannot easily distinguish true fetal RBCs from maternal adult F-cells in HPFH/sickle cell/β-thalassemia (false-positive KB!); confirm with automated Flow Cytometry using monoclonal anti-HbF (plus anti-carbonic anhydrase to separate adult maternal F-cells from true fetal RBCs), which aligns with the negative Rosette screen!",
        "HPFH converts maternal RhD-negative RBCs into Weak D RBCs; order RHD genotyping before giving any RhIG.",
      ],
      correctIndex: 2,
      analogyRationale:
        "Brilliant 2026 Canadian clinical synthesis! Manual Kleihauer-Betke acid elution stains ANY red blood cell containing elevated HbF bright pink — so mothers with HPFH, sickle cell disease on hydroxyurea, or β-thalassemia produce dramatic FALSE-POSITIVE KB counts (and an 800 mL hemorrhage would exceed a term newborn's entire ~250–300 mL total blood volume!). Modern Canadian tertiary reference labs resolve this cleanly with automated Flow Cytometry (anti-HbF paired with anti-carbonic anhydrase, since adult maternal F-cells express adult carbonic anhydrase while fetal RBCs do not!), confirming no massive bleed alongside the negative Rosette screen so she safely receives 1 standard 300 µg vial!",
      distractorNotes: [
        "Option A misses physiologic impossibility (a newborn only has ~250–300 mL of total blood!) and would dangerously overdose 28 vials of RhIG.",
        "Option B invents a 56°C KB procedure — KB acid elution runs at 37°C with citric acid-phosphate buffer pH 3.2–3.3 and still cannot separate HPFH from fetal HbF.",
        "Option D confuses hemoglobinopathy genetics (globin chains on Ch. 11) with RhD surface protein genetics (Ch. 1).",
      ],
      sourceCitation:
        "SOGC Guideline No. 448 (2024–2026); CBS Clinical Guide to Transfusion (FMH Quantitation); Harmening 6th Ed. Ch. 19; CAMLPR DACUM PT-3, EI-2, RC-5.",
    },
  ],
  sources: [
    "CAMLPR Transfusion Medicine DACUM Competency Profile (Feb 2025): PT-1, PT-3, PT-6, PT-7, PT-9, EI-1, EI-2, EI-4, EI-5, EI-6, RC-1, RC-3, RC-5",
    "Harmening D.M., Modern Blood Banking & Transfusion Practices, 6th Ed. (2012) — Chapter 7 (The Rh Blood Group System) & Chapter 19 (HDFN)",
    "SOGC Clinical Practice Guideline No. 448: Prevention of RhD Alloimmunization (2024–2026 Canadian Standard)",
    "National Advisory Committee on Blood and Blood Products (NAC), CSA Z902, CSTM Standards & Canadian Blood Services Clinical Guide to Transfusion (Weak D RHD Genotyping, O-Negative Conservation & Flow Anti-HbF)",
    "OCR-Verified Transfusion 100 Exam Recalls (Q64, Q76, Q84, Q85, Q89) & ML 7111 Transfusion Science Checklist",
  ],
};
