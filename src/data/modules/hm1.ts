import type { StudyModule } from "@/types/portal";

export const HM1_MODULE: StudyModule = {
  id: "hm-1",
  code: "HM-1",
  discipline: "hematology",
  order: 1,
  title: "Hematopoiesis, CBC Parameters (SI Units) & Pre-Analytical Artifacts",
  subtitle:
    "Rebuilding Hematology from zero: bone marrow cell lineages, Canadian SI CBC indices & Rule of Three, plus rescuing cold agglutinins, EDTA platelet clumping, lipemia, and nucleated RBCs.",
  status: "ready",
  releasePhase: 1,
  estimatedMinutes: 90,
  dacumDomains: ["SC", "PT", "EI", "SF"],
  dacumSummary:
    "Covers CAMLPR Hematology DACUM Specimen Collection (SC-1 to SC-10: EDTA/citrate selection, fill volume, hemolysis prevention, specimen integrity), Preparation & Testing (PT-1 to PT-10: CBC analyzer principles, hemoglobinometry, optical scatter, slide prep), Evaluation & Interpretation (EI-1 to EI-5: hematopoiesis, SI RBC indices, Rule of Three, artifact rescue, delta checks, nRBC/citrate corrections), and Safety (SF-1 to SF-10: centrifuge aerosol spill settling & electrical fire response).",
  audioUrl: "/audio/hm-1.mp3",
  audioDurationSec: 1340,
  podcastChapters: [
    {
      index: 0,
      title: "Bone Marrow Factory & Hematopoiesis from Zero",
      startSec: 0,
      analogyId: "hm1-a1",
      summary:
        "Fetal hematopoiesis shift, CD34+ master stem cell blueprint, Myeloid vs. Lymphoid assembly wings, maturation rules, normal M:E ratio, and spleen quality control.",
    },
    {
      index: 1,
      title: "Canadian SI CBC Indices & the Rule of Three",
      startSec: 260,
      analogyId: "hm1-a3",
      summary:
        "Switching from legacy US g/dL and % books to 2026 Canadian SI units (g/L, L/L, ×10¹²/L, ×10⁹/L), the Oxygen Delivery Fleet (MCV, MCH, MCHC, RDW), SI math shortcuts, and Hereditary Spherocytosis.",
    },
    {
      index: 2,
      title: "Analyzer Scanners & Rescuing High MCHC (>365 g/L)",
      startSec: 560,
      analogyId: "hm1-a2",
      treeId: "hm1-tree-1",
      summary:
        "Electrical impedance vs. optical scatter (FSC/SSC), cyanide-free SLS hemoglobinometry, and bench rescues for cold agglutinins (37°C warming), lipemia (saline replacement), and hemolysis.",
    },
    {
      index: 3,
      title: "EDTA Clumping, Short Draws, nRBC Math & Lab Safety",
      startSec: 860,
      analogyId: "hm1-a2",
      treeId: "hm1-tree-2",
      summary:
        "Solving critical low platelets (micro-clots, feathered edge, 3.2% sodium citrate × 1.1), short-draw vs. aged EDTA shifts, nRBC WBC correction, MCV delta checks, and 30-minute centrifuge spill safety.",
    },
    {
      index: 4,
      title: "Canadian CAMLPR 5-Question Rapid-Fire Oral Drill",
      startSec: 1140,
      analogyId: "hm1-a3",
      summary:
        "Five rapid-fire exam-style bench drills with Dr. Maya and Sam covering M:E ratios, SI indices, cold agglutinins, citrate platelet corrections, and nRBC WBC math.",
    },
  ],
  podcastTranscript: [
    // === CHAPTER 0: Bone Marrow Factory & Hematopoiesis from Zero ===
    {
      id: "hm1-t1",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Welcome to Hematology Module One of your CAMLPR Studio! I am Dr. Maya, and right across the bench is Sam. Today we are rebuilding hematology completely from zero, with everyday analogies you will never forget, and calibrating every single value to Canadian 2026 SI units so you walk into January twenty-fifth feeling calm and sharp.",
    },
    {
      id: "hm1-t2",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Honestly, Dr. Maya, I really need this reset. It has been fifteen years since I graduated, and whenever I open an old hematology review book, I get buried under giant Latin cell names and start second-guessing my Canadian units. Where do we even start?",
    },
    {
      id: "hm1-t3",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Start with one everyday picture: imagine your bone marrow as a massive twenty-four-hour manufacturing plant, the Bone Marrow Factory. Every blood cell circulating in your veins right now was built on an assembly line inside that plant. Before birth, though, the company relocates headquarters twice.",
    },
    {
      id: "hm1-t4",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Wait, relocates headquarters twice? That sounds like fetal hematopoiesis! Does production start in the yolk sac?",
    },
    {
      id: "hm1-t5",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Spot on! Picture three phases. First trimester, around week three of gestation, is the mesoblastic phase inside the yolk sac, making primitive red cells and embryonic hemoglobins. By the second trimester, months three through six, headquarters shifts to the hepatic phase, where the fetal liver and spleen take over as the main factory floor.",
    },
    {
      id: "hm1-t6",
      speaker: "Sam",
      chapterIndex: 0,
      text: "And the third move is into the bone marrow right before birth, the medullary phase! Wait, what happens if an adult's bone marrow gets scarred or overwhelmed later in life, like in myelofibrosis or severe thalassemia?",
    },
    {
      id: "hm1-t7",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "The liver and spleen reopen their old backup factories! We call that extramedullary hematopoiesis, which causes an enlarged liver and spleen, or hepatosplenomegaly. In healthy adults, active red marrow lives in flat axial bones like the pelvis, sternum, vertebrae, ribs, and ends of long bones, while the outer shafts hold yellow fatty marrow on standby.",
    },
    {
      id: "hm1-t8",
      speaker: "Sam",
      chapterIndex: 0,
      text: "That standby factory image makes total sense. Inside active red marrow, how does one stem cell turn into red cells, white cells, and platelets without chaos, and who sends the work orders when oxygen drops?",
    },
    {
      id: "hm1-t9",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "At the very top sits one master blueprint: the pluripotent Hematopoietic Stem Cell, wearing a classic surface ID badge called CD34 positive. Remember CD34 for CAMLPR, because that is the stem cell marker! When tissue oxygen drops, the kidneys send out erythropoietin, or EPO, like an urgent factory work order telling the marrow to crank out more red cells. Beneath that CD34 blueprint, the factory splits cleanly into two wings: the Myeloid Wing and the Lymphoid Wing.",
    },
    {
      id: "hm1-t10",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Two wings! The Myeloid Wing builds cargo trucks and frontline responders: red blood cells, platelets budded off giant megakaryocytes, monocytes, and the three granulocytes, neutrophils, eosinophils, and basophils. And the Lymphoid Wing is special intelligence: B cells that become antibody-printing plasma cells, thymus-trained T cells, and rapid-patrol natural killer cells!",
    },
    {
      id: "hm1-t11",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Nailed it! Now lock in three universal assembly-line maturation rules. As any cell matures from a blast to a finished adult cell: first, it shrinks, except megakaryocytes which grow huge. Second, the nucleus shrinks, lacy chromatin tightens into dark clumps, and nucleoli vanish; red cells even eject their entire nucleus before leaving as brand-new reticulocytes! Third, cytoplasm shifts from deep royal blue RNA to pink hemoglobin or specialized white-cell granules.",
    },
    {
      id: "hm1-t12",
      speaker: "Sam",
      chapterIndex: 0,
      text: "And how long do these workers survive on the highway, how does that explain the M to E ratio on Canadian recalls, and what is the spleen's job?",
    },
    {
      id: "hm1-t13",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Lifespans explain staffing instantly! Red cells last about one hundred twenty days, platelets last seven to ten days, and blood neutrophils last only six to ten hours before marching into tissues! Because neutrophils burn through so fast, marrow keeps three to four myeloid workers for every one erythroid worker, giving a normal M to E ratio of three to one up to four to one. In chronic myelogenous leukemia, runaway myeloid production spikes that ratio above twenty to one, whereas polycythemia vera expands red cells and drops the ratio! Meanwhile, the spleen is highway quality control, culling worn-out red cells and pitting out leftover DNA specks called Howell-Jolly bodies, which is why patients without a spleen show Howell-Jolly bodies on their smear.",
    },

    // === CHAPTER 1: Canadian SI CBC Indices & the Rule of Three ===
    {
      id: "hm1-t14",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Knowing neutrophils last only hours makes the three-to-one M to E ratio stick forever! Now let us tackle the biggest shock when studying from older American books like Harr 2013, Polansky 2014, or Elsevier 2015: Canadian SI units on the CBC!",
    },
    {
      id: "hm1-t15",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "This is huge for January twenty-fifth. Those classic American books teach great pathophysiology, but they report hemoglobin in grams per deciliter, like fourteen point zero, and hematocrit as forty-two percent. On CAMLPR in Canada, every CBC uses SI units. Hemoglobin is in grams per liter, ten times larger numerically: one hundred forty grams per liter!",
    },
    {
      id: "hm1-t16",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Let me recite the adult Canadian SI checklist! Hemoglobin in grams per liter: about one hundred thirty-five to one hundred seventy-five for males, and one hundred twenty to one hundred sixty for females. Hematocrit is a decimal in liters per liter: zero point four zero to zero point five two for males, and zero point three six to zero point four six for females.",
    },
    {
      id: "hm1-t17",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Spot on! Now the cell counts scaled per full liter: red blood cells are times ten to the twelve per liter, roughly four point five to five point nine in males and four point zero to five point two in females. White blood cells are four point zero to eleven point zero times ten to the nine per liter, and platelets are one hundred fifty to four hundred times ten to the nine per liter. Also lock in reticulocytes: those fresh off-the-line red cells with leftover RNA netting stained by supravital new methylene blue! In Canada we emphasize the absolute reticulocyte count, roughly twenty-five to eighty-five times ten to the nine per liter, plus the Reticulocyte Production Index, or RPI, where two to three or higher proves the bone marrow factory is compensating strongly for anemia!",
    },
    {
      id: "hm1-t18",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Scaling everything per full liter actually makes SI formulas way cleaner! Give me an everyday analogy for MCV, MCH, MCHC, and RDW so I never swap them under timed exam pressure.",
    },
    {
      id: "hm1-t19",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Picture your red blood cells as a fleet of Oxygen Delivery Trucks rolling down the highway. MCV, mean corpuscular volume, is truck size in femtoliters, normally eighty to one hundred. Under eighty is a tiny microcytic hatchback, like iron deficiency or thalassemia. Over one hundred is a macrocytic moving van, like vitamin B12 or folate deficiency.",
    },
    {
      id: "hm1-t20",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Truck size equals MCV! So MCH and MCHC measure the oxygen-carrying hemoglobin cargo packed inside each delivery truck?",
    },
    {
      id: "hm1-t21",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Exactly! MCH is the total cargo weight inside one average truck, normally twenty-seven to thirty-three picograms. MCHC is cargo packing density per liter of packed red cells, normally three hundred twenty to three hundred sixty grams per liter! And RDW, normally eleven point five to fourteen point five percent, tells you whether your fleet has uniform trucks or a mix of hatchbacks and vans, called anisocytosis.",
    },
    {
      id: "hm1-t22",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Watch how clean the Canadian SI math becomes! Because hemoglobin is already in grams per liter and hematocrit is already in liters per liter, MCHC is simply hemoglobin divided by hematocrit! And MCH is simply hemoglobin divided by RBC! Zero clumsy ten or one hundred multipliers like the American textbooks!",
    },
    {
      id: "hm1-t23",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Test it with clean numbers: RBC four point zero zero times ten to the twelve per liter, hemoglobin one hundred twenty grams per liter, hematocrit zero point three six zero liters per liter. MCH is one hundred twenty divided by four, which is thirty picograms. MCHC is one hundred twenty divided by zero point three six zero, giving three hundred thirty-three grams per liter. Only MCV multiplies by one thousand: hematocrit times one thousand divided by RBC, so three hundred sixty divided by four equals ninety femtoliters!",
    },
    {
      id: "hm1-t24",
      speaker: "Sam",
      chapterIndex: 1,
      text: "And how does the classic Rule of Three translate into Canadian SI units instead of legacy percentages?",
    },
    {
      id: "hm1-t25",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Two quick checks, valid ONLY for normocytic, normochromic red cells. First: RBC times thirty roughly equals hemoglobin in grams per liter. Four times thirty equals one hundred twenty! Second: hemoglobin in grams per liter times zero point zero zero three equals hematocrit within plus or minus zero point zero three liters per liter. One hundred twenty times zero point zero zero three equals zero point three six zero! And one famous Canadian recall pearl: if a patient has a genuinely high MCHC around three hundred sixty-nine grams per liter with clear plasma and no clumping, think Hereditary Spherocytosis, because dehydrated little ball-shaped spherocytes pack hemoglobin denser than normal discs!",
    },

    // === CHAPTER 2: Analyzer Scanners & Rescuing High MCHC (>365 g/L) ===
    {
      id: "hm1-t26",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Aha! So true spherocytes can sit around three hundred sixty-five to three hundred seventy-five grams per liter, whereas an MCHC of four hundred fifty or six hundred grams per liter is physically impossible, meaning the analyzer got fooled!",
    },
    {
      id: "hm1-t27",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Exactly! Picture your hematology analyzer as an Airport Security Scanner with three checkpoints. Checkpoint one is Electrical Impedance, the Coulter principle: cells march single-file through a tiny conductive aperture, briefly blocking electric current. Pulse count equals cell count; pulse height equals cell volume, giving you MCV directly!",
    },
    {
      id: "hm1-t28",
      speaker: "Sam",
      chapterIndex: 2,
      text: "And because the analyzer directly measures RBC count and MCV, it calculates hematocrit mathematically by multiplying RBC times MCV divided by one thousand! What about checkpoint two, optical laser flow cytometry?",
    },
    {
      id: "hm1-t29",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "At the laser checkpoint, Forward Scatter, or FSC, measures cell size, like the shadow a suitcase casts on the airport belt. Favorite Canadian recall question: which normal circulating leukocyte produces the greatest forward scatter? The monocyte, because it is the largest normal white cell! Meanwhile, Side Scatter, or SSC, measures internal complexity and granularity, so packed granulocytes like neutrophils and eosinophils scatter the most light sideways.",
    },
    {
      id: "hm1-t30",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Checkpoint three is the Hemoglobin Spectrophotometer! I remember Drabkin's cyanmethemoglobin method at five hundred forty nanometers. Are Canadian hospital labs still using cyanide in 2026?",
    },
    {
      id: "hm1-t31",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Know both! For theory, cyanmethemoglobin converts every hemoglobin form EXCEPT sulfhemoglobin. In 2026 Canadian hospitals, though, modern platforms like Sysmex and Beckman Coulter predominantly use cyanide-free Sodium Lauryl Sulfate, or SLS-hemoglobin, avoiding toxic cyanide waste under WHMIS. Crucially, both methods lyse ALL red cells open before shining light through the chamber!",
    },
    {
      id: "hm1-t32",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Now walk me through a scanner glitch! Suppose cold agglutinins, those IgM antibodies, glue red cells together at room temperature. How does that break the CBC?",
    },
    {
      id: "hm1-t33",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Picture three delivery trucks glued bumper-to-bumper rolling through the impedance archway. The scanner counts three glued trucks as ONE giant truck! So RBC plunges falsely low, MCV shoots falsely high, and oversized clumps get rejected from the sizing gate, dragging calculated hematocrit falsely low. Meanwhile, the hemoglobin chamber lyses every glued cell open and reads TRUE hemoglobin! Divide true hemoglobin by falsely tiny hematocrit, and MCHC rockets past three hundred sixty-five, often hitting five hundred or six hundred grams per liter!",
    },
    {
      id: "hm1-t34",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Low RBC, high MCV, true hemoglobin, low calculated hematocrit, sky-high MCHC! And what is the exact Canadian bench rescue?",
    },
    {
      id: "hm1-t35",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "First check the tube wall and a peripheral blood smear to confirm RBC agglutination and clear plasma. Then incubate the lavender EDTA tube in a thirty-seven degrees Celsius water bath or heat block for fifteen to thirty minutes and re-run immediately while warm! Core body heat melts the cold IgM bonds apart, the trucks separate single-file, and every index snaps right back into range.",
    },
    {
      id: "hm1-t36",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Now what if MCHC is four hundred fifteen grams per liter, the smear shows zero agglutination, MCV is normal at ninety, and spun plasma looks milky like heavy cream? Warming at thirty-seven degrees will not dissolve fat!",
    },
    {
      id: "hm1-t37",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Never warm lipemia! Milky lipemic plasma, severe icterus, or extreme hyperleukocytosis above one hundred times ten to the nine per liter clouds the hemoglobin light beam, falsely raising hemoglobin, MCH, and MCHC while RBC and MCV stay accurate! Fix it with isovolumetric saline replacement: centrifuge the EDTA tube, carefully pipette off an exact measured volume of milky plasma without disturbing the buffy coat layer, replace it with the exact same volume of isotonic saline, mix gently, re-run ONLY hemoglobin, and recalculate MCH and MCHC from the original RBC and hematocrit! And if spun plasma is bright cherry-red instead of milky, that is in-vitro hemolysis, so reject the sample and request a fresh draw.",
    },

    // === CHAPTER 3: EDTA Clumping, Short Draws, nRBC Math & Lab Safety ===
    {
      id: "hm1-t38",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Love that four-way MCHC triage: agglutinates get thirty-seven degrees warming, milky turbidity gets saline replacement, cherry-red hemolysis gets recollected, and dense spherocytes get morphology verified! Now what about an unexpected critical platelet count of twenty-two times ten to the nine per liter?",
    },
    {
      id: "hm1-t39",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Never phone a critical low platelet count until you rule out two pre-analytical impostors! Step one: physically inspect the lavender EDTA tube for a hidden fibrin micro-clot by inverting it and sweeping gently with two wooden applicator sticks. If the tube clotted because the collector forgot to invert it eight to ten times, platelets got trapped inside the clot. Reject the tube immediately and request a redraw!",
    },
    {
      id: "hm1-t40",
      speaker: "Sam",
      chapterIndex: 3,
      text: "If there are zero micro-clots, step two is scanning the feathered edge and lateral margins of a peripheral blood smear for EDTA platelet clumping or platelet satellitism ringing around neutrophils!",
    },
    {
      id: "hm1-t41",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Yes! In some patients, EDTA chelates calcium in a way that exposes hidden platelet receptors, causing natural antibodies to clump platelets together or ring them around neutrophils. The impedance scanner ignores huge clumps, crashing the platelet count falsely into critical territory. Also watch for giant platelets, or macrothrombocytes, which look like tiny red cells to an impedance lane and need a modern optical or fluorescent platelet channel or manual estimate!",
    },
    {
      id: "hm1-t42",
      speaker: "Sam",
      chapterIndex: 3,
      text: "When we see EDTA platelet clumps on the feathered edge, we redraw in a light-blue three point two percent sodium citrate tube! Remind me why we multiply the citrate platelet count by one point one, and why we keep the original EDTA red and white counts.",
    },
    {
      id: "hm1-t43",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "A light-blue sodium citrate tube contains liquid anticoagulant in a strict nine-to-one blood-to-citrate ratio, diluting the blood by ten percent. Multiplying the clump-free citrate platelet count by one point one restores the true undiluted count! For instance, two hundred times one point one equals two hundred twenty times ten to the nine per liter. Always verify the citrate smear is clump-free, add a permanent LIS alert for EDTA clumping, and keep the unaffected RBC, hemoglobin, hematocrit, and WBC from the original undiluted EDTA tube.",
    },
    {
      id: "hm1-t44",
      speaker: "Sam",
      chapterIndex: 3,
      text: "And if the smear confirms scarce, evenly distributed platelets with zero clumps, THEN it is true critical thrombocytopenia, so we phone the physician with closed-loop read-back and scan for schistocytes or blasts! Same for critical severe neutropenia when absolute neutrophils drop below zero point five times ten to the nine per liter, with general neutropenia starting below one point five! Wait, what happens with a short-draw EDTA tube versus an aged EDTA tube?",
    },
    {
      id: "hm1-t45",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Think osmotic water flow! Spray-dried dipotassium EDTA is our Canadian standard over liquid tripotassium EDTA, yet a short draw still leaves excess hypertonic EDTA that pulls water out of red cells, shrinking them like raisins: falsely low MCV and hematocrit, falsely high MCHC, plus spiny echinocytes. Always reject short draws! Conversely, an aged EDTA tube sitting past twenty-four hours at room temperature makes red cells swell like sponges: falsely high MCV and hematocrit, falsely low MCHC, and vacuolated degenerating white cells, which is why peripheral smears should ideally be made within two to four hours! Also remember: too small a needle bore shears red cells into hemolysis, while leaving a tourniquet on past one minute causes hemoconcentration!",
    },
    {
      id: "hm1-t46",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Last classic artifact before our drill: nucleated red blood cells! Why do they inflate the WBC count, and how do we correct them in Canada?",
    },
    {
      id: "hm1-t47",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Impedance WBC channels strip cell membranes and count every surviving nucleus as a white cell. Immature nucleated RBCs still carry nuclei, so they sneak past security disguised as small lymphocytes! Modern 2026 Canadian analyzers auto-subtract them using dedicated fluorescent channels, which saves tons of time. Still, CAMLPR tests the gold-standard manual formula whenever five or more nucleated RBCs per hundred white cells appear: Corrected WBC equals Uncorrected WBC times one hundred, divided by one hundred plus the number of nucleated RBCs per hundred white cells!",
    },
    {
      id: "hm1-t48",
      speaker: "Sam",
      chapterIndex: 3,
      text: "And two quick quality and safety rules before our quiz! First, delta checks: because red cells live one hundred twenty days, MCV is rock-steady day to day, so an unexplained overnight twelve-femtoliter MCV jump screams Wrong Blood in Tube, and we investigate patient identity immediately! Second, centrifuge safety: if an EDTA tube shatters inside a spinning centrifuge, power it off and keep the lid tightly closed for thirty full minutes so infectious aerosols settle before opening with PPE and forceps. And if a centrifuge motor catches electrical fire, grab a Class C extinguisher!",
    },

    // === CHAPTER 4: Canadian CAMLPR 5-Question Rapid-Fire Oral Drill ===
    {
      id: "hm1-t49",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "You sound ready for the Canadian bench already, Sam! Let us seal everything in with our five-question rapid-fire CAMLPR oral drill. Question one: during the second trimester of fetal life, which two organs run hematopoiesis, and in an adult marrow, what condition spikes the normal three-to-one M to E ratio up to twenty-five to one?",
    },
    {
      id: "hm1-t50",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Second trimester is the hepatic phase, so the fetal liver and spleen are headquarters! And a massive jump in the myeloid to erythroid ratio up to twenty-five to one points straight to Chronic Myelogenous Leukemia!",
    },
    {
      id: "hm1-t51",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "One for one! Question two, Canadian SI math: RBC four point zero zero times ten to the twelve per liter, hemoglobin one hundred twenty grams per liter, hematocrit zero point three six zero liters per liter. Give me MCV, MCH, MCHC, and the Rule of Three check!",
    },
    {
      id: "hm1-t52",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Clean SI shortcuts! MCV is three hundred sixty divided by four, giving ninety femtoliters. MCH is one hundred twenty divided by four, giving thirty picograms. MCHC is one hundred twenty divided by zero point three six zero, giving three hundred thirty-three grams per liter. Rule of Three: four times thirty equals one hundred twenty, and one hundred twenty times zero point zero zero three equals zero point three six zero. Passes cleanly!",
    },
    {
      id: "hm1-t53",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Two for two! Question three: a cold winter clinic sample shows RBC one point eight zero, hemoglobin one hundred thirty-five grams per liter, MCV one hundred twenty-eight femtoliters, and MCHC five hundred twenty grams per liter, with RBC clumps on smear and clear plasma. What is the cause and exact bench fix?",
    },
    {
      id: "hm1-t54",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Classic cold agglutinin! IgM antibodies glued the red cells together at room temperature, dropping RBC and hematocrit while lysed hemoglobin stayed true. Incubate the EDTA tube at thirty-seven degrees Celsius for fifteen to thirty minutes and re-run immediately while warm!",
    },
    {
      id: "hm1-t55",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Three for three! Question four: a pre-op patient's EDTA platelet count is twenty-four times ten to the nine per liter. There are zero tube clots, but large platelet clumps pack the feathered edge. A clump-free three point two percent sodium citrate redraw reads two hundred times ten to the nine per liter. What platelet value do you report?",
    },
    {
      id: "hm1-t56",
      speaker: "Sam",
      chapterIndex: 4,
      text: "EDTA pseudothrombocytopenia! Multiply two hundred by one point one to correct the nine-to-one liquid citrate dilution, giving a completely normal two hundred twenty times ten to the nine per liter! I report two hundred twenty with an LIS EDTA-clumping note and keep the original EDTA red and white counts!",
    },
    {
      id: "hm1-t57",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Four for four! Final question, number five: uncorrected WBC is fifteen point zero times ten to the nine per liter with twenty-five nucleated RBCs per hundred white cells. What is the corrected WBC, and bonus safety check: how long do you wait before opening a centrifuge after a tube shatters inside?",
    },
    {
      id: "hm1-t58",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Fifteen hundred divided by one hundred twenty-five equals twelve point zero times ten to the nine per liter! And for a shattered centrifuge tube, I power it off and wait a full thirty minutes before opening with PPE and forceps! Honestly, Dr. Maya, fifteen years of rust just vanished. Let us jump into the interactive decision trees and practice questions next!",
    },
  ],
  analogies: [
    {
      id: "hm1-a1",
      title: "The Bone Marrow Factory Assembly Line",
      metaphorTitle: "One Master Blueprint (CD34+) → Two Production Wings",
      everydayParallel:
        "Imagine a 24/7 national manufacturing company that relocates headquarters twice during construction (Yolk Sac → Liver & Spleen → Bone Marrow). Inside adult red marrow, one master blueprint (CD34+ stem cell) feeds two distinct factory wings: the Myeloid Wing builds oxygen delivery trucks (RBCs), emergency road-patch crews (platelets), and rapid frontline responders (granulocytes & monocytes), while the Lymphoid Wing trains elite intelligence officers (B, T, and NK cells). Meanwhile, the spleen acts as the highway quality-control depot, retiring worn-out 120-day trucks (culling) and plucking out manufacturing blemishes like Howell-Jolly bodies (pitting).",
      labReality:
        "All blood lineages descend from pluripotent CD34+ hematopoietic stem cells (HSCs). Fetal hematopoiesis progresses chronologically: Mesoblastic (yolk sac, ~weeks 3–12) → Hepatic (liver & spleen, 2nd trimester, months 3–6) → Medullary (bone marrow, 3rd trimester through adulthood). Because circulating neutrophils survive only 6–10 hours compared to 120 days for RBCs, normal marrow maintains a Myeloid-to-Erythroid (M:E) ratio of 3:1 to 4:1. Cell maturation follows three core rules: overall size decreases (except megakaryocytes), nuclear chromatin condenses with loss of nucleoli, and cytoplasm shifts from RNA-rich deep blue to hemoglobin pink or specific granules.",
      svgType: "hematopoiesis-factory",
      keyTakeaways: [
        "CD34+ is the signature surface marker of pluripotent Hematopoietic Stem Cells (HSCs).",
        "Fetal progression: Yolk sac (1st trimester) → Liver & Spleen (2nd trimester) → Bone Marrow (late gestation/adult); extramedullary hematopoiesis reactivates liver/spleen in marrow failure.",
        "Normal adult M:E ratio = 3:1–4:1; sharply increased (>10:1) in CML or severe infection, decreased (<2:1) in erythroid hyperplasia (e.g., Polycythemia Vera, hemolytic anemia).",
        "Lifespans: RBCs ~120 days, Platelets 7–10 days, Neutrophils ~6–10 hours in peripheral blood.",
      ],
      canadaUpdate2026: {
        title: "2026 Canada Update: Flow Cytometry CD Markers & SI Lineage Reporting",
        legacyNote:
          "Older 2013–2015 review books lean heavily on morphology alone and report absolute leukocyte lineage counts in /µL or /mm³ (e.g., ANC < 1,500/µL).",
        modernRule:
          "Modern Canadian hematology labs pair morphology with multiparameter flow cytometry (CD34+ blasts, CD13/CD33 myeloid, CD19/CD20 B-cell, CD3 T-cell) under WHO 5th Ed. (2022) and report all absolute lineage counts strictly in SI units (×10⁹/L, e.g., neutropenia ANC < 1.5 ×10⁹/L).",
      },
      sourceCitation:
        "ML 7111 Hematology Checklist (Section B: Hematopoiesis); Elsevier MLS Review Ch. 2; Kanee Verified CSMLS Recalls (Q7 M:E Ratio, Q28 FSC).",
    },
    {
      id: "hm1-a2",
      title: "Airport Security Scanner Glitches & Bench Rescues",
      metaphorTitle: "Why Glued Trucks, Foggy Glass & Clumped Patches Fool Automated Analyzers",
      everydayParallel:
        "Your hematology analyzer is like an airport security scanner with three checkpoints: an electric archway counting bags by size (Impedance), a laser beam measuring shadows and contents (Optical Scatter), and a light meter measuring liquid darkness (Hemoglobin Spectrophotometer). Cold agglutinins glue three RBC trucks together so the archway miscounts them as one giant vehicle (↓↓ RBC, ↑ MCV, ↑↑ MCHC). Lipemic plasma fogs up the light meter glass so hemoglobin looks artificially dark (↑ Hb, ↑ MCHC). EDTA platelet clumping packs platelets into a bundle too big for the platelet lane, triggering a false critical low-platelet alarm!",
      labReality:
        "Pre-analytical and analytical interferences violate the Rule of Three and cause physiologically impossible MCHC (>365 g/L) or false critical cytopenias. Cold agglutinins (IgM) bind RBCs below 37°C → ↓ RBC, ↑ MCV, ↓ calculated Hct, true lysed Hb → ↑↑ MCHC (fix: incubate EDTA tube at 37°C for 15–30 min and re-run warm). Lipemia, severe icterus, or WBC >100 ×10⁹/L scatter spectrophotometric light → false ↑ Hb & MCHC (fix: isovolumetric saline plasma replacement, re-run Hb, recalculate MCH/MCHC). In-vitro hemolysis frees Hb into cherry-red plasma → reject & recollect. EDTA-dependent platelet clumping/satellitism causes false ↓↓ PLT → check tube for clots, inspect smear feathered edge, redraw in 3.2% Na Citrate and multiply PLT × 1.1.",
      svgType: "cbc-artifacts",
      keyTakeaways: [
        "MCHC > 365 g/L is a STOP sign: inspect tube, spun plasma, and smear BEFORE releasing results.",
        "Cold Agglutinins = warm EDTA tube at 37°C for 15–30 min and re-run immediately while warm.",
        "Lipemia / Icterus / Extreme WBC = isovolumetric saline replacement (re-run Hb only; recalculate MCH & MCHC from original RBC & Hct).",
        "EDTA Pseudothrombocytopenia = rule out micro-clots, confirm clumps on feathered edge, redraw in 3.2% Na Citrate (light-blue), confirm clump-free smear, multiply PLT × 1.1.",
        "Short-draw excess EDTA shrinks RBCs (↓ MCV, ↓ Hct, ↑ MCHC); aged EDTA (>24 h RT) swells RBCs (↑ MCV, ↑ Hct, ↓ MCHC).",
      ],
      canadaUpdate2026: {
        title: "2026 Canada Update: Cyanide-Free SLS Hemoglobin & Optical/Fluorescent PLT Channels",
        legacyNote:
          "Classic US texts (Harr 2013, Polansky 2014) emphasize Drabkin's Cyanmethemoglobin (potassium cyanide) and single-channel impedance platelet counting.",
        modernRule:
          "Modern Canadian analyzers (Sysmex XN, Beckman DxH, Abbott Alinity h) use non-toxic cyanide-free Sodium Lauryl Sulfate (SLS) hemoglobinometry and fluorescent/optical platelet channels (PLT-F/PLT-O) to handle giant platelets — yet warming at 37°C, saline replacement, and citrate × 1.1 remain mandatory CAMLPR bench competencies.",
      },
      sourceCitation:
        "CAMLPR Hematology DACUM (SC-4, SC-8, PT-5, EI-2, EI-5); ML 7111 Hematology Checklist (Autoanalyzer Interferences & Troubleshooting).",
    },
    {
      id: "hm1-a3",
      title: "The Oxygen Delivery Fleet: Canadian SI Indices & Corrections",
      metaphorTitle: "Truck Size (MCV), Cargo Weight (MCH), Cargo Density (MCHC) & Stowaways (nRBCs)",
      everydayParallel:
        "Grade every patient's RBC fleet using four fleet metrics: MCV is truck size (compact hatchback <80 fL vs. standard 80–100 fL vs. moving van >100 fL), MCH is cargo weight per truck (27–33 pg), MCHC is cargo packing density inside the trailer (320–360 g/L), and RDW measures how mismatched the truck sizes are (11.5–14.5%). Meanwhile, nucleated RBCs are immature trainees that still carry a nucleus—so in the WBC impedance lane, they sneak in disguised as white blood cells and must be subtracted out!",
      labReality:
        "Canadian SI units eliminate clumsy US conversion factors for MCH and MCHC: MCV (fL) = (Hct [L/L] × 1000) / RBC [×10¹²/L]; MCH (pg) = Hb [g/L] / RBC [×10¹²/L]; MCHC (g/L) = Hb [g/L] / Hct [L/L]. For normocytic, normochromic cells, the Canadian SI Rule of Three verifies internal consistency: RBC (×10¹²/L) × 30 ≈ Hb (g/L), and Hb (g/L) × 0.003 ≈ Hct (L/L) ± 0.03 L/L. True mild MCHC elevation (~365–375 g/L) with clear plasma and no clumps points to Hereditary Spherocytosis. When ≥5 nRBCs/100 WBCs are present without automated NRBC subtraction, apply Corrected WBC = (WBC × 100) / (100 + nRBCs). Assess bone marrow RBC production using Absolute Reticulocytes (25–85 ×10⁹/L) and RPI = [Retic % × (Hct / 0.45)] / Maturation Time.",
      svgType: "cbc-artifacts",
      keyTakeaways: [
        "SI Shortcuts: MCH = Hb / RBC; MCHC = Hb / Hct; MCV = (Hct × 1000) / RBC.",
        "SI Rule of Three (normocytic/normochromic only): RBC × 30 ≈ Hb (g/L); Hb × 0.003 ≈ Hct (L/L) ± 0.03.",
        "Only true pathological cause of MCHC genuinely >360–365 g/L on exam cases: Hereditary Spherocytosis (dehydrated microspherocytes).",
        "Manual nRBC Formula: Corrected WBC = (Uncorrected WBC × 100) / (100 + nRBCs per 100 WBCs).",
      ],
      canadaUpdate2026: {
        title: "2026 Canada Update: Mandatory SI Units & Automated Fluorescent NRBC Channels",
        legacyNote:
          "Harr (2013), Polansky (2014), and Elsevier (2015) use US conventional units (Hb 12.0–16.0 g/dL, Hct 36–46%, MCHC 32–36%, WBC 4,500–11,000/µL) and require manual nRBC correction on every slide.",
        modernRule:
          "CAMLPR strictly uses Canadian SI units (Hb g/L, Hct L/L, MCHC g/L, RBC ×10¹²/L, WBC/PLT ×10⁹/L). Modern Canadian analyzers auto-correct WBCs via dedicated fluorescent NRBC channels, but MLTs must still master the manual formula Corrected WBC = WBC × 100 / (100 + nRBCs) for verification, flags, and exam math!",
      },
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3, EI-5); Elsevier MLS Review Ch. 2; Kanee Verified CSMLS Recalls (Q20 Hereditary Spherocytosis SI Values).",
    },
  ],
  decisionTrees: [
    {
      id: "hm1-tree-1",
      title: "CBC MCHC > 365 g/L & Rule-of-Three Failure Troubleshooting Tree",
      subtitle:
        "Walk through a real Canadian hematology bench investigation when an analyzer flags MCHC = 445 g/L and fails the SI Rule of Three.",
      dacumCodes: ["SC-4", "PT-5", "EI-2", "EI-5"],
      startNodeId: "n1",
      nodes: {
        n1: {
          id: "n1",
          prompt:
            "Your automated CBC analyzer flags an adult outpatient sample: RBC 2.50 ×10¹²/L, Hb 135 g/L, Hct 0.303 L/L, MCV 121.2 fL, and MCHC 445 g/L (Rule of Three fails: 135 × 0.003 = 0.405 L/L vs. measured 0.303 L/L). What is your FIRST bench action?",
          analogyHint:
            "An MCHC above 365 g/L is an airport scanner malfunction alarm—never wave luggage through until you physically inspect the tube, plasma, and smear!",
          options: [
            {
              label:
                "Hold the report; visually inspect the EDTA tube & spun plasma, and examine a peripheral blood smear",
              nextId: "n2",
              isBestPractice: true,
              feedback:
                "Exact CAMLPR best practice! Always hold implausible results (EI-5) and inspect tube clumping, plasma clarity/color, and smear morphology before intervening.",
            },
            {
              label:
                "Release the CBC immediately with an automated 'High MCHC' flag so the clinician gets it faster",
              nextId: "n_hold",
              isBestPractice: false,
              feedback:
                "Hold on! An MCHC of 445 g/L is physiologically impossible—releasing it could trigger an unnecessary transfusion or erroneous macrocytic anemia workup.",
            },
          ],
        },
        n_hold: {
          id: "n_hold",
          prompt:
            "Releasing an MCHC of 445 g/L violates CAMLPR EI-5 (identifying implausible results). A red cell physically cannot pack 445 g/L of hemoglobin. Let us pause the release and inspect the specimen properly!",
          analogyHint:
            "Check both the physical sample (tube wall & spun plasma) and the microscopic smear to pinpoint which scanner checkpoint glitched.",
          options: [
            {
              label: "Inspect EDTA tube wall, spun plasma appearance, and peripheral blood smear",
              nextId: "n2",
              isBestPractice: true,
              feedback:
                "Great recovery! Visual plasma inspection plus smear review separates all four MCHC causes in under two minutes.",
            },
          ],
        },
        n2: {
          id: "n2",
          prompt:
            "You inspect the EDTA tube, check the spun plasma layer, and scan the peripheral blood smear. Which finding matches your sample?",
          analogyHint:
            "Clumped trucks = cold agglutinin; milky fog = lipemia; cherry-red fluid = hemolysis; clear plasma + small round dense balls = true spherocytes.",
          options: [
            {
              label:
                "Fine clumping on tube wall, clear straw plasma, and dramatic RBC agglutinates on smear",
              nextId: "n3",
              isBestPractice: true,
              feedback:
                "You spotted IgM cold agglutinins gluing RBCs together at room temperature!",
            },
            {
              label:
                "No RBC agglutination on smear, normal MCV (90 fL), but spun plasma is grossly milky/turbid (lipemic)",
              nextId: "n4",
              isBestPractice: true,
              feedback:
                "Spot on! Milky lipemic plasma (or severe icterus / WBC >100 ×10⁹/L) scatters light in the Hb spectrophotometer.",
            },
            {
              label:
                "No agglutination, but spun plasma is bright cherry-red (gross free hemoglobin)",
              nextId: "n5",
              isBestPractice: true,
              feedback:
                "Gross hemolysis detected—lysed RBCs leave free Hb behind while dropping the intact RBC count and Hct.",
            },
            {
              label:
                "Clear plasma, no agglutination, MCHC mildly elevated (~368 g/L), smear packed with small dense round RBCs lacking central pallor",
              nextId: "n6",
              isBestPractice: true,
              feedback:
                "You identified genuine spherocytes—the classic true physiological/pathological exception for mildly elevated MCHC!",
            },
          ],
        },
        n3: {
          id: "n3",
          prompt:
            "Cold agglutinins confirmed on the smear! IgM antibodies are clumping RBCs below 37°C, causing falsely low RBC/Hct and falsely sky-high MCV/MCHC. What is the exact bench fix?",
          analogyHint:
            "Cold IgM antibodies detach when brought back up to human core body temperature.",
          options: [
            {
              label:
                "Incubate the EDTA tube at 37°C for 15–30 minutes and re-run immediately while warm",
              nextId: "n7",
              isBestPractice: true,
              feedback:
                "Bullseye! Warming to 37°C dissociates the cold IgM antibodies so RBCs pass single-file through the impedance aperture.",
            },
            {
              label: "Perform isovolumetric saline plasma replacement on the cold EDTA tube",
              nextId: "n3",
              isBestPractice: false,
              feedback:
                "Not quite—saline replacement fixes milky/turbid plasma, NOT IgM antibodies already bound to RBC membranes at room temp. Try warming the sample instead!",
            },
          ],
        },
        n4: {
          id: "n4",
          prompt:
            "Gross lipemia confirmed! Chylomicrons are fogging the hemoglobin light beam, falsely inflating Hb and MCHC while RBC and Hct remain accurate. What is the correct Canadian bench fix?",
          analogyHint:
            "You need to swap out the foggy plasma without changing the concentration of RBCs in the tube!",
          options: [
            {
              label:
                "Isovolumetric saline replacement: spin tube, remove exact plasma volume, add equal isotonic saline, re-run Hb, recalculate MCH & MCHC",
              nextId: "n8",
              isBestPractice: true,
              feedback:
                "Textbook Canadian bench mastery! Replacing milky plasma volume-for-volume with saline clears the optical path without diluting RBCs.",
            },
            {
              label: "Warm the lipemic EDTA tube at 37°C for 30 minutes and re-run",
              nextId: "n4",
              isBestPractice: false,
              feedback:
                "Careful! Warming at 37°C reverses cold agglutinins, not lipid turbidity. Choose the plasma-clearing rescue instead!",
            },
          ],
        },
        n5: {
          id: "n5",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "In-Vitro Hemolysis — Reject Specimen & Request Recollection",
          outcomeAction:
            "Do NOT release the CBC. In-vitro hemolysis (often from too small a needle gauge, traumatic draw, vigorous shaking, or freezing) destroys intact RBCs (lowering RBC and Hct) while releasing free Hb into plasma (keeping measured Hb artificially high → false ↑ MCHC). Reject the specimen per SOP, document hemolysis in the LIS, and request a fresh EDTA recollection. (If a carefully redrawn sample is still red, alert the clinician to possible true in-vivo intravascular hemolysis!)",
          canadaRule:
            "CAMLPR SC-4 & SC-9: Visually inspect integrity, reject hemolyzed CBC samples, document discrepancy in LIS, and trace pre-analytical collection errors.",
        },
        n6: {
          id: "n6",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "True Pathological Spherocytosis — Verify Morphology & Release SI Results",
          outcomeAction:
            "Confirm clear plasma, absence of cold agglutination, and moderate-to-marked spherocytes on the peripheral blood smear. Spherocytes lose membrane surface area and become mildly dehydrated, making Hereditary Spherocytosis (or Warm AIHA) the classic true cause of a genuinely elevated MCHC (~365–375 g/L). Release the verified SI CBC with a spherocyte morphology comment; expect follow-up DAT, reticulocyte count, bilirubin, or EMA-binding/osmotic fragility testing.",
          canadaRule:
            "CAMLPR EI-1 & EI-2: Differentiate true pathological morphology (spherocytes) from pre-analytical artifacts before releasing flagged indices.",
        },
        n7: {
          id: "n7",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Cold Agglutinin Resolved — 37°C Incubation & Warm Re-Run",
          outcomeAction:
            "After incubating at 37°C for 15–30 minutes and re-running immediately while warm, verify that RBC, MCV, Hct, and MCHC (320–360 g/L) normalize and satisfy the SI Rule of Three. If an extremely high-titer cold agglutinin still clumps after warming, use pre-warmed saline wash/replacement or pre-warmed slides for the smear. Document 'Sample warmed at 37°C due to cold agglutinin' in the LIS.",
          canadaRule:
            "CAMLPR PT-5 & EI-2: Apply method-limitation troubleshooting (37°C warming) and document all corrective actions transparently in the LIS.",
        },
        n8: {
          id: "n8",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Lipemia / Turbidity Resolved — Isovolumetric Saline Replacement",
          outcomeAction:
            "Centrifuge the EDTA tube, carefully pipette off a measured volume of turbid plasma without disturbing the buffy coat, add an identical volume of isotonic saline (0.85–0.9% NaCl), mix gently, and re-run ONLY for Hemoglobin (or use validated plasma blanking per analyzer SOP). Report the corrected Hb alongside the ORIGINAL accurate RBC, Hct, MCV, WBC, and PLT, and manually/LIS recalculate MCH (Hb/RBC) and MCHC (Hb/Hct). Append a lipemia comment in the LIS.",
          canadaRule:
            "CAMLPR PT-5 & EI-5: Eliminate spectrophotometric turbidity interference via isovolumetric saline replacement and preserve original unaffected cell counts.",
        },
      },
    },
    {
      id: "hm1-tree-2",
      title: "Unexpected Critical Low Platelets (< 30 ×10⁹/L) Bench Investigation Tree",
      subtitle:
        "Follow the exact Canadian MLT verification sequence when an analyzer flags PLT = 24 ×10⁹/L on a routine pre-op patient.",
      dacumCodes: ["SC-4", "SC-8", "PT-9", "EI-2", "EI-5"],
      startNodeId: "p1",
      nodes: {
        p1: {
          id: "p1",
          prompt:
            "A routine pre-op outpatient CBC flags critical PLT = 24 ×10⁹/L with an analyzer 'PLT Clumps?' flag. Previous PLT 3 months ago was 245 ×10⁹/L (delta-check fail!) and there is no bleeding history. What is your FIRST step?",
          analogyHint:
            "Before pulling the fire alarm and cancelling someone's surgery, inspect the delivery tube for a clot and look under the microscope!",
          options: [
            {
              label:
                "Hold critical notification briefly; check the EDTA tube for micro-clots and prepare/review a peripheral blood smear",
              nextId: "p2",
              isBestPractice: true,
              feedback:
                "Correct! Always verify an unexpected critical low platelet count for clots and pseudothrombocytopenia BEFORE calling the physician.",
            },
            {
              label:
                "Immediately phone the critical PLT of 24 ×10⁹/L to the surgeon before inspecting the tube or smear",
              nextId: "p_premature",
              isBestPractice: false,
              feedback:
                "Whoa—pause! Phoning an unverified artifactual critical platelet count can cause cancelled surgeries or unnecessary platelet transfusions.",
            },
          ],
        },
        p_premature: {
          id: "p_premature",
          prompt:
            "Calling an unverified critical platelet value when an analyzer flags platelet clumps is a major patient-safety hazard. Let us hold the call for two minutes and run the proper physical and microscopic checks!",
          analogyHint:
            "First check the tube physically for fibrin micro-clots, then examine the feathered edge of a blood smear.",
          options: [
            {
              label: "Inspect the EDTA tube for micro-clots and examine a peripheral blood smear",
              nextId: "p2",
              isBestPractice: true,
              feedback:
                "Smart pivot! Checking tube integrity first saves you from chasing smears on a clotted sample.",
            },
          ],
        },
        p2: {
          id: "p2",
          prompt:
            "You gently invert the lavender K2-EDTA tube and sweep through it with two wooden applicator sticks to detect hidden clots. What do you observe?",
          analogyHint:
            "A fibrin clot locks platelets up like glue on the factory floor—no correction math can rescue a clotted tube!",
          options: [
            {
              label: "A small gelatinous fibrin micro-clot sticks to the wooden applicator sticks",
              nextId: "p3",
              isBestPractice: true,
              feedback:
                "Caught it! Even a tiny micro-clot consumes massive numbers of platelets and invalidates the entire EDTA specimen.",
            },
            {
              label: "No clots or fibrin strands found; specimen is smooth and liquid—proceed to smear review",
              nextId: "p4",
              isBestPractice: true,
              feedback:
                "Good—tube is clot-free. Now scan the feathered edge and lateral margins (10×/40×) plus monolayer (100× oil).",
            },
          ],
        },
        p4: {
          id: "p4",
          prompt:
            "You examine the peripheral smear under low power (feathered edge & margins) and 100× oil immersion. What do you see?",
          analogyHint:
            "Platelet clumps get pushed all the way out to the feathered edge; giant platelets hide in the RBC lane; true thrombocytopenia looks genuinely empty.",
          options: [
            {
              label:
                "Large aggregates of clumped platelets along the feathered edge (or platelets ringing neutrophils — satellitism)",
              nextId: "p5",
              isBestPractice: true,
              feedback:
                "Classic EDTA-dependent pseudothrombocytopenia! The impedance aperture couldn't count those bundled clumps as platelets.",
            },
            {
              label:
                "No clumps, no satellitism; platelets are evenly distributed and truly scarce (1–2 per 100× oil field ≈ 15–30 ×10⁹/L)",
              nextId: "p6",
              isBestPractice: true,
              feedback:
                "Smear confirms TRUE critical thrombocytopenia—time for immediate critical-value escalation!",
            },
            {
              label:
                "No clumps, but numerous giant platelets (macrothrombocytes) nearly the size of RBCs are visible across the monolayer",
              nextId: "p7",
              isBestPractice: true,
              feedback:
                "Great eye! Giant platelets exceed the upper impedance platelet threshold and get miscounted as tiny RBCs.",
            },
          ],
        },
        p5: {
          id: "p5",
          prompt:
            "EDTA-dependent platelet clumping (pseudothrombocytopenia) confirmed on the feathered edge! What is the standard Canadian CAMLPR corrective action?",
          analogyHint:
            "Swap away from EDTA to a light-blue anticoagulant—and remember to correct for its 9:1 liquid dilution!",
          options: [
            {
              label:
                "Redraw in a light-blue 3.2% sodium citrate tube, confirm clump-free smear, run PLT, and multiply by 1.1",
              nextId: "p8",
              isBestPractice: true,
              feedback:
                "Spot on! Sodium citrate prevents EDTA-induced clumping, and multiplying by 1.1 corrects for the 10% liquid anticoagulant dilution.",
            },
            {
              label:
                "Warm the lavender EDTA tube to 37°C for 15 minutes and report the warmed EDTA platelet count as standard protocol",
              nextId: "p5",
              isBestPractice: false,
              feedback:
                "Careful! Warming at 37°C is the standard fix for cold RBC agglutinins; while rare cold platelet agglutinins respond to warming, standard Canadian CAMLPR protocol for EDTA clumping is redrawing in 3.2% sodium citrate and multiplying PLT × 1.1!",
            },
          ],
        },
        p3: {
          id: "p3",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Clotted EDTA Specimen — Reject & Request Fresh Recollection",
          outcomeAction:
            "Do NOT report any results from a clotted EDTA tube—platelet consumption and trapped cells invalidate the entire CBC. Reject the specimen immediately in the LIS, notify the clinical unit/phlebotomy, and request a fresh K2-EDTA collection with reminder to gently invert 8–10 times immediately after venipuncture.",
          canadaRule:
            "CAMLPR SC-4, SC-8 & PT-9: Identify clotted CBC tubes pre-analytically, reject promptly, and document specimen rejection in the LIS.",
        },
        p6: {
          id: "p6",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "True Critical Thrombocytopenia — Immediate Physician Notification",
          outcomeAction:
            "Because the tube is clot-free and the smear confirms true critical thrombocytopenia (< 30 ×10⁹/L; spontaneous bleeding risk < 20 ×10⁹/L), also scan quickly for schistocytes (TTP/HUS/DIC) or blasts (acute leukemia). Release the verified result and IMMEDIATELY telephone the critical value to the responsible physician/nurse using closed-loop read-back verification, logging date, time, person notified, and read-back in the LIS.",
          canadaRule:
            "CAMLPR EI-1 & Reporting Critical Values: Verify absence of artifact, then execute immediate telephone notification with documented read-back.",
        },
        p7: {
          id: "p7",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Giant Platelets (Macrothrombocytopenia) — Optical/Fluorescent PLT Verification",
          outcomeAction:
            "Standard electrical impedance misclassifies giant platelets as small RBCs, underestimating the platelet count. Re-run using the analyzer's optical or fluorescent platelet channel (PLT-O / PLT-F) if available, correlate with a manual smear platelet estimate (average PLT per 100× oil field × 15–20 ×10⁹/L per lab SOP) or manual hemacytometer count, and report with a 'Giant platelets present' morphology comment.",
          canadaRule:
            "CAMLPR PT-5 & EI-2: Recognize electrical impedance size-threshold limitations and apply validated optical/manual verification.",
        },
        p8: {
          id: "p8",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "EDTA Pseudothrombocytopenia Resolved — 3.2% Sodium Citrate (× 1.1)",
          outcomeAction:
            "Inspect a smear made from the light-blue 3.2% sodium citrate tube to confirm platelets are evenly distributed with NO clumping. Multiply the analyzer's citrate platelet count by 1.1 (correcting for the 9:1 blood-to-citrate dilution). Report the corrected platelet count alongside the ORIGINAL EDTA RBC, Hb, Hct, and WBC values, and add a permanent LIS alert ('EDTA-induced platelet clumping — collect citrate tube for PLT').",
          canadaRule:
            "CAMLPR EI-2 & EI-5: Verify clump-free citrate smear, apply × 1.1 dilution correction only to the affected parameter, and flag the patient's LIS profile.",
        },
      },
    },
  ],
  cheatSheet: [
    {
      category: "2026 Canadian SI Reference Ranges",
      rule: "Every CBC count & concentration is scaled per FULL LITER (L) in Canada—never g/dL or %.",
      siValue:
        "Hb: M 135–175, F 120–160 g/L | Hct: M 0.40–0.52, F 0.36–0.46 L/L | RBC: M 4.5–5.9, F 4.0–5.2 ×10¹²/L | WBC: 4.0–11.0 ×10⁹/L | PLT: 150–400 ×10⁹/L | ANC <1.5 ×10⁹/L = neutropenia",
      examTrap:
        "Legacy US books (Harr/Polansky/Elsevier) print Hb 14.0 g/dL and Hct 42%—multiply g/dL × 10 → g/L, and divide % ÷ 100 → L/L.",
      is2026Update: true,
    },
    {
      category: "SI RBC Indices Formulas",
      rule: "SI drops the messy US ×10 and ×100 multipliers from MCH and MCHC; only MCV uses ×1000.",
      siValue:
        "MCV (80–100 fL) = (Hct [L/L] × 1000) / RBC | MCH (27–33 pg) = Hb [g/L] / RBC | MCHC (320–360 g/L) = Hb [g/L] / Hct [L/L] | RDW-CV: 11.5–14.5%",
      examTrap:
        "Dividing Hb (g/L) by Hct (%) instead of Hct (L/L) leaves you off by a factor of 100! Always keep Hct as a decimal (e.g., 0.360 L/L).",
      is2026Update: true,
    },
    {
      category: "Canadian SI Rule of Three",
      rule: "Quick internal sanity check for analyzer accuracy—valid ONLY for normocytic, normochromic RBCs.",
      siValue:
        "RBC (×10¹²/L) × 30 ≈ Hb (g/L)  AND  Hb (g/L) × 0.003 ≈ Hct (L/L) ± 0.03 L/L",
      examTrap:
        "True severe microcytic/hypochromic anemia (IDA) or spherocytosis naturally breaks the Rule of Three—always correlate with smear morphology before calling it an artifact!",
    },
    {
      category: "Hematopoiesis & Bone Marrow M:E Ratio",
      rule: "Fetal sites: Yolk Sac (1st tri) → Liver & Spleen (2nd tri) → Bone Marrow (3rd tri/adult). CD34+ = Stem Cell.",
      siValue:
        "Normal adult M:E ratio = 3:1 to 4:1 | Lifespans: RBC 120 d, PLT 7–10 d, Blood Neutrophil 6–10 h",
      examTrap:
        "CML spikes M:E ratio (10:1–50:1) due to myeloid hyperplasia; Polycythemia Vera DECREASES M:E ratio due to erythroid hyperplasia; CLL/ALL are lymphoid (not counted in M:E).",
    },
    {
      category: "MCHC > 365 g/L Rescue Playbook",
      rule: "Physiologically impossible MCHC demands immediate plasma + smear triage before reporting.",
      siValue:
        "Cold Agglutinins → 37°C 15–30 min | Lipemia/Icterus/WBC >100 → Isovolumetric Saline Replacement | Cherry-red Hemolysis → Reject/Recollect | True Spherocytes (~365–375 g/L) → Verify & Release",
      examTrap:
        "NEVER warm lipemia (fat won't clear) and NEVER saline-replace a cold agglutinin before warming (IgM stays glued to the RBCs!).",
    },
    {
      category: "EDTA Pseudothrombocytopenia Fix",
      rule: "Unexpected critical PLT (<30 ×10⁹/L) → Check tube for micro-clots → Scan smear feathered edge for clumps/satellitism → Redraw in 3.2% Na Citrate.",
      siValue:
        "Corrected PLT = Citrate PLT × 1.1 (compensates for 9:1 blood-to-citrate dilution; verify smear is clump-free!)",
      examTrap:
        "Do NOT divide by 1.1 (dilution makes the raw citrate count 10% LOWER, so you MUST multiply × 1.1), and keep RBC/Hb/Hct/WBC from the original undiluted EDTA tube.",
    },
    {
      category: "nRBC WBC Correction & Retic RPI",
      rule: "Nucleated RBCs are miscounted as lymphocytes by impedance WBC apertures; subtract when ≥5 nRBCs/100 WBCs (or per SOP).",
      siValue:
        "Corrected WBC = (Uncorrected WBC × 100) / (100 + nRBCs) | Abs Retic: 25–85 ×10⁹/L | RPI = [Retic % × (Hct/0.45)] / Maturation Time (≥2–3 = adequate marrow response)",
      examTrap:
        "Modern Canadian analyzers (Sysmex XN) auto-subtract NRBCs via fluorescence—never double-correct an already auto-corrected WBC count!",
      is2026Update: true,
    },
    {
      category: "Pre-Analytical, Scatter & Centrifuge Safety",
      rule: "Short-draw excess K2-EDTA shrinks RBCs (↓ Hct/MCV, ↑ MCHC); aged EDTA (>24 h) swells RBCs (↑ MCV/Hct, ↓ MCHC); small needle = shear hemolysis.",
      siValue:
        "Flow Scatter: FSC = Size (Monocyte highest), SSC = Granularity (Granulocytes highest) | Broken Centrifuge Tube = Wait 30 min closed | Electrical Motor Fire = Class C Extinguisher",
      examTrap:
        "Tourniquet >1 min causes HEMOCONCENTRATION (↑ RBC/Hb/Hct/protein), whereas too small a needle gauge directly causes mechanical HEMOLYSIS; sudden +12 fL MCV delta check = suspect Wrong Blood in Tube (WBIT)!",
    },
  ],
  questions: [
    {
      id: "hm1-q1",
      discipline: "hematology",
      moduleId: "hm-1",
      dacumDomain: "PT",
      dacumCode: "PT-10",
      difficulty: "foundational",
      stem: "During the second trimester of fetal development (months 3 to 6 of gestation), which organs serve as the primary headquarters for hematopoiesis before production shifts permanently to the bone marrow?",
      options: [
        "Yolk sac and thymus",
        "Liver and spleen",
        "Pelvic bones and sternum",
        "Lymph nodes and kidneys",
      ],
      correctIndex: 1,
      analogyRationale:
        "Remember the Bone Marrow Factory relocating headquarters twice: 1st trimester starts in the Yolk Sac (mesoblastic phase), 2nd trimester shifts to the Liver and Spleen (hepatic phase), and 3rd trimester through adulthood settles into the Bone Marrow (medullary phase). That is also why the liver and spleen can reopen as emergency backup factories (extramedullary hematopoiesis) in adult marrow failure!",
      distractorNotes: [
        "Yolk sac is the 1st-trimester (mesoblastic) site, and the thymus trains T-lymphocytes rather than serving as the primary total blood factory.",
        "Pelvic bones and sternum are the primary adult medullary sites (3rd trimester onward), not 2nd-trimester fetal headquarters.",
        "Kidneys produce erythropoietin (EPO) to signal the factory, and lymph nodes handle lymphocyte responses—neither is the primary fetal blood-cell factory.",
      ],
      sourceCitation: "ML 7111 Hematology Checklist (Section B: Hematopoiesis); Elsevier MLS Review Ch. 2.",
    },
    {
      id: "hm1-q2",
      discipline: "hematology",
      moduleId: "hm-1",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "applied",
      stem: "A healthy adult bone marrow normally exhibits a Myeloid-to-Erythroid (M:E) ratio of 3:1 to 4:1. Which clinical condition characteristically produces a markedly INCREASED M:E ratio (e.g., 20:1)?",
      options: [
        "Chronic Myelogenous Leukemia (CML)",
        "Polycythemia Vera",
        "Chronic Lymphocytic Leukemia (CLL)",
        "Acute Lymphoblastic Leukemia (ALL)",
      ],
      correctIndex: 0,
      analogyRationale:
        "The M:E ratio compares granulocytic/myeloid factory workers (numerator) to erythroid RBC workers (denominator). In CML, uncontrolled proliferation of the Myeloid granulocytic wing floods the marrow, skyrocketing the M:E ratio to 10:1–50:1!",
      distractorNotes: [
        "Polycythemia Vera expands the erythroid (RBC) denominator strongly, which DECREASES the M:E ratio rather than increasing it.",
        "CLL is a clonal proliferation of mature lymphoid B-cells—lymphocytes are NOT included in the Myeloid-to-Erythroid ratio!",
        "ALL is a lymphoid malignancy of immature lymphoblasts—like CLL, lymphoid cells are excluded from the M:E calculation.",
      ],
      sourceCitation: "Kanee Verified CSMLS Recall (Oct 2020 Q7: Increased M:E Ratio); Elsevier MLS Review Ch. 2.",
    },
    {
      id: "hm1-q3",
      discipline: "hematology",
      moduleId: "hm-1",
      dacumDomain: "EI",
      dacumCode: "EI-3",
      difficulty: "applied",
      is2026Update: true,
      canadaUpdateNote:
        "Canadian CAMLPR exams exclusively use SI units: MCV = (Hct [L/L] × 1000) / RBC, MCH = Hb [g/L] / RBC, and MCHC = Hb [g/L] / Hct [L/L].",
      stem: "An adult patient's Canadian SI CBC reports RBC = 4.00 ×10¹²/L, Hb = 112 g/L, and Hct = 0.320 L/L. What are the accurately calculated MCV, MCH, and MCHC in SI units?",
      options: [
        "MCV 70.0 fL, MCH 28.0 pg, MCHC 350 g/L",
        "MCV 80.0 fL, MCH 35.0 pg, MCHC 280 g/L",
        "MCV 80.0 fL, MCH 28.0 pg, MCHC 350 g/L",
        "MCV 80.0 fL, MCH 28.0 pg, MCHC 35.0 g/L",
      ],
      correctIndex: 2,
      analogyRationale:
        "Use the clean Canadian SI Delivery Fleet shortcuts! Truck Size MCV = (0.320 × 1000) / 4.00 = 320 / 4.00 = 80.0 fL. Cargo Weight MCH = 112 / 4.00 = 28.0 pg. Cargo Density MCHC = 112 / 0.320 = 350 g/L. Notice how SI needs zero messy ×10 or ×100 factors for MCH and MCHC!",
      distractorNotes: [
        "70.0 fL mistakenly divides 280 by 4.00 instead of converting Hct 0.320 L/L × 1000 = 320.",
        "This option swaps MCH (28.0 pg) and MCHC (350 g/L), confusing cargo weight per truck with cargo density per liter of packed RBCs.",
        "35.0 g/L is a classic US-unit trap—35.0 is g/dL (legacy Harr/Polansky units), which equals 350 g/L in Canadian SI units!",
      ],
      sourceCitation: "CAMLPR Hematology DACUM (EI-3); 2026 Canadian SI Unit Reference Standard.",
    },
    {
      id: "hm1-q4",
      discipline: "hematology",
      moduleId: "hm-1",
      dacumDomain: "EI",
      dacumCode: "EI-5",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "Exact Canadian SI recall values: MCHC = 110 / 0.298 = 369 g/L (equivalent to 36.9 g/dL in legacy US texts).",
      stem: "A patient presents with mild jaundice and splenomegaly. Their verified CBC (clear plasma, no RBC agglutination on smear) shows: RBC 3.30 ×10¹²/L, Hb 110 g/L, and Hct 0.298 L/L. Which anemia best correlates with these SI results?",
      options: [
        "Aplastic anemia",
        "Hereditary spherocytosis",
        "Hereditary elliptocytosis",
        "Beta-thalassemia minor",
      ],
      correctIndex: 1,
      analogyRationale:
        "Calculate the cargo density (MCHC) right away: 110 g/L ÷ 0.298 L/L = 369 g/L (with normocytic MCV = 298 / 3.30 = 90.3 fL)! With clear plasma and zero clumping on the smear, Hereditary Spherocytosis is the signature true cause of a genuinely elevated MCHC above 360–365 g/L because spherical RBCs lose membrane and become hyperdense.",
      distractorNotes: [
        "Aplastic anemia is typically normocytic and normochromic (normal MCHC 320–360 g/L) with pancytopenia, not an elevated MCHC.",
        "Hereditary elliptocytosis shows cigar-shaped elliptocytes with a normal MCHC (320–360 g/L), not dehydrated hyperdense cells.",
        "Beta-thalassemia minor produces microcytic, hypochromic RBCs (MCV < 75 fL, normal-to-low MCHC) with a disproportionately high RBC count.",
      ],
      sourceCitation: "Kanee Verified CSMLS Recall (Oct 2020 Q20: Hereditary Spherocytosis SI CBC); ML 7111 Section E.",
    },
    {
      id: "hm1-q5",
      discipline: "hematology",
      moduleId: "hm-1",
      dacumDomain: "EI",
      dacumCode: "EI-2",
      difficulty: "case",
      stem: "An EDTA sample arriving from a cold rural clinic yields: RBC 1.75 ×10¹²/L, Hb 136 g/L, Hct 0.220 L/L, MCV 125.7 fL, and MCHC 618 g/L. Spun plasma is clear straw-colored, and the peripheral smear reveals massive clumps of agglutinated red cells. What is the correct bench action?",
      options: [
        "Perform isovolumetric saline plasma replacement and re-run hemoglobin",
        "Reject the sample for in-vitro hemolysis and request a new EDTA draw",
        "Redraw the patient in a light-blue 3.2% sodium citrate tube and multiply RBC × 1.1",
        "Incubate the EDTA tube at 37°C for 15–30 minutes and re-run immediately while warm",
      ],
      correctIndex: 3,
      analogyRationale:
        "Three delivery trucks glued together by cold IgM agglutinins get counted by the airport scanner as ONE giant truck (↓↓ RBC, ↑ MCV, ↓ calculated Hct), while lysed Hb stays completely accurate—pushing MCHC sky-high to 618 g/L! Warming the tube to body temperature (37°C for 15–30 min) breaks the IgM glue so every RBC marches single-file again.",
      distractorNotes: [
        "Saline replacement fixes turbid/lipemic plasma interfering with spectrophotometric Hb—here Hb is accurate and the plasma is clear!",
        "Hemolysis turns spun plasma bright cherry-red, whereas this plasma is clear straw-colored and the smear explicitly shows RBC agglutinates.",
        "Light-blue 3.2% sodium citrate × 1.1 is the rescue for EDTA-dependent platelet clumping, not cold IgM RBC agglutinins.",
      ],
      sourceCitation: "CAMLPR Hematology DACUM (PT-5, EI-2, EI-5); ML 7111 Autoanalyzer Interferences.",
    },
    {
      id: "hm1-q6",
      discipline: "hematology",
      moduleId: "hm-1",
      dacumDomain: "PT",
      dacumCode: "PT-5",
      difficulty: "case",
      stem: "A patient with severe hypertriglyceridemia has the following CBC: RBC 4.60 ×10¹²/L, Hb 172 g/L, Hct 0.414 L/L, MCV 90.0 fL, and MCHC 415 g/L. The smear shows no RBC agglutination or spherocytes, but centrifuged plasma looks grossly milky. Which corrective procedure resolves this interference?",
      options: [
        "Isovolumetric saline replacement of the plasma, re-running Hb and recalculating MCH and MCHC from the original RBC and Hct",
        "Incubating the tube in a 37°C water bath for 30 minutes and re-running the complete CBC",
        "Reporting the analyzer Hb as-is and subtracting 30 g/L as a standard lipemia correction",
        "Diluting the whole blood 1:2 with saline and multiplying only the MCHC by 2",
      ],
      correctIndex: 0,
      analogyRationale:
        "Milky lipemic plasma fogs up the hemoglobin spectrophotometer's light beam, falsely raising Hb (172 g/L vs. expected ~138 g/L) and MCHC (415 g/L), while leaving the impedance RBC and MCV completely accurate! Swapping an exact measured volume of milky plasma for an equal volume of isotonic saline clears the optical glass without diluting the RBCs.",
      distractorNotes: [
        "Warming at 37°C resolves cold IgM agglutinins, not chylomicron lipid turbidity.",
        "There is no arbitrary 'subtract 30 g/L' rule—turbidity varies dramatically with triglyceride level and must be physically removed or optically blanked.",
        "Diluting whole blood 1:2 halves RBC, Hb, and Hct equally (leaving MCHC unchanged unless turbidity drops nonlinearly) and risks invalidating cell counts without plasma removal.",
      ],
      sourceCitation: "CAMLPR Hematology DACUM (PT-5, EI-2); Elsevier MLS Review Ch. 2 (Hemoglobinometry Troubleshooting).",
    },
    {
      id: "hm1-q7",
      discipline: "hematology",
      moduleId: "hm-1",
      dacumDomain: "EI",
      dacumCode: "EI-2",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "Standard Canadian CAMLPR protocol for EDTA pseudothrombocytopenia: confirm clot-free tube + feathered-edge clumps, redraw in 3.2% Na Citrate, verify clump-free citrate smear, multiply citrate PLT × 1.1.",
      stem: "An asymptomatic pre-operative patient's lavender K2-EDTA tube shows PLT = 26 ×10⁹/L with a 'PLT Clumps' flag. No micro-clots are found in the tube, but large platelet aggregates pack the feathered edge of the smear. A fresh light-blue 3.2% sodium citrate tube shows NO clumps on its smear and reads PLT = 210 ×10⁹/L. What platelet count should you report?",
      options: [
        "26 ×10⁹/L with a critical value phone call",
        "191 ×10⁹/L (210 ÷ 1.1)",
        "231 ×10⁹/L (210 × 1.1) with an LIS comment noting EDTA-induced platelet clumping",
        "210 ×10⁹/L directly without adjustment, replacing the EDTA Hb and RBC values with the citrate values",
      ],
      correctIndex: 2,
      analogyRationale:
        "The light-blue 3.2% sodium citrate tube holds liquid anticoagulant in a 9:1 blood-to-citrate ratio, diluting the blood by 10% so the raw citrate count (210) is slightly LOWER than reality. Multiply 210 × 1.1 = 231 ×10⁹/L to restore the true normal platelet count, keep the original undiluted EDTA RBC/Hb/Hct/WBC, and flag EDTA clumping in the LIS!",
      distractorNotes: [
        "26 ×10⁹/L is a false artifactual count from EDTA clumping—calling it as a critical value could unnecessarily cancel the patient's surgery.",
        "Dividing by 1.1 shrinks an already 10%-diluted count even further—always MULTIPLY citrate PLT × 1.1!",
        "Reporting 210 unadjusted understates the true count by ~10%, and substituting diluted citrate RBC/Hb values introduces an unnecessary 10% error into unaffected parameters.",
      ],
      sourceCitation: "CAMLPR Hematology DACUM (SC-4, EI-2, EI-5); ML 7111 Autoanalyzer Interferences.",
    },
    {
      id: "hm1-q8",
      discipline: "hematology",
      moduleId: "hm-1",
      dacumDomain: "EI",
      dacumCode: "EI-5",
      difficulty: "applied",
      is2026Update: true,
      canadaUpdateNote:
        "Modern 2026 Canadian analyzers (e.g., Sysmex XN) auto-subtract NRBCs via fluorescence, but CAMLPR still examines manual correction whenever verifying unflagged impedance counts or when ≥5 nRBCs/100 WBCs are present.",
      stem: "An infant's automated impedance analyzer (without auto-NRBC subtraction enabled) reports an uncorrected WBC count of 24.0 ×10⁹/L. Your 100-cell manual differential identifies 50 nucleated RBCs (nRBCs) per 100 WBCs. What is the Corrected WBC count?",
      options: [
        "12.0 ×10⁹/L",
        "16.0 ×10⁹/L",
        "18.0 ×10⁹/L",
        "36.0 ×10⁹/L",
      ],
      correctIndex: 1,
      analogyRationale:
        "Those 50 nucleated RBC stowaways sneaked through the WBC impedance scanner because their nuclei survived lysis! Apply the formula: Corrected WBC = (Uncorrected WBC × 100) / (100 + nRBCs) = (24.0 × 100) / (100 + 50) = 2400 / 150 = 16.0 ×10⁹/L.",
      distractorNotes: [
        "12.0 ×10⁹/L assumes 100 nRBCs per 100 WBCs (cutting WBC in half), rather than 50 nRBCs per 100 WBCs.",
        "18.0 ×10⁹/L results from subtracting a flat 25% instead of dividing by (100 + 50) = 150.",
        "36.0 ×10⁹/L mistakenly INCREASES the WBC count—nRBCs falsely inflate the raw count, so the corrected WBC must always be LOWER than the uncorrected value!",
      ],
      sourceCitation: "CAMLPR Hematology DACUM (EI-3, EI-5); Elsevier MLS Review Ch. 2; Harr Ch. 4.",
    },
    {
      id: "hm1-q9",
      discipline: "hematology",
      moduleId: "hm-1",
      dacumDomain: "SC",
      dacumCode: "SC-4",
      difficulty: "applied",
      stem: "A severely underfilled 4.0 mL lavender K2-EDTA tube containing only 0.4 mL of blood arrives in hematology for a CBC. What osmotic artifact does excess EDTA cause on red blood cell indices?",
      options: [
        "RBC osmotic swelling → falsely increased MCV and Hct, falsely decreased MCHC",
        "Spontaneous RBC lysis → falsely decreased Hb and falsely increased RBC",
        "Selective platelet satellitism with completely unaffected RBC indices",
        "RBC osmotic shrinkage → falsely decreased Hct and MCV, falsely increased MCHC",
      ],
      correctIndex: 3,
      analogyRationale:
        "Excess hypertonic EDTA in a short-draw tube pulls water OUT of the red cell trucks like raisins! Shrunken cells yield falsely LOW MCV and Hct, which in turn makes MCHC (Hb ÷ falsely low Hct) appear falsely HIGH, accompanied by echinocytes/crenated cells. Reject the underfilled tube per SC-4/SC-8!",
      distractorNotes: [
        "Osmotic swelling (↑ MCV, ↑ Hct, ↓ MCHC) is caused by AGED EDTA specimens stored >24 hours at room temperature, NOT excess EDTA short draws!",
        "Excess EDTA shrinks RBCs rather than lysing them outright, and hemolysis lowers RBC count rather than raising it.",
        "Short-draw excess EDTA markedly alters RBC volume (MCV/Hct/MCHC) and degrades leukocyte morphology; it is not limited to platelets.",
      ],
      sourceCitation: "CAMLPR Hematology DACUM (SC-4, SC-8, SC-9); Elsevier MLS Review Ch. 2.",
    },
    {
      id: "hm1-q10",
      discipline: "hematology",
      moduleId: "hm-1",
      dacumDomain: "SC",
      dacumCode: "SC-9",
      difficulty: "foundational",
      stem: "Which venipuncture collection technique is MOST directly responsible for causing mechanical specimen hemolysis in a hematology blood sample?",
      options: [
        "Using too small of a needle diameter (e.g., 25G–27G) during aspiration",
        "Leaving the tourniquet applied for longer than one minute",
        "Transporting properly filled tubes upright in a rack",
        "Collecting blood carefully from an antecubital vein with a 21G needle",
      ],
      correctIndex: 0,
      analogyRationale:
        "Forcing RBC delivery trucks at high speed through a tiny narrow tunnel (too small a needle bore) physically shears their membranes open—causing mechanical in-vitro hemolysis! Always match needle gauge appropriately (typically 21G–22G for routine adult venipuncture).",
      distractorNotes: [
        "Leaving a tourniquet on >1 minute causes venous stasis and HEMOCONCENTRATION (falsely ↑ RBC, Hb, Hct, proteins, Ca²⁺), not primary mechanical hemolysis.",
        "Transporting tubes upright in a rack actually prevents agitation and hemolysis—it is best practice!",
        "A 21G needle in the antecubital fossa is the gold-standard routine adult venipuncture technique.",
      ],
      sourceCitation: "Kanee Verified CSMLS Recall (Oct 2020 Q22: Collection Technique Causing Hemolysis); CAMLPR SC-1 & SC-9.",
    },
    {
      id: "hm1-q11",
      discipline: "hematology",
      moduleId: "hm-1",
      dacumDomain: "PT",
      dacumCode: "PT-5",
      difficulty: "foundational",
      is2026Update: true,
      canadaUpdateNote:
        "Modern 2026 Canadian hematology platforms predominantly use cyanide-free Sodium Lauryl Sulfate (SLS) to eliminate hazardous cyanide waste, while classic Cyanmethemoglobin principles remain tested.",
      stem: "In classic Cyanmethemoglobin (HiCN) photometry read at 540 nm, Drabkin's reagent converts all forms of hemoglobin EXCEPT one—and what cyanide-free alternative reagent is predominantly used on modern 2026 Canadian automated hematology analyzers?",
      options: [
        "Carboxyhemoglobin is not converted; modern analyzers use potassium ferricyanide",
        "Methemoglobin is not converted; modern analyzers use acetic acid",
        "Sulfhemoglobin is not converted; modern analyzers use Sodium Lauryl Sulfate (SLS)",
        "Fetal hemoglobin (HbF) is not converted; modern analyzers use methylene blue",
      ],
      correctIndex: 2,
      analogyRationale:
        "Drabkin's reagent (potassium ferricyanide + potassium cyanide) converts oxy-, deoxy-, carboxy-, and methemoglobin into cyanmethemoglobin—everything EXCEPT sulfhemoglobin! Because cyanide waste creates major WHMIS safety and disposal hazards, modern 2026 Canadian analyzers (Sysmex XN, Beckman DxH) use non-toxic Sodium Lauryl Sulfate (SLS) to form an SLS-hemoglobin complex safely.",
      distractorNotes: [
        "Carboxyhemoglobin IS slowly converted by Drabkin's reagent (just needs slightly longer reaction time), and potassium ferricyanide is part of classic Drabkin's reagent, not the cyanide-free replacement.",
        "Methemoglobin is literally the intermediate step of cyanmethemoglobin conversion, and acetic acid lyses RBCs in manual WBC diluting fluid (Turk's), not SLS hemoglobinometry.",
        "HbF converts normally in cyanmethemoglobin, and methylene blue is a supravital stain/anaerobic indicator rather than an automated Hb reagent.",
      ],
      sourceCitation: "ML 7111 Hematology Checklist (Hemoglobin Measurement Principles); CAMLPR PT-5 & SF-5.",
    },
    {
      id: "hm1-q12",
      discipline: "hematology",
      moduleId: "hm-1",
      dacumDomain: "PT",
      dacumCode: "PT-4",
      difficulty: "applied",
      stem: "On an automated hematology analyzer or flow cytometer using laser optical detection, Forward Scatter (FSC) correlates with cell size while Side Scatter (SSC) correlates with internal granularity. Which normal circulating blood cell generates the GREATEST Forward Scatter (FSC)?",
      options: [
        "Nucleated red blood cell (nRBC)",
        "Monocyte",
        "Mature small lymphocyte",
        "Segmented neutrophil",
      ],
      correctIndex: 1,
      analogyRationale:
        "Picture the Airport Laser Scanner measuring the size of a cell's straight-ahead shadow (Forward Scatter = Size)! Among normal peripheral blood cells, the Monocyte (~12–20 µm) is the largest truck on the road, generating the greatest Forward Scatter! (By contrast, Neutrophils/Eosinophils generate the highest Side Scatter because of their dense internal granules.)",
      distractorNotes: [
        "nRBCs are small (~8–10 µm), comparable to small lymphocytes, producing low forward scatter.",
        "Mature small lymphocytes (~7–10 µm) are the smallest circulating leukocytes, yielding the lowest FSC and lowest SSC.",
        "Segmented neutrophils (~10–15 µm) produce the highest SIDE scatter (SSC = internal granules/lobes), but are smaller in diameter than monocytes.",
      ],
      sourceCitation: "Kanee Verified CSMLS Recall (Oct 2020 Q28: Flow Cytometry Most Forward Scatter); ML 7111 Autoanalyzers & Flow Cytometry.",
    },
    {
      id: "hm1-q13",
      discipline: "hematology",
      moduleId: "hm-1",
      dacumDomain: "RC",
      dacumCode: "EI-5",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "Canadian SI absolute neutrophil count (ANC) cutoffs: neutropenia < 1.5 ×10⁹/L; critical severe neutropenia (high febrile sepsis risk) < 0.5 ×10⁹/L.",
      stem: "An oncology patient undergoing chemotherapy has a verified, clot-free CBC showing WBC = 1.2 ×10⁹/L and a smear-confirmed Absolute Neutrophil Count (ANC) of 0.4 ×10⁹/L (neutropenia threshold < 1.5 ×10⁹/L; critical severe neutropenia < 0.5 ×10⁹/L). What is your required reporting action?",
      options: [
        "Auto-verify the result silently since oncology patients frequently have low WBC counts",
        "Hold the result until tomorrow morning's repeat CBC confirms whether ANC drops further",
        "Leave a voicemail on the clinic's general line without waiting for confirmation",
        "Immediately telephone the critical ANC result to the responsible clinical team with closed-loop read-back and full LIS documentation",
      ],
      correctIndex: 3,
      analogyRationale:
        "With an ANC of 0.4 ×10⁹/L, the patient's frontline bacterial-defense squad is critically depleted—they face life-threatening neutropenic sepsis! Once verified artifact-free, Canadian accreditation standards mandate immediate live telephone notification to an authorized clinician using closed-loop read-back, logging date, time, recipient, and read-back in the LIS.",
      distractorNotes: [
        "Even in oncology patients, first-time or qualifying critical ANC values per hospital SOP require active critical-value notification—never ignore a critical sepsis threshold.",
        "Delaying a verified critical ANC until the next day could cost a febrile neutropenic patient hours of life-saving IV antibiotics.",
        "Voicemails do not confirm receipt or provide closed-loop read-back verification and fail Canadian patient-safety standards.",
      ],
      sourceCitation: "Kanee Verified CSMLS Recall (Oct 2020 Q40: Neutropenia Cutoff); CAMLPR Hematology Critical Value Reporting & ML 7111.",
    },
    {
      id: "hm1-q14",
      discipline: "hematology",
      moduleId: "hm-1",
      dacumDomain: "QA",
      dacumCode: "EI-5",
      difficulty: "applied",
      stem: "During routine validation, the LIS triggers a delta-check alert on a non-transfused inpatient: yesterday's MCV was 86 fL and today's MCV is 98 fL (+12 fL shift in 24 hours), while the specimen is fresh, clear, and free of cold agglutinins. Why is an acute MCV delta check a top-priority quality safeguard?",
      options: [
        "MCV is biologically very stable day-to-day; a sudden +12 fL jump strongly flags potential specimen misidentification (Wrong Blood in Tube)",
        "MCV normally swings by ±15 fL after every meal, so the delta check can be overridden immediately",
        "An overnight +12 fL increase in MCV is the expected rapid response to a single oral dose of vitamin B12",
        "MCV delta checks only detect calibration drift on the hemoglobin spectrophotometer",
      ],
      correctIndex: 0,
      analogyRationale:
        "Because RBC trucks live 120 days, less than 1% of the fleet gets replaced each day! Without a massive transfusion, cold agglutinin, or aged swollen tube, a patient's MCV simply CANNOT jump +12 fL overnight. That makes MCV the ultimate built-in barcode detective for catching Wrong Blood in Tube (WBIT) before a tragic misdiagnosis occurs!",
      distractorNotes: [
        "Meals do NOT shift MCV by ±15 fL (lipemia interferes with Hb/MCHC, not MCV)—never override an unexplained MCV delta check!",
        "Vitamin B12 therapy treats macrocytic anemia (lowering high MCV over weeks, not raising normal MCV overnight).",
        "MCV is measured by electrical impedance/sizing, not the hemoglobin spectrophotometer, and calibration drift would affect QC and Bull's moving averages across many patients simultaneously.",
      ],
      sourceCitation: "CAMLPR Hematology DACUM (PT-1, EI-5); Elsevier MLS Review Ch. 2 (Quality Assurance & Delta Checks).",
    },
    {
      id: "hm1-q15",
      discipline: "hematology",
      moduleId: "hm-1",
      dacumDomain: "SF",
      dacumCode: "SF-8",
      difficulty: "applied",
      stem: "While spinning an EDTA specimen to inspect plasma clarity, you hear a sharp crack inside the closed benchtop centrifuge indicating a broken blood tube. What is the correct immediate biosafety protocol?",
      options: [
        "Open the lid immediately once the rotor stops so you can wipe up the blood before it dries",
        "Wait 5 minutes, open the lid, and pick the broken glass pieces out quickly with gloved fingers",
        "Turn off and unplug the centrifuge, keep the lid closed for at least 30 minutes to let aerosols settle, then wear PPE and remove glass with forceps into a sharps container",
        "Spray 70% ethanol through the lid vent while the rotor is still spinning to sterilize the chamber",
      ],
      correctIndex: 2,
      analogyRationale:
        "A broken tube spinning at thousands of RPM turns blood into an invisible infectious aerosol cloud! Keeping the centrifuge powered off and tightly shut for a full 30 minutes lets those droplets settle safely before you don full PPE, remove glass strictly with forceps/tongs (never hands!) into a sharps container, and disinfect thoroughly. (And remember: if the centrifuge motor catches electrical fire, use a Class C fire extinguisher!)",
      distractorNotes: [
        "Opening the lid right away releases infectious bloodborne aerosols straight into your breathing zone and across the bench.",
        "Five minutes is far too short for infectious aerosols to settle, and picking up broken contaminated glass with gloved fingers risks a serious percutaneous needle/sharps injury!",
        "Spraying flammable 70% ethanol into a running electrical centrifuge creates an explosive fire hazard and fails to neutralize settled bloodborne spills properly.",
      ],
      sourceCitation: "Kanee Verified CSMLS Recalls (Oct 2020 Q9 Centrifuge Break 30 min & Q41 Class C Fire); CAMLPR SF-4, SF-8 & SF-9.",
    },
  ],
  sources: [
    "CAMLPR Hematology Field-of-Practice DACUM Competency Profile (Feb 2025): SC-1–10, PT-1–10, EI-1–6, SF-1–10",
    "ML 7111 Clinical Hematology Topic Checklist (Hematopoiesis, CBC Parameters, Autoanalyzer Interferences & Troubleshooting)",
    "Elsevier Medical Laboratory Science Review, Polansky Quick Review Cards & Harr MLS Review (Updated to 2026 Canadian SI Units)",
    "Kanee Verified CSMLS Exam Recalls (Oct 2020: M:E Ratio, Hereditary Spherocytosis SI CBC, Hemolysis, Flow Cytometry FSC, Neutropenia, Centrifuge Safety)",
    "2026 Canadian Lab Standards: SI Reporting (g/L, L/L, ×10¹²/L, ×10⁹/L), Cyanide-Free SLS Hemoglobinometry & WHO 5th Ed. (2022) Alignment",
  ],
};
