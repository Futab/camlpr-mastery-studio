import type { StudyModule } from "@/types/portal";

export const HM2_MODULE: StudyModule = {
  id: "hm-2",
  code: "HM-2",
  discipline: "hematology",
  order: 2,
  title: "Peripheral Smear Morphology, Stains & Automated Analyzer Histograms",
  subtitle:
    "Wedge smear physics, Wright-Giemsa pH troubleshooting, RBC shapes and inclusions, supravital/cytochemical stains, and reading WBC/RBC/PLT impedance histograms and optical scattergrams.",
  status: "ready",
  releasePhase: 2,
  estimatedMinutes: 95,
  dacumDomains: ["PT", "EI", "QA", "ER"],
  dacumSummary:
    "Covers CAMLPR Hematology DACUM Preparation & Testing (PT-3, PT-4, PT-5, PT-7, PT-9, PT-10, PT-12: wedge smear prep, Wright-Giemsa/supravital/cytochemical staining, Kohler illumination microscopy, method limitations), Evaluation & Interpretation (EI-1 to EI-5: poikilocytosis, RBC inclusions, artifact vs. pathology, digital image review, automated histogram/scattergram flag resolution), Quality Assurance (QA-10: slide stain QC controls & pH troubleshooting), and Equipment & Resources (ER-1 to ER-3: analyzer maintenance/carryover checks & CellaVision digital image capture).",
  audioUrl: "/audio/hm-2.mp3",
  audioDurationSec: 1380,
  podcastChapters: [
    {
      index: 0,
      title: "Wedge Smear Physics & Wright-Giemsa pH Balance",
      startSec: 0,
      analogyId: "hm2-a1",
      treeId: "hm2-tree-1",
      summary:
        "Paintbrush and watercolour canvas physics for wedge smear angles (polycythemia vs. anemia), optimal monolayer zone, Romanowsky pH 6.4–6.8 troubleshooting, water artifacts, and QA-10 slide controls.",
    },
    {
      index: 1,
      title: "RBC Poikilocytosis — Factory Defects & the Shape Sorter",
      startSec: 260,
      analogyId: "hm2-a1",
      summary:
        "Rouleaux vs. autoagglutination, schistocytes (and PLT interference), spherocytes, target cells (HALT), dacrocytes, echinocytes vs. acanthocytes, sickle/bite cells, and polychromasia.",
    },
    {
      index: 2,
      title: "RBC Inclusions, Supravital Stains & 2026 Cytochemistry",
      startSec: 560,
      analogyId: "hm2-a2",
      summary:
        "DNA/RNA/Iron/Denatured-Hb inclusion lineup (Howell-Jolly, basophilic stippling, Pappenheimer, invisible Heinz bodies, Cabot rings), supravital NMB/BCB, cytochemical stains (MPO/SBB/NSE/LAP/TRAP/PAS/Prussian Blue), and 2026 flow cytometry + CellaVision.",
    },
    {
      index: 3,
      title: "Impedance Histograms, Optical Scattergrams & Flag Resolution",
      startSec: 860,
      analogyId: "hm2-a3",
      treeId: "hm2-tree-2",
      summary:
        "Highway Tollbooth Size-Scanner histograms (bimodal RBC curves, 20 fL PLT-RBC overlap with giant PLTs vs. schistocytes, 35 fL WBC left-shoulder peak), Laser Prism 5-part scattergrams, and analyzer carryover QA.",
    },
    {
      index: 4,
      title: "Canadian CAMLPR 5-Question Rapid-Fire Oral Drill",
      startSec: 1140,
      analogyId: "hm2-a3",
      summary:
        "Five fast-paced CAMLPR bench drills with Dr. Maya and Sam covering wedge angles, Wright-Giemsa pH errors, RBC inclusions, cytochemistry vs. 2026 flow, and automated histogram flags.",
    },
  ],
  podcastTranscript: [
    // === CHAPTER 0: Wedge Smear Physics & Wright-Giemsa pH Balance ===
    {
      id: "hm2-t1",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Welcome back to CAMLPR Mastery Studio! I am Dr. Maya, sitting across the microscope bench from Sam, and today we are mastering Hematology Module Two: Peripheral Smear Morphology, Stains, and Automated Analyzer Histograms. We will make textbook smears, rescue every Wright-Giemsa stain error, sort red cell shapes and inclusions, and decode analyzer curves like a Canadian senior technologist.",
    },
    {
      id: "hm2-t2",
      speaker: "Sam",
      chapterIndex: 0,
      text: "I really need this module, Dr. Maya! Wedge smears used to come out wavy or too thick for me on night shift, and on written exams I constantly flip whether an acidic buffer makes a slide too pink or too blue.",
    },
    {
      id: "hm2-t3",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Lock in one everyday picture: the Paintbrush and Watercolour Canvas! Your spreader glass slide is a flat paintbrush, the blood drop is paint, and your clean grease-free glass slide is the canvas. First, make smears from fresh EDTA blood within two to four hours of collection, because sitting overnight causes spiky storage crenation and vacuolated white cells.",
    },
    {
      id: "hm2-t4",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Fresh EDTA within two to four hours on a clean grease-free slide! Now how do I adjust the paintbrush angle for normal blood versus thick polycythemic blood or thin watery anemic blood?",
    },
    {
      id: "hm2-t5",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "For normal blood, place a tiny two-to-three-millimeter drop near the frosted end, hold your spreader at thirty to forty degrees, let blood spread along the edge, and glide forward in one smooth motion. Now picture thick syrupy paint: that is polycythemia with hematocrit above zero point five five liters per liter! Push thick paint steeply and you get an unreadable mudpile, so LOWER your angle to twenty or twenty-five degrees with a smaller drop to stretch it thin!",
    },
    {
      id: "hm2-t6",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Low angle for thick polycythemic blood, high angle for thin anemic blood! So if a severely anemic patient has a hematocrit of zero point two zero liters per liter, I RAISE my spreader angle steeper to forty-five or fifty degrees with a slightly larger drop so red cells stay concentrated enough to form a readable monolayer!",
    },
    {
      id: "hm2-t7",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Spot on! Know the mechanical canvas flaws too: jerky hesitation paints horizontal ridges and waves, oily dirty slides leave bare round holes, and a chipped spreader drags streaky tails at the feathered edge. A textbook wedge covers two-thirds to three-quarters of the slide with a smooth bullet feathered edge and a rainbow sheen. Dry it rapidly with gentle air movement, and NEVER blow your breath on a wet slide!",
    },
    {
      id: "hm2-t8",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Wait, what happens if moisture hits a wet smear from blowing on it, humid room air, or water contaminating the methanol fixative?",
    },
    {
      id: "hm2-t9",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Classic water artifacts! Because Wright-Giemsa uses absolute anhydrous methanol as both its dye solvent and cell fixative, any moisture from your breath, humid room air, or an uncapped methanol bottle causes shiny, refractile, punched-out moth-eaten holes or fake stomatocyte slits inside red cells. Always keep methanol tightly capped and air-dry smears promptly! Then scan at ten-times power for overall stain quality and feathered-edge platelet clumps before dropping oil into the monolayer counting zone just behind the feathered edge, where red cells sit evenly spaced with one-third central pallor. You can even double-check platelets right there in the monolayer: normal smears show roughly eight to twenty platelets per one-hundred-times oil field, which multiplies by fifteen to twenty times ten to the nine per liter per lab SOP! Never grade red cells in the thick body, which fakes rouleaux, or out at the feathered tip, where flattened red cells fake spherocytes!",
    },
    {
      id: "hm2-t10",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Read in the monolayer, never the feathered tip! Now give me the unbreakable rule for Wright-Giemsa Romanowsky buffer pH six point four to six point eight!",
    },
    {
      id: "hm2-t11",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Wright-Giemsa balances acidic pink Eosin for red cell hemoglobin against basic blue Methylene Blue and Azure B for acidic white cell nuclei and RNA. Memorize four words: ACIDIC PINK, ALKALINE BLUE! If buffer drifts too acidic below pH six point four, or if you over-wash or under-stain, acidic Eosin wins: red cells glow bright red-pink and white cell nuclei look washed-out and pale! Watch out for an old student recall note that accidentally flipped pale nuclei to alkaline: real chemistry is ALWAYS acidic equals too pink with pale nuclei!",
    },
    {
      id: "hm2-t12",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Acidic pink with pale nuclei, alkaline blue with muddy gray red cells! So an intensely dark blue smear means buffer drifted too ALKALINE above pH six point eight, or stain time was too long, or rinsing was too short, OR a single slide was spread way too thick from a giant blood drop, OR the patient has high myeloma proteins! And unfiltered evaporating stain drops dark granular precipitate across the background, which is why Quality Assurance ten requires inspecting our staining control slide first every shift for salmon-pink red cells, crisp purple nuclei, lilac neutrophil granules, bright orange-red eosinophil granules, and dark blue-black basophil granules before reading any patients!",
    },

    // === CHAPTER 1: RBC Poikilocytosis — Factory Defects & the Shape Sorter ===
    {
      id: "hm2-t13",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "You nailed Chapter Zero! Now slide into the monolayer for Chapter One: RBC Poikilocytosis, framed as Factory Quality-Control Defects and a Shape Sorter. Before grading individual shapes, check how red cells arrange themselves. Neat face-to-face stacks of Canadian coins are Rouleaux, driven by elevated plasma proteins in multiple myeloma or inflammation, and adding isotonic saline to a wet prep disperses those stacks right apart!",
    },
    {
      id: "hm2-t14",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Whereas chaotic three-dimensional clumps of grapes that refuse to break up in room-temperature saline are Autoagglutination from cold I g M antibodies, which melts apart at thirty seven degrees Celsius!",
    },
    {
      id: "hm2-t15",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Exact! Now start the Shape Sorter with our highest-urgency cell: Schistocytes, or helmet cells and fragmented red cells. Picture soft delivery trucks hurtling through fibrin razor wire strung across tiny capillaries, or slamming into a prosthetic heart valve! The razor wire slices them into jagged triangles and shards, screaming Microangiopathic Hemolytic Anemia: D I C, T T P, H U S, severe burns, or mechanical valves. Bonus Canadian recall trap: tiny sliced schistocytes sneak under twenty femtoliters and falsely elevate automated impedance platelet counts!",
    },
    {
      id: "hm2-t16",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Fibrin razor wire equals schistocytes, and tiny shards fool the impedance platelet counter! Next slot in our Shape Sorter: Spherocytes!",
    },
    {
      id: "hm2-t17",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Imagine a driver losing patches of coat fabric until the jacket pulls tight into a dense round ball with zero central pallor! Spherocytes lose membrane surface-area-to-volume ratio either from an inherited cytoskeleton defect in Hereditary Spherocytosis, where osmotic fragility rises and lysis starts early at zero point six five percent saline, OR from splenic macrophage nibbling in Warm Autoimmune Hemolytic Anemia! They are the true cause of an MCHC above three hundred sixty-five grams per liter, and never call them in the feathered edge!",
    },
    {
      id: "hm2-t18",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Lost coat fabric equals tight round spherocytes! Now give me the opposite shape, where a red cell wears TOO MUCH extra membrane!",
    },
    {
      id: "hm2-t19",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Target cells, or codocytes! Picture a floppy extra superhero cape folding into a bullseye in the center! Memorize H A L T for target cells: H for Hemoglobinopathies like hemoglobin C, S, and E; A for Asplenia after splenectomy; L for Liver disease loading excess cholesterol onto the coat; and T for Thalassemia, plus severe iron deficiency anemia!",
    },
    {
      id: "hm2-t20",
      speaker: "Sam",
      chapterIndex: 1,
      text: "H A L T for floppy-cape target cells! What about Dacrocytes, those stretched-out teardrop cells?",
    },
    {
      id: "hm2-t21",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Picture a red cell squeezing out through a scarred, fibrotic bone marrow doorway and getting its tail stretched into a teardrop! Dacrocytes are the signature clue for Primary Myelofibrosis and marrow infiltration, often travelling alongside nucleated red blood cells and immature granulocytes in a leukoerythroblastic smear, and also seen in severe thalassemia or megaloblastic anemia.",
    },
    {
      id: "hm2-t22",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Now separate the spiky twins that trap everyone on exams: Echinocytes versus Acanthocytes! How do I distinguish them instantly?",
    },
    {
      id: "hm2-t23",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Think neat sea urchin versus wicked medieval spurs! Echinocytes, or burr cells, have ten to thirty short, blunt, EVENLY spaced bumps like a scalloped cookie. Most often they are a bench storage artifact from aged EDTA, excess EDTA short draws, or slow drying, though true in-vivo burr cells appear in uremia and pyruvate kinase deficiency. Acanthocytes, or spur cells, are NEVER simple storage artifacts! They have just three to twelve long, thorny, UNEVENLY spaced spikes of varying lengths pointing to severe alcoholic liver cirrhosis or abetalipoproteinemia!",
    },
    {
      id: "hm2-t24",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Even scallops equal storage artifact or uremia; uneven wicked spurs equal severe liver disease or abetalipoproteinemia! Let me lock in the rest of the shape sorter too: crescent sickle cells mean polymerized hemoglobin S; slit-like fish-mouth stomatocytes appear in liver disease, alcoholism, Rh-null disease, or drying artifacts; elongated cigar elliptocytes appear in Hereditary Elliptocytosis while thin pencil cells point to iron deficiency and plump macro-ovalocytes signal B12 or folate deficiency; bite cells happen when splenic macrophages yank precipitated Heinz bodies out of red cells in G six P D deficiency; and bluish-gray larger red cells are polychromasia, proving young marrow reticulocytes are arriving!",
    },

    // === CHAPTER 2: RBC Inclusions, Supravital Stains & 2026 Cytochemistry ===
    {
      id: "hm2-t25",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Bite cells lead straight into Chapter Two: our four-ingredient RBC Inclusion Lineup and Special Stains! Examiners love testing exact inclusion composition and stains, so memorize four ingredients: DNA, RNA, Iron, and Denatured Hemoglobin!",
    },
    {
      id: "hm2-t26",
      speaker: "Sam",
      chapterIndex: 2,
      text: "DNA, RNA, Iron, and Denatured Hemoglobin! Start with ingredient one, nuclear DNA!",
    },
    {
      id: "hm2-t27",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Howell-Jolly bodies! One single, crisp, dark purple nuclear DNA dot near the red cell rim on routine Wright-Giemsa. Because a healthy spleen pits nuclear remnants out, Howell-Jolly bodies immediately tell you post-splenectomy, functional asplenia like sickle cell autoinfarction, or severe megaloblastic anemia.",
    },
    {
      id: "hm2-t28",
      speaker: "Sam",
      chapterIndex: 2,
      text: "One purple DNA dot equals Howell-Jolly! Next, ingredient two, RNA, and ingredient three, Iron!",
    },
    {
      id: "hm2-t29",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "RNA is Basophilic Stippling: blue-purple precipitated ribosomal RNA pepper sprinkled evenly across the cell on Wright-Giemsa. COARSE basophilic stippling is the iconic board clue for lead poisoning, where lead blocks RNA breakdown and heme synthesis, plus thalassemia! Ingredient three is Iron: Pappenheimer bodies, tiny faint peripheral iron clusters on Wright-Giemsa that you PROVE with a Prussian Blue, or Perls stain! Prussian Blue lights up non-heme iron bright turquoise blue in peripheral siderocytes and bone marrow ringed sideroblasts in sideroblastic anemia and myelodysplastic syndrome!",
    },
    {
      id: "hm2-t30",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Coarse RNA stippling for lead poisoning, Prussian Blue turquoise iron for Pappenheimer bodies! Now ingredient four, Denatured Hemoglobin: Heinz bodies! Remind me of that famous Canadian recall trap!",
    },
    {
      id: "hm2-t31",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Heinz bodies are denatured, precipitated hemoglobin pearls stuck to the inner red cell membrane, and they are COMPLETELY INVISIBLE on routine methanol-fixed Wright-Giemsa smears! To visualize Heinz bodies, you MUST use a supravital stain on living, unfixed cells, like New Methylene Blue, Brilliant Cresyl Blue, or Crystal Violet! They shine in G six P D deficiency during oxidative stress and unstable hemoglobins, and when splenic macrophages yank them out, they leave bite cells behind!",
    },
    {
      id: "hm2-t32",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Invisible on Wright-Giemsa, revealed only by supravital stains! What else do supravital stains highlight, and what about Cabot rings?",
    },
    {
      id: "hm2-t33",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Supravital New Methylene Blue precipitates living reticulocyte RNA into dark-blue net filaments, where at least two blue granules or strands count as a reticulocyte! Brilliant Cresyl Blue incubated at thirty seven degrees Celsius reveals dimpled golf-ball inclusions of hemoglobin H in alpha-thalassemia. Meanwhile, Cabot rings are thin reddish-violet figure-eight mitotic spindle remnants on Wright-Giemsa in severe megaloblastic anemia or myelodysplastic syndrome.",
    },
    {
      id: "hm2-t34",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Quick question before we jump into white-cell stains: how do we confirm a bone marrow ringed sideroblast with Prussian Blue, and does malaria Giemsa staining use a slightly different buffer pH?",
    },
    {
      id: "hm2-t35",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Sharp Canadian bench details! On a bone marrow Prussian Blue smear, a ringed sideroblast shows five or more turquoise iron granules encircling at least one-third of the erythroblast nucleus, classic for myelodysplastic syndrome and sideroblastic anemia. And for suspected malaria under DACUM PT-4, we use a slightly more alkaline Giemsa buffer at pH seven point two on thick and thin smears so delicate ring trophozoites and Schuffner stippling pop crisply! Now let us walk through classic white-cell cytochemistry: M P O, Sudan Black B, Non-Specific Esterase, P A S, L A P, and T R A P!",
    },
    {
      id: "hm2-t36",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Yes! Give me the exact one-line rule for each of those six classic stains, plus the Twenty Twenty-Six Canada Update so I know what Canadian hospital labs actually run today!",
    },
    {
      id: "hm2-t37",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Master the classic six first: Myeloperoxidase, or M P O, and Sudan Black B stain primary myeloid granules and Auer rods strongly positive in Acute Myeloid Leukemia while Acute Lymphoblastic Leukemia stays negative, with Sudan Black B staying more stable on older slides and promyelocytes standing apart from blasts by their rich azurophilic granules. Non-Specific Esterase lights up monocytes and monoblasts and is inhibited by sodium fluoride, classically separating monocytes from myeloblasts! P A S stains glycogen blocks magenta in lymphoblasts and erythroleukemia. L A P scores HIGH in a reactive leukemoid reaction versus LOW in C M L. And T R A P marks Hairy Cell Leukemia!",
    },
    {
      id: "hm2-t38",
      speaker: "Sam",
      chapterIndex: 2,
      text: "And our Twenty Twenty-Six Canada Update: modern Canadian hospital labs have largely replaced manual L A P, N S E, P A S, and T R A P stains with multiparameter flow cytometry immunophenotyping like CD13, CD33, and cytoplasmic M P O for myeloid blasts, CD14 and CD64 for monocytes, CD19 and CD20 for B cells, plus molecular B C R A B L one testing for C M L, while digital scanners like CellaVision automate smear differentials and remote hematopathologist review! Still, Prussian Blue, supravital stains, and M P O or Sudan Black B remain high-yield exam foundations!",
    },

    // === CHAPTER 3: Impedance Histograms, Optical Scattergrams & Flag Resolution ===
    {
      id: "hm2-t39",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Spot on! Now let us decode Chapter Three: Automated Hematology Analyzer Histograms and Optical Scattergrams. Picture two tools: a Highway Tollbooth Size-Scanner for Coulter electrical impedance histograms, and a Laser Prism for five-part optical scattergrams! On an impedance histogram, horizontal X is cell volume in femtoliters and vertical Y is cell frequency.",
    },
    {
      id: "hm2-t40",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Start with the Red Cell Histogram! Normally it forms one smooth bell curve centered on the M C V between eighty and one hundred femtoliters, and its width matches R D W. What does a two-humped BIMODAL curve tell me?",
    },
    {
      id: "hm2-t41",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "A two-humped camel RBC histogram proves TWO distinct red cell fleets are sharing the highway! Think of a microcytic iron-deficiency patient who just received a normocytic red cell transfusion, OR an iron or B12 deficiency patient responding to therapy with fresh normal-sized cells, OR dimorphic sideroblastic anemia! Always check transfusion and medication history in the LIS when you see a sudden bimodal shift so you never miss a Wrong Blood in Tube error! Meanwhile, shifting a single bell left means microcytosis, shifting right means macrocytosis, and extra doublet humps on the right tail scream cold agglutinins!",
    },
    {
      id: "hm2-t42",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Bimodal camel equals recent transfusion or responding iron therapy, and always verify delta-check history! Now jump down to the Platelet Histogram from two to twenty femtoliters. Why do alarms fire when the right tail fails to drop back to baseline at twenty femtoliters?",
    },
    {
      id: "hm2-t43",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Twenty femtoliters is the border fence between Platelets and Red Cells! When that right tail hangs above baseline, giving a Platelet-RBC Overlap flag, two opposite traffic violators can crash the fence!",
    },
    {
      id: "hm2-t44",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Let me trace both directions! GIANT platelets or platelet clumps spill RIGHT past twenty femtoliters into the red cell zone, causing a falsely LOW impedance platelet count! Conversely, extreme microcytic red cells or razor-sliced SCHISTOCYTES spill LEFT below twenty femtoliters into the platelet lane, causing a falsely HIGH impedance platelet count!",
    },
    {
      id: "hm2-t45",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Gold-medal answer! Always inspect a peripheral smear when the platelet right tail stays elevated, then switch to the analyzer's Optical or Fluorescent Platelet channel, which dyes platelet RNA so laser scatter cleanly separates giant platelets from hemoglobin schistocytes, or verify with a manual smear estimate! Now check the three-part White Cell Impedance Histogram from thirty-five to four hundred fifty femtoliters!",
    },
    {
      id: "hm2-t46",
      speaker: "Sam",
      chapterIndex: 3,
      text: "After lysing red cells, small lymphocytes sit from thirty-five to ninety femtoliters, monocytes and mid-cells sit from ninety to one hundred sixty, and big neutrophils fill one hundred sixty to four hundred fifty! What creates that sharp left-shoulder spike right at thirty-five femtoliters?",
    },
    {
      id: "hm2-t47",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Lysis stowaways crowding the thirty-five-femtoliter door! Memorize the classic trio: first, nucleated red blood cells whose surviving nuclei falsely raise the white count; second, giant or clumped platelets mimicking small lymphocytes; and third, lyse-resistant red blood cells like sickle cells, target cells, or newborn red cells! Check the smear right away to verify auto-corrected fluorescent counts or apply manual nucleated red cell correction, redraw citrate times one point one for EDTA clumps, or use extended optical lysis!",
    },
    {
      id: "hm2-t48",
      speaker: "Sam",
      chapterIndex: 3,
      text: "And our Laser Prism five-part optical scattergrams solve single-channel blind spots! Beckman Coulter uses Volume, Conductivity, and Scatter, Sysmex uses fluorescence flow cytometry, and Siemens Advia pairs optical scatter with peroxidase staining!",
    },
    {
      id: "hm2-t49",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Yes! Forward Scatter measures cell size, where monocytes cast the biggest normal shadow; Side Scatter measures internal granules, pushing eosinophils and neutrophils far right; and Side Fluorescence tracks DNA and RNA content, lifting immature blasts, immature granulocytes, and reactive lymphocytes high up the vertical glow axis while dedicated fluorescent channels auto-separate basophils and nucleated red blood cells! On peroxidase scattergrams, large M P O-negative cells like reactive lymphocytes or lymphoblasts land in the Large Unstained Cells zone and trigger immediate smear review!",
    },
    {
      id: "hm2-t50",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Plus three crisp operational habits from DACUM Equipment and Microscopy: always align Kohler illumination by centering the condenser and field diaphragm before hunting fine inclusions, make clean uniform monolayers so CellaVision classifies cells accurately, and after running a bloody pleural fluid on a routine hematology analyzer, run the required rinse and background check per SOP to prevent cell carryover!",
    },

    // === CHAPTER 4: Canadian CAMLPR 5-Question Rapid-Fire Oral Drill ===
    {
      id: "hm2-t51",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "You are sharp as a tack, Sam! Let us lock everything down with our five-question Canadian CAMLPR rapid-fire oral drill. Question one: how do you adjust your wedge smear angle for a polycythemia patient with hematocrit zero point six four liters per liter, and if your Wright-Giemsa QC slide turns excessively pink with pale white cell nuclei, what pH error occurred?",
    },
    {
      id: "hm2-t52",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Thick polycythemic blood needs a LOWER spreader angle around twenty to twenty-five degrees and a smaller drop! And excessively pink red cells with pale nuclei scream ACIDIC PINK: buffer pH drifted too acidic below six point four, or the slide was over-washed or under-stained!",
    },
    {
      id: "hm2-t53",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "One for one! Question two: a fresh smear from an alcoholic cirrhosis patient shows red cells with five to eight uneven, thorny spikes of varying lengths. Echinocytes or acanthocytes? And bonus: which jagged red cell shape sliced by fibrin razor wire in D I C falsely elevates an impedance platelet count?",
    },
    {
      id: "hm2-t54",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Uneven thorny spikes in severe liver disease are ACANTHOCYTES, or spur cells, whereas evenly scalloped echinocytes are typically storage artifacts or uremia! And razor-sliced SCHISTOCYTES cross below twenty femtoliters and falsely elevate the impedance platelet count!",
    },
    {
      id: "hm2-t55",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Two for two! Question three: which classic red cell inclusion is completely INVISIBLE on routine Wright-Giemsa stain, what is it made of, and what stain reveals it? Plus, what stain confirms iron-containing Pappenheimer bodies?",
    },
    {
      id: "hm2-t56",
      speaker: "Sam",
      chapterIndex: 4,
      text: "HEINZ BODIES! They are denatured, precipitated hemoglobin, invisible on routine Wright-Giemsa, and require a supravital stain like New Methylene Blue or Brilliant Cresyl Blue, classically in G six P D deficiency! And Pappenheimer iron bodies are confirmed bright turquoise blue with Prussian Blue, or Perls stain!",
    },
    {
      id: "hm2-t57",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Three for three! Question four: classically, which cytochemical stain differentiates monocytes from myeloblasts, how does L A P separate a leukemoid reaction from C M L, and what modern Twenty Twenty-Six Canadian tools largely replace those manual trays?",
    },
    {
      id: "hm2-t58",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Non-Specific Esterase, inhibited by sodium fluoride, differentiates monocytes from myeloblasts! L A P scores HIGH in a leukemoid reaction and LOW in C M L! In Twenty Twenty-Six Canada, multiparameter flow cytometry immunophenotyping and molecular B C R A B L one testing largely replace manual L A P and esterase stains, alongside CellaVision digital scanners!",
    },
    {
      id: "hm2-t59",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Four for four! Final question, number five: your analyzer prints a two-humped bimodal red cell histogram, and another sample flags a sharp left-shoulder peak at thirty-five femtoliters on the white cell curve. Give me the top causes for both!",
    },
    {
      id: "hm2-t60",
      speaker: "Sam",
      chapterIndex: 4,
      text: "A bimodal double-peaked red cell curve means two distinct red cell populations, classically after a recent transfusion or responding iron therapy! And a white cell left-shoulder spike at thirty-five femtoliters means lysis survivors: nucleated red blood cells, giant or clumped platelets, or lyse-resistant red blood cells, so I inspect the peripheral smear immediately! Five for five, Dr. Maya! Let us tackle the interactive decision trees and Canadian SI quiz now!",
    },
  ],
  analogies: [
    {
      id: "hm2-a1",
      title: "The Paintbrush & Watercolour Canvas (Wedge Smears, Wright-Giemsa pH & Shape Sorter)",
      metaphorTitle: "Low Angle for Thick Paint, Acidic-Pink vs. Alkaline-Blue & RBC Quality-Control Shapes",
      everydayParallel:
        "Making a wedge smear is painting on watercolour paper with a flat brush: thick syrupy paint (polycythemia, high Hct) needs a LOWER brush angle (~20°–25°) and smaller drop to spread thin, while watery paint (severe anemia, low Hct) needs a STEEPER angle (~45°–50°) to stay concentrated! Staining with Wright-Giemsa is a pH tug-of-war between acidic pink Eosin and basic blue Methylene Blue: remember 'ACIDIC PINK, ALKALINE BLUE.' Finally, once inside the monolayer counting zone, sort abnormal RBC shapes like factory defects: schistocytes = sliced by fibrin razor wire, spherocytes = lost coat fabric, target cells = floppy extra cape (HALT), dacrocytes = squeezed through a scarred marrow door, echinocytes = uniform storage scallops, acanthocytes = uneven liver spurs!",
      labReality:
        "Prepare wedge smears from fresh K2-EDTA blood within 2–4 hours at a standard 30°–40° angle, covering 2/3–3/4 of a clean slide with a smooth bullet feathered edge; air-dry rapidly (never blow breath on slides, which causes refractile water artifacts along with moist methanol). Evaluate morphology strictly in the monolayer (RBCs barely touching with 1/3 central pallor)—never in the feathered edge (false spherocytes) or thick body (false rouleaux). Romanowsky buffer must stay at pH 6.4–6.8: pH < 6.4 (or over-washing/under-staining) turns smears overly pink with pale WBC nuclei; pH > 6.8 (or thick smears, prolonged stain, poor rinsing, high protein/myeloma) turns smears intensely dark blue with gray-blue RBCs. Key morphology correlations: Rouleaux (coin stacks, disperses with saline) vs. Autoagglutination (3D clumps, melts at 37°C); Schistocytes (MAHA: DIC/TTP/HUS, prosthetic valves; may falsely ↑ impedance PLT); Spherocytes (HS, warm AIHA; ↑ MCHC); Target cells (HALT); Dacrocytes (myelofibrosis); Acanthocytes (severe liver disease, abetalipoproteinemia) vs. Echinocytes (crenation artifact or uremia).",
      svgType: "smear-stains",
      keyTakeaways: [
        "Angle Physics: Thick polycythemic blood (high Hct) → LOWER angle (20°–25°) & smaller drop; Thin anemic blood (low Hct) → STEEPER angle (45°–50°).",
        "Wright-Giemsa pH (Ideal 6.4–6.8): Acidic (< 6.4) or over-washing = TOO PINK + pale WBC nuclei; Alkaline (> 6.8), prolonged stain, thick smear, or high protein = TOO BLUE + muddy gray-blue RBCs.",
        "Moisture in methanol or blowing on slides = refractile punched-out 'moth-eaten' water artifacts; jerky motion = horizontal ridges; dirty slide = round holes.",
        "Echinocytes (10–30 even blunt scallops) = common EDTA storage artifact or uremia; Acanthocytes (3–12 uneven thorny spurs) = true severe liver disease / abetalipoproteinemia.",
        "Schistocytes = fibrin razor-wire fragments (DIC/TTP/HUS/valves); Target cells = HALT (Hemoglobinopathies, Asplenia, Liver, Thalassemia); Dacrocytes = Myelofibrosis.",
      ],
      canadaUpdate2026: {
        title: "2026 Canada Update: CellaVision Digital Morphology Depends on Textbook Smear Prep",
        legacyNote:
          "Older textbooks treat manual microscope differential counting as the sole workflow and rarely address automated digital slide-scanning requirements.",
        modernRule:
          "CAMLPR DACUM EI-4 and ER-3 explicitly mandate competence with digital morphology scanners (e.g., CellaVision) for cell pre-classification and remote hematopathologist referral. Automated stainers and CellaVision demand uniform monolayers, pH-verified QC slides (QA-10), and precipitate-free staining—bad smears directly degrade digital AI accuracy!",
      },
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-3, PT-7, PT-9, PT-10, EI-2, EI-4, QA-10, ER-3); Kanee Verified Recalls (Q55 Schistocytes, Q58 Thick/Dark Smear, Q59 Osmotic Fragility); Rodak's & Elsevier MLS Review.",
    },
    {
      id: "hm2-a2",
      title: "The 4-Ingredient RBC Inclusion Lineup & Special Stain Toolkit",
      metaphorTitle: "DNA, RNA, Iron & Invisible Denatured Hemoglobin — Plus Classic vs. 2026 Cytochemistry",
      everydayParallel:
        "Memorize RBC inclusions like four distinct ingredients spotted inside a delivery truck: Nuclear DNA = Howell-Jolly single purple bowling ball (the spleen forgot to pluck it out); Ribosomal RNA = Basophilic Stippling blue pepper scattered evenly (lead poisoning / thalassemia); Iron = Pappenheimer clumps that prove they are metal under a turquoise Prussian Blue magnet; and Denatured Hemoglobin = Heinz Bodies, the invisible ghost pearls that vanish on routine Wright-Giemsa and ONLY appear when you dip living cells into a Supravital dye bath (New Methylene Blue or Brilliant Cresyl Blue)!",
      labReality:
        "Every RBC inclusion maps to a specific composition, stain, and pathology: Howell-Jolly bodies (nuclear DNA, Wright-Giemsa → post-splenectomy/asplenia, megaloblastic anemia); Basophilic stippling (ribosomal RNA, Wright-Giemsa → coarse in lead poisoning, thalassemia, sideroblastic anemia); Pappenheimer bodies (non-heme iron, faint on Wright-Giemsa, CONFIRMED by Prussian Blue / Perls' stain → sideroblastic anemia, MDS, post-splenectomy); Heinz bodies (denatured Hb, INVISIBLE on Wright-Giemsa, requires Supravital New Methylene Blue / Brilliant Cresyl Blue / Crystal Violet → G6PD deficiency, unstable Hb; splenic removal creates bite cells); Cabot rings (mitotic spindle remnants, red-violet figure-8 on Wright-Giemsa → megaloblastic anemia, MDS). Supravital NMB also stains living reticulocyte RNA filaments, and BCB at 37°C reveals HbH 'golf-ball' inclusions (alpha-thalassemia). Classic leukemic cytochemistry: MPO & SBB (AML+, Auer rods+, ALL−); NSE inhibited by NaF (monocytes/monoblasts+ vs. myeloblasts); PAS (glycogen blocks in ALL/M6); LAP (HIGH in leukemoid reaction vs. LOW in CML); TRAP (Hairy Cell Leukemia).",
      svgType: "rbc-inclusions-histograms",
      keyTakeaways: [
        "Heinz Bodies (denatured Hb) are INVISIBLE on routine Wright-Giemsa (Romanowsky) — MUST use Supravital stain (New Methylene Blue / Brilliant Cresyl Blue)!",
        "DNA = Howell-Jolly (asplenia); RNA = Basophilic Stippling (lead poisoning/thalassemia); Iron = Pappenheimer (confirm with Prussian Blue!); Spindle = Cabot Rings (megaloblastic/MDS).",
        "Supravital stains stain LIVING, unfixed cells: New Methylene Blue (reticulocytes ≥2 blue RNA granules, Heinz bodies) & Brilliant Cresyl Blue (HbH golf-ball inclusions).",
        "Classic Cytochemistry: MPO/SBB = Myeloid (AML+); NSE (NaF-inhibited) = Monocytic; LAP = High Leukemoid vs. Low CML; TRAP = Hairy Cell Leukemia; Prussian Blue = Marrow Iron / Ringed Sideroblasts.",
      ],
      canadaUpdate2026: {
        title: "2026 Canada Update: Flow Cytometry & Molecular Diagnostics Replace Manual Cytochemistry",
        legacyNote:
          "2013–2015 review books (Harr, Polansky, Elsevier) devote entire bench protocols to manual LAP scoring, NSE/CAE esterase pairs, PAS, and TRAP stains.",
        modernRule:
          "In 2026 Canadian hematology labs, multiparameter flow cytometry immunophenotyping (CD13/CD33/cMPO myeloid, CD14/CD64 monocytic, CD19/CD20/CD10 B-ALL, CD3/CD7 T-ALL, CD11c/CD25/CD103/CD123 Hairy Cell) and molecular genetics (BCR::ABL1 PCR replacing LAP for CML; BRAF V600E for HCL) have largely replaced manual cytochemical trays—while Prussian Blue (iron stores/ringed sideroblasts), Supravital stains, and MPO/SBB concepts remain core exam foundations.",
      },
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-3, PT-4, PT-10, EI-1); Kanee Verified Recalls (Q60 NSE Monocyte vs. Myeloblast, Q61 Promyelocyte Azurophilic Granules, Q91 Heinz Body Non-Romanowsky); ML 7111 Stains & Flow Cytometry.",
    },
    {
      id: "hm2-a3",
      title: "The Highway Tollbooth Size-Scanner & Laser Prism (Histograms & Scattergrams)",
      metaphorTitle: "Reading Bimodal Camels, 20 fL Fence-Crashers, 35 fL Stowaways & Fluorescent Glow",
      everydayParallel:
        "Coulter impedance histograms act like a Highway Tollbooth Size-Scanner sorting cells strictly by volume in femtoliters (fL): RBCs make a smooth bell curve (80–100 fL), Platelets cruise a tiny lane (2–20 fL), and lysed WBC nuclei fill three lanes (35–450 fL). A two-humped camel RBC curve means two fleets share the highway (transfusion or responding iron therapy!). When the platelet tail fails to hit baseline at 20 fL, someone crashed the border fence—either GIANT platelets bleeding right (falsely low PLT) or tiny SCHISTOCYTES/microcytes bleeding left (falsely high PLT)! And a left-shoulder spike at 35 fL on the WBC curve means lysis stowaways (nRBCs, clumped/giant PLTs, or lyse-resistant RBCs) crowded the lymphocyte door! Modern 5-part analyzers add a Laser Prism (VCS / Fluorescence Flow) that shines light on cell size, granularity, and glowing nucleic-acid content!",
      labReality:
        "Impedance Histograms plot cell volume (fL, X-axis) vs. relative frequency (Y-axis). RBC curve (36–360 fL window, normal peak 80–100 fL): width correlates with RDW; left shift = microcytosis; right shift = macrocytosis; bimodal double peak = dimorphic populations (recent RBC transfusion, responding IDA/B12 therapy, sideroblastic anemia); right-tail shoulder/doublets = cold agglutinins. PLT curve (2–20 fL): right-tail failure to return to baseline at 20 fL ('PLT-RBC overlap') signals either giant platelets/clumps (falsely ↓ impedance PLT) OR extreme microcytes/schistocytes (falsely ↑ impedance PLT) → verify on smear and re-run on optical/fluorescent PLT-O/PLT-F channel! 3-part WBC histogram (35–450 fL: 35–90 lymphs, 90–160 mids, 160–450 grans): left-shoulder interference at 35 fL (R1 flag) arises from nRBCs, giant/clumped PLTs, or lyse-resistant RBCs (HbS, HbC, target cells, neonates). Optical 5-part scattergrams separate lineages via VCS (Volume/Conductivity/Scatter) or Laser Fluorescence (FSC = size [monocytes highest]; SSC = granularity [eosinophils/neutrophils highest]; SFL = nucleic acid RNA/DNA fluorescence [blasts, immature granulocytes, reactive lymphs glow high!]).",
      svgType: "rbc-inclusions-histograms",
      keyTakeaways: [
        "Bimodal (two-peaked) RBC Histogram = TWO cell populations: recent RBC transfusion, responding IDA/B12 therapy, or dimorphic sideroblastic anemia.",
        "PLT Right-Tail Non-Return at 20 fL = Giant Platelets/Clumps (falsely ↓ impedance PLT) OR Extreme Microcytes/Schistocytes (falsely ↑ impedance PLT) → verify on smear + optical/fluorescent PLT channel!",
        "WBC Left-Shoulder Peak at 35 fL = nRBCs, Giant/Clumped PLTs, or Lyse-Resistant RBCs (HbS/HbC/target/neonate) → check smear before releasing WBC!",
        "Optical 5-Part Scattergrams: FSC = Size (Monocytes max), SSC = Granularity (Eosinophils/Neutrophils max), SFL = RNA/DNA Fluorescence (Blasts/IGs/Reactive Lymphs high).",
        "Equipment QA (ER-1/ER-2): After running a bloody body fluid on a routine hematology analyzer, run a rinse/background check per SOP to prevent carryover!",
      ],
      canadaUpdate2026: {
        title: "2026 Canada Update: Fluorescent WNR/PLT-F Channels Eliminate Most Impedance Blind Spots",
        legacyNote:
          "Legacy 3-part impedance analyzers required manual WBC nRBC corrections and manual phase-contrast platelet counts for almost every flagged histogram.",
        modernRule:
          "Modern 2026 Canadian core-lab analyzers (Sysmex XN, Beckman DxH, Abbott Alinity h) deploy dedicated fluorescent NRBC (WNR) and optical/fluorescent platelet (PLT-O/PLT-F) channels to auto-resolve giant platelets, schistocytes, and nRBCs—yet CAMLPR still demands MLTs read histogram flags, inspect smears, and know when impedance fails!",
      },
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-4, PT-5, EI-3, ER-1, ER-2); ML 7111 Autoanalyzer Principles & Troubleshooting; Kanee Verified Recalls (Q55 Schistocytes/PLT, Q88 Bloody Pleural Fluid Analyzer Rinse).",
    },
  ],
  decisionTrees: [
    {
      id: "hm2-tree-1",
      title: "Peripheral Smear Staining & Wedge Prep Troubleshooting Tree",
      subtitle:
        "Diagnose and fix real Canadian hematology bench smear defects—from acidic-pink or alkaline-blue Wright-Giemsa errors to water artifacts and polycythemic wedge geometry.",
      dacumCodes: ["PT-3", "PT-7", "PT-9", "QA-10"],
      startNodeId: "s1",
      nodes: {
        s1: {
          id: "s1",
          prompt:
            "During morning shift start-up, you inspect your Wright-Giemsa QC control slide and a batch of fresh patient peripheral smears under 10× and 100× oil before releasing any differentials. What is your FIRST quality-assurance action when staining or smear appearance looks abnormal?",
          analogyHint:
            "Never paint over a bad watercolour canvas or read skewed colours—pause patient reporting and categorize the exact visual defect first!",
          options: [
            {
              label:
                "Hold differential reporting and inspect macroscopic wedge quality plus microscopic RBC/WBC stain colour and background artifacts",
              nextId: "s2",
              isBestPractice: true,
              feedback:
                "Exact CAMLPR QA-10 & PT-9 protocol! Holding unreliable slides and systematically categorizing the defect prevents false morphology calls.",
            },
            {
              label:
                "Go ahead and perform patient differentials in the feathered edge and adjust your interpretation mentally for the odd colour",
              nextId: "s_recheck",
              isBestPractice: false,
              feedback:
                "Hold on! Mentally guessing through a poorly stained or poorly spread slide violates QA-10 and risks missing blasts, toxic changes, or basophilic stippling—plus reading in the feathered edge creates fake spherocytes!",
            },
          ],
        },
        s_recheck: {
          id: "s_recheck",
          prompt:
            "Reading differentials off an out-of-control stain or an unreadable feathered edge violates CAMLPR QA-10 and degrades both manual microscopy and CellaVision digital accuracy. Let us hold the batch and pinpoint the exact defect!",
          analogyHint:
            "Separate colour/pH problems (too pink vs. too blue) from drying/fixative artifacts (refractile holes) and mechanical wedge prep flaws (ridges, holes, thick film).",
          options: [
            {
              label:
                "Pause reporting and classify the slide defect under low and high power",
              nextId: "s2",
              isBestPractice: true,
              feedback:
                "Smart recovery! Pinpointing whether the flaw is pH, moisture, or wedge technique gives you an immediate bench fix.",
            },
          ],
        },
        s2: {
          id: "s2",
          prompt:
            "You examine the slides macroscopically and microscopically (with Köhler illumination set). Which pattern matches what you observe?",
          analogyHint:
            "Acidic = pink/pale; Alkaline or thick = dark blue; Moisture = refractile punched-out holes; Dirty/jerky/wrong angle = streaks, bare gaps, or no monolayer.",
          options: [
            {
              label:
                "Entire smear is excessively bright pink/red and WBC nuclei look pale and washed out",
              nextId: "s3",
              isBestPractice: true,
              feedback:
                "Classic 'Acidic Pink' pattern! Eosin is dominating while basic Methylene Blue failed to bind WBC chromatin.",
            },
            {
              label:
                "Entire smear is intensely dark blue/purple; RBCs look muddy blue-gray and WBC granules look overly dark",
              nextId: "s4",
              isBestPractice: true,
              feedback:
                "Classic 'Alkaline Blue' or over-stained/thick smear pattern! Basic blue dye is overpowering eosin.",
            },
            {
              label:
                "RBCs across the monolayer show shiny, refractile, punched-out 'moth-eaten' holes and fake stomatocyte slits",
              nextId: "s5",
              isBestPractice: true,
              feedback:
                "Water/moisture artifact caught! Moisture in methanol fixative or slow humid drying creates refractile RBC holes.",
            },
            {
              label:
                "Macroscopic wedge is too short/thick (polycythemia Hct 0.63 L/L), or has horizontal ridges, bare greasy holes, or streaky tails",
              nextId: "s6",
              isBestPractice: true,
              feedback:
                "Mechanical wedge-prep geometry defect identified—adjust angle, drop size, slide cleanliness, or spreader motion!",
            },
          ],
        },
        s3: {
          id: "s3",
          prompt:
            "The QC slide and patient smears are excessively pink/red with pale, washed-out WBC nuclei. Which root cause and corrective action resolves this?",
          analogyHint:
            "Remember 'ACIDIC PINK': excess acid protons drive pink Eosin onto RBCs and push blue Methylene Blue off WBC nuclei!",
          options: [
            {
              label:
                "Check buffer pH for acidity (< 6.4), verify stain isn't under-timed or over-rinsed, restore buffer to pH 6.4–6.8, and re-run QC",
              nextId: "s7",
              isBestPractice: true,
              feedback:
                "Bullseye! Restoring buffer to pH 6.4–6.8 (and correcting excessive wash time or too-short stain time) brings back crisp purple WBC nuclei and salmon-pink RBCs.",
            },
            {
              label:
                "Acidify the buffer further to pH 5.8 and double the final water rinse duration",
              nextId: "s3",
              isBestPractice: false,
              feedback:
                "Careful—that moves in the exact WRONG direction! Lowering pH further and rinsing longer strips even more blue dye from WBC nuclei. Aim back up to pH 6.4–6.8!",
            },
          ],
        },
        s4: {
          id: "s4",
          prompt:
            "The smear looks intensely dark blue with muddy gray-blue RBCs. Both QC and patient slides—or a single thick/high-protein slide—are affected. What is the correct corrective sequence?",
          analogyHint:
            "Remember 'ALKALINE BLUE'—plus thick blood drops, prolonged stain time, inadequate washing, heparin, or myeloma proteins all push smears blue!",
          options: [
            {
              label:
                "Verify buffer isn't alkaline (> 6.8), check stain/rinse times, and remake thin monolayers if drop was too large (or check for elevated myeloma protein)",
              nextId: "s8",
              isBestPractice: true,
              feedback:
                "Spot on! Checking both stainer chemistry (buffer > 6.8 / stain time / rinse) and slide thickness (or paraproteinemia) solves every dark-blue smear.",
            },
            {
              label:
                "Increase buffer pH to 7.4 and shorten the rinse step to make RBCs pinker",
              nextId: "s4",
              isBestPractice: false,
              feedback:
                "Wait—making buffer more alkaline (pH 7.4) and rinsing less traps even MORE basic blue dye on the slide! Bring buffer back down to pH 6.4–6.8 and ensure adequate rinsing.",
            },
          ],
        },
        s5: {
          id: "s5",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Water / Drying Artifact Resolved — Fresh Anhydrous Methanol & Rapid Air-Drying",
          outcomeAction:
            "Replace the methanol fixative bath with fresh, tightly capped absolute anhydrous methanol (methanol is hygroscopic and absorbs ambient humidity!), dry newly spread slides rapidly with gentle air movement or a dedicated fan (NEVER blow breath onto wet smears!), and remake/restain the affected slides before reading morphology or loading onto CellaVision.",
          canadaRule:
            "CAMLPR PT-3, PT-7 & QA-10: Prevent fixation/moisture artifacts using fresh anhydrous methanol, rapid air-drying, and verified QC slide review.",
        },
        s6: {
          id: "s6",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Wedge Prep Corrected — Angle, Drop Size & Clean-Slide Calibration",
          outcomeAction:
            "Match your Paintbrush angle to blood viscosity: for thick polycythemic blood (Hct > 0.55 L/L), DECREASE spreader angle to ~20°–25° and use a smaller drop; for watery anemic blood (Hct < 0.25 L/L), INCREASE spreader angle to ~45°–50° with a slightly larger drop. Use fresh grease-free slides (eliminates round bare holes), an unchipped spreader (eliminates feathered-edge tails), and one smooth continuous stroke (eliminates horizontal hesitation ridges) within 2–4 hours of EDTA collection.",
          canadaRule:
            "CAMLPR PT-7 & PT-9: Adjust slide-making technique for abnormal hematocrits and verify an intact monolayer counting zone before microscopic or digital review.",
        },
        s7: {
          id: "s7",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Acidic-Pink Stain Resolved — Buffer Restored to pH 6.4–6.8 & QC Passed",
          outcomeAction:
            "Adjust or replace the phosphate buffer to verified pH 6.4–6.8 (typically 6.8 for Wright-Giemsa), confirm stain exposure time isn't too brief and wash duration isn't excessive, re-run the daily QC control slide to confirm salmon-pink RBCs with deep purple WBC nuclei, log corrective action in the staining QA logbook, and restain affected patient slides.",
          canadaRule:
            "CAMLPR QA-10 & QA-4: Document out-of-range staining QC, restore validated Romanowsky pH (6.4–6.8), and verify control acceptability prior to patient release.",
        },
        s8: {
          id: "s8",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Alkaline-Blue / Thick Smear Resolved — pH, Rinse & Protein/Thickness Verified",
          outcomeAction:
            "If the entire batch is blue, lower alkaline buffer (> 6.8) back into 6.4–6.8, shorten excessive stain timing, increase rinsing, and filter stock stain if dark precipitate is also present. If ONLY one patient's slide is intensely blue while QC passes, remake a thinner smear (smaller drop, lower angle) and inspect for rouleaux + bluish protein background signaling multiple myeloma / hyperproteinemia (or verify tube wasn't heparinized!).",
          canadaRule:
            "CAMLPR PT-3, EI-2 & QA-10: Distinguish systematic stainer pH/timing errors (affects QC + batch) from single-patient thick smears or paraproteinemia.",
        },
      },
    },
    {
      id: "hm2-tree-2",
      title: "Automated Hematology Histogram & Flag Investigation Tree",
      subtitle:
        "Resolve the three highest-yield CAMLPR analyzer histogram flags: 35 fL WBC left-shoulder peaks, bimodal RBC curves, and 20 fL PLT-RBC fence collisions.",
      dacumCodes: ["PT-5", "EI-2", "EI-3", "ER-2"],
      startNodeId: "h1",
      nodes: {
        h1: {
          id: "h1",
          prompt:
            "Your automated hematology analyzer holds three inpatient CBCs in the review queue with histogram morphology flags and abnormal curve shapes. What is your FIRST step before overriding any flag?",
          analogyHint:
            "The Highway Tollbooth Size-Scanner is telling you unusual traffic just rolled through the gate—check the curve shape and pull a peripheral smear before waving anyone through!",
          options: [
            {
              label:
                "Inspect the WBC, RBC, and PLT histograms/scattergrams, verify specimen integrity, and prepare a peripheral smear to correlate morphology",
              nextId: "h2",
              isBestPractice: true,
              feedback:
                "Textbook CAMLPR EI-3 & PT-5 discipline! Histograms pinpoint WHICH lane is distorted, and the smear proves WHY.",
            },
            {
              label:
                "Auto-release all three CBCs because modern analyzers calculate accurate counts even when curves fail to return to baseline",
              nextId: "h_hold",
              isBestPractice: false,
              feedback:
                "Stop! Non-return to baseline at 20 fL or 35 fL directly indicates counting-gate interference that can falsely double or halve PLT or WBC counts!",
            },
          ],
        },
        h_hold: {
          id: "h_hold",
          prompt:
            "Releasing uninvestigated histogram threshold failures can send clinicians a falsely normal platelet count in DIC (from schistocytes!) or a falsely elevated WBC count (from nRBCs!). Let us inspect the flagged curves properly!",
          analogyHint:
            "Look at WHERE the curve breaks its rules: 35 fL WBC left edge, double-humped RBC middle, or 20 fL PLT right tail.",
          options: [
            {
              label: "Review the flagged histogram curves and correlate with peripheral smear review",
              nextId: "h2",
              isBestPractice: true,
              feedback:
                "Great pivot! Let us triage each of the three signature histogram patterns.",
            },
          ],
        },
        h2: {
          id: "h2",
          prompt:
            "Which flagged histogram pattern are you investigating on screen?",
          analogyHint:
            "35 fL WBC spike = lysis stowaways; Two-humped RBC camel = two cell fleets; 20 fL PLT right tail = giant platelets vs. tiny RBC shards.",
          options: [
            {
              label:
                "3-part WBC histogram shows a sharp left-shoulder peak failing to start at baseline at 35 fL (R1 flag)",
              nextId: "h3",
              isBestPractice: true,
              feedback:
                "Lysis survivors are crowding the 35 fL small-lymphocyte gate!",
            },
            {
              label:
                "RBC histogram shows a clear BIMODAL (two-peaked) distribution (one peak at 68 fL, second peak at 90 fL; RDW 22.8%)",
              nextId: "h4",
              isBestPractice: true,
              feedback:
                "Two-humped camel curve spotted! Two distinct RBC size fleets are circulating together.",
            },
            {
              label:
                "Platelet histogram fails to return to baseline at the 20 fL right tail ('PLT-RBC Overlap' flag)",
              nextId: "h5",
              isBestPractice: true,
              feedback:
                "Border-fence collision at 20 fL! Let us check the smear to see which side crossed the fence.",
            },
          ],
        },
        h3: {
          id: "h3",
          prompt:
            "You inspect the peripheral smear for the 35 fL WBC left-shoulder peak. Which microscopic culprits explain this interference and require targeted correction?",
          analogyHint:
            "Anything surviving RBC lysis at ~35–50 fL sneaks into the WBC count as a fake small lymphocyte!",
          options: [
            {
              label:
                "Nucleated RBCs (nRBCs), giant/clumped platelets, or lyse-resistant RBCs (sickle/target/neonate) — resolve per culprit!",
              nextId: "h6",
              isBestPractice: true,
              feedback:
                "Exact match! Those three classic lysis survivors explain the 35 fL R1 left-shoulder interference.",
            },
            {
              label:
                "Hypersegmented neutrophils (> 5 lobes) pushing the right side of the granulocyte peak past 400 fL",
              nextId: "h3",
              isBestPractice: false,
              feedback:
                "Not quite—granulocytes sit on the far RIGHT (160–450 fL), NOT at the 35 fL left shoulder! Look for small lysis-surviving nuclei or clumps at 35 fL.",
            },
          ],
        },
        h4: {
          id: "h4",
          prompt:
            "The RBC histogram displays a crisp bimodal curve (peaks at 68 fL and 90 fL) and the smear confirms two distinct populations of microcytic/hypochromic and normocytic/normochromic RBCs. What clinical scenario correlates with this verified curve?",
          analogyHint:
            "Ask yourself how both compact microcytic hatchbacks and standard normocytic trucks ended up on the same patient's highway!",
          options: [
            {
              label:
                "Microcytic anemia (e.g., IDA) after a recent normocytic RBC transfusion OR actively responding to iron therapy (or dimorphic sideroblastic anemia)",
              nextId: "h7",
              isBestPractice: true,
              feedback:
                "Bullseye! Dimorphic RBC populations produce classic bimodal histograms with elevated RDW.",
            },
            {
              label:
                "Pure uncomplicated beta-thalassemia minor with uniform microcytosis and normal RDW",
              nextId: "h4",
              isBestPractice: false,
              feedback:
                "Careful! Beta-thalassemia minor creates a SINGLE sharp, narrow, left-shifted peak with normal RDW—not a bimodal two-peaked curve!",
            },
          ],
        },
        h5: {
          id: "h5",
          prompt:
            "On the 20 fL PLT-RBC Overlap smear, which two opposite morphologies cause the right tail of the PLT histogram to stay elevated above baseline, and how do you verify the TRUE platelet count?",
          analogyHint:
            "Giant platelets spill RIGHT (falsely low impedance PLT); extreme microcytes or schistocytes spill LEFT (falsely high impedance PLT)!",
          options: [
            {
              label:
                "Giant platelets/clumps (false ↓ PLT) OR extreme microcytes/schistocytes (false ↑ PLT) → run Optical/Fluorescent PLT (PLT-O/PLT-F) or manual smear estimate",
              nextId: "h8",
              isBestPractice: true,
              feedback:
                "Masterful bench reasoning! Optical/fluorescent RNA-stained platelet channels separate true giant platelets from hemoglobin-filled schistocytes instantly.",
            },
            {
              label:
                "Report the raw impedance PLT unchanged because schistocytes and giant platelets cancel each other out automatically",
              nextId: "h5",
              isBestPractice: false,
              feedback:
                "Never! In DIC/TTP, schistocytes can hide life-threatening thrombocytopenia by falsely inflating the impedance PLT count!",
            },
          ],
        },
        h6: {
          id: "h6",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "35 fL WBC Left-Shoulder Resolved — Culprit-Specific Bench Action",
          outcomeAction:
            "Act on your smear finding: (1) If ≥5 nRBCs/100 WBCs are present and not auto-corrected by a fluorescent WNR channel, apply Corrected WBC = (WBC × 100) / (100 + nRBCs); (2) If EDTA platelet clumps appear on the feathered edge, redraw in 3.2% Na Citrate (× 1.1 for PLT) and re-verify WBC; (3) If lyse-resistant RBCs (HbS, target cells, neonatal RBCs) resist lysis, switch to extended-lysis / optical-fluorescent WBC mode or perform a manual hemacytometer WBC count.",
          canadaRule:
            "CAMLPR PT-5, EI-2 & EI-3: Resolve 35 fL impedance interference by smear verification without double-correcting auto-subtracted fluorescent NRBC counts.",
        },
        h7: {
          id: "h7",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Bimodal RBC Histogram Verified — Report Dimorphic Morphology & Correlate History",
          outcomeAction:
            "Check the LIS transfusion history and recent hematinics (iron/B12/folate) to confirm no Wrong Blood in Tube (WBIT) error—remember an unexplained sudden MCV shift without transfusion flags WBIT! Once verified, report the CBC with a 'Dimorphic RBC population present' morphology comment (note that mean MCV represents a mathematical average between the two peaks and must be interpreted alongside the elevated RDW and bimodal smear!).",
          canadaRule:
            "CAMLPR EI-1 & EI-5: Verify dimorphic populations against patient transfusion/therapy history and delta checks before releasing.",
        },
        h8: {
          id: "h8",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "20 fL PLT-RBC Overlap Resolved — Optical/Fluorescent PLT & Smear Verification",
          outcomeAction:
            "Re-analyze on the analyzer's Optical or Fluorescent Platelet channel (PLT-O / PLT-F) so laser scatter and nucleic-acid fluorescence cleanly distinguish giant platelets from microcytic RBCs or fibrin-sliced schistocytes, and confirm concordance with your 100× oil monolayer smear platelet estimate (avg PLT/OIF × 15–20 ×10⁹/L per SOP). If schistocytes are present in a critically ill patient, immediately flag the morphology (rule out DIC/TTP/HUS) and phone critical thrombocytopenia!",
          canadaRule:
            "CAMLPR PT-5, EI-3 & ER-2: Overcome single-channel impedance size limitations using validated optical/fluorescent PLT channels and smear correlation.",
        },
      },
    },
  ],
  cheatSheet: [
    {
      category: "Wedge Smear Angle & Drop Adjustments",
      rule: "Fresh K2-EDTA (< 2–4 h), clean slide, 30°–40° standard angle, 2/3–3/4 length, smooth bullet feathered edge, rapid air-dry (NEVER blow breath).",
      siValue:
        "Polycythemia (High Hct > 0.55 L/L) → LOWER angle (20°–25°) & smaller drop | Severe Anemia (Low Hct < 0.25 L/L) → STEEPER angle (45°–50°) & larger drop",
      examTrap:
        "Evaluating RBC morphology at the very tip of the feathered edge flattens normal RBCs and creates FALSE spherocytes—always read in the monolayer where RBCs barely touch with 1/3 central pallor!",
    },
    {
      category: "Wright-Giemsa Romanowsky pH & Stain Artifacts",
      rule: "Acidic Eosin (pink) vs. Basic Methylene Blue/Azure B (blue/purple) balanced at neutral-slightly acidic buffer pH.",
      siValue:
        "Ideal Buffer pH: 6.4–6.8 | Acidic (< 6.4) / over-wash = TOO PINK + pale WBC nuclei | Alkaline (> 6.8) / prolonged stain / thick smear / high protein = TOO BLUE + gray-blue RBCs",
      examTrap:
        "Water in methanol fixative or blowing on a wet smear creates refractile punched-out 'moth-eaten' water artifacts; unfiltered/dried stain leaves dark precipitate specks across the background!",
    },
    {
      category: "RBC Inclusions & Confirmatory Stains",
      rule: "Match every inclusion to its exact chemical makeup (DNA, RNA, Iron, Denatured Hb, Spindle) and required stain.",
      siValue:
        "Howell-Jolly = DNA (Wright, asplenia) | Basophilic Stippling = RNA (Wright, coarse = lead/thal) | Pappenheimer = Iron (confirm PRUSSIAN BLUE!) | Heinz = Denatured Hb (SUPRAVITAL ONLY!) | Cabot Rings = Spindle (megaloblastic/MDS)",
      examTrap:
        "HEINZ BODIES ARE INVISIBLE ON ROUTINE WRIGHT-GIEMSA! Never pick Wright-Giemsa for Heinz bodies—they strictly require a supravital stain (New Methylene Blue / Brilliant Cresyl Blue / Crystal Violet).",
    },
    {
      category: "High-Yield Poikilocytes & RBC Arrangement",
      rule: "Sort abnormal RBC shapes by mechanism: shear, membrane loss, excess membrane, marrow scarring, or lipid/storage distortion.",
      siValue:
        "Schistocytes (DIC/TTP/HUS/valves) | Spherocytes (HS/warm AIHA, ↑ MCHC) | Target Cells = HALT (HbC/S/E, Asplenia, Liver, Thal) | Dacrocytes (Myelofibrosis) | Bite Cells (G6PD)",
      examTrap:
        "Echinocytes (10–30 even blunt bumps) are usually storage/excess-EDTA artifacts or uremia; Acanthocytes (3–12 uneven thorny spurs) are NEVER simple storage artifacts—think severe alcoholic liver disease or abetalipoproteinemia! Rouleaux disperses with saline; cold agglutination melts at 37°C.",
    },
    {
      category: "Cytochemical Stains & 2026 Canada Update",
      rule: "Know the 6 classic leukemic/iron cytochemical discriminators AND their 2026 Canadian flow cytometry / molecular replacements.",
      siValue:
        "MPO & SBB = Myeloid (AML+, Auer rods+, ALL−) | NSE (NaF-inhibited) = Monocytic | PAS = Glycogen (ALL/M6) | LAP = ↑ Leukemoid vs. ↓ CML | TRAP = Hairy Cell | Prussian Blue = Iron / Ringed Sideroblasts",
      examTrap:
        "2026 Canada Update: Multiparameter flow cytometry (CD13/33/cMPO, CD14/64, CD19/20, CD3) & BCR::ABL1 molecular PCR have largely replaced manual LAP, NSE, PAS, and TRAP trays—but Prussian Blue and MPO/SBB principles remain tested!",
      is2026Update: true,
    },
    {
      category: "Supravital Stains (Living, Unfixed Cells)",
      rule: "Supravital dyes stain LIVING cells in suspension BEFORE air-drying—never methanol-fixed first!",
      siValue:
        "New Methylene Blue (NMB) → Reticulocytes (≥2 blue RNA granules/filaments) & Heinz Bodies | Brilliant Cresyl Blue (BCB, 37°C) → HbH 'Golf-Ball' Inclusions (α-thalassemia) & Heinz Bodies",
      examTrap:
        "Routine Wright-Giemsa only shows diffuse bluish-gray polychromasia for young RBCs—you need supravital NMB (or automated fluorescent retic staining) for an accurate reticulocyte count and Heinz body detection.",
    },
    {
      category: "Impedance Histograms vs. 5-Part Optical Scattergrams",
      rule: "Coulter electrical impedance sorts strictly by cell VOLUME (fL); optical scattergrams add laser Size (FSC), Granularity (SSC), Conductivity (RF), & RNA/DNA Fluorescence (SFL).",
      siValue:
        "RBC Window: 36–360 fL (peak 80–100 fL) | PLT Window: 2–20 fL (MPV 7.5–11.5 fL) | 3-Part WBC: 35–90 Lymphs, 90–160 Mids, 160–450 Grans | FSC Max = Monocyte; SSC Max = Eos/Neut; SFL High = Blasts/IGs",
      examTrap:
        "Digital scanners (CellaVision — DACUM EI-4/ER-3) rely on spotless monolayer smears, and bloody body fluids run on routine analyzers MUST be followed by a rinse/background check (ER-1/ER-2) to prevent carryover!",
      is2026Update: true,
    },
    {
      category: "Automated Histogram Flag Resolution Rules",
      rule: "Every curve that fails to start/return to baseline or splits into two peaks demands peripheral smear correlation BEFORE release.",
      siValue:
        "WBC 35 fL Left Shoulder (R1) = nRBCs, Giant/Clumped PLTs, Lyse-Resistant RBCs | Bimodal RBC = Recent Transfusion, Responding IDA/B12, Sideroblastic | PLT 20 fL Right Tail = Giant PLTs (↓ PLT) vs. Microcytes/Schistocytes (↑ PLT)",
      examTrap:
        "Schistocytes in DIC/TTP cross the 20 fL threshold into the platelet lane and FALSELY ELEVATE impedance PLT—always confirm with smear review and Optical/Fluorescent PLT-O/PLT-F channels!",
    },
  ],
  questions: [
    {
      id: "hm2-q1",
      discipline: "hematology",
      moduleId: "hm-2",
      dacumDomain: "PT",
      dacumCode: "PT-7",
      difficulty: "foundational",
      stem: "You are preparing a manual wedge peripheral blood smear for a patient with Polycythemia Vera whose CBC reveals Hb = 208 g/L and Hct = 0.64 L/L. How should you modify your wedge smear technique to achieve an acceptable monolayer counting zone?",
      options: [
        "Increase the spreader angle to 50° and use a larger drop of blood",
        "Keep the standard 40° angle and blow warm air across the slide while pushing",
        "Decrease the spreader angle to ~20°–25° and use a smaller drop of blood",
        "Dilute the whole EDTA sample 1:2 with distilled water before smearing",
      ],
      correctIndex: 2,
      analogyRationale:
        "Remember the Paintbrush & Watercolour Canvas! Thick, syrupy polycythemic blood (Hct 0.64 L/L) piles up way too thick at a normal or steep angle. LOWERING the spreader angle to ~20°–25° and using a smaller blood drop stretches the viscous film thin enough to create a readable monolayer!",
      distractorNotes: [
        "Increasing the angle to 50° and using a larger drop is the adjustment for thin, watery SEVERE ANEMIA (low Hct), which would make a polycythemic smear impossibly thick.",
        "Blowing moist breath onto a wet smear introduces severe water/drying artifacts (refractile holes in RBCs) and fails to thin out viscous blood.",
        "Adding distilled water lyses RBCs osmotically immediately—never dilute whole blood with water for a smear!",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-7, PT-9); Rodak's Hematology & Elsevier MLS Review (Peripheral Smear Preparation).",
    },
    {
      id: "hm2-q2",
      discipline: "hematology",
      moduleId: "hm-2",
      dacumDomain: "QA",
      dacumCode: "QA-10",
      difficulty: "applied",
      stem: "During morning staining quality control on an automated Wright-Giemsa stainer, you observe that RBCs appear excessively bright orange-red/pink and leukocyte nuclei appear pale and washed out across both the QC slide and patient slides. What is the MOST probable cause?",
      options: [
        "Staining buffer pH is too acidic (< 6.4), or slides were over-washed / under-stained",
        "Staining buffer pH is too alkaline (> 6.8), or staining time was too prolonged",
        "The patient has hyperproteinemia causing excessive blue background staining",
        "Stock Wright-Giemsa stain evaporated without filtration on the slides",
      ],
      correctIndex: 0,
      analogyRationale:
        "Lock in 'ACIDIC PINK, ALKALINE BLUE'! Ideal Romanowsky buffer pH is 6.4–6.8. When buffer pH drifts too acidic (< 6.4)—or when slides are over-rinsed or under-stained—acidic pink Eosin dominates RBCs while basic Methylene Blue fails to bind acidic WBC chromatin, leaving leukocyte nuclei pale and washed out!",
      distractorNotes: [
        "Alkaline buffer (> 6.8) or prolonged staining drives basic Methylene Blue onto the cells, making the entire smear excessively DARK BLUE with muddy gray-blue RBCs—not bright pink with pale nuclei!",
        "Hyperproteinemia (e.g., multiple myeloma) turns a single patient's smear intensely BLUE with rouleaux, and would not affect the QC control slide.",
        "Evaporated or unfiltered stain leaves dark granular stain precipitate across the background rather than uniformly pale nuclei and overly pink RBCs.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-3, QA-10); Rodak's Hematology & Harr MLS Review (Romanowsky Staining Troubleshooting).",
    },
    {
      id: "hm2-q3",
      discipline: "hematology",
      moduleId: "hm-2",
      dacumDomain: "QA",
      dacumCode: "QA-10",
      difficulty: "applied",
      stem: "A manually prepared peripheral blood smear appears intensely dark blue macroscopically and microscopically, with muddy gray-blue RBCs and overly dark WBCs, while the batch's pH 6.8 QC slide passed normally. Which smear-preparation factor MOST likely caused this single slide to stain excessively dark blue?",
      options: [
        "Buffer pH accidentally dropped to 5.9 on that single slide",
        "The slide was rinsed for twice the recommended duration in distilled water",
        "The smear was made too thin using a very small blood drop at a 15° angle",
        "The smear was made too thick from an excessively large blood drop (or elevated plasma proteins)",
      ],
      correctIndex: 3,
      analogyRationale:
        "Because the batch QC slide passed at pH 6.8, the stainer buffer isn't the systematic culprit—look at the individual slide! An excessively large blood drop produces a THICK smear that traps excess basic blue dye (and single-patient hyperproteinemia like multiple myeloma also creates an intensely blue smear with rouleaux!).",
      distractorNotes: [
        "Acidic pH 5.9 turns a smear overly PINK with pale WBC nuclei, the exact opposite of intensely dark blue.",
        "Over-rinsing washes away blue dye and produces a pale, overly pink slide rather than an intensely dark blue one.",
        "A very thin smear from a tiny drop tends to look pale/pinkish rather than intensely dark blue.",
      ],
      sourceCitation:
        "Kanee Verified CSMLS Recall (Q58: Intensely Stained Blood Smear — Large Drop); CAMLPR PT-7, PT-9 & QA-10.",
    },
    {
      id: "hm2-q4",
      discipline: "hematology",
      moduleId: "hm-2",
      dacumDomain: "PT",
      dacumCode: "PT-7",
      difficulty: "applied",
      stem: "Across several freshly prepared Wright-Giemsa smears made on a humid summer afternoon, nearly every RBC in the monolayer contains shiny, refractile, punched-out 'moth-eaten' holes and slit-like artifacts. What is the cause and appropriate corrective action?",
      options: [
        "Excess EDTA chelation; redraw every patient in 3.2% sodium citrate",
        "Water/moisture contamination in the methanol fixative (or slow humid drying); replace with fresh anhydrous methanol and air-dry smears rapidly",
        "True congenital hereditary stomatocytosis; release morphology comments on all slides",
        "Chipped glass spreader edge; replace the spreader slide and increase stain time",
      ],
      correctIndex: 1,
      analogyRationale:
        "Methanol is hygroscopic—when left uncapped or used on humid days, absorbed water (or blowing moist breath onto wet slides!) creates classic refractile punched-out water artifacts in RBCs! Swapping to fresh, tightly capped anhydrous methanol and drying slides rapidly with a gentle fan eliminates the artifact immediately.",
      distractorNotes: [
        "Excess EDTA (short draw) causes osmotic RBC shrinkage and spiny echinocytes, not batch-wide refractile water holes.",
        "Multiple unrelated patients will not simultaneously have rare hereditary stomatocytosis—batch-wide uniform changes scream pre-analytical/staining artifact (EI-2)!",
        "A chipped spreader edge causes streaky vertical tails at the feathered edge, not refractile holes inside RBCs.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-3, PT-7, EI-2, QA-10); Rodak's Hematology (Drying & Methanol Fixation Artifacts).",
    },
    {
      id: "hm2-q5",
      discipline: "hematology",
      moduleId: "hm-2",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "case",
      stem: "A 42-year-old patient who underwent emergency splenectomy following a motor-vehicle collision has a follow-up Wright-Giemsa peripheral smear showing single, round, sharply demarcated, dark purple inclusions near the periphery of scattered RBCs. What are these inclusions and what are they composed of?",
      options: [
        "Pappenheimer bodies composed of non-heme iron aggregates",
        "Basophilic stippling composed of precipitated ribosomal RNA",
        "Howell-Jolly bodies composed of nuclear DNA remnants",
        "Cabot rings composed of denatured hemoglobin precipitates",
      ],
      correctIndex: 2,
      analogyRationale:
        "Remember our 4-Ingredient RBC Inclusion Lineup: Howell-Jolly bodies are single dark purple nuclear DNA dots! Normally splenic macrophages pluck ('pit') them out of circulating red cells, so seeing Howell-Jolly bodies on a smear is the classic signature of post-splenectomy or functional asplenia!",
      distractorNotes: [
        "Pappenheimer bodies are multiple small, faint, irregular iron clusters confirmed by Prussian Blue—not single crisp round dark purple DNA spheres.",
        "Basophilic stippling appears as multiple fine or coarse blue-purple RNA granules scattered across the entire RBC, not a single discrete round dot.",
        "Cabot rings are thin reddish-violet figure-8 mitotic spindle remnants (not denatured hemoglobin, which forms Heinz bodies!).",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-10, EI-1); ML 7111 Hematology Checklist (Function of Spleen & RBC Inclusions).",
    },
    {
      id: "hm2-q6",
      discipline: "hematology",
      moduleId: "hm-2",
      dacumDomain: "PT",
      dacumCode: "PT-3",
      difficulty: "applied",
      stem: "A patient with suspected G6PD deficiency develops acute hemolytic anemia after starting sulfamethoxazole, and the Wright-Giemsa smear shows bite cells and blister cells. Which RBC inclusion is responsible for these bite cells, why is it NOT visible on Wright-Giemsa, and which stain is required to visualize it?",
      options: [
        "Heinz bodies (denatured, precipitated hemoglobin); invisible on Romanowsky/Wright-Giemsa; requires a supravital stain (New Methylene Blue or Brilliant Cresyl Blue)",
        "Howell-Jolly bodies (nuclear DNA); invisible on Wright-Giemsa; requires Prussian Blue stain",
        "Pappenheimer bodies (ribosomal RNA); invisible on Wright-Giemsa; requires Myeloperoxidase stain",
        "Basophilic stippling (denatured hemoglobin); invisible on Wright-Giemsa; requires Periodic Acid-Schiff stain",
      ],
      correctIndex: 0,
      analogyRationale:
        "This is a legendary Canadian CSMLS/CAMLPR recall! Heinz bodies are blobs of denatured, precipitated hemoglobin clinging to the inner RBC membrane—they are COMPLETELY INVISIBLE on routine methanol-fixed Wright-Giemsa (Romanowsky) smears! You MUST incubate living, unfixed cells with a Supravital stain (New Methylene Blue, Brilliant Cresyl Blue, or Crystal Violet) to see them—and when splenic macrophages bite them out, they leave bite cells behind!",
      distractorNotes: [
        "Howell-Jolly bodies stain brightly on routine Wright-Giemsa (no Prussian Blue needed, and Prussian Blue stains iron, not DNA).",
        "Pappenheimer bodies are composed of iron (not RNA), are faintly visible on Wright-Giemsa, and are confirmed by Prussian Blue (not MPO).",
        "Basophilic stippling is composed of ribosomal RNA (not denatured Hb) and stains clearly on routine Wright-Giemsa (PAS stains glycogen).",
      ],
      sourceCitation:
        "Kanee Verified CSMLS Recall (Q91: Inclusion Not Staining with Romanowsky = Heinz Body); CAMLPR PT-3 & EI-1.",
    },
    {
      id: "hm2-q7",
      discipline: "hematology",
      moduleId: "hm-2",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "case",
      stem: "A 4-year-old child living in a century-old home undergoing renovation presents with irritability, abdominal pain, Hb = 88 g/L, and MCV = 71 fL. The Wright-Giemsa peripheral smear reveals prominent coarse, dark blue-purple granules distributed evenly throughout numerous red blood cells. What is this inclusion and its primary clinical association?",
      options: [
        "Pappenheimer bodies (iron); hereditary spherocytosis",
        "Heinz bodies (denatured Hb); alpha-thalassemia minor",
        "Howell-Jolly bodies (DNA); acute blood loss",
        "Coarse basophilic stippling (precipitated ribosomal RNA); lead poisoning (also seen in thalassemia and sideroblastic anemia)",
      ],
      correctIndex: 3,
      analogyRationale:
        "Scattered coarse blue-purple 'pepper' across microcytic RBCs on Wright-Giemsa in a young child exposed to old renovating paint is textbook coarse basophilic stippling! Lead inhibits pyrimidine 5'-nucleotidase (preventing normal RNA breakdown) and heme synthesis enzymes, leaving precipitated ribosomal RNA granules across the red cells!",
      distractorNotes: [
        "Pappenheimer bodies are small clustered peripheral iron granules (not evenly scattered coarse granules) and are not a hallmark of hereditary spherocytosis.",
        "Heinz bodies cannot be seen on routine Wright-Giemsa smears at all—they require a supravital stain!",
        "Howell-Jolly bodies appear as single discrete round DNA dots linked to asplenia, not diffuse coarse granules.",
      ],
      sourceCitation:
        "ML 7111 Hematology Checklist (Section E: Lead Poisoning); CAMLPR PT-10 & EI-1; Elsevier MLS Review Ch. 2.",
    },
    {
      id: "hm2-q8",
      discipline: "hematology",
      moduleId: "hm-2",
      dacumDomain: "PT",
      dacumCode: "PT-3",
      difficulty: "applied",
      stem: "A peripheral smear from a patient with myelodysplastic syndrome (MDS) shows small, irregular clusters of faint blue-purple inclusions tucked near the periphery of several RBCs on Wright-Giemsa. Which confirmatory stain proves these inclusions are Pappenheimer bodies (siderocytes) rather than basophilic stippling?",
      options: [
        "Sudan Black B (SBB)",
        "Prussian Blue (Perls' stain)",
        "Tartrate-Resistant Acid Phosphatase (TRAP)",
        "Leukocyte Alkaline Phosphatase (LAP)",
      ],
      correctIndex: 1,
      analogyRationale:
        "Think of Prussian Blue (Perls' stain) as a bright turquoise magnet for non-heme iron (Fe³⁺)! Because Pappenheimer bodies are iron aggregates (whereas basophilic stippling is RNA), Prussian Blue turns Pappenheimer bodies—and bone marrow ringed sideroblasts in MDS—vivid blue while leaving RNA stippling unstained!",
      distractorNotes: [
        "Sudan Black B stains lipids/phospholipids in myeloid leukocyte granules (AML), not RBC iron deposits.",
        "TRAP is a classic cytochemical marker for Hairy Cell Leukemia, not RBC iron inclusions.",
        "LAP scores alkaline phosphatase activity in mature neutrophils (leukemoid reaction vs. CML), not iron in RBCs.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-3, PT-10); ML 7111 Stains in Hematology & Sideroblastic Anemia.",
    },
    {
      id: "hm2-q9",
      discipline: "hematology",
      moduleId: "hm-2",
      dacumDomain: "EI",
      dacumCode: "EI-2",
      difficulty: "case",
      stem: "A freshly collected EDTA blood smear (made within 30 minutes of venipuncture) from a patient with decompensated alcoholic cirrhosis reveals numerous RBCs bearing 4 to 9 long, irregular, thorny projections of varying lengths and uneven spacing, with no central pallor. How should you classify these poikilocytes?",
      options: [
        "Acanthocytes (spur cells) — true pathological membrane-lipid abnormality associated with severe liver disease or abetalipoproteinemia",
        "Echinocytes (burr cells) — benign EDTA drying artifact that should not be reported",
        "Dacrocytes (teardrop cells) — classic finding of primary myelofibrosis",
        "Target cells (codocytes) — caused by decreased surface-area-to-volume ratio",
      ],
      correctIndex: 0,
      analogyRationale:
        "Separate 'neat scallops' from 'wicked spurs'! Acanthocytes (spur cells) have few (3–12), irregular, thorny, UNEVENLY spaced projections of varying length and are NEVER simple storage artifacts—they point straight to severe alcoholic liver disease (altered membrane cholesterol-to-phospholipid ratio) or abetalipoproteinemia!",
      distractorNotes: [
        "Echinocytes (burr cells) have 10–30 short, blunt, EVENLY spaced projections (common EDTA storage artifact or uremia)—not irregular thorny spurs of varying length!",
        "Dacrocytes have a single drawn-out teardrop tail, not multiple thorny spikes around the circumference.",
        "Target cells have a bullseye center from EXCESS (increased, not decreased!) surface-area-to-volume ratio.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-2); Elsevier MLS Review Ch. 2 (Poikilocytosis Differential).",
    },
    {
      id: "hm2-q10",
      discipline: "hematology",
      moduleId: "hm-2",
      dacumDomain: "EI",
      dacumCode: "EI-3",
      difficulty: "case",
      stem: "An ICU patient with Gram-negative sepsis and suspected DIC has an impedance platelet histogram that fails to return to baseline at the 20 fL upper threshold ('PLT-RBC Overlap' flag). The peripheral smear is packed with jagged RBC fragments (schistocytes) and truly scarce platelets. How do schistocytes distort an electrical impedance CBC?",
      options: [
        "Schistocytes cross above 120 fL and falsely elevate the neutrophil WBC count",
        "Schistocytes exclusively lower the measured SLS hemoglobin concentration",
        "Tiny schistocytes cross below 20 fL into the platelet counting gate, falsely ELEVATING the impedance platelet count and triggering PLT/MPV flags",
        "Schistocytes bind IgM antibodies at 37°C, causing a falsely low MCV and high MCHC",
      ],
      correctIndex: 2,
      analogyRationale:
        "Remember the Highway Tollbooth Size-Scanner and Fibrin Razor Wire! In DIC, fibrin strands slice red cells into tiny jagged schistocytes smaller than 20 fL. Because electrical impedance sorts strictly by volume, those shards crash left across the 20 fL border fence into the platelet lane, falsely ELEVATING the impedance platelet count and masking dangerous thrombocytopenia! Always verify with a smear and optical/fluorescent PLT-O/PLT-F channel!",
      distractorNotes: [
        "Schistocytes are tiny fragments (< 20–30 fL), not large cells above 120 fL, and RBCs are lysed in the WBC channel.",
        "Schistocytes still contain hemoglobin that lyses normally in the SLS spectrophotometer; they distort the PLT/MPV impedance channels rather than selectively lowering Hb.",
        "Cold agglutinins are IgM antibodies acting below 37°C (not at 37°C) and raise MCV rather than lowering it.",
      ],
      sourceCitation:
        "Kanee Verified CSMLS Recall (Q55: Schistocytes Affect PLT/MPV/WBC Flags); CAMLPR PT-5, EI-2 & EI-3.",
    },
    {
      id: "hm2-q11",
      discipline: "hematology",
      moduleId: "hm-2",
      dacumDomain: "PT",
      dacumCode: "PT-5",
      difficulty: "applied",
      is2026Update: true,
      canadaUpdateNote:
        "In 2026 Canadian hospital labs, multiparameter flow cytometry immunophenotyping (e.g., CD14/CD64 monocytic vs. CD13/CD33/cMPO myeloid) has largely replaced manual cytochemical trays, while classical NSE/MPO/LAP foundations remain tested.",
      stem: "Classically, which cytochemical stain differentiates monocytes/monoblasts from myeloblasts (via Sodium Fluoride inhibition), and which modern methodology has largely replaced manual cytochemical panels (NSE, LAP, PAS, TRAP) in 2026 Canadian hematology laboratories?",
      options: [
        "Leukocyte Alkaline Phosphatase (LAP); replaced by manual osmotic fragility",
        "Non-Specific Esterase (NSE, NaF-inhibited); replaced by multiparameter flow cytometry immunophenotyping (and molecular diagnostics like BCR::ABL1 PCR)",
        "Prussian Blue stain; replaced by electrical impedance 3-part histograms",
        "New Methylene Blue; replaced by Wright-Giemsa buffer adjustment",
      ],
      correctIndex: 1,
      analogyRationale:
        "Classic recall paired with 2026 Canadian reality! Non-Specific Esterase (NSE, such as alpha-naphthyl butyrate esterase) stains monocytes/monoblasts strongly positive and is inhibited by Sodium Fluoride (NaF), separating them from myeloblasts (which stain strongly MPO/SBB/CAE positive). In 2026 Canada, flow cytometry CD marker panels and molecular genetics (like BCR::ABL1 PCR replacing LAP for CML) have largely replaced manual cytochemical benches—while Prussian Blue and MPO/SBB principles remain core knowledge!",
      distractorNotes: [
        "LAP differentiates leukemoid reaction (high) from CML (low), not monocytes from myeloblasts, and osmotic fragility tests spherocytes rather than leukemia.",
        "Prussian Blue detects non-heme iron (Pappenheimer bodies/ringed sideroblasts)—it is still actively used on bone marrows and does not differentiate monocytes from myeloblasts.",
        "New Methylene Blue is a supravital stain for reticulocytes and Heinz bodies, not leukemic blast lineage differentiation.",
      ],
      sourceCitation:
        "Kanee Verified CSMLS Recall (Q60: Differentiate Monocyte from Myeloblast = NSE); ML 7111 Cytochemical Stains & Flow Cytometry; 2026 Canada Update.",
    },
    {
      id: "hm2-q12",
      discipline: "hematology",
      moduleId: "hm-2",
      dacumDomain: "EI",
      dacumCode: "EI-3",
      difficulty: "case",
      stem: "An adult inpatient's automated RBC impedance histogram displays a distinct BIMODAL (two-peaked) curve—one peak centered at 68 fL and a second peak centered at 90 fL—accompanied by an elevated RDW of 22.4% and a verified dimorphic smear. Which clinical scenario BEST explains this histogram?",
      options: [
        "Uncomplicated beta-thalassemia minor with uniform microcytosis",
        "Acute uncomplicated hemorrhage 2 hours post-trauma",
        "Healthy adult baseline with normal RBC size distribution",
        "A patient with microcytic iron deficiency anemia who recently received a normocytic RBC transfusion or is actively responding to iron therapy",
      ],
      correctIndex: 3,
      analogyRationale:
        "Picture our two-humped camel RBC histogram! Two clear volume peaks (68 fL microcytic + 90 fL normocytic) prove two distinct RBC fleets are sharing the bloodstream simultaneously—classically a microcytic iron-deficiency patient after a normocytic RBC transfusion, or actively responding to iron therapy with fresh normocytic reticulocytes (or dimorphic sideroblastic anemia)!",
      distractorNotes: [
        "Beta-thalassemia minor produces a single narrow, left-shifted microcytic peak with a normal or mildly elevated RDW—not a bimodal two-peaked curve.",
        "Acute hemorrhage 2 hours post-trauma produces a single normal-shaped normocytic curve (not enough time for reticulocytosis or microcytosis).",
        "A healthy adult yields a single symmetric bell curve centered between 80 and 100 fL with normal RDW (11.5–14.5%).",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3, EI-5); ML 7111 Autoanalyzer Histograms; Elsevier MLS Review Ch. 2.",
    },
    {
      id: "hm2-q13",
      discipline: "hematology",
      moduleId: "hm-2",
      dacumDomain: "EI",
      dacumCode: "EI-3",
      difficulty: "case",
      stem: "A 3-part automated WBC impedance histogram (35–450 fL) flags a sharp left-shoulder peak that fails to start at baseline at the 35 fL lower discriminator (R1 flag). Which group of interfering elements MOST commonly produces this 35 fL left-shoulder interference?",
      options: [
        "Nucleated RBCs (nRBCs), giant or clumped platelets, or lyse-resistant RBCs (e.g., HbS, target cells, neonates)",
        "Segmented neutrophils, eosinophils, and basophils shifting above 400 fL",
        "Macrocytic normochromic RBCs lysed normally by stromatolyser reagent",
        "Pure hyperbilirubinemia interfering with the 540 nm hemoglobin spectrophotometer",
      ],
      correctIndex: 0,
      analogyRationale:
        "Any cellular particle that survives RBC lysis and measures around 35–50 fL crowds the left entrance of the WBC impedance tollbooth! The classic exam trio at 35 fL is: nucleated RBCs (nuclei survive lysis → falsely ↑ WBC), giant/clumped platelets (mimic small lymphocytes), and lyse-resistant RBCs (sickle/target/neonatal cells). Always inspect the peripheral smear immediately before releasing the WBC!",
      distractorNotes: [
        "Mature granulocytes sit at the far RIGHT end of the WBC histogram (160–450 fL), never at the 35 fL left threshold.",
        "Macrocytic RBCs that lyse normally leave no intact membranes or nuclei to trigger a 35 fL WBC peak.",
        "Hyperbilirubinemia causes optical turbidity interference in the hemoglobin spectrophotometer (falsely ↑ Hb/MCHC), not a 35 fL impedance WBC peak.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-5, EI-2, EI-3); ML 7111 Autoanalyzer Interferences & Histograms; Rodak's Hematology.",
    },
    {
      id: "hm2-q14",
      discipline: "hematology",
      moduleId: "hm-2",
      dacumDomain: "SC",
      dacumCode: "PT-9",
      difficulty: "applied",
      stem: "An outpatient K2-EDTA tube sits on an ambient bench for 11 hours before a peripheral blood smear is finally prepared. Microscopic examination shows abundant uniform crenated echinocytes, cytoplasmic vacuoles in neutrophils, and dark pyknotic necrobiotic leukocyte nuclei. What pre-analytical standard was violated?",
      options: [
        "EDTA tubes must be frozen at −20°C prior to smear preparation",
        "Wedge smears must only be prepared from serum separator tubes (SST)",
        "Peripheral blood smears from EDTA blood should be prepared within 2 to 4 hours of collection to prevent progressive storage crenation and leukocyte degeneration",
        "EDTA tubes must be incubated at 56°C for 30 minutes before making smears",
      ],
      correctIndex: 2,
      analogyRationale:
        "EDTA preserves cell counts well for hours, but morphological detail degrades fast at room temperature! Preparing wedge smears within 2–4 hours of collection prevents osmotic swelling, echinocytic crenation, toxic-mimicking neutrophil vacuoles, and disintegrating pyknotic nuclei that can fool an unwary technologist into reporting false pathology!",
      distractorNotes: [
        "Freezing whole blood ruptures every RBC and WBC completely—never freeze CBC tubes!",
        "SST tubes clot blood into serum and cannot be used for peripheral blood smears.",
        "Incubating blood at 56°C causes thermal fragmentation (budding microspherocytes and heat denaturation) and destroys normal morphology!",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-7, PT-9, EI-2); Elsevier MLS Review & Rodak's Hematology (Specimen Storage Stability).",
    },
    {
      id: "hm2-q15",
      discipline: "hematology",
      moduleId: "hm-2",
      dacumDomain: "ER",
      dacumCode: "ER-2",
      difficulty: "applied",
      is2026Update: true,
      canadaUpdateNote:
        "CAMLPR DACUM ER-1/ER-2/ER-3 & EI-4 cover both post-body-fluid analyzer carryover prevention and digital cell morphology (CellaVision) image quality assurance.",
      stem: "You just analyzed a grossly bloody, high-cellularity pleural fluid on your core hematology analyzer, and next you are loading routine Wright-Giemsa patient smears onto the CellaVision digital morphology scanner. What immediate equipment step is required after the bloody fluid run, and what smear flaw MOST degrades CellaVision digital classification?",
      options: [
        "Immediately run routine CBCs without rinsing; CellaVision automatically corrects thick, precipitated smears with zero impact on accuracy",
        "Perform a routine rinse/cleaning and background check per SOP to prevent cell carryover; thick/uneven smears, stain precipitate, or water artifacts degrade CellaVision localization and image clarity",
        "Permanently decommission the analyzer after any pleural fluid run; CellaVision only scans unstained wet preps",
        "Calibrate the analyzer with pleural fluid controls; CellaVision requires smears read exclusively in the thick body",
      ],
      correctIndex: 1,
      analogyRationale:
        "Two rock-solid Canadian operational habits! First (Kanee Q88 & DACUM ER-1/ER-2), running a viscous, bloody body fluid through a routine analyzer risks aperture debris and cell carryover—always perform the required rinse/cleaning cycle and background count verification per SOP before resuming routine patient CBCs! Second (DACUM EI-4 & ER-3), CellaVision scans stained monolayer smears digitally; thick smears, stain precipitate, or water artifacts cause blurred images and automated cell misclassifications!",
      distractorNotes: [
        "Skipping the post-fluid rinse risks false cell carryover into the very next patient's CBC, and CellaVision cannot rescue poorly stained or thick smears.",
        "Routine hematology analyzers are validated for body fluid modes (with proper rinse/background checks)—they are not decommissioned after use—and CellaVision scans fixed, Romanowsky-stained smears.",
        "Analyzers are calibrated with commercial hematology calibrators (not pleural fluid), and CellaVision locates the monolayer counting zone, not the thick body.",
      ],
      sourceCitation:
        "Kanee Verified CSMLS Recall (Q88: Bloody Pleural Fluid on Routine Analyzer → Routine Cleaning); CAMLPR DACUM ER-1, ER-2, ER-3 & EI-4.",
    },
  ],
  sources: [
    "CAMLPR Hematology Field-of-Practice DACUM Competency Profile (Feb 2025): PT-3–12, EI-1–5, QA-10, ER-1–3",
    "ML 7111 Clinical Hematology Topic Checklist (Romanowsky/Cytochemical/Supravital Stains, Peripheral Smear Examination, Autoanalyzers & Flow Cytometry)",
    "Rodak's Hematology: Clinical Principles and Applications; Elsevier MLS Review, Polansky Quick Review Cards & Harr MLS Review (2026 Canadian SI Units)",
    "Kanee Verified CSMLS Exam Recalls (Q55 Schistocytes/PLT, Q58 Thick/Intensely Stained Smear, Q59 Osmotic Fragility, Q60 NSE Monocyte vs. Myeloblast, Q61 Promyelocyte Granules, Q88 Bloody Pleural Fluid Rinse, Q91 Heinz Body Non-Romanowsky)",
    "2026 Canadian Lab Standards: CellaVision Digital Cell Morphology (EI-4/ER-3), Multiparameter Flow Cytometry & Fluorescent WNR/PLT-F Automated Channels",
  ],
};
