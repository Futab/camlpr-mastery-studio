import type { StudyModule } from "@/types/portal";

export const TM8_MODULE: StudyModule = {
  id: "tm-8",
  code: "TM-8",
  discipline: "transfusion",
  order: 8,
  title: "Transfusion Reactions, AIHA & Canadian Hemovigilance (TTISS)",
  subtitle:
    "AHTR vs. DHTR vs. TRALI vs. TACO vs. FNHTR vs. Septic immediate stop-transfusion flowchart & TTISS reporting.",
  status: "ready",
  releasePhase: 5,
  estimatedMinutes: 90,
  dacumDomains: ["EI", "RC", "SF", "PR"],
  dacumSummary:
    "EI-1, EI-2, EI-4, EI-6 · RC-1, RC-3, RC-5, RC-7 · SF-1, SF-3, SF-6 · PR-1, PR-3, PR-5 (Feb 2025 CAMLPR Transfusion DACUM)",
  audioUrl: "/audio/tm-8.mp3",
  audioDurationSec: 1560,
  podcastChapters: [
    {
      index: 0,
      title: "Pull the Fire Alarm: Universal STOP Protocol, 3 Immediate Checks & AHTR",
      startSec: 0,
      analogyId: "tm8-a1",
      treeId: "tm8-tree-1",
      summary:
        "The universal bedside STOP-transfusion rule with 0.9% normal saline KVO, the 3 mandatory immediate Blood Bank checks (Clerical, Visual Hemolysis, Post-Tx DAT), clerical/WBIT ABO mismatch, and intravascular AHTR with DIC and renal failure.",
    },
    {
      index: 1,
      title: "The Sleeper Alarm: Delayed Hemolytic Reactions (Anti-Jkᵃ), TA-GVHD & PTP",
      startSec: 260,
      analogyId: "tm8-a1",
      treeId: "tm8-tree-2",
      summary:
        "Anamnestic IgG DHTR 5–14 days post-transfusion (classic Anti-Jkᵃ, mixed-field DAT+, spherocytes, ↓Hb), DSTR vs. DHTR, fatal TA-GVHD prevention with CSA Z902 irradiated RBCs (14d/28d) and CBS PR platelets, and anti-HPA-1a PTP.",
    },
    {
      index: 2,
      title: "Pulmonary & Non-Hemolytic Crises: TACO vs. TRALI, Septic, FNHTR & Anaphylaxis",
      startSec: 520,
      analogyId: "tm8-a2",
      treeId: "tm8-tree-1",
      summary:
        "Differentiating TACO (#1 fatal reaction in Canada/TTISS: hypertension, ↑↑BNP, diuretics) vs. TRALI (donor anti-HLA/HNA, hypotension, normal BNP, CBS male-only plasma), Septic contamination & CBS 2026 INTERCEPT PR platelets, leukoreduction for FNHTR, mild urticaria resumption, and IgA-deficiency anaphylaxis.",
    },
    {
      index: 3,
      title: "Friendly Fire on the DAT: Warm AIHA, CAD, PCH (Donath-Landsteiner) & Drug AIHA",
      startSec: 780,
      analogyId: "tm8-a3",
      treeId: "tm8-tree-2",
      summary:
        "Warm AIHA (IgG ± C3d, panreactive eluate), Cold Agglutinin Disease (IgM anti-I, C3d-only DAT), Paroxysmal Cold Hemoglobinuria (biphasic IgG Donath-Landsteiner anti-P), and all 4 Drug-Induced AIHA mechanisms.",
    },
    {
      index: 4,
      title: "HDFN (ABO, RhD, Kell) & 2026 Canadian Hemovigilance (TTISS & Health Canada)",
      startSec: 1040,
      analogyId: "tm8-a3",
      treeId: "tm8-tree-2",
      summary:
        "ABO vs. RhD vs. Kell (erythropoiesis suppression) HDFN, 300 µg RhIG & cord DAT weak-D trap, intrauterine transfusion specs, PHAC TTISS national surveillance, Health Canada Blood Regulations, and CBS Lookback vs. Traceback.",
    },
    {
      index: 5,
      title: "5-Question CAMLPR Rapid-Fire Transfusion Reactions, AIHA & TTISS Drill",
      startSec: 1300,
      analogyId: "tm8-a1",
      treeId: "tm8-tree-1",
      summary:
        "Five high-yield oral bench cases testing AHTR immediate checks, TACO vs. TRALI bedside triage, Anti-Jkᵃ DHTR, PCH Donath-Landsteiner hemolysis, and Canadian TTISS / CBS Traceback reporting.",
    },
  ],
  podcastTranscript: [
    // CHAPTER 0: Pull the Fire Alarm: Universal STOP Protocol, 3 Immediate Checks & AHTR (Turns 1-10)
    {
      id: "tm8-t01",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Welcome to Transfusion Medicine Module Eight, our grand finale of the Transfusion series! Today we cover acute and delayed transfusion reactions, autoimmune hemolytic anemias, hemolytic disease of the fetus and newborn, and twenty twenty-six Canadian hemovigilance under T T I S S and Health Canada. Picture a fire alarm pull-station beside every hospital bed!",
    },
    {
      id: "tm8-t02",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Great mental picture, Dr. Maya! When a nurse calls the blood bank because a patient develops sudden fever, crushing flank pain, or shortness of breath fifteen minutes into a red cell unit, every second counts. What is the universal step-one rule for every suspected transfusion reaction?",
    },
    {
      id: "tm8-t03",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "STOP the transfusion immediately! Never slow the drip down to watch and wait! Keep the intravenous line open strictly with zero point nine percent normal saline using fresh tubing, check vitals and bedside identity, notify the physician and blood bank right away, and return the clamped bag, tubing, tags, and fresh post-transfusion E D T A and clotted samples!",
    },
    {
      id: "tm8-t04",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Stop the unit, keep the line open with normal saline, verify patient identity at the bedside, alert both physician and blood bank, and send back the unit plus freshly drawn post-transfusion tubes! Once that bag hits our bench, what are the three mandatory immediate laboratory checks every Canadian M L T performs first?",
    },
    {
      id: "tm8-t05",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Think like an air-crash investigator running a three-point cockpit checklist! Check one is the Clerical Check: inspect every label, armband identifier, compatibility tag, donor number, and A B O group for mismatches or Wrong Blood in Tube errors. Why do we run the clerical check before even spinning a tube?",
    },
    {
      id: "tm8-t06",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Because human clerical error, specifically transfusing A B O-incompatible red cells from patient misidentification or a mislabeled specimen, is the number one cause of fatal Acute Hemolytic Transfusion Reactions! And if two patients got swapped on the ward, catching that error in sixty seconds saves a second patient down the hall!",
    },
    {
      id: "tm8-t07",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Pure patient safety! Check two is the Visual Plasma Hemolysis Check: centrifuge the fresh post-transfusion E D T A tube and compare plasma color directly against the pre-transfusion specimen. Pink or red plasma screams free hemoglobin from intravascular hemolysis! And check three is the Post-Transfusion Direct Antiglobulin Test, or D A T, compared directly against the pre-transfusion D A T!",
    },
    {
      id: "tm8-t08",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Now trace what happens when a Group O patient accidentally receives Group A red blood cells in an Acute Hemolytic Transfusion Reaction, or A H T R. Why does this explode so rapidly compared to other blood group mismatches?",
    },
    {
      id: "tm8-t09",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Group O plasma carries potent naturally occurring pentameric I g M anti-A and anti-A,B! It latches onto donor Group A red cells and fires the classical complement cascade straight to the C five b through C nine membrane attack complex, blasting red cells open inside the bloodstream! Complement anaphylatoxins trigger shock, hypotension, fever, flank pain, and oozing from intravenous sites!",
    },
    {
      id: "tm8-t10",
      speaker: "Sam",
      chapterIndex: 0,
      text: "And the Canadian S I lab signature of intravascular A H T R is unmistakable: pink hemoglobinemia, dark hemoglobinuria, plummeting haptoglobin below zero point three zero grams per liter, rising indirect bilirubin above seventeen micromoles per liter, soaring L D H, and progression to disseminated intravascular coagulation, or D I C, and acute renal failure!",
    },

    // CHAPTER 1: The Sleeper Alarm: Delayed Hemolytic Reactions (Anti-Jka), TA-GVHD & PTP (Turns 11-20)
    {
      id: "tm8-t11",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Now compare that instant A H T R blast with the sleeper alarm: the Delayed Hemolytic Transfusion Reaction, or D H T R! A patient with a negative pre-transfusion screen receives two compatible units, goes home fine, and returns nine days later with an unexpected hemoglobin drop, mild jaundice, and spherocytes on the smear. What just happened?",
    },
    {
      id: "tm8-t12",
      speaker: "Sam",
      chapterIndex: 1,
      text: "An anamnestic secondary I g G immune response! A prior transfusion or pregnancy sensitized that patient years ago, and the antibody faded below detectable limits. Re-exposure to antigen-positive donor cells woke up memory B cells, pumping out high-titer I g G within five to fourteen days! Which antibody is the classic C A M L P R exam culprit?",
    },
    {
      id: "tm8-t13",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Kidd system anti-J k a is the undisputed champion of delayed hemolytic reactions, alongside anti-J k b, Rh anti-E and anti-c, Duffy anti-F y a, and Kell anti-K! Because newly boosted I g G coats ONLY surviving donor cells while sparing the patient's own antigen-negative cells, the post-transfusion D A T classically shows mixed-field agglutination!",
    },
    {
      id: "tm8-t14",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Mixed-field positive post-transfusion D A T! Running an acid eluate off those sensitized red cells isolates pure anti-J k a even before plasma titers peak! Wait: how do we separate a Delayed Hemolytic Transfusion Reaction from a Delayed Serologic Transfusion Reaction, or D S T R?",
    },
    {
      id: "tm8-t15",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "In both, a new alloantibody and positive post-transfusion D A T appear days after transfusion. In D S T R, there is NO hemolysis: hemoglobin, bilirubin, and L D H stay normal. In D H T R, extravascular splenic destruction drops hemoglobin while raising indirect bilirubin, L D H, spherocytes, and reticulocytes! Either way, flag lifelong antigen-negative blood in the L I S!",
    },
    {
      id: "tm8-t16",
      speaker: "Sam",
      chapterIndex: 1,
      text: "That is why Canadian C S A Z nine oh two mandates historical L I S record checks before every transfusion! Now cover two rare but deadly delayed non-hemolytic reactions that examiners love testing: Transfusion-Associated Graft-Versus-Host Disease, or T A G V H D, and Post-Transfusion Purpura, or P T P!",
    },
    {
      id: "tm8-t17",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "T A G V H D strikes one to four weeks after receiving cellular blood containing viable donor T lymphocytes. When an immunocompromised recipient, such as a stem cell transplant or fludarabine patient, or a recipient of H L A-similar blood from a blood relative cannot reject those donor T cells, they engraft and attack skin, gut, liver, and bone marrow!",
    },
    {
      id: "tm8-t18",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Fever, rash, watery diarrhea, liver dysfunction, and fatal pancytopenia with mortality exceeding ninety percent! Crucial Canadian exam trap: does universal pre-storage leukoreduction prevent T A G V H D?",
    },
    {
      id: "tm8-t19",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "NO! Enough viable T cells slip past leukoreduction filters to cause fatal T A G V H D! Prevention requires twenty-five Gray irradiation, and lock in Canadian C S A Z nine oh two irradiated red cell expiry: fourteen days post-irradiation OR twenty-eight days from collection, whichever comes first! Plus, Canadian Blood Services INTERCEPT pathogen-reduced platelets already inactivate T cells without extra gamma irradiation!",
    },
    {
      id: "tm8-t20",
      speaker: "Sam",
      chapterIndex: 1,
      text: "And lock in Post-Transfusion Purpura, or P T P: five to twelve days after a platelet-containing unit, a multiparous woman develops severe thrombocytopenia below ten times ten to the ninth per liter driven by anti-H P A one a destroying even her own antigen-negative platelets! Treat with high-dose I V I G, never random donor platelets!",
    },

    // CHAPTER 2: Pulmonary & Non-Hemolytic Crises: TACO vs. TRALI, Septic, FNHTR & Anaphylaxis (Turns 21-30)
    {
      id: "tm8-t21",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Now step into Analogy Two: Six Non-Hemolytic Cabin Emergencies! Here our clerical check is spotless, plasma is clear yellow, and post-transfusion D A T is negative, yet the patient is in acute danger. Start with the two pulmonary heavyweights occurring within six hours of transfusion: T A C O versus T R A L I!",
    },
    {
      id: "tm8-t22",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Every Canadian transfusion exam contrasts T A C O and T R A L I side by side! Both cause acute dyspnea, hypoxemia, and bilateral lung infiltrates on chest X-ray within six hours. How does the Flooded Pipe versus Smoke-Triggered Sprinklers analogy separate them instantly?",
    },
    {
      id: "tm8-t23",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "T A C O, Transfusion-Associated Circulatory Overload, is a Flooded Pipe! Infusing too much volume too rapidly into an elderly, heart failure, or renal patient drives hydrostatic pulmonary edema. Look for HYPERTENSION, jugular venous distension, positive fluid balance, markedly elevated B N P, and rapid relief with intravenous loop diuretics! T A C O is the NUMBER ONE cause of transfusion-related mortality in Canada under T T I S S!",
    },
    {
      id: "tm8-t24",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Whereas T R A L I, Transfusion-Related Acute Lung Injury, is Smoke-Triggered Sprinklers flooding healthy lungs with zero volume overload! Donor anti-H L A or anti-H N A antibodies activate primed pulmonary neutrophils, triggering non-cardiogenic capillary leak! T R A L I presents within six hours with acute hypoxemia, bilateral white-out infiltrates, HYPOTENSION, normal B N P, no jugular distension, and zero diuretic response!",
    },
    {
      id: "tm8-t25",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Spot on! Remember two vital Canadian T R A L I facts: report every suspected T R A L I case immediately to Canadian Blood Services and T T I S S so implicated donors undergo anti-H L A and anti-H N A testing and deferral! Second, how did Canadian Blood Services slash plasma-associated T R A L I nationwide?",
    },
    {
      id: "tm8-t26",
      speaker: "Sam",
      chapterIndex: 2,
      text: "With the Canadian male-only and nulliparous female plasma policy, since previously pregnant donors far more often carry anti-H L A and anti-H N A antibodies! Now hit Cabin Emergency Three: Septic Bacterial Contamination!",
    },
    {
      id: "tm8-t27",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Septic contamination is acute food poisoning straight into the vein: fever jumping more than two degrees Celsius, violent rigors, and septic shock! Historically, platelets carried the highest septic risk at twenty to twenty-four degrees Celsius from Gram-positive skin flora like Staphylococcus and Bacillus, while cold red cells harbor psychrophilic Gram-negative rods like Yersinia enterocolitica, Serratia, and Pseudomonas!",
    },
    {
      id: "tm8-t28",
      speaker: "Sam",
      chapterIndex: 2,
      text: "In twenty twenty-six Canada, Canadian Blood Services transitioned fully to seven-day INTERCEPT pathogen-reduced platelets using amotosalen plus ultraviolet A, dramatically slashing septic platelet risk! Still, for any suspected septic unit, immediately run Gram stain and blood cultures on BOTH patient and bag, start broad-spectrum antibiotics, QUARANTINE every co-component from that donation, and notify Canadian Blood Services!",
    },
    {
      id: "tm8-t29",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Next, compare Febrile Non-Hemolytic Transfusion Reaction, or F N H T R, with allergic reactions. F N H T R causes a temperature rise of at least one degree Celsius with chills from donor leukocyte cytokines or recipient anti-H L A antibodies, and plummeted in Canada after universal pre-storage leukoreduction below five million white cells per unit! Always exclude A H T R and sepsis first!",
    },
    {
      id: "tm8-t30",
      speaker: "Sam",
      chapterIndex: 2,
      text: "And remember Transfusion one hundred Question thirty! Mild Allergic Urticaria, localized hives and itching ONLY with normal vitals, no fever, and negative hemolysis and D A T, is the ONLY reaction where pausing, giving an antihistamine, and cautiously resuming is permitted! Conversely, severe Anaphylaxis strikes after a few milliliters with shock and bronchospasm from anti-I g A in I g A-deficient patients: give epinephrine and future WASHED red cells or I g A-deficient components!",
    },

    // CHAPTER 3: Friendly Fire on the DAT: Warm AIHA, CAD, PCH (Donath-Landsteiner) & Drug AIHA (Turns 31-40)
    {
      id: "tm8-t31",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Entering Analogy Three: Friendly Fire on the D A T! A positive D A T without a mismatched unit often signals Autoimmune Hemolytic Anemia, or A I H A, where the patient's own immune system attacks self red cells! Let us master all four classic A I H A profiles for the C A M L P R exam.",
    },
    {
      id: "tm8-t32",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Profile One is Warm A I H A, roughly seventy percent of cases, either idiopathic or secondary to chronic lymphocytic leukemia or lupus. Warm I g G autoantibodies react best at thirty-seven degrees Celsius, causing a positive D A T for I g G alone or I g G plus C three d, splenic spherocytes, and a panreactive acid eluate across all panel cells!",
    },
    {
      id: "tm8-t33",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Remember our Module Five adsorption rule: warm autoadsorption or differential alloadsorption strips away the autoantibody strictly to detect hidden clinically significant underlying alloantibodies! Now jump to Profile Two: Cold Agglutinin Disease, or C A D!",
    },
    {
      id: "tm8-t34",
      speaker: "Sam",
      chapterIndex: 3,
      text: "In Cold Agglutinin Disease, high-titer cold I g M auto-anti-I, reacting strongly with adult cells and zero with cord cells after Mycoplasma pneumoniae or B-cell lymphoma, or anti-i in Epstein-Barr mononucleosis, binds red cells in cool extremities! Once cells return to thirty-seven degrees Celsius, cold I g M detaches, leaving ONLY complement C three d stuck on the membrane!",
    },
    {
      id: "tm8-t35",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "So the classic monospecific D A T of Cold Agglutinin Disease is anti-I g G NEGATIVE and anti-C three d POSITIVE! On the C B C you see red cell clumping with a falsely elevated M C H C fixed by warming to thirty-seven degrees, and on the bench you use thirty-seven degree prewarming or a blood warmer! Now cover Profile Three: Paroxysmal Cold Hemoglobinuria, or P C H!",
    },
    {
      id: "tm8-t36",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Never confuse P C H with Cold Agglutinin Disease! Even though both are cold-triggered and give a C three d-only positive D A T, P C H is caused by a BIPHASIC I g G autoantibody called the Donath-Landsteiner antibody with anti-P specificity! It classically strikes young children right after a viral upper respiratory infection!",
    },
    {
      id: "tm8-t37",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Why is Donath-Landsteiner anti-P biphasic? In phase one it binds P-positive red cells in the COLD at four degrees Celsius, and in phase two it activates full complement-mediated intravascular hemolysis upon WARMING to thirty-seven degrees Celsius! In the lab, incubating serum, P-positive cells, and complement at four degrees then warming to thirty-seven produces brisk hemolysis, while the continuous thirty-seven degree control stays clear!",
    },
    {
      id: "tm8-t38",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Binds at four degrees, lyses at thirty-seven degrees, biphasic I g G anti-P, Donath-Landsteiner positive! Now finish our Friendly Fire quartet with Profile Four: the four classic mechanisms of Drug-Induced positive D A T and hemolytic anemia!",
    },
    {
      id: "tm8-t39",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Mechanism one is Drug Adsorption, or Hapten type, classically high-dose penicillin coating red cells: I g G D A T is positive, extravascular hemolysis occurs, and the eluate reacts ONLY with penicillin-coated cells! Mechanism two is Immune Complex, or Ternary type, seen with ceftriaxone or quinidine: tiny drug doses spark explosive complement-mediated intravascular hemolysis with a C three d-positive D A T!",
    },
    {
      id: "tm8-t40",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Mechanism three is True Drug-Induced Autoantibody, classically methyldopa or fludarabine: I g G D A T is positive with a panreactive eluate identical to Warm A I H A even without drug present! And Mechanism four is Non-Immunologic Protein Adsorption, classically first-generation cephalosporins altering the red cell membrane so proteins stick nonspecifically: positive D A T, NEGATIVE eluate, and ZERO hemolysis!",
    },

    // CHAPTER 4: HDFN (ABO, RhD, Kell) & 2026 Canadian Hemovigilance (TTISS & Health Canada) (Turns 41-50)
    {
      id: "tm8-t41",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Now cross over to Maternal Border Patrols: Hemolytic Disease of the Fetus and Newborn, or H D F N! Whenever maternal I g G crosses the placenta against paternal fetal antigens, H D F N results. Compare the big three: A B O, Rh D, and Kell H D F N!",
    },
    {
      id: "tm8-t42",
      speaker: "Sam",
      chapterIndex: 4,
      text: "A B O H D F N occurs almost exclusively when a Group O mother carries a Group A or B infant because Group O mothers naturally have I g G anti-A,B! That means A B O H D F N CAN occur in the very FIRST pregnancy! It is usually mild, managed with phototherapy, shows prominent microspherocytes on the blood film, and gives a weak or negative cord D A T!",
    },
    {
      id: "tm8-t43",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "By contrast, Rh D H D F N affects an Rh D-negative mother previously sensitized to D, causing severe anemia, hydrops fetalis, high unconjugated bilirubin risking kernicterus, nucleated red cells, and a strongly positive three-plus to four-plus cord D A T! Catch the classic Transfusion one hundred Question ninety-one cord blood trap!",
    },
    {
      id: "tm8-t44",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Question ninety-one! If washed cord cells test negative with anti-D at immediate spin AND have a three-plus positive D A T from heavy maternal anti-D coating, you CANNOT run a weak D test because A H G will falsely agglutinate the already-bound maternal antibody! Report that Rh type cannot be determined reliably by routine weak D!",
    },
    {
      id: "tm8-t45",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "And remember Canadian S O G C prophylaxis: give three hundred micrograms of Rh I G to unsensitized Rh D-negative mothers at twenty-eight weeks and within seventy-two hours after delivering an Rh D-positive infant, quantifying fetomaternal hemorrhage by Kleihauer-Betke or flow cytometry! Now what makes Kell anti-K H D F N completely unique?",
    },
    {
      id: "tm8-t46",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Maternal anti-K targets early erythroid progenitors inside fetal bone marrow, actively SUPPRESSING erythropoiesis! That produces severe fetal anemia with surprisingly LOW reticulocytes and mild bilirubin! And for an intrauterine transfusion when fetal blood type is unknown, remember Question sixty-four: issue Group O Rh D-negative, K-negative, irradiated, leukoreduced C M V-safe, hemoglobin S-negative red cells less than seven days old!",
    },
    {
      id: "tm8-t47",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Every single I U T requirement locked in! Now close Chapter Four with our twenty twenty-six Canadian Hemovigilance pillar: the National Aviation Safety Board of blood banking! How do T T I S S and Health Canada Blood Regulations safeguard Canadian patients?",
    },
    {
      id: "tm8-t48",
      speaker: "Sam",
      chapterIndex: 4,
      text: "T T I S S is the Transfusion Transmitted Injuries Surveillance System led by the Public Health Agency of Canada with provincial blood coordinating offices! Hospitals report moderate, severe, and fatal reactions like T A C O, T R A L I, A H T R, D H T R, anaphylaxis, and sepsis with severity and imputability grades so national safety policies save lives!",
    },
    {
      id: "tm8-t49",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "And under federal Health Canada Blood Regulations, hospitals and blood establishments have legally mandatory reporting duties for serious or unexpected adverse reactions and fatal or serious errors and accidents, including urgent twenty-four-hour notice for fatalities plus formal written investigation reports! Now nail one last distinction: Canadian Blood Services Lookback versus Traceback!",
    },
    {
      id: "tm8-t50",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Easy rule: Lookback starts with the DONOR, and Traceback starts with the RECIPIENT! In Lookback, a repeat donor tests positive today for H I V, hepatitis C, or hepatitis B, so Canadian Blood Services looks back to notify prior recipients! In Traceback, a recipient develops an infection or T R A L I, so hospitals alert Canadian Blood Services to trace implicated donors for deferral and co-component quarantine!",
    },

    // CHAPTER 5: 5-Question CAMLPR Rapid-Fire Transfusion Reactions, AIHA & TTISS Drill (Turns 51-60)
    {
      id: "tm8-t51",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Time for our five-question C A M L P R rapid-fire drill! Question One: Fifteen minutes into an R B C unit, a patient develops chills, flank pain, and hypotension. Transfusion stops and normal saline starts. Name the three mandatory immediate Blood Bank checks and the number one cause of fatal A H T R!",
    },
    {
      id: "tm8-t52",
      speaker: "Sam",
      chapterIndex: 5,
      text: "The three immediate checks are the Clerical Identification Check, the Visual Plasma Hemolysis Check comparing post-transfusion to pre-transfusion plasma, and the Post-Transfusion D A T compared to pre-transfusion! And the number one cause of fatal A H T R is clerical error, such as Wrong Blood in Tube or bedside misidentification causing an A B O mismatch!",
    },
    {
      id: "tm8-t53",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "One for one! Question Two: An eighty-year-old heart failure patient develops acute dyspnea and bilateral infiltrates two hours after her second red cell unit. Clerical, hemolysis, and D A T checks are negative. Blood pressure surges to one hundred eighty over one hundred with distended neck veins and B N P eighteen hundred nanograms per liter. T R A L I or T A C O, and what is its Canadian T T I S S rank?",
    },
    {
      id: "tm8-t54",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Classic T A C O, Transfusion-Associated Circulatory Overload! Hypertension, distended neck veins, soaring B N P, and rapid response to diuretics separate T A C O cleanly from hypotensive, normal-B N P T R A L I! And T A C O is the number one cause of transfusion-related mortality reported in Canada under T T I S S!",
    },
    {
      id: "tm8-t55",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Two for two! Question Three: Ten days after two red cell units, a patient's hemoglobin falls from one hundred five to seventy-nine grams per liter with spherocytes, elevated indirect bilirubin, and a mixed-field positive I g G D A T. Name the reaction, classic antibody culprit, and mandatory L I S action!",
    },
    {
      id: "tm8-t56",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Delayed Hemolytic Transfusion Reaction driven by an anamnestic secondary I g G response! Classic culprit: Kidd anti-J k a! Confirm via plasma panel and acid eluate, enter a lifelong J k a-negative red cell flag in the L I S, and perform full A H G crossmatches forever even if future screens turn negative!",
    },
    {
      id: "tm8-t57",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Three for three! Question Four: A four-year-old child recovering from a viral illness plays in winter snow and passes dark red urine. Hemoglobin drops to sixty-eight grams per liter, and monospecific D A T is zero for anti-I g G and two-plus for anti-C three d. Name the condition, confirmatory test, and antibody class and specificity!",
    },
    {
      id: "tm8-t58",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Paroxysmal Cold Hemoglobinuria, or P C H! Confirm it with the Donath-Landsteiner test, detecting a biphasic I g G auto-anti-P that binds red cells at four degrees Celsius and triggers complement-mediated intravascular hemolysis upon warming to thirty-seven degrees Celsius!",
    },
    {
      id: "tm8-t59",
      speaker: "Dr. Maya",
      chapterIndex: 5,
      text: "Four for four! Final Question Five: During a platelet infusion, a patient spikes a two point five degree Celsius fever with rigors and septic shock. Hemolysis and D A T are negative. What immediate bench and inventory actions are mandatory, and which twenty twenty-six Canadian Blood Services innovation slashed platelet sepsis nationwide?",
    },
    {
      id: "tm8-t60",
      speaker: "Sam",
      chapterIndex: 5,
      text: "Run immediate Gram stain and blood cultures on BOTH patient and bag, quarantine all remaining co-components from that donation, alert Canadian Blood Services for donor Traceback, and report to T T I S S and Health Canada! Nationwide, Canadian Blood Services seven-day INTERCEPT pathogen-reduced platelets slashed septic platelet contamination while preventing T A G V H D! Now crush those fifteen questions!",
    },
  ],
  analogies: [
    {
      id: "tm8-a1",
      title: "STOP-Transfusion Emergency Triage & Hemolytic Reactions (AHTR vs. DHTR)",
      metaphorTitle: "The Fire Alarm Pull-Station & Three-Point Crash Investigation",
      everydayParallel:
        "When smoke pours from an airplane engine, nobody turns the throttle down to 'see what happens'—you immediately pull the fire alarm (STOP the transfusion!), open the emergency oxygen line (keep IV open with 0.9% normal saline!), call the captain and control tower (notify physician & Blood Bank!), and preserve the black box (return the clamped bag, tubing, tags, and fresh post-transfusion EDTA/clot tubes!). Then blood bank crash investigators run 3 mandatory checks before anything else: (1) check the passenger manifest for swapped boarding passes (Clerical Check — #1 cause of fatal AHTR!), (2) look for shattered glass in the cabin (Visual Plasma Hemolysis Check vs. pre-transfusion), and (3) scan for antibody stickers on red cells (Post-Transfusion DAT vs. pre-transfusion). An AHTR is an instant engine explosion (IgM ABO complement blast right inside the bloodstream!), whereas a DHTR is a time-delay sleeper alarm waking up 5–14 days later when memory B cells suddenly pump out IgG Anti-Jkᵃ against surviving donor RBCs!",
      labReality:
        "Universal Immediate Action: STOP transfusion immediately → keep IV open with 0.9% normal saline (fresh tubing) → verify bedside patient/unit ID → notify physician & Blood Bank → return bag/tubing + fresh post-tx EDTA & clot tubes. Mandatory 3 Immediate Lab Checks: (1) Clerical Check (detects WBIT / ABO misidentification — #1 cause of fatal AHTR), (2) Visual Hemolysis Check (post-tx vs. pre-tx plasma for pink/red hemoglobinemia), (3) Post-Tx DAT (vs. pre-tx). AHTR: IgM anti-A/B activates classical complement (C5b–C9) → intravascular hemolysis, fever/chills, flank pain, hypotension, hemoglobinemia/hemoglobinuria, ↓haptoglobin (<0.30 g/L), ↑indirect bilirubin (>17 µmol/L), ↑LDH, DIC, and acute renal failure. DHTR: Anamnestic secondary IgG response 5–14 days post-tx (classic Anti-Jkᵃ; also Rh, Duffy, Kell) → extravascular splenic/hepatic hemolysis, unexpected ↓Hb, mild jaundice, spherocytes, mixed-field post-tx DAT(+), positive acid eluate, requiring a LIFELONG Ag-negative LIS flag (contrast DSTR = new alloAb/DAT+ with NO hemolysis).",
      svgType: "transfusion-reactions-ttiss",
      keyTakeaways: [
        "UNIVERSAL RULE: STOP transfusion immediately, keep IV open with 0.9% saline, notify MD & Blood Bank, return bag/tubing + post-tx EDTA/clot!",
        "3 Mandatory Immediate Lab Checks: (1) Clerical check (#1 cause of fatal AHTR = ABO/WBIT error!), (2) Visual plasma hemolysis check, (3) Post-tx DAT vs. pre-tx.",
        "AHTR = IgM ABO complement-mediated INTRAVASCULAR hemolysis → pink plasma, hemoglobinuria, ↓haptoglobin, ↑indirect bili/LDH, DIC & renal failure.",
        "DHTR = Anamnestic IgG response 5–14 days post-tx (classic Anti-Jkᵃ!) → EXTRAVASCULAR hemolysis, ↓Hb, spherocytes, mixed-field DAT(+) & positive eluate!",
      ],
      canadaUpdate2026: {
        title: "2026 Canada Update: TTISS Hemovigilance, Health Canada Reporting & Two-Determination ABO",
        legacyNote:
          "Historically, many fatal ABO AHTRs occurred from single-sample Wrong Blood in Tube (WBIT) errors and inconsistent regional adverse-event tracking.",
        modernRule:
          "CSA Z902 & CSTM mandate two independent ABO/Rh determinations before issuing non-Group O RBCs, electronic positive patient ID where available, and mandatory reporting of serious/fatal hemolytic reactions and errors to PHAC TTISS and Health Canada Blood Regulations.",
      },
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 16 (Acute & Delayed Hemolytic Transfusion Reactions); OCR Transfusion 100 Q7, Q13, Q14; CSA Z902; PHAC TTISS; CAMLPR DACUM EI-1, EI-2, SF-3, RC-3.",
    },
    {
      id: "tm8-a2",
      title: "Non-Hemolytic & Pulmonary Crises: TACO vs. TRALI, Septic, FNHTR, Allergic & TA-GVHD",
      metaphorTitle: "Six Cabin Emergencies: Flooded Pipe (TACO) vs. Smoke Sprinklers (TRALI) vs. Food Poisoning (Septic)",
      everydayParallel:
        "Even when clerical ID is spotless, plasma is straw-yellow, and the post-tx DAT is stone-cold negative, six major non-hemolytic emergencies can still endanger the patient! First, separate the two acute 6-hour lung emergencies: TACO is an overfilled plumbing pipe bursting from hydrostatic pressure (HYPERTENSION, swollen neck veins, sky-high BNP, rapid relief with diuretics — the #1 killer in Canadian transfusion medicine!), whereas TRALI is smoke-triggered overhead sprinklers flooding healthy lungs from donor anti-HLA/HNA antibodies activating pulmonary neutrophils (HYPOTENSION, normal BNP, zero fluid overload, diuretics don't help!). Septic contamination is IV food poisoning (>2°C fever, violent rigors, shock — Gram stain and culture BOTH patient and bag, and quarantine sibling co-components!). FNHTR is a mild cytokine fever (≥1°C) prevented by pre-storage leukoreduction. Mild allergic urticaria is harmless local itching (the ONLY reaction you may pause, treat with antihistamine, and cautiously resume!), while IgA-deficiency anaphylaxis shuts the airway after a few drops (give epinephrine + WASHED RBCs!). Finally, TA-GVHD is a Trojan horse of live donor T cells destroying the recipient's bone marrow 1–4 weeks later!",
      labReality:
        "TACO (#1 cause of transfusion mortality in Canada/TTISS): volume overload within 6h (up to 12h) → dyspnea, HYPERTENSION, ↑↑BNP/NT-proBNP, JVD, S3 gallop, responds to diuretics & slow infusion. TRALI: onset ≤6h → acute hypoxemia (PaO₂/FiO₂ ≤300), bilateral infiltrates, HYPOTENSION, normal BNP, NO volume overload; caused by donor anti-HLA / anti-HNA Ab → report to CBS for donor testing/deferral & TTISS. Septic Contamination: >2°C fever, rigors, shock (historically highest in 20–24°C platelets [Gram+ *Staph*/*Bacillus*]; cold RBCs = psychrophiles *Yersinia enterocolitica*, *Serratia*, *Pseudomonas*) → Gram stain + blood cultures of patient & bag, quarantine co-components, notify CBS! FNHTR: ≥1°C temp rise/chills (cytokines/HLA Ab) → slashed by Canadian universal pre-storage leukoreduction (<5 × 10⁶ WBCs). Mild Allergic Urticaria (OCR Q30): hives/pruritus ONLY, afebrile, DAT−/hemolysis− → ONLY reaction where antihistamine + cautious resumption is permitted! Anaphylaxis: severe IgA deficiency with anti-IgA → shock/bronchospasm after few mL → epinephrine + future WASHED RBCs or IgA-deficient components! TA-GVHD: donor T-cell engraftment 1–4 wk post-tx → fever, rash, diarrhea, liver failure, fatal pancytopenia (>90% mortality) → leukoreduction does NOT prevent it; prevent with CSA Z902 Irradiated RBCs (14d/28d) or CBS PR platelets! PTP: anti-HPA-1a 5–12d post-tx, severe thrombocytopenia → IVIG.",
      svgType: "transfusion-reactions-ttiss",
      keyTakeaways: [
        "TACO (#1 Canadian fatal reaction / TTISS): Volume overload, HYPERTENSION, ↑↑BNP, JVD → Diuretics! TRALI: Donor HLA/HNA Ab, HYPOTENSION, normal BNP, NO fluid overload → CBS donor deferral!",
        "Septic Contamination: >2°C fever, rigors, shock → Gram stain + blood cultures of PATIENT & BAG, QUARANTINE co-components, notify CBS! (CBS 2026 INTERCEPT PR platelets slashed platelet sepsis!)",
        "FNHTR (≥1°C fever) → prevented by Canadian universal pre-storage leukoreduction! Mild Urticaria = ONLY reaction where pause + antihistamine + resume is allowed!",
        "Anaphylaxis (IgA deficiency + anti-IgA) → Epinephrine + future WASHED RBCs / IgA-deficient units! TA-GVHD (>90% fatal pancytopenia) → CSA Z902 Irradiated RBCs (14d post-irr / 28d collection) or CBS PR platelets!",
      ],
      canadaUpdate2026: {
        title: "2026 Canada Update: CBS Male-Only Plasma, 7-Day INTERCEPT PR Platelets & CSA Z902 Irradiation",
        legacyNote:
          "Legacy textbooks highlighted high TRALI rates from female plasma, high platelet bacterial sepsis risk at 20–24°C, and US 28-day post-irradiation RBC expiry.",
        modernRule:
          "Canadian Blood Services enforces male-predominant/nulliparous plasma (slashing TRALI), completed 100% transition to 7-day INTERCEPT pathogen-reduced platelets (slashing septic platelet risk AND eliminating extra gamma irradiation for platelets!), and CSA Z902 enforces 14 days post-irradiation OR 28 days from collection (whichever comes first) for irradiated RBCs.",
      },
      sourceCitation:
        "Canadian Blood Services Clinical Guide to Transfusion (2025–2026); PHAC TTISS Surveillance Reports; CSA Z902; Harmening 6th Ed. Ch. 16; OCR Transfusion 100 Q24, Q30, Q90; CAMLPR DACUM EI-1, EI-4, SF-3, SF-6, RC-5.",
    },
    {
      id: "tm8-a3",
      title: "AIHA (Warm, CAD, PCH, Drug), HDFN (ABO vs. Rh vs. Kell) & Canadian Hemovigilance (TTISS)",
      metaphorTitle: "Friendly-Fire Autoantibodies, Maternal Border Patrols & The National Aviation Safety Board",
      everydayParallel:
        "A positive DAT without a mismatched unit means either Friendly Fire (AIHA) or a Maternal Border Patrol (HDFN)! In AIHA, picture four distinct misfires: Warm AIHA is heat-seeking IgG gluing RBCs at 37°C; Cold Agglutinin Disease (CAD) is frosty IgM anti-I grabbing RBCs in chilly fingertips and leaving complement C3d fingerprints behind at 37°C; Paroxysmal Cold Hemoglobinuria (PCH) is a two-stage Donath-Landsteiner grenade (biphasic IgG anti-P armed at 4°C, detonated at 37°C!); and Drug-Induced AIHA works via four chemical tricks (penicillin coat-stickers, ceftriaxone immune-complex bombs, methyldopa autoantibody triggers, and harmless cephalosporin membrane glue with zero hemolysis!). In HDFN, Group O mothers send mild IgG anti-A,B across the placenta even in a FIRST pregnancy (microspherocytes, weak/neg DAT), RhD-negative mothers mount severe anti-D against subsequent RhD+ fetuses (prevented by 300 µg RhIG!), and maternal anti-K sabotages the fetal bone marrow factory itself! Watching over every Canadian hospital is our National Aviation Safety Board: PHAC TTISS, Health Canada Blood Regulations, and CBS Lookback/Traceback!",
      labReality:
        "AIHA Quartet: (1) Warm AIHA: IgG (± C3d) at 37°C, extravascular spherocytes, panreactive acid eluate, adsorption needed to detect underlying alloAbs. (2) CAD / CHAD: IgM anti-I (Adult 4+ / Cord 0; *Mycoplasma*/lymphoma; anti-i in EBV) → DAT C3d ONLY (IgG−), high MCHC artifact, 37°C prewarm/blood warmer. (3) PCH: pediatric post-viral biphasic IgG Donath-Landsteiner anti-P → binds at 4°C, hemolyzes at 37°C, DAT C3d ONLY! (4) Drug-Induced AIHA: Hapten/Drug-Adsorption (high-dose penicillin, IgG DAT+, eluate reacts ONLY with drug-coated RBCs); Immune Complex/Ternary (ceftriaxone/quinidine, intravascular hemolysis, DAT C3d+); True Autoantibody (methyldopa/fludarabine, IgG DAT+, panreactive eluate); Non-Immunologic Protein Adsorption (cephalosporins, DAT+, eluate−, NO hemolysis!). HDFN Trio: ABO HDFN (Group O mom + A/B baby, 1st pregnancy, mild, microspherocytes, DAT weak/0) vs. RhD HDFN (prior sensitization, severe hydrops/kernicterus, DAT 3–4+ blocking weak D testing [OCR Q91], prevented by 300 µg RhIG at 28 wk + ≤72h delivery [OCR Q76]) vs. Kell HDFN (anti-K suppresses fetal bone marrow erythropoiesis → severe anemia with low retics & mild bilirubin; IUT = Group O RhD−, K−, irradiated, leukoreduced/CMV-safe, HbS−, <7d RBCs [OCR Q64]). Canadian Hemovigilance: PHAC TTISS national surveillance + Health Canada Blood Regulations mandatory reporting (24h verbal notice for fatalities/serious errors + written investigation) + CBS Lookback (donor positive → trace past recipients) vs. Traceback (recipient infected/TRALI → trace implicated donors for deferral & co-component quarantine).",
      svgType: "ahg-coombs",
      keyTakeaways: [
        "AIHA DAT Map: Warm AIHA = IgG ± C3d (panreactive eluate); CAD = IgM anti-I (DAT C3d ONLY); PCH = biphasic IgG Donath-Landsteiner anti-P (binds 4°C, lyses 37°C, DAT C3d ONLY)!",
        "Drug-Induced DAT+: Penicillin (Hapten, eluate+ w/ drug RBCs), Ceftriaxone (Immune Complex, intravascular C3d+), Methyldopa (True AutoAb, panreactive eluate), Cephalosporins (Non-immunologic, NO hemolysis!).",
        "HDFN: ABO = Group O mom, 1st baby, mild, spherocytes, weak/neg DAT; RhD = severe, 3+ cord DAT blocks weak D (300 µg RhIG at 28 wk + ≤72h); Kell anti-K = suppresses fetal erythropoiesis (low retics!).",
        "Canadian Hemovigilance: TTISS (PHAC) + Health Canada Blood Regulations mandatory adverse reaction reporting; CBS Lookback (donor → recipients) vs. Traceback (recipient → donor deferral & quarantine)!",
      ],
      canadaUpdate2026: {
        title: "2026 Canada Update: PHAC TTISS, Health Canada Blood Regulations & SOGC HDFN Prophylaxis",
        legacyNote:
          "Legacy US textbooks reference FDA CBER fatality reporting and older manual Kleihauer-Betke workflows.",
        modernRule:
          "Canadian MLTs operate under federal Health Canada Blood Regulations, national PHAC TTISS hemovigilance reporting, CBS Lookback/Traceback protocols, and SOGC Guideline No. 448 (300 µg RhIG at 28 wk + ≤72h delivery with flow cytometry FMH quantitation in major centers).",
      },
      sourceCitation:
        "Harmening 6th Ed. Ch. 19 (HDFN) & Ch. 20 (AIHA); OCR Transfusion 100 Q63, Q64, Q76, Q91; PHAC TTISS & Health Canada Blood Regulations (2025–2026); SOGC Guideline No. 448; CAMLPR DACUM EI-1, EI-2, EI-6, RC-5, RC-7, PR-1.",
    },
  ],
  decisionTrees: [
    {
      id: "tm8-tree-1",
      title: "Acute Transfusion Reaction Bench Investigation & TTISS Flowchart",
      subtitle:
        "Follow the universal STOP-transfusion protocol, run the 3 mandatory immediate checks, and triage AHTR, TACO, TRALI, Septic, Anaphylactic, Urticarial, and FNHTR emergencies.",
      dacumCodes: ["EI-1", "EI-2", "EI-6", "RC-1", "RC-3", "SF-3", "PR-3"],
      startNodeId: "t1-start",
      nodes: {
        "t1-start": {
          id: "t1-start",
          prompt:
            "A ward nurse calls the Blood Bank STAT: 20 minutes after starting a unit of SAGM RBCs, a 64-year-old patient develops sudden chills, distress, and vital sign changes. What is the MANDATORY immediate bedside instruction?",
          analogyHint:
            "Pull the Fire Alarm immediately! Never 'slow the drip and watch' when a transfusion reaction is suspected.",
          options: [
            {
              label:
                "STOP the transfusion immediately, keep the IV line open with 0.9% normal saline (fresh tubing), check bedside patient/unit ID & vitals, notify the physician & Blood Bank, and return the clamped bag/tubing + fresh post-tx EDTA & clot specimens",
              nextId: "t1-three-checks",
              isBestPractice: true,
              feedback:
                "100% textbook patient safety! Stopping the infusion immediately limits incompatible RBC/endotoxin/antibody load and preserves crucial lab evidence.",
            },
            {
              label:
                "Slow the infusion rate to half speed, administer oral acetaminophen and diphenhydramine, and only notify Blood Bank if symptoms worsen after 30 minutes",
              nextId: "t1-three-checks",
              isBestPractice: false,
              feedback:
                "DANGEROUS SAFETY TRAP! Never keep infusing blood during a suspected reaction — an ABO AHTR or septic shock can become fatal in minutes! Always STOP immediately, maintain IV with 0.9% saline, and proceed directly to the 3 mandatory Blood Bank checks.",
            },
          ],
        },
        "t1-three-checks": {
          id: "t1-three-checks",
          prompt:
            "The clamped unit, tubing, tags, and post-transfusion EDTA/clot tubes arrive on your bench. You immediately execute the 3 MANDATORY IMMEDIATE CHECKS: (1) Clerical ID check, (2) Visual plasma hemolysis check vs. pre-transfusion, and (3) Post-transfusion DAT vs. pre-transfusion. Which bench pattern do you observe?",
          analogyHint:
            "Check Clerical → Visual Pink Plasma → Post-Tx DAT first! Positive hemolysis/DAT/clerical error = AHTR; all 3 negative = pivot to Pulmonary, Septic, Febrile, or Allergic workup!",
          options: [
            {
              label:
                "Clerical mismatch (Group A RBC hung on Group O patient) OR pink/red post-tx plasma (pre-tx was yellow) AND post-tx DAT turns POSITIVE (pre-tx was negative)",
              nextId: "t1-term-ahtr",
              isBestPractice: true,
              feedback:
                "EMERGENCY ALERT! Pink hemoglobinemia + newly positive DAT (± clerical ABO error) = Acute Hemolytic Transfusion Reaction (AHTR)!",
            },
            {
              label:
                "All 3 immediate checks NEGATIVE (clerical OK, clear straw plasma, DAT 0), AND the patient has acute dyspnea, hypoxemia, and bilateral lung infiltrates on chest X-ray within 6 hours",
              nextId: "t1-pulmonary",
              isBestPractice: true,
              feedback:
                "Correct pivot! Acute post-transfusion respiratory distress with bilateral infiltrates and negative hemolysis/DAT narrows immediately to TACO vs. TRALI!",
            },
            {
              label:
                "All 3 immediate checks NEGATIVE (clerical OK, clear plasma, DAT 0), BUT the patient has an abrupt fever spike >2°C, severe rigors, and hypotension/shock (or dark/clotted bag)",
              nextId: "t1-term-septic",
              isBestPractice: true,
              feedback:
                "High-priority sepsis alert! High fever (>2°C), violent rigors, and shock with negative hemolysis/DAT screams Septic Bacterial Contamination!",
            },
            {
              label:
                "All 3 immediate checks NEGATIVE (clerical OK, clear plasma, DAT 0), NO pulmonary edema, and NO septic fever spike — instead isolated ≥1°C fever/chills OR allergic skin/airway symptoms",
              nextId: "t1-febrile-allergic",
              isBestPractice: true,
              feedback:
                "Clean triage! Proceed to separate severe Anaphylaxis from Mild Allergic Urticaria and uncomplicated FNHTR.",
            },
          ],
        },
        "t1-pulmonary": {
          id: "t1-pulmonary",
          prompt:
            "Acute Pulmonary Crisis (<6 hours post-transfusion, bilateral CXR infiltrates, negative clerical/hemolysis/DAT). Compare blood pressure, BNP/NT-proBNP, volume status, and diuretic response to separate TACO vs. TRALI:",
          analogyHint:
            "Flooded Pipe (TACO) = HYPERTENSION + ↑↑BNP + JVD + Diuretics work! Smoke Sprinklers (TRALI) = HYPOTENSION + Normal BNP + NO fluid overload!",
          options: [
            {
              label:
                "HYPERTENSION (e.g., 178/102 mmHg), markedly elevated BNP (>1,000 ng/L), jugular venous distension, positive fluid balance, and rapid improvement after IV furosemide",
              nextId: "t1-term-taco",
              isBestPractice: true,
              feedback:
                "Bullseye! Hydrostatic pulmonary edema with hypertension and high BNP = TACO (#1 cause of transfusion-related mortality in Canada/TTISS!).",
            },
            {
              label:
                "HYPOTENSION (e.g., 82/48 mmHg), normal BNP (<100 ng/L), NO fluid overload or JVD, no response to diuretics, after a plasma-containing component",
              nextId: "t1-term-trali",
              isBestPractice: true,
              feedback:
                "Exact match! Non-cardiogenic capillary leak with hypotension and normal BNP = TRALI — notify CBS immediately for donor HLA/HNA investigation!",
            },
          ],
        },
        "t1-febrile-allergic": {
          id: "t1-febrile-allergic",
          prompt:
            "Hemolysis, clerical error, pulmonary edema, and bacterial sepsis are excluded. Match the patient's bedside presentation to the exact reaction category:",
          analogyHint:
            "Airway/shock after a few mL = IgA-deficiency Anaphylaxis; localized hives ONLY = Mild Urticaria (ONLY resumable reaction!); isolated ≥1°C temp rise = FNHTR!",
          options: [
            {
              label:
                "Severe bronchospasm, laryngeal edema, and hypotension after ONLY 5–10 mL infused (afebrile, no hemolysis)",
              nextId: "t1-term-anaphylaxis",
              isBestPractice: true,
              feedback:
                "Immediate airway emergency! Rapid shock/bronchospasm after a few milliliters = Anaphylaxis (classically anti-IgA in severe IgA deficiency)!",
            },
            {
              label:
                "Localized hives (urticaria) and pruritus ONLY — afebrile, completely normal vital signs, no dyspnea, and negative hemolysis/DAT",
              nextId: "t1-term-urticaria",
              isBestPractice: true,
              feedback:
                "Classic OCR Transfusion 100 Q30! Mild allergic urticaria is the ONLY reaction where pausing, giving an antihistamine, and cautiously resuming is permitted!",
            },
            {
              label:
                "Temperature rise ≥1°C (e.g., 36.8°C → 38.2°C) with mild chills, stable blood pressure, no respiratory distress, and negative hemolysis/DAT & cultures",
              nextId: "t1-term-fnhtr",
              isBestPractice: true,
              feedback:
                "Textbook FNHTR — mediated by donor WBC cytokines or recipient anti-HLA antibodies and dramatically reduced by Canadian universal pre-storage leukoreduction!",
            },
          ],
        },
        "t1-term-ahtr": {
          id: "t1-term-ahtr",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Acute Hemolytic Transfusion Reaction (AHTR) — STAT Intravascular Emergency!",
          outcomeAction:
            "1) Alert the Transfusion Medicine Physician & attending team immediately (check if a SECOND patient received a swapped unit!). 2) Repeat ABO/Rh, antibody screen, and full AHG crossmatch on BOTH pre-tx and post-tx specimens; run hemolysis panel (haptoglobin ↓ <0.30 g/L, indirect bilirubin ↑ >17 µmol/L, LDH ↑↑, urine free Hb) and coagulation panel (PT/INR, aPTT, fibrinogen, D-dimer) to monitor DIC and acute kidney injury. 3) Supportive care: aggressive IV crystalloids + diuretics to maintain renal perfusion and urine output. 4) File immediate incident & hemovigilance reports.",
          canadaRule:
            "2026 Health Canada Blood Regulations & PHAC TTISS / CAMLPR SF-3, RC-3, RC-7: Severe/fatal ABO AHTR and WBIT errors require mandatory reporting to Health Canada (within 24h for fatalities/serious errors), provincial TTISS, and hospital quality/safety leadership!",
        },
        "t1-term-taco": {
          id: "t1-term-taco",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Transfusion-Associated Circulatory Overload (TACO) — #1 Fatal Reaction in Canada!",
          outcomeAction:
            "1) Keep transfusion stopped, sit patient upright, administer supplemental oxygen and IV loop diuretics (furosemide) per physician order. 2) No special donor deferral or CBS quarantine is needed (TACO is a recipient volume-overload event, not a defective unit). 3) For future transfusions, enforce single-unit transfusion policy, slow infusion rates (e.g., 1 mL/kg/h over 3–4 hours), and pre-transfusion diuretic prophylaxis in high-risk elderly/CHF/renal patients. 4) Report moderate/severe TACO to TTISS!",
          canadaRule:
            "2026 PHAC TTISS & Choosing Wisely Canada / CAMLPR EI-4, RC-5: TACO is the #1 leading cause of transfusion-related mortality in Canada — enforce single-unit RBC ordering and slow infusion protocols in vulnerable recipients.",
        },
        "t1-term-trali": {
          id: "t1-term-trali",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Transfusion-Related Acute Lung Injury (TRALI) — Immune Capillary Leak Emergency!",
          outcomeAction:
            "1) Provide immediate aggressive respiratory support (high-flow O₂ / mechanical ventilation) and hemodynamic support for hypotension — avoid routine diuretics (patient is NOT volume overloaded!). 2) Immediately notify Canadian Blood Services (CBS) with ALL donor unit numbers transfused within the prior 6 hours so CBS can quarantine remaining co-components, test implicated donors for anti-HLA/anti-HNA antibodies, and permanently defer positive donors! 3) Submit mandatory severe reaction report to TTISS & Health Canada.",
          canadaRule:
            "2026 CBS Male-Only / Nulliparous Plasma Policy & PHAC TTISS / CAMLPR RC-5, RC-7: Canada's male-predominant plasma policy slashed plasma TRALI, yet hospital MLTs MUST still trigger immediate CBS TRALI Traceback & donor investigation for every suspected case!",
        },
        "t1-term-septic": {
          id: "t1-term-septic",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Suspected Septic Transfusion Reaction (Bacterial Contamination) — Quarantine & Culture STAT!",
          outcomeAction:
            "1) Immediately collect peripheral blood cultures from the patient AND perform Gram stain + aerobic/anaerobic cultures from the residual blood bag (NEVER discard the bag!). 2) Physician initiates immediate empiric broad-spectrum IV antibiotics and sepsis resuscitation. 3) Immediately QUARANTINE all remaining co-components from the same donation in hospital inventory AND notify Canadian Blood Services STAT for national recall/Traceback of co-components distributed to other hospitals! 4) File mandatory TTISS & Health Canada Blood Regulations report.",
          canadaRule:
            "2026 CBS 7-Day INTERCEPT Pathogen-Reduced Platelets & Health Canada Blood Regulations / CAMLPR SF-6, RC-7: CBS PR platelets drastically reduced bacterial sepsis in 20–24°C platelets, while psychrophiles (*Yersinia enterocolitica*, *Serratia*) remain a critical RBC hazard requiring immediate quarantine and CBS Traceback!",
        },
        "t1-term-anaphylaxis": {
          id: "t1-term-anaphylaxis",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Severe Anaphylactic Transfusion Reaction (Suspected IgA Deficiency with Anti-IgA)!",
          outcomeAction:
            "1) Keep transfusion permanently stopped (NEVER restart!). Emergency bedside treatment = IM/IV Epinephrine, airway management, O₂, IV fluids, antihistamines/corticosteroids. 2) Workup: measure patient quantitative serum IgA level and refer to Canadian Blood Services Reference Lab for class-specific anti-IgA testing (wait until pre-tx specimen or post-recovery sample!). 3) Future blood component rule: issue saline-WASHED RBCs (removes plasma IgA; 24h expiry at 1–6°C) or certified IgA-deficient donor components (CBS Rare Blood / IgA-deficient registry)! 4) Report to TTISS.",
          canadaRule:
            "2026 CBS IgA-Deficient Registry & CSA Z902 / CAMLPR EI-4, SF-3, RC-5: Confirmed severe IgA deficiency (<0.0005 g/L) with anti-IgA requires washed RBCs (24h expiry) or IgA-deficient plasma/platelets coordinated through CBS.",
        },
        "t1-term-urticaria": {
          id: "t1-term-urticaria",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Mild Allergic (Urticarial) Reaction — ONLY Reaction Where Resumption May Be Considered!",
          outcomeAction:
            "1) Pause the transfusion and verify absence of fever, hypotension, dyspnea, bronchospasm, or hemolysis (OCR Transfusion 100 Q30!). 2) Physician may administer an antihistamine (e.g., diphenhydramine). If localized hives/pruritus resolve completely within ~30 minutes and vitals remain normal, this is the ONLY transfusion reaction where the same blood component may be cautiously resumed under close observation (within the 4-hour total infusion limit!). 3) For recurrent severe allergic reactions, consider pre-medication or washed components.",
          canadaRule:
            "2026 CSTM & CBS Clinical Guide / CAMLPR PR-3, EI-1: Mild localized urticaria without systemic symptoms requires clinical assessment and documentation, does not typically mandate full hemolytic serology if isolated, and is the sole exception permitting cautious unit resumption.",
        },
        "t1-term-fnhtr": {
          id: "t1-term-fnhtr",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Febrile Non-Hemolytic Transfusion Reaction (FNHTR) — Diagnosis of Exclusion!",
          outcomeAction:
            "1) Because early AHTR and septic contamination can both start with fever, ALWAYS stop the unit and verify negative clerical, hemolysis, and DAT checks (plus clinical exclusion of sepsis) before classifying as FNHTR! 2) Do NOT restart the implicated unit. Physician may administer antipyretics (acetaminophen; avoid aspirin in thrombocytopenic patients). 3) Caused by inflammatory cytokines released during storage or recipient anti-HLA antibodies reacting with residual donor leukocytes — dramatically reduced in Canada by universal pre-storage leukoreduction (<5 × 10⁶ WBCs/unit)!",
          canadaRule:
            "2026 CBS Universal Pre-Storage Leukoreduction & TTISS / CAMLPR EI-1, SF-3: Universal pre-storage leukoreduction at CBS prevents cytokine accumulation during storage, slashing FNHTR incidence; document the event in LIS/hemovigilance tracking.",
        },
      },
    },
    {
      id: "tm8-tree-2",
      title: "Delayed Hemolysis, AIHA (Warm/CAD/PCH/Drug) & HDFN (ABO/Rh/Kell) Differential Tree",
      subtitle:
        "Classify positive DAT and hemolytic cases across DHTR (Anti-Jkᵃ), Warm AIHA, Cold Agglutinin Disease, PCH (Donath-Landsteiner), Drug-Induced AIHA, and ABO/Rh/Kell HDFN.",
      dacumCodes: ["EI-1", "EI-2", "EI-4", "EI-6", "RC-3", "PR-1"],
      startNodeId: "t2-start",
      nodes: {
        "t2-start": {
          id: "t2-start",
          prompt:
            "A positive DAT and/or unexplained hemoglobin drop lands on your Transfusion Medicine bench without an acute bedside transfusion emergency. What is the clinical context?",
          analogyHint:
            "Separate Recent Transfusion (5–14d delayed hemolysis) vs. Adult/Pediatric Untransfused AIHA/Drug DAT+ vs. Newborn/Fetal HDFN!",
          options: [
            {
              label:
                "Patient received an RBC transfusion 5–14 days ago and now presents with an unexpected Hb drop, mild jaundice, spherocytes, and a newly POSITIVE mixed-field post-tx DAT",
              nextId: "t2-term-dhtr",
              isBestPractice: true,
              feedback:
                "Classic sleeper alarm! Post-transfusion Hb drop at 5–14 days with mixed-field DAT(+) = Delayed Hemolytic Transfusion Reaction (DHTR)!",
            },
            {
              label:
                "Untransfused adult or child with positive DAT (± hemolytic anemia, spherocytes, hemoglobinuria, or recent medication exposure)",
              nextId: "t2-aiha-branch",
              isBestPractice: true,
              feedback:
                "Good triage! Inspect monospecific DAT (anti-IgG vs. anti-C3d), acid eluate, thermal amplitude, and drug history to classify AIHA vs. Drug-Induced DAT+.",
            },
            {
              label:
                "Fetus or newborn infant with hyperbilirubinemia, anemia, spherocytes/nRBCs, or a positive cord blood DAT",
              nextId: "t2-hdfn-branch",
              isBestPractice: true,
              feedback:
                "Correct! Inspect maternal ABO/Rh/antibody screen, parity, smear morphology, and cord DAT to differentiate ABO vs. RhD vs. Kell HDFN.",
            },
          ],
        },
        "t2-aiha-branch": {
          id: "t2-aiha-branch",
          prompt:
            "AIHA / Drug-Induced DAT+ Workup: You run monospecific anti-IgG and anti-C3d DAT, an acid eluate, and review the patient's medication chart. Which profile fits?",
          analogyHint:
            "IgG ± C3d + panreactive eluate (no drug) = Warm AIHA; C3d ONLY (IgG 0) = Cold AIHA (CAD vs. PCH); Drug exposure = 4 Drug-Induced Mechanisms!",
          options: [
            {
              label:
                "DAT strongly POSITIVE with anti-IgG (± anti-C3d), 37°C reactivity, panreactive acid eluate across all 11 panel cells, spherocytes on smear, and NO offending drug history",
              nextId: "t2-term-waiha",
              isBestPractice: true,
              feedback:
                "Textbook Warm AIHA! Remember: perform adsorption to uncover hidden underlying alloantibodies before transfusion!",
            },
            {
              label:
                "Monospecific DAT is anti-IgG NEGATIVE (0) and anti-C3d POSITIVE (2+–3+) with cold-triggered agglutination or cold-triggered hemoglobinuria",
              nextId: "t2-cold-branch",
              isBestPractice: true,
              feedback:
                "C3d-only DAT screams Cold-Reactive AIHA! Proceed to distinguish Cold Agglutinin Disease (IgM anti-I) from PCH (biphasic IgG Donath-Landsteiner anti-P)!",
            },
            {
              label:
                "Recent exposure to high-dose penicillin, ceftriaxone/quinidine, methyldopa/fludarabine, or cephalosporins coinciding with a newly positive DAT (± hemolysis)",
              nextId: "t2-term-drug-aiha",
              isBestPractice: true,
              feedback:
                "Crucial clinical correlation! Always review pharmacy history before labeling a positive DAT as idiopathic Warm AIHA!",
            },
          ],
        },
        "t2-cold-branch": {
          id: "t2-cold-branch",
          prompt:
            "Monospecific DAT is C3d-ONLY (anti-IgG = 0). Differentiate Cold Agglutinin Disease (CAD) from Paroxysmal Cold Hemoglobinuria (PCH):",
          analogyHint:
            "CAD = IgM anti-I (Adult 4+ / Cord 0, Mycoplasma/lymphoma, ↑MCHC artifact). PCH = pediatric post-viral BIPHASIC IgG Donath-Landsteiner anti-P (binds 4°C, lyses 37°C)!",
          options: [
            {
              label:
                "Adult/elderly patient (Mycoplasma pneumoniae or B-cell lymphoma) with high-titer 4°C agglutinin (Adult cells 4+ / Cord cells 0) and false ↑MCHC corrected by 37°C warming",
              nextId: "t2-term-cad",
              isBestPractice: true,
              feedback:
                "Spot-on Cold Agglutinin Disease (CAD) mediated by cold IgM auto-anti-I (or anti-i in EBV mononucleosis)!",
            },
            {
              label:
                "Young child after a viral URI who suddenly passes dark red hemoglobinuria after cold exposure; Donath-Landsteiner test shows hemolysis ONLY after 4°C → 37°C biphasic incubation!",
              nextId: "t2-term-pch",
              isBestPractice: true,
              feedback:
                "Board gold! Biphasic IgG Donath-Landsteiner anti-P — binds at 4°C and activates lytic complement at 37°C!",
            },
          ],
        },
        "t2-hdfn-branch": {
          id: "t2-hdfn-branch",
          prompt:
            "Neonatal / Fetal HDFN Workup: Inspect maternal ABO/Rh/antibody screen, pregnancy number, newborn smear, bilirubin, and cord DAT:",
          analogyHint:
            "Group O mom + A/B 1st baby + spherocytes + weak/neg DAT = ABO HDFN; RhD− mom + anti-D (3+ cord DAT blocks weak D!) or anti-K (bone marrow suppression!) = Severe Non-ABO HDFN!",
          options: [
            {
              label:
                "Group O mother + Group A or B infant in her FIRST pregnancy; mild neonatal jaundice (total bilirubin 195 µmol/L), prominent microspherocytes on smear, and weak (1+) or negative cord DAT",
              nextId: "t2-term-abo-hdfn",
              isBestPractice: true,
              feedback:
                "Classic ABO HDFN! Group O mothers naturally produce IgG anti-A,B, so ABO HDFN frequently occurs in the very first pregnancy!",
            },
            {
              label:
                "RhD-negative mother with active immune anti-D (strongly positive 3+–4+ cord DAT blocking weak D testing!) OR maternal anti-K causing severe fetal anemia with low reticulocytes and mild bilirubin",
              nextId: "t2-term-rh-kell-hdfn",
              isBestPractice: true,
              feedback:
                "High-risk severe HDFN! Distinguish RhD hemolysis (prevented by 300 µg RhIG!) from Kell anti-K fetal erythropoiesis suppression!",
            },
          ],
        },
        "t2-term-dhtr": {
          id: "t2-term-dhtr",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Delayed Hemolytic Transfusion Reaction (DHTR) — Classic Anti-Jkᵃ Anamnestic Response!",
          outcomeAction:
            "1) Run an 11-cell antibody identification panel on post-tx plasma AND prepare an acid eluate from the mixed-field DAT(+) RBCs — the eluate frequently isolates the newly boosted IgG alloantibody (classic Anti-Jkᵃ, also Rh/Duffy/Kell!) even earlier than plasma! 2) Confirm extravascular hemolysis (↓Hb, ↑indirect bilirubin, ↑LDH, ↓haptoglobin, spherocytes, ↑retics; if no hemolysis = classify as DSTR). 3) Enter a LIFELONG antigen-negative RBC requirement in the LIS (full AHG crossmatch required forever, even if future antibody screens drop back to 0!). Note: Also watch for non-hemolytic delayed TA-GVHD (fatal pancytopenia 1–4 wk post-tx — prevented strictly by CSA Z902 Irradiated RBCs 14d/28d or CBS PR platelets!) and PTP (anti-HPA-1a → IVIG).",
          canadaRule:
            "2026 CSA Z902 & PHAC TTISS / CAMLPR EI-2, RC-3: Honor every historical clinically significant antibody for LIFE in the Canadian LIS, provide Ag-negative AHG-crossmatched RBCs, and report confirmed DHTR to TTISS!",
        },
        "t2-term-waiha": {
          id: "t2-term-waiha",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Warm Autoimmune Hemolytic Anemia (Warm AIHA) — 37°C IgG ± C3d!",
          outcomeAction:
            "1) Characterized by warm-reactive IgG (± C3d) autoantibodies coating RBCs at 37°C, extravascular splenic destruction (spherocytes, ↑indirect bilirubin, ↑LDH, ↓haptoglobin), and a panreactive acid eluate (remember OCR Q44: plasma screen can even be negative if all autoantibody is absorbed in vivo!). 2) Before issuing RBCs, strip the autoantibody via Warm Autoadsorption (ONLY if NOT transfused in past 3 months) OR Differential Alloadsorption (if transfused <3 months) to detect hidden underlying alloantibodies! 3) First-line therapy = corticosteroids (± rituximab); NEVER withhold urgent least-incompatible/phenotypically matched RBCs in life-threatening anemia!",
          canadaRule:
            "2026 CBS Reference Lab & CSTM Standards / CAMLPR EI-2, EI-4: Combine adsorption with CBS molecular RBC genotyping to safely provide phenotypically matched RBCs while preventing alloimmunization.",
        },
        "t2-term-cad": {
          id: "t2-term-cad",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Cold Agglutinin Disease (CAD / CHAD) — Cold IgM Anti-I with C3d-Only DAT!",
          outcomeAction:
            "1) Cold IgM auto-anti-I (Adult 4+ / Cord 0; associated with *Mycoplasma pneumoniae* or B-cell lymphoma; anti-i in EBV) binds RBCs in cool peripheral capillaries and fixes complement C3d, then dissociates at 37°C core temperature — producing a classic C3d-ONLY positive DAT (anti-IgG = 0)! 2) Resolve CBC ↑MCHC artifact by warming EDTA tube at 37°C; resolve Blood Bank interference via strict 37°C prewarming (with monospecific anti-IgG AHG), cold autoadsorption, or REST. 3) Keep patient warm; if transfusion is strictly required, infuse compatible RBCs through an approved 37°C blood warmer.",
          canadaRule:
            "2026 CSTM Standards / CAMLPR EI-1, EI-2: Use monospecific anti-IgG AHG and strict 37°C prewarming per SOP to unmask clinically significant warm IgG alloantibodies hidden beneath cold IgM anti-I.",
        },
        "t2-term-pch": {
          id: "t2-term-pch",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Paroxysmal Cold Hemoglobinuria (PCH) — Biphasic IgG Donath-Landsteiner Anti-P!",
          outcomeAction:
            "1) Rare, acute post-viral pediatric AIHA causing sudden dark hemoglobinuria after cold exposure. 2) Monospecific DAT is anti-C3d POSITIVE and anti-IgG NEGATIVE (the IgG dissociates upon warming after fixing complement!). 3) Confirmatory Test: **Donath-Landsteiner Test** — incubate patient serum + P-positive Group O RBCs + fresh complement at **4°C for 30 min, then warm to 37°C for 30–60 min** → dramatic HEMOLYSIS in the biphasic tube (whereas the continuous 37°C control tube shows ZERO hemolysis!). 4) Self-limiting supportive care + warming; if severe anemia requires transfusion, routine Group O/ABO-compatible RBCs through a blood warmer are effective (rare pp units are seldom required).",
          canadaRule:
            "2026 CBS Reference Lab & CAMLPR EI-2, EI-4: Always distinguish PCH (biphasic IgG anti-P, acute intravascular lysis, Donath-Landsteiner positive) from CAD (IgM anti-I) when a child presents with C3d-only DAT and sudden hemoglobinuria!",
        },
        "t2-term-drug-aiha": {
          id: "t2-term-drug-aiha",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Drug-Induced Positive DAT / AIHA — Match All 4 Classic Mechanisms!",
          outcomeAction:
            "1) **Drug Adsorption / Hapten** (high-dose IV penicillin): drug coats RBCs; IgG DAT+, extravascular hemolysis, eluate reacts ONLY with penicillin-coated RBCs! 2) **Immune Complex / Ternary** (ceftriaxone, quinidine, piperacillin): low drug dose → acute complement-mediated INTRAVASCULAR hemolysis, DAT C3d+! 3) **True Drug-Induced Autoantibody** (methyldopa, fludarabine, procainamide): IgG DAT+, panreactive eluate reacting with normal RBCs WITHOUT drug (serologically identical to Warm AIHA!). 4) **Non-Immunologic Protein Adsorption** (1st-gen cephalosporins): altered RBC membrane binds plasma proteins nonspecifically → DAT+, eluate NEGATIVE, and ZERO hemolysis! Primary management for hemolytic forms = discontinue the offending drug immediately!",
          canadaRule:
            "2026 CSTM & Harmening Ch. 20 / CAMLPR EI-2, EI-4: Always verify medication history before classifying panreactive IgG DAT+ as Warm AIHA, and recognize cephalosporin non-immunologic DAT+ causes no clinical hemolysis!",
        },
        "t2-term-abo-hdfn": {
          id: "t2-term-abo-hdfn",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "ABO Hemolytic Disease of the Fetus & Newborn (ABO HDFN) — Mild First-Pregnancy Presentation!",
          outcomeAction:
            "1) Occurs almost exclusively in **Group O mothers** carrying a Group A or Group B fetus because Group O individuals naturally carry IgG anti-A,B capable of crossing the placenta — therefore ABO HDFN **occurs in the FIRST pregnancy**! 2) Mild clinical course (rarely severe enough for exchange transfusion; managed with phototherapy) because fetal A/B antigens are incompletely developed and widely expressed on non-RBC tissues that absorb maternal antibody. 3) Lab hallmarks: **prominent microspherocytes** on newborn blood film, moderate hyperbilirubinemia, and a **weak or even negative cord DAT** (acid eluate recovers anti-A, anti-B, or anti-A,B!).",
          canadaRule:
            "2026 SOGC & CSTM Perinatal Standards / CAMLPR EI-1, EI-6: Never perform reverse ABO grouping on cord blood (OCR Q78 — newborns lack native anti-A/B!), and recognize that a weak/negative cord DAT does NOT rule out ABO HDFN!",
        },
        "t2-term-rh-kell-hdfn": {
          id: "t2-term-rh-kell-hdfn",
          prompt: "",
          isTerminal: true,
          outcomeTitle: "Severe RhD or Kell (Anti-K) HDFN — RhIG Prevention, Cord DAT Trap & IUT Specs!",
          outcomeAction:
            "1) **RhD HDFN**: Previously sensitized RhD− mother + RhD+ fetus → severe anemia, hydrops fetalis, high bilirubin/kernicterus, abundant nRBCs, and **strongly positive 3+–4+ cord DAT**! **OCR Q91 Trap**: When washed cord cells are anti-D negative at IS with a 3+ DAT, **Rh type CANNOT be determined by weak D testing** (maternal IgG blocks/falsely triggers AHG!). Prevent via Canadian SOGC **300 µg RhIG at 28 weeks + within 72h of delivery** (OCR Q76) + FMH quantitation (KB or flow cytometry)! 2) **Kell (Anti-K) HDFN**: Uniquely destroys early fetal bone marrow erythroid progenitors → **suppresses erythropoiesis** → severe fetal anemia with **surprisingly LOW reticulocytes and mild bilirubin**! 3) **Intrauterine Transfusion (IUT)** (OCR Q64): **Group O RhD-negative, K-negative, irradiated, leukoreduced (CMV-safe), HbS-negative, fresh (<7d) RBCs**, crossmatch-compatible with maternal plasma!",
          canadaRule:
            "2026 SOGC Guideline No. 448 & CBS Clinical Guide / CAMLPR EI-6, RC-3: Monitor maternal anti-D/anti-K titers and fetal MCA-PSV Doppler; issue O-neg, K-neg, irradiated, fresh (<7d), HbS-neg RBCs for unknown-type IUT!",
        },
      },
    },
  ],
  cheatSheet: [
    {
      category: "Universal STOP Protocol & 3 Mandatory Immediate Checks",
      rule: "Suspected reaction → STOP transfusion immediately! Keep IV open with 0.9% normal saline (fresh tubing), check bedside ID & vitals, notify MD & Blood Bank, return clamped bag/tubing/tags + fresh post-tx EDTA & clot. Mandatory 3 Immediate Lab Checks: (1) Clerical Check (#1 cause of fatal AHTR = clerical/WBIT ABO mismatch!), (2) Visual Plasma Hemolysis Check (post-tx vs. pre-tx), (3) Post-Tx DAT (vs. pre-tx).",
      siValue: "0.9% Normal Saline KVO · 3 Checks: Clerical + Visual Hemolysis + Post-Tx DAT",
      examTrap:
        "NEVER slow the infusion or give antipyretics/antihistamines to 'watch and wait' before stopping and notifying Blood Bank! Always check if a second patient received a swapped unit after any clerical error!",
    },
    {
      category: "AHTR vs. DHTR (Intravascular ABO vs. Extravascular Anti-Jkᵃ)",
      rule: "AHTR (Acute, <24h): IgM anti-A/B complement-mediated INTRAVASCULAR hemolysis → fever, flank pain, hypotension, pink plasma, hemoglobinuria, ↓haptoglobin (<0.30 g/L), ↑indirect bilirubin (>17 µmol/L), ↑LDH, DIC & renal failure! DHTR (Delayed, 5–14d): Anamnestic secondary IgG response (classic Anti-Jkᵃ; also Rh/Duffy/Kell) → EXTRAVASCULAR hemolysis, unexpected ↓Hb, mild jaundice, spherocytes, mixed-field post-tx DAT(+), positive eluate → lifelong Ag-negative LIS flag! (DSTR = new alloAb/DAT+ with NO hemolysis.)",
      siValue: "AHTR: ↓Haptoglobin <0.30 g/L · ↑Indirect Bili >17 µmol/L · DHTR: 5–14 Days (Anti-Jkᵃ)",
      examTrap:
        "OCR Q7 & Q13 Trap: A pre-transfusion antibody screen is NEGATIVE in classic Anti-Jkᵃ DHTR because Kidd antibodies notoriously drop below detectable titers until re-exposure triggers an anamnestic IgG surge 5–14 days later!",
    },
    {
      category: "TRALI vs. TACO (#1 Canadian Fatal Reaction Differential!)",
      rule: "Both present within 6 hours with acute dyspnea, hypoxemia, and bilateral lung infiltrates (clerical/hemolysis/DAT = NEGATIVE). TACO (#1 cause of transfusion mortality in Canada/TTISS!): Volume overload → HYPERTENSION, ↑↑BNP/NT-proBNP, JVD, S3 gallop, positive fluid balance → responds rapidly to DIURETICS! TRALI: Donor anti-HLA / anti-HNA Ab activating pulmonary neutrophils → non-cardiogenic capillary leak, HYPOTENSION, NORMAL BNP, NO fluid overload, diuretics ineffective → notify CBS for donor deferral! Mitigated by CBS male-only / nulliparous plasma policy.",
      siValue: "TACO: ↑BP + ↑↑BNP (>1,000 ng/L) → Diuretics · TRALI: ↓BP + Normal BNP → CBS Deferral",
      examTrap:
        "Don't confuse the #1 fatal reaction in Canada: thanks to CBS male-only plasma cutting TRALI dramatically, TACO is now the #1 leading cause of transfusion-related mortality reported to TTISS!",
      is2026Update: true,
    },
    {
      category: "Septic Contamination, FNHTR, Mild Urticaria & IgA Anaphylaxis",
      rule: "Septic: Fever >2°C rise, violent rigors, shock (historically 20–24°C platelets [Gram+ *Staph*/*Bacillus*]; cold RBCs = psychrophiles *Yersinia enterocolitica*, *Serratia*, *Pseudomonas*) → Gram stain + blood cultures of PATIENT & BAG, QUARANTINE co-components, notify CBS! FNHTR: ≥1°C temp rise/chills (cytokines/HLA Ab) → slashed by universal pre-storage leukoreduction! Mild Urticaria (OCR Q30): hives/pruritus ONLY, afebrile, DAT− → ONLY reaction where pause + antihistamine + cautious resumption allowed! Anaphylaxis: IgA deficiency + anti-IgA → shock/bronchospasm after few mL → Epinephrine + WASHED RBCs / IgA-deficient units!",
      siValue: "Septic: ↑Temp >2°C · FNHTR: ↑Temp ≥1°C · Washed RBC Expiry: 24 h (1–6°C)",
      examTrap:
        "2026 Canada Update: CBS 100% transition to 7-day INTERCEPT pathogen-reduced platelets slashed septic platelet reactions — yet visual inspection for dark/clotted bags and patient+bag cultures remain mandatory for ANY suspected septic reaction!",
      is2026Update: true,
    },
    {
      category: "TA-GVHD, PTP & CSA Z902 Irradiation Rules (2026 Canada)",
      rule: "TA-GVHD: Viable donor T lymphocytes engraft in immunocompromised or HLA-similar directed-relative recipients → fever, rash, diarrhea, liver failure, severe PANCYTOPENIA 1–4 weeks post-tx (>90% fatal!). Leukoreduction does NOT prevent TA-GVHD! Prevent with 25 Gy Irradiated RBCs (Canadian CSA Z902 expiry: 14 days post-irradiation OR 28 days from collection, whichever comes FIRST!) or CBS INTERCEPT pathogen-reduced platelets (no extra gamma irradiation required!). PTP (Post-Transfusion Purpura): anti-HPA-1a in multiparous female 5–12d post-tx, Plt <10 × 10⁹/L → treat with IVIG (NOT random platelets!).",
      siValue: "Irradiated RBCs (CSA Z902): 14 d Post-Irr OR 28 d Collection (Earlier!) · PTP Plt <10 × 10⁹/L",
      examTrap:
        "TWO classic Canadian traps: (1) Pre-storage leukoreduction NEVER prevents TA-GVHD; (2) US textbooks list 28 days post-irradiation, whereas CSA Z902 enforces 14 days post-irradiation / 28 days from collection!",
      is2026Update: true,
    },
    {
      category: "AIHA Quartet: Warm AIHA vs. CAD vs. PCH vs. Drug-Induced",
      rule: "Warm AIHA: 37°C IgG (± C3d), extravascular spherocytes, panreactive eluate (adsorb to find hidden alloAbs!). Cold Agglutinin Disease (CAD): 4°C IgM anti-I (Adult 4+ / Cord 0; *Mycoplasma*/lymphoma), DAT C3d ONLY (IgG−), ↑MCHC artifact → 37°C prewarm/blood warmer. Paroxysmal Cold Hemoglobinuria (PCH): pediatric post-viral BIPHASIC IgG Donath-Landsteiner anti-P (binds 4°C, lyses 37°C!), DAT C3d ONLY! Drug-Induced AIHA: Hapten (Penicillin: IgG DAT+, eluate+ w/ drug RBCs), Immune Complex (Ceftriaxone: intravascular C3d+), True AutoAb (Methyldopa: IgG DAT+, panreactive eluate), Non-Immunologic (Cephalosporins: DAT+, eluate−, NO hemolysis!).",
      siValue: "Warm: IgG ± C3d · CAD: IgM Anti-I (C3d Only) · PCH: Biphasic IgG Anti-P (4°C → 37°C, C3d Only)",
      examTrap:
        "Don't misclassify PCH as IgM just because its DAT is C3d-only! Donath-Landsteiner anti-P is a BIPHASIC IgG antibody that detaches after warming to 37°C while leaving C3d and intravascular lysis behind!",
    },
    {
      category: "HDFN Trio (ABO vs. RhD vs. Kell) & Cord Blood DAT Trap",
      rule: "ABO HDFN: Group O mom (IgG anti-A,B) + A/B infant, occurs in FIRST pregnancy, mild jaundice, microspherocytes, DAT weak/negative. RhD HDFN: prior sensitization, severe anemia/hydrops/kernicterus, DAT 3–4+, prevented by 300 µg RhIG at 28 wk + ≤72h delivery (OCR Q76). Kell (Anti-K) HDFN: destroys early fetal erythroid marrow precursors → suppresses erythropoiesis → severe anemia with LOW reticulocytes & mild bilirubin! IUT (OCR Q64): Group O RhD−, K−, irradiated, leukoreduced (CMV-safe), HbS−, <7 days old RBCs.",
      siValue: "RhIG: 300 µg at 28 wk + ≤72 h Postpartum · IUT RBCs: O-Neg, K-Neg, Irradiated, <7 Days",
      examTrap:
        "OCR Q91 Cord Trap: If washed cord RBCs are anti-D negative at IS with a 3+ positive DAT, you CANNOT run a weak D test — heavy maternal IgG causes a false-positive AHG reaction, so Rh type cannot be determined by routine weak D!",
    },
    {
      category: "2026 Canadian Hemovigilance: TTISS, Health Canada & CBS Lookback/Traceback",
      rule: "TTISS (Transfusion Transmitted Injuries Surveillance System — PHAC): National Canadian surveillance tracking moderate/severe/fatal adverse transfusion reactions with severity & imputability grading. Health Canada Blood Regulations: Legally mandatory reporting of serious/unexpected adverse reactions and fatal/serious errors & accidents (immediate/24h notice for fatalities + written investigation). CBS Lookback = DONOR tests positive later (HIV/HCV/HBV) → trace & notify prior recipients! CBS Traceback = RECIPIENT develops TTI or TRALI → trace implicated donors for testing, deferral & co-component quarantine!",
      siValue: "TTISS (PHAC) + Health Canada Blood Regulations · Fatal/Serious Notice: ≤24 Hours",
      examTrap:
        "Never mix up Lookback vs. Traceback: LOOKBACK starts at the DONOR (looking back at prior recipients), while TRACEBACK starts at the RECIPIENT (tracing back to implicated donors)!",
      is2026Update: true,
    },
  ],
  questions: [
    {
      id: "tm8-q01",
      discipline: "transfusion",
      moduleId: "tm-8",
      dacumDomain: "SF",
      dacumCode: "SF-3",
      difficulty: "foundational",
      stem: "Fifteen minutes after starting a unit of SAGM RBCs, a patient develops chills, fever, and low back pain. The nurse calls the Blood Bank for guidance. What is the mandatory immediate bedside action, what are the 3 immediate Blood Bank bench checks once the unit and post-transfusion specimens arrive, and what is the MOST common root cause of fatal Acute Hemolytic Transfusion Reactions (AHTR)?",
      options: [
        "Slow the infusion rate and give diphenhydramine; lab checks = repeat antibody panel, bilirubin, and blood culture; #1 cause of fatal AHTR = anti-Jkᵃ.",
        "STOP the transfusion immediately, keep the IV open with 0.9% normal saline, notify MD & Blood Bank, and return bag/tubing + fresh post-tx EDTA/clot; 3 immediate checks = (1) Clerical ID check, (2) Visual plasma hemolysis check vs. pre-tx, (3) Post-tx DAT vs. pre-tx; #1 cause of fatal AHTR = clerical/WBIT ABO mismatch.",
        "Complete the unit rapidly before clotting occurs; lab checks = cold agglutinin titer, fibrinogen, and urine protein; #1 cause of fatal AHTR = donor anti-HLA antibodies.",
        "Flush the remaining blood in the tubing into the patient with 5% dextrose before disconnecting; lab checks = Rh phenotyping, haptoglobin, and serum IgA; #1 cause of fatal AHTR = IgA deficiency.",
      ],
      correctIndex: 1,
      analogyRationale:
        "Pull the Fire Alarm immediately! Every suspected transfusion reaction requires an immediate **STOP**, maintaining venous access strictly with **0.9% normal saline** (fresh tubing — never flush residual blood in the line and never use 5% dextrose, which causes osmotic RBC lysis!), bedside ID verification, physician & Blood Bank notification, and return of the unit/tubing + fresh post-tx specimens. The Blood Bank then runs the **3 Mandatory Immediate Checks**: (1) **Clerical Check** (catching human misidentification / WBIT ABO mismatch — the **#1 cause of fatal AHTR**!), (2) **Visual Plasma Hemolysis Check** (post-tx vs. pre-tx), and (3) **Post-Transfusion DAT** (vs. pre-tx)!",
      distractorNotes: [
        "Option A violates universal patient safety: slowing the drip during an active ABO AHTR can be fatal, and anti-Jkᵃ classically causes DHTR (not fatal ABO AHTR).",
        "Option C is catastrophic: continuing to infuse an incompatible unit drives fulminant intravascular hemolysis, DIC, and death.",
        "Option D commits two lethal errors: flushing residual blood infuses more incompatible RBCs, and 5% dextrose lyses RBCs osmotically in the tubing!",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 16 (Transfusion Reaction Investigation); CSA Z902; CBS Clinical Guide to Transfusion; CAMLPR DACUM SF-3, EI-1.",
    },
    {
      id: "tm8-q02",
      discipline: "transfusion",
      moduleId: "tm-8",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "case",
      stem: "Due to a bedside patient-identification clerical error, a Group O RhD-positive man accidentally receives 60 mL of Group A RhD-positive RBCs before the transfusion is stopped. He develops rigors, flank pain, hypotension (78/46 mmHg), oozing at IV sites, and dark red urine. Post-transfusion plasma is bright pink (pre-transfusion was clear yellow), post-tx DAT is 2+ mixed-field (pre-tx 0), haptoglobin is <0.10 g/L, indirect bilirubin rises to 58 µmol/L, and LDH surges to 1,420 U/L. Which immunologic mechanism and clinical complications explain this crisis?",
      options: [
        "Acute Hemolytic Transfusion Reaction (AHTR): naturally occurring pentameric IgM anti-A/anti-A,B activates the full classical complement cascade (C5b–C9) causing rapid INTRAVASCULAR hemolysis, with life-threatening risk of DIC and acute renal failure.",
        "Delayed Hemolytic Transfusion Reaction (DHTR): anamnestic IgG anti-A causes slow extravascular macrophage removal without complement activation.",
        "Severe Anaphylactic Reaction: donor anti-HLA antibodies trigger non-cardiogenic pulmonary edema without RBC hemolysis.",
        "Febrile Non-Hemolytic Transfusion Reaction (FNHTR): donor leukocyte cytokines cause mild fever and false pink plasma from lipemia.",
      ],
      correctIndex: 0,
      analogyRationale:
        "Grounded directly in OCR Transfusion 100 Q14! Group O plasma contains potent naturally occurring **IgM anti-A and anti-A,B**. When Group A RBCs enter the circulation, pentameric IgM binds and drives the classical complement cascade all the way to the **C5b–C9 Membrane Attack Complex**, causing explosive **INTRAVASCULAR hemolysis**! Free hemoglobin turns plasma pink and spills into urine (hemoglobinuria), depleting haptoglobin (<0.10 g/L) while indirect bilirubin (58 µmol/L) and LDH (1,420 U/L) soar. Complement anaphylatoxins (C3a/C5a) and RBC stroma trigger shock, **DIC** (IV site oozing), and **acute renal failure**!",
      distractorNotes: [
        "Option B confuses acute ABO lysis with DHTR: ABO mismatch in a Group O recipient is immediate intravascular complement lysis, not a 5–14 day extravascular reaction.",
        "Option C misidentifies both anaphylaxis and TRALI — neither produces pink hemoglobinemia, hemoglobinuria, ↓haptoglobin, or a newly positive DAT!",
        "Option D ignores every hallmark of intravascular hemolysis (pink plasma, hemoglobinuria, DAT 2+, hypotension, oozing/DIC).",
      ],
      sourceCitation:
        "OCR-Verified Transfusion 100 Recall Q14 (Group O Recipient Transfused Group A RBCs); Harmening 6th Ed. Ch. 16 (AHTR Pathophysiology); CAMLPR DACUM EI-1, EI-2.",
    },
    {
      id: "tm8-q03",
      discipline: "transfusion",
      moduleId: "tm-8",
      dacumDomain: "EI",
      dacumCode: "EI-2",
      difficulty: "case",
      stem: "A 66-year-old woman (pre-transfusion antibody screen NEGATIVE) receives 2 units of crossmatch-compatible RBCs during orthopedic surgery and is discharged with Hb 104 g/L. Nine days later she returns fatigued and mildly jaundiced: Hb has dropped to 78 g/L, indirect bilirubin is 46 µmol/L, LDH is 590 U/L, smear shows spherocytes, and post-transfusion DAT is 2+ mixed-field with anti-IgG. Both her post-transfusion plasma panel and an acid eluate identify a new antibody: anti-Jkᵃ. What is the exact diagnosis, immune mechanism, and mandatory lifelong Canadian LIS action?",
      options: [
        "Acute Hemolytic Transfusion Reaction (AHTR) due to cold IgM anti-Jkᵃ; only prewarmed blood is needed for future transfusions.",
        "Delayed Serologic Transfusion Reaction (DSTR) with no hemolysis; no special RBC phenotyping is needed once her antibody screen fades back to negative.",
        "Delayed Hemolytic Transfusion Reaction (DHTR) caused by an anamnestic secondary IgG immune response (5–14 days post-tx) driving extravascular hemolysis; enter a LIFELONG Jk(a−) RBC requirement and full AHG crossmatch flag in the LIS!",
        "Post-Transfusion Purpura (PTP) caused by anti-Jkᵃ destroying autologous platelets; treat with random donor platelet transfusions.",
      ],
      correctIndex: 2,
      analogyRationale:
        "Textbook OCR Transfusion 100 Q7 & Q13! **Kidd anti-Jkᵃ** is the #1 classic culprit of **Delayed Hemolytic Transfusion Reaction (DHTR)** because Kidd antibodies notoriously fade below detectable screening levels over time. When Jk(a+) donor RBCs are transfused, memory B cells mount an **anamnestic secondary IgG response** within **5–14 days**, coating surviving donor cells (**mixed-field IgG DAT+**) and causing extravascular splenic/hepatic hemolysis (↓Hb 104 → 78 g/L, spherocytes, ↑indirect bilirubin & LDH)! Under CSA Z902, every clinically significant antibody MUST be honored **for LIFE** — Jk(a−) RBCs + full AHG crossmatch forever, even if her future screen turns negative again!",
      distractorNotes: [
        "Option A gets timing, immunoglobulin class, and blood selection wrong: DHTR occurs 5–14 days post-tx via warm IgG (never cold IgM), and requires Jk(a−) RBCs (not prewarming).",
        "Option B misclassifies overt clinical hemolysis (26 g/L Hb drop, spherocytes, bilirubin 46 µmol/L) as DSTR and violates the lifelong antigen-negative rule!",
        "Option D confuses RBC Kidd DHTR with platelet HPA-1a PTP (and random platelets are contraindicated in PTP anyway!).",
      ],
      sourceCitation:
        "OCR-Verified Transfusion 100 Recalls Q7 & Q13 (DHTR 5–14 Days & Anti-Jkᵃ Anamnestic Response); Harmening 6th Ed. Ch. 16; CSA Z902; CAMLPR DACUM EI-2, RC-3.",
    },
    {
      id: "tm8-q04",
      discipline: "transfusion",
      moduleId: "tm-8",
      dacumDomain: "EI",
      dacumCode: "EI-4",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "Under Canadian PHAC TTISS national hemovigilance surveillance, TACO is the #1 leading cause of transfusion-related mortality in Canada.",
      stem: "An 81-year-old man with chronic heart failure and renal insufficiency (Hb 69 g/L) receives 2 units of SAGM RBCs infused rapidly over 90 minutes total. One hour later he develops acute orthopnea, hypoxemia (SpO₂ 84%), bilateral pulmonary edema on chest X-ray, jugular venous distension, blood pressure elevated from 126/74 to 178/102 mmHg, and serum BNP of 1,680 ng/L. Blood Bank clerical, visual hemolysis, and post-tx DAT checks are all NEGATIVE. Which diagnosis, immediate management, and Canadian TTISS epidemiology fact are correct?",
      options: [
        "TRALI — caused by donor anti-HLA antibodies; withhold diuretics and notify CBS for immediate donor deferral.",
        "Acute Hemolytic Transfusion Reaction — infuse 2 L of normal saline rapidly to flush hemoglobin from the kidneys.",
        "Severe IgA-Deficiency Anaphylaxis — treat with epinephrine and order washed RBCs for all future transfusions.",
        "Transfusion-Associated Circulatory Overload (TACO) — #1 leading cause of transfusion-related mortality in Canada/TTISS; sit upright, give O₂ and IV diuretics (furosemide), and enforce single-unit slow infusions for future transfusions.",
      ],
      correctIndex: 3,
      analogyRationale:
        "Think of the **Flooded Plumbing Pipe**! Elderly CHF/renal patients cannot tolerate rapid multi-unit volume infusion. The combination of acute pulmonary edema within 6 hours, **HYPERTENSION** (178/102 mmHg), **jugular venous distension**, markedly elevated **BNP (1,680 ng/L)**, and negative hemolysis/DAT is classic **TACO**! Unlike TRALI (hypotension + normal BNP), TACO responds rapidly to **upright positioning, oxygen, and IV loop diuretics (furosemide)**, and stands as the **#1 cause of transfusion-related mortality reported in Canada under TTISS**!",
      distractorNotes: [
        "Option A confuses TACO with TRALI: TRALI causes HYPOTENSION, normal BNP, and NO fluid overload/JVD!",
        "Option B would be lethal: infusing 2 L of extra saline into a TACO patient with negative hemolysis/DAT dramatically worsens pulmonary edema!",
        "Option C describes IgA-deficiency anaphylaxis (bronchospasm/hypotension after a few mL), not post-2-unit volume overload with hypertension and ↑↑BNP.",
      ],
      sourceCitation:
        "PHAC TTISS National Hemovigilance Reports; Canadian Blood Services Clinical Guide to Transfusion (TACO vs. TRALI, 2025–2026); Harmening 6th Ed. Ch. 16; CAMLPR DACUM EI-4, RC-5.",
    },
    {
      id: "tm8-q05",
      discipline: "transfusion",
      moduleId: "tm-8",
      dacumDomain: "RC",
      dacumCode: "RC-5",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "Canadian Blood Services implemented a male-only / nulliparous female plasma policy that dramatically reduced plasma-associated TRALI, yet every suspected TRALI still mandates immediate CBS donor Traceback & TTISS reporting.",
      stem: "Three hours after receiving Frozen Plasma during liver biopsy bleeding, a 49-year-old woman develops sudden severe hypoxemia (PaO₂/FiO₂ 145), fever (38.4°C), bilateral 'white-out' pulmonary infiltrates on chest X-ray, HYPOTENSION (82/48 mmHg), normal BNP (65 ng/L), and NO jugular venous distension or response to furosemide. Clerical, hemolysis, and post-tx DAT checks are NEGATIVE. What is the pathophysiology, which Canadian Blood Services (CBS) policy dramatically reduced this reaction, and what reporting action is mandatory?",
      options: [
        "TACO from hyperosmolar citrate; prevented by universal leukoreduction; no CBS notification required.",
        "TRALI caused by donor anti-HLA or anti-HNA antibodies activating recipient pulmonary neutrophils (capillary leak); dramatically reduced by CBS male-only / nulliparous plasma policy; notify CBS immediately for implicated donor testing/deferral & co-component quarantine, and report to TTISS!",
        "TRALI caused by recipient anti-IgA antibodies; prevented by gamma irradiation of plasma; restart transfusion slowly after antihistamine.",
        "DHTR caused by anti-Kidd complement lysis in lung vessels; prevented by 96-hour specimen validity; report only if hemoglobin drops >30 g/L.",
      ],
      correctIndex: 1,
      analogyRationale:
        "Classic **Smoke-Triggered Sprinklers** (**TRALI**)! Onset ≤6 hours with acute hypoxemia, bilateral non-cardiogenic infiltrates, **HYPOTENSION (82/48 mmHg)**, **normal BNP (65 ng/L)**, and **no fluid overload** distinguishes TRALI cleanly from TACO! Donor **anti-HLA or anti-HNA antibodies** (most frequently from previously pregnant/parous donors) activate primed neutrophils in pulmonary capillaries, causing severe endothelial leak. Canada's **CBS male-only / nulliparous plasma policy** slashed plasma TRALI rates, AND every suspected TRALI MUST be reported STAT to **CBS** (to quarantine co-components, test implicated donors, and defer HLA/HNA-positive donors) and to **PHAC TTISS**!",
      distractorNotes: [
        "Option A confuses hypotensive normal-BNP TRALI with TACO — failing to notify CBS leaves an HLA-sensitized donor active in the blood supply!",
        "Option C mixes up TRALI with IgA anaphylaxis and TA-GVHD irradiation (irradiation does NOT prevent TRALI, and plasma is never restarted!).",
        "Option D confuses acute pulmonary TRALI with 5–14 day hemolytic anti-Jkᵃ DHTR (note DAT and hemolysis are negative here!).",
      ],
      sourceCitation:
        "Canadian Blood Services TRALI Mitigation & Reporting Policy (2025–2026); PHAC TTISS; Harmening 6th Ed. Ch. 16 (pp. 377–379); CAMLPR DACUM RC-5, RC-7, EI-4.",
    },
    {
      id: "tm8-q06",
      discipline: "transfusion",
      moduleId: "tm-8",
      dacumDomain: "SF",
      dacumCode: "SF-6",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "Canadian Blood Services completed 100% transition to 7-day INTERCEPT (amotosalen + UVA) pathogen-reduced platelets, drastically reducing septic platelet reactions, while psychrophilic Gram-negative bacteria (*Yersinia enterocolitica*, *Serratia*, *Pseudomonas*) remain a critical cold-stored RBC hazard.",
      stem: "Thirty minutes into an RBC transfusion, a patient's temperature spikes from 36.9°C to 39.7°C (+2.8°C) with violent rigors, nausea, and septic shock (BP 74/42 mmHg). The Blood Bank finds clerical check OK, clear post-tx plasma, and negative DAT, but notices a slightly dark purple tint in the residual RBC bag. Which immediate laboratory/inventory actions are MANDATORY, and which 2026 CBS technology has slashed bacterial sepsis in historically highest-risk room-temperature platelets?",
      options: [
        "Order immediate Gram stain + blood cultures of BOTH the patient AND the residual blood bag, QUARANTINE all co-components from the same donation immediately, notify CBS & TTISS (suspect psychrophilic Gram-negative rod like Yersinia enterocolitica); CBS 7-day INTERCEPT (amotosalen + UVA) pathogen-reduced platelets slashed platelet sepsis nationwide!",
        "Classify as benign FNHTR because DAT and hemolysis are negative, discard the RBC bag into biohazard waste, and pre-medicate with acetaminophen for the next unit.",
        "Refrigerate platelets at 1–6°C instead of 20–24°C to stop bacterial growth, and culture only the patient's urine.",
        "Irradiate the remaining co-components at 25 Gy to sterilize any contaminating bacteria and return them to general inventory.",
      ],
      correctIndex: 0,
      analogyRationale:
        "High fever (>2°C jump), violent rigors, septic shock, and a dark purple RBC bag with negative DAT/hemolysis scream **Septic Bacterial Contamination** (in cold 1–6°C RBCs, classically psychrophilic *Yersinia enterocolitica*, *Serratia*, or *Pseudomonas*!). Mandatory immediate actions: (1) **Gram stain + aerobic/anaerobic blood cultures of BOTH the patient AND the residual blood bag** (never discard the bag!), (2) **QUARANTINE all co-components** from that same donation immediately, and (3) notify **CBS STAT** (national recall/Traceback) & report to **TTISS / Health Canada**! Historically, 20–24°C platelets carried the highest septic risk (skin flora *Staph*/*Bacillus*), now dramatically reduced by **CBS 2026 7-day INTERCEPT pathogen-reduced platelets**!",
      distractorNotes: [
        "Option B is deadly: mislabeling a +2.8°C rigors/shock sepsis event as 'benign FNHTR' and throwing away the bag destroys diagnostic proof and leaves contaminated co-components in inventory!",
        "Option C violates platelet cold-chain physiology (refrigerating platelets destroys their survival!) and skips culturing the blood bag.",
        "Option D is a dangerous misconception: 25 Gy gamma irradiation inactivates donor T lymphocytes (preventing TA-GVHD), NOT bacterial contamination or endotoxin!",
      ],
      sourceCitation:
        "Canadian Blood Services 7-Day INTERCEPT Pathogen-Reduced Platelets & Septic Reaction Protocol (2025–2026); PHAC TTISS; Harmening 6th Ed. Ch. 16; CAMLPR DACUM SF-6, RC-7.",
    },
    {
      id: "tm8-q07",
      discipline: "transfusion",
      moduleId: "tm-8",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "applied",
      is2026Update: true,
      canadaUpdateNote:
        "Universal pre-storage leukoreduction (<5 × 10⁶ residual WBCs/unit) implemented nationwide by Canadian Blood Services drastically reduced FNHTR rates by removing donor leukocytes before storage cytokine release.",
      stem: "Near the end of a packed RBC transfusion, a 57-year-old oncology patient's temperature rises from 36.8°C to 38.1°C (+1.3°C) with mild chills. Blood pressure, heart rate, and O₂ saturation remain completely stable. The transfusion is stopped; clerical ID check, visual plasma hemolysis check, post-tx DAT, and blood cultures are all NEGATIVE. What is the primary mechanism of this reaction, and which universal Canadian Blood Services manufacturing step dramatically reduced its incidence?",
      options: [
        "Severe IgA-deficiency anaphylaxis mediated by IgE; prevented by male-only plasma donation.",
        "Complement-mediated AHTR from residual anti-Lewis; prevented by warming RBCs to 37°C before infusion.",
        "Febrile Non-Hemolytic Transfusion Reaction (FNHTR) caused by donor WBC-derived pyrogenic cytokines (IL-1, IL-6, TNF-α) or recipient anti-HLA antibodies; dramatically reduced by Canadian universal pre-storage leukoreduction (<5 × 10⁶ WBCs/unit).",
        "TA-GVHD mediated by donor T lymphocytes; prevented by adding SAGM additive solution.",
      ],
      correctIndex: 2,
      analogyRationale:
        "A temperature jump of **≥1°C** with mild chills, stable hemodynamics, and strictly NEGATIVE clerical, hemolysis, DAT, and sepsis checks defines **Febrile Non-Hemolytic Transfusion Reaction (FNHTR)** — always a diagnosis of exclusion after ruling out AHTR and bacterial sepsis! FNHTR is triggered by pyrogenic cytokines (IL-1, IL-6, TNF-α) accumulating from donor leukocytes during storage or by recipient anti-HLA antibodies reacting against donor WBCs. **Universal pre-storage leukoreduction** at CBS (<5 × 10⁶ WBCs/unit) filters out WBCs BEFORE storage, slashing FNHTR nationwide!",
      distractorNotes: [
        "Option A confuses mild febrile FNHTR with afebrile IgA anaphylaxis and TRALI male-only plasma policy.",
        "Option B falsely labels a negative-DAT/negative-hemolysis event as AHTR (and anti-Leᵃ/Leᵇ rarely cause AHTR).",
        "Option D confuses acute FNHTR with delayed 1–4 week TA-GVHD (and SAGM extends RBC shelf life to 42 days, it does not prevent TA-GVHD or FNHTR!).",
      ],
      sourceCitation:
        "Canadian Blood Services Universal Pre-Storage Leukoreduction Standards; CSA Z902; Harmening 6th Ed. Ch. 16 (FNHTR); CAMLPR DACUM EI-1, SF-3.",
    },
    {
      id: "tm8-q08",
      discipline: "transfusion",
      moduleId: "tm-8",
      dacumDomain: "PR",
      dacumCode: "PR-3",
      difficulty: "case",
      stem: "A postpartum woman receives 1 unit of crossmatch-compatible SAGM RBCs. Thirty minutes into the infusion, the nurse notifies the Blood Bank that the patient developed localized red hives (urticaria) and itching on her forearms, with NO fever (36.8°C), NO wheezing, and normal vital signs (BP 118/72 mmHg, SpO₂ 99%). The transfusion was paused, and visual hemolysis and post-tx DAT are NEGATIVE. Which reaction occurred, and what makes its clinical management UNIQUE among all transfusion reactions?",
      options: [
        "Anaphylactic reaction — permanently discard the unit, administer IV epinephrine immediately, and quarantine all donor co-components.",
        "Febrile Non-Hemolytic Transfusion Reaction — administer acetaminophen and discard the unit immediately.",
        "Acute Hemolytic Transfusion Reaction — hold the unit and initiate a STAT CBS Traceback investigation.",
        "Mild Allergic (Urticarial) Transfusion Reaction — the ONLY reaction where, after pausing, ruling out systemic symptoms/hemolysis, and administering an antihistamine per physician order, the same unit may be cautiously RESUMED if hives resolve completely (within the 4-hour infusion limit).",
      ],
      correctIndex: 3,
      analogyRationale:
        "Directly grounded in OCR Transfusion 100 Q30! Localized hives (urticaria) and pruritus ONLY — afebrile, stable vitals, clear airway, and negative hemolysis/DAT — define a **Mild Allergic (Urticarial) Reaction** mediated by recipient IgE reacting to soluble donor plasma proteins (releasing mast-cell histamine). This is the **ONLY transfusion reaction** where the physician may pause the infusion, administer an antihistamine (e.g., diphenhydramine), and cautiously **resume the SAME unit** once symptoms resolve (provided total infusion finishes within 4 hours)!",
      distractorNotes: [
        "Option A confuses localized cutaneous hives with systemic life-threatening anaphylaxis (bronchospasm, hypotension, laryngeal edema).",
        "Option B ignores that the patient is completely afebrile (36.8°C) with urticaria (histamine-mediated, not cytokine-mediated FNHTR).",
        "Option C ignores the completely negative hemolysis and DAT checks plus absence of any hemolytic symptoms.",
      ],
      sourceCitation:
        "OCR-Verified Transfusion 100 Recall Q30 (Postpartum Localized Hives & Pruritus, Negative DAT/Hemolysis); CBS Clinical Guide to Transfusion; Harmening 6th Ed. Ch. 16; CAMLPR DACUM PR-3, EI-1.",
    },
    {
      id: "tm8-q09",
      discipline: "transfusion",
      moduleId: "tm-8",
      dacumDomain: "EI",
      dacumCode: "EI-4",
      difficulty: "applied",
      stem: "Within 5 minutes of starting a unit of RBCs (after less than 10 mL infused), a 41-year-old woman suddenly develops severe bronchospasm, laryngeal stridor, flushing, abdominal cramping, and hypotension (70/40 mmHg) WITHOUT fever. The transfusion is stopped permanently and IM epinephrine is administered. Clerical, visual hemolysis, and post-tx DAT checks are all NEGATIVE. Which underlying recipient deficiency and antibody most classically cause this emergency, and what modified RBC component prevents recurrence?",
      options: [
        "Severe IgA deficiency (<0.0005 g/L) with class-specific anti-IgA antibodies; future transfusions require saline-WASHED RBCs (removes plasma IgA; 24h expiry at 1–6°C) or certified IgA-deficient donor components from Canadian Blood Services.",
        "Haptoglobin excess with IgM anti-I; future transfusions require pre-storage leukoreduced RBCs infused through a blood warmer.",
        "Complement C3 deficiency with warm IgG autoantibodies; future transfusions require gamma-irradiated RBCs.",
        "Factor VIII deficiency with anti-HLA antibodies; future transfusions require pooled cryoprecipitate instead of RBCs.",
      ],
      correctIndex: 0,
      analogyRationale:
        "Lightning-fast airway compromise, bronchospasm, and shock after ONLY a few milliliters (<10 mL) with NO fever and negative hemolysis/DAT is the textbook signature of **Anaphylactic Transfusion Reaction**! Classically driven by **class-specific anti-IgA** in a **severely IgA-deficient** patient reacting violently with trace IgA in donor plasma! Never restart the bag (epinephrine STAT!). To prevent lethal recurrence, remove donor plasma completely via **saline-WASHED RBCs** (24-hour open-system expiry at 1–6°C) or request certified **IgA-deficient donor components** through the CBS Rare Blood / IgA-deficient program!",
      distractorNotes: [
        "Option B confuses IgA anaphylaxis with Cold Agglutinin Disease — standard leukoreduced RBCs still contain residual plasma IgA that triggers fatal anaphylaxis!",
        "Option C confuses anaphylaxis with TA-GVHD prevention — gamma irradiation leaves donor plasma IgA completely intact!",
        "Option D is physiologically unrelated: cryoprecipitate contains plasma IgA (dangerous here!) and cannot replace oxygen-carrying RBCs.",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 16 (Anaphylactic Transfusion Reactions & IgA Deficiency); Canadian Blood Services IgA-Deficient Component Guidelines; CSA Z902; CAMLPR DACUM EI-4, SF-3.",
    },
    {
      id: "tm8-q10",
      discipline: "transfusion",
      moduleId: "tm-8",
      dacumDomain: "SF",
      dacumCode: "SF-3",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "Canadian CSA Z902 limits irradiated RBC expiry to 14 days post-irradiation OR 28 days from collection (whichever comes first — stricter than the US 28 days post-irradiation!), while CBS INTERCEPT pathogen-reduced platelets already prevent TA-GVHD without extra gamma irradiation.",
      stem: "A patient with Hodgkin lymphoma undergoing fludarabine chemotherapy accidentally receives a non-irradiated directed RBC unit donated by her brother. Seventeen days later, she develops high fever, diffuse maculopapular rash, profuse watery diarrhea, markedly elevated liver enzymes (ALT 410 U/L), and severe pancytopenia (Hb 64 g/L, WBC 0.6 × 10⁹/L, platelets 18 × 10⁹/L). What fatal delayed complication occurred, why did Canadian universal leukoreduction fail to prevent it, and what is the EXACT CSA Z902 expiry rule for preventive irradiated RBCs?",
      options: [
        "Post-Transfusion Purpura (PTP); leukoreduction misses platelets; CSA Z902 irradiated RBCs expire 42 days from collection.",
        "Transfusion-Associated Graft-Versus-Host Disease (TA-GVHD, >90% fatal donor T-cell engraftment); leukoreduction leaves enough viable T lymphocytes to cause TA-GVHD; prevent with 25 Gy irradiation, with CSA Z902 irradiated RBC expiry = 14 days post-irradiation OR 28 days from collection (whichever comes FIRST)!",
        "Delayed Hemolytic Transfusion Reaction (DHTR); leukoreduction only filters Group O cells; CSA Z902 irradiated RBCs expire 28 days from the date of irradiation regardless of collection date.",
        "TRALI; leukoreduction does not remove donor IgG; CSA Z902 irradiated RBCs expire 24 hours after irradiation.",
      ],
      correctIndex: 1,
      analogyRationale:
        "Every hallmark of **Transfusion-Associated Graft-Versus-Host Disease (TA-GVHD)** is present: high-risk host (Hodgkin lymphoma + purine analog fludarabine + HLA-similar directed blood relative!), onset **1–4 weeks post-transfusion**, skin rash + watery diarrhea + liver dysfunction + devastating **pancytopenia** (bone marrow aplasia → **>90% fatal**!). **Critical Canadian exam traps**: (1) Universal pre-storage leukoreduction does **NOT** prevent TA-GVHD (residual T cells still engraft!), and (2) under **CSA Z902**, irradiated RBCs expire **14 days post-irradiation OR 28 days from collection, whichever comes FIRST** (unlike US 28 days post-irradiation!), while **CBS INTERCEPT pathogen-reduced platelets** already inactivate T cells without extra gamma irradiation!",
      distractorNotes: [
        "Option A confuses pancytopenia + rash/diarrhea/hepatitis (TA-GVHD) with isolated severe thrombocytopenia (PTP) and states the non-irradiated 42-day SAGM shelf life.",
        "Option C misidentifies TA-GVHD as DHTR and falls straight into the US textbook 28-day post-irradiation expiry trap instead of Canadian CSA Z902 (14d post-irr / 28d collection)!",
        "Option D confuses delayed 17-day pancytopenia with acute 6-hour pulmonary TRALI and cites the 24-hour washed RBC expiry instead of irradiated RBC expiry!",
      ],
      sourceCitation:
        "CSA Z902: Blood and Blood Components (Irradiated RBC Expiry 14d/28d); CBS Clinical Guide & INTERCEPT PR Platelets (2025–2026); OCR Transfusion 100 Q24; Harmening 6th Ed. Ch. 16; CAMLPR DACUM SF-3, EI-4.",
    },
    {
      id: "tm8-q11",
      discipline: "transfusion",
      moduleId: "tm-8",
      dacumDomain: "EI",
      dacumCode: "EI-2",
      difficulty: "applied",
      stem: "Four days after a viral upper respiratory illness, a 5-year-old boy plays outdoors in winter snow and suddenly passes dark burgundy urine. Lab work reveals Hb 68 g/L, indirect bilirubin 54 µmol/L, LDH 1,680 U/L, haptoglobin <0.10 g/L, and strongly positive urine hemoglobin. His monospecific DAT is 0 with anti-IgG and 2+ with anti-C3d. Serum incubated with P-positive Group O RBCs and fresh complement at 4°C for 30 minutes followed by warming to 37°C produces brisk hemolysis, while the continuous 37°C control shows ZERO hemolysis. Which AIHA entity, confirmatory test, and antibody class/specificity are demonstrated?",
      options: [
        "Warm AIHA; Acid Elution Test; monophasic warm IgG panagglutinin.",
        "Cold Agglutinin Disease (CAD); Cold Agglutinin Titer; pentameric IgM auto-anti-I.",
        "Paroxysmal Cold Hemoglobinuria (PCH); positive Donath-Landsteiner Test; biphasic IgG auto-anti-P that binds RBCs at 4°C and activates complement intravascular hemolysis at 37°C.",
        "Paroxysmal Nocturnal Hemoglobinuria (PNH); Sucrose Hemolysis Test; acquired PIG-A mutation lacking CD55/CD59.",
      ],
      correctIndex: 2,
      analogyRationale:
        "One of the highest-yield Transfusion Medicine differentials on the CAMLPR exam! **Paroxysmal Cold Hemoglobinuria (PCH)** classically presents in young children after a viral infection with sudden cold-triggered intravascular hemoglobinuria and a **C3d-ONLY positive DAT** (anti-IgG = 0!). The confirmatory **Donath-Landsteiner Test** proves a **biphasic IgG auto-anti-P**: in phase 1 (4°C) the IgG binds P-positive RBCs and initiates complement attachment; in phase 2 (warming to 37°C) the IgG dissociates while complement finishes lysing the RBCs intravascularly!",
      distractorNotes: [
        "Option A describes Warm AIHA (IgG+ DAT at 37°C, extravascular spherocytes, panreactive eluate — no biphasic 4°C → 37°C hemolysis!).",
        "Option B is the #1 distractor: Cold Agglutinin Disease also gives a C3d-only DAT, but CAD is mediated by cold IgM anti-I (*Mycoplasma*/lymphoma) with strong 4°C agglutination, NOT biphasic IgG anti-P hemolysis!",
        "Option D describes PNH (non-immune clonal GPI-anchor / CD55 / CD59 deficiency diagnosed by flow cytometry, with a NEGATIVE DAT — OCR Q68!).",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 20 (Autoimmune Hemolytic Anemias — PCH & Donath-Landsteiner Test); OCR Transfusion 100 Q63 & Q68; CAMLPR DACUM EI-2, EI-4.",
    },
    {
      id: "tm8-q12",
      discipline: "transfusion",
      moduleId: "tm-8",
      dacumDomain: "EI",
      dacumCode: "EI-4",
      difficulty: "applied",
      stem: "A Blood Bank technologist reviews four untransfused patients with newly positive DATs triggered by medications: (1) high-dose IV penicillin (IgG DAT+, extravascular hemolysis, eluate reacts ONLY with penicillin-coated RBCs); (2) ceftriaxone (acute intravascular hemolysis, DAT C3d+); (3) methyldopa (IgG DAT+, panreactive eluate reacting with untreated panel cells); and (4) a first-generation cephalosporin (DAT 2+, eluate completely NEGATIVE, Hb stable with ZERO hemolysis). Which sequence correctly matches Mechanisms 1 → 2 → 3 → 4?",
      options: [
        "1: True Autoantibody · 2: Non-Immunologic Protein Adsorption · 3: Drug Adsorption (Hapten) · 4: Immune Complex.",
        "1: Immune Complex · 2: Drug Adsorption (Hapten) · 3: Non-Immunologic Protein Adsorption · 4: True Autoantibody.",
        "1: Non-Immunologic Protein Adsorption · 2: True Autoantibody · 3: Immune Complex · 4: Drug Adsorption (Hapten).",
        "1: Drug Adsorption (Hapten) · 2: Immune Complex (Ternary) · 3: True Drug-Induced Autoantibody · 4: Non-Immunologic Protein Adsorption.",
      ],
      correctIndex: 3,
      analogyRationale:
        "Master all four classic **Drug-Induced Positive DAT / AIHA** mechanisms in one clean glance! (1) **Penicillin = Drug Adsorption / Hapten**: high-dose drug binds covalently to RBCs → IgG antibody targets drug-coated cells ONLY (eluate is negative with normal untreated RBCs!). (2) **Ceftriaxone / Quinidine = Immune Complex / Ternary**: small drug dose activates complement → explosive intravascular hemolysis & C3d+ DAT! (3) **Methyldopa / Fludarabine = True Drug-Induced Autoantibody**: induces true warm IgG autoantibodies reacting panreactively WITHOUT drug present (serologically identical to Warm AIHA!). (4) **Cephalosporins = Non-Immunologic Protein Adsorption**: modifies the RBC membrane so plasma proteins adhere nonspecifically → positive DAT, NEGATIVE eluate, and **ZERO clinical hemolysis**!",
      distractorNotes: [
        "Option A scrambles all four classic drug archetypes — remember cephalosporin non-immunologic adsorption causes ZERO hemolysis and a negative eluate!",
        "Option B reverses penicillin (hapten) and ceftriaxone (immune complex intravascular lysis), and misassigns methyldopa.",
        "Option C confuses non-immunologic cephalosporin protein sticking with penicillin hapten hemolysis.",
      ],
      sourceCitation:
        "Harmening Modern Blood Banking 6th Ed. Ch. 20 (Drug-Induced Immune Hemolytic Anemia — 4 Mechanisms); OCR Transfusion 100 Q63; CAMLPR DACUM EI-4, EI-2.",
    },
    {
      id: "tm8-q13",
      discipline: "transfusion",
      moduleId: "tm-8",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "case",
      stem: "Compare two neonatal HDFN bench cases: Case A is the FIRSTborn Group A infant of a Group O mother who develops mild jaundice at 30 hours (total bilirubin 195 µmol/L), prominent microspherocytes on smear, and a weak (1+) cord DAT. Case B is a washed cord blood specimen from an infant of a sensitized RhD-negative mother (active anti-D): immediate-spin anti-D is 0, while the cord DAT is strongly POSITIVE (3+ IgG). Which combined interpretation is 100% accurate?",
      options: [
        "Case A = classic ABO HDFN (Group O mothers carry IgG anti-A,B, so it occurs in FIRST pregnancies with microspherocytes and weak/negative DAT); Case B = RhD type CANNOT be reliably determined by routine weak D testing because the 3+ cord DAT causes a false-positive AHG reaction (prevented in unsensitized RhD− mothers by 300 µg RhIG at 28 wk + ≤72h delivery)!",
        "Case A cannot be ABO HDFN because ABO HDFN never occurs in a first pregnancy; Case B should immediately proceed to weak D testing at AHG to confirm RhD-positive status.",
        "Case A requires urgent intrauterine exchange transfusion because microspherocytes indicate fatal hydrops; Case B confirms the infant is strictly RhD-negative because IS anti-D was 0.",
        "Case A requires 300 µg RhIG for the Group O mother within 72 hours; Case B must have reverse ABO grouping performed on cord serum to resolve the positive DAT.",
      ],
      correctIndex: 0,
      analogyRationale:
        "Two classic CAMLPR / OCR Transfusion 100 pearls (Q76, Q78, Q91) combined! In **Case A (ABO HDFN)**: Group O mothers naturally produce **IgG anti-A,B** that crosses the placenta, so ABO HDFN commonly occurs in the **FIRST pregnancy**, presents mildly with abundant **microspherocytes**, and yields a **weak or negative DAT**! In **Case B (OCR Q91 Cord Trap!)**: Heavy maternal anti-D coating can block IS anti-D sites while generating a **3+ positive cord DAT** — performing a weak D test at AHG is **INVALID** because AHG will bind the already-attached maternal IgG (false positive!), so the infant's Rh type **cannot be determined** without elution/gentler dissociation or molecular typing! Unsensitized RhD− mothers prevent RhD HDFN via **300 µg RhIG at 28 weeks + within 72 hours of delivery** (OCR Q76)!",
      distractorNotes: [
        "Option B fails BOTH classic rules: ABO HDFN DOES occur in first pregnancies, and weak D testing is strictly invalid when the DAT is 3+ positive!",
        "Option C overstates ABO HDFN severity (rarely requires exchange; phototherapy suffices) and ignores blocked-D false negatives in a heavily sensitized infant.",
        "Option D misapplies RhIG (RhIG prevents anti-D only, never ABO HDFN!) and violates OCR Q78 (never perform reverse ABO grouping on cord blood!).",
      ],
      sourceCitation:
        "OCR-Verified Transfusion 100 Recalls Q76 (RhIG ≤72h), Q78 (No Cord Reverse Grouping) & Q91 (3+ Cord DAT Blocks Weak D); Harmening 6th Ed. Ch. 19; SOGC Guideline No. 448; CAMLPR DACUM EI-1, EI-6.",
    },
    {
      id: "tm8-q14",
      discipline: "transfusion",
      moduleId: "tm-8",
      dacumDomain: "EI",
      dacumCode: "EI-6",
      difficulty: "case",
      stem: "A 31-year-old pregnant woman (previously transfused after a motor vehicle collision) has a confirmed warm IgG anti-K (titer 32). At 26 weeks gestation, fetal MCA-PSV Doppler signals severe fetal anemia, and cordocentesis shows fetal Hb 58 g/L with surprisingly LOW reticulocytes and only mildly elevated bilirubin. Why does Kell (anti-K) HDFN display this unique lab profile, and what RBC product MUST be selected for an emergency Intrauterine Transfusion (IUT) when the fetal ABO/Rh type is unknown?",
      options: [
        "Anti-K is strictly IgM and only lyses maternal RBCs; issue random crossmatched Group AB RhD-positive RBCs stored for 35 days.",
        "Anti-K destroys early Kell-positive erythroid progenitor cells in fetal bone marrow, actively SUPPRESSING erythropoiesis (causing severe anemia with low retics & mild bilirubin); issue Group O RhD-negative, K-negative, irradiated, leukoreduced (CMV-safe), HbS-negative, fresh (<7 days old) RBCs crossmatch-compatible with maternal plasma!",
        "Anti-K causes exclusively intravascular complement lysis identical to ABO AHTR; issue non-irradiated Group O RhD-positive RBCs directly from routine inventory.",
        "Anti-K only affects mature RBCs after birth and never causes fetal anemia; hold transfusion until 40 weeks gestation.",
      ],
      correctIndex: 1,
      analogyRationale:
        "High-yield Kell HDFN & IUT mastery (grounded in Harmening Ch. 19 + OCR Transfusion 100 Q64)! Unlike Rh antibodies (which target mature RBCs and trigger vigorous reticulocytosis + high bilirubin), **maternal anti-K** binds Kell antigens expressed very early on fetal erythroid progenitor cells in the bone marrow — actively **SUPPRESSING erythropoiesis**! Consequently, fetal Hb plunges severely while reticulocytes and bilirubin remain deceptively low! For **Intrauterine Transfusion (IUT)** when fetal type is unknown (OCR Q64), issue **Group O RhD-negative, K-negative** (antigen-negative for maternal antibody!), **irradiated** (prevent fetal TA-GVHD!), **leukoreduced / CMV-safe**, **HbS-negative**, **fresh (<7 days old)** packed RBCs (high Hct ~0.75–0.85, low K⁺, high 2,3-DPG), crossmatched against maternal plasma!",
      distractorNotes: [
        "Option A is immunologically wrong (anti-K is IgG and crosses the placenta!) and picks catastrophic Group AB RhD+ old RBCs for an unknown-type fetus!",
        "Option C misses Kell's signature bone-marrow suppression AND violates mandatory O-negative + irradiation rules for IUT (non-irradiated blood risks fatal fetal TA-GVHD!).",
        "Option D is dangerously false: anti-K causes severe, rapid mid-trimester fetal anemia and hydrops even at lower titers than anti-D!",
      ],
      sourceCitation:
        "OCR-Verified Transfusion 100 Recall Q64 (Unknown-Type IUT = Group O RhD-Negative); Harmening 6th Ed. Ch. 19 (Kell HDFN & IUT Specs); CBS Clinical Guide; CAMLPR DACUM EI-6, EI-4.",
    },
    {
      id: "tm8-q15",
      discipline: "transfusion",
      moduleId: "tm-8",
      dacumDomain: "RC",
      dacumCode: "RC-7",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "Under 2026 Canadian hemovigilance standards, hospitals report serious adverse transfusion reactions to PHAC TTISS and Health Canada Blood Regulations, and coordinate Lookback (donor-initiated) vs. Traceback (recipient-initiated) investigations with Canadian Blood Services.",
      stem: "Four months after receiving 2 units of SAGM RBCs and 1 pool of platelets at a Canadian hospital, a previously seronegative patient tests newly positive for Hepatitis C virus (HCV RNA positive) with no other risk factors. The hospital Transfusion Service initiates a formal investigation with Canadian Blood Services (CBS) and national hemovigilance authorities. Which terminology correctly defines this RECIPIENT-initiated investigation versus a DONOR-initiated investigation, and which Canadian regulatory/surveillance bodies receive mandatory serious adverse transfusion reaction reports?",
      options: [
        "This recipient-initiated investigation is a 'Lookback' (donor-initiated = 'Traceback'); report strictly to the US FDA CBER.",
        "This recipient-initiated investigation is a 'Quarantine Waiver'; no reporting is required because HCV was detected more than 24 hours after transfusion.",
        "This recipient-initiated investigation is a 'Traceback' (tracing back from an infected/TRALI recipient to test/defer implicated donors & quarantine co-components; contrast 'Lookback' = donor tests positive later → notify prior recipients); submit mandatory Canadian reporting under Health Canada Blood Regulations and the PHAC TTISS (Transfusion Transmitted Injuries Surveillance System)!",
        "This recipient-initiated investigation is an 'Electronic Crossmatch Audit'; report solely to the hospital pharmacy committee.",
      ],
      correctIndex: 2,
      analogyRationale:
        "Lock in Canadian Hemovigilance precision! Never swap **Lookback** and **Traceback**: (1) **Traceback** starts with the **RECIPIENT** (a transfused patient develops an infection like HCV/HBV/HIV, bacterial sepsis, or TRALI → hospital alerts CBS to trace back to all implicated donors, quarantine remaining co-components, and test/defer positive donors!); (2) **Lookback** starts with the **DONOR** (a repeat donor tests positive today → CBS looks back at their prior donations and directs hospitals to trace and test past recipients!). Nationally, Canadian hospitals report serious adverse transfusion reactions and transfusion-transmitted infections under federal **Health Canada Blood Regulations** and to the Public Health Agency of Canada's **TTISS** (Transfusion Transmitted Injuries Surveillance System)!",
      distractorNotes: [
        "Option A reverses Lookback and Traceback completely AND cites the US FDA CBER instead of Health Canada / PHAC TTISS!",
        "Option B violates federal Health Canada Blood Regulations — delayed transfusion-transmitted infections discovered months later still require mandatory Traceback and regulatory reporting!",
        "Option D confuses national blood safety hemovigilance with an internal LIS audit or pharmacy review.",
      ],
      sourceCitation:
        "Health Canada Blood Regulations (SOR/2013-178); Public Health Agency of Canada (PHAC) TTISS National Hemovigilance System (2025–2026); Canadian Blood Services Lookback & Traceback Protocols; CAMLPR DACUM RC-7, RC-5, PR-1, PR-5.",
    },
  ],
  sources: [
    "CAMLPR Transfusion Medicine DACUM Competency Profile (Feb 2025): EI-1, EI-2, EI-4, EI-6, RC-1, RC-3, RC-5, RC-7, SF-1, SF-3, SF-6, PR-1, PR-3, PR-5",
    "Public Health Agency of Canada (PHAC) Transfusion Transmitted Injuries Surveillance System (TTISS) & Health Canada Blood Regulations (SOR/2013-178) — Mandatory Hemovigilance & Adverse Reaction Reporting (2025–2026)",
    "Canadian Blood Services (CBS) Clinical Guide to Transfusion: Acute/Delayed Transfusion Reactions, Male-Only Plasma TRALI Mitigation, 7-Day INTERCEPT Pathogen-Reduced Platelets, Lookback/Traceback & IgA-Deficient Component Registry (2025–2026)",
    "CSA Z902: Blood and Blood Components, CSTM Standards & SOGC Guideline No. 448 (Irradiated RBC 14d/28d Expiry, Two-Determination ABO, 300 µg RhIG & HDFN)",
    "Harmening D.M., Modern Blood Banking & Transfusion Practices, 6th Ed. (2012) — Chapters 16 (Adverse Effects), 19 (HDFN) & 20 (AIHA)",
    "Elsevier Quick Review Cards (QRC) Immunohematology Ch. 6 & OCR-Verified CSMLS Transfusion 100 Exam Recalls (Q7, Q13, Q14, Q24, Q30, Q63, Q64, Q68, Q76, Q78, Q90, Q91)",
  ],
};
