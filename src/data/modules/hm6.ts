import type { StudyModule } from "@/types/portal";

export const HM6_MODULE: StudyModule = {
  id: "hm-6",
  code: "HM-6",
  discipline: "hematology",
  order: 6,
  title: "Hematologic Malignancies — WHO 2022 Leukemias, MDS, MPNs & Myeloma",
  subtitle:
    "Genetics-first WHO 5th Ed. (2022)/ICC framework: AML & APL t(15;17) DIC emergency, ALL, CML BCR::ABL1, CLL smudge cells, Ph-negative MPNs (JAK2/CALR/MPL), MDS dysplasia, Hodgkin/NHL, and Multiple Myeloma.",
  status: "ready",
  releasePhase: 4,
  estimatedMinutes: 95,
  dacumDomains: ["EI", "PT", "RC"],
  dacumSummary:
    "Covers CAMLPR Hematology DACUM Evaluation & Interpretation (EI-1, EI-2, EI-3, EI-4, EI-5: acute vs. chronic leukemia triage, WHO 5th Ed. 2022 / ICC genetics-first AML and APL classification, B-ALL vs. T-ALL, CML BCR::ABL1 vs. leukemoid reaction, CLL smudge-cell differentiation, Hairy Cell Leukemia, Ph-negative MPNs PV/ET/PMF, MDS morphologic dysplasia and ringed sideroblasts, Hodgkin/Burkitt lymphomas, and Multiple Myeloma vs. Waldenström Macroglobulinemia), Preparation & Testing (PT-3, PT-4, PT-5, PT-7, PT-8, PT-9, PT-10: 22% bovine albumin smear preparation for CLL smudge cells, multiparameter flow cytometry, PCR/FISH molecular correlation, cytochemical stain limitations, and urine dipstick Bence Jones limitations), and Reporting & Communication (RC-1, RC-2, RC-3, RC-5, RC-7: STAT critical communication for suspected APL with DIC, hematopathologist referral workflows, and standardized WHO 2022 LIS reporting).",
  audioUrl: "/audio/hm-6.mp3",
  audioDurationSec: 1380,
  podcastChapters: [
    {
      index: 0,
      title: "The Runaway Factory Assembly Line — Acute vs. Chronic, AML & STAT APL t(15;17) Emergency",
      startSec: 0,
      analogyId: "hm6-a1",
      treeId: "hm6-tree-1",
      summary:
        "Acute (jammed immature blasts → pancytopenia) vs. Chronic (mature clonal overproduction), AML Auer rods & CD13/33/117/MPO, WHO 5th Ed. (2022) genetics-first AML (<20% blast rule for PML::RARA, RUNX1::RUNX1T1, CBFB::MYH11, NPM1), and STAT APL DIC emergency treated immediately with ATRA.",
    },
    {
      index: 1,
      title: "ALL, CLL Smudge Cells (22% Albumin Fix) & Hairy Cell Leukemia",
      startSec: 260,
      analogyId: "hm6-a1",
      treeId: "hm6-tree-1",
      summary:
        "Pediatric TdT+ ALL (B-ALL CD10/19/20 vs. T-ALL CD3/7 mediastinal mass), elderly CLL (≥5.0 ×10⁹/L CD5+/CD19+/CD23+ + 1 drop 22% bovine albumin smudge fix), and Hairy Cell Leukemia (dry tap, TRAP+, 2026 CD11c/25/103+ flow & BRAF V600E).",
    },
    {
      index: 2,
      title: "The Stuck Gas Pedal — CML BCR::ABL1 & Ph-Negative MPNs (PV, ET & PMF)",
      startSec: 560,
      analogyId: "hm6-a2",
      treeId: "hm6-tree-2",
      summary:
        "CML t(9;22) BCR::ABL1 (myelocyte bulge, basophilia, low LAP → 2026 RT-qPCR/FISH & TKI imatinib; chronic/accelerated/blast phases) plus Ph-negative MPNs driven by JAK2 V617F, CALR, and MPL: PV (↓EPO), ET (PLT ≥450), and PMF (teardrops, leukoerythroblastic smear, dry tap).",
    },
    {
      index: 3,
      title: "MDS Dysplasia, Lymphomas & Multiple Myeloma vs. Waldenström Macroglobulinemia",
      startSec: 860,
      analogyId: "hm6-a3",
      treeId: "hm6-tree-2",
      summary:
        "WHO 2022 Myelodysplastic Neoplasms (Pseudo-Pelger-Huët, SF3B1 ringed sideroblasts, del(5q)), Hodgkin (Reed-Sternberg CD15+/CD30+) vs. Burkitt (t(8;14) MYC starry sky), Multiple Myeloma (CRAB, Rouleaux, SPEP M-spike, Bence Jones, CD38/138+) vs. Waldenström (IgM hyperviscosity, MYD88 L265P).",
    },
    {
      index: 4,
      title: "Canadian CAMLPR 5-Question Rapid-Fire Oral Drill",
      startSec: 1140,
      analogyId: "hm6-a1",
      summary:
        "Five fast-paced CAMLPR bench drills with Dr. Maya and Sam covering STAT APL faggot cells and DIC, CLL 22% albumin prep, CML BCR::ABL1 confirmation, PV/ET/PMF differentiation, and Multiple Myeloma CRAB vs. Waldenström Macroglobulinemia.",
    },
  ],
  podcastTranscript: [
    // === CHAPTER 0: Acute vs. Chronic, AML, WHO 2022 Genetics-First & STAT APL Emergency ===
    {
      id: "hm6-t1",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Welcome back to CAMLPR Mastery Studio! I am Dr. Maya, sitting across the hematology microscope from Sam for Module Six: Hematologic Malignancies under WHO Fifth Edition 2022 and ICC. Today we conquer acute and chronic leukemias, M P Ns, M D S, lymphomas, and multiple myeloma so every midnight smear clicks instantly.",
    },
    {
      id: "hm6-t2",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Hematologic malignancies always intimidated me because of all the C D markers and translocations! Give me one vivid mental picture to separate acute from chronic leukemias before we dive into WHO 2022 genetics.",
    },
    {
      id: "hm6-t3",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Lock in our Runaway Factory Assembly Line analogy! Picture bone marrow as a car factory building red cells, white cells, and platelets. In ACUTE leukemia, the conveyor jams at station one, piling up unfinished immature BLASTS that crowd out normal marrow and trigger sudden anemia, thrombocytopenia, and neutropenia!",
    },
    {
      id: "hm6-t4",
      speaker: "Sam",
      chapterIndex: 0,
      text: "So acute leukemias hit fast with fatigue, bleeding, and infections because blasts overwhelm the factory! Now what happens on that assembly line during CHRONIC leukemia?",
    },
    {
      id: "hm6-t5",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "In CHRONIC leukemia, the belt reaches the finish line, except the speed dial is stuck on overdrive! The marrow overproduces hordes of mature-looking clonal cells, so older adults often feel fine until a routine CBC flags a high white count or enlarged spleen.",
    },
    {
      id: "hm6-t6",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Jammed at blasts for Acute, overproducing mature-looking clones for Chronic! Now walk me into Acute Myeloid Leukemia. What classic needle-shaped clue on a smear proves myeloid lineage immediately?",
    },
    {
      id: "hm6-t7",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "AUER RODS! Picture Auer rods as fused pink-purple needles of primary myeloperoxidase granules inside a large myeloblast with fine lacy chromatin and prominent nucleoli. Even one single Auer rod proves myeloid lineage! On flow cytometry, AML blasts express M P O, C D thirteen, C D thirty-three, C D one seventeen, and usually C D thirty-four, while monocytic AML adds C D fourteen, C D sixty-four, and sodium-fluoride-inhibited nonspecific esterase.",
    },
    {
      id: "hm6-t8",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Wait, Dr. Maya! My older 2014 review books drilled legacy F A B subtypes M zero to M seven and demanded at least twenty percent blasts for AML. How does WHO Fifth Edition 2022 change that rule?",
    },
    {
      id: "hm6-t9",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Huge 2026 Canada Update! WHO Fifth Edition 2022 puts GENETICS FIRST ahead of raw blast counts! Defining genetic abnormalities like P M L R A R A, R U N X one R U N X one T one from t eight twenty-one, C B F B M Y H eleven from inversion sixteen, and N P M one diagnose AML EVEN BELOW TWENTY PERCENT BLASTS!",
    },
    {
      id: "hm6-t10",
      speaker: "Sam",
      chapterIndex: 0,
      text: "That patches a massive legacy textbook trap! Defining genetic lesions like P M L R A R A, t eight twenty-one, inversion sixteen, and N P M one diagnose AML even below twenty percent blasts! Now remind me how N P M one and F L T three I T D guide risk stratification in modern Canadian AML panels?",
    },
    {
      id: "hm6-t11",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Isolated N P M one mutation predicts favorable outcomes, while F L T three I T D flags high relapse risk and guides targeted F L T three inhibitor therapy! Now stop everything for hematology's biggest STAT medical emergency: Acute Promyelocytic Leukemia, or A P L, carrying translocation fifteen seventeen P M L R A R A!",
    },
    {
      id: "hm6-t12",
      speaker: "Sam",
      chapterIndex: 0,
      text: "I remember A P L! On the smear you spot abnormal hypergranular bilobed promyelocytes and FAGGOT CELLS stuffed with crisscrossing bundles of Auer rods like dynamite sticks! Why call the physician STAT before waiting for F I S H or P C R?",
    },

    // === CHAPTER 1: APL STAT Action, ALL, CLL Smudge Cells & Hairy Cell Leukemia ===
    {
      id: "hm6-t13",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Because those hypergranular A P L promyelocytes dump procoagulant tissue factor and fibrinolytic annexin two straight into plasma, triggering catastrophic D I C and fatal brain hemorrhage within hours! Call the physician and hematopathologist STAT so they start A T R A, all-trans retinoic acid, immediately! A T R A forces jammed promyelocytes to mature safely and makes A P L over ninety percent curable!",
    },
    {
      id: "hm6-t14",
      speaker: "Sam",
      chapterIndex: 1,
      text: "And a crisp A P L flow pearl: unlike typical AML blasts, A P L promyelocytes are strongly C D thirteen, C D thirty-three, and M P O positive, yet classically NEGATIVE for H L A D R and C D thirty-four! Now jump to Acute Lymphoblastic Leukemia, or A L L. Who gets A L L and what marker defines lymphoblasts?",
    },
    {
      id: "hm6-t15",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "A L L is the top childhood malignancy, peaking at ages two to five with a smaller adult peak! Lymphoblasts are smaller with high nuclear-to-cytoplasmic ratios, scant agranular royal-blue cytoplasm, ZERO Auer rods, and NEGATIVE M P O! Their signature nuclear flow marker is T d T positive, terminal deoxynucleotidyl transferase, proving immature lymphoid lineage.",
    },
    {
      id: "hm6-t16",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Zero Auer rods, M P O negative, and T d T positive screams A L L! Now separate B-A L L from T-A L L by flow markers and presentation!",
    },
    {
      id: "hm6-t17",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "B-A L L makes up eighty to eighty-five percent of cases, expressing C D nineteen, C D ten called CALLA, C D twenty, and T d T! Pediatric t twelve twenty-one E T V six R U N X one is favorable, whereas adult Philadelphia-positive t nine twenty-two B C R A B L one is high risk needing T K Is! T-A L L hits adolescent males with an anterior mediastinal thymic mass and expresses cytoplasmic C D three, C D five, C D seven, and T d T!",
    },
    {
      id: "hm6-t18",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Teenage male plus mediastinal mass plus C D three, C D seven, and T d T equals T-A L L! Now fast-forward to older adults for Chronic Lymphocytic Leukemia, or C L L, Canada's most common adult leukemia. What count and smear hallmark define it?",
    },
    {
      id: "hm6-t19",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "C L L requires at least five point zero times ten to the nine per liter persistent clonal B-lymphocytes, whereas counts below five point zero without lymphadenopathy or cytopenias are called Monoclonal B-cell Lymphocytosis! Smears show monotonous small mature soccer-ball clumped lymphocytes plus dozens of fragile crushed SMUDGE CELLS or basket cells! Wait Sam, when forty smudge cells appear per hundred white cells, what is the classic CAMLPR bench fix?",
    },
    {
      id: "hm6-t20",
      speaker: "Sam",
      chapterIndex: 1,
      text: "NEVER skip smudge cells or you falsely crush the lymphocyte percentage! Add ONE DROP of twenty-two percent BOVINE ALBUMIN to four or five drops of E D T A blood, mix gently, and spread a fresh smear! Albumin acts like bubble wrap cushioning fragile C L L membranes so cells stay intact for an accurate differential!",
    },
    {
      id: "hm6-t21",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Textbook bench craft! Now lock in C L L's aberrant flow signature: a B-cell wearing a T-cell jersey! It co-expresses C D FIVE positive, C D NINETEEN positive, and C D TWENTY-THREE positive, with dim C D twenty and monoclonal kappa or lambda restriction! Watch for complicating warm I g G autoimmune hemolytic anemia too!",
    },
    {
      id: "hm6-t22",
      speaker: "Sam",
      chapterIndex: 1,
      text: "C D five, C D nineteen, and C D twenty-three positive equals C L L, plus watch for Richter transformation into aggressive diffuse large B-cell lymphoma! Before Chapter Two, give us Hairy Cell Leukemia!",
    },
    {
      id: "hm6-t23",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Picture a middle-aged man with pancytopenia, striking MONOCYTOPENIA, massive splenomegaly, and a bone marrow DRY TAP from dense reticulin fibrosis! Mature lymphocytes sprout fine hair-like cytoplasmic projections. Legacy books test T R A P positive, tartrate-resistant acid phosphatase, which you should still recognize!",
    },
    {
      id: "hm6-t24",
      speaker: "Sam",
      chapterIndex: 1,
      text: "And what is our 2026 Canadian Update for confirming Hairy Cell Leukemia on the modern hematology bench instead of relying solely on legacy manual T R A P staining?",
    },

    // === CHAPTER 2: CML BCR::ABL1 & Ph-Negative MPNs (PV, ET, PMF) ===
    {
      id: "hm6-t25",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Flow cytometry bright positive for C D eleven c, C D twenty-five, C D one oh three, and C D one twenty-three, paired with the B R A F V six hundred E mutation found in over ninety-five percent of classic cases! Now rev the engine for Chapter Two: Myeloproliferative Neoplasms, our Stuck Gas Pedal analogy!",
    },
    {
      id: "hm6-t26",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Love the Stuck Gas Pedal analogy! A mutated tyrosine kinase welds the marrow accelerator down so mature-looking cells pour out nonstop! Start with Philadelphia-positive Chronic Myeloid Leukemia, or C M L!",
    },
    {
      id: "hm6-t27",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "C M L is defined by the Philadelphia chromosome, t nine twenty-two fusing B C R on chromosome twenty-two with A B L one on chromosome nine into a permanently active tyrosine kinase! Smears show massive leukocytosis often fifty to three hundred times ten to the nine per liter across the ENTIRE myeloid spectrum with a MYELOCYTE BULGE, marked BASOPHILIA, eosinophilia, and splenomegaly!",
    },
    {
      id: "hm6-t28",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Quick contrast from Module Five: how do legacy labs versus 2026 Canadian labs separate C M L from a benign bacterial Leukemoid Reaction?",
    },
    {
      id: "hm6-t29",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Benign Leukemoid Reactions show emergency toxic granulation, Dohle bodies, vacuoles, NO basophilia, and a HIGH legacy L A P score! C M L lacks toxic change, surges in basophils, and shows a LOW legacy L A P score! In 2026 Canada, we confirm C M L definitively via R T P C R or F I S H for B C R A B L one!",
    },
    {
      id: "hm6-t30",
      speaker: "Sam",
      chapterIndex: 2,
      text: "And quantitative B C R A B L one P C R tracks targeted Tyrosine Kinase Inhibitors like imatinib, dasatinib, and nilotinib! Contrast the three C M L phases quickly for CAMLPR.",
    },
    {
      id: "hm6-t31",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Chronic Phase sits below ten percent blasts and responds remarkably to T K Is! Accelerated Phase traditionally spans ten to nineteen percent blasts, twenty percent basophils, or resistant mutations like T three fifteen I, though WHO 2022 streamlines tracking toward high-risk chronic features! Blast Crisis hits twenty percent blasts or higher, turning two-thirds myeloid AML-like and one-third lymphoid A L L-like!",
    },
    {
      id: "hm6-t32",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Now let us drive through the three Philadelphia-NEGATIVE M P Ns where B C R A B L one is negative and the stuck gas pedal comes from J A K two V six one seven F, C A L R, or M P L! Start with Polycythemia Vera!",
    },
    {
      id: "hm6-t33",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "In Polycythemia Vera, the pedal sticks on red cells, driving hemoglobin above one hundred sixty-five grams per liter in men or one hundred sixty in women, plus elevated white cells and platelets! Over ninety-five percent carry J A K two V six one seven F! Sam, what single hormone separates P V from secondary polycythemia in smokers or C O P D?",
    },
    {
      id: "hm6-t34",
      speaker: "Sam",
      chapterIndex: 2,
      text: "SERUM ERYTHROPOIETIN, or E P O! In P V, autonomous marrow red-cell production shuts off the kidneys, leaving serum E P O LOW and suppressed! In secondary hypoxic polycythemia, serum E P O is HIGH and J A K two is negative! P V patients also itch furiously after hot showers, called aquagenic pruritus, receive therapeutic phlebotomy, and need adjusted sodium citrate tube volume for coagulation tests whenever hematocrit climbs above zero point five five liters per liter!",
    },
    {
      id: "hm6-t35",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Spot on! Next is Essential Thrombocythemia: the pedal jams on PLATELETS, driving sustained counts at least four hundred fifty times ten to the nine per liter with giant platelets and staghorn megakaryocytes! Drivers are J A K two fifty-five percent, C A L R twenty-five percent, and M P L five percent! Watch the CAMLPR paradox: E T causes clots, YET above one thousand to fifteen hundred, giant platelets soak up von Willebrand factor and cause paradoxical BLEEDING!",
    },
    {
      id: "hm6-t36",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Always exclude reactive iron deficiency and C M L before calling E T! Third is Primary Myelofibrosis: runaway megakaryocytes dump profibrotic cytokines that turn marrow into scar concrete, causing a DRY TAP, massive splenomegaly from extramedullary hematopoiesis, and the classic peripheral smear of TEARDROP DACROCYTES plus a LEUKOERYTHROBLASTIC picture with nucleated red cells and immature myeloid precursors!",
    },

    // === CHAPTER 3: MDS Dysplasia, Hodgkin/NHL & Multiple Myeloma vs. Waldenstrom ===
    {
      id: "hm6-t37",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Teardrops plus leukoerythroblastic smear plus dry tap plus J A K two, C A L R, or M P L equals Primary Myelofibrosis! Now enter Chapter Three with our Defective Quality-Control Assembly Line for Myelodysplastic Neoplasms, or M D S! Note WHO Fifth Edition 2022 updated the name from Myelodysplastic Syndromes to Myelodysplastic NEOPLASMS!",
    },
    {
      id: "hm6-t38",
      speaker: "Sam",
      chapterIndex: 3,
      text: "How does M D S differ from aplastic anemia when both older adult patients present with low red cell, white cell, and platelet counts on the peripheral CBC?",
    },
    {
      id: "hm6-t39",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Aplastic anemia shows an EMPTY hypocellular marrow! In M D S, the marrow is packed HYPERCELLULAR and working hard, yet faulty quality control creates twisted dysplastic cells that die inside the marrow by ineffective hematopoiesis, leaving older adults with peripheral cytopenias and AML progression risk! Name the three classic M D S dysplastic hallmarks!",
    },
    {
      id: "hm6-t40",
      speaker: "Sam",
      chapterIndex: 3,
      text: "One: acquired PSEUDO-PELGER-HUET neutrophils showing bilobed pince-nez nuclei with HYPOGRANULAR pale cytoplasm, unlike benign inherited Pelger-Huet which keeps normal granules! Two: oval macrocytes and Prussian Blue RINGED SIDEROBLASTS tied in WHO 2022 to the S F three B one mutation! Three: tiny micromegakaryocytes and isolated deletion five q M D S in older women responsive to lenalidomide, alongside WHO 2022 M D S with increased blasts from five to nineteen percent!",
    },
    {
      id: "hm6-t41",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Crisp M D S triad! Now nail two high-yield CAMLPR lymphomas! Classic Hodgkin Lymphoma presents with painless neck nodes, B-symptoms, and giant binucleated OWL-EYE REED-STERNBERG cells expressing C D FIFTEEN positive and C D THIRTY positive! Contrast that with Burkitt Lymphoma, an ultra-fast Non-Hodgkin B-cell neoplasm linked to Epstein-Barr virus!",
    },
    {
      id: "hm6-t42",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Burkitt carries translocation eight fourteen activating M Y C, displaying deeply basophilic vacuolated lymphoid cells and a STARRY SKY pattern of macrophages clearing dead cells! Plus two quick flashcards: Follicular Lymphoma is t fourteen eighteen B C L two, and Mantle Cell Lymphoma is t eleven fourteen Cyclin D one with C D five positive and C D twenty-three NEGATIVE!",
    },
    {
      id: "hm6-t43",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "C D five positive twenty-three positive is C L L, whereas C D five positive twenty-three NEGATIVE is Mantle Cell! Now close Chapter Three with our Rogue Antibody Printing Press: Multiple Myeloma! At least ten percent clonal C D THIRTY-EIGHT and C D ONE THIRTY-EIGHT positive marrow plasma cells flood blood with one monoclonal immunoglobulin, usually I g G, I g A, or free light chains alone!",
    },
    {
      id: "hm6-t44",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Every Canadian MLT must own the C R A B acronym for Myeloma end-organ damage! C is Hypercalcemia, R is Renal failure from light-chain tubular casts, A is Anemia, and B is Bone lytic punched-out lesions! What jumps out on the smear and electrophoresis?",
    },
    {
      id: "hm6-t45",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Excess immunoglobulin cancels red-cell charge repulsion, stacking red cells like neat coins into heavy four-plus ROULEAUX with a bluish protein smear background and sky-high E S R! S P E P reveals a tall narrow church-spire gamma M-SPIKE confirmed monoclonal by Immunofixation, or I F E, plus quantitative Serum Free Light Chain kappa-to-lambda ratios! On marrow aspirates you spot cytoplasmic Russell body droplets, grape-like Mott cells, intranuclear Dutcher bodies, and reddish-pink I g A Flame cells!",
    },
    {
      id: "hm6-t46",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Spring the classic Bence Jones urine dipstick trap on us right now, Dr. Maya! Why can a Myeloma patient spilling heavy urinary free light chains still test NEGATIVE on routine urine protein dipstick?",
    },
    {
      id: "hm6-t47",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Routine urine dipsticks detect ALBUMIN only and completely miss monoclonal free kappa or lambda Bence Jones light chains! Canadian labs detect them using urine immunofixation and serum free light chain assays, replacing legacy heat-precipitation tests! Also contrast benign M G U S: under ten percent plasma cells, M-protein below thirty grams per liter, and ZERO C R A B damage!",
    },
    {
      id: "hm6-t48",
      speaker: "Sam",
      chapterIndex: 3,
      text: "And contrast Myeloma with Waldenstrom Macroglobulinemia! Waldenstrom is a lymphoplasmacytic lymphoma driven over ninety percent by the M Y D eighty-eight L two sixty-five P mutation, secreting giant pentameric I g M that thickens blood into HYPERVISCOSITY SYNDROME with blurry vision, epistaxis, and rouleaux, YET classically with NO lytic bone lesions!",
    },

    // === CHAPTER 4: 5-Question Canadian CAMLPR Rapid-Fire Oral Drill ===
    {
      id: "hm6-t49",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Now lock it all into reflex memory with Chapter Four: our five-question Canadian CAMLPR Rapid-Fire Oral Drill! Question One: at two in the morning you see seventeen percent hypergranular bilobed promyelocytes with Auer-rod faggot cells, platelets twenty-two, and fibrinogen zero point six grams per liter. Under WHO 2022, does this qualify below twenty percent, what translocation is present, and what is your immediate action?",
    },
    {
      id: "hm6-t50",
      speaker: "Sam",
      chapterIndex: 4,
      text: "YES! Under WHO Fifth Edition 2022, Acute Promyelocytic Leukemia with t fifteen seventeen P M L R A R A qualifies as AML even below twenty percent blasts! Those faggot cells and crashing fibrinogen scream active D I C hemorrhage, so I call the physician and hematopathologist STAT with read-back so they start A T R A immediately before F I S H or P C R returns!",
    },
    {
      id: "hm6-t51",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "One for one! Question Two: a seventy-four-year-old has white cells fifty-eight times ten to the nine per liter, eighty-six percent mature clumped lymphocytes, and forty-five smudge cells per hundred white cells. What bench prep fixes the smear, what is the lymphocyte cutoff, and what three-marker flow panel confirms C L L?",
    },
    {
      id: "hm6-t52",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Add one drop of twenty-two percent bovine albumin to four or five drops of E D T A blood to stabilize fragile membranes and spread an intact smear! C L L requires at least five point zero times ten to the nine per liter clonal B-cells, confirmed by aberrant C D five positive, C D nineteen positive, and C D twenty-three positive with dim C D twenty and light-chain restriction!",
    },
    {
      id: "hm6-t53",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Two for two! Question Three: a fifty-two-year-old has splenomegaly, white cells one hundred forty times ten to the nine per liter, a full myeloid left shift with myelocyte bulge, nine percent basophils, and no toxic granulation. How do 2026 Canadian labs confirm this over a leukemoid reaction, and what drugs treat it?",
    },
    {
      id: "hm6-t54",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Classic Chronic Myeloid Leukemia! While leukemoid reactions show toxic granulation, Dohle bodies, no basophilia, and high legacy L A P, 2026 Canadian labs confirm C M L definitively with R T P C R or F I S H detecting t nine twenty-two B C R A B L one! Targeted Tyrosine Kinase Inhibitors like imatinib treat it, tracked serially by quantitative B C R A B L one P C R!",
    },
    {
      id: "hm6-t55",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Three for three! Question Four, Ph-negative M P N lightning round: first, what two lab results separate Polycythemia Vera from secondary smoking polycythemia? Second, what peripheral smear and marrow finding screams Primary Myelofibrosis?",
    },
    {
      id: "hm6-t56",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Polycythemia Vera shows J A K two V six one seven F positive paired with LOW suppressed serum erythropoietin, whereas secondary polycythemia shows HIGH erythropoietin and negative J A K two! Primary Myelofibrosis screams off the slide with abundant teardrop dacrocytes, a leukoerythroblastic smear of nucleated red cells and immature myeloid precursors, massive splenomegaly, and a fibrotic marrow dry tap!",
    },
    {
      id: "hm6-t57",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Four for four! Final Question Five: a sixty-eight-year-old has back pain, calcium three point zero five millimoles per liter, creatinine two hundred thirty micromoles per liter, hemoglobin eighty-six grams per liter, four-plus rouleaux, a sharp gamma M-spike, and a NEGATIVE urine protein dipstick despite heavy urinary light chains. Name the diagnosis, why the dipstick missed it, and how Waldenstrom differs!",
    },
    {
      id: "hm6-t58",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Multiple Myeloma checking all four C R A B boxes with C D thirty-eight and C D one thirty-eight positive plasma cells! Routine urine dipsticks detect albumin only and miss Bence Jones free light chains, so we rely on immunofixation and serum free light chain ratios! Unlike I g G or I g A Myeloma, Waldenstrom secretes pentameric I g M causing hyperviscosity, carries M Y D eighty-eight L two sixty-five P, and has NO lytic bone lesions!",
    },
    {
      id: "hm6-t59",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Five out of five, Sam! Listeners, carry these four vivid pictures into exam day: the Runaway Factory with WHO 2022 genetics-first AML and STAT A P L A T R A calls, twenty-two percent albumin C L L prep and B R A F hairy cells, the Stuck Gas Pedal for B C R A B L one C M L and J A K two C A L R M P L M P Ns, plus M D S dysplasia and C R A B Myeloma!",
    },
    {
      id: "hm6-t60",
      speaker: "Sam",
      chapterIndex: 4,
      text: "What a powerhouse hematologic malignancy masterclass, Dr. Maya! Listeners, jump right below to practice both interactive triage decision trees, review the eight Canadian SI bench cheat-sheet cards, and test your mastery on all fifteen verified CAMLPR questions. See you next time for hemostasis and coagulation in Module Seven!",
    },
  ],
  analogies: [
    {
      id: "hm6-a1",
      title: "The Runaway Factory Assembly Line — Acute (AML/APL/ALL) vs. Chronic (CLL/HCL) Leukemias",
      metaphorTitle: "Jammed Blast Floor (Acute), Dynamite Auer Bundles (APL) & 22% Albumin Bubble Wrap (CLL)",
      everydayParallel:
        "Picture the bone marrow as a busy car factory! In ACUTE leukemia, the conveyor belt jams right at station one so mountains of unfinished chassis (immature BLASTS) pile up and crowd out normal red cells, neutrophils, and platelets—triggering sudden fatigue, bleeding, and infections! Inside AML blasts, fused pink-purple needles called AUER RODS prove myeloid lineage, while in Acute Promyelocytic Leukemia (APL), 'faggot cells' stuffed with crisscrossing bundles of Auer rods act like unstable dynamite sticks—spilling procoagulants that detonate fatal DIC bleeding unless immediately diffused with ATRA! In CHRONIC leukemia, the belt runs on overdrive churning out hordes of mature-looking clones—like elderly CLL lymphocytes so fragile they burst into SMUDGE CELLS until cushioned with 1 drop of 22% bovine albumin bubble wrap!",
      labReality:
        "AML: myeloblasts with lacy chromatin, prominent nucleoli, Auer rods (fused primary MPO granules), flow cytometry MPO+, CD13+, CD33+, CD117+, CD34+, HLA-DR+ (monocytic AML: CD14+/CD64+, NaF-inhibited NSE). APL [t(15;17)(q24;q21) PML::RARA]: abnormal hypergranular bilobed promyelocytes & faggot cells (bundles of Auer rods), HLA-DR−/CD34−, CD13+/CD33+/MPO+; STAT DIC emergency (↓ fibrinogen, ↑↑ D-dimer, ↑ PT/aPTT) → immediate verbal MD call (RC-3) + immediate ATRA (+ ATO) before FISH/PCR returns! ALL: pediatric peak (2–5 yrs), small-medium agranular lymphoblasts, NO Auer rods, MPO−, nuclear TdT+; B-ALL (~80–85%, CD19+/CD10 [CALLA]+/CD20+, t(12;21) favorable vs. Ph+ t(9;22) high-risk) vs. T-ALL (~15–20%, adolescent male anterior mediastinal mass, cCD3+/CD5+/CD7+/TdT+). CLL: elderly (>65 yrs), persistent clonal peripheral B-cells ≥5.0 ×10⁹/L (<5.0 = MBL), mature clumped 'soccer-ball' lymphocytes + smudge cells (fix: 1 drop 22% bovine albumin + 4–5 drops EDTA blood!), aberrant flow CD5+/CD19+/CD23+ (dim CD20/sIg, monoclonal κ or λ), risk of warm AIHA & Richter transformation. Hairy Cell Leukemia (HCL): middle-aged male, pancytopenia + monocytopenia + massive splenomegaly + marrow dry tap, cytoplasmic hair-like projections, legacy TRAP+, 2026 flow CD11c+/CD25+/CD103+/CD123+ & BRAF V600E (>95%).",
      svgType: "leukemia-who2022",
      keyTakeaways: [
        "AML vs. ALL Gatekeepers: Auer rods & MPO/CD13/CD33/CD117+ = AML | Zero Auer rods, MPO− & nuclear TdT+ = ALL (B-ALL CD19/10/20 vs. T-ALL cCD3/7 mediastinal mass)!",
        "STAT APL Emergency [t(15;17) PML::RARA]: Hypergranular bilobed promyelocytes + faggot cells (HLA-DR−/CD34−) → Life-threatening DIC! Notify MD STAT for immediate ATRA!",
        "CLL Bench Fix & Flow: ≥5.0 ×10⁹/L clonal B-cells, aberrant CD5+/CD19+/CD23+! Fix crushed smudge cells with 1 drop 22% bovine albumin + 4–5 drops EDTA blood (never skip smudges!).",
        "Hairy Cell Leukemia: Pancytopenia + monocytopenia + dry tap + hair-like projections → Legacy TRAP+, 2026 CD11c/CD25/CD103/CD123+ flow + BRAF V600E!",
      ],
      canadaUpdate2026: {
        title: "2026 Canada Update: WHO 5th Ed. (2022) / ICC Genetics-First AML (<20% Blasts), FLT3/NPM1 & BRAF V600E",
        legacyNote:
          "2013–2015 Harr, Elsevier, and Polansky review books emphasize legacy FAB M0–M7 morphologic subtypes, a rigid ≥20% blast threshold for all AML, manual cytochemical stains (MPO/SBB/NSE/PAS), and TRAP staining alone for Hairy Cell Leukemia.",
        modernRule:
          "Under WHO 5th Ed. (2022) & ICC 2022 Canadian hematology standards, genetics comes FIRST: defining abnormalities—PML::RARA t(15;17), RUNX1::RUNX1T1 t(8;21), CBFB::MYH11 inv(16), and NPM1—diagnose AML EVEN BELOW 20% blasts! Multiparameter flow cytometry + NGS/PCR panels (NPM1 favorable vs. FLT3-ITD adverse/targetable; BRAF V600E + CD11c/25/103/123 in HCL) have replaced legacy FAB subtyping and manual cytochemistry as definitive diagnostics.",
      },
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3, PT-5, PT-7, RC-3, RC-5); WHO Classification of Haematolymphoid Tumours 5th Ed. (2022) & ICC 2022; ML 7111 Acute & Chronic Leukemias.",
    },
    {
      id: "hm6-a2",
      title: "The Stuck Gas Pedal — CML (BCR::ABL1) vs. Leukemoid Reaction & Ph-Negative MPNs (PV, ET, PMF)",
      metaphorTitle: "Fire-Alarm Surge vs. Welded Accelerator (BCR::ABL1, JAK2 V617F, CALR & MPL)",
      everydayParallel:
        "Picture a benign Leukemoid Reaction as an emergency fire-alarm dispatch—angry neutrophils racing out with toxic granulation and Döhle bodies until the infection clears! In contrast, Myeloproliferative Neoplasms (MPNs) have their gas pedal welded to the floor by a mutated kinase! In CML, the t(9;22) BCR::ABL1 fusion floods the highway with every myeloid stage plus basophils! In the three Philadelphia-negative MPNs (driven by JAK2, CALR, or MPL), the pedal sticks on the Red Cell lane (Polycythemia Vera, where autonomous RBC production shuts off kidney EPO!), the Platelet lane (Essential Thrombocythemia, PLT ≥450 ×10⁹/L), or floods the factory floor with scar concrete (Primary Myelofibrosis—causing a dry tap and squeezing teardrop RBCs out of an overworked spleen)!",
      labReality:
        "CML (Ph-positive MPN): defined by t(9;22)(q34;q11) BCR::ABL1 constitutively active tyrosine kinase; extreme leukocytosis (often 50–300 ×10⁹/L) with full myeloid spectrum + myelocyte bulge, marked BASOPHILIA & eosinophilia, splenomegaly, legacy LOW LAP score (vs. HIGH LAP + toxic granulation/Döhle bodies + NO basophilia + BCR::ABL1− in benign Leukemoid Reaction). CML phases: Chronic (<10% blasts, treated with TKIs imatinib/dasatinib/nilotinib & monitored by quantitative BCR::ABL1 IS RT-qPCR), Accelerated (traditional/ICC 10–19% blasts, ≥20% basophils, T315I resistance; WHO 2022 focuses on high-risk chronic features), and Blast Crisis (≥20% blasts: ~2/3 myeloid, ~1/3 lymphoid). Ph-Negative MPNs (BCR::ABL1−): (1) Polycythemia Vera (PV): Hb >165 g/L (M) / >160 g/L (F) or Hct >0.49 / >0.48 L/L, panmyelosis, JAK2 V617F (~95–98%, remainder exon 12), LOW/SUPPRESSED Serum EPO (vs. ↑ EPO in secondary hypoxic polycythemia!), aquagenic pruritus, thrombosis, phlebotomy; (2) Essential Thrombocythemia (ET): sustained PLT ≥450 ×10⁹/L, giant platelets, hyperlobated staghorn megakaryocytes, JAK2 (~55%), CALR (~25–30%), MPL (~3–5%), rule out iron deficiency/reactive & CML; thrombosis + paradoxical acquired vWD bleeding when PLT >1,000–1,500 ×10⁹/L; (3) Primary Myelofibrosis (PMF): marrow collagen/reticulin fibrosis → DRY TAP, extramedullary hematopoiesis (massive splenomegaly), peripheral TEARDROPS (dacrocytes) + LEUKOERYTHROBLASTIC smear (nRBCs + immature myeloid precursors + giant PLTs), JAK2 (~55–60%), CALR (~25%), MPL (~5–8%).",
      svgType: "wbc-reactive-fluids",
      keyTakeaways: [
        "CML vs. Leukemoid Reaction: CML = full myeloid spectrum + myelocyte bulge + BASOPHILIA + legacy ↓LAP + t(9;22) BCR::ABL1 (+) | Leukemoid = infection, toxic granulation/Döhle bodies, ↑LAP, BCR::ABL1 (−)!",
        "Polycythemia Vera (PV) vs. Secondary Polycythemia: PV = JAK2 V617F (~95%) + LOW/SUPPRESSED Serum EPO! Secondary (COPD/smoking/altitude/RCC) = ↑↑ Serum EPO & JAK2 negative!",
        "Essential Thrombocythemia (ET): Sustained PLT ≥450 ×10⁹/L + JAK2 / CALR / MPL (rule out IDA & CML!) — thrombosis risk PLUS paradoxical acquired vWD bleeding when PLT >1,000 ×10⁹/L!",
        "Primary Myelofibrosis (PMF) Triad: Abundant Teardrop Dacrocytes + Leukoerythroblastic Smear (nRBCs + immature myeloid) + Fibrotic Bone Marrow DRY TAP + Massive Splenomegaly!",
      ],
      canadaUpdate2026: {
        title: "2026 Canada Update: RT-qPCR/FISH for BCR::ABL1 & JAK2/CALR/MPL Panels Replace Legacy LAP & Cr-51 Mass",
        legacyNote:
          "Older 2013–2015 review books rely heavily on manual Leukocyte Alkaline Phosphatase (LAP) scoring to diagnose CML and radioactive Cr-51 red cell mass assays to confirm Polycythemia Vera.",
        modernRule:
          "In 2026 Canadian laboratories, qualitative/quantitative RT-qPCR and FISH for t(9;22) BCR::ABL1 have completely replaced the manual LAP score as definitive CML confirmation and TKI (imatinib/dasatinib) response monitoring on the International Scale! Similarly, WHO 5th Ed. (2022) Ph-negative MPN classification centers on the JAK2 V617F / JAK2 exon 12, CALR, and MPL molecular reflex panel combined with serum EPO and bone marrow morphology.",
      },
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3, EI-5, PT-5, PT-8, RC-5); WHO 5th Ed. (2022) Myeloproliferative Neoplasms; ML 7111 CML & MPNs.",
    },
    {
      id: "hm6-a3",
      title: "Defective Assembly Line (MDS), Owl-Eyes/Starry-Sky Lymphomas & Rogue Antibody Factory (Myeloma vs. Waldenström)",
      metaphorTitle: "Hypercellular Yet Cytopenic (MDS), CD15/30 Owl-Eyes & CRAB Rouleaux Bricks vs. IgM Syrup",
      everydayParallel:
        "Picture three distinct disorders side by side: (1) In MDS (Myelodysplastic Neoplasms), the bone marrow assembly line is packed and running hard (hypercellular!), yet faulty molds twist cells into hypogranular bilobed Pseudo-Pelger-Huët neutrophils and iron-ringed sideroblasts that get scrapped inside the marrow—causing peripheral cytopenias! (2) Among lymphomas, Classic Hodgkin displays unmistakable giant binucleated 'owl-eye' Reed-Sternberg guards (CD15+/CD30+), whereas hyper-aggressive Burkitt Lymphoma lights up a 'starry sky' driven by t(8;14) MYC! (3) In Multiple Myeloma, a rogue plasma-cell printing press floods blood with identical IgG or IgA antibody bricks—stacking RBCs into 4+ Rouleaux coins and causing CRAB damage—while Waldenström Macroglobulinemia pours thick pentameric IgM syrup that causes hyperviscosity WITHOUT punching holes in bone!",
      labReality:
        "MDS (WHO 5th Ed. 2022: Myelodysplastic Neoplasms): clonal ineffective hematopoiesis → hypercellular marrow + peripheral cytopenias in older adults + AML transformation risk! Dysplasia hallmarks: Pseudo-Pelger-Huët hypolobated/hypogranular neutrophils (vs. normal granules in benign inherited Pelger-Huët), oval macrocytes, Prussian Blue+ Ringed Sideroblasts (≥15%, or ≥5% with SF3B1 mutation → WHO 2022 MDS-SF3B1!), micromegakaryocytes & isolated del(5q) (elderly female, macrocytic anemia, normal/↑ PLT, lenalidomide-responsive), and MDS with increased blasts (MDS-IB1: 5–9%, MDS-IB2: 10–19%). Lymphomas: Classic Hodgkin Lymphoma (bimodal age, contiguous cervical nodes, B-symptoms, binucleated 'owl-eye' Reed-Sternberg cells CD15+/CD30+, CD45−/CD20−) vs. NHL prototypes: Burkitt Lymphoma [EBV, t(8;14) MYC::IGH, starry-sky macrophages, deeply basophilic vacuolated lymphoid cells], Follicular [t(14;18) BCL2], Mantle Cell [t(11;14) CCND1, CD5+/CD23−]. Multiple Myeloma: ≥10% clonal marrow plasma cells (CD38+/CD138+/CD56+), CRAB criteria (Hypercalcemia >2.75 mmol/L, Renal failure Creatinine >177 µmol/L, Anemia Hb <100 g/L, Bone lytic lesions), 4+ Rouleaux, ↑↑ ESR, SPEP sharp M-spike (IgG ~55%, IgA ~20%, or light-chain only) confirmed by IFE + Serum Free Light Chain κ/λ ratio, Bence Jones free light chains in urine (MISSED by albumin-only routine urine dipstick!), marrow Russell bodies / Mott (grape) cells / Dutcher bodies / IgA Flame cells; contrast benign MGUS (<10% plasma cells, M-protein <30 g/L, NO CRAB). Waldenström Macroglobulinemia (Lymphoplasmacytic Lymphoma): MYD88 L265P (>90%), monoclonal pentameric IgM → Hyperviscosity Syndrome (visual blur, mucosal bleeding, headache, cryoglobulins, rouleaux), lymphadenopathy/splenomegaly, NO lytic bone lesions!",
      svgType: "leukemia-who2022",
      keyTakeaways: [
        "MDS Paradox: HYPERCELLULAR marrow + PERIPHERAL CYTOPENIAS (ineffective hematopoiesis) → Pseudo-Pelger-Huët hypogranular neutrophils, SF3B1 Ringed Sideroblasts, del(5q) micromegakaryocytes!",
        "Lymphoma Flashcards: Classic Hodgkin = Owl-eye Reed-Sternberg (CD15+/CD30+) | Burkitt = t(8;14) MYC starry sky | Follicular = t(14;18) BCL2 | Mantle Cell = t(11;14) CD5+/CD23−!",
        "Multiple Myeloma (CRAB + Rouleaux): ≥10% CD38+/CD138+ plasma cells, IgG/IgA SPEP M-spike + IFE, Russell/Mott/Flame cells — Bence Jones free light chains are MISSED by routine albumin-only urine dipsticks!",
        "Myeloma vs. Waldenström: Myeloma = IgG/IgA + Lytic Bone Lesions (CRAB) | Waldenström = Pentameric IgM Hyperviscosity + MYD88 L265P + NO lytic bone lesions!",
      ],
      canadaUpdate2026: {
        title: "2026 Canada Update: WHO 5th Ed. (2022) MDS Genetics (SF3B1/del(5q)/TP53), Serum FLC & MYD88 L265P",
        legacyNote:
          "2013–2015 textbooks use obsolete MDS labels (RA, RARS, RAEB-1/2), describe manual 56°C/100°C heat-precipitation tests for Bence Jones urine protein, and omit molecular MYD88 L265P testing in Waldenström Macroglobulinemia.",
        modernRule:
          "WHO 5th Ed. (2022) renames MDS to Myelodysplastic Neoplasms defined genetically first (MDS-5q, MDS-SF3B1, MDS-biTP53, and MDS-IB1/IB2)! In 2026 Canadian labs, SPEP + Immunofixation Electrophoresis (IFE) + quantitative Serum Free Light Chain (κ/λ) ratios + CD38/CD138 flow cytometry have replaced legacy Bence Jones heat precipitation, and MYD88 L265P molecular testing confirms Waldenström Macroglobulinemia!",
      },
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3, EI-5, PT-5, RC-5, RC-7); WHO 5th Ed. (2022) MDS, Lymphoid & Plasma Cell Neoplasms; Harr & Elsevier MLS Review (Canadian SI).",
    },
  ],
  decisionTrees: [
    {
      id: "hm6-tree-1",
      title: "Unexpected Blasts on Midnight Smear — AML vs. APL STAT Emergency vs. ALL Triage Tree",
      subtitle:
        "Triage newly presenting acute leukemia smears cleanly under WHO 5th Ed. (2022) — catching life-threatening APL t(15;17) DIC emergencies and routing AML vs. B-ALL/T-ALL flow and molecular confirmation.",
      dacumCodes: ["EI-1", "EI-3", "PT-5", "RC-3", "RC-5", "RC-7"],
      startNodeId: "b1",
      nodes: {
        b1: {
          id: "b1",
          prompt:
            "At 02:15 on night shift, an ER patient's CBC shows WBC = 38.4 ×10⁹/L, Hb = 76 g/L, PLT = 24 ×10⁹/L, and an analyzer 'Blasts / Abn Lympho?' flag. What is your FIRST immediate bench action?",
          analogyHint:
            "Never sleep on newly presenting blasts + severe thrombocytopenia—the factory floor could be holding unstable APL dynamite sticks triggering fatal DIC!",
          options: [
            {
              label:
                "Prepare and examine a peripheral blood smear IMMEDIATELY under 100× oil for blasts, Auer rods, or abnormal promyelocytes, and check/flag coagulation status (PT/INR, aPTT, Fibrinogen, D-dimer)",
              nextId: "b2",
              isBestPractice: true,
              feedback:
                "Textbook CAMLPR EI-3 & RC-3 night-shift instinct! Immediate smear inspection + coag triage catches fatal APL/DIC before hemorrhage strikes.",
            },
            {
              label:
                "Park the slide in the routine morning hematopathologist batch bin because total WBC is below 50 ×10⁹/L",
              nextId: "b3",
              isBestPractice: false,
              feedback:
                "CRITICAL SAFETY ERROR! Acute Promyelocytic Leukemia (APL) frequently presents with normal or even LOW WBC counts and can cause fatal intracranial DIC hemorrhage before morning!",
            },
          ],
        },
        b3: {
          id: "b3",
          prompt:
            "CRITICAL DELAY CAUGHT: Waiting until morning on newly suspected acute leukemia with PLT = 24 ×10⁹/L risks fatal untreated DIC hemorrhage if this is APL! Let us get the smear on the microscope stage right now.",
          analogyHint:
            "Inspect blast vs. abnormal promyelocyte morphology immediately—remember APL can present with leukopenia OR leukocytosis!",
          options: [
            {
              label: "Review the peripheral smear monolayer immediately and check STAT coagulation results",
              nextId: "b2",
              isBestPractice: true,
              feedback:
                "Smart recovery! Now classify the immature cell morphology and coag/flow findings.",
            },
          ],
        },
        b2: {
          id: "b2",
          prompt:
            "Under 100× oil immersion, you evaluate the immature cells alongside preliminary STAT coagulation and flow cytometry screening markers. Which presentation do you see?",
          analogyHint:
            "Crisscrossing Auer bundles ('faggot cells') + crashing fibrinogen = STAT APL! Single Auer rod + MPO/CD13/33/117+ = AML! Agranular scant blue rim + ZERO Auer rods + TdT+ = ALL!",
          options: [
            {
              label:
                "Hypergranular bilobed abnormal promyelocytes + 'faggot cells' packed with crisscrossing Auer-rod bundles (17% blasts/promyelocytes); Fibrinogen = 0.6 g/L, D-dimer = 19,200 µg/L FEU, INR = 2.1; HLA-DR−/CD34−, CD13+/CD33+/MPO+",
              nextId: "b4",
              isBestPractice: true,
              feedback:
                "CODE RED HEMATOLOGY EMERGENCY! Suspected Acute Promyelocytic Leukemia (APL) with overt DIC—escalate STAT!",
            },
            {
              label:
                "Large blasts with fine lacy chromatin, prominent nucleoli, single needle-like Auer rods, MPO+, CD13+, CD33+, CD117+, CD34+, HLA-DR+ (normal fibrinogen)",
              nextId: "b5",
              isBestPractice: true,
              feedback:
                "Confirmed myeloid lineage blasts! Now apply WHO 5th Ed. (2022) genetics-first thresholds and prognostic molecular markers.",
            },
            {
              label:
                "Small-to-medium blasts with high N:C ratio, scant agranular royal-blue cytoplasm, ZERO Auer rods, MPO−, and nuclear TdT+",
              nextId: "b6",
              isBestPractice: true,
              feedback:
                "Confirmed Acute Lymphoblastic Leukemia (ALL) lineage! Now separate B-ALL from T-ALL by immunophenotype and clinical features.",
            },
          ],
        },
        b4: {
          id: "b4",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "STAT MEDICAL EMERGENCY — Suspected APL t(15;17) PML::RARA with Active DIC!",
          outcomeAction:
            "Immediately notify the attending physician and hematopathologist verbally with read-back (RC-3)! Report abnormal hypergranular promyelocytes with Auer-rod bundles ('faggot cells') and overt DIC (Fibrinogen 0.6 g/L, ↑↑ D-dimer, PLT 24 ×10⁹/L). The clinician MUST initiate ATRA (all-trans retinoic acid) IMMEDIATELY on morphologic suspicion—NEVER wait for FISH/RT-PCR confirmation of t(15;17) PML::RARA—alongside aggressive fibrinogen/cryoprecipitate and platelet support! Note: under WHO 5th Ed. (2022), PML::RARA diagnoses APL even if blasts/promyelocytes are <20%!",
          canadaRule:
            "CAMLPR RC-3 & 2026 WHO 5th Ed. Update: Suspected APL is an urgent critical call requiring immediate verbal escalation for empiric ATRA + DIC support and STAT FISH/PCR referral.",
        },
        b5: {
          id: "b5",
          prompt:
            "Myeloid blasts (MPO+, CD13+, CD33+, CD117+) are confirmed, and rapid bone marrow/cytogenetic testing identifies t(8;21)(q22;q22.1) RUNX1::RUNX1T1 (or an NPM1 mutation) with a manual blast count of 15%. Under WHO 5th Ed. (2022), how should this case be classified and stratified?",
          analogyHint:
            "WHO 5th Ed. (2022) puts GENETICS FIRST ahead of the old legacy 20% blast wall—and remember FLT3-ITD vs. NPM1 risk stratification!",
          options: [
            {
              label:
                "Classify as AML with defining genetic abnormality EVEN BELOW 20% blasts, and ensure complete molecular testing including FLT3-ITD (adverse/targetable) and NPM1 (favorable if FLT3-ITD−)",
              nextId: "b7",
              isBestPractice: true,
              feedback:
                "Spot-on 2026 WHO 5th Ed. mastery! Defining fusions (RUNX1::RUNX1T1, CBFB::MYH11, PML::RARA) and NPM1 override the legacy 20% blast threshold.",
            },
            {
              label:
                "Reject AML solely because blasts are 15% (below the legacy 20% FAB/WHO-2008 cutoff) and finalize as low-grade MDS without molecular stratification",
              nextId: "b5",
              isBestPractice: false,
              feedback:
                "WHO 2022 TRAP! Legacy 2013–2015 books required ≥20% blasts for all AML, whereas WHO 5th Ed. (2022) diagnoses AML with defining genetic abnormalities (RUNX1::RUNX1T1, CBFB::MYH11, PML::RARA, NPM1) even below 20% blasts!",
            },
          ],
        },
        b6: {
          id: "b6",
          prompt:
            "TdT-positive, MPO-negative lymphoblasts (ALL) are confirmed. Review the multiparameter flow cytometry panel and clinical presentation to classify B-ALL vs. T-ALL.",
          analogyHint:
            "B-ALL = young child peak + CD19/CD10 (CALLA)/CD20; T-ALL = adolescent male with anterior mediastinal mass + cytoplasmic CD3/CD5/CD7!",
          options: [
            {
              label:
                "4-year-old child with bone pain and pancytopenia; flow cytometry shows CD19+, CD10 (CALLA)+, CD20+, CD79a+, TdT+",
              nextId: "b8",
              isBestPractice: true,
              feedback:
                "Classic pediatric B-Lymphoblastic Leukemia (B-ALL)! Now route cytogenetic risk stratification.",
            },
            {
              label:
                "17-year-old male with anterior mediastinal (thymic) mass and stridor; flow cytometry shows cytoplasmic CD3+, CD2+, CD5+, CD7+, TdT+",
              nextId: "b9",
              isBestPractice: true,
              feedback:
                "Classic T-Lymphoblastic Leukemia (T-ALL) presenting with mediastinal mass—urgent hematology referral!",
            },
          ],
        },
        b7: {
          id: "b7",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "WHO 5th Ed. (2022) Genetics-First AML Confirmed — Full Molecular Risk Panel Routed",
          outcomeAction:
            "Refer smear, flow cytometry (MPO+, CD13+, CD33+, CD117+, CD34+, HLA-DR+; plus CD14/CD64 if monocytic), karyotype/FISH, and targeted NGS/PCR panel to hematopathology (RC-5/RC-7). Document WHO 5th Ed. (2022) genetics-first AML diagnosis (RUNX1::RUNX1T1, CBFB::MYH11, or NPM1 qualifying even <20% blasts; ≥20% required for AML defined by differentiation) and ensure rapid FLT3-ITD/TKD, NPM1, CEBPA, IDH1/2, and TP53 reporting to guide targeted therapy and stem-cell transplant decisions.",
          canadaRule:
            "2026 Canada Update (WHO 5th Ed. / ICC, EI-1 & RC-5): Defining genetic abnormalities diagnose AML even below 20% blasts; always pair flow cytometry with rapid FLT3/NPM1 molecular stratification.",
        },
        b8: {
          id: "b8",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "B-Lymphoblastic Leukemia (B-ALL) Confirmed — Cytogenetic Risk Stratification",
          outcomeAction:
            "Report TdT+, CD19+, CD10 (CALLA)+, CD20+, MPO− lymphoblasts and refer urgently to hematology/cytogenetics (RC-5/RC-7). Pediatric B-ALL carrying t(12;21) ETV6::RUNX1 or hyperdiploidy (>50 chromosomes) predicts favorable outcomes, whereas t(9;22) BCR::ABL1 (Philadelphia-positive B-ALL, more common in adults) or KMT2A (11q23) rearrangements indicate high-risk disease requiring targeted TKI addition and intensified protocols.",
          canadaRule:
            "CAMLPR EI-3 & RC-5: Always combine B-ALL flow confirmation (TdT+/CD19+/CD10+) with cytogenetics/FISH for ETV6::RUNX1, BCR::ABL1, and KMT2A.",
        },
        b9: {
          id: "b9",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "T-Lymphoblastic Leukemia (T-ALL) Confirmed — Urgent Mediastinal / Airway Escalation",
          outcomeAction:
            "Report TdT+, cytoplasmic CD3+, CD5+, CD7+, MPO− lymphoblasts immediately to hematology/oncology (RC-3/RC-5). T-ALL classically affects adolescent and young adult males with rapid leukocytosis, anterior mediastinal (thymic) mass compressing airways/vena cava, CNS involvement risk, and tumor lysis syndrome risk (monitor K⁺, PO₄, uric acid, Ca²⁺ closely!).",
          canadaRule:
            "CAMLPR EI-3 & RC-3: Rapidly communicate newly diagnosed T-ALL lymphoblasts so airway compression and acute tumor lysis syndrome are managed immediately.",
        },
      },
    },
    {
      id: "hm6-tree-2",
      title: "Chronic Cytopenias & Cytoses — CML vs. CLL vs. Ph-Negative MPN vs. Multiple Myeloma Tree",
      subtitle:
        "Navigate chronic hematologic malignancies systematically—confirming CML BCR::ABL1, fixing CLL smudge cells with 22% albumin, classifying JAK2/CALR/MPL MPNs & MDS, and separating Myeloma from Waldenström.",
      dacumCodes: ["EI-1", "EI-2", "EI-3", "PT-5", "RC-5", "RC-7"],
      startNodeId: "c1",
      nodes: {
        c1: {
          id: "c1",
          prompt:
            "An adult outpatient presents with persistent chronic hematologic abnormalities (circulating blasts <20%). Review the CBC and peripheral smear pattern to select the right diagnostic corridor:",
          analogyHint:
            "Full myeloid left shift + basophils = CML corridor; mature lymphocytosis + smudge cells (or dry tap hairy cells) = CLL/HCL corridor; ↑Hb / ↑PLT / teardrops / dysplasia / Rouleaux = MPN / MDS / Myeloma corridor!",
          options: [
            {
              label:
                "WBC = 128 ×10⁹/L with full myeloid maturation spectrum ('myelocyte bulge'), 8% basophils, eosinophilia, and splenomegaly",
              nextId: "c2",
              isBestPractice: true,
              feedback:
                "Classic Chronic Myeloid Leukemia (CML) vs. Leukemoid Reaction corridor—confirm molecularly!",
            },
            {
              label:
                "WBC = 56 ×10⁹/L with 86% small mature clumped lymphocytes & abundant smudge cells (OR pancytopenia + monocytopenia + hair-like projections)",
              nextId: "c3",
              isBestPractice: true,
              feedback:
                "Chronic Lymphocytic Leukemia (CLL) / Hairy Cell Leukemia corridor—handle smudge cells properly before flow!",
            },
            {
              label:
                "Marked ↑Hb/Hct OR ↑↑Platelets (≥450) OR Teardrop RBCs + Dry Tap OR Dysplastic Cytopenias OR 4+ Rouleaux + Hypercalcemia/M-spike",
              nextId: "c4",
              isBestPractice: true,
              feedback:
                "Entering the Ph-Negative MPN, Myelodysplastic Neoplasm (MDS), and Plasma Cell Myeloma triage fork!",
            },
          ],
        },
        c2: {
          id: "c2",
          prompt:
            "Your smear shows extreme neutrophilic leukocytosis with a myelocyte bulge and 8% basophils, minimal toxic granulation, and splenomegaly. Under 2026 Canadian standards, how do you definitively confirm CML vs. a benign Leukemoid Reaction?",
          analogyHint:
            "Legacy LAP score (↓ in CML vs. ↑ in Leukemoid) is a classic exam clue—but 2026 Canadian confirmation requires detecting the Philadelphia fusion directly!",
          options: [
            {
              label:
                "Order RT-qPCR and/or FISH for t(9;22) BCR::ABL1 (positive confirms CML; negative with toxic granulation/Döhle bodies & ↑LAP indicates benign Leukemoid Reaction)",
              nextId: "c5",
              isBestPractice: true,
              feedback:
                "Gold-standard 2026 Canadian confirmation! BCR::ABL1 RT-qPCR both confirms CML and establishes the quantitative baseline for TKI monitoring.",
            },
            {
              label:
                "Rely exclusively on a manual Leukocyte Alkaline Phosphatase (LAP) stain and skip BCR::ABL1 molecular testing",
              nextId: "c2",
              isBestPractice: false,
              feedback:
                "Outdated method limitation! While low LAP is a classic legacy clue for CML, 2026 Canadian hematology labs require RT-qPCR or FISH confirmation of t(9;22) BCR::ABL1 before TKI therapy.",
            },
          ],
        },
        c3: {
          id: "c3",
          prompt:
            "On the routine smear for this 73-year-old with WBC = 56 ×10⁹/L, over 40 fragile smudge cells appear per 100 WBCs, distorting the differential. What is the correct Canadian bench fix and confirmatory flow/molecular pathway?",
          analogyHint:
            "Never ignore smudge cells (that fakes a low lymph %!); cushion those fragile CLL membranes with 22% bovine albumin bubble wrap!",
          options: [
            {
              label:
                "Add 1 drop 22% bovine albumin to 4–5 drops EDTA blood to prepare an intact smear; confirm CLL via ≥5.0 ×10⁹/L clonal B-cells (CD5+/CD19+/CD23+, dim CD20) — or CD11c+/CD25+/CD103+ & BRAF V600E if dry tap/hairy projections",
              nextId: "c6",
              isBestPractice: true,
              feedback:
                "Flawless CAMLPR bench craft! Albumin stabilizes smudge cells for an accurate differential, and flow cytometry nails CLL vs. HCL cleanly.",
            },
            {
              label:
                "Omit all smudge cells from the 100-cell differential and report only the remaining intact granulocytes and monocytes",
              nextId: "c3",
              isBestPractice: false,
              feedback:
                "CLASSIC EXAM TRAP! Skipping smudge cells drastically underestimates the true lymphocyte percentage and falsely elevates neutrophils! Always prepare a 22% bovine albumin smear!",
            },
          ],
        },
        c4: {
          id: "c4",
          prompt:
            "Review the smear morphology, EPO/molecular results, and protein studies to assign the exact chronic malignancy branch:",
          analogyHint:
            "Match each signature: ↓EPO + ↑Hb = PV; PLT ≥450 = ET; Teardrops + Dry Tap = PMF; Pseudo-Pelger-Huët + Ringed Sideroblasts = MDS; Rouleaux + CRAB/M-spike = Myeloma/Waldenström!",
          options: [
            {
              label:
                "BCR::ABL1− with Hb >165 g/L & ↓EPO (PV), OR sustained PLT ≥450 ×10⁹/L (ET), OR teardrop dacrocytes + leukoerythroblastic smear + marrow dry tap (PMF)",
              nextId: "c7",
              isBestPractice: true,
              feedback:
                "Classic Philadelphia-negative MPN signature! Confirm with the JAK2 V617F / CALR / MPL molecular panel.",
            },
            {
              label:
                "Refractory peripheral cytopenias (anemia/neutropenia/thrombocytopenia) with hypercellular marrow, hypogranular Pseudo-Pelger-Huët neutrophils, oval macrocytes, and Prussian Blue+ Ringed Sideroblasts",
              nextId: "c8",
              isBestPractice: true,
              feedback:
                "Textbook ineffective dysplastic hematopoiesis—WHO 5th Ed. (2022) Myelodysplastic Neoplasm (MDS)!",
            },
            {
              label:
                "Normocytic anemia + 4+ Rouleaux + ↑↑ESR + sharp SPEP M-spike with CRAB (↑Ca, ↑Creatinine, lytic bone lesions) & albumin-dipstick-negative Bence Jones — OR thick IgM hyperviscosity without lytic bone lesions",
              nextId: "c9",
              isBestPractice: true,
              feedback:
                "Plasma Cell / Lymphoplasmacytic Neoplasm! Confirm with IFE, Serum Free Light Chains, CD38/CD138 flow, and MYD88 L265P if IgM!",
            },
          ],
        },
        c5: {
          id: "c5",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "CML t(9;22) BCR::ABL1 Confirmed — TKI Therapy & Quantitative IS PCR Monitoring",
          outcomeAction:
            "Report confirmed Philadelphia-positive CML [t(9;22) BCR::ABL1], phase blast percentage (Chronic <10%, Blast Crisis ≥20%; note basophilia/eosinophilia and myelocyte bulge), and establish baseline quantitative RT-qPCR BCR::ABL1 on the International Scale (IS) to track molecular milestones on Tyrosine Kinase Inhibitors (imatinib, dasatinib, nilotinib). Escalate immediately if blasts approach ≥20% (Blast Crisis) or resistance mutations (e.g., T315I) emerge.",
          canadaRule:
            "2026 Canada Update (PT-5, PT-8 & RC-5): RT-qPCR / FISH for BCR::ABL1 definitively confirms CML and monitors TKI molecular response, replacing legacy LAP testing.",
        },
        c6: {
          id: "c6",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "CLL (Albumin Prep + CD5+/CD19+/CD23+) & Hairy Cell Leukemia (CD11c/25/103+ & BRAF V600E) Resolved",
          outcomeAction:
            "For CLL: document accurate differential from the 22% bovine albumin smear (1 drop albumin + 4–5 drops EDTA blood), verify ≥5.0 ×10⁹/L clonal B-cells expressing aberrant CD5+/CD19+/CD23+ (dim CD20, monoclonal κ or λ), and note prognostic FISH/molecular markers (del(17p)/TP53 adverse, IGHV status) plus warm AIHA risk. For Hairy Cell Leukemia (pancytopenia + monocytopenia + marrow dry tap + hair-like projections): confirm via CD11c+/CD25+/CD103+/CD123+ flow cytometry + BRAF V600E mutation (replacing legacy TRAP alone).",
          canadaRule:
            "CAMLPR PT-7, EI-2 & 2026 Update: Always use 22% bovine albumin smear prep for abundant CLL smudge cells and confirm HCL with flow cytometry + BRAF V600E.",
        },
        c7: {
          id: "c7",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Ph-Negative MPN Classified — JAK2 V617F / CALR / MPL Panel (PV vs. ET vs. PMF)",
          outcomeAction:
            "Rule out BCR::ABL1 and reactive causes (hypoxia/iron deficiency), then classify via WHO 5th Ed. (2022) molecular trio: Polycythemia Vera (JAK2 V617F ~95% / exon 12 + LOW/SUPPRESSED Serum EPO vs. ↑EPO in secondary polycythemia; note coag citrate adjustment if Hct >0.55 L/L!); Essential Thrombocythemia (PLT ≥450 ×10⁹/L + JAK2/CALR/MPL; watch for thrombosis AND acquired vWD bleeding if PLT >1,000 ×10⁹/L!); Primary Myelofibrosis (teardrop dacrocytes + leukoerythroblastic smear + fibrotic dry tap + massive splenomegaly + JAK2/CALR/MPL).",
          canadaRule:
            "2026 Canada Update (WHO 5th Ed., EI-1 & RC-5): Use the JAK2 V617F/exon 12, CALR, and MPL panel + Serum EPO + marrow morphology to classify Ph-negative MPNs.",
        },
        c8: {
          id: "c8",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "WHO 5th Ed. (2022) Myelodysplastic Neoplasm (MDS) — Cytogenetics & Molecular Referral",
          outcomeAction:
            "Refer smear and marrow findings (hypercellular marrow + peripheral cytopenias + multilineage dysplasia: hypogranular Pseudo-Pelger-Huët neutrophils, oval macrocytes, Prussian Blue+ Ringed Sideroblasts, micromegakaryocytes) to hematopathology (RC-5/RC-7). Rule out reversible mimics first (B12/folate, copper deficiency, alcohol/drugs), then classify under WHO 2022 genetics-first MDS: MDS-SF3B1 (ringed sideroblasts), MDS-5q (isolated del(5q), lenalidomide-responsive), MDS-biTP53, or MDS with increased blasts (MDS-IB1: 5–9%, MDS-IB2: 10–19%).",
          canadaRule:
            "2026 Canada Update (WHO 5th Ed., EI-3 & RC-7): Report dysplastic morphology clearly and refer for cytogenetics/NGS (SF3B1, del(5q), TP53) under modern MDS nomenclature.",
        },
        c9: {
          id: "c9",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Multiple Myeloma (CRAB, IFE/FLC, CD38/138+) vs. Waldenström Macroglobulinemia (IgM, MYD88 L265P)",
          outcomeAction:
            "For Multiple Myeloma: verify CRAB criteria (Ca >2.75 mmol/L, Creatinine >177 µmol/L, Hb <100 g/L, lytic Bone lesions), confirm monoclonal IgG/IgA or light-chain M-spike via SPEP + Immunofixation (IFE) + quantitative Serum Free Light Chain (κ/λ) ratio (remember routine urine dipsticks detect albumin ONLY and miss Bence Jones free light chains!), and confirm ≥10% clonal CD38+/CD138+ marrow plasma cells (Russell/Mott/Flame cells; rule out benign MGUS with <10% plasma cells, M-protein <30 g/L, NO CRAB). For Waldenström Macroglobulinemia: monoclonal pentameric IgM + MYD88 L265P (>90%) + Hyperviscosity Syndrome + NO lytic bone lesions!",
          canadaRule:
            "CAMLPR PT-5, EI-5 & RC-5: Never rely on routine urine dipsticks to exclude Bence Jones protein—use SPEP/IFE + Serum FLC ratios, and reflex IgM spikes for MYD88 L265P.",
        },
      },
    },
  ],
  cheatSheet: [
    {
      category: "WHO 5th Ed. (2022) Genetics-First AML & Flow Panel",
      rule: "Auer rods (fused MPO needles) & MPO/CD13/CD33/CD117+ prove myeloid lineage — WHO 2022 diagnoses AML with defining genetics EVEN BELOW 20% blasts!",
      siValue:
        "Defining Genetics (<20% OK): PML::RARA t(15;17), RUNX1::RUNX1T1 t(8;21), CBFB::MYH11 inv(16), NPM1 | Prognosis: NPM1+ (favorable) vs. FLT3-ITD (adverse/TKI target)",
      examTrap:
        "2026 Canada Update: Do NOT reject AML solely because blasts are <20% if a WHO 2022 defining genetic abnormality (PML::RARA, t(8;21), inv(16), NPM1) is present! Legacy FAB M0–M7 & strict ≥20% cutoff are outdated!",
      is2026Update: true,
    },
    {
      category: "APL t(15;17) PML::RARA — STAT DIC Medical Emergency",
      rule: "Hypergranular bilobed promyelocytes + 'faggot cells' (crisscrossing bundles of Auer rods) trigger fatal DIC hemorrhage!",
      siValue:
        "Flow: CD13+, CD33+, MPO+, HLA-DR (−), CD34 (−) | Coag: ↓↓ Fibrinogen (<1.0 g/L), ↑↑ D-dimer, ↑ PT/aPTT, ↓↓ PLT (<30 ×10⁹/L) | Rx: Immediate ATRA (+ ATO)",
      examTrap:
        "LIFE-OR-DEATH CALL (RC-3): Notify physician & hematopathologist STAT on morphologic suspicion—clinicians start ATRA IMMEDIATELY before FISH/PCR confirms t(15;17)! APL often presents with LOW/normal WBC!",
    },
    {
      category: "ALL Immunophenotypes (B-ALL vs. T-ALL) & Cytogenetics",
      rule: "Pediatric peak (ages 2–5), small-medium agranular lymphoblasts, ZERO Auer rods, MPO (−), nuclear TdT (+)!",
      siValue:
        "B-ALL (~80–85%): CD19+, CD10 (CALLA)+, CD20+, TdT+ [t(12;21) favorable vs. Ph+ t(9;22) high-risk] | T-ALL (~15–20%): cCD3+, CD5+, CD7+, TdT+ (teen male mediastinal mass)",
      examTrap:
        "Never confuse B-ALL with Burkitt Lymphoma/Mature B-cell neoplasm: B-ALL lymphoblasts are immature TdT+ and sIg−, whereas mature Burkitt cells are TdT−, sIg+, and carry t(8;14) MYC!",
    },
    {
      category: "CML t(9;22) BCR::ABL1 vs. Benign Leukemoid Reaction",
      rule: "CML shows full myeloid spectrum ('myelocyte bulge') + BASOPHILIA + splenomegaly; confirm via 2026 RT-qPCR / FISH for BCR::ABL1!",
      siValue:
        "CML: WBC 50–300 ×10⁹/L, ↑ Basophils & Eosinophils, legacy ↓ LAP, BCR::ABL1 (+) → TKIs (imatinib) | Phases: Chronic <10%, Blast Crisis ≥20% (2/3 AML / 1/3 ALL)",
      examTrap:
        "2026 Canada Update: Manual LAP score (↓ CML vs. ↑ Leukemoid) is a legacy clue only—definitive Canadian confirmation & TKI monitoring require quantitative BCR::ABL1 RT-qPCR / FISH! Leukemoid = infection, toxic granulation, Döhle bodies, NO basophilia!",
      is2026Update: true,
    },
    {
      category: "CLL Smudge Cells (22% Albumin Fix) & Hairy Cell Leukemia",
      rule: "CLL = ≥5.0 ×10⁹/L mature clonal B-cells (CD5+/CD19+/CD23+) with fragile smudge cells; HCL = pancytopenia + monocytopenia + dry tap!",
      siValue:
        "CLL Prep: 1 drop 22% Bovine Albumin + 4–5 drops EDTA blood! | HCL 2026: CD11c+, CD25+, CD103+, CD123+ flow + BRAF V600E (>95%) [legacy: TRAP+]",
      examTrap:
        "2026 Canada Update & Bench Trap: NEVER omit smudge cells from a manual CLL differential (falsely drops lymph %)—prep with 22% albumin! And confirm HCL with flow cytometry + BRAF V600E (not TRAP alone)!",
      is2026Update: true,
    },
    {
      category: "Ph-Negative MPNs — PV, ET & PMF (JAK2 / CALR / MPL)",
      rule: "All three are BCR::ABL1 NEGATIVE and driven by JAK2 V617F, CALR, or MPL!",
      siValue:
        "PV: Hb >165(M)/160(F) g/L, JAK2 V617F (~95%), ↓ Serum EPO | ET: PLT ≥450 ×10⁹/L, JAK2/CALR/MPL | PMF: Teardrops + Leukoerythroblastic smear + Dry Tap",
      examTrap:
        "TWO HUGE TRAPS: (1) PV has LOW/SUPPRESSED EPO vs. HIGH EPO in secondary smoking/COPD polycythemia! (2) Extreme ET (PLT >1,000–1,500 ×10⁹/L) causes paradoxical BLEEDING via acquired von Willebrand syndrome!",
      is2026Update: true,
    },
    {
      category: "WHO 2022 MDS Dysplasia & Hodgkin vs. Burkitt Lymphoma",
      rule: "MDS = HYPERCELLULAR marrow + peripheral CYTOPENIAS (ineffective hematopoiesis) with dysplastic morphology!",
      siValue:
        "MDS: Pseudo-Pelger-Huët (hypogranular bilobed), Ringed Sideroblasts (SF3B1), del(5q) micromegakaryocytes | Hodgkin: Owl-eye Reed-Sternberg (CD15+/CD30+) | Burkitt: t(8;14) MYC starry sky",
      examTrap:
        "2026 Canada Update: WHO 5th Ed. (2022) renamed MDS to Myelodysplastic Neoplasms (MDS-SF3B1, MDS-5q, MDS-biTP53, MDS-IB1/IB2)! Also distinguish hypogranular Pseudo-Pelger-Huët (MDS) from benign inherited Pelger-Huët (normal granules)!",
      is2026Update: true,
    },
    {
      category: "Multiple Myeloma (CRAB & Bence Jones) vs. Waldenström",
      rule: "Myeloma = ≥10% CD38+/CD138+ plasma cells + IgG/IgA M-spike + CRAB + Rouleaux; Waldenström = IgM hyperviscosity + MYD88 L265P!",
      siValue:
        "CRAB: Ca >2.75 mmol/L, Creat >177 µmol/L, Hb <100 g/L, lytic Bone lesions | MGUS: <10% plasma cells, M-protein <30 g/L, NO CRAB | Waldenström: IgM + MYD88 L265P + NO bone lesions",
      examTrap:
        "CLASSIC BENCE JONES TRAP: Routine urine dipsticks detect ALBUMIN ONLY and read NEGATIVE even with massive urinary Bence Jones free light chains—use SPEP/UPEP + Immunofixation (IFE) + Serum Free Light Chain (κ/λ) ratio!",
    },
  ],
  questions: [
    {
      id: "hm6-q1",
      discipline: "hematology",
      moduleId: "hm-6",
      dacumDomain: "RC",
      dacumCode: "RC-3",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "Under WHO 5th Ed. (2022), PML::RARA diagnoses Acute Promyelocytic Leukemia (APL) even below 20% blasts, and morphologic suspicion triggers STAT clinician escalation for immediate empiric ATRA.",
      stem: "At 01:45 on night shift, an ER patient presents with mucocutaneous bleeding, WBC = 4.2 ×10⁹/L, Hb = 81 g/L, PLT = 19 ×10⁹/L, INR = 2.2, Fibrinogen = 0.6 g/L, and D-dimer = 18,900 µg/L FEU. The peripheral smear reveals 17% abnormal hypergranular bilobed promyelocytes, including 'faggot cells' containing multiple crisscrossing bundles of Auer rods. What is the MOST critical immediate technologist action and suspected diagnosis?",
      options: [
        "Hold the slide for routine morning review because WBC is normal and abnormal cells are below 20%",
        "Notify the attending physician and hematopathologist STAT with read-back for suspected Acute Promyelocytic Leukemia (APL, t(15;17) PML::RARA) with active DIC so immediate ATRA and coagulation support can begin before FISH/PCR confirmation",
        "Report as benign reactive left shift secondary to sepsis because promyelocytes lack diagnostic Auer rods",
        "Prepare a 22% bovine albumin smear to eliminate hypergranular promyelocyte artifacts before contacting the clinician",
      ],
      correctIndex: 1,
      analogyRationale:
        "CODE RED HEMATOLOGY EMERGENCY! Abnormal hypergranular bilobed promyelocytes with crisscrossing Auer-rod bundles ('faggot cells') + crashing fibrinogen (0.6 g/L) + sky-high D-dimer + severe thrombocytopenia = textbook Acute Promyelocytic Leukemia (APL, t(15;17) PML::RARA, HLA-DR−/CD34−)! APL frequently presents with LOW/normal WBC and kills rapidly from DIC intracranial hemorrhage unless the physician is notified STAT (RC-3) to start ATRA immediately on morphologic suspicion—and under WHO 5th Ed. (2022), PML::RARA diagnoses APL even below 20% blasts!",
      distractorNotes: [
        "Waiting until morning on suspected APL with active DIC can result in fatal intracranial hemorrhage, and WHO 5th Ed. (2022) does NOT require ≥20% blasts when PML::RARA is present!",
        "True Auer rods (and especially bundles of Auer rods in faggot cells) are pathognomonic of malignant myeloid/promyelocytic neoplasia—never a benign reactive infection!",
        "22% bovine albumin is used to preserve fragile CLL smudge cells, not hypergranular APL promyelocytes.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (RC-3, EI-3, RC-5); WHO 5th Ed. (2022) Acute Promyelocytic Leukemia with PML::RARA; ML 7111 Acute Leukemias.",
    },
    {
      id: "hm6-q2",
      discipline: "hematology",
      moduleId: "hm-6",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "applied",
      is2026Update: true,
      canadaUpdateNote:
        "WHO 5th Ed. (2022) removes the rigid ≥20% blast threshold for AML with defining genetic abnormalities (PML::RARA, RUNX1::RUNX1T1, CBFB::MYH11, NPM1).",
      stem: "A 56-year-old patient's bone marrow aspirate reveals 14% large myeloblasts containing occasional single Auer rods (flow cytometry: MPO+, CD13+, CD33+, CD117+, CD34+). Cytogenetics and molecular testing detect t(8;21)(q22;q22.1) RUNX1::RUNX1T1. Under the WHO 5th Edition (2022) framework used in 2026 Canadian laboratories, how is this neoplasm classified?",
      options: [
        "Acute Myeloid Leukemia (AML) with defining genetic abnormality (RUNX1::RUNX1T1), which qualifies as AML even with blasts below 20%",
        "Myelodysplastic Neoplasm with increased blasts (MDS-IB2) exclusively, because blasts MUST be ≥20% for every AML subtype",
        "Chronic Myeloid Leukemia in accelerated phase because blasts sit between 10% and 19%",
        "Acute Lymphoblastic Leukemia because CD34 expression confirms immature lymphoid lineage",
      ],
      correctIndex: 0,
      analogyRationale:
        "Major 2026 WHO 5th Edition (2022) genetics-first rule! Unlike older 2013–2015 FAB/WHO-2008 textbooks that strictly demanded ≥20% blasts for all AML, WHO 5th Ed. (2022) classifies cases carrying defining genetic abnormalities—including RUNX1::RUNX1T1 t(8;21), CBFB::MYH11 inv(16), PML::RARA t(15;17), and NPM1—as AML EVEN BELOW 20% blasts!",
      distractorNotes: [
        "The ≥20% blast cutoff applies to AML defined by differentiation (without defining recurrent genetics), NOT when RUNX1::RUNX1T1, CBFB::MYH11, PML::RARA, or NPM1 is detected!",
        "CML is defined by t(9;22) BCR::ABL1—not t(8;21) RUNX1::RUNX1T1 with Auer rods.",
        "CD34 is a non-lineage-specific hematopoietic stem/progenitor marker seen in both AML and ALL; Auer rods + MPO/CD13/CD33/CD117 unambiguously confirm myeloid lineage (AML).",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3, RC-1); WHO Classification of Haematolymphoid Tumours 5th Ed. (2022) & ICC 2022.",
    },
    {
      id: "hm6-q3",
      discipline: "hematology",
      moduleId: "hm-6",
      dacumDomain: "PT",
      dacumCode: "PT-5",
      difficulty: "applied",
      stem: "Multiparameter flow cytometry and molecular NGS are performed on a newly diagnosed adult AML patient (38% myeloblasts, normal karyotype). Which immunophenotype confirms myeloid blast lineage, AND which molecular pairing distinguishes favorable prognosis from high-relapse adverse risk targeted by kinase inhibitors?",
      options: [
        "CD19+, CD10+, TdT+; BCR::ABL1 favorable vs. ETV6::RUNX1 adverse",
        "CD5+, CD19+, CD23+; BRAF V600E favorable vs. MYD88 L265P adverse",
        "CD38+, CD138+, cytoplasmic kappa+; CALR favorable vs. MPL adverse",
        "MPO+, CD13+, CD33+, CD117+; isolated NPM1 mutation (without FLT3-ITD) is favorable, whereas FLT3-ITD predicts high relapse risk and guides targeted FLT3 inhibitor therapy",
      ],
      correctIndex: 3,
      analogyRationale:
        "Lock down the Canadian AML flow + molecular dashboard! Myeloid lineage blasts express MPO, CD13, CD33, and CD117 (c-KIT). In cytogenetically normal AML, an isolated NPM1 mutation (without FLT3-ITD) predicts favorable prognosis, whereas FLT3-ITD (internal tandem duplication) drives aggressive proliferation, high relapse risk, and targeted FLT3 tyrosine kinase inhibitor therapy!",
      distractorNotes: [
        "CD19+/CD10+/TdT+ defines B-ALL (not AML), and in B-ALL ETV6::RUNX1 is favorable while BCR::ABL1 is adverse—reversed!",
        "CD5+/CD19+/CD23+ defines CLL, BRAF V600E defines Hairy Cell Leukemia, and MYD88 L265P defines Waldenström Macroglobulinemia.",
        "CD38+/CD138+ defines Multiple Myeloma plasma cells, while CALR and MPL are Ph-negative MPN (ET/PMF) driver mutations.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-5, PT-8, EI-3); WHO 5th Ed. (2022) AML Risk Stratification; Rodak's Hematology.",
    },
    {
      id: "hm6-q4",
      discipline: "hematology",
      moduleId: "hm-6",
      dacumDomain: "EI",
      dacumCode: "EI-3",
      difficulty: "case",
      stem: "A 17-year-old male presents to the emergency department with progressive dyspnea, facial swelling, an anterior mediastinal (thymic) mass on chest imaging, WBC = 74 ×10⁹/L, Hb = 96 g/L, and PLT = 48 ×10⁹/L. Peripheral blood shows 68% medium-sized blasts with high N:C ratio, scant agranular cytoplasm, and NO Auer rods. Flow cytometry is MPO−, CD13−, CD33−, TdT+, cytoplasmic CD3+, CD5+, and CD7+. What is the diagnosis?",
      options: [
        "Acute Myeloid Leukemia (AML) with monocytic differentiation",
        "B-Lymphoblastic Leukemia (B-ALL) with favorable ETV6::RUNX1",
        "T-Lymphoblastic Leukemia (T-ALL)",
        "Chronic Lymphocytic Leukemia (CLL) in Richter transformation",
      ],
      correctIndex: 2,
      analogyRationale:
        "Every clinical and immunophenotypic puzzle piece locks into T-Lymphoblastic Leukemia (T-ALL)! Agranular blasts without Auer rods + MPO− + nuclear TdT+ proves Acute Lymphoblastic Leukemia, while cytoplasmic CD3+, CD5+, and CD7+ confirm T-cell lineage—classically presenting in adolescent/young adult males with an anterior mediastinal (thymic) mass!",
      distractorNotes: [
        "AML with monocytic differentiation expresses myeloid/monocytic markers (CD13, CD33, CD14, CD64) and is TdT− and cCD3−.",
        "B-ALL expresses B-cell lineage markers (CD19, CD10/CALLA, CD20, CD79a) and classically peaks in young children (ages 2–5) without a thymic mediastinal mass.",
        "CLL occurs in elderly adults with mature clumped CD5+/CD19+/CD23+ lymphocytes (TdT−), not adolescent TdT+/cCD3+ lymphoblasts.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3, RC-3); ML 7111 Acute Lymphoblastic Leukemia; Harr & Elsevier MLS Review.",
    },
    {
      id: "hm6-q5",
      discipline: "hematology",
      moduleId: "hm-6",
      dacumDomain: "PT",
      dacumCode: "PT-7",
      difficulty: "applied",
      stem: "While performing a manual differential on a 75-year-old outpatient with WBC = 64.0 ×10⁹/L, you observe predominantly small mature clumped lymphocytes accompanied by 44 crushed 'smudge cells' (basket cells) per 100 leukocytes. What is the BEST bench corrective action to obtain an accurate manual differential?",
      options: [
        "Mix 1 drop of 22% bovine albumin with 4–5 drops of the patient's EDTA blood, prepare a fresh smear, and perform the 100-cell differential on the stabilized intact cells",
        "Exclude all smudge cells from the 100-cell count and report only intact neutrophils, monocytes, and uncrushed lymphocytes",
        "Warm the EDTA tube in a 37°C water bath for 30 minutes to dissolve the smudge cells",
        "Recollect the sample in a sodium citrate (light-blue) tube and multiply the lymphocyte count by 1.1",
      ],
      correctIndex: 0,
      analogyRationale:
        "Remember the 22% Albumin Bubble-Wrap Fix! In CLL, fragile mature B-lymphocytes rupture during mechanical smearing into smudge/basket cells. Adding 1 drop of 22% bovine albumin to 4–5 drops of EDTA whole blood stabilizes cell membranes so a fresh smear shows intact lymphocytes for a true differential (never skip smudges, which falsely lowers lymphocyte % and falsely inflates neutrophil %!).",
      distractorNotes: [
        "Skipping smudge cells systematically excludes broken lymphocytes, creating a dangerously inaccurate falsely low lymphocyte % and falsely high neutrophil %!",
        "37°C warming resolves cold agglutinin RBC clumping (spurious ↑MCHC/MCV), not mechanical CLL lymphocyte fragility.",
        "Sodium citrate collection with ×1.1 correction resolves EDTA-dependent platelet satellitism/pseudothrombocytopenia, not CLL smudge cells.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-7, EI-2, PT-10); Polansky Quick Review Cards & Rodak's Hematology (CLL Albumin Smear Preparation).",
    },
    {
      id: "hm6-q6",
      discipline: "hematology",
      moduleId: "hm-6",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "foundational",
      stem: "An asymptomatic 71-year-old woman has a persistent absolute lymphocyte count of 28.4 ×10⁹/L for six months, normal Hb and platelets, and mature 'soccer-ball' clumped lymphocytes with smudge cells on her peripheral smear. Which diagnostic B-cell threshold and aberrant flow cytometry immunophenotype confirm Chronic Lymphocytic Leukemia (CLL)?",
      options: [
        "≥20% circulating TdT+ lymphoblasts expressing CD10+, CD19+, and CD34+",
        "≥5.0 ×10⁹/L clonal peripheral blood B-lymphocytes aberrantly co-expressing CD5+, CD19+, and CD23+ (with dim CD20 and monoclonal kappa or lambda surface light-chain restriction)",
        "≥1.0 ×10⁹/L mature B-lymphocytes expressing CD5−, CD10+, and bright CD103+",
        "≥5.0 ×10⁹/L clonal T-lymphocytes co-expressing CD3+, CD5+, and CD23−",
      ],
      correctIndex: 1,
      analogyRationale:
        "CLL is the classic B-cell neoplasm wearing a T-cell jersey! Diagnostic criteria require ≥5.0 ×10⁹/L persistent clonal B-lymphocytes (<5.0 ×10⁹/L without adenopathy/cytopenias = Monoclonal B-cell Lymphocytosis, MBL) expressing the iconic aberrant co-expression trio CD5+, CD19+, and CD23+ with dim CD20 and monoclonal light-chain restriction (contrasting Mantle Cell Lymphoma which is CD5+ but CD23−!).",
      distractorNotes: [
        "TdT+/CD10+/CD34+ defines immature B-ALL lymphoblasts, whereas CLL consists of mature TdT− B-lymphocytes.",
        "CD103+ characterizes Hairy Cell Leukemia, and CD10+ suggests Follicular or Burkitt lymphoma rather than CLL.",
        "CLL is a B-cell malignancy (CD19+/CD20 dim, CD3−) that aberrantly expresses CD5—not a CD3+ T-cell leukemia!",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3, PT-5); WHO 5th Ed. (2022) Chronic Lymphocytic Leukemia / Small Lymphocytic Lymphoma.",
    },
    {
      id: "hm6-q7",
      discipline: "hematology",
      moduleId: "hm-6",
      dacumDomain: "PT",
      dacumCode: "PT-5",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "2026 Canadian laboratories confirm Hairy Cell Leukemia via multiparameter flow cytometry (CD11c+, CD25+, CD103+, CD123+) plus BRAF V600E molecular mutation testing rather than legacy TRAP staining alone.",
      stem: "A 59-year-old man presents with fatigue, massive splenomegaly, pancytopenia (Hb = 92 g/L, PLT = 64 ×10⁹/L, WBC = 2.1 ×10⁹/L), striking monocytopenia (0.02 ×10⁹/L), and a bone marrow aspirate 'dry tap'. Careful peripheral smear review reveals occasional mature lymphocytes with abundant pale-blue cytoplasm and fine, ragged hair-like projections. Which 2026 Canadian flow cytometry and molecular profile confirms this diagnosis?",
      options: [
        "CD15+, CD30+, CD45− flow cytometry and t(8;14) MYC translocation",
        "CD13+, CD33+, MPO+, HLA-DR− flow cytometry and t(15;17) PML::RARA fusion",
        "CD5+, CD19+, CD23+ flow cytometry and JAK2 V617F mutation",
        "Bright CD11c+, CD25+, CD103+, CD123+ (CD19+/CD20+) flow cytometry and the BRAF V600E mutation (correlating with legacy TRAP positivity)",
      ],
      correctIndex: 3,
      analogyRationale:
        "Pancytopenia + marked monocytopenia + massive splenomegaly + marrow dry tap + lymphocytes with hair-like cytoplasmic projections = classic Hairy Cell Leukemia (HCL)! While older review books emphasize Tartrate-Resistant Acid Phosphatase (TRAP) positivity, 2026 Canadian labs confirm classic HCL definitively via multiparameter flow cytometry bright for CD11c, CD25, CD103, and CD123 plus the somatic BRAF V600E mutation (present in >95% of classic HCL!).",
      distractorNotes: [
        "CD15+/CD30+ characterizes Reed-Sternberg cells in Classic Hodgkin Lymphoma, and t(8;14) MYC defines Burkitt Lymphoma.",
        "CD13+/CD33+/MPO+/HLA-DR− with t(15;17) PML::RARA defines Acute Promyelocytic Leukemia (APL).",
        "CD5+/CD19+/CD23+ defines CLL, and JAK2 V617F drives Ph-negative MPNs (PV, ET, PMF).",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-5, EI-3, RC-5); WHO 5th Ed. (2022) Hairy Cell Leukemia; 2026 Canadian Flow & Molecular Hematology Standards.",
    },
    {
      id: "hm6-q8",
      discipline: "hematology",
      moduleId: "hm-6",
      dacumDomain: "EI",
      dacumCode: "EI-5",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "In 2026 Canadian laboratories, quantitative RT-qPCR and/or FISH for t(9;22) BCR::ABL1 has completely replaced manual LAP scoring for confirming CML and monitoring TKI therapy.",
      stem: "A 53-year-old man with early satiety and splenomegaly has WBC = 142.0 ×10⁹/L, Hb = 112 g/L, and PLT = 560 ×10⁹/L. His peripheral smear displays the full granulocytic maturation spectrum with a prominent myelocyte bulge (18% myelocytes, 42% segmented neutrophils, 2% blasts), 9% basophils, 5% eosinophils, and NO toxic granulation or Döhle bodies. What is the diagnosis, 2026 Canadian gold-standard confirmatory test, and frontline targeted therapy?",
      options: [
        "Benign bacterial Leukemoid Reaction; confirm with elevated manual LAP score and treat with broad-spectrum antibiotics",
        "Acute Myeloid Leukemia; confirm with CD10/TdT flow cytometry and initiate immediate ATRA",
        "Chronic Myeloid Leukemia (CML, chronic phase); confirm with RT-qPCR and/or FISH for t(9;22) BCR::ABL1 (replacing legacy low LAP score) and treat with Tyrosine Kinase Inhibitors (e.g., imatinib)",
        "Primary Myelofibrosis; confirm with serum erythropoietin level and treat with phlebotomy",
      ],
      correctIndex: 2,
      analogyRationale:
        "Look at every Stuck Gas Pedal CML hallmark: WBC 142 ×10⁹/L, full myeloid spectrum + myelocyte bulge, 9% basophilia + eosinophilia, splenomegaly, and absence of septic toxic granulation! While legacy textbooks highlight a LOW LAP score (vs. HIGH LAP in benign Leukemoid Reaction), 2026 Canadian labs confirm CML definitively via RT-qPCR and/or FISH for t(9;22)(q34;q11) BCR::ABL1 and monitor response to targeted Tyrosine Kinase Inhibitors (imatinib, dasatinib, nilotinib) using serial quantitative BCR::ABL1 PCR!",
      distractorNotes: [
        "A benign Leukemoid Reaction accompanies severe infection/sepsis with toxic granulation, Döhle bodies, cytoplasmic vacuoles, NO basophilia, and BCR::ABL1 negativity.",
        "AML requires blasts (≥20% or defining AML genetic fusion) and does not show a mature myeloid spectrum with 2% blasts and 9% basophilia; ATRA treats APL t(15;17), not CML.",
        "Primary Myelofibrosis shows anemia with teardrop dacrocytes, leukoerythroblastic smear, and marrow dry tap—not WBC 142 ×10⁹/L with a myelocyte bulge and 9% basophils.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3, EI-5, PT-8); WHO 5th Ed. (2022) Chronic Myeloid Leukemia; ML 7111 Myeloproliferative Disorders.",
    },
    {
      id: "hm6-q9",
      discipline: "hematology",
      moduleId: "hm-6",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "case",
      stem: "A 62-year-old man presents with facial plethora, headaches, and intense generalized itching after warm showers (aquagenic pruritus). His Canadian SI CBC shows Hb = 194 g/L, Hct = 0.59 L/L, RBC = 6.95 ×10¹²/L, WBC = 13.8 ×10⁹/L, and PLT = 515 ×10⁹/L. Oxygen saturation is 98% on room air. Which combination of molecular and hormone results BEST distinguishes Polycythemia Vera (PV) from secondary polycythemia?",
      options: [
        "Positive JAK2 V617F mutation (~95% of PV) combined with a LOW / suppressed Serum Erythropoietin (EPO) level",
        "Negative JAK2 mutation combined with a markedly ELEVATED Serum Erythropoietin (EPO) level",
        "Positive BCR::ABL1 fusion combined with a markedly ELEVATED Serum Erythropoietin (EPO) level",
        "Positive MYD88 L265P mutation combined with a normal Serum Erythropoietin (EPO) level",
      ],
      correctIndex: 0,
      analogyRationale:
        "Lock in the Polycythemia Vera vs. Secondary Polycythemia divider! In PV, the JAK2 V617F mutation (~95–98%, remainder JAK2 exon 12) welds the erythroid gas pedal down autonomously (Hb >165 g/L in men / >160 g/L in women, panmyelosis with ↑WBC/↑PLT, aquagenic pruritus), triggering negative feedback that shuts off kidney EPO → LOW/SUPPRESSED Serum EPO! By contrast, secondary polycythemia (COPD, smoking, sleep apnea, high altitude, EPO-secreting renal tumor) is JAK2− with HIGH Serum EPO! (Bonus coag pearl: Hct >0.55 L/L also requires citrate volume adjustment for PT/aPTT!)",
      distractorNotes: [
        "Negative JAK2 with elevated Serum EPO defines SECONDARY polycythemia (hypoxic or EPO-producing tumor), NOT Polycythemia Vera!",
        "BCR::ABL1 defines CML (not PV), and PV exhibits suppressed—not elevated—serum EPO.",
        "MYD88 L265P is the signature mutation of Waldenström Macroglobulinemia (IgM lymphoplasmacytic lymphoma), unrelated to PV.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-5, PT-5); WHO 5th Ed. (2022) Polycythemia Vera; ML 7111 Myeloproliferative Disorders.",
    },
    {
      id: "hm6-q10",
      discipline: "hematology",
      moduleId: "hm-6",
      dacumDomain: "EI",
      dacumCode: "EI-3",
      difficulty: "applied",
      is2026Update: true,
      canadaUpdateNote:
        "WHO 5th Ed. (2022) classifies Essential Thrombocythemia using the JAK2 V617F / CALR / MPL molecular driver panel after excluding BCR::ABL1 CML and reactive iron-deficiency thrombocytosis.",
      stem: "A 60-year-old woman has a persistent platelet count of 1,340 ×10⁹/L with giant bizarre platelets on peripheral smear, normal Hb (136 g/L), normal WBC (8.1 ×10⁹/L), normal ferritin and CRP, and negative BCR::ABL1 PCR. Molecular testing identifies a CALR exon 9 mutation, and marrow aspirate/biopsy shows large hyperlobated 'staghorn' megakaryocytes without fibrosis. What is the diagnosis, AND what paradoxical clinical risk appears when platelets exceed 1,000–1,500 ×10⁹/L?",
      options: [
        "Reactive thrombocytosis from occult iron deficiency; zero bleeding or clotting risk",
        "Essential Thrombocythemia (Ph-negative MPN); increased risk of thrombosis PLUS paradoxical mucocutaneous bleeding caused by acquired von Willebrand syndrome",
        "Chronic Myeloid Leukemia; risk of spontaneous hypercalcemia and osteolytic fractures",
        "Myelodysplastic Neoplasm with isolated del(5q); risk of acute DIC from Auer-rod degranulation",
      ],
      correctIndex: 1,
      analogyRationale:
        "Sustained PLT ≥450 ×10⁹/L + normal iron/CRP + BCR::ABL1− + CALR mutation (~25–30% of ET; alongside JAK2 ~55% and MPL ~3–5%) + giant platelets = textbook Essential Thrombocythemia (ET)! Never miss the classic CAMLPR ET paradox: while ET predisposes to arterial/venous thrombosis, extreme thrombocytosis (>1,000–1,500 ×10⁹/L) adsorbs high-molecular-weight von Willebrand factor multimers onto excess platelets—causing paradoxical mucocutaneous BLEEDING (acquired von Willebrand syndrome)!",
      distractorNotes: [
        "Normal ferritin/CRP and a clonal CALR exon 9 mutation definitively prove clonal Essential Thrombocythemia rather than reactive thrombocytosis.",
        "BCR::ABL1 is negative (ruling out CML), and hypercalcemia with lytic bone lesions characterizes Multiple Myeloma.",
        "MDS with del(5q) causes macrocytic anemia with micromegakaryocytes (not PLT 1,340 ×10⁹/L with CALR mutation), and Auer-rod DIC occurs in APL.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3, EI-5); WHO 5th Ed. (2022) Essential Thrombocythemia (JAK2/CALR/MPL).",
    },
    {
      id: "hm6-q11",
      discipline: "hematology",
      moduleId: "hm-6",
      dacumDomain: "EI",
      dacumCode: "EI-3",
      difficulty: "case",
      stem: "A 68-year-old man presents with fatigue, night sweats, and massive splenomegaly extending into the pelvis. His CBC shows Hb = 88 g/L, WBC = 16.4 ×10⁹/L, and PLT = 132 ×10⁹/L. Peripheral smear review demonstrates abundant teardrop cells (dacrocytes), 12 nucleated RBCs per 100 WBCs, circulating myelocytes and metamyelocytes, and giant platelets (a leukoerythroblastic blood picture). Bone marrow aspiration repeatedly yields a 'dry tap', and BCR::ABL1 is negative. Which diagnosis matches ALL of these findings?",
      options: [
        "Polycythemia Vera (PV)",
        "Chronic Lymphocytic Leukemia (CLL)",
        "Primary Myelofibrosis (PMF)",
        "Acute Lymphoblastic Leukemia (B-ALL)",
      ],
      correctIndex: 2,
      analogyRationale:
        "Every hallmark of Primary Myelofibrosis (PMF) is glowing in neon! Clonal megakaryocytes (driven by JAK2 V617F, CALR, or MPL) release profibrotic cytokines (PDGF, TGF-β) turning the bone marrow into dense collagen/reticulin scar tissue → bone marrow DRY TAP! Blood production shifts to the spleen/liver (extramedullary hematopoiesis → massive splenomegaly), squeezing out abundant TEARDROP DACROCYTES and an immature LEUKOERYTHROBLASTIC smear (nRBCs + left-shifted myeloid precursors + giant platelets)!",
      distractorNotes: [
        "Polycythemia Vera presents with elevated Hb/Hct (>165/160 g/L) and panmyelosis rather than anemia (Hb 88 g/L) with a dry tap and heavy teardrop leukoerythroblastic smear (unless later transforming to post-PV myelofibrosis).",
        "CLL presents with mature lymphocytosis and smudge cells—not teardrop dacrocytes with a leukoerythroblastic smear.",
        "B-ALL presents with circulating TdT+ lymphoblasts and pancytopenia, not teardrop RBCs and leukoerythroblastic maturation.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3, PT-10); WHO 5th Ed. (2022) Primary Myelofibrosis; Harr & Elsevier MLS Review.",
    },
    {
      id: "hm6-q12",
      discipline: "hematology",
      moduleId: "hm-6",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "applied",
      is2026Update: true,
      canadaUpdateNote:
        "WHO 5th Ed. (2022) renamed Myelodysplastic Syndromes to Myelodysplastic Neoplasms (MDS) and defines MDS-SF3B1 genetically (ringed sideroblasts + SF3B1 mutation).",
      stem: "A 76-year-old patient has persistent refractory macrocytic anemia (Hb = 84 g/L, MCV = 107 fL), mild neutropenia, normal Vitamin B12 and Folate, and a HYPERCELLULAR bone marrow aspirate with 2% blasts. Peripheral smear shows bilobed 'pince-nez' neutrophils with severely HYPOGRANULAR cytoplasm (Pseudo-Pelger-Huët anomaly), and a Prussian Blue iron stain of the marrow aspirate reveals 28% Ringed Sideroblasts. Which WHO 5th Edition (2022) entity and driver gene match this picture?",
      options: [
        "Aplastic Anemia caused by congenital PIGA stem-cell depletion",
        "Benign inherited Pelger-Huët anomaly requiring no further workup",
        "Acute Promyelocytic Leukemia driven by t(15;17) PML::RARA",
        "Myelodysplastic Neoplasm (MDS) with low blasts and SF3B1 mutation (clonal ineffective dysplastic hematopoiesis)",
      ],
      correctIndex: 3,
      analogyRationale:
        "Remember the Defective Quality-Control Assembly Line! MDS presents paradoxically with a HYPERCELLULAR bone marrow yet peripheral CYTOPENIAS due to ineffective dysplastic hematopoiesis! Acquired hypogranular Pseudo-Pelger-Huët neutrophils (unlike benign inherited Pelger-Huët which has NORMAL granulation and NO cytopenias!) plus ≥15% Prussian Blue+ Ringed Sideroblasts (or ≥5% with SF3B1) define WHO 5th Ed. (2022) Myelodysplastic Neoplasm with low blasts and SF3B1 mutation!",
      distractorNotes: [
        "Aplastic anemia exhibits a profoundly HYPOCELLULAR ('empty fatty') bone marrow—never hypercellular with 28% ringed sideroblasts and hypogranular Pseudo-Pelger-Huët dysplasia!",
        "Benign inherited Pelger-Huët anomaly produces bilobed neutrophils with NORMAL cytoplasmic granulation and NO refractory cytopenias or ringed sideroblasts!",
        "APL presents with hypergranular Auer-rod promyelocytes and DIC, not 2% blasts with ringed sideroblasts.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3, RC-5); WHO 5th Ed. (2022) Myelodysplastic Neoplasms (MDS-SF3B1 & MDS-5q).",
    },
    {
      id: "hm6-q13",
      discipline: "hematology",
      moduleId: "hm-6",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "foundational",
      stem: "Which pairing ACCURATELY contrasts the hallmark cellular/immunophenotypic and genetic signature of Classic Hodgkin Lymphoma against Burkitt Lymphoma?",
      options: [
        "Classic Hodgkin: giant binucleated 'owl-eye' Reed-Sternberg cells (CD15+, CD30+, CD45−) | Burkitt: aggressive EBV-associated B-cell neoplasm with t(8;14) MYC translocation, deeply basophilic vacuolated cells, and 'starry-sky' macrophage pattern",
        "Classic Hodgkin: t(14;18) BCL2 translocation with CD5+/CD23+ smudge cells | Burkitt: binucleated Reed-Sternberg cells expressing CD15+ and CD30+",
        "Classic Hodgkin: t(9;22) BCR::ABL1 with myelocyte bulge | Burkitt: t(15;17) PML::RARA with Auer-rod faggot cells",
        "Classic Hodgkin: CD38+/CD138+ plasma cells with lytic bone lesions | Burkitt: MYD88 L265P with pentameric IgM hyperviscosity",
      ],
      correctIndex: 0,
      analogyRationale:
        "Clean lymphoma pairing! Classic Hodgkin Lymphoma is defined by giant binucleated 'owl-eye' Reed-Sternberg cells immunophenotypically CD15+ and CD30+ (typically CD45−/CD20−). Burkitt Lymphoma is an ultra-rapid mature B-cell Non-Hodgkin lymphoma strongly associated with EBV and driven by t(8;14) MYC::IGH overexpression—producing deeply basophilic vacuolated lymphoid cells (legacy FAB L3) and a 'starry-sky' pattern of macrophages engulfing apoptotic debris!",
      distractorNotes: [
        "t(14;18) BCL2 defines Follicular Lymphoma (not Hodgkin), CD5+/CD23+ smudge cells define CLL, and Reed-Sternberg cells belong to Classic Hodgkin—not Burkitt!",
        "t(9;22) BCR::ABL1 defines CML, and t(15;17) PML::RARA defines Acute Promyelocytic Leukemia (APL).",
        "CD38+/CD138+ lytic bone lesions define Multiple Myeloma, and MYD88 L265P with IgM hyperviscosity defines Waldenström Macroglobulinemia.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, PT-10); ML 7111 Lymphomas (Neoplasms of the Lymphoid System); WHO 5th Ed. (2022) Lymphoid Neoplasms.",
    },
    {
      id: "hm6-q14",
      discipline: "hematology",
      moduleId: "hm-6",
      dacumDomain: "PT",
      dacumCode: "PT-5",
      difficulty: "case",
      stem: "A 67-year-old patient with severe lower back pain has Canadian SI results showing Hb = 86 g/L (normocytic), Serum Calcium = 3.08 mmol/L, Serum Creatinine = 224 µmol/L, ESR = 114 mm/hr, 4+ Rouleaux on a bluish-background peripheral smear, and a tall narrow gamma M-spike (IgG kappa = 48 g/L) on SPEP/IFE with 34% CD38+/CD138+ marrow plasma cells. A routine urine reagent dipstick reads NEGATIVE for protein, yet urine immunofixation detects abundant monoclonal kappa free light chains (Bence Jones protein). Why did the routine urine dipstick read negative?",
      options: [
        "Hypercalcemia above 3.00 mmol/L chemically bleaches the urine dipstick protein pad",
        "Routine urine protein dipstick pads detect ALBUMIN selectively and are insensitive to monoclonal immunoglobulin free light chains (Bence Jones proteins), which require UPEP/IFE and Serum Free Light Chain (κ/λ) assays",
        "Bence Jones proteins are intact pentameric IgM molecules too large to filter through the glomerulus",
        "Rouleaux stacks trap all urine light chains inside RBC membranes before renal excretion",
      ],
      correctIndex: 1,
      analogyRationale:
        "Classic Canadian Hematology + Chemistry crossover trap! This patient checks every Multiple Myeloma CRAB box (Calcium 3.08 mmol/L, Renal Creatinine 224 µmol/L, Anemia Hb 86 g/L, Bone pain/lytic lesions) with 4+ Rouleaux, IgG kappa M-spike, and ≥10% CD38+/CD138+ plasma cells! Routine urine dipstick protein pads (tetrabromophenol blue error-of-indicators) bind ALBUMIN selectively and miss free kappa/lambda light chains (Bence Jones proteins)—which is why Canadian labs use Serum Free Light Chain κ/λ ratios plus SPEP/UPEP and Immunofixation Electrophoresis (IFE)!",
      distractorNotes: [
        "Hypercalcemia does not bleach urine protein dipstick pads; false-negative dipsticks in myeloma happen specifically because the pad reacts poorly with globulins/light chains compared to albumin.",
        "Bence Jones proteins are SMALL monomeric/dimeric free kappa or lambda light chains (~22–44 kDa) that pass easily through the glomerulus and cause renal cast nephropathy—not giant IgM pentamers!",
        "Rouleaux occurs in blood smears due to high plasma immunoglobulin canceling RBC zeta potential; it has nothing to do with trapping urinary light chains.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-5, EI-1, EI-5); Bishop Clinical Chemistry & Rodak's Hematology (Multiple Myeloma CRAB & Bence Jones Dipstick Limitation).",
    },
    {
      id: "hm6-q15",
      discipline: "hematology",
      moduleId: "hm-6",
      dacumDomain: "RC",
      dacumCode: "RC-5",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "In 2026 Canadian laboratories, MYD88 L265P molecular testing (>90% positive) alongside IgM SPEP/IFE confirms Waldenström Macroglobulinemia and separates it cleanly from IgM MGUS and Multiple Myeloma.",
      stem: "A 72-year-old man presents with blurred vision, recurrent epistaxis, headaches, lymphadenopathy, and mild splenomegaly. Lab results reveal Hb = 95 g/L, 4+ Rouleaux, normal Serum Calcium (2.34 mmol/L), normal Creatinine (86 µmol/L), and NO lytic bone lesions on skeletal survey. SPEP/IFE demonstrates a large monoclonal IgM kappa spike (44 g/L), serum viscosity is markedly elevated, and bone marrow aspirate shows lymphoplasmacytoid cells positive for the MYD88 L265P mutation. What is the diagnosis and primary acute clinical complication?",
      options: [
        "Monoclonal Gammopathy of Undetermined Significance (MGUS); no clinical complications occur with M-protein of 44 g/L and symptomatic visual blurring",
        "IgA Multiple Myeloma; primary complication is osteolytic vertebral collapse and hypercalcemia",
        "Waldenström Macroglobulinemia (Lymphoplasmacytic Lymphoma); primary acute complication is Hyperviscosity Syndrome driven by giant pentameric IgM",
        "Hairy Cell Leukemia; primary complication is catastrophic DIC requiring immediate ATRA",
      ],
      correctIndex: 2,
      analogyRationale:
        "Compare the two Rogue Antibody Printing Presses! Monoclonal pentameric IgM (44 g/L) + MYD88 L265P mutation (>90% sensitive) + lymphoplasmacytoid marrow infiltrate + lymphadenopathy/splenomegaly + blurred vision/epistaxis/headaches + NO lytic bone lesions and normal calcium = textbook Waldenström Macroglobulinemia causing Hyperviscosity Syndrome (giant ~900 kDa IgM pentamers thicken plasma into syrup, often requiring urgent plasmapheresis)! Contrast Multiple Myeloma (IgG/IgA + CRAB lytic bone lesions + hypercalcemia) and benign MGUS (M-protein <30 g/L, <10% marrow cells, asymptomatic, NO hyperviscosity or CRAB)!",
      distractorNotes: [
        "MGUS requires M-protein <30 g/L, <10% clonal marrow cells, and complete ABSENCE of symptomatic end-organ damage or hyperviscosity—this patient has 44 g/L IgM and active hyperviscosity symptoms!",
        "IgA Multiple Myeloma produces an IgA M-spike with Flame cells and CRAB osteolytic bone lesions/hypercalcemia—not a MYD88 L265P IgM spike without bone lesions!",
        "Hairy Cell Leukemia is driven by BRAF V600E (not MYD88 L265P IgM), and DIC treated with ATRA belongs to APL t(15;17).",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (RC-5, EI-1, EI-5); WHO 5th Ed. (2022) Lymphoplasmacytic Lymphoma / Waldenström Macroglobulinemia (MYD88 L265P).",
    },
  ],
  sources: [
    "CAMLPR Hematology Field-of-Practice DACUM Competency Profile (Feb 2025): EI-1–5, PT-3–5, PT-7–10, RC-1–3, RC-5, RC-7",
    "WHO Classification of Haematolymphoid Tumours, 5th Edition (2022) & International Consensus Classification (ICC 2022): Genetics-First AML/APL, MDS, MPNs (CML, PV, ET, PMF), Lymphomas & Plasma Cell Neoplasms",
    "ML 7111 Clinical Hematology Topic Checklist (Myeloproliferative Disorders, Acute Leukemias, Cytochemical Stains, Flow Cytometry CD Markers, Molecular Diagnostics & Lymphoid Neoplasms)",
    "Rodak's Hematology: Clinical Principles and Applications; Polansky Quick Review Cards; Harr & Elsevier MLS Review (Converted to 2026 Canadian SI Units & Modern Molecular/Flow Workflows)",
    "2026 Canadian Clinical Hematology Standards: STAT APL DIC/ATRA Escalation, 22% Bovine Albumin CLL Smudge-Cell Prep, RT-qPCR BCR::ABL1 IS Monitoring, JAK2/CALR/MPL & BRAF V600E Panels, SPEP/IFE + Serum Free Light Chain (κ/λ) & MYD88 L265P",
  ],
};
