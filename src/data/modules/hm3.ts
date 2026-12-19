import type { StudyModule } from "@/types/portal";

export const HM3_MODULE: StudyModule = {
  id: "hm-3",
  code: "HM-3",
  discipline: "hematology",
  order: 3,
  title: "Microcytic & Normocytic Anemias (IDA, Thalassemia, ACD, Sideroblastic & Aplastic)",
  subtitle:
    "Rebuilding anemia diagnostics using the House-Building analogy: iron studies and hepcidin, Mentzer index, alpha/beta thalassemia traits, ringed sideroblasts, lead poisoning, aplastic marrow failure, and renal EPO deficiency.",
  status: "ready",
  releasePhase: 3,
  estimatedMinutes: 95,
  dacumDomains: ["EI", "PT", "RC"],
  dacumSummary:
    "Covers CAMLPR Hematology DACUM Evaluation & Interpretation (EI-1 to EI-6: correlating microcytic and normocytic RBC indices, Mentzer index, RDW, iron studies, ferritin, hepcidin/ACD, sTfR, Ret-He, HPLC HbA2/HbF, RPI triage, and peripheral smear morphology with clinical context and delta checks), Preparation & Testing (PT-3, PT-4, PT-5, PT-10: supravital Brilliant Cresyl Blue HbH staining, Prussian Blue ringed sideroblast confirmation, Wright-Giemsa basophilic stippling and dimorphic RBC identification, and method limitations of ferritin/HbA2), and Reporting & Communication (RC-1 to RC-5, RC-7: LIS documentation, critical pancytopenia/anemia notification protocols, and hematopathologist referral criteria).",
  audioUrl: "/audio/hm-3.mp3",
  audioDurationSec: 1380,
  podcastChapters: [
    {
      index: 0,
      title: "The House-Building Crew: IDA vs. Hepcidin's Locked Vault (ACD)",
      startSec: 0,
      analogyId: "hm3-a1",
      treeId: "hm3-tree-1",
      summary:
        "Microcytic anemia (MCV < 80 fL) as House-Building (Bricks = Iron, Mortar = Heme, Blueprint = Globin), the 3 stages of IDA, hepcidin locking iron inside macrophages in ACD, Choosing Wisely ferritin-first stewardship, and 2026 sTfR & Ret-He biomarkers.",
    },
    {
      index: 1,
      title: "Missing Blueprints: Alpha- & Beta-Thalassemia, Mentzer Index & HPLC",
      startSec: 260,
      analogyId: "hm3-a2",
      summary:
        "Mentzer Index (< 13 vs. > 13), high RBC count & normal RDW in thalassemia traits, beta-thal minor (↑ HbA2 > 3.5% on HPLC, IDA suppression trap) vs. major (Cooley's anemia), and the 4-gene alpha-thalassemia deletion ladder (Silent, Trait, HbH golf balls, Hb Bart's).",
    },
    {
      index: 2,
      title: "Defective Mortar: Sideroblastic Anemia, Ringed Sideroblasts & Lead Poisoning",
      startSec: 560,
      analogyId: "hm3-a2",
      summary:
        "Mitochondrial heme failure causing iron overload (↑↑ ferritin/iron/% sat), dimorphic RBCs, Prussian Blue ringed sideroblasts (WHO 2022 MDS-SF3B1, X-linked ALAS2/B6, INH/alcohol), and lead poisoning enzymes (δ-ALA dehydratase, ferrochelatase, pyrimidine 5'-nucleotidase).",
    },
    {
      index: 3,
      title: "Normocytic Anemias & RPI Triage: Aplastic Marrow, Renal EPO & Acute Blood Loss",
      startSec: 860,
      analogyId: "hm3-a3",
      treeId: "hm3-tree-2",
      summary:
        "Bone Marrow Factory Floor triage via RPI (< 2 hypoproliferative vs. ≥ 2 hyperproliferative): Aplastic Anemia (pancytopenia, fatty marrow < 25%, no blasts, critical RC-3 reporting), CKD renal EPO deficiency (↑ creatinine, burr cells, normal WBC/PLT), and acute blood loss timing.",
    },
    {
      index: 4,
      title: "Canadian CAMLPR 5-Question Rapid-Fire Anemia Differentiation Drill",
      startSec: 1140,
      analogyId: "hm3-a3",
      summary:
        "Five rapid-fire Canadian SI oral case drills testing iron panels, Mentzer math, thalassemia stains, ringed sideroblasts/lead enzymes, aplastic vs. renal normocytic triage, and acute hemorrhage timing.",
    },
  ],
  podcastTranscript: [
    // === CHAPTER 0: The House-Building Crew: IDA vs. Hepcidin's Locked Vault (ACD) ===
    {
      id: "hm3-t1",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Welcome back to CAMLPR Mastery Studio! I am Dr. Maya, sitting across the bench from Sam, and today we are conquering Hematology Module Three: Microcytic and Normocytic Anemias. You will learn to tell iron deficiency, chronic disease, thalassemia, sideroblastic anemia, aplastic marrow failure, and renal anemia apart effortlessly in Canadian S I units.",
    },
    {
      id: "hm3-t2",
      speaker: "Sam",
      chapterIndex: 0,
      text: "I really need this framework, Dr. Maya! Serum iron, ferritin, T I B C, saturation, Mentzer index, thalassemia traits, and ringed sideroblasts always used to blur together whenever I tried memorizing up-and-down arrows cold.",
    },
    {
      id: "hm3-t3",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Stop memorizing arrows cold! Picture a House-Building Crew assembling every hemoglobin house inside developing red cells. Your marrow needs three materials: Bricks, which are iron; Mortar, which is the mitochondrial protoporphyrin heme ring; and the Architectural Blueprint, which is the globin protein chain.",
    },
    {
      id: "hm3-t4",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Bricks equal iron, mortar equals protoporphyrin heme, and the blueprint equals globin! Wait, why does running short on ANY one of those three supplies make red cells microcytic, with an M C V under eighty femtoliters?",
    },
    {
      id: "hm3-t5",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Great physiology question! Developing red cell precursors keep dividing until internal hemoglobin concentration hits a stop threshold. When bricks, mortar, or blueprints run short, the precursor waits longer and sneaks in an extra division, churning out smaller, paler microcytic hypochromic cells below eighty femtoliters!",
    },
    {
      id: "hm3-t6",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Extra division waiting for hemoglobin equals small pale cells! Walk me through Disorder One: Iron Deficiency Anemia, or I D A, where the jobsite is completely Out of Bricks!",
    },
    {
      id: "hm3-t7",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Trace I D A across three clean stages: Storage, Transport, and Functional Depletion. In Stage One, Storage Depletion, the brick warehouse empties first. Hemoglobin and M C V stay normal, yet Serum Ferritin drops FIRST! Remember: Serum Ferritin in micrograms per liter is the earliest, most sensitive marker of iron deficiency!",
    },
    {
      id: "hm3-t8",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Ferritin drops first below fifteen to thirty micrograms per liter! What happens in Stage Two, Transport Depletion, and Stage Three, frank functional I D A?",
    },
    {
      id: "hm3-t9",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "In Stage Two, Transport Depletion, serum iron falls below the normal Canadian range of ten to thirty micromoles per liter, so the liver dispatches fleets of empty transferrin delivery trucks: T I B C climbs above the normal forty-five to seventy-five micromoles per liter, percent saturation, calculated as serum iron divided by T I B C times one hundred, plunges below fifteen percent compared to a normal twenty to fifty percent, and zinc protoporphyrin rises. In Stage Three, overt microcytic hypochromic anemia appears: low hemoglobin in grams per liter, M C V under eighty femtoliters, M C H C below three hundred twenty grams per liter, high R D W, Mentzer above thirteen, elongated pencil cells, and often reactive thrombocytosis!",
    },
    {
      id: "hm3-t10",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Out of Bricks equals low ferritin first, low iron, high T I B C, low saturation, high R D W, Mentzer over thirteen, and pencil cells! Now contrast Disorder Two: Anemia of Chronic Disease, or A C D, where serum iron is also low!",
    },
    {
      id: "hm3-t11",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "In A C D, the site is NOT out of bricks! Instead, all the bricks are LOCKED INSIDE A VAULT by Security Guard Hepcidin! Chronic infection, autoimmune disease, or cancer triggers interleukin-six, driving hepatic Hepcidin release. Hepcidin destroys ferroportin exit doors on gut cells and marrow macrophages, trapping iron inside macrophages so bacteria and developing red cells both starve!",
    },
    {
      id: "hm3-t12",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Security Guard Hepcidin locks iron inside macrophages! So marrow Prussian Blue shows macrophages stuffed with iron! In blood, serum iron is LOW, ferritin stays NORMAL or HIGH as a positive acute-phase reactant, and T I B C drops LOW because transferrin is a negative acute-phase reactant!",
    },
    {
      id: "hm3-t13",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Exact! Compare T I B C and Ferritin: I D A has LOW ferritin and HIGH T I B C; A C D has NORMAL or HIGH ferritin and LOW T I B C! Now add our Twenty Twenty-Six Canada Update: Choosing Wisely Canada promotes ferritin-first diagnostic stewardship. Order serum ferritin alone first for straightforward suspected I D A instead of wasteful routine iron and T I B C panels, because serum iron swings wildly all day!",
    },
    {
      id: "hm3-t14",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Ferritin-first stewardship for simple cases! Wait, what if a rheumatoid arthritis patient has BOTH inflammation AND true I D A, pushing ferritin into a falsely normal forty to eighty micrograms per liter zone?",
    },
    {
      id: "hm3-t15",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Two Twenty Twenty-Six Canadian biomarkers crack that puzzle! First, soluble transferrin receptor, or s T f R: iron-starved erythroid cells shed s T f R, and it is UNAFFECTED by inflammation! So s T f R climbs HIGH in I D A and combined I D A plus A C D, yet stays NORMAL in pure A C D! Second, automated Reticulocyte Hemoglobin Content, Ret H e or C H r, below twenty-eight picograms proves real-time iron-restricted erythropoiesis weeks before M C V drops!",
    },

    // === CHAPTER 1: Missing Blueprints: Alpha- & Beta-Thalassemia, Mentzer Index & HPLC ===
    {
      id: "hm3-t16",
      speaker: "Sam",
      chapterIndex: 1,
      text: "High s T f R and Ret H e below twenty-eight picograms unmask hidden iron deficiency! Now lead us into Chapter One: Disorder Three, Thalassemia, where the crew has plenty of bricks and mortar, yet they are Missing the Architectural Blueprint!",
    },
    {
      id: "hm3-t17",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Yes! Thalassemias are quantitative genetic defects: the globin chains made are structurally normal, just reduced or absent. Because adult hemoglobin A needs two alpha and two beta chains, missing either blueprint leaves unmatched partner chains precipitating inside red cells, causing ineffective erythropoiesis and sharp microcytosis!",
    },
    {
      id: "hm3-t18",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Wait, both I D A and thalassemia trait can show an M C V of sixty-five femtoliters on a routine C B C! How do I spot thalassemia trait right on the analyzer printout?",
    },
    {
      id: "hm3-t19",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Check three clues: Red Cell Count, R D W, and the Mentzer Index! In I D A, red cell count drops low and R D W shoots high. In thalassemia trait, the marrow pumps out an ELEVATED red cell count above five point five times ten to the twelve per liter of uniformly tiny cells, so R D W stays NORMAL! Divide M C V by red cell count in times ten to the twelve per liter to get the Mentzer Index!",
    },
    {
      id: "hm3-t20",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Let me run Mentzer math! M C V sixty-five divided by red cell count five point nine equals eleven point zero, BELOW thirteen, favoring Thalassemia trait! Whereas M C V sixty-eight divided by red cell count three point eight equals seventeen point nine, ABOVE thirteen, favoring I D A!",
    },
    {
      id: "hm3-t21",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Spot on! Pair Mentzer below thirteen with target cells, basophilic stippling, and NORMAL or HIGH ferritin and iron. Never give empiric iron without checking ferritin, or you risk iron overload! Now let us cover Beta-Thalassemia on chromosome eleven, caused primarily by point mutations.",
    },
    {
      id: "hm3-t22",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Chromosome eleven point mutations! What confirms Beta-Thalassemia Minor in Canadian labs, and what sneaky exam trap hides it?",
    },
    {
      id: "hm3-t23",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "In Beta-Thalassemia Minor, mild anemia around one hundred to one hundred thirty grams per liter pairs with Mentzer under thirteen and spare alpha chains binding delta chains. Canadian H P L C or capillary electrophoresis confirms ELEVATED hemoglobin A two above three point five percent, typically up to seven percent! Watch the famous trap: severe coexisting I D A suppresses hemoglobin A two down into the normal range! Always check and replete iron first before excluding beta-thal minor!",
    },
    {
      id: "hm3-t24",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Replete I D A before trusting a normal H b A two! Now contrast Beta-Thalassemia Major, or Cooley anemia, where both beta genes fail!",
    },
    {
      id: "hm3-t25",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Newborns look completely healthy at birth thanks to fetal hemoglobin F, then crash after six months when the normal gamma-to-beta globin switch hits a brick wall! Hemoglobin plunges below sixty grams per liter, extreme bone marrow expansion causes frontal bossing and a crew-cut skull appearance on X-ray, smears explode with nucleated red cells, target cells, and teardrops, and H P L C shows sixty to ninety-five percent hemoglobin F with absent or near-zero hemoglobin A! Patients require lifelong red cell transfusions paired with iron chelation agents like deferasirox or deferoxamine to prevent fatal cardiac and hepatic hemochromatosis.",
    },
    {
      id: "hm3-t26",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Beta-thal major strikes after six months with sky-high hemoglobin F! Now climb the four-rung Alpha-Thalassemia gene-deletion ladder on chromosome sixteen!",
    },
    {
      id: "hm3-t27",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Every person starts with four alpha genes on chromosome sixteen! Delete ONE gene: Silent Carrier with a completely normal C B C and normal H P L C. Delete TWO genes: Alpha-Thalassemia Trait, showing mild microcytosis, high-normal red cell count, Mentzer below thirteen, and NORMAL adult hemoglobin A two and F, so it is a diagnosis of exclusion confirmed by alpha-globin D N A testing! Crucially, cis two-gene deletions on the same chromosome, common in Southeast Asian ancestry, carry a serious prenatal risk of fetal hydrops if both parents are carriers, whereas trans deletions across separate chromosomes, common in African ancestry, do not! Delete THREE genes: Hemoglobin H Disease! Excess beta-four tetramers migrate rapidly toward the anode as a fast early peak on H P L C, causing moderate hemolytic microcytic anemia, splenomegaly, and classic dimpled GOLF-BALL inclusions revealed ONLY by supravital Brilliant Cresyl Blue incubated at thirty-seven degrees Celsius! Delete ALL FOUR genes: Hemoglobin Bart's Hydrops Fetalis! Fetal gamma-four tetramers grip oxygen so tightly they refuse to unload oxygen to fetal tissues, causing severe hypoxia, massive edema, and death in utero without specialized intrauterine transfusion!",
    },

    // === CHAPTER 2: Defective Mortar: Sideroblastic Anemia, Ringed Sideroblasts & Lead Poisoning ===
    {
      id: "hm3-t28",
      speaker: "Sam",
      chapterIndex: 2,
      text: "One silent, two trait with normal H b A two, three H b H beta-four golf balls on thirty-seven-degree Brilliant Cresyl Blue, and four H b Bart's gamma-four hydrops! Now take us to Chapter Two: Disorder Four, Sideroblastic Anemia, where our crew has Defective Mortar!",
    },
    {
      id: "hm3-t29",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Iron bricks pile high and globin blueprints look sharp, yet the mitochondrial protoporphyrin heme mortar mixer fails! Iron keeps entering erythroblast mitochondria, cannot snap into protoporphyrin, and wraps around the cell nucleus like a turquoise beaded necklace!",
    },
    {
      id: "hm3-t30",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Ringed Sideroblasts! Remind me of the exact confirmatory bone marrow stain and official diagnostic definition!",
    },
    {
      id: "hm3-t31",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Bone marrow aspirate stained with Prussian Blue, also called Perls stain! Under oil immersion, a true Ringed Sideroblast displays FIVE OR MORE turquoise-blue iron granules encircling AT LEAST ONE-THIRD of the erythroblast nucleus! On the peripheral smear, healthy clones and mortar-defective clones circulate side by side, producing a classic DIMORPHIC red cell population with a two-humped bimodal histogram, elevated R D W, and small peripheral iron clusters called Pappenheimer bodies! And never confuse Pappenheimer bodies with basophilic stippling: Pappenheimer bodies are iron and turn bright turquoise on Prussian Blue, while basophilic stippling is ribosomal R N A and stays Prussian Blue negative!",
    },
    {
      id: "hm3-t32",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Prussian Blue ringed sideroblasts, dimorphic smear, and Pappenheimer bodies! What do the iron studies show in Sideroblastic Anemia?",
    },
    {
      id: "hm3-t33",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Marked IRON OVERLOAD: sky-high serum ferritin above five hundred micrograms per liter, high serum iron above thirty micromoles per liter, transferrin saturation soaring past sixty to eighty percent, and normal or low T I B C! It is the exact mirror opposite of I D A, so iron pills are strictly contraindicated!",
    },
    {
      id: "hm3-t34",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Mirror opposite of I D A! Give me the three quick buckets of causes for defective mortar!",
    },
    {
      id: "hm3-t35",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Bucket One, Hereditary: X-linked delta-A L A synthase deficiency, the rate-limiting first heme enzyme needing Vitamin B six cofactor! Bucket Two, Acquired Clonal: Myelodysplastic Syndrome with Ring Sideroblasts, updated in Twenty Twenty-Six W H O fifth edition to M D S with low blasts and S F three B one mutation! Bucket Three, Acquired Reversible: alcohol, isoniazid depleting Vitamin B six, chloramphenicol, copper deficiency, and Lead Poisoning!",
    },
    {
      id: "hm3-t36",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Lead Poisoning! Picture a young child living in a pre-nineteen-sixty renovating home exposed to old lead paint dust, or an industrial battery or radiator worker arriving with abdominal colic, neurobehavioral changes, or wrist drop! Which exact enzymes does lead poison to wreck both hemoglobin and red cell morphology?",
    },
    {
      id: "hm3-t37",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Memorize THREE specific enzymes poisoned by lead! First, two enzymes inside our heme mortar pathway: cytosolic delta-A L A dehydratase, and mitochondrial ferrochelatase, the final enzyme that snaps ferrous iron into protoporphyrin nine! Because ferrochelatase is blocked, unused protoporphyrin grabs zinc instead, sending Free Erythrocyte Protoporphyrin and Zinc Protoporphyrin sky-high! Third, lead ALSO poisons pyrimidine five-prime nucleotidase, the housekeeping enzyme that breaks down leftover ribosomal R N A in maturing red cells, leaving prominent COARSE basophilic stippling sprinkled across microcytic or normocytic cells on routine Wright-Giemsa smears!",
    },
    {
      id: "hm3-t38",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Delta-A L A dehydratase, ferrochelatase spiking zinc protoporphyrin, and pyrimidine five-prime nucleotidase causing coarse basophilic stippling! And Canadian S I labs confirm exposure with whole blood lead in micromoles per liter!",
    },

    // === CHAPTER 3: Normocytic Anemias & RPI Triage: Aplastic Marrow, Renal EPO & Acute Blood Loss ===
    {
      id: "hm3-t39",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "All four microcytic anemias mastered! Now pivot to Chapter Three: Normocytic, Normochromic Anemias, M C V eighty to one hundred femtoliters. Step back onto our Bone Marrow Factory Floor! What is the FIRST physiological gatekeeper you check for any normocytic anemia?",
    },
    {
      id: "hm3-t40",
      speaker: "Sam",
      chapterIndex: 3,
      text: "The Reticulocyte Count and Reticulocyte Production Index, or R P I! Let me walk through an actual example so the math sticks! Suppose a severely anemic patient has a raw reticulocyte count of four percent and a hematocrit of zero point two five liters per liter. Four percent sounds generous until you correct it: multiply four by zero point two five divided by zero point four five, giving roughly two point two percent, then divide by the marrow shift factor of two point zero! The true R P I is just one point one, proving the marrow is actually under-producing!",
    },
    {
      id: "hm3-t41",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Exact! Our golden cutoff is TWO! R P I BELOW TWO means Hypoproliferative Anemia: the bone marrow factory is under-producing. R P I of TWO OR HIGHER means Hyperproliferative Anemia: the factory is healthy and working overtime to replace cells lost to hemorrhage or hemolysis!",
    },
    {
      id: "hm3-t42",
      speaker: "Sam",
      chapterIndex: 3,
      text: "R P I under two equals factory asleep; R P I two or higher equals factory overtime! Start on the Hypoproliferative side with Aplastic Anemia!",
    },
    {
      id: "hm3-t43",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Picture an Empty Factory Floor! Idiopathic autoimmune T-cell attack, organic solvents like benzene, drugs like chloramphenicol or chemotherapy, ionizing radiation, viral hepatitis, or inherited Fanconi anemia destroy pluripotent C D thirty-four hematopoietic stem cells! Notice the contrast with parvovirus B nineteen, which targets only erythroid progenitors to cause pure red cell aplasia while sparing white cells and platelets. In full Aplastic Anemia, ALL three myeloid product lines crash together into PANCYTOPENIA: low normocytic hemoglobin, dangerously low neutrophils risking sepsis, dangerously low platelets risking petechiae and hemorrhage, and very low reticulocytes with R P I well under two!",
    },
    {
      id: "hm3-t44",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Wait, acute leukemia also causes pancytopenia! How do the peripheral smear and bone marrow biopsy separate Aplastic Anemia from acute leukemia?",
    },
    {
      id: "hm3-t45",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "In Aplastic Anemia, the smear shows scarce mature cells with ZERO blasts and no splenomegaly, and the confirmatory bone marrow biopsy shows a HYPOCELLULAR FATTY MARROW below twenty-five percent cellularity, whereas leukemia packs the marrow hypercellular with blasts! Under Canadian DACUM R C three, critical pancytopenia like neutrophils below zero point five or platelets below twenty times ten to the nine per liter demands checking for clots or clumps, phoning critical values with read-back, documenting in the L I S, and referring the slide to hematopathology!",
    },
    {
      id: "hm3-t46",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Fatty marrow under twenty-five percent, zero blasts, and immediate R C three critical reporting! Now contrast Hypoproliferative Cause Two: Anemia of Chronic Kidney Disease!",
    },
    {
      id: "hm3-t47",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Missing E P O Factory Work Orders! Healthy kidney peritubular cells sense hypoxia and mail Erythropoietin work orders to the marrow, so scarred kidneys in chronic kidney disease stop sending E P O! Look how cleanly it separates from aplastic anemia: normocytic anemia with R P I below two, YET NORMAL white cells and platelets! Chemistry reveals markedly elevated serum creatinine in micromoles per liter and high urea in millimoles per liter, and fresh smears show uremic echinocytes, or burr cells! Clinicians treat with recombinant E P O while monitoring ferritin and automated Ret H e so functional iron deficiency never stalls treatment!",
    },
    {
      id: "hm3-t48",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Missing E P O equals low R P I, NORMAL white cells and platelets, high creatinine, and fresh burr cells! Plus early A C D and myelophthisic teardrop marrow infiltration also sit under R P I below two! Now flip to R P I two or higher and hit the Acute Blood Loss trap!",
    },
    {
      id: "hm3-t49",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Examiners love this timing trap, and it tests DACUM delta-check interpretation directly! Two hours after losing one point two liters of whole blood, initial hemoglobin and hematocrit look DECEPTIVELY NORMAL because red cells and plasma leave the circulation in identical proportions! Over twenty-four to forty-eight hours, interstitial fluid shifts into vessels and intravenous saline resuscitation hemodilutes blood, revealing a clear normocytic, normochromic anemia while retics are still catching up. Then by DAYS THREE TO FIVE, renal E P O fires up the marrow: reticulocytes surge above R P I two with brisk bluish polychromasia and slight transient macrocytosis!",
    },
    {
      id: "hm3-t50",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Normal hemoglobin at hour two, hemodilution drop at twenty-four to forty-eight hours, and R P I surge at days three to five with normal bilirubin, L D H, and haptoglobin, unlike hemolytic anemia in Module Four! Plus Twenty Twenty-Six analyzers report Immature Reticulocyte Fraction, or I R F, flagging marrow recovery even earlier!",
    },

    // === CHAPTER 4: Canadian CAMLPR 5-Question Rapid-Fire Anemia Differentiation Drill ===
    {
      id: "hm3-t51",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Time for our five-question Canadian CAMLPR rapid-fire drill! Question One: Patient A has ferritin six micrograms per liter and T I B C eighty-six micromoles per liter. Patient B has ferritin two hundred forty micrograms per liter and T I B C thirty-five micromoles per liter, both with low iron. Name both diagnoses, the security-guard hormone, and the two Twenty Twenty-Six biomarkers for masked I D A!",
    },
    {
      id: "hm3-t52",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Patient A is I D A, Out of Bricks with low ferritin and high T I B C! Patient B is A C D, where Security Guard Hepcidin locks iron inside macrophages, causing high ferritin and low T I B C! And elevated s T f R plus Ret H e below twenty-eight picograms unmask combined I D A during inflammation!",
    },
    {
      id: "hm3-t53",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "One for one! Question Two: An asymptomatic adult has red cell count five point eight times ten to the twelve per liter, M C V sixty-four femtoliters, normal R D W, target cells, and normal ferritin. Compute Mentzer, name the confirmatory H P L C marker for beta-thal minor, and name the stain for three-gene alpha-thalassemia!",
    },
    {
      id: "hm3-t54",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Sixty-four divided by five point eight equals eleven point zero, BELOW thirteen, signaling Thalassemia Trait! H P L C confirms beta-thal minor via elevated hemoglobin A two above three point five percent, after excluding I D A suppression! And three-gene Hemoglobin H disease shows beta-four golf-ball inclusions on thirty-seven-degree supravital Brilliant Cresyl Blue!",
    },
    {
      id: "hm3-t55",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Two for two! Question Three: An older adult has a dimorphic smear, Pappenheimer bodies, ferritin six hundred eighty micrograms per liter, and eighty-five percent iron saturation. What bone marrow stain confirms Sideroblastic Anemia, and which three enzymes does Lead Poisoning block?",
    },
    {
      id: "hm3-t56",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Prussian Blue confirms Ringed Sideroblasts, five or more iron granules wrapping at least one-third of the erythroblast nucleus, linked to W H O Twenty Twenty-Two S F three B one M D S or X-linked delta-A L A synthase! And Lead Poisoning blocks delta-A L A dehydratase, ferrochelatase spiking zinc protoporphyrin, and pyrimidine five-prime nucleotidase causing coarse basophilic stippling!",
    },
    {
      id: "hm3-t57",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Three for three! Question Four: Two normocytic patients have R P I zero point four. Patient X has white cells one point five, platelets fifteen times ten to the nine per liter, and zero blasts. Patient Y has normal white cells and platelets, creatinine five hundred twenty micromoles per liter, and burr cells. Diagnose both!",
    },
    {
      id: "hm3-t58",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Patient X is Aplastic Anemia, Empty Factory Floor confirmed by hypocellular fatty marrow below twenty-five percent, triggering immediate R C three critical-value phoning! Patient Y is Anemia of Chronic Kidney Disease from missing renal E P O work orders!",
    },
    {
      id: "hm3-t59",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Four for four! Final question, number five: Two hours after an acute upper gastrointestinal bleed, hemoglobin still reads one hundred thirty-eight grams per liter and hematocrit is zero point four two liters per liter. Why is hemoglobin still normal now, and when will R P I surge above two?",
    },
    {
      id: "hm3-t60",
      speaker: "Sam",
      chapterIndex: 4,
      text: "At hour two, red cells and plasma dropped proportionally so concentration looks normal! Hemodilution over twenty-four to forty-eight hours unmasks the normocytic drop, and by days three to five marrow E P O response pushes R P I above two with polychromasia! Five for five, Dr. Maya! Let us launch the interactive decision trees and Canadian S I quiz!",
    },
  ],
  analogies: [
    {
      id: "hm3-a1",
      title: "The House-Building Crew: Out of Bricks (IDA) vs. Security Guard Hepcidin's Locked Vault (ACD)",
      metaphorTitle: "Why Microcytes Shrink, Sequential IDA Stages & Iron-Studies Triage in Inflammation",
      everydayParallel:
        "Think of hemoglobin synthesis like a House-Building Crew that needs Bricks (Iron), Mortar (Protoporphyrin Heme), and an Architectural Blueprint (Globin). Whenever ANY material runs short, RBC precursors take an extra cell division waiting to fill up with hemoglobin—producing small, pale microcytes (MCV < 80 fL). In Iron Deficiency Anemia (IDA), the warehouse is completely OUT OF BRICKS: storage ferritin empties FIRST, serum iron plunges, and the liver sends out huge fleets of empty transferrin delivery trucks (↑↑ TIBC). In Anemia of Chronic Disease (ACD), the jobsite has PLENTY of bricks, but inflammatory cytokine IL-6 hires Security Guard HEPCIDIN to slam shut ferroportin doors and LOCK all the bricks inside bone marrow macrophages—starving developing RBCs while ferritin stays normal or HIGH and TIBC drops LOW!",
      labReality:
        "IDA progresses in 3 stages: (1) Storage Depletion (Serum Ferritin drops FIRST — < 15–30 µg/L; Hb/MCV still normal), (2) Transport Depletion (↓ Serum Iron < 10 µmol/L, ↑ TIBC > 75 µmol/L, ↓ % Sat < 15%, ↑ ZPP/FEP, ↓ Ret-He, ↑ sTfR), and (3) Functional Depletion (microcytic hypochromic anemia, MCV < 80 fL, MCHC < 320 g/L, ↑↑ RDW, Mentzer > 13, pencil cells, reactive thrombocytosis). In ACD (chronic infection, RA, SLE, malignancy), IL-6 induces hepatic hepcidin, which degrades ferroportin on enterocytes and macrophages → ↓ Serum Iron, ↓ TIBC (negative acute-phase reactant), NORMAL/↑ Ferritin (positive acute-phase reactant), RPI < 2, ↑ CRP/ESR, and abundant macrophage iron with absent sideroblasts on marrow Prussian Blue.",
      svgType: "microcytic-house",
      keyTakeaways: [
        "Serum Ferritin (µg/L) is the EARLIEST and MOST SENSITIVE indicator of uncomplicated iron deficiency (Stage 1 drops before Fe, TIBC, or MCV change!).",
        "IDA Signature: ↓ Ferritin, ↓ Serum Iron, ↑↑ TIBC (empty trucks!), ↓ % Sat, ↑↑ RDW, Mentzer > 13, pencil cells.",
        "ACD Signature: Normal/↑ Ferritin, ↓ Serum Iron, ↓ TIBC (negative acute-phase reactant!), ↑ Hepcidin locking iron in macrophages, RPI < 2.",
        "Combined IDA + ACD? Inflammation pushes ferritin up into a 'falsely normal' 30–100 µg/L zone—use sTfR (↑ in IDA, normal in pure ACD) and Ret-He/CHr (< 28 pg) to unmask true iron deficiency!",
      ],
      canadaUpdate2026: {
        title: "2026 Canada Update: Choosing Wisely Ferritin-First Stewardship, sTfR & Ret-He (CHr)",
        legacyNote:
          "Older review books order full Serum Iron/TIBC/Ferritin panels on every patient and rely solely on invasive bone marrow iron staining to separate IDA from ACD.",
        modernRule:
          "Choosing Wisely Canada recommends Serum Ferritin ALONE as the first-line test for uncomplicated suspected IDA (serum iron has major diurnal fluctuation). In complex inflammatory or CKD patients where ferritin is falsely normal, 2026 Canadian labs deploy Soluble Transferrin Receptor (sTfR, unaffected by inflammation) and automated Reticulocyte Hemoglobin Content (Ret-He / CHr < 28 pg) to detect functional iron deficiency non-invasively!",
      },
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-5, PT-5); Choosing Wisely Canada Iron Stewardship Guidelines; Rodak's Hematology & Elsevier MLS Review (2026 Canadian SI Units).",
    },
    {
      id: "hm3-a2",
      title: "Missing Blueprints (Thalassemias) vs. Defective Mortar (Sideroblastic Anemia & Lead Poisoning)",
      metaphorTitle: "Mentzer < 13, Alpha 1–4 Deletions, HPLC HbA₂, Prussian Blue Ringed Sideroblasts & Lead Enzymes",
      everydayParallel:
        "Two microcytic anemias happen even when iron bricks are stacked high! In Thalassemia, the crew is MISSING THE ARCHITECTURAL BLUEPRINT (α- or β-globin genes): the marrow furiously cranks out an ELEVATED count of uniformly tiny red cells (normal RDW, Mentzer Index < 13) with target cells and basophilic stippling. In Sideroblastic Anemia, bricks and blueprints are intact, but the mitochondrial MORTAR MIXER (protoporphyrin heme synthesis) is broken! Iron floods into erythroblast mitochondria with nowhere to go, piling up in a turquoise beaded necklace around the nucleus (Ringed Sideroblasts on Prussian Blue) while blood iron and ferritin skyrocket—and Lead Poisoning sabotages BOTH the mortar mixer and the RNA cleanup crew!",
      labReality:
        "Thalassemia Traits show MCV 60–75 fL, ↑ RBC (> 5.5 ×10¹²/L), normal RDW, Mentzer (MCV ÷ RBC) < 13, normal/↑ ferritin & iron, target cells, and basophilic stippling. β-Thal Minor (Chr 11 point mutations) is confirmed by ↑ HbA₂ (> 3.5%) on HPLC/capillary electrophoresis (TRAP: severe coexisting IDA falsely suppresses HbA₂!); β-Thal Major (Cooley's) presents > 6 mo with ↑↑ HbF (60–95%+), nRBCs, and transfusion iron overload. α-Thal (Chr 16, 4 genes): 1 del = Silent; 2 del = Trait (NORMAL adult HbA₂!); 3 del = HbH Disease (β₄ tetramers → BCB 37°C 'golf-ball' inclusions); 4 del = Hb Bart's Hydrops Fetalis (γ₄, lethal high O₂ affinity). Sideroblastic Anemia shows IRON OVERLOAD (↑↑ Ferritin, ↑↑ Iron, ↑↑ % Sat > 60–80%, normal/↓ TIBC), dimorphic RBCs (bimodal histogram), Pappenheimer bodies, and ≥ 5 Prussian Blue iron granules encircling ≥ 1/3 of the erythroblast nucleus (Ringed Sideroblasts). Causes: X-linked ALAS2 (Vit B₆ cofactor), INH, alcohol, clonal MDS, and Lead Poisoning (blocks δ-ALA dehydratase, ferrochelatase [↑ ZPP], and pyrimidine 5'-nucleotidase → coarse basophilic stippling!).",
      svgType: "microcytic-house",
      keyTakeaways: [
        "Mentzer Index = MCV (fL) ÷ RBC (×10¹²/L): < 13 favors Thalassemia Trait (high RBC, normal RDW); > 13 favors IDA (low RBC, ↑ RDW).",
        "β-Thal Minor = ↑ HbA₂ (> 3.5%) on HPLC (replete IDA first so HbA₂ isn't falsely lowered!); α-Thal Trait (2 deletions) has NORMAL HbA₂.",
        "α-Thal 3 deletions = HbH (β₄) golf-ball inclusions on 37°C Brilliant Cresyl Blue; 4 deletions = Hb Bart's (γ₄) hydrops fetalis.",
        "Sideroblastic Anemia = ↑↑ Ferritin/Iron/% Sat + Dimorphic RBCs + Prussian Blue Ringed Sideroblasts (≥ 5 iron granules around ≥ 1/3 nucleus).",
        "Lead Poisoning blocks δ-ALA dehydratase & ferrochelatase (↑ ZPP) + pyrimidine 5'-nucleotidase (coarse basophilic stippling!).",
      ],
      canadaUpdate2026: {
        title: "2026 Canada Update: HPLC/Capillary Hb Quantification, α-Globin DNA & WHO 5th Ed. MDS-SF3B1",
        legacyNote:
          "Legacy texts emphasize manual alkaline/acid gel densitometry for HbA₂ estimation and older FAB 'RARS' (Refractory Anemia with Ringed Sideroblasts) terminology.",
        modernRule:
          "2026 Canadian hemoglobinopathy centers use automated Cation-Exchange HPLC and Capillary Electrophoresis for precise HbA₂/HbF quantitation plus gap-PCR/MLPA DNA testing to confirm 2-gene α-thalassemia trait (especially cis --/αα couples for prenatal counseling). Under WHO 5th Ed. (2022), clonal sideroblastic MDS is now classified by genetics as 'MDS with low blasts and SF3B1 mutation'!",
      },
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-3, PT-5, PT-10, EI-1, EI-5); ML 7111 Topic Checklist (Thalassemias, Sideroblastic & Lead Poisoning); WHO 5th Ed. (2022) Classification.",
    },
    {
      id: "hm3-a3",
      title: "The Bone Marrow Factory Floor: Normocytic Anemias & RPI Triage",
      metaphorTitle: "Empty Factory (Aplastic), Missing EPO Work Order (CKD) vs. Overtime Surge (Acute Bleed)",
      everydayParallel:
        "When red cells are normal-sized (MCV 80–100 fL), check the Bone Marrow Factory shipping dock using the Reticulocyte Production Index (RPI)! If RPI < 2, the factory is NOT shipping replacement trucks. Why? Either the ENTIRE FACTORY FLOOR IS EMPTY (Aplastic Anemia: stem cells wiped out → RBCs, WBCs, and Platelets ALL crash together with zero blasts and fatty marrow < 25%), OR the Kidney Headquarters stopped faxing EPO WORK ORDERS (Chronic Kidney Disease: RBCs drop and burr cells appear while WBCs and Platelets stay completely normal!). Conversely, if RPI ≥ 2, the factory is running healthy double shifts to recover from Acute Blood Loss (just don't fall for the hour-2 normal-Hb trap before hemodilution!) or Hemolysis!",
      labReality:
        "Normocytic, normochromic anemias (MCV 80–100 fL) are stratified physiologically by RPI = [Retic % × (Patient Hct ÷ 0.45)] ÷ Maturation Shift Factor. Hypoproliferative (RPI < 2.0): (1) Aplastic Anemia (CD34+ stem cell failure — idiopathic, benzene, chloramphenicol, chemo/radiation, viral hepatitis, Fanconi) → PANCYTOPENIA (↓ Hb, ↓ WBC/ANC, ↓ PLT), very low retics, NO circulating blasts or splenomegaly, confirmed by hypocellular fatty bone marrow biopsy (< 25% cellularity); (2) Anemia of CKD → ↓ renal EPO secretion, RPI < 2, NORMAL WBC & PLT, ↑↑ serum creatinine (µmol/L) & urea (mmol/L), echinocytes (burr cells) on fresh smear; (3) Early ACD (↑ CRP/ferritin, ↓ iron/TIBC); (4) Myelophthisic marrow infiltration (leukoerythroblastic smear, dacrocytes). Hyperproliferative (RPI ≥ 2.0): (1) Acute Blood Loss (0–6 h: Hb/Hct transiently normal from proportional loss; 24–48 h: hemodilution reveals normocytic anemia; days 3–5: retics surge RPI ≥ 2 + polychromasia; normal bilirubin/LDH/haptoglobin); (2) Hemolytic Anemias (↑ indirect bilirubin, ↑ LDH, ↓ haptoglobin — Module HM-4).",
      svgType: "hematopoiesis-factory",
      keyTakeaways: [
        "RPI < 2.0 = Hypoproliferative (Aplastic Anemia, Renal CKD/EPO deficiency, Early ACD, Marrow Infiltration); RPI ≥ 2.0 = Hyperproliferative (Acute Hemorrhage days 3–5, Hemolysis).",
        "Aplastic Anemia = PANCYTOPENIA + Low Retics + NO Blasts on smear + Hypocellular FATTY Marrow (< 25% cellularity).",
        "Anemia of CKD = ↓ Renal EPO + Low Retics + NORMAL WBC & PLT + ↑↑ Creatinine (µmol/L) & Urea (mmol/L) + Burr Cells (Echinocytes).",
        "Acute Blood Loss Time-Course Trap: Initial 0–6 h Hb/Hct appear NORMAL (proportional loss) → 24–48 h normocytic drop (hemodilution) → Days 3–5 RPI ≥ 2 + polychromasia!",
      ],
      canadaUpdate2026: {
        title: "2026 Canada Update: Automated IRF / Ret-He & Mandatory Critical Pancytopenia Reporting (RC-3)",
        legacyNote:
          "Older bench workflows relied strictly on manual New Methylene Blue reticulocyte smears and manual RPI calculations with higher inter-observer imprecision.",
        modernRule:
          "2026 Canadian hematology analyzers measure fluorescent absolute reticulocytes, Immature Reticulocyte Fraction (IRF — the earliest automated indicator of marrow engraftment/recovery, rising 1–2 days before total retics!), and Ret-He for CKD patients on EPO therapy. Under CAMLPR DACUM RC-3, critical pancytopenia (e.g., Hb < 60–70 g/L, ANC < 0.5 ×10⁹/L, PLT < 20 ×10⁹/L) triggers immediate smear check (verify no clots/clumps/blasts), verbal critical-value notification with read-back, LIS documentation, and hematopathologist referral!",
      },
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3, EI-5, RC-3, RC-5, RC-7); ML 7111 Topic Checklist (Aplastic Anemia, Renal Disease & Acute Blood Loss).",
    },
  ],
  decisionTrees: [
    {
      id: "hm3-tree-1",
      title: "Microcytic Anemia (MCV < 80 fL) Iron-Studies & Mentzer Decision Tree",
      subtitle:
        "Differentiate all four microcytic anemias (IDA, ACD, Thalassemia, and Sideroblastic/Lead) systematically using Canadian SI ferritin, TIBC, Mentzer index, HPLC, and Prussian Blue.",
      dacumCodes: ["EI-1", "EI-5", "PT-3", "PT-5"],
      startNodeId: "m1",
      nodes: {
        m1: {
          id: "m1",
          prompt:
            "An adult outpatient CBC shows Hb = 96 g/L, MCV = 68 fL, and MCHC = 298 g/L. What is your FIRST evidence-based Canadian laboratory triage action before recommending any therapy?",
          analogyHint:
            "Never dump extra iron bricks onto a construction site until you inspect the warehouse! Check ferritin, RBC indices/Mentzer, and smear morphology first.",
          options: [
            {
              label:
                "Verify CBC/smear quality, calculate Mentzer Index (MCV ÷ RBC) & inspect RDW, and evaluate Serum Ferritin (µg/L) first (adding iron/TIBC if complex)",
              nextId: "m2",
              isBestPractice: true,
              feedback:
                "Exact Choosing Wisely Canada & CAMLPR EI-1 discipline! Checking ferritin and RBC indices prevents misdiagnosing thalassemia or sideroblastic iron overload.",
            },
            {
              label:
                "Recommend immediate high-dose oral iron therapy without checking ferritin because every microcytic anemia is caused by iron deficiency",
              nextId: "m_hold",
              isBestPractice: false,
              feedback:
                "Stop! Empiric iron without ferritin can cause serious secondary iron overload in patients with thalassemia trait or sideroblastic anemia!",
            },
          ],
        },
        m_hold: {
          id: "m_hold",
          prompt:
            "Treating microcytic anemia with iron before checking Serum Ferritin risks toxic hemochromatosis in thalassemia or sideroblastic anemia and misses chronic inflammation! Let us inspect the iron warehouse and RBC indices first.",
          analogyHint:
            "Step 1 of every microcytic workup is checking Serum Ferritin (µg/L) alongside RBC count, RDW, and TIBC (µmol/L).",
          options: [
            {
              label:
                "Check Serum Ferritin (µg/L), iron panel, RDW, Mentzer Index, and peripheral smear morphology",
              nextId: "m2",
              isBestPractice: true,
              feedback:
                "Smart course-correction! Now let us classify the exact microcytic profile.",
            },
          ],
        },
        m2: {
          id: "m2",
          prompt:
            "Serum Ferritin, iron studies, and CBC indices return. Which House-Building laboratory pattern matches your patient?",
          analogyHint:
            "Low Ferritin + ↑ TIBC = IDA; Normal/↑ Ferritin + ↓ TIBC = ACD; Normal/↑ Ferritin + ↑ RBC + Mentzer < 13 = Thalassemia; ↑↑ Ferritin + ↑↑ Iron + dimorphic smear = Sideroblastic!",
          options: [
            {
              label:
                "Ferritin LOW (8 µg/L; < 15–30 µg/L), Serum Iron ↓ (5 µmol/L), TIBC ↑ (84 µmol/L), % Sat 6%, RDW ↑ (18.9%), RBC 3.9 ×10¹²/L (Mentzer 17.4 > 13), pencil cells",
              nextId: "m3",
              isBestPractice: true,
              feedback:
                "Out of Bricks! Low ferritin + high TIBC (empty transferrin trucks) + high RDW + Mentzer > 13 = classic Iron Deficiency Anemia!",
            },
            {
              label:
                "Ferritin NORMAL/HIGH (145 µg/L or borderline 48 µg/L with high CRP), Serum Iron ↓ (6 µmol/L), TIBC ↓ (36 µmol/L), normal/mildly ↑ RDW",
              nextId: "m4",
              isBestPractice: true,
              feedback:
                "Bricks Locked in Hepcidin's Vault! Low iron with LOW TIBC and normal/high ferritin points to Anemia of Chronic Disease—let us check if masked IDA is also present!",
            },
            {
              label:
                "Ferritin NORMAL/HIGH (95 µg/L), Serum Iron & TIBC NORMAL, RBC ELEVATED (5.8 ×10¹²/L), RDW NORMAL (13.0%), Mentzer 11.7 (< 13), target cells & stippling",
              nextId: "m5",
              isBestPractice: true,
              feedback:
                "Missing Blueprint! High RBC count + uniform microcytes (normal RDW) + Mentzer < 13 + replete iron stores point straight to Thalassemia Trait!",
            },
            {
              label:
                "Ferritin ↑↑ (720 µg/L), Serum Iron ↑↑ (41 µmol/L), TIBC normal/↓ (46 µmol/L), % Sat 89%, dimorphic RBCs (bimodal curve), Pappenheimer bodies / coarse stippling",
              nextId: "m6",
              isBestPractice: true,
              feedback:
                "Defective Mortar with Iron Overload! Sky-high ferritin/iron/% sat + dimorphic smear screams Sideroblastic Anemia (or lead/heme defect)!",
            },
          ],
        },
        m3: {
          id: "m3",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Iron Deficiency Anemia (IDA) Confirmed — Out of Bricks!",
          outcomeAction:
            "Report Stage 3 microcytic, hypochromic anemia with elevated RDW and pencil cells consistent with Iron Deficiency Anemia (Mentzer > 13, ferritin < 15–30 µg/L, ↑ TIBC, ↓ % sat). Clinicians should investigate the underlying source of blood loss (GI tract in adults/post-menopausal patients, menorrhagia, celiac malabsorption) and monitor iron therapy response via early Ret-He/reticulocyte rise followed by Hb normalization and ferritin replenishment.",
          canadaRule:
            "Choosing Wisely Canada & CAMLPR EI-1: Serum ferritin (< 15–30 µg/L) is the primary diagnostic marker of IDA; never stop at treating Hb without identifying blood loss.",
        },
        m4: {
          id: "m4",
          prompt:
            "Your patient has rheumatoid arthritis with CRP 44 mg/L, Serum Iron 6 µmol/L, TIBC 36 µmol/L, and a borderline Ferritin of 48 µg/L. How do you confirm pure ACD versus combined ACD + masked IDA?",
          analogyHint:
            "Inflammation artificially inflates ferritin—pick the 2026 biomarkers that stay truthful during inflammation!",
          options: [
            {
              label:
                "Order Soluble Transferrin Receptor (sTfR / sTfR-log Ferritin index) and inspect automated Ret-He (CHr): ↑ sTfR & Ret-He < 28 pg unmask true IDA; normal sTfR confirms pure Hepcidin-driven ACD",
              nextId: "m7",
              isBestPractice: true,
              feedback:
                "Gold-standard 2026 Canadian laboratory reasoning! sTfR ignores inflammation and Ret-He reveals real-time marrow iron supply.",
            },
            {
              label:
                "Order a hemoglobin electrophoresis for HbA₂ because low TIBC is diagnostic of beta-thalassemia minor",
              nextId: "m4",
              isBestPractice: false,
              feedback:
                "Careful! Low TIBC with low serum iron and high CRP is the signature of Hepcidin-driven inflammation (ACD), NOT beta-thalassemia minor (which has normal iron/TIBC and high RBC count!).",
            },
          ],
        },
        m5: {
          id: "m5",
          prompt:
            "Ferritin is replete (95 µg/L), RBC is 5.8 ×10¹²/L, and Mentzer Index is 11.7 (< 13). Which confirmatory testing sequence cleanly separates β-thalassemia minor from α-thalassemia trait and HbH disease?",
          analogyHint:
            "Quantify HbA₂ first on HPLC—if HbA₂ is normal despite replete ferritin, climb the alpha-thalassemia ladder!",
          options: [
            {
              label:
                "Run HPLC / Capillary Hb Electrophoresis: ↑ HbA₂ (> 3.5%) confirms β-thal minor; if HbA₂ is normal (with replete ferritin!), consider α-thal trait (DNA testing) or run 37°C Brilliant Cresyl Blue for HbH golf balls",
              nextId: "m8",
              isBestPractice: true,
              feedback:
                "Textbook Canadian hemoglobinopathy pathway! Replete ferritin also confirms you avoided the false-negative IDA suppression trap on HbA₂.",
            },
            {
              label:
                "Start oral ferrous sulfate for 3 months because target cells and normal ferritin confirm early Stage 1 IDA",
              nextId: "m5",
              isBestPractice: false,
              feedback:
                "Stop! Stage 1 IDA has LOW ferritin (< 15–30 µg/L)—never give empiric iron to a patient with normal ferritin and Mentzer < 13!",
            },
          ],
        },
        m6: {
          id: "m6",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Sideroblastic Anemia / Lead Poisoning Pathway — Confirm Prussian Blue Ringed Sideroblasts!",
          outcomeAction:
            "Flag the dimorphic smear, Pappenheimer bodies, and iron-overload panel (↑↑ ferritin/iron/% sat) for hematopathologist review (RC-5/RC-7). Confirm bone marrow Ringed Sideroblasts via Prussian Blue (Perls') stain (≥ 5 iron granules encircling ≥ 1/3 of the erythroblast nucleus). Evaluate clonal MDS-SF3B1 (WHO 2022), hereditary ALAS2 (Vit B₆ responsive), INH/alcohol exposure, AND—especially if coarse basophilic stippling is present—measure whole blood lead (µmol/L) & zinc protoporphyrin (ZPP) to rule out lead poisoning! Strictly avoid iron supplements.",
          canadaRule:
            "CAMLPR PT-3, EI-1 & RC-7: Confirm iron inclusions with Prussian Blue, correlate WHO 2022 SF3B1/MDS or blood lead (µmol/L), and prevent contraindicated iron therapy.",
        },
        m7: {
          id: "m7",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "ACD (Hepcidin-Mediated) vs. Combined ACD + IDA Resolved via 2026 Biomarkers",
          outcomeAction:
            "Report iron-restricted erythropoiesis consistent with Anemia of Chronic Disease (IL-6 → hepcidin degrading ferroportin, ↓ iron, ↓ TIBC, normal/↑ ferritin, ↑ CRP). If sTfR is elevated and Ret-He < 28 pg, alert the clinician to coexisting true IDA masked by inflammation so iron can be safely supplemented alongside treating the underlying inflammatory disorder; if sTfR is normal, primary management is treating the underlying inflammation/infection.",
          canadaRule:
            "2026 Canada Update (CAMLPR EI-1 & EI-5): Use sTfR and automated Ret-He/CHr to separate pure ACD from masked IDA when ferritin is confounded by inflammation.",
        },
        m8: {
          id: "m8",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Thalassemia Pathway Confirmed — Protect From Unnecessary Iron & Guide Genetic Counseling",
          outcomeAction:
            "If HPLC/capillary electrophoresis shows HbA₂ > 3.5% (3.5–7.0%), confirm β-thalassemia minor (remember: never rule out β-thal minor while severe IDA is untreated!). If HbA₂ and HbF are normal with replete iron, suspect 2-gene α-thalassemia trait (confirm cis --/αα vs. trans -α/-α by α-globin DNA testing for partner/prenatal screening) or perform 37°C supravital Brilliant Cresyl Blue incubation if HbH disease (3 deletions, β₄ golf balls) is suspected. Document clearly in the LIS to prevent inappropriate lifetime iron therapy!",
          canadaRule:
            "CAMLPR PT-3, PT-5 & RC-1: Confirm β-thal minor by HPLC HbA₂ > 3.5% after ruling out IDA suppression; confirm HbH via 37°C BCB and α-thal trait via molecular genetics.",
        },
      },
    },
    {
      id: "hm3-tree-2",
      title: "Normocytic Anemia (MCV 80–100 fL) Reticulocyte & Pancytopenia Triage Tree",
      subtitle:
        "Use the Reticulocyte Production Index (RPI < 2 vs. ≥ 2), WBC/PLT counts, chemistry, and critical reporting rules to triage Aplastic Anemia, CKD Renal EPO deficiency, ACD, Acute Blood Loss, and Hemolysis.",
      dacumCodes: ["EI-1", "EI-3", "EI-5", "RC-3"],
      startNodeId: "n1",
      nodes: {
        n1: {
          id: "n1",
          prompt:
            "An inpatient CBC reveals normocytic, normochromic anemia: Hb = 78 g/L, MCV = 89 fL, and MCHC = 338 g/L. What is your FIRST physiological triage step to categorize this normocytic anemia?",
          analogyHint:
            "Before guessing why the delivery fleet is shrinking, check the Bone Marrow Factory loading dock—are new reticulocyte trucks rolling out or not?",
          options: [
            {
              label:
                "Evaluate the Reticulocyte Count / Reticulocyte Production Index (RPI) and peripheral smear polychromasia to separate hypoproliferative (RPI < 2) from hyperproliferative (RPI ≥ 2) causes",
              nextId: "n2",
              isBestPractice: true,
              feedback:
                "Exact physiological triage! RPI separates bone marrow under-production (< 2) from appropriate marrow overdrive (≥ 2).",
            },
            {
              label:
                "Immediately order HPLC hemoglobin electrophoresis because normocytic anemia is most often caused by uncomplicated β-thalassemia minor",
              nextId: "n1",
              isBestPractice: false,
              feedback:
                "Hold on! β-thalassemia minor is classically MICROCYTIC (MCV 60–75 fL, Mentzer < 13), not normocytic! Always triage normocytic anemia first with the Reticulocyte Count / RPI.",
            },
          ],
        },
        n2: {
          id: "n2",
          prompt:
            "You calculate the Reticulocyte Production Index (RPI = [Retic % × (Hct ÷ 0.45)] ÷ Shift Factor) and examine smear polychromasia. Which branch does the patient fall into?",
          analogyHint:
            "RPI < 2 = Bone Marrow Factory asleep or blocked; RPI ≥ 2 = Bone Marrow Factory working overtime!",
          options: [
            {
              label:
                "RPI < 2.0 (Hypoproliferative — Low Reticulocytes, Minimal Polychromasia)",
              nextId: "n3",
              isBestPractice: true,
              feedback:
                "Hypoproliferative marrow! Now check WBCs, Platelets, smear blasts, renal chemistry, and inflammatory iron markers.",
            },
            {
              label:
                "RPI ≥ 2.0 (Hyperproliferative — Marked Reticulocytosis & Polychromasia)",
              nextId: "n4",
              isBestPractice: true,
              feedback:
                "Hyperproliferative marrow running overtime! Now separate acute blood loss recovery from hemolytic destruction.",
            },
          ],
        },
        n3: {
          id: "n3",
          prompt:
            "RPI is < 2.0 (hypoproliferative). Next, you inspect the WBC count, Platelet count, peripheral smear, and core chemistry panel. Which clinical pattern do you find?",
          analogyHint:
            "All 3 lines crashed + no blasts = Empty Factory (Aplastic); Normal WBC/PLT + ↑ creatinine + burr cells = Missing EPO (CKD); ↑ CRP + ↓ TIBC = Early ACD!",
          options: [
            {
              label:
                "PANCYTOPENIA (WBC 1.6 ×10⁹/L, ANC 0.4 ×10⁹/L, PLT 16 ×10⁹/L), ZERO blasts on smear, normal renal function",
              nextId: "n5",
              isBestPractice: true,
              feedback:
                "Empty Factory Floor! Pancytopenia with low retics and zero circulating blasts points strongly to Aplastic Anemia—and triggers immediate critical reporting!",
            },
            {
              label:
                "NORMAL WBC (6.9 ×10⁹/L) & NORMAL PLT (235 ×10⁹/L), markedly ↑ Creatinine (495 µmol/L) & ↑ Urea (27.2 mmol/L), fresh smear shows burr cells (echinocytes)",
              nextId: "n6",
              isBestPractice: true,
              feedback:
                "Missing EPO Work Order! Preserved WBC/PLT with advanced uremia and burr cells is classic Anemia of Chronic Kidney Disease!",
            },
            {
              label:
                "Normal/↑ WBC & PLT, ↑ CRP/ESR, ↓ Serum Iron (7 µmol/L), ↓ TIBC (38 µmol/L), and Normal/↑ Ferritin (210 µg/L)",
              nextId: "n7",
              isBestPractice: true,
              feedback:
                "Hepcidin Vault active early! Remember ACD commonly presents as a normocytic, normochromic hypoproliferative anemia before microcytosis develops.",
            },
          ],
        },
        n4: {
          id: "n4",
          prompt:
            "RPI is ≥ 2.0 (hyperproliferative) with prominent polychromasia and elevated automated IRF. How do you distinguish Acute Blood Loss recovery from Hemolytic Anemia?",
          analogyHint:
            "Hemorrhage loses whole RBCs out of the body (no internal breakdown waste); Hemolysis shatters RBCs inside the body (↑ indirect bilirubin, ↑ LDH, ↓ haptoglobin)!",
          options: [
            {
              label:
                "Recent GI hemorrhage/trauma 4 days ago; NORMAL indirect bilirubin, NORMAL LDH, NORMAL haptoglobin, smooth normocytic/polychromatic smear (no spherocytes/schistocytes)",
              nextId: "n8",
              isBestPractice: true,
              feedback:
                "Exact fit for post-hemorrhagic marrow recovery (days 3–5 reticulocyte surge)!",
            },
            {
              label:
                "Elevated indirect bilirubin (µmol/L), elevated LDH, markedly DECREASED haptoglobin, and smear showing spherocytes, schistocytes, or bite/sickle cells",
              nextId: "n9",
              isBestPractice: true,
              feedback:
                "Classic hemolysis breakdown signature! Time for DAT and intravascular vs. extravascular workup.",
            },
          ],
        },
        n5: {
          id: "n5",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Aplastic Anemia Suspected — Phone Critical Pancytopenia & Confirm Fatty Marrow (< 25%)",
          outcomeAction:
            "First verify tube integrity (no fibrin clots) and confirm on peripheral smear that platelet clumps and circulating blasts are absent (ruling out pseudothrombocytopenia and acute leukemia). Immediately phone critical values (ANC < 0.5 ×10⁹/L, PLT < 20 ×10⁹/L) with full read-back and LIS documentation (DACUM RC-3), refer smear to hematopathology (RC-7), and anticipate confirmatory bone marrow biopsy showing hypocellular fatty marrow (< 25% cellularity).",
          canadaRule:
            "CAMLPR EI-1, RC-3 & RC-7: Immediately verify and phone critical pancytopenia with read-back; Aplastic Anemia is confirmed by hypocellular fatty marrow (< 25%) without blasts.",
        },
        n6: {
          id: "n6",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Anemia of Chronic Kidney Disease (Renal EPO Deficiency) Confirmed",
          outcomeAction:
            "Correlate normocytic, normochromic hypoproliferative anemia (RPI < 2, preserved WBC/PLT) with elevated serum creatinine (µmol/L), elevated urea (mmol/L), and true in-vivo echinocytes (burr cells) on a fresh smear (< 2 h old). Clinicians treat with recombinant erythropoiesis-stimulating agents (EPO/ESAs) and monitor iron availability using ferritin, % saturation, and Ret-He (CHr) to ensure adequate iron supply during EPO-driven erythropoiesis.",
          canadaRule:
            "CAMLPR EI-1 & EI-5: Correlate CBC indices and fresh smear burr cells with renal chemistry (µmol/L creatinine, mmol/L urea) and monitor Ret-He during EPO therapy.",
        },
        n7: {
          id: "n7",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Early Normocytic Anemia of Chronic Disease (Hepcidin-Driven)",
          outcomeAction:
            "Report hypoproliferative normocytic anemia consistent with Anemia of Chronic Disease / Inflammation (IL-6 → hepcidin traps iron in macrophages: ↓ iron, ↓ TIBC, normal/↑ ferritin, ↑ CRP). Remember that ACD starts normocytic and may later progress to mild microcytosis; if ferritin is borderline (30–100 µg/L), recommend sTfR and Ret-He to exclude masked iron deficiency.",
          canadaRule:
            "CAMLPR EI-1 & EI-5: Recognize early ACD as a leading cause of hypoproliferative normocytic anemia alongside CKD and marrow failure.",
        },
        n8: {
          id: "n8",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Acute Blood Loss (Post-Hemorrhagic Recovery Anemia) Confirmed",
          outcomeAction:
            "Verify clinical hemorrhage timeline and delta checks (EI-5): recall that at hours 0–6 after acute blood loss, Hb/Hct appear deceptively normal due to proportional RBC/plasma loss; over 24–48 h, interstitial fluid shifts cause normocytic hemodilution anemia; by days 3–5, marrow EPO response drives RPI ≥ 2, polychromasia, mild transient macrocytosis, and often reactive leukocytosis/thrombocytosis—with normal bilirubin, LDH, and haptoglobin!",
          canadaRule:
            "CAMLPR EI-5: Always interpret acute-bleed Hb/Hct delta checks against fluid resuscitation and time since hemorrhage—normal Hb at hour 2 never rules out major blood loss!",
        },
        n9: {
          id: "n9",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Hyperproliferative Hemolytic Anemia — Escalate to DAT & Hemolysis Workup (Module HM-4)",
          outcomeAction:
            "Flag the smear poikilocytes (especially STAT alert for schistocytes signaling MAHA/DIC/TTP!) and correlate elevated indirect bilirubin (µmol/L), elevated LDH, and depleted haptoglobin with Direct Antiglobulin Test (DAT), urine hemosiderin/hemoglobin (intravascular hemolysis), G6PD/membrane studies, or hemoglobinopathy HPLC as covered in Hematology Module 4.",
          canadaRule:
            "CAMLPR EI-1, RC-3 & RC-5: Immediately escalate schistocytes/MAHA and correlate hemolysis biomarkers with DAT and transfusion safety.",
        },
      },
    },
  ],
  cheatSheet: [
    {
      category: "4-Way Microcytic Iron Studies Table (MCV < 80 fL)",
      rule: "Use House-Building logic instead of blind memorization: IDA = Out of Bricks; ACD = Locked Vault; Thalassemia = Missing Blueprint; Sideroblastic = Defective Mortar.",
      siValue:
        "IDA: Fe ↓, Ferritin ↓↓, TIBC ↑↑, %Sat ↓↓ | ACD: Fe ↓, Ferritin N/↑, TIBC ↓, %Sat ↓/N | Thal: Fe N/↑, Ferritin N/↑, TIBC N, RBC ↑↑ | Sideroblastic: Fe ↑↑, Ferritin ↑↑, TIBC N/↓, %Sat ↑↑",
      examTrap:
        "ONLY IDA raises TIBC (empty transferrin delivery trucks)! ACD LOWERS TIBC (transferrin is a negative acute-phase reactant), and Sideroblastic Anemia mimics iron overload!",
    },
    {
      category: "Mentzer Index & RDW Discrimination",
      rule: "Instant CBC screening ratio separating IDA from Thalassemia Trait before confirmatory iron/HPLC results arrive.",
      siValue:
        "Mentzer = MCV (fL) ÷ RBC (×10¹²/L) | > 13 + ↑↑ RDW → IDA (low RBC, variable sizes) | < 13 + Normal RDW → Thalassemia Trait (↑ RBC > 5.5 ×10¹²/L, uniform small cells)",
      examTrap:
        "Mentzer Index is a screening clue—NOT standalone confirmation! If a thalassemia trait patient develops coexisting IDA, RDW rises and Mentzer can drift above 13; always verify with ferritin and HPLC!",
    },
    {
      category: "3 Sequential Stages of Iron Deficiency",
      rule: "Iron depletion unfolds predictably from warehouse → delivery trucks → factory product.",
      siValue:
        "Stage 1 (Storage): ↓ Ferritin FIRST (< 15–30 µg/L; Hb/MCV normal) → Stage 2 (Transport): ↓ Fe, ↑ TIBC, ↓ %Sat (< 15%), ↑ ZPP, ↓ Ret-He → Stage 3 (Functional): ↓ Hb, ↓ MCV (< 80 fL), ↓ MCHC (< 320 g/L), ↑ RDW, pencil cells",
      examTrap:
        "Serum Ferritin drops FIRST in Stage 1 before serum iron, TIBC, MCV, or hemoglobin ever turn abnormal! Don't pick serum iron or MCV as the earliest sensitive marker!",
    },
    {
      category: "Alpha-Thalassemia 1–4 Gene Deletion Ladder (Chr 16)",
      rule: "Normal genotype = αα/αα (4 genes). Severity scales directly with number of deleted α-globin genes.",
      siValue:
        "1 del (-α/αα): Silent (normal CBC/HPLC) | 2 del (--/αα cis or -α/-α trans): α-Thal Trait (MCV ↓, Mentzer < 13, NORMAL HbA₂!) | 3 del (--/-α): HbH Disease (β₄, BCB 37°C golf balls) | 4 del (--/--): Hb Bart's (γ₄, hydrops fetalis)",
      examTrap:
        "2-gene α-Thalassemia Trait has a COMPLETELY NORMAL adult HbA₂ and HbF on HPLC! Never expect elevated HbA₂ in α-thalassemia—and remember cis (--/αα) carries fetal Hb Bart's risk!",
    },
    {
      category: "Beta-Thalassemia Minor vs. Major & HbA₂ / HbF (Chr 11)",
      rule: "Mostly point mutations (β⁺ reduced / β⁰ absent) reducing β-globin synthesis → α chains pair with δ (↑ HbA₂) or γ (↑ HbF).",
      siValue:
        "β-Thal Minor (β/β⁰): Mild anemia (Hb 100–130 g/L), MCV 60–75 fL, ↑ RBC, Mentzer < 13, CONFIRMED by ↑ HbA₂ (> 3.5%) on HPLC | β-Thal Major (β⁰/β⁰): Presents > 6 mo, Hb < 60 g/L, ↑↑ HbF (60–95%+), nRBCs, transfusion iron overload",
      examTrap:
        "Severe coexisting IDA suppresses HbA₂ synthesis into the normal range, causing a FALSE-NEGATIVE β-thalassemia minor screen! Always check/replete ferritin before excluding β-thal trait!",
    },
    {
      category: "Sideroblastic Anemia & Lead Poisoning",
      rule: "Defective mitochondrial heme synthesis traps iron in perinuclear mitochondria → iron overload + dimorphic RBCs.",
      siValue:
        "Prussian Blue Ringed Sideroblasts: ≥ 5 iron granules encircling ≥ 1/3 of erythroblast nucleus | Lead blocks: δ-ALA dehydratase & ferrochelatase (↑ ZPP) + pyrimidine 5'-nucleotidase (coarse basophilic stippling)",
      examTrap:
        "Hereditary X-linked ALAS2 deficiency and isoniazid (INH) drug toxicity both involve Vitamin B₆ (pyridoxine) cofactor; clonal adult cases are WHO 2022 MDS-SF3B1; NEVER give iron supplements!",
    },
    {
      category: "Normocytic Anemias (MCV 80–100 fL): RPI < 2 vs. RPI ≥ 2",
      rule: "Always triage normocytic anemia first by Reticulocyte Production Index: RPI = [Retic % × (Hct ÷ 0.45)] ÷ Maturation Shift Factor.",
      siValue:
        "RPI < 2 (Hypoproliferative): Aplastic Anemia (pancytopenia, fatty marrow < 25%, NO blasts), CKD (↓ EPO, ↑ creatinine µmol/L, burr cells, normal WBC/PLT), Early ACD | RPI ≥ 2 (Hyperproliferative): Acute Hemorrhage (days 3–5), Hemolysis",
      examTrap:
        "Acute Blood Loss Trap: Initial 0–6 h Hb & Hct look DECEPTIVELY NORMAL (proportional RBC/plasma loss) until 24–48 h hemodilution reveals normocytic anemia and days 3–5 retics surge!",
    },
    {
      category: "Canadian SI Iron Ranges & 2026 Ret-He / sTfR Update",
      rule: "Master exact Canadian SI units and modern diagnostic stewardship for separating IDA from ACD.",
      siValue:
        "Hb: 120–160 (F) / 135–175 (M) g/L | Ferritin: 15–300 µg/L (< 15–30 = IDA) | Serum Iron: 10–30 µmol/L | TIBC: 45–75 µmol/L | %Sat: 20–50% | Ret-He (CHr): < 28 pg = iron-restricted erythropoiesis",
      examTrap:
        "2026 Canada Update: Choosing Wisely Canada prioritizes ferritin-first testing (skipping routine diurnal serum iron/TIBC in simple cases). When inflammation obscures ferritin, sTfR (↑ IDA, normal pure ACD) and Ret-He (< 28 pg) confirm true iron deficiency!",
      is2026Update: true,
    },
  ],
  questions: [
    {
      id: "hm3-q1",
      discipline: "hematology",
      moduleId: "hm-3",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "foundational",
      is2026Update: true,
      canadaUpdateNote:
        "Choosing Wisely Canada recommends Serum Ferritin (µg/L) alone as the preferred first-line test for uncomplicated suspected iron deficiency rather than reflex full iron/TIBC panels.",
      stem: "A 29-year-old woman with heavy menstrual bleeding is evaluated for early Stage 1 iron deficiency before overt anemia develops. Which Canadian SI laboratory test drops FIRST as the most sensitive indicator of depleted iron stores, and aligns with Choosing Wisely Canada first-line testing stewardship?",
      options: [
        "Serum Ferritin (µg/L), which reflects reticuloendothelial iron stores and falls below 15–30 µg/L before serum iron, TIBC, MCV, or hemoglobin change",
        "Mean Corpuscular Volume (MCV, fL), which falls below 70 fL prior to any change in bone marrow iron stores",
        "Serum Iron (µmol/L) drawn at any time of day, because serum iron has zero diurnal variation and reflects total body stores",
        "Hemoglobin concentration (g/L), which is the earliest sensitive indicator of Stage 1 storage iron depletion",
      ],
      correctIndex: 0,
      analogyRationale:
        "In our House-Building Crew analogy, Stage 1 Storage Depletion empties the brick warehouse (Serum Ferritin in µg/L) FIRST while blood hemoglobin and MCV still look completely normal! Choosing Wisely Canada specifically endorses ferritin-first testing for uncomplicated suspected IDA because serum iron fluctuates dramatically across the day.",
      distractorNotes: [
        "MCV only drops late in Stage 3 (Functional Depletion) after iron stores and transport iron have already been exhausted.",
        "Serum iron (µmol/L) drops in Stage 2 (after ferritin) and exhibits significant diurnal and dietary variation, making it unsuitable as a standalone first-line screen.",
        "Hemoglobin (g/L) remains within reference limits throughout Stage 1 storage depletion and only falls during frank functional IDA (Stage 3).",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, PT-5); Choosing Wisely Canada Iron Deficiency Guidelines; Rodak's Hematology (2026 Canadian SI Units).",
    },
    {
      id: "hm3-q2",
      discipline: "hematology",
      moduleId: "hm-3",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "case",
      stem: "A 54-year-old man with chronic occult GI bleeding has the following Canadian SI lab results: Hb = 82 g/L, RBC = 3.7 ×10¹²/L, MCV = 66 fL, MCHC = 285 g/L, RDW = 19.6%, Serum Ferritin = 7 µg/L, Serum Iron = 4 µmol/L, TIBC = 86 µmol/L, and Transferrin Saturation = 5%. The smear shows microcytes, hypochromia, and elongated pencil cells. What is the Mentzer Index and primary diagnosis?",
      options: [
        "Mentzer Index = 11.2 (< 13); Beta-Thalassemia Minor",
        "Mentzer Index = 17.8 (> 13); Stage 3 Iron Deficiency Anemia (IDA)",
        "Mentzer Index = 17.8 (> 13); Anemia of Chronic Disease (ACD)",
        "Mentzer Index = 14.5 (> 13); Hereditary Sideroblastic Anemia",
      ],
      correctIndex: 1,
      analogyRationale:
        "Calculate Mentzer Index = MCV (66 fL) ÷ RBC (3.7 ×10¹²/L) = 17.8 (> 13)! Pair Mentzer > 13 with classic Out-of-Bricks iron studies—very low ferritin (7 µg/L), low serum iron (4 µmol/L), markedly ELEVATED TIBC (86 µmol/L = empty transferrin trucks!), 5% saturation, high RDW (19.6%), and pencil cells—and you have textbook Stage 3 Iron Deficiency Anemia!",
      distractorNotes: [
        "66 ÷ 3.7 equals 17.8 (not 11.2), and beta-thalassemia minor presents with normal/elevated ferritin, normal TIBC, elevated RBC count, and normal RDW.",
        "Anemia of Chronic Disease displays LOW TIBC (< 45 µmol/L) and normal/elevated ferritin—never a ferritin of 7 µg/L with a TIBC of 86 µmol/L!",
        "Sideroblastic anemia shows iron overload (↑↑ ferritin, ↑↑ serum iron, ↑↑ % saturation), the exact mirror opposite of this patient's iron panel.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3); ML 7111 Topic Checklist (Microcytic Anemias — Iron Deficiency); Elsevier MLS Review Ch. 2.",
    },
    {
      id: "hm3-q3",
      discipline: "hematology",
      moduleId: "hm-3",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "applied",
      stem: "A patient with active systemic lupus erythematosus and chronic inflammation develops microcytic anemia (Hb = 102 g/L, MCV = 76 fL) with Serum Iron = 6 µmol/L, TIBC = 34 µmol/L, and Serum Ferritin = 265 µg/L. Which hepatic regulatory hormone mediates this iron-trapping pattern, and what is its exact mechanism?",
      options: [
        "Erythropoietin (EPO); stimulates excess ferroportin expression on macrophages to dump iron into plasma",
        "Transferrin; chelates dietary iron inside enterocytes and excretes it into urine",
        "Hepcidin (induced by IL-6); binds and degrades ferroportin on macrophages and enterocytes, locking iron inside storage vaults and lowering plasma iron and TIBC",
        "Ferrochelatase; blocks iron from binding protoporphyrin IX inside bone marrow mitochondria",
      ],
      correctIndex: 2,
      analogyRationale:
        "Meet Security Guard HEPCIDIN! Inflammatory cytokines (especially IL-6) stimulate hepatic hepcidin secretion, which binds and degrades ferroportin exit channels on macrophages and gut enterocytes. Iron bricks remain locked inside macrophages (normal/high ferritin, positive acute-phase reactant), serum iron falls, and TIBC drops (transferrin is a negative acute-phase reactant)!",
      distractorNotes: [
        "Erythropoietin is produced by the kidney to stimulate RBC production; it actually suppresses hepcidin rather than locking iron inside macrophages.",
        "Transferrin is the plasma iron transport protein (measured as TIBC); it decreases during chronic inflammation and does not excrete iron into urine.",
        "Ferrochelatase is the final mitochondrial heme-synthesis enzyme inhibited in lead poisoning/sideroblastic anemia, which produces iron overload (↑↑ serum iron and % sat), not low serum iron and low TIBC.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1); ML 7111 Topic Checklist (Anemia of Chronic Disease); Rodak's Hematology (Iron Metabolism & Hepcidin).",
    },
    {
      id: "hm3-q4",
      discipline: "hematology",
      moduleId: "hm-3",
      dacumDomain: "EI",
      dacumCode: "EI-5",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "Modern 2026 Canadian laboratories utilize Soluble Transferrin Receptor (sTfR) and automated Reticulocyte Hemoglobin Content (Ret-He / CHr) to resolve combined IDA + ACD when inflammation confounds ferritin.",
      stem: "A 61-year-old patient with severe rheumatoid arthritis (CRP = 58 mg/L) has Hb = 94 g/L, MCV = 77 fL, Serum Iron = 5 µmol/L, TIBC = 44 µmol/L, and a borderline Serum Ferritin of 52 µg/L. Because ferritin rises as an acute-phase reactant, which pair of 2026 Canadian biomarkers BEST confirms coexisting TRUE iron deficiency masked by chronic inflammation?",
      options: [
        "Decreased Soluble Transferrin Receptor (sTfR) and elevated Reticulocyte Hemoglobin Content (Ret-He > 36 pg)",
        "Elevated HbA₂ (4.9%) on HPLC and positive Brilliant Cresyl Blue golf-ball inclusions",
        "Markedly elevated serum creatinine (µmol/L) and abundant burr cells on fresh smear",
        "Elevated Soluble Transferrin Receptor (sTfR — unaffected by inflammation) and decreased Reticulocyte Hemoglobin Content (Ret-He / CHr < 28 pg)",
      ],
      correctIndex: 3,
      analogyRationale:
        "When inflammation pushes ferritin artificially up into the 30–100 µg/L gray zone, two 2026 Canadian biomarkers cut right through the fog! Soluble Transferrin Receptor (sTfR) rises sharply whenever erythroid precursors genuinely starve for iron and is UNAFFECTED by inflammation (staying normal in pure ACD), while automated Ret-He / CHr < 28 pg proves real-time iron-restricted hemoglobinization in newly minted reticulocytes!",
      distractorNotes: [
        "True iron deficiency RAISES sTfR (as erythroid cells upregulate iron receptors) and LOWERS Ret-He (< 28 pg)—the opposite directions!",
        "Elevated HbA₂ identifies β-thalassemia minor, and BCB golf-ball inclusions identify HbH disease—neither resolves masked IDA inside rheumatoid arthritis.",
        "Elevated creatinine and burr cells point to chronic kidney disease (EPO deficiency), which does not distinguish pure ACD from combined IDA + ACD.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-5, PT-5); 2026 Canadian Iron Diagnostics & Choosing Wisely Stewardship Standards.",
    },
    {
      id: "hm3-q5",
      discipline: "hematology",
      moduleId: "hm-3",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "case",
      stem: "An asymptomatic 34-year-old Mediterranean-ancestry patient undergoes routine pre-employment CBC testing: Hb = 114 g/L, RBC = 5.9 ×10¹²/L, MCV = 65 fL, RDW = 13.1%, Serum Ferritin = 88 µg/L, and TIBC = 56 µmol/L. Peripheral smear shows microcytosis, target cells, and mild basophilic stippling. What is the Mentzer Index and the MOST definitive confirmatory test?",
      options: [
        "Mentzer = 17.5; confirm with bone marrow Prussian Blue stain for ringed sideroblasts",
        "Mentzer = 11.0; confirm with Serum Vitamin B12 and methylmalonic acid",
        "Mentzer = 11.0 (< 13); confirm Beta-Thalassemia Minor via HPLC / Capillary Electrophoresis showing elevated HbA₂ (> 3.5%)",
        "Mentzer = 11.0 (< 13); start empiric oral iron for 6 months and re-check ferritin",
      ],
      correctIndex: 2,
      analogyRationale:
        "Mentzer Index = 65 fL ÷ 5.9 ×10¹²/L = 11.0 (< 13)! High RBC count (5.9 ×10¹²/L), uniform microcytosis (normal RDW 13.1%), target cells, basophilic stippling, and replete ferritin (88 µg/L) are the textbook Missing-Blueprint signature of Thalassemia Trait. In Canadian labs, Cation-Exchange HPLC or Capillary Electrophoresis confirms β-thalassemia minor by demonstrating ELEVATED HbA₂ (> 3.5%, typically 3.5–7.0%)!",
      distractorNotes: [
        "65 ÷ 5.9 equals 11.0 (not 17.5), and normal ferritin with uniform microcytes (normal RDW) does not fit dimorphic iron-overloaded sideroblastic anemia.",
        "Vitamin B12 and methylmalonic acid diagnose macrocytic megaloblastic anemia (MCV > 100 fL), not microcytic thalassemia trait.",
        "Ferritin is already completely normal (88 µg/L)—never prescribe empiric iron to a patient with thalassemia trait and replete iron stores!",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, PT-5); ML 7111 Topic Checklist (Thalassemias); Polansky & Elsevier MLS Review.",
    },
    {
      id: "hm3-q6",
      discipline: "hematology",
      moduleId: "hm-3",
      dacumDomain: "EI",
      dacumCode: "EI-5",
      difficulty: "applied",
      stem: "A patient with suspected β-thalassemia minor has a borderline normal HbA₂ of 3.1% on HPLC while concurrently experiencing severe Iron Deficiency Anemia (Serum Ferritin = 5 µg/L, Hb = 78 g/L). Why should the technologist flag this method limitation before ruling out β-thalassemia minor?",
      options: [
        "Severe iron deficiency suppresses δ-globin / HbA₂ synthesis into the normal range, causing a FALSE-NEGATIVE β-thalassemia minor screen; iron stores must be repleted and HPLC repeated",
        "Severe iron deficiency artificially doubles HbA₂ above 10%, causing a false-positive β-thalassemia diagnosis",
        "Severe iron deficiency converts β-thalassemia minor into 4-gene α-thalassemia (Hb Bart's)",
        "HPLC cannot measure HbA₂ whenever hemoglobin is below 120 g/L due to sample viscosity",
      ],
      correctIndex: 0,
      analogyRationale:
        "This is a famous CAMLPR method-limitation trap (DACUM PT-5 / EI-5)! Because δ-globin chain pairing into HbA₂ (α₂δ₂) is disproportionately blunted when iron is severely depleted, untreated IDA can drag a β-thalassemia minor patient's HbA₂ down from ~4.5% into the normal 2.5–3.2% range! Always correlate ferritin with HPLC and repeat HbA₂ quantification after iron repletion.",
      distractorNotes: [
        "Iron deficiency lowers—never elevates—HbA₂! (Note: megaloblastic B12/folate deficiency or hyperthyroidism can mildly raise HbA₂, not IDA.)",
        "Acquired iron deficiency cannot alter inherited α-globin genes on chromosome 16.",
        "HPLC accurately separates hemoglobin fractions across wide hemoglobin concentrations; the error here is physiological suppression of HbA₂ by iron deficiency.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-5, EI-5); Canadian Hemoglobinopathy Laboratory Practice Guidelines; Rodak's Hematology.",
    },
    {
      id: "hm3-q7",
      discipline: "hematology",
      moduleId: "hm-3",
      dacumDomain: "PT",
      dacumCode: "PT-3",
      difficulty: "case",
      stem: "A 26-year-old patient with 3-gene deletion α-thalassemia (--/-α, Hemoglobin H disease) has Hb = 88 g/L, MCV = 64 fL, splenomegaly, and excess unstable β₄ tetramers. Which special staining protocol reveals the classic dimpled 'golf-ball' precipitated HbH inclusions?",
      options: [
        "Routine methanol-fixed Wright-Giemsa stain buffered at pH 6.8",
        "Supravital Brilliant Cresyl Blue (BCB) incubated with living whole blood at 37°C",
        "Prussian Blue (Perls') iron stain on an air-dried peripheral smear",
        "Sudan Black B cytochemical stain counterstained with safranin",
      ],
      correctIndex: 1,
      analogyRationale:
        "With 3 of 4 α-globin genes deleted (--/-α), excess β chains assemble into unstable β₄ tetramers (Hemoglobin H). Incubating LIVING, unfixed RBCs with supravital Brilliant Cresyl Blue (BCB) at 37°C (typically 1–2 hours) causes HbH to precipitate uniformly as hundreds of tiny greenish-blue dimples resembling a GOLF BALL!",
      distractorNotes: [
        "Routine methanol-fixed Wright-Giemsa does NOT precipitate HbH golf-ball inclusions (it shows microcytosis, target cells, and polychromasia).",
        "Prussian Blue stains non-heme iron (Pappenheimer bodies and bone marrow ringed sideroblasts), not β₄ hemoglobin tetramers.",
        "Sudan Black B stains lipids in myeloid leukocyte primary granules (AML), not RBC hemoglobin inclusions.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-3, PT-10); ML 7111 Topic Checklist (Supravital Stains & Alpha-Thalassemias); Harr MLS Review.",
    },
    {
      id: "hm3-q8",
      discipline: "hematology",
      moduleId: "hm-3",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "foundational",
      stem: "Compare the two ends of the Chromosome 16 α-thalassemia gene-deletion spectrum: a carrier with 2 deleted genes (α-thalassemia trait) versus a fetus with all 4 α-globin genes deleted (--/--). Which pairing accurately describes BOTH conditions?",
      options: [
        "2 deletions = HbA₂ > 5.0% on adult HPLC; 4 deletions = HbS polymerization causing vaso-occlusive crisis",
        "2 deletions = completely normal MCV and RBC count; 4 deletions = mild asymptomatic anemia diagnosed in adulthood",
        "2 deletions = HbH golf-ball inclusions in 80% of cells; 4 deletions = β₄ tetramers with abnormally LOW oxygen affinity",
        "2 deletions = mild microcytosis (Mentzer < 13) with NORMAL adult HbA₂/HbF; 4 deletions = Hemoglobin Bart's (γ₄ tetramers) with extremely HIGH oxygen affinity causing lethal hydrops fetalis",
      ],
      correctIndex: 3,
      analogyRationale:
        "Climb the 4-rung α-thalassemia ladder cleanly! Two deletions (--/αα cis or -α/-α trans) = α-thalassemia trait with mild microcytosis, Mentzer < 13, and COMPLETELY NORMAL adult HbA₂ and HbF (diagnosis of exclusion / DNA testing). Four deletions (--/--) = zero α chains, leaving fetal γ chains to form γ₄ tetramers (Hemoglobin Bart's) whose sky-high O₂ affinity prevents O₂ unloading to fetal tissues, causing severe hypoxia and hydrops fetalis!",
      distractorNotes: [
        "Elevated HbA₂ (> 3.5%) is the hallmark of β-thalassemia minor (not α-thal trait!), and HbS is a qualitative β-chain point mutation.",
        "1-gene deletion (silent carrier) has a normal MCV/CBC; 4-gene deletion (--/--) is fatal in utero or neonatally without intrauterine transfusion, never mild adult anemia.",
        "HbH (β₄) occurs with 3 deletions (not 2), and Hb Bart's is γ₄ with pathologically HIGH (not low!) oxygen affinity.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1); ML 7111 Topic Checklist (Alpha-Thalassemia All Four Types); Rodak's Hematology.",
    },
    {
      id: "hm3-q9",
      discipline: "hematology",
      moduleId: "hm-3",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "case",
      stem: "A 9-month-old infant presents with severe pallor, failure to thrive, hepatosplenomegaly, Hb = 54 g/L, MCV = 61 fL, marked poikilocytosis with abundant target cells, teardrops, and 45 nRBCs/100 WBCs. HPLC demonstrates HbF = 91%, HbA₂ = 4.2%, and HbA = 0%. What is the diagnosis and why did symptoms appear after 6 months of age?",
      options: [
        "Alpha-Thalassemia Silent Carrier; symptoms start when maternal IgG antibodies cross the placenta",
        "Iron Deficiency Anemia; symptoms start because HbF cannot bind dietary iron after 6 months",
        "Beta-Thalassemia Major (Cooley's Anemia, β⁰/β⁰); newborns are initially protected by fetal HbF (α₂γ₂) until the physiologic γ-to-β globin switch fails around 6 months, leading to severe transfusion-dependent anemia requiring iron chelation",
        "Congenital Aplastic Anemia; symptoms start because fetal hepatic hematopoiesis switches to the spleen at 6 months",
      ],
      correctIndex: 2,
      analogyRationale:
        "Classic Cooley's Anemia (β⁰/β⁰ β-Thalassemia Major)! In utero and early infancy, α₂γ₂ (HbF) supplies oxygen normally so the baby looks healthy at birth. Around 6 months of age, γ-chain synthesis naturally switches off—and because BOTH β-globin genes are broken, HbA cannot be made (0%), leaving 91% HbF, massive ineffective erythropoiesis (nRBCs, bone expansion), and lifelong transfusion dependence requiring iron chelation to prevent fatal secondary hemochromatosis!",
      distractorNotes: [
        "α-Thalassemia silent carriers are completely asymptomatic with normal CBCs throughout life.",
        "Iron deficiency anemia never eliminates HbA (0%) or drives HbF to 91%!",
        "Aplastic anemia presents with pancytopenia and an empty hypocellular marrow without 45 nRBCs/100 WBCs or 91% HbF.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3); ML 7111 Topic Checklist (Beta-Thalassemia Major); Elsevier MLS Review Ch. 2.",
    },
    {
      id: "hm3-q10",
      discipline: "hematology",
      moduleId: "hm-3",
      dacumDomain: "PT",
      dacumCode: "PT-3",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "Under the WHO 5th Ed. (2022) classification, clonal adult myelodysplastic sideroblastic anemia is genetically defined as 'MDS with low blasts and SF3B1 mutation' alongside Prussian Blue ringed sideroblast confirmation.",
      stem: "A 71-year-old man has Hb = 86 g/L, MCV = 78 fL, RDW = 21.4% (bimodal RBC histogram), Serum Ferritin = 780 µg/L, Serum Iron = 42 µmol/L, TIBC = 48 µmol/L (88% saturation), and a dimorphic peripheral smear containing Pappenheimer bodies. What bone marrow stain and morphological threshold confirm Sideroblastic Anemia?",
      options: [
        "Prussian Blue (Perls') stain showing Ringed Sideroblasts defined by ≥ 5 turquoise iron granules encircling at least one-third (1/3) of the erythroblast nucleus (associated with WHO 2022 MDS-SF3B1, X-linked ALAS2/Vit B₆, or INH/alcohol)",
        "Wright-Giemsa stain showing single purple nuclear DNA Howell-Jolly bodies inside mature RBCs",
        "Myeloperoxidase (MPO) stain showing ≥ 20% Auer-rod-positive myeloblasts",
        "New Methylene Blue supravital stain showing Heinz bodies attached to the outer RBC membrane",
      ],
      correctIndex: 0,
      analogyRationale:
        "Defective Mortar + Iron Overload! Sky-high ferritin (780 µg/L), high serum iron (42 µmol/L), 88% saturation, dimorphic RBCs, and Pappenheimer bodies scream Sideroblastic Anemia. Confirmation requires a bone marrow aspirate stained with Prussian Blue (Perls') demonstrating Ringed Sideroblasts: ≥ 5 iron granules ringing ≥ 1/3 of the erythroblast nucleus (and in older adults, evaluate WHO 2022 SF3B1 mutation for clonal MDS)!",
      distractorNotes: [
        "Howell-Jolly bodies are nuclear DNA remnants on Wright-Giemsa associated with asplenia, not mitochondrial iron rings.",
        "MPO-positive Auer rods diagnose Acute Myeloid Leukemia (AML), not sideroblastic iron-overload anemia.",
        "New Methylene Blue Heinz bodies are denatured hemoglobin in G6PD deficiency, not iron-loaded perinuclear mitochondria.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-3, PT-10, EI-1); WHO 5th Ed. (2022) Myelodysplastic Neoplasms; ML 7111 Sideroblastic Anemia.",
    },
    {
      id: "hm3-q11",
      discipline: "hematology",
      moduleId: "hm-3",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "case",
      stem: "A 4-year-old child living in an older renovating home develops abdominal colic, irritability, Hb = 90 g/L, MCV = 73 fL, elevated Zinc Protoporphyrin (ZPP), elevated whole blood lead (µmol/L), and prominent COARSE basophilic stippling on the Wright-Giemsa smear. Which exact enzymes are inhibited by lead to produce both the heme defect and coarse basophilic stippling?",
      options: [
        "Glucose-6-phosphate dehydrogenase (G6PD) and pyruvate kinase",
        "δ-ALA dehydratase and ferrochelatase (blocking heme synthesis → ↑ ZPP), PLUS pyrimidine 5'-nucleotidase (halting ribosomal RNA degradation → coarse basophilic stippling)",
        "Myeloperoxidase (MPO) and leukocyte alkaline phosphatase (LAP)",
        "Carbonic anhydrase and superoxide dismutase inside mature erythrocytes",
      ],
      correctIndex: 1,
      analogyRationale:
        "Lead sabotages BOTH our mortar mixer and our RNA cleanup crew! Blocking cytosolic δ-ALA dehydratase and mitochondrial ferrochelatase prevents Fe²⁺ from entering protoporphyrin IX (spiking Zinc Protoporphyrin / FEP), while blocking pyrimidine 5'-nucleotidase prevents normal ribosomal RNA breakdown—leaving prominent COARSE basophilic stippling across microcytic RBCs on Wright-Giemsa!",
      distractorNotes: [
        "G6PD and pyruvate kinase are inherited RBC metabolic enzyme deficiencies causing normocytic hemolytic anemias (bite cells / burr cells), not lead poisoning.",
        "MPO and LAP are leukocyte granule enzymes unrelated to RBC heme synthesis or basophilic stippling.",
        "Carbonic anhydrase handles CO₂ transport; it is not the target responsible for elevated ZPP and coarse basophilic stippling in lead toxicity.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, PT-10); ML 7111 Topic Checklist (Lead Poisoning); Rodak's & Harr MLS Review.",
    },
    {
      id: "hm3-q12",
      discipline: "hematology",
      moduleId: "hm-3",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "case",
      stem: "A 46-year-old solvent-plant worker with chronic benzene exposure presents with fatigue, gum bleeding, and fever. CBC shows Hb = 74 g/L, MCV = 90 fL, WBC = 1.6 ×10⁹/L (ANC = 0.35 ×10⁹/L), PLT = 14 ×10⁹/L, and Reticulocyte Count = 0.2% (RPI = 0.1). The smear shows sparse normal-appearing cells with ZERO blasts, and bone marrow biopsy cellularity is 15% (replaced by adipose tissue). What is the diagnosis?",
      options: [
        "Acute Myeloid Leukemia (AML) with hypercellular marrow packed with myeloblasts",
        "Anemia of Chronic Kidney Disease secondary to decreased renal EPO secretion",
        "Hereditary Spherocytosis with compensated hyperproliferative hemolysis",
        "Aplastic Anemia — hematopoietic stem cell failure causing pancytopenia, low RPI (< 2), no circulating blasts, and a hypocellular fatty marrow (< 25% cellularity)",
      ],
      correctIndex: 3,
      analogyRationale:
        "Textbook Empty Factory Floor! Benzene exposure wiped out CD34+ hematopoietic stem cells, crashing ALL THREE cell lines (pancytopenia: Hb 74 g/L, ANC 0.35 ×10⁹/L, PLT 14 ×10⁹/L) with minimal reticulocytes (RPI 0.1), ZERO circulating blasts, and a diagnostic hypocellular fatty bone marrow biopsy (< 25% cellularity — here 15%)!",
      distractorNotes: [
        "AML presents with ≥ 20% blasts and a typically HYPERCELLULAR marrow packed with malignant cells—not a 15% fatty marrow with zero blasts!",
        "Anemia of CKD reduces RBCs via ↓ EPO while leaving WBCs and Platelets normal (never severe pancytopenia with a 15% fatty marrow!).",
        "Hereditary spherocytosis is a hyperproliferative hemolytic anemia (RPI ≥ 2–3, ↑ MCHC, spherocytes) with preserved WBCs and platelets.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3); ML 7111 Topic Checklist (Aplastic Anemia); Elsevier MLS Review Ch. 2.",
    },
    {
      id: "hm3-q13",
      discipline: "hematology",
      moduleId: "hm-3",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "case",
      stem: "A 66-year-old patient with Stage 5 chronic kidney disease has Hb = 88 g/L, MCV = 88 fL, MCHC = 336 g/L, WBC = 6.8 ×10⁹/L, PLT = 240 ×10⁹/L, RPI = 0.6, Serum Creatinine = 540 µmol/L, and Urea = 28.5 mmol/L. A fresh EDTA smear prepared 25 minutes after draw shows frequent echinocytes (burr cells). What is the primary pathophysiology of this anemia?",
      options: [
        "Autoimmune destruction of CD34+ bone marrow stem cells causing trilineage marrow aplasia",
        "Quantitative deletion of three α-globin genes forming precipitated β₄ tetramers",
        "Decreased renal erythropoietin (EPO) production by damaged peritubular cells (plus uremia-shortened RBC survival), causing hypoproliferative normocytic anemia with preserved WBC and platelet counts",
        "Intravascular fibrin-strand shearing causing microangiopathic hemolysis with RPI > 4",
      ],
      correctIndex: 2,
      analogyRationale:
        "Missing EPO Factory Work Orders! Damaged kidneys stop producing Erythropoietin (EPO), starving erythroid progenitors so RPI stays < 2 (0.6) with a normocytic, normochromic anemia and uremic burr cells (true in-vivo echinocytes on a fresh < 2 h smear!). Crucially, WBC (6.8 ×10⁹/L) and PLT (240 ×10⁹/L) remain completely normal, cleanly separating renal anemia from aplastic anemia!",
      distractorNotes: [
        "Stem cell destruction causes Aplastic Anemia with pancytopenia (↓ WBC and ↓ PLT), whereas this patient has normal WBCs and platelets.",
        "3-gene α-thalassemia (HbH disease) causes microcytic anemia (MCV < 70 fL) with target cells and BCB golf-ball inclusions, not normocytic uremic anemia.",
        "Microangiopathic hemolysis produces schistocytes, thrombocytopenia, and hyperproliferative reticulocytosis (RPI ≥ 2–3), not burr cells with RPI 0.6 and normal platelets.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-2, EI-5); ML 7111 Topic Checklist (Renal Disease Normocytic Anemia); Rodak's Hematology.",
    },
    {
      id: "hm3-q14",
      discipline: "hematology",
      moduleId: "hm-3",
      dacumDomain: "EI",
      dacumCode: "EI-5",
      difficulty: "applied",
      stem: "A trauma patient suffers an acute 1.2 L hemorrhage and arrives in the Emergency Department 2 hours after injury. Despite tachycardia and hypotension, the stat CBC shows Hb = 142 g/L, Hct = 0.43 L/L, MCV = 90 fL, and Reticulocytes = 1.0%. Why are Hb and Hct misleadingly normal right now, and when will the marrow's hyperproliferative reticulocyte response (RPI ≥ 2) peak?",
      options: [
        "Proportional loss of both RBCs and plasma leaves initial Hb/Hct transiently normal at 0–6 h; interstitial fluid shifts/resuscitation hemodilute blood over 24–48 h to reveal normocytic anemia, followed by an EPO-driven reticulocyte surge (RPI ≥ 2, polychromasia) around days 3–5",
        "The spleen instantly regenerates 1.2 L of fully mature erythrocytes within 30 minutes of trauma, preventing any future drop in Hb",
        "Acute hemorrhage immediately shifts MCV below 65 fL within 2 hours, masking the true hemoglobin decrease",
        "Reticulocytes never increase after acute blood loss because hemorrhage permanently suppresses renal EPO release",
      ],
      correctIndex: 0,
      analogyRationale:
        "Never get fooled by the Acute Blood Loss Time-Course Trap! Losing whole blood removes RBCs and plasma in identical proportions, so at hour 2 the concentration (Hb 142 g/L, Hct 0.43 L/L) looks normal even though total blood volume is dangerously low! Over 24–48 h, fluid shifts (and IV saline) hemodilute the remaining RBCs into an obvious normocytic anemia, and by days 3–5 bone marrow EPO stimulation sends reticulocytes surging above RPI 2 with brisk polychromasia!",
      distractorNotes: [
        "Humans cannot instantaneously regenerate 1.2 L of mature RBCs from splenic storage—erythropoiesis requires days to produce new reticulocytes.",
        "Acute blood loss is normocytic (MCV 80–100 fL) and may transiently bump MCV slightly higher during days 3–5 reticulocytosis; microcytosis only develops with CHRONIC blood loss depleting iron stores.",
        "Tissue hypoxia from acute hemorrhage strongly STIMULATES (never suppresses) renal EPO release, driving a robust hyperproliferative reticulocyte response!",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-5); ML 7111 Topic Checklist (Acute vs. Chronic Blood Loss Anemia); Elsevier MLS Review Ch. 2.",
    },
    {
      id: "hm3-q15",
      discipline: "hematology",
      moduleId: "hm-3",
      dacumDomain: "RC",
      dacumCode: "RC-3",
      difficulty: "applied",
      stem: "An inpatient CBC flags critical pancytopenia: Hb = 58 g/L, MCV = 91 fL, WBC = 1.4 ×10⁹/L (ANC = 0.3 ×10⁹/L), PLT = 16 ×10⁹/L, and RPI = 0.2. What is the mandatory CAMLPR Canadian technologist operational workflow for verifying and reporting these results?",
      options: [
        "Release the automated counts silently into the LIS without checking the tube or smear so morning rounds can review them tomorrow",
        "Inspect the specimen for fibrin clots/integrity and review the peripheral smear to exclude platelet clumps and blasts, immediately telephone all critical values to the responsible clinician with verbal read-back, document caller/recipient/date/time/read-back in the LIS, and refer the slide for hematopathologist review per SOP",
        "Dilute the sample 1:5 with saline and rerun to bring the platelet count above 50 ×10⁹/L before notifying the ward",
        "Hold the results indefinitely for 48 hours until a bone marrow biopsy report is finalized before releasing the CBC",
      ],
      correctIndex: 1,
      analogyRationale:
        "Pure CAMLPR Reporting & Communication excellence (DACUM RC-2, RC-3, RC-5, RC-7)! Severe anemia (Hb 58 g/L), severe neutropenia (ANC 0.3 ×10⁹/L), and critical thrombocytopenia (PLT 16 ×10⁹/L) are life-threatening emergencies! First confirm the results are real (no clot, no EDTA platelet clumping, check smear for blasts vs. aplastic morphology), then immediately phone critical values with read-back, log full traceability in the LIS, and refer the smear to the hematopathologist!",
      distractorNotes: [
        "Silently releasing critical life-threatening pancytopenia without verification or immediate verbal notification violates CAMLPR RC-3 and endangers patient safety!",
        "Diluting a cytopenic specimen does not fix true thrombocytopenia—it would reduce counts fivefold and introduce error!",
        "Delaying critical CBC results for 48 hours while waiting for a bone marrow biopsy could result in fatal hemorrhage or neutropenic sepsis.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-5, RC-2, RC-3, RC-5, RC-7); Canadian Critical Value Notification & LIS Traceability Standards.",
    },
  ],
  sources: [
    "CAMLPR Hematology Field-of-Practice DACUM Competency Profile (Feb 2025): EI-1–6, PT-3–5, PT-10, RC-1–5, RC-7",
    "ML 7111 Clinical Hematology Topic Checklist (Section E: Microcytic Anemias, Iron Deficiency, ACD, Sideroblastic Anemia, Lead Poisoning, Alpha/Beta Thalassemias, Aplastic Anemia, Renal Disease & Acute/Chronic Blood Loss)",
    "Rodak's Hematology: Clinical Principles and Applications; Elsevier MLS Review, Polansky Quick Review Cards & Harr MLS Review (2026 Canadian SI Units)",
    "Choosing Wisely Canada Iron Deficiency Diagnostic Stewardship & Canadian Hemoglobinopathy Practice Guidelines (HPLC HbA₂/HbF & α-Globin Molecular Testing)",
    "2026 Canadian Lab Standards: Soluble Transferrin Receptor (sTfR), Automated Ret-He/CHr & IRF, WHO 5th Ed. (2022) MDS-SF3B1 Classification, and Critical Pancytopenia Reporting (RC-3)",
  ],
};
