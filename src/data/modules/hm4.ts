import type { StudyModule } from "@/types/portal";

export const HM4_MODULE: StudyModule = {
  id: "hm-4",
  code: "HM-4",
  discipline: "hematology",
  order: 4,
  title: "Macrocytic & Hemolytic Anemias, Hemoglobinopathies & Reticulocyte Calculations",
  subtitle:
    "Megaloblastic B12 vs. folate deficiency, SI reticulocyte & RPI math, intravascular vs. extravascular hemolysis, Hereditary Spherocytosis, G6PD, PNH, AIHA, and HbS/HbC electrophoresis & HPLC.",
  status: "ready",
  releasePhase: 3,
  estimatedMinutes: 95,
  dacumDomains: ["EI", "PT", "RC"],
  dacumSummary:
    "Covers CAMLPR Hematology DACUM Evaluation & Interpretation (EI-1, EI-2, EI-3, EI-5, EI-6: macrocytic megaloblastic vs. non-megaloblastic anemia, B12/folate/MMA correlation, SI reticulocyte and RPI evaluation, intravascular vs. extravascular hemolysis, Hereditary Spherocytosis, G6PD, PNH, warm/cold AIHA, and qualitative hemoglobinopathies), Preparation & Testing (PT-3, PT-4, PT-5, PT-9, PT-10: supravital reticulocyte/Heinz body staining, method limitations of sickle solubility and G6PD timing, EMA-binding and CD55/CD59/FLAER flow cytometry, alkaline/acid electrophoresis, and HPLC/CE), and Reporting & Communication (RC-1, RC-3, RC-5, RC-7: critical hemolytic/MAHA reporting, reflex confirmation referrals, and standardized LIS documentation).",
  audioUrl: "/audio/hm-4.mp3",
  audioDurationSec: 1380,
  podcastChapters: [
    {
      index: 0,
      title: "Megaloblastic vs. Non-Megaloblastic Macrocytosis (B12 vs. Folate)",
      startSec: 0,
      analogyId: "hm4-a1",
      treeId: "hm4-tree-1",
      summary:
        "Overinflated Balloon with a Slow DNA Printer: oval macrocytes, hypersegmented neutrophils (≥6 lobes), ineffective erythropoiesis, B12 (↑ MMA + neuropathy + Anti-IF) vs. Folate, and round non-megaloblastic macrocytes.",
    },
    {
      index: 1,
      title: "Factory Surge Counter (SI Retic/RPI Math) & Intravascular vs. Extravascular Hemolysis",
      startSec: 260,
      analogyId: "hm4-a1",
      summary:
        "Canadian SI Absolute Reticulocytes, Corrected Retic, and RPI maturation math (≥2–3 vs. <2), plus Burst Pipe Inside the Highway (intravascular) vs. Quiet Scrapyard Recycling (extravascular).",
    },
    {
      index: 2,
      title: "Splenic Obstacle-Course Hemolytic Anemias — HS, G6PD, PNH & AIHA",
      startSec: 560,
      analogyId: "hm4-a3",
      treeId: "hm4-tree-2",
      summary:
        "Hereditary Spherocytosis (↑ MCHC + 2026 EMA-binding flow), G6PD (supravital Heinz bodies, bite cells & acute-crisis timing trap), PNH (PIGA + 2026 FLAER/CD55/CD59 flow), and Warm IgG vs. Cold IgM AIHA.",
    },
    {
      index: 3,
      title: "The Hemoglobin Gel Race — HbS, HbC, Solubility Traps & 2026 HPLC",
      startSec: 860,
      analogyId: "hm4-a2",
      treeId: "hm4-tree-2",
      summary:
        "Beta-6 mutations (HbS Valine, HbC Lysine crystals), sodium dithionite solubility limitations, Alkaline pH 8.4 (C-S-F-A) vs. Acid Citrate Agar pH 6.2 (F-A-S-C), and 2026 primary HPLC/Capillary Electrophoresis.",
    },
    {
      index: 4,
      title: "Canadian CAMLPR 5-Question Rapid-Fire Oral Drill",
      startSec: 1140,
      analogyId: "hm4-a2",
      summary:
        "Five fast-paced CAMLPR bench drills with Dr. Maya and Sam covering MMA/B12 neuropathy, SI RPI calculations, intravascular PNH flow cytometry, G6PD timing traps, and Hb electrophoresis confirmation.",
    },
  ],
  podcastTranscript: [
    // === CHAPTER 0: Megaloblastic vs. Non-Megaloblastic Macrocytosis ===
    {
      id: "hm4-t1",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Welcome back to CAMLPR Mastery Studio! I am Dr. Maya, sitting across the hematology bench from Sam, ready to master Module Four: Macrocytic and Hemolytic Anemias, Hemoglobinopathies, and Reticulocyte Calculations. By the end of this conversation, you will read megaloblastic smears, nail Canadian SI reticulocyte math, separate intravascular from extravascular hemolysis, and decode hemoglobin gels and HPLC peaks like a seasoned Canadian technologist.",
    },
    {
      id: "hm4-t2",
      speaker: "Sam",
      chapterIndex: 0,
      text: "I have been looking forward to this module, Dr. Maya! Last time we built the House-Building analogy for microcytic anemias under eighty femtoliters. Now when a patient's MCV climbs ABOVE one hundred femtoliters into macrocytic anemia, what is our very first mental fork in the road?",
    },
    {
      id: "hm4-t3",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Lock in our first vivid everyday analogy: the Overinflated Balloon with a Slow DNA Printer! Whenever MCV climbs above one hundred femtoliters, immediately split Megaloblastic from Non-Megaloblastic macrocytic anemia. In Megaloblastic anemia, caused by Vitamin B twelve or Folate deficiency, the bone marrow DNA printer stalls badly because both vitamins are mandatory cofactors to synthesize thymidine for nuclear DNA replication.",
    },
    {
      id: "hm4-t4",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Wait, so the slow DNA printer delays nuclear division inside the bone marrow, while the surrounding cytoplasm keeps building RNA and packing in hemoglobin at full speed?",
    },
    {
      id: "hm4-t5",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "You nailed it! That developmental mismatch is called nuclear-cytoplasmic asynchrony: the hemoglobin-rich cytoplasm matures right on schedule while the huge, open, lacy nucleus lags far behind. The precursor keeps swelling like an overinflated balloon before it finally divides, sending out giant OVAL macrocytes with MCV values often between one hundred ten and one hundred forty femtoliters, paired with the earliest, most sensitive morphologic hallmark of megaloblastic anemia: hypersegmented neutrophils!",
    },
    {
      id: "hm4-t6",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Let me lock down the exact CAMLPR smear threshold for hypersegmented neutrophils: even ONE single neutrophil showing six or more nuclear lobes, or more than five percent of neutrophils showing five lobes, flags megaloblastic anemia!",
    },
    {
      id: "hm4-t7",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Spot on! Because impaired DNA replication slows EVERY rapidly dividing marrow lineage, severe megaloblastic patients develop pancytopenia affecting red cells, white cells, and platelets simultaneously! In the marrow you find giant bands and giant metamyelocytes, and on the peripheral smear you spot Howell-Jolly nuclear remnants, Cabot rings, and basophilic stippling. Now Sam, why do megaloblastic patients show sky-high LDH and mildly elevated indirect bilirubin yet a LOW reticulocyte count?",
    },
    {
      id: "hm4-t8",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Ineffective erythropoiesis, also called intramedullary hemolysis! Picture those giant, fragile overinflated balloons bursting right inside the packed bone marrow factory before they can even enter circulation, spilling massive LDH into plasma while the peripheral Reticulocyte Production Index stays low below two!",
    },
    {
      id: "hm4-t9",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Brilliant! Now separate Vitamin B twelve from Folate deficiency with two metabolites. BOTH elevate HOMOCYSTEINE via methionine synthase. However, ONLY Vitamin B twelve deficiency elevates METHYLMALONIC ACID, or MMA, via methylmalonyl-CoA mutase! And ONLY B twelve causes spinal cord subacute combined degeneration with foot paresthesias, vibration loss, and unsteady gait!",
    },
    {
      id: "hm4-t10",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Both elevate Homocysteine, ONLY B twelve elevates MMA and damages the spinal cord! And that sets up the lethal CAMLPR trap: giving Folate alone to a B twelve deficient patient corrects the macrocytic anemia on the CBC while irreversible spinal cord neuropathy silently worsens! How do modern Canadian labs confirm autoimmune Pernicious Anemia?",
    },
    {
      id: "hm4-t11",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Serum Anti-Intrinsic Factor antibodies! They show high specificity for Pernicious Anemia and replaced the obsolete radioactive Schilling test! Also compare stores: B twelve lasts three to five years, depleted by Pernicious Anemia, vegan diets, terminal ileum Crohn disease, or Diphyllobothrium latum; Folate vanishes in weeks from poor diet, alcoholism, pregnancy, celiac disease, or methotrexate.",
    },
    {
      id: "hm4-t12",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Now let me contrast NON-megaloblastic macrocytic anemia before Chapter One: DNA synthesis is completely normal, MCV sits modestly between one hundred and one hundred ten femtoliters, red cells are ROUND macrocytes instead of oval, and there are ZERO hypersegmented neutrophils! Think chronic liver disease and alcoholism where excess lipids expand red cell membranes alongside target cells and stomatocytes, brisk reticulocytosis from hemolysis or hemorrhage, hypothyroidism, or myelodysplastic neoplasms!",
    },

    // === CHAPTER 1: SI Retic/RPI Math & Intravascular vs. Extravascular Hemolysis ===
    {
      id: "hm4-t13",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Flawless Chapter Zero summary! Now walk over to our Factory Surge Counter for Chapter One: Canadian SI Reticulocyte Calculations. Remember, reticulocytes are newly released non-nucleated red cells still carrying residual ribosomal RNA, appearing as bluish-gray polychromasia on Wright-Giemsa and crisp dark-blue net filaments on supravital New Methylene Blue or automated fluorescent channels. Sam, why can a raw reticulocyte percentage trick you badly in severe anemia?",
    },
    {
      id: "hm4-t14",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Picture a factory releasing fifty brand-new trucks per day! If your highway normally holds one thousand trucks, fifty new ones equals five percent. If half your old trucks get wrecked leaving five hundred trucks, those exact same fifty new trucks suddenly read as TEN percent even though the marrow factory never sped up at all!",
    },
    {
      id: "hm4-t15",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Exactly! So Canadian labs use three SI Factory Surge Counter formulas. Formula One is Absolute Reticulocyte Count, normal twenty-five to eighty-five times ten to the nine per liter, relative zero point five to one point five percent: multiply Retic percent by RBC in times ten to the twelve per liter, times ten! Six percent times two point five times ten equals one hundred fifty times ten to the nine per liter!",
    },
    {
      id: "hm4-t16",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Retic percent times RBC times ten gives Canadian SI Absolute Reticulocytes in times ten to the nine per liter! Now walk me through Formula Two, Corrected Reticulocyte Count, and Formula Three, the Reticulocyte Production Index!",
    },
    {
      id: "hm4-t17",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Formula Two, Corrected Reticulocyte Count, multiplies Retic percent by Patient Hematocrit divided by zero point four five liters per liter. Formula Three, RPI, divides Corrected Retic by the Maturation Factor, correcting for early shift reticulocytes circulating longer in severe anemia! Standard maturation days: one point zero at hematocrit zero point four five, one point five at zero point three five, two point zero at zero point two five, and two point five at zero point one five!",
    },
    {
      id: "hm4-t18",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Let me solve two Canadian SI problems! First: hematocrit zero point two two five, raw retics twelve percent, maturation factor two point zero. Corrected Retic is twelve times zero point five, equaling six point zero percent; divide by two point zero for an RPI of THREE point zero! Second: with only four percent retics at that same hematocrit, Corrected Retic is two point zero percent and RPI drops to ONE point zero!",
    },
    {
      id: "hm4-t19",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Flawless! Universal RPI cutoff: TWO TO THREE OR HIGHER proves a vigorous marrow surge in hemolysis or acute blood loss! BELOW TWO proves marrow failure in iron deficiency, megaloblastic anemia, aplastic anemia, or renal disease. Plus modern Canadian analyzers report Immature Reticulocyte Fraction, or IRF, which rises days before absolute retics when therapy works!",
    },
    {
      id: "hm4-t20",
      speaker: "Sam",
      chapterIndex: 1,
      text: "RPI two to three or higher signals a surging marrow! Now when premature red cell destruction drives that surge, how do we tell INTRAVASCULAR hemolysis apart from EXTRAVASCULAR hemolysis on the lab bench?",
    },
    {
      id: "hm4-t21",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Picture two totally different wreck scenes: a Burst Pipe Inside the Highway versus Quiet Scrapyard Recycling! First, lock in the FOUR shared hemolysis signatures present in BOTH intravascular and extravascular destruction: elevated reticulocytes with RPI two or higher, elevated UNCONJUGATED indirect bilirubin from heme breakdown, elevated LDH leaking out of ruptured red cells, and DECREASED haptoglobin, the plasma sponge protein that binds free hemoglobin dimers!",
    },
    {
      id: "hm4-t22",
      speaker: "Sam",
      chapterIndex: 1,
      text: "So in ninety percent of hemolytic anemias, Extravascular hemolysis works like quiet scrapyard recycling inside splenic macrophages: we see splenomegaly, jaundice, bilirubin gallstones, spherocytes, and NO free hemoglobin spilling into plasma or urine because iron stays neatly inside the macrophage!",
    },
    {
      id: "hm4-t23",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Exact! Now smash open that pipe right inside the highway for INTRAVASCULAR hemolysis, seen in ABO incompatible acute transfusion reactions, PNH, severe G six P D crises, DIC, TTP, mechanical valves, and cold IgM lysis! Free hemoglobin floods the vessel, dropping haptoglobin all the way to UNDETECTABLE zero, turning spun plasma pink or red as HEMOGLOBINEMIA, depleting hemopexin, and binding albumin to form methemalbumin!",
    },
    {
      id: "hm4-t24",
      speaker: "Sam",
      chapterIndex: 1,
      text: "And once free hemoglobin saturates haptoglobin, dimers filter through kidney glomeruli into cola-colored urine, giving HEMOGLOBINURIA where the dipstick flags three-plus BLOOD yet microscopic sediment shows ZERO intact red cells! Days later, renal tubular cells shed iron granules that stain turquoise-blue with PRUSSIAN BLUE as HEMOSIDERINURIA!",
    },

    // === CHAPTER 2: Splenic Obstacle-Course Hemolytic Anemias ===
    {
      id: "hm4-t25",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Spot on! Now enter Chapter Two: the Splenic Obstacle-Course Hemolytic Anemias! Every minute, flexible biconcave red cells squeeze through narrow two-micrometer splenic endothelial slits like Olympic gymnasts. In Hereditary Spherocytosis, usually autosomal dominant, vertical cytoskeleton anchor proteins, specifically spectrin, ankyrin, band three, or protein four point two, fail to tether the lipid bilayer, so membrane blebs pinch off until cells become stiff, dense round SPHEROCYTES trapped and destroyed in the spleen!",
    },
    {
      id: "hm4-t26",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Classic Hereditary Spherocytosis lab signature: spherocytes without central pallor, a NEGATIVE Direct Antiglobulin Test to exclude Warm AIHA, splenomegaly, gallstones, and an elevated MCHC above three hundred sixty grams per liter! Plus legacy osmotic fragility is INCREASED, starting hemolysis early near zero point six five percent saline, whereas extra-membrane target cells in thalassemia or liver disease show DECREASED osmotic fragility!",
    },
    {
      id: "hm4-t27",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Now lock in our first major 2026 Canada Update! Manual twenty-four-hour osmotic fragility is slow, misses mild cases, and has been REPLACED in Canadian reference hematology laboratories by EMA-BINDING FLOW CYTOMETRY! Fluorescent eosin-five-maleimide dye binds directly to membrane band three protein, so Hereditary Spherocytosis cells show markedly DECREASED EMA fluorescence on flow cytometry, often paired with laser osmotic gradient ektacytometry!",
    },
    {
      id: "hm4-t28",
      speaker: "Sam",
      chapterIndex: 2,
      text: "EMA-binding flow cytometry replaces manual osmotic fragility for Hereditary Spherocytosis! Next intrinsic obstacle-course defect: X-linked recessive G six P D deficiency, the most common red cell enzyme disorder worldwide!",
    },
    {
      id: "hm4-t29",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "G six P D fuels the hexose monophosphate shunt for NADPH and reduced glutathione. Under oxidative triggers like infections, fava beans, primaquine, dapsone, or sulfonamides, denatured hemoglobin precipitates into HEINZ BODIES, completely INVISIBLE on Wright-Giemsa and requiring SUPRAVITAL New Methylene Blue, while splenic removal leaves classic BITE CELLS and BLISTER CELLS on Wright-Giemsa!",
    },
    {
      id: "hm4-t30",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Bite cells on Wright-Giemsa and Heinz bodies on supravital stain! Now warn me again about the notorious CAMLPR exam trap on WHEN to run the quantitative G six P D enzyme assay!",
    },
    {
      id: "hm4-t31",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "NEVER trust a normal quantitative G six P D assay drawn DURING an acute crisis! The oldest deficient cells have ALREADY lysed, while surging young reticulocytes carry high G six P D activity, creating a FALSE NORMAL! Wait two to three months until reticulocytosis resolves! By contrast, autosomal recessive Pyruvate Kinase deficiency lowers ATP, shows echinocytes, and has NO Heinz bodies!",
    },
    {
      id: "hm4-t32",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Defer quantitative G six P D testing until post-crisis reticulocytosis resolves! Now explain Paroxysmal Nocturnal Hemoglobinuria, or PNH, the one ACQUIRED clonal defect in this whole lineup!",
    },
    {
      id: "hm4-t33",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "PNH is an ACQUIRED somatic P I G A stem-cell mutation blocking GPI anchors, stripping away complement shields C D fifty-five and C D fifty-nine! Unchecked complement drives intravascular hemolysis with dark first-morning hemoglobinuria, Prussian Blue hemosiderinuria, pancytopenia, and severe venous thrombosis like Budd-Chiari syndrome!",
    },
    {
      id: "hm4-t34",
      speaker: "Sam",
      chapterIndex: 2,
      text: "And here comes our second major 2026 Canada Update! Legacy Ham's acidified serum test and the sucrose hemolysis sugar-water test are OBSOLETE! Today Canadian laboratories confirm PNH using MULTIPARAMETER FLOW CYTOMETRY with FLAER, Fluorescent Aerolysin binding intact GPI anchors, plus C D fifty-five and C D fifty-nine antibodies on granulocytes, monocytes, and red cells so transfused or lysed red cells never mask the clone!",
    },
    {
      id: "hm4-t35",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Exact! Now lock in our master hemolysis gatekeeper: the Direct Antiglobulin Test, or DAT! POSITIVE DAT proves immune AIHA. Warm AIHA uses thirty-seven-degree I g G causing splenic spherocytes and DAT positive for I g G with or without C three d. Cold Agglutinin Disease uses cold I g M, classically anti-big-I after Mycoplasma or anti-little-i after Epstein-Barr, leaving DAT positive for C THREE D ONLY plus spurious high MCHC and MCV fixed by warming the EDTA tube at thirty-seven degrees!",
    },
    {
      id: "hm4-t36",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Plus Paroxysmal Cold Hemoglobinuria driven by the biphasic Donath-Landsteiner I g G anti-P hemolysin that binds cold and lyses warm, contrasted against DAT-NEGATIVE Microangiopathic Hemolytic Anemia like DIC, TTP, and HUS where fibrin razor wire slices red cells into jagged schistocytes alongside critical thrombocytopenia!",
    },

    // === CHAPTER 3: The Hemoglobin Gel Race ===
    {
      id: "hm4-t37",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Now step onto the track for Chapter Three: the Hemoglobin Gel Race! Unlike quantitative thalassemias, hemoglobinopathies are QUALITATIVE amino acid substitutions! Both hemoglobin S and C strike beta-globin position SIX! In HEMOGLOBIN S, neutral VALINE replaces negatively charged GLUTAMIC ACID at beta-six. Under hypoxia or dehydration, deoxy-hemoglobin S polymerizes into rigid sickle cells, causing vaso-occlusive crises, hemolysis, target cells, and functional asplenia with Howell-Jolly bodies!",
    },
    {
      id: "hm4-t38",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Beta-six glutamic acid to valine is hemoglobin S! Walk me through the exact hemoglobin percentages separating Sickle Cell Disease HbSS, Sickle Cell Trait HbAS, and HbS beta-plus thalassemia!",
    },
    {
      id: "hm4-t39",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Watch these exact fractions! Untransfused HbSS has eighty to ninety-five percent hemoglobin S, ZERO hemoglobin A, and elevated protective hemoglobin F. Simple Sickle Trait HbAS shows a normal smear and MORE hemoglobin A than S, roughly sixty to forty! Compound heterozygous HbS beta-plus thalassemia flips that ratio so hemoglobin S EXCEEDS hemoglobin A, with microcytosis and elevated hemoglobin A two!",
    },
    {
      id: "hm4-t40",
      speaker: "Sam",
      chapterIndex: 3,
      text: "HbA greater than HbS with normal MCV equals Sickle Trait, while HbS greater than HbA with microcytosis and high HbA two equals HbS beta-plus thalassemia! Now put HEMOGLOBIN C onto the track at beta position six!",
    },
    {
      id: "hm4-t41",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "In HEMOGLOBIN C, positively charged LYSINE replaces negatively charged GLUTAMIC ACID at beta-six! Homozygous HbCC produces ABUNDANT target cells, folded cells, and pathognomonic intracellular HEXAGONAL BAR-SHAPED Washington Monument crystals! Double-heterozygous HbSC runs fifty percent S and fifty percent C with zero hemoglobin A, showing mitten-shaped SC poikilocytes and retinopathy risk!",
    },
    {
      id: "hm4-t42",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Valine at beta-six for sickle HbS, Lysine at beta-six with hexagonal bar crystals for HbC! Now expose all three classic CAMLPR traps in the Sodium Dithionite Sickle Solubility screening test!",
    },
    {
      id: "hm4-t43",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Saponin lyses cells and sodium dithionite deoxygenates hemoglobin S so it precipitates cloudy and turbid. Memorize THREE CAMLPR traps! One: positive solubility CANNOT distinguish HbAS trait from HbSS disease or HbSC, always reflex to HPLC or electrophoresis! Two: FALSE NEGATIVES occur in newborns under six months due to high hemoglobin F and in severe anemia below seventy grams per liter! Three: FALSE POSITIVES occur in multiple myeloma hyperproteinemia, lipemia, or hemoglobin C-Harlem!",
    },
    {
      id: "hm4-t44",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Never diagnose newborn sickle cell or split AS from SS using dithionite solubility alone! Now take us lane by lane through Alkaline pH eight point four versus Acid Citrate Agar pH six point two!",
    },
    {
      id: "hm4-t45",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "On ALKALINE electrophoresis at pH eight point four, hemoglobin carries a net negative charge and races from the negative Cathode toward the positive Anode in four lanes: Crawl, Slow, Fast, Accelerated, giving C, S, F, A! Watch the two co-migration traffic jams: hemoglobin C shares lane C with hemoglobin A two, hemoglobin E, and hemoglobin O-Arab! Meanwhile, hemoglobin S shares lane S with non-sickling hemoglobin D and hemoglobin G!",
    },
    {
      id: "hm4-t46",
      speaker: "Sam",
      chapterIndex: 3,
      text: "So whenever an alkaline band lands at S or C, we run our tie-breaker Heat Two: ACID CITRATE AGAR at pH six point two, where the lanes from Cathode to Anode flip cleanly to F, A, S, C!",
    },
    {
      id: "hm4-t47",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Exactly! On Acid Citrate Agar pH six point two, hemoglobin D, G, E, A two, and O-Arab all jump over to lane A, leaving true hemoglobin S isolated cleanly in lane S and true hemoglobin C racing solo furthest toward the anode in lane C! Now lock in our third major 2026 Canada Update: what modern automated platforms have replaced manual cellulose acetate as the primary frontline hemoglobinopathy quantification method in Canadian laboratories?",
    },
    {
      id: "hm4-t48",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Automated CATION-EXCHANGE HPLC and CAPILLARY ZONE ELECTROPHORESIS! They quantify hemoglobin A two for beta-thalassemia minor, hemoglobin F, hemoglobin S, hemoglobin C, hemoglobin D, and hemoglobin E accurately within minutes by retention time or zone, always confirming abnormal variant peaks with a second orthogonal method such as capillary electrophoresis, acid gel, or molecular DNA testing!",
    },

    // === CHAPTER 4: 5-Question Canadian CAMLPR Rapid-Fire Oral Drill ===
    {
      id: "hm4-t49",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Masterful finish to Chapter Three! Now sharpen your bench instincts for Chapter Four: our five-question Canadian CAMLPR Rapid-Fire Oral Drill! Question One: a sixty-eight-year-old patient presents with MCV one hundred twenty-four femtoliters, oval macrocytes, six-lobe hypersegmented neutrophils, LDH two thousand four hundred units per liter, and tingling numbness in both feet. Which metabolite proves Vitamin B twelve over Folate, what antibody confirms Pernicious Anemia, and why is Folate monotherapy dangerous?",
    },
    {
      id: "hm4-t50",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Both B twelve and Folate elevate homocysteine, so elevated METHYLMALONIC ACID, or MMA, proves Vitamin B twelve deficiency! Serum Anti-Intrinsic Factor antibodies confirm autoimmune Pernicious Anemia, replacing the obsolete Schilling test! And giving Folate alone is dangerous because it masks the megaloblastic anemia on the CBC while subacute combined spinal cord neuropathy worsens permanently!",
    },
    {
      id: "hm4-t51",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "One for one! Question Two, Canadian SI Reticulocyte Math: a patient has a hematocrit of zero point two two five liters per liter, a raw reticulocyte count of ten point zero percent, and a maturation factor of two point zero days. Calculate the Corrected Reticulocyte Count, the RPI, and state whether the bone marrow is compensating adequately!",
    },
    {
      id: "hm4-t52",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Step one: Corrected Retic equals ten point zero times zero point two two five divided by zero point four five, which equals ten times zero point five, or five point zero percent! Step two: divide five point zero by the maturation factor two point zero, giving an RPI of TWO POINT FIVE! Because RPI is at least two to three, the marrow factory is surging adequately in response to hemolysis or acute blood loss!",
    },
    {
      id: "hm4-t53",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Two for two! Question Three: a thirty-six-year-old man wakes up with dark cola-colored morning urine, pancytopenia, undetectable haptoglobin, dipstick three-plus blood with zero microscopic red cells, and turquoise Prussian Blue positive urine sediment. Name the mechanism of hemolysis, the acquired somatic gene mutation, and the 2026 Canadian confirmatory test!",
    },
    {
      id: "hm4-t54",
      speaker: "Sam",
      chapterIndex: 4,
      text: "That is classic INTRAVASCULAR hemolysis with hemoglobinuria and hemosiderinuria! Combined with nocturnal morning flares, pancytopenia, and thrombosis risk, suspect PNH caused by an acquired somatic P I G A mutation destroying GPI anchors! And in 2026 Canada, we confirm it with MULTIPARAMETER FLOW CYTOMETRY for FLAER, C D fifty-five, and C D fifty-nine, replacing legacy Ham's acid serum and sucrose hemolysis tests!",
    },
    {
      id: "hm4-t55",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Three for three! Question Four: a male patient develops acute hemolysis with bite cells and supravital Heinz bodies after starting primaquine; why should you NOT rely on a quantitative G six P D enzyme test drawn today? Plus quick bonus: what 2026 Canadian test replaced manual osmotic fragility for Hereditary Spherocytosis?",
    },
    {
      id: "hm4-t56",
      speaker: "Sam",
      chapterIndex: 4,
      text: "During an acute G six P D crisis, the oldest deficient red cells have already lysed and surging young reticulocytes carry elevated G six P D activity, creating a FALSE NORMAL assay, so wait two to three months until the crisis and reticulocytosis fully resolve! And for Hereditary Spherocytosis, EMA-binding flow cytometry showing decreased band three fluorescence replaced legacy manual osmotic fragility!",
    },
    {
      id: "hm4-t57",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Four for four! Final sprint, Question Five: an asymptomatic adult has a NEGATIVE sodium dithionite sickle solubility screen, two bands at A and S on Alkaline pH eight point four electrophoresis, and ONLY a single band at A on Acid Citrate Agar pH six point two. Is this hemoglobin S, and what modern Canadian platform serves as frontline quantification?",
    },
    {
      id: "hm4-t58",
      speaker: "Sam",
      chapterIndex: 4,
      text: "NO, it is NOT hemoglobin S! Negative solubility combined with shifting from lane S on Alkaline C-S-F-A into lane A on Acid F-A-S-C proves a non-sickling co-migrant like HEMOGLOBIN D or HEMOGLOBIN G! And in 2026 Canadian laboratories, automated Cation-Exchange HPLC and Capillary Zone Electrophoresis serve as primary quantification platforms, always confirmed by a second orthogonal method!",
    },
    {
      id: "hm4-t59",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Five out of five, Sam! Listeners, carry these four unforgettable pictures into exam day: Overinflated Balloon for megaloblastic B twelve MMA versus Folate, Factory Surge Counter for Canadian SI RPI math, Burst Highway Pipe and Splenic Obstacle Course backed by 2026 EMA and FLAER flow cytometry, and the Alkaline-to-Acid Hemoglobin Gel Race with 2026 HPLC!",
    },
    {
      id: "hm4-t60",
      speaker: "Sam",
      chapterIndex: 4,
      text: "What a powerhouse hematology session, Dr. Maya! Jump right into the two interactive decision trees, review the eight Canadian SI bench cheat-sheet cards, and test your mastery on the fifteen-question quiz right below this podcast. See you next time in Module Five!",
    },
  ],
  analogies: [
    {
      id: "hm4-a1",
      title: "Overinflated Balloon, Factory Surge Counter & Burst Highway Pipe",
      metaphorTitle: "Slow DNA Printer (Megaloblastic), SI Retic/RPI Surge & Intravascular vs. Extravascular Hemolysis",
      everydayParallel:
        "Picture three vivid scenes side by side: (1) In Megaloblastic Anemia, the nuclear DNA printer stalls without B12 or Folate while cytoplasm keeps inflating like an Overinflated Balloon—producing giant oval macrocytes, ≥6-lobe hypersegmented neutrophils, and fragile precursors bursting inside the marrow (↑↑ LDH, LOW RPI!). (2) On the Factory Surge Counter, raw reticulocyte % fools you when total RBCs drop in half—so Canadian SI math calculates Absolute Retics, Corrected Retic (Hct / 0.45), and RPI (CRC / Maturation Factor) to prove whether the marrow is truly surging (RPI ≥ 2–3) or failing (< 2)! (3) In Hemolysis, Extravascular destruction is Quiet Scrapyard Recycling inside the spleen, whereas Intravascular destruction is a Burst Pipe Right Inside the Highway—flooding plasma with free hemoglobin (pink plasma, ZERO haptoglobin) and spilling cola-colored hemoglobinuria and Prussian-Blue hemosiderinuria into urine!",
      labReality:
        "Megaloblastic macrocytosis (MCV > 100 fL, often 110–140 fL) displays nuclear-cytoplasmic asynchrony, macro-ovalocytes, hypersegmented neutrophils (≥1 with ≥6 lobes or >5% with 5 lobes), Howell-Jolly bodies, Cabot rings, pancytopenia, ineffective erythropoiesis (↑↑ LDH, ↑ indirect bilirubin, RPI < 2). B12 vs. Folate: BOTH ↑ Homocysteine; ONLY B12 ↑ Methylmalonic Acid (MMA) and causes spinal cord neuropathy (subacute combined degeneration)—giving Folate alone corrects CBC anemia while worsening nerve damage! Confirm Pernicious Anemia with Anti-Intrinsic Factor antibodies (obsolete: Schilling test). Non-megaloblastic macrocytosis (MCV 100–110 fL) shows ROUND macrocytes, NO hypersegmentation (liver disease/alcohol + target cells, reticulocytosis, hypothyroidism, MDS). Reticulocyte SI math: ARC = Retic% × RBC (×10¹²/L) × 10 [normal 25–85 ×10⁹/L]; CRC = Retic% × (Hct / 0.45); RPI = CRC / Maturation Factor (1.0 at Hct 0.45; 1.5 at 0.35; 2.0 at 0.25; 2.5 at 0.15). Both intra- & extravascular hemolysis show ↑ retics, ↑ indirect bilirubin, ↑ LDH, ↓ haptoglobin; Intravascular adds undetectable haptoglobin, hemoglobinemia, ↓ hemopexin, methemalbumin, hemoglobinuria (dipstick Blood+ / 0 RBCs), and Prussian Blue+ hemosiderinuria (AHTR, PNH, G6PD crisis, MAHA/DIC/TTP).",
      svgType: "hemolysis-hb-gel",
      keyTakeaways: [
        "Megaloblastic = Oval macrocytes + Hypersegmented Neutrophils (≥6 lobes) + ↑↑ LDH + LOW RPI (<2); Non-megaloblastic = ROUND macrocytes + NO hypersegmentation!",
        "BOTH B12 & Folate ↑ Homocysteine; ONLY B12 ↑ Methylmalonic Acid (MMA) & causes Neuropathy — NEVER treat undiagnosed megaloblastic anemia with Folate alone!",
        "Canadian SI RPI: ARC = Retic% × RBC × 10 | CRC = Retic% × (Hct / 0.45) | RPI = CRC / Maturation Factor → ≥2–3 = marrow responding; <2 = marrow failing!",
        "Shared Hemolysis: ↑ Retics, ↑ Indirect Bili, ↑ LDH, ↓ Haptoglobin | INTRAVASCULAR Extras: Hemoglobinemia, Hemoglobinuria (Blood+ dipstick / 0 RBCs) & Prussian Blue+ Hemosiderinuria!",
      ],
      canadaUpdate2026: {
        title: "2026 Canada Update: FLAER + CD55/CD59 Flow Cytometry Replaces Ham's & Sucrose Tests in PNH",
        legacyNote:
          "Legacy 2012–2015 review books highlight the Ham's Acidified Serum Test (confirming complement lysis at pH ~6.5) and Sucrose Hemolysis ('Sugar Water') screen for Paroxysmal Nocturnal Hemoglobinuria (PNH).",
        modernRule:
          "In 2026 Canadian laboratories, Multiparameter Flow Cytometry using FLAER (Fluorescent Aerolysin binding intact GPI anchors) plus CD55 (DAF) and CD59 (MIRL) antibodies on granulocytes, monocytes, and RBCs is the mandatory gold standard for PNH (acquired PIGA somatic mutation), completely replacing Ham's and Sucrose Hemolysis tests! Similarly, Anti-Intrinsic Factor antibodies + MMA replaced the legacy radioactive Schilling test for Pernicious Anemia.",
      },
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3, EI-5, PT-5); ML 7111 Macrocytic & Hemolytic Anemias; Polansky Quick Review Cards & Rodak's Hematology (2026 Canadian SI).",
    },
    {
      id: "hm4-a2",
      title: "The Hemoglobin Gel Race & 2026 Automated HPLC Chromatogram",
      metaphorTitle: "Beta-6 Amino Acid Swaps, Solubility Screening Traps & Alkaline C-S-F-A vs. Acid F-A-S-C",
      everydayParallel:
        "Think of hemoglobin electrophoresis as a two-heat track race! Swapping a single amino acid at position 6 of the beta-globin chain changes a runner's electrical charge: HbS swaps negative Glutamic acid for neutral Valine (loses 1 negative charge → runs slower); HbC swaps negative Glutamic acid for POSITIVE Lysine (loses 2 charges → crawls near the starting line!). In Heat 1 (Alkaline pH 8.4), runners sprint from Cathode (−) to Anode (+) in order C-S-F-A ('Crawl, Slow, Fast, Accelerated')—but the C lane jams up with C, A₂, E, and O-Arab, and the S lane jams up with S, D, and G! So Heat 2 (Acid Citrate Agar pH 6.2) reverses the track to F-A-S-C, pulling D/G/E/A₂/O-Arab cleanly over to lane A while true HbS and HbC race solo toward the anode!",
      labReality:
        "Qualitative hemoglobinopathies arise from structural point mutations: HbS (β6 Glu → Val; deoxy-HbS polymerizes into sickle cells/drepanocytes → vaso-occlusion, functional asplenia with Howell-Jolly bodies; HbSS = 80–95% HbS, 0% HbA, ↑ HbF; HbAS trait = ~60% HbA > ~40% HbS; HbS/β⁺-thal = HbS > HbA + microcytosis + ↑ HbA₂). HbC (β6 Glu → Lys; abundant target cells, folded cells, and intracellular hexagonal/bar-shaped 'Washington Monument' crystals in HbCC; HbSC = ~50% S / ~50% C with glove/mitten 'SC poikilocytes'). Sickle Solubility Test (sodium dithionite + saponin): deoxy-HbS precipitates turbid; CANNOT separate HbAS from HbSS/HbSC; false-negative in neonates < 6 months (high HbF) or severe anemia (< 70 g/L); false-positive in myeloma/hyperproteinemia, lipemia, or HbC-Harlem. Alkaline Gel (pH 8.4–8.6): (−) C [C, A₂, E, O-Arab] · S [S, D, G] · F · A (+). Acid Citrate Agar (pH 6.0–6.2): (−) F · A [A, D, G, E, A₂, O-Arab] · S · C (+), definitively resolving S vs. D/G and C vs. A₂/E/O-Arab!",
      svgType: "hemolysis-hb-gel",
      keyTakeaways: [
        "β6 Substitutions: HbS = Valine replaces Glutamic acid (sickle cells) | HbC = Lysine replaces Glutamic acid (abundant target cells + hexagonal bar crystals)!",
        "Solubility Screen (Sodium Dithionite) Traps: Cannot distinguish HbAS vs. HbSS! False-NEGATIVE in newborns < 6 mo (high HbF) & severe anemia; False-POSITIVE in hyperproteinemia/myeloma!",
        "Alkaline pH 8.4 (− to +): C · S · F · A (C/A₂/E/O co-migrate; S/D/G co-migrate) → Confirm on Acid Citrate Agar pH 6.2 (− to +): F · A · S · C (D/G/E/A₂/O move to A)!",
        "HbAS Trait has HbA > HbS (~60/40, normal MCV), whereas HbS/β⁺-Thalassemia has HbS > HbA (microcytic, ↑ HbA₂) and HbSS has 0% HbA!",
      ],
      canadaUpdate2026: {
        title: "2026 Canada Update: Cation-Exchange HPLC & Capillary Electrophoresis Are Primary Quantification Methods",
        legacyNote:
          "Older hematology textbooks describe manual cellulose acetate (alkaline) + citrate agar (acid) electrophoresis with densitometer scanning as the primary routine workflow.",
        modernRule:
          "In 2026 Canadian laboratories, automated Cation-Exchange High-Performance Liquid Chromatography (HPLC) and Capillary Zone Electrophoresis (CE) are the primary frontline methods for hemoglobinopathy screening and accurate quantification (HbA₂, HbF, HbS, HbC, HbD, HbE by retention time/zone), with a second orthogonal method (CE, acid gel, or molecular DNA) used for variant confirmation—while Alkaline (C-S-F-A) and Acid (F-A-S-C) migration rules remain core CAMLPR exam pillars!",
      },
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-5, EI-1, EI-6, RC-5); Polansky Quick Review Cards p. 298–299 (Alkaline/Acid Gels); Harr & Elsevier MLS Review; 2026 Canadian Hemoglobinopathy Lab Standards.",
    },
    {
      id: "hm4-a3",
      title: "The Splenic Obstacle-Course Inspection (HS, G6PD & Warm/Cold AIHA)",
      metaphorTitle: "Stiff Membrane Balls, Oxidized Ghost Pearls & Antibody-Tagged Targets",
      everydayParallel:
        "Every minute, red cells must squeeze through narrow 2–3 µm splenic endothelial slits like gymnasts navigating an obstacle course! Three classic defects flunk the test: (1) Hereditary Spherocytosis loses vertical membrane anchors (spectrin/ankyrin/Band 3), shrinking into stiff, dense round balls (↑ MCHC > 360 g/L) that jam in the spleen! (2) G6PD Deficiency loses its antioxidant rust-shield (NADPH/glutathione) during oxidative stress (fava beans/primaquine/infection), forming invisible denatured-Hb Heinz Bodies that splenic guards chomp out—leaving Bite Cells! (3) Autoimmune Hemolytic Anemia tags healthy RBCs with self-antibodies (DAT POSITIVE!): Warm IgG tags at 37°C get nibbled into spherocytes in the spleen, while Cold IgM tags clump RBCs in cold extremities and fix C3d complement!",
      labReality:
        "Direct Antiglobulin Test (DAT) is the #1 gatekeeper separating Immune (DAT+) from Non-Immune (DAT−) hemolytic anemias! Hereditary Spherocytosis (autosomal dominant spectrin/ankyrin/Band 3/protein 4.2): DAT− spherocytes, ↑ MCHC (> 360–365 g/L), ↑ RDW, splenomegaly, bilirubin gallstones; legacy Osmotic Fragility is INCREASED (early lysis at ~0.65% NaCl vs. ↓ fragility in target cells). G6PD Deficiency (X-linked recessive, hexose monophosphate shunt ↓ NADPH/GSH): acute oxidative hemolysis (fava beans, infections, primaquine, sulfas, dapsone); Heinz bodies are INVISIBLE on Wright-Giemsa (require Supravital New Methylene Blue / Brilliant Cresyl Blue), leaving Bite & Blister cells on smear; DO NOT perform quantitative G6PD enzyme assay DURING acute crisis (old deficient RBCs lysed + surging high-G6PD retics = FALSE NORMAL → wait 2–3 months post-crisis!). Contrast Pyruvate Kinase deficiency (autosomal recessive, ↓ ATP, echinocytes, NO Heinz bodies). Warm AIHA (IgG, 37°C, extravascular spherocytes, DAT IgG ± C3d) vs. Cold Agglutinin Disease (IgM anti-I [Mycoplasma] / anti-i [EBV], DAT C3d ONLY, spurious ↑ MCHC/MCV fixed at 37°C) vs. PCH (Donath-Landsteiner biphasic IgG anti-P).",
      svgType: "rbc-inclusions-histograms",
      keyTakeaways: [
        "DAT is the #1 Hemolysis Gatekeeper: DAT+ = Immune (Warm IgG [±C3d] vs. Cold IgM [C3d ONLY, warms out at 37°C]); DAT− = Intrinsic (HS, G6PD, PNH, HbS/C) or MAHA (schistocytes)!",
        "Hereditary Spherocytosis: DAT− Spherocytes + ↑ MCHC (> 360 g/L) + ↑ Osmotic Fragility (starts ~0.65% NaCl) → Confirm with 2026 EMA-Binding Flow Cytometry (↓ fluorescence)!",
        "G6PD Exam Trap: Heinz bodies require SUPRAVITAL stain (NMB/BCB), creating Bite/Blister cells on Wright-Giemsa — NEVER test quantitative G6PD during an acute crisis (False Normal from retics)!",
        "Pyruvate Kinase Deficiency = Autosomal Recessive Embden-Meyerhof (↓ ATP) → Chronic extravascular hemolysis with echinocytes and NO Heinz bodies!",
      ],
      canadaUpdate2026: {
        title: "2026 Canada Update: EMA-Binding Flow Cytometry Replaces Manual Osmotic Fragility for HS",
        legacyNote:
          "Older textbooks and legacy recalls rely on the 24-hour incubated manual Osmotic Fragility Test (serial hypotonic NaCl dilutions) to diagnose Hereditary Spherocytosis.",
        modernRule:
          "In 2026 Canadian reference hematology laboratories, Eosin-5'-maleimide (EMA) Binding Flow Cytometry (which directly measures reduced Band 3 membrane protein fluorescence with >90% sensitivity/specificity on tiny blood volumes) and osmotic gradient ektacytometry have replaced manual osmotic fragility as the first-line HS screening standard!",
      },
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-3, PT-4, PT-5, EI-1, EI-2, EI-3); ML 7111 Intrinsic & Extrinsic Hemolytic Anemias; Kanee Verified Recall Q59 (Osmotic Fragility) & Q91 (Heinz Body Supravital).",
    },
  ],
  decisionTrees: [
    {
      id: "hm4-tree-1",
      title: "Macrocytic Anemia (MCV > 100 fL) Megaloblastic vs. Non-Megaloblastic Decision Tree",
      subtitle:
        "Triage macrocytic CBCs cleanly—separating megaloblastic B12 vs. folate deficiency (MMA, homocysteine, neuropathy, Anti-IF) from round non-megaloblastic causes.",
      dacumCodes: ["EI-1", "EI-3", "EI-5", "RC-5"],
      startNodeId: "m1",
      nodes: {
        m1: {
          id: "m1",
          prompt:
            "An adult outpatient CBC shows Hb = 78 g/L, MCV = 121 fL, WBC = 3.1 ×10⁹/L, and PLT = 112 ×10⁹/L (macrocytic pancytopenia). What is the FIRST laboratory investigation step before any therapy begins?",
          analogyHint:
            "Never rush to patch the Overinflated Balloon with folate before checking the smear and testing BOTH B12 and Folate—you could hide irreversible spinal nerve damage!",
          options: [
            {
              label:
                "Examine the peripheral blood smear for oval macrocytes and hypersegmented neutrophils (≥6 lobes), and evaluate reticulocytes / RPI",
              nextId: "m2",
              isBestPractice: true,
              feedback:
                "Textbook CAMLPR EI-1 & EI-3 triage! Smear morphology + RPI immediately separates megaloblastic DNA failure from non-megaloblastic macrocytosis.",
            },
            {
              label:
                "Recommend immediate empiric folic acid monotherapy and skip B12/smear workup since both deficiencies cause macrocytosis",
              nextId: "m_trap",
              isBestPractice: false,
              feedback:
                "DANGER! Treating undiagnosed Vitamin B12 deficiency with folic acid alone corrects the CBC anemia while allowing subacute combined spinal cord degeneration to worsen permanently!",
            },
          ],
        },
        m_trap: {
          id: "m_trap",
          prompt:
            "CRITICAL CLINICAL TRAP CAUGHT: Empiric folate monotherapy can mask hematologic signs of Vitamin B12 deficiency while neurologic injury becomes irreversible! Let us inspect the peripheral smear and run the proper diagnostic workup first.",
          analogyHint:
            "Separate oval macrocytes + hypersegmented neutrophils (slow DNA printer) from round macrocytes without hypersegmentation.",
          options: [
            {
              label: "Inspect the peripheral smear morphology and reticulocyte count / RPI",
              nextId: "m2",
              isBestPractice: true,
              feedback:
                "Smart recovery! Let us classify the smear pattern cleanly.",
            },
          ],
        },
        m2: {
          id: "m2",
          prompt:
            "You examine the peripheral blood smear monolayer under 100× oil and review the reticulocyte parameters. Which pattern do you observe?",
          analogyHint:
            "Slow DNA Printer = OVAL macrocytes + ≥6-lobe hypersegmented neutrophils + low RPI (< 2); Non-megaloblastic = ROUND macrocytes + normal neutrophil lobation!",
          options: [
            {
              label:
                "Oval macrocytes (macro-ovalocytes), hypersegmented neutrophils (≥6 lobes), Howell-Jolly bodies, markedly ↑ LDH (2,200 U/L), and LOW RPI (0.6)",
              nextId: "m3",
              isBestPractice: true,
              feedback:
                "Classic Megaloblastic Anemia with ineffective erythropoiesis! Now separate Vitamin B12 from Folate deficiency biochemically.",
            },
            {
              label:
                "ROUND macrocytes (MCV 104–108 fL), NO hypersegmented neutrophils, with either marked polychromasia OR target cells/stomatocytes",
              nextId: "m4",
              isBestPractice: true,
              feedback:
                "Non-Megaloblastic Macrocytosis! DNA synthesis is intact—check reticulocytes/RPI, liver enzymes, and TSH next.",
            },
          ],
        },
        m3: {
          id: "m3",
          prompt:
            "Megaloblastic morphology is confirmed. Serum B12, Serum Folate, Methylmalonic Acid (MMA), and Homocysteine results return alongside clinical notes. Which biochemical + clinical profile matches your patient?",
          analogyHint:
            "BOTH B12 & Folate elevate Homocysteine; ONLY B12 elevates Methylmalonic Acid (MMA) and causes neurologic symptoms!",
          options: [
            {
              label:
                "↓ or borderline Vitamin B12 (< 148 pmol/L), ↑↑ Methylmalonic Acid (MMA), ↑ Homocysteine, plus distal foot paresthesias / vibration loss",
              nextId: "m5",
              isBestPractice: true,
              feedback:
                "Bullseye! Elevated MMA + elevated Homocysteine + neuropathy definitively confirms Vitamin B12 deficiency—now identify the underlying cause!",
            },
            {
              label:
                "↓ Serum Folate (< 7 nmol/L), NORMAL Vitamin B12, NORMAL Methylmalonic Acid (MMA), ↑ Homocysteine, and NO neurologic deficits",
              nextId: "m6",
              isBestPractice: true,
              feedback:
                "Exact Folate Deficiency biochemical signature! Normal MMA rules out functional B12 deficiency.",
            },
          ],
        },
        m4: {
          id: "m4",
          prompt:
            "Non-megaloblastic round macrocytosis (no hypersegmented neutrophils) is confirmed. You check the Reticulocyte Count / RPI, liver function panel (AST/ALT/GGT), TSH, and leukocyte morphology. Which profile emerges?",
          analogyHint:
            "Young reticulocytes are bigger than mature RBCs (so brisk hemolysis bumps MCV up!); otherwise check liver/alcohol lipids, thyroid, or marrow dysplasia!",
          options: [
            {
              label:
                "Markedly elevated Absolute Reticulocytes (240 ×10⁹/L), RPI = 3.4, prominent polychromasia, ↑ Indirect Bilirubin, and ↓ Haptoglobin",
              nextId: "m7",
              isBestPractice: true,
              feedback:
                "Reticulocytosis-driven macrocytosis! The large young reticulocyte surge is pulling the mean MCV above 100 fL—pivot to the Hemolytic Anemia workup!",
            },
            {
              label:
                "Low/normal Reticulocytes (RPI < 2) with target cells, stomatocytes, and ↑ GGT/AST (or elevated TSH / dysplastic Pelger-Huët neutrophils)",
              nextId: "m8",
              isBestPractice: true,
              feedback:
                "Classic non-megaloblastic hypoproliferative macrocytosis! Correlate with hepatobiliary/alcohol history, thyroid function, or MDS hematology referral.",
            },
          ],
        },
        m5: {
          id: "m5",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Vitamin B12 Deficiency Confirmed — Reflex Anti-Intrinsic Factor Antibodies (Pernicious Anemia)",
          outcomeAction:
            "Report megaloblastic findings (oval macrocytes, hypersegmented neutrophils ≥6 lobes, ↑ MMA, ↑ Homocysteine) and reflex-test Anti-Intrinsic Factor (anti-IF) antibodies (high specificity) ± Anti-Parietal Cell antibodies to diagnose autoimmune Pernicious Anemia (completely replacing the legacy radioactive Schilling test!). Also correlate non-autoimmune causes (strict vegan diet, terminal ileum resection/Crohn's, metformin/PPIs, Diphyllobothrium latum). Parenteral or high-dose B12 replacement is urgent to halt neurologic progression.",
          canadaRule:
            "CAMLPR EI-1, EI-5 & RC-5: Always pair B12 + MMA to avoid missing B12 deficiency and prevent catastrophic folate-only masking of spinal neuropathy.",
        },
        m6: {
          id: "m6",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Folate Deficiency Confirmed — Normal MMA, Elevated Homocysteine, No Neuropathy",
          outcomeAction:
            "Document megaloblastic anemia secondary to Folate deficiency (↓ serum folate, NORMAL MMA, ↑ Homocysteine, normal B12, no neurologic findings). Correlate dietary insufficiency, alcoholism, increased demand (pregnancy/chronic hemolysis), malabsorption (celiac/jejunal disease), or antifolate drugs (methotrexate, trimethoprim). Because folate body stores last only weeks to months, follow reticulocyte surge (IRF/ARC) within 5–7 days after folate therapy begins.",
          canadaRule:
            "CAMLPR EI-1 & RC-1: Confirm normal B12 and normal MMA before classifying megaloblastic anemia as isolated folate deficiency.",
        },
        m7: {
          id: "m7",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Non-Megaloblastic Macrocytosis Secondary to Marked Reticulocytosis (Hemolysis / Blood Loss)",
          outcomeAction:
            "Report polychromasia and elevated SI Absolute Reticulocytes / RPI ≥ 2–3, explaining that abundant large immature reticulocytes elevate MCV above 100 fL without megaloblastic DNA failure. Immediately transition to the Hemolytic Anemia & DAT Investigation Tree (evaluate DAT, smear poikilocytes, bilirubin, LDH, and haptoglobin) or correlate acute hemorrhage recovery!",
          canadaRule:
            "CAMLPR EI-1 & EI-3: Always correlate elevated MCV with reticulocyte count/RPI and polychromasia before assuming nutritional B12/folate deficiency.",
        },
        m8: {
          id: "m8",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Non-Megaloblastic Macrocytosis — Liver Disease/Alcohol, Hypothyroidism, or MDS Workup",
          outcomeAction:
            "Report round macrocytosis without hypersegmented neutrophils. Target cells, stomatocytes, and elevated GGT/AST point to chronic liver disease or alcohol-induced lipid membrane expansion; elevated TSH indicates hypothyroidism. If refractory cytopenias accompany dysplastic features (hypogranular or pseudo-Pelger-Huët neutrophils, micromegakaryocytes), refer the smear to a hematopathologist (RC-5/RC-7) to rule out Myelodysplastic Neoplasm (MDS)!",
          canadaRule:
            "CAMLPR EI-1, RC-5 & RC-7: Differentiate benign liver/thyroid macrocytosis from dysplastic MDS cytopenias requiring hematopathologist referral.",
        },
      },
    },
    {
      id: "hm4-tree-2",
      title: "Hemolytic Anemia (RPI ≥ 2, ↓ Haptoglobin) & Hemoglobinopathy Confirmation Tree",
      subtitle:
        "Use the DAT gatekeeper and peripheral smear to route Warm/Cold AIHA, Hereditary Spherocytosis (EMA), G6PD, PNH (CD55/CD59), MAHA, and HbS/HbC confirmation.",
      dacumCodes: ["EI-1", "EI-3", "PT-5", "RC-3", "RC-5"],
      startNodeId: "h1",
      nodes: {
        h1: {
          id: "h1",
          prompt:
            "A patient presents with confirmed hemolytic anemia: Hb = 84 g/L, RPI = 3.2, Unconjugated Bilirubin = 68 µmol/L, LDH = 940 U/L, and Haptoglobin < 0.10 g/L. You run the FIRST gatekeeper test—Direct Antiglobulin Test (DAT / Direct Coombs)—alongside a peripheral smear and urinalysis. Which DAT branch applies?",
          analogyHint:
            "DAT is the universal gatekeeper separating Immune AIHA (DAT+) from Intrinsic/Mechanical/PNH hemolysis (DAT−)—check it BEFORE hunting for rare defects!",
          options: [
            {
              label:
                "DAT is POSITIVE — proceed to monospecific anti-IgG vs. anti-C3d AIHA differentiation",
              nextId: "h2",
              isBestPractice: true,
              feedback:
                "Immune-mediated hemolytic anemia confirmed! Now separate Warm IgG AIHA from Cold IgM Agglutinin Disease.",
            },
            {
              label:
                "DAT is NEGATIVE — triage non-immune hemolysis by peripheral smear morphology and intravascular markers",
              nextId: "h3",
              isBestPractice: true,
              feedback:
                "Non-immune hemolysis! Let the peripheral smear poikilocytes and urine hemolysis markers route your exact confirmatory test.",
            },
            {
              label:
                "Skip DAT completely and run a manual Ham's acidified serum test on every hemolytic patient first",
              nextId: "h1",
              isBestPractice: false,
              feedback:
                "Wait—two traps! Always run DAT + smear first as your master gatekeeper, AND remember Ham's acid serum test is obsolete in 2026 Canada (replaced by CD55/CD59/FLAER flow cytometry)!",
            },
          ],
        },
        h2: {
          id: "h2",
          prompt:
            "The polyspecific DAT is POSITIVE. You perform monospecific anti-IgG and anti-C3d testing and inspect the smear and CBC indices. How do you distinguish Warm AIHA from Cold Agglutinin Disease?",
          analogyHint:
            "Warm IgG loves 37°C and makes spherocytes in the spleen; Cold IgM clumps cold RBCs, leaves C3d ONLY on DAT, and fakes a sky-high MCHC until warmed to 37°C!",
          options: [
            {
              label:
                "IgG+ (± C3d) at 37°C with spherocytes = Warm AIHA | C3d-ONLY with RBC autoagglutination & spurious ↑ MCHC/MCV resolved at 37°C = Cold IgM AIHA",
              nextId: "h4",
              isBestPractice: true,
              feedback:
                "Masterful serology-hematology integration! Monospecific DAT + 37°C warming cleanly classifies both immune subtypes.",
            },
            {
              label:
                "Heat all DAT-positive EDTA tubes to 56°C for 30 minutes to dissolve antibodies before running CBCs",
              nextId: "h2",
              isBestPractice: false,
              feedback:
                "Never heat a CBC tube to 56°C—that thermally fragments RBCs into budding microspherocytes! Warm cold agglutinin samples gently at 37°C for 15–30 minutes only!",
            },
          ],
        },
        h3: {
          id: "h3",
          prompt:
            "DAT is NEGATIVE. You examine the Wright-Giemsa monolayer smear and urinalysis. Which non-immune hemolytic signature is present?",
          analogyHint:
            "Match each hallmark clue: Spherocytes + ↑ MCHC = HS; Bite cells = G6PD; Sickle cells + Solubility+ = HbS/C confirmation; Schistocytes = STAT MAHA; Dark morning urine + pancytopenia = PNH!",
          options: [
            {
              label: "Abundant Spherocytes + MCHC = 374 g/L + splenomegaly/gallstones (family history)",
              nextId: "h5",
              isBestPractice: true,
              feedback:
                "Classic Hereditary Spherocytosis! Route to modern 2026 EMA-binding flow cytometry.",
            },
            {
              label: "Bite cells & Blister cells after primaquine/infection/fava beans + Supravital Heinz Bodies",
              nextId: "h6",
              isBestPractice: true,
              feedback:
                "Oxidative hemolysis pointing to G6PD deficiency—watch out for the acute-crisis enzyme testing timing trap!",
            },
            {
              label: "Sickle cells (drepanocytes) or Target cells/Hexagonal crystals + POSITIVE Sodium Dithionite Solubility screen",
              nextId: "h7",
              isBestPractice: true,
              feedback:
                "Solubility screen is positive—remember it CANNOT separate HbAS from HbSS or confirm co-migrating variants! Reflex to Acid Citrate Agar / 2026 HPLC.",
            },
            {
              label: "Jagged Schistocytes (helmet/fragmented RBCs) + severe Thrombocytopenia (PLT 28 ×10⁹/L) + ↑↑ LDH",
              nextId: "h8",
              isBestPractice: true,
              feedback:
                "CRITICAL MAHA ALERT (TTP / HUS / DIC)! Immediate clinical escalation required!",
            },
            {
              label: "Normal RBC shapes + Dark morning cola urine (Blood+ dipstick / 0 RBCs, Prussian Blue+ hemosiderin) + Pancytopenia",
              nextId: "h9",
              isBestPractice: true,
              feedback:
                "Classic Paroxysmal Nocturnal Hemoglobinuria (PNH) intravascular hemolysis! Route to 2026 FLAER + CD55/CD59 flow cytometry.",
            },
          ],
        },
        h4: {
          id: "h4",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Immune Hemolytic Anemia Classified — Warm IgG AIHA vs. Cold IgM Agglutinin Disease",
          outcomeAction:
            "For Warm AIHA (DAT IgG ± C3d, 37°C, extravascular spherocytes): alert Transfusion Medicine for pan-reactive autoantibody workup (adsorption/elution to rule out underlying alloantibodies!). For Cold Agglutinin Disease (DAT C3d-ONLY, IgM anti-I [Mycoplasma] or anti-i [EBV]): pre-warm the EDTA tube at 37°C for 15–30 min to resolve spurious ↑ MCHC/MCV and ↓ RBC counts before releasing the CBC, and maintain 37°C warmth for any crossmatched transfusions.",
          canadaRule:
            "CAMLPR EI-2, EI-5 & RC-5: Resolve cold agglutinin CBC artifacts at 37°C and notify Transfusion Medicine promptly for DAT-positive AIHA workups.",
        },
        h5: {
          id: "h5",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Hereditary Spherocytosis — Confirm with 2026 EMA-Binding Flow Cytometry",
          outcomeAction:
            "Confirm DAT-negative Hereditary Spherocytosis (spectrin/ankyrin/Band 3/protein 4.2 defect, MCHC > 360 g/L) using Eosin-5'-maleimide (EMA) Binding Flow Cytometry (markedly ↓ Band 3 fluorescence) and/or osmotic gradient ektacytometry, which have replaced manual osmotic fragility in 2026 Canadian reference labs (know legacy osmotic fragility shows INCREASED fragility with early lysis at ~0.65% NaCl).",
          canadaRule:
            "2026 Canada Update (PT-5 & RC-5): Refer suspected Hereditary Spherocytosis for EMA-binding flow cytometry rather than legacy manual osmotic fragility.",
        },
        h6: {
          id: "h6",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "G6PD Deficiency — Supravital Heinz Bodies Now, Defer Quantitative Assay Until Post-Crisis!",
          outcomeAction:
            "Report Bite/Blister cells on Wright-Giemsa and confirm Heinz bodies using a SUPRAVITAL stain (New Methylene Blue or Brilliant Cresyl Blue—invisible on Wright-Giemsa!). CRITICAL TIMING RULE: Do NOT rely on a normal quantitative G6PD enzyme assay during an acute crisis (oldest deficient RBCs have lysed and young high-G6PD reticulocytes cause a FALSE NORMAL!). Advise repeating quantitative G6PD testing 2–3 months later once hemolysis and reticulocytosis fully resolve.",
          canadaRule:
            "CAMLPR PT-5 & EI-5: Document method limitations—reticulocytosis during acute hemolysis masks G6PD deficiency with false-normal enzyme levels.",
        },
        h7: {
          id: "h7",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Hemoglobinopathy Confirmation — Acid Citrate Agar (pH 6.2) & 2026 HPLC / Capillary Electrophoresis",
          outcomeAction:
            "Never report genotype from a positive Sodium Dithionite Solubility test alone (cannot distinguish HbAS from HbSS, and false-negative in neonates < 6 mo!). Perform primary Canadian quantification via Cation-Exchange HPLC or Capillary Electrophoresis and confirm Alkaline pH 8.4 co-migrating bands (C-S-F-A: S/D/G at S; C/A₂/E/O at C) using Acid Citrate Agar pH 6.2 (F-A-S-C: separates S from D/G and C from A₂/E/O-Arab!). Verify HbSS (0% HbA) vs. HbAS (HbA > HbS) vs. HbS/β⁺-thal (HbS > HbA, ↑ HbA₂) vs. HbSC (~50% S / ~50% C).",
          canadaRule:
            "2026 Canada Update (PT-5, EI-6 & RC-5): Use HPLC or Capillary Electrophoresis for frontline hemoglobin quantification with a second orthogonal method for variant confirmation.",
        },
        h8: {
          id: "h8",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "STAT Critical Alert — Microangiopathic Hemolytic Anemia (TTP / HUS / DIC)",
          outcomeAction:
            "Immediately notify the attending physician and hematopathologist per critical-value SOP (RC-3) of abundant schistocytes with severe thrombocytopenia and intravascular hemolysis! Verify true platelet count using Optical/Fluorescent PLT-O/PLT-F channel + smear estimate (schistocytes falsely elevate impedance PLT!). Order STAT coagulation screen (PT/INR, aPTT, Fibrinogen, D-dimer to distinguish DIC from TTP/HUS) and ADAMTS13 activity if TTP is suspected—rapid plasma exchange saves lives!",
          canadaRule:
            "CAMLPR RC-3 & EI-3: Schistocytes + critical thrombocytopenia constitute an urgent life-threatening MAHA/TTP/DIC alert requiring immediate verbal communication with read-back.",
        },
        h9: {
          id: "h9",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Paroxysmal Nocturnal Hemoglobinuria (PNH) — Confirm with 2026 FLAER + CD55/CD59 Flow Cytometry",
          outcomeAction:
            "Suspect acquired clonal PIGA somatic mutation (missing GPI anchors → unopposed complement-mediated intravascular hemolysis, dark morning hemoglobinuria, Prussian Blue+ hemosiderinuria, pancytopenia, high venous thrombosis risk). Refer fresh EDTA blood for Multiparameter Flow Cytometry using FLAER (Fluorescent Aerolysin) + CD55 (DAF) + CD59 (MIRL) on granulocytes, monocytes, and RBCs—the 2026 Canadian gold standard replacing legacy Ham's acidified serum and sucrose hemolysis tests!",
          canadaRule:
            "2026 Canada Update (PT-5 & RC-5): FLAER + CD55/CD59 multiparameter flow cytometry is the mandatory confirmatory test for PNH in Canada.",
        },
      },
    },
  ],
  cheatSheet: [
    {
      category: "Vitamin B12 vs. Folate Deficiency Lab Matrix",
      rule: "Both cause identical megaloblastic morphology & elevate Homocysteine — ONLY Vitamin B12 elevates MMA and causes neurologic spinal degeneration!",
      siValue:
        "B12 Def: ↓ B12 (<148 pmol/L), ↑↑ MMA (>0.40 µmol/L), ↑ Hcy, Neuropathy+ | Folate Def: ↓ Folate (<10 nmol/L), NORMAL MMA, ↑ Hcy, Neuropathy−",
      examTrap:
        "LETHAL TRAP: Giving Folate alone to a B12-deficient patient fixes the CBC macrocytic anemia while irreversible spinal cord neuropathy worsens! Confirm Pernicious Anemia with Anti-Intrinsic Factor antibodies (replaces legacy Schilling test).",
    },
    {
      category: "Megaloblastic vs. Non-Megaloblastic Macrocytosis",
      rule: "First step for MCV > 100 fL: inspect the smear for oval macrocytes + hypersegmented neutrophils (DNA failure) vs. round macrocytes (normal DNA).",
      siValue:
        "Megaloblastic (MCV 110–140 fL): Oval macrocytes, ≥1 Neutrophil with ≥6 lobes (or >5% with 5 lobes), Howell-Jolly, ↑↑ LDH, RPI < 2 | Non-Megaloblastic (100–110 fL): Round macrocytes, NO hypersegmentation",
      examTrap:
        "Ineffective erythropoiesis (megaloblasts bursting inside the marrow) mimics hemolysis with sky-high LDH and ↑ indirect bilirubin—check the LOW RPI (< 2) to prove the marrow is jammed, not surging!",
    },
    {
      category: "Canadian SI Reticulocyte Math & RPI Cutoffs",
      rule: "Raw Retic % overestimates production in severe anemia—always convert to SI Absolute Retics, Corrected Retic (CRC), and RPI!",
      siValue:
        "ARC = Retic% × RBC (×10¹²/L) × 10 [Normal: 25–85 ×10⁹/L] | CRC = Retic% × (Hct [L/L] / 0.45) | RPI = CRC / Maturation Factor (0.45→1.0; 0.35→1.5; 0.25→2.0; 0.15→2.5)",
      examTrap:
        "RPI ≥ 2–3 = adequate hyperproliferative marrow response (hemolysis / acute hemorrhage); RPI < 2 = inadequate hypoproliferative marrow (IDA, B12/folate, aplastic, renal). Modern Immature Reticulocyte Fraction (IRF) rises BEFORE absolute retics!",
    },
    {
      category: "Intravascular vs. Extravascular Hemolysis Markers",
      rule: "Both share 4 hemolysis signals; Intravascular ('Burst Pipe in Highway') adds free-Hb plasma and urine markers!",
      siValue:
        "Shared (Both): ↑ Retics (RPI ≥ 2–3), ↑ Indirect Bili, ↑ LDH, ↓ Haptoglobin | Intravascular Extras: ZERO Haptoglobin, Hemoglobinemia, ↓ Hemopexin, Hemoglobinuria (Blood+ / 0 RBCs), Prussian Blue+ Hemosiderinuria",
      examTrap:
        "Urine dipstick 3+ Blood with ZERO intact RBCs on microscopy = Hemoglobinuria (intravascular hemolysis) or Myoglobinuria—check pink plasma (Hb-emia) & Prussian Blue urine sediment (hemosiderinuria)!",
    },
    {
      category: "Hereditary Spherocytosis & 2026 EMA-Binding Update",
      rule: "Autosomal dominant vertical cytoskeleton defect (Spectrin, Ankyrin, Band 3, Protein 4.2) → rigid spherocytes destroyed in spleen (extravascular).",
      siValue:
        "DAT− Spherocytes · ↑ MCHC (> 360–365 g/L) · ↑ RDW · Legacy ↑ Osmotic Fragility (lysis starts ~0.65% NaCl) · 2026 EMA-Binding Flow Cytometry = ↓ Band 3 Fluorescence",
      examTrap:
        "2026 Canada Update: EMA-binding flow cytometry (and ektacytometry) has replaced legacy manual Osmotic Fragility as the primary HS screening test! Always check DAT− to distinguish HS from Warm AIHA spherocytes!",
      is2026Update: true,
    },
    {
      category: "G6PD Deficiency & PNH (2026 CD55/CD59/FLAER Update)",
      rule: "G6PD = X-linked oxidative enzyme defect (↓ NADPH/GSH); PNH = Acquired clonal PIGA somatic mutation (↓ GPI-anchored CD55/CD59 complement shields).",
      siValue:
        "G6PD: Supravital Heinz Bodies + Wright Bite/Blister Cells (fava, primaquine, sulfas, infection) | PNH: Intravascular morning Hb-uria, pancytopenia, thrombosis → 2026 FLAER + CD55/CD59 Flow Cytometry",
      examTrap:
        "TWO HUGE TRAPS: (1) NEVER trust a normal quantitative G6PD assay DURING an acute crisis (young retics cause FALSE NORMAL → retest 2–3 months post-crisis!). (2) 2026 Canada Update: FLAER + CD55/CD59 flow cytometry replaces legacy Ham's & Sucrose Hemolysis!",
      is2026Update: true,
    },
    {
      category: "HbS vs. HbC Substitutions & Solubility Screen Traps",
      rule: "Both mutate β-globin position 6: HbS swaps Glu → Val (polymerizes in low O₂); HbC swaps Glu → Lys (double charge shift + intracellular crystals).",
      siValue:
        "HbSS: 80–95% S, 0% A, ↑ F | HbAS: ~60% A > ~40% S | HbS/β⁺-Thal: S > A, ↓ MCV, ↑ A₂ | HbCC: Target cells + Hexagonal Bar Crystals | HbSC: ~50/50 S/C + Mitten Cells",
      examTrap:
        "Sodium Dithionite Solubility Test CANNOT distinguish HbAS from HbSS! False-NEGATIVE in neonates < 6 mo (high HbF) & severe anemia (< 70 g/L); False-POSITIVE in multiple myeloma hyperproteinemia, lipemia, or HbC-Harlem!",
    },
    {
      category: "Alkaline (C-S-F-A) vs. Acid (F-A-S-C) Gel & 2026 HPLC",
      rule: "Confirm every abnormal alkaline band with a second method because multiple variants co-migrate in the C and S lanes!",
      siValue:
        "Alkaline pH 8.4 (− → +): C [C, A₂, E, O-Arab] · S [S, D, G] · F · A | Acid Citrate pH 6.2 (− → +): F · A [A, D, G, E, A₂, O-Arab] · S · C",
      examTrap:
        "2026 Canada Update: Automated Cation-Exchange HPLC and Capillary Zone Electrophoresis have replaced manual cellulose acetate as primary Canadian hemoglobinopathy quantification methods, with orthogonal confirmation for variants!",
      is2026Update: true,
    },
  ],
  questions: [
    {
      id: "hm4-q1",
      discipline: "hematology",
      moduleId: "hm-4",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "foundational",
      stem: "A 71-year-old patient presents with fatigue and a CBC revealing Hb = 74 g/L, MCV = 126 fL, WBC = 3.2 ×10⁹/L, and PLT = 104 ×10⁹/L. Which peripheral blood smear finding is the EARLIEST and most sensitive morphologic hallmark confirming megaloblastic anemia?",
      options: [
        "Abundant round macrocytes with prominent target cells and normal 3-lobe neutrophils",
        "Marked microcytosis with hypochromia and pencil-shaped elliptocytes",
        "Oval macrocytes (macro-ovalocytes) accompanied by hypersegmented neutrophils (≥6 nuclear lobes)",
        "Jagged schistocytes and helmet cells with polychromasia and nucleated RBCs",
      ],
      correctIndex: 2,
      analogyRationale:
        "Remember the Overinflated Balloon with a Slow DNA Printer! Impaired thymidine/DNA synthesis causes nuclear-cytoplasmic asynchrony across ALL marrow lineages—producing massive oval macrocytes (MCV 110–140 fL), pancytopenia, and the earliest, most sensitive smear hallmark: hypersegmented neutrophils (≥1 neutrophil with ≥6 lobes or >5% with 5 lobes)!",
      distractorNotes: [
        "Round macrocytes with target cells and normal neutrophil segmentation characterize NON-megaloblastic macrocytosis (e.g., chronic liver disease or alcoholism).",
        "Microcytic hypochromic RBCs with pencil cells characterize iron deficiency anemia (MCV < 80 fL), not macrocytic anemia.",
        "Schistocytes and helmet cells indicate microangiopathic hemolytic anemia (DIC/TTP/HUS), typically normocytic with elevated reticulocytes.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3); Polansky Quick Review Cards p. 296 (Asynchronous Erythropoiesis) & Rodak's Hematology.",
    },
    {
      id: "hm4-q2",
      discipline: "hematology",
      moduleId: "hm-4",
      dacumDomain: "EI",
      dacumCode: "EI-5",
      difficulty: "case",
      stem: "A 64-year-old patient has macrocytic anemia (Hb = 82 g/L, MCV = 119 fL), hypersegmented neutrophils, LDH = 2,650 U/L, RPI = 0.5, and progressive numbness and loss of vibration sense in both feet. Chemistry results show elevated Homocysteine (34 µmol/L) and markedly elevated Methylmalonic Acid (MMA = 2.4 µmol/L). What is the diagnosis and critical clinical precaution?",
      options: [
        "Vitamin B12 deficiency; do NOT treat with folic acid alone because it corrects the CBC anemia while allowing irreversible spinal cord neuropathy to progress",
        "Isolated Folate deficiency; begin oral folic acid monotherapy immediately because elevated MMA is specific for folate depletion",
        "Non-megaloblastic liver disease macrocytosis; elevated LDH and low RPI prove intravascular hemolysis",
        "Hereditary Spherocytosis; elevated MMA reflects membrane band 3 degradation",
      ],
      correctIndex: 0,
      analogyRationale:
        "Lock in the B12 vs. Folate rule: BOTH elevate Homocysteine, but ONLY Vitamin B12 deficiency elevates Methylmalonic Acid (MMA) and causes subacute combined spinal cord degeneration (paresthesias, loss of vibration sense)! Meanwhile, sky-high LDH with a LOW RPI (0.5) is classic ineffective erythropoiesis (megaloblasts bursting inside the marrow). Treating B12 deficiency with folate alone is a dangerous trap that fixes the anemia while letting permanent nerve damage worsen!",
      distractorNotes: [
        "Folate deficiency elevates Homocysteine ONLY—Methylmalonic Acid (MMA) remains NORMAL and neurologic deficits do NOT occur!",
        "Liver disease produces round non-megaloblastic macrocytes without hypersegmented neutrophils or elevated MMA, and true peripheral hemolysis shows an elevated RPI ≥ 2–3 (not 0.5!).",
        "Hereditary Spherocytosis is a normocytic/spherocytic hemolytic anemia with elevated MCHC and elevated RPI, unrelated to MMA or hypersegmented neutrophils.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-5, RC-5); ML 7111 Macrocytic Anemias; Rodak's Hematology & Elsevier MLS Review.",
    },
    {
      id: "hm4-q3",
      discipline: "hematology",
      moduleId: "hm-4",
      dacumDomain: "PT",
      dacumCode: "PT-5",
      difficulty: "applied",
      stem: "A 69-year-old woman with confirmed Vitamin B12 deficiency (B12 = 96 pmol/L, ↑ MMA) eats a normal omnivorous diet and has no history of bowel surgery. Which modern Canadian laboratory test provides the HIGHEST specificity for confirming autoimmune Pernicious Anemia?",
      options: [
        "Two-stage radioactive cobalt-57 Schilling urinary excretion test",
        "Serum haptoglobin and urine hemosiderin Prussian Blue stain",
        "Manual osmotic fragility test in serial hypotonic saline",
        "Serum Anti-Intrinsic Factor (anti-IF) antibodies",
      ],
      correctIndex: 3,
      analogyRationale:
        "Autoimmune Pernicious Anemia destroys gastric parietal cells and blocks Intrinsic Factor required for terminal ileal B12 absorption. Serum Anti-Intrinsic Factor (anti-IF) antibodies offer high diagnostic specificity (~95%+) and, alongside B12/MMA and anti-parietal cell antibodies, have completely replaced the obsolete radioactive Schilling test in modern Canadian labs!",
      distractorNotes: [
        "The radioactive Schilling test is historically famous in older textbooks but is obsolete and no longer performed in modern Canadian clinical laboratories.",
        "Haptoglobin and urine hemosiderin evaluate intravascular hemolysis, not autoimmune gastric B12 malabsorption.",
        "Osmotic fragility is a legacy test for Hereditary Spherocytosis, unrelated to Pernicious Anemia.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-5, EI-1); Rodak's Hematology & 2026 Canadian Clinical Hematology Standards.",
    },
    {
      id: "hm4-q4",
      discipline: "hematology",
      moduleId: "hm-4",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "applied",
      stem: "A 55-year-old man has Hb = 114 g/L, MCV = 106 fL, normal WBC and platelet counts, and RPI = 1.1. The peripheral blood smear shows predominantly ROUND macrocytes, moderate target cells, occasional stomatocytes, and normal 3-to-4-lobe neutrophils. Serum B12, Folate, and TSH are normal, while GGT and AST are elevated. What is the MOST likely classification and etiology?",
      options: [
        "Megaloblastic anemia caused by early occult Vitamin B12 deficiency",
        "Non-megaloblastic macrocytic anemia secondary to chronic liver disease / alcohol excess",
        "Megaloblastic anemia caused by methotrexate-induced folate antagonism",
        "Reticulocytosis-induced macrocytosis caused by acute extravascular hemolysis",
      ],
      correctIndex: 1,
      analogyRationale:
        "Non-megaloblastic macrocytosis has normal DNA synthesis—so you see modest MCV elevation (100–110 fL), ROUND (not oval!) macrocytes, and ZERO hypersegmented neutrophils! Excess cholesterol and phospholipids in chronic liver disease and alcoholism expand the RBC membrane surface area, creating classic round macrocytes, target cells, and stomatocytes with elevated GGT/AST!",
      distractorNotes: [
        "Megaloblastic B12 deficiency shows oval macrocytes, hypersegmented neutrophils (≥6 lobes), and low B12/elevated MMA.",
        "Methotrexate inhibits dihydrofolate reductase, causing true megaloblastic macrocytosis with oval macrocytes and hypersegmented neutrophils.",
        "Reticulocytosis-induced macrocytosis requires markedly elevated reticulocytes (RPI ≥ 2–3) and prominent polychromasia, whereas this patient's RPI is only 1.1.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-5); ML 7111 Non-Megaloblastic Macrocytic Anemias; Elsevier MLS Review.",
    },
    {
      id: "hm4-q5",
      discipline: "hematology",
      moduleId: "hm-4",
      dacumDomain: "EI",
      dacumCode: "EI-3",
      difficulty: "applied",
      stem: "A patient with suspected hemolytic anemia has the following Canadian SI CBC results: Hb = 75 g/L, Hct = 0.225 L/L, RBC = 2.50 ×10¹²/L, and Reticulocytes = 12.0%. Using a maturation factor of 2.0 days for Hct 0.225 L/L, what are the Corrected Reticulocyte Count (CRC), Reticulocyte Production Index (RPI), and marrow interpretation?",
      options: [
        "CRC = 24.0%, RPI = 12.0 — adequate hyperproliferative marrow response",
        "CRC = 6.0%, RPI = 1.5 — inadequate hypoproliferative marrow response",
        "CRC = 6.0%, RPI = 3.0 — adequate hyperproliferative marrow response",
        "CRC = 3.0%, RPI = 1.5 — inadequate hypoproliferative marrow response",
      ],
      correctIndex: 2,
      analogyRationale:
        "Walk our Factory Surge Counter step by step in Canadian SI! Step 1: CRC = Retic% × (Patient Hct / 0.45) = 12.0% × (0.225 / 0.45) = 12.0% × 0.5 = 6.0%. Step 2: RPI = CRC / Maturation Factor = 6.0 / 2.0 = 3.0! Because RPI ≥ 2–3 (3.0), the bone marrow is mounting a strong hyperproliferative surge consistent with hemolytic anemia or acute blood loss!",
      distractorNotes: [
        "24.0% accidentally inverted the hematocrit ratio (0.45 / 0.225 instead of 0.225 / 0.45)—anemia must reduce, not inflate, the raw percentage!",
        "RPI 1.5 mistakenly divided CRC (6.0%) by 4.0 instead of the maturation factor of 2.0 days.",
        "CRC 3.0% divided by the maturation factor twice instead of once.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3); Rodak's Hematology & Harr MLS Review (Canadian SI Reticulocyte Calculations).",
    },
    {
      id: "hm4-q6",
      discipline: "hematology",
      moduleId: "hm-4",
      dacumDomain: "EI",
      dacumCode: "EI-3",
      difficulty: "applied",
      stem: "An anemic patient's Canadian SI CBC shows RBC = 2.00 ×10¹²/L, Hct = 0.200 L/L, and Reticulocytes = 2.0% (maturation factor = 2.0 days). Calculate the SI Absolute Reticulocyte Count (ARC) and RPI, and identify which clinical disorder matches this marrow response.",
      options: [
        "ARC = 40 ×10⁹/L, RPI = 0.44 — inadequate hypoproliferative marrow response (e.g., megaloblastic, IDA, or aplastic anemia)",
        "ARC = 400 ×10⁹/L, RPI = 4.4 — robust hemolytic marrow surge (e.g., Warm AIHA)",
        "ARC = 4.0 ×10⁹/L, RPI = 2.2 — adequate bone marrow response to acute hemorrhage",
        "ARC = 80 ×10⁹/L, RPI = 2.0 — normal compensated steady-state erythropoiesis",
      ],
      correctIndex: 0,
      analogyRationale:
        "Watch how a seemingly 'normal' 2.0% raw retic hides complete marrow failure! Step 1: SI Absolute Retic = Retic% × RBC (×10¹²/L) × 10 = 2.0 × 2.00 × 10 = 40 ×10⁹/L (or 0.02 × 2.00 × 10¹² = 40 ×10⁹/L). Step 2: CRC = 2.0% × (0.200 / 0.45) = 0.89%. Step 3: RPI = 0.89 / 2.0 = 0.44! An RPI well below 2 proves an INADEQUATE hypoproliferative marrow response (iron deficiency, megaloblastic anemia, aplastic anemia, or renal EPO deficiency)!",
      distractorNotes: [
        "400 ×10⁹/L is off by a factor of 10 (forgetting percent = /100 when converting ×10¹²/L to ×10⁹/L).",
        "4.0 ×10⁹/L is off by a factor of 10 too low, and RPI is 0.44—not 2.2!",
        "With Hct 0.200 L/L, an ARC of 40 ×10⁹/L and RPI of 0.44 represent severe marrow underproduction, never normal compensation.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3); Canadian SI Hematology Calculations & Elsevier MLS Review.",
    },
    {
      id: "hm4-q7",
      discipline: "hematology",
      moduleId: "hm-4",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "case",
      stem: "A patient experiences sudden hemolysis with pink spun plasma, Haptoglobin < 0.08 g/L (undetectable), LDH = 1,890 U/L, Unconjugated Bilirubin = 54 µmol/L, dark red-brown urine testing 3+ Blood on dipstick with 0 RBCs/HPF on microscopy, and positive turquoise-blue Prussian Blue staining of the urine sediment. Which mechanism of RBC destruction is confirmed?",
      options: [
        "Pure extravascular splenic macrophage hemolysis",
        "Intravascular hemolysis with hemoglobinemia, hemoglobinuria, and hemosiderinuria",
        "Ineffective intramedullary erythropoiesis from folate deficiency",
        "Post-renal lower urinary tract hematuria from nephrolithiasis",
      ],
      correctIndex: 1,
      analogyRationale:
        "Picture the Burst Pipe Right Inside the Highway! While both intra- and extravascular hemolysis elevate LDH and indirect bilirubin and lower haptoglobin, ONLY INTRAVASCULAR hemolysis floods vessels with free hemoglobin—dropping haptoglobin to undetectable zero, turning plasma pink (hemoglobinemia), spilling free Hb into urine (3+ Blood dipstick with ZERO microscopic RBCs = hemoglobinuria), and shedding iron-loaded renal tubular cells positive by Prussian Blue stain (hemosiderinuria)!",
      distractorNotes: [
        "Pure extravascular hemolysis (Quiet Scrapyard Recycling in the spleen) recycles iron internally and does NOT cause pink hemoglobinemia, hemoglobinuria, or hemosiderinuria.",
        "Ineffective erythropoiesis in folate deficiency occurs inside the bone marrow without intravascular hemoglobinuria or Prussian Blue hemosiderinuria.",
        "Nephrolithiasis causes intact red blood cells in the urine microscopic sediment (true hematuria) with clear, normal straw-colored plasma and normal serum haptoglobin.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3); ML 7111 Intravascular vs. Extravascular Hemolysis; Rodak's Hematology.",
    },
    {
      id: "hm4-q8",
      discipline: "hematology",
      moduleId: "hm-4",
      dacumDomain: "PT",
      dacumCode: "PT-5",
      difficulty: "applied",
      is2026Update: true,
      canadaUpdateNote:
        "2026 Canadian reference labs use Eosin-5'-maleimide (EMA) binding flow cytometry (↓ Band 3 fluorescence) as the first-line screening test for Hereditary Spherocytosis, replacing manual osmotic fragility.",
      stem: "A 19-year-old patient with intermittent jaundice, splenomegaly, and pigmented gallstones has Hb = 98 g/L, MCV = 86 fL, MCHC = 374 g/L, RPI = 3.4, abundant spherocytes on peripheral smear, and a NEGATIVE DAT. What defect underlies this disorder, and what is the 2026 Canadian first-line confirmatory screening test?",
      options: [
        "Acquired PIGA somatic mutation; Ham's acidified serum test",
        "X-linked G6PD enzyme deficiency; quantitative G6PD assay during crisis",
        "Beta-globin chain Valine substitution; alkaline cellulose acetate gel",
        "Inherited RBC vertical membrane cytoskeleton defect (spectrin/ankyrin/Band 3); EMA-binding flow cytometry (decreased fluorescence)",
      ],
      correctIndex: 3,
      analogyRationale:
        "DAT-negative spherocytes + MCHC > 360–365 g/L + splenomegaly/gallstones = textbook Hereditary Spherocytosis (autosomal dominant defect in spectrin, ankyrin, Band 3, or protein 4.2)! While legacy exams tested increased Osmotic Fragility (early lysis ~0.65% NaCl), 2026 Canadian reference labs use EMA (Eosin-5'-maleimide) Binding Flow Cytometry, which shows markedly DECREASED Band 3 dye fluorescence with superior sensitivity and specificity!",
      distractorNotes: [
        "PIGA mutation causes PNH (intravascular hemolysis without spherocytes or ↑ MCHC), and Ham's test is obsolete.",
        "G6PD deficiency presents with oxidative bite/blister cells and supravital Heinz bodies—not persistent spherocytes with MCHC 374 g/L.",
        "Beta-6 Valine substitution is Sickle Cell Hemoglobin (HbS), showing drepanocytes and target cells rather than spherocytes with elevated MCHC.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-5, EI-1, RC-5); Kanee Verified Recall Q59 (Osmotic Fragility); 2026 Canadian Reference Hematology Guidelines (EMA-Binding Flow Cytometry).",
    },
    {
      id: "hm4-q9",
      discipline: "hematology",
      moduleId: "hm-4",
      dacumDomain: "PT",
      dacumCode: "PT-5",
      difficulty: "case",
      stem: "A 26-year-old male develops acute hemolytic anemia (Hb = 86 g/L, Retic = 11.5%) three days after starting primaquine. The Wright-Giemsa smear shows bite cells and blister cells, and a supravital New Methylene Blue stain reveals Heinz bodies. A quantitative G6PD enzyme assay drawn THAT SAME DAY returns within the normal reference interval. What is the MOST likely explanation?",
      options: [
        "The oldest, most G6PD-deficient RBCs have already lysed and surging young reticulocytes contain higher G6PD activity, causing a false-normal result; retest 2–3 months after the crisis resolves",
        "The normal G6PD result definitively rules out G6PD deficiency because reticulocytes have zero G6PD enzyme activity",
        "New Methylene Blue destroys intracellular G6PD prior to biochemical testing",
        "Primaquine directly binds to the spectrophotometer cuvette and creates positive enzymatic interference",
      ],
      correctIndex: 0,
      analogyRationale:
        "Classic CAMLPR G6PD timing trap! During an acute oxidative hemolytic crisis, the oldest red cells with the lowest G6PD levels have ALREADY lysed and vanished, while the surging bone marrow floods circulation with brand-new reticulocytes that naturally possess much higher G6PD activity—masking the deficiency with a FALSE NORMAL result! Always repeat quantitative G6PD testing 2–3 months later once the acute crisis and reticulocytosis have fully resolved!",
      distractorNotes: [
        "Reticulocytes carry substantially HIGHER—not zero—G6PD enzyme activity than senescent RBCs, which is precisely why acute-phase assays yield false normals!",
        "Supravital staining is performed on a separate slide/aliquot and has nothing to do with the quantitative enzyme assay.",
        "Primaquine triggers oxidative hemolysis in vivo; it does not falsely generate G6PD enzyme activity inside a spectrophotometric reagent cuvette.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-5, EI-5); ML 7111 Enzyme Deficiencies (G6PD); Harr & Elsevier MLS Review.",
    },
    {
      id: "hm4-q10",
      discipline: "hematology",
      moduleId: "hm-4",
      dacumDomain: "PT",
      dacumCode: "PT-5",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "2026 Canadian labs confirm PNH exclusively via Multiparameter Flow Cytometry (FLAER + CD55/CD59 on granulocytes, monocytes, and RBCs), replacing legacy Ham's Acidified Serum and Sucrose Hemolysis tests.",
      stem: "A 38-year-old patient presents with episodes of dark cola-colored first-morning urine (hemoglobinuria and Prussian Blue+ hemosiderinuria), pancytopenia, undetectable haptoglobin, negative DAT, and hepatic vein thrombosis (Budd-Chiari syndrome). Which underlying defect and 2026 Canadian confirmatory test establish the diagnosis?",
      options: [
        "Inherited autosomal recessive pyruvate kinase deficiency; manual sugar-water sucrose hemolysis test",
        "Warm IgG autoimmune hemolysis; direct antiglobulin test with anti-IgG eluate",
        "Acquired clonal PIGA somatic mutation causing GPI-anchor deficiency; Multiparameter Flow Cytometry for FLAER, CD55, and CD59",
        "Inherited beta-globin Lysine substitution; sodium dithionite sickle solubility screen",
      ],
      correctIndex: 2,
      analogyRationale:
        "Dark morning intravascular hemoglobinuria + hemosiderinuria + pancytopenia + venous thrombosis (Budd-Chiari) + DAT− = textbook Paroxysmal Nocturnal Hemoglobinuria (PNH)! PNH is an ACQUIRED somatic mutation in the PIGA gene that blocks GPI-anchor synthesis, stripping complement-regulatory shields CD55 (DAF) and CD59 (MIRL) off blood cells. In 2026 Canadian labs, Multiparameter Flow Cytometry using FLAER (Fluorescent Aerolysin) + CD55/CD59 on granulocytes/monocytes and RBCs has completely replaced legacy Ham's and Sucrose Hemolysis tests!",
      distractorNotes: [
        "Pyruvate kinase deficiency causes chronic extravascular hemolysis with echinocytes (not morning intravascular hemoglobinuria/thrombosis), and sucrose hemolysis is an obsolete legacy PNH screen.",
        "Warm AIHA is DAT-positive for IgG with extravascular spherocytes, whereas PNH is DAT-negative and intravascular.",
        "Beta-6 Lysine substitution is Hemoglobin C (target cells + hexagonal bar crystals), and sodium dithionite screens for HbS.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-5, EI-1, RC-5); 2026 Canadian Flow Cytometry PNH Guidelines (FLAER/CD55/CD59); Rodak's Hematology.",
    },
    {
      id: "hm4-q11",
      discipline: "hematology",
      moduleId: "hm-4",
      dacumDomain: "EI",
      dacumCode: "EI-2",
      difficulty: "case",
      stem: "Two weeks after recovering from Mycoplasma pneumoniae pneumonia, a 47-year-old patient develops hemolytic anemia. The room-temperature EDTA CBC flags MCHC = 418 g/L, MCV = 114 fL, and RBC = 1.90 ×10¹²/L with clumps of RBCs on the smear; after warming the tube at 37°C for 20 minutes, MCHC normalizes to 336 g/L and MCV drops to 91 fL. Monospecific DAT is positive for C3d ONLY (IgG negative). What is the diagnosis?",
      options: [
        "Warm Autoimmune Hemolytic Anemia mediated by IgG autoantibodies",
        "Cold Agglutinin Disease mediated by cold-reacting IgM autoantibodies (classically anti-I)",
        "Hereditary Spherocytosis with true intracellular hemoglobin hyperconcentration",
        "Microangiopathic Hemolytic Anemia secondary to TTP",
      ],
      correctIndex: 1,
      analogyRationale:
        "Every single clue locks into Cold Agglutinin Disease! Post-Mycoplasma pneumoniae cold IgM autoantibodies (classically anti-I) clump RBCs at room temperature—falsely lowering RBC count and falsely skyrocketing MCV (114 fL) and MCHC (418 g/L) until gently warmed to 37°C! Because IgM fixes complement in cold capillaries and dissociates upon warming to 37°C, the monospecific DAT classically tests positive for C3d ONLY (IgG negative)!",
      distractorNotes: [
        "Warm AIHA is mediated by 37°C-reacting IgG autoantibodies (monospecific DAT IgG+ ± C3d) and causes spherocytes without 37°C-reversible cold agglutination CBC artifacts.",
        "True Hereditary Spherocytosis is DAT-negative and its elevated MCHC (~365–375 g/L) does NOT normalize upon warming at 37°C.",
        "TTP is DAT-negative with jagged schistocytes and critical thrombocytopenia—not C3d-positive autoagglutination.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-2, EI-5, PT-5); ML 7111 Extrinsic Immune Hemolytic Anemias & CBC Cold Agglutinin Troubleshooting.",
    },
    {
      id: "hm4-q12",
      discipline: "hematology",
      moduleId: "hm-4",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "foundational",
      stem: "A peripheral blood smear from a patient with mild chronic hemolytic anemia exhibits 70% target cells (codocytes), folded cells, and occasional dense, rectangular/hexagonal bar-shaped intracellular crystals ('Washington Monument' crystals) within RBCs. Which beta-globin amino acid substitution causes this hemoglobinopathy?",
      options: [
        "Valine replacing Glutamic acid at position 6 of the beta-globin chain (HbS)",
        "Glutamic acid replacing Valine at position 6 of the alpha-globin chain",
        "Lysine replacing Glutamic acid at position 26 of the beta-globin chain (HbE)",
        "Lysine replacing Glutamic acid at position 6 of the beta-globin chain (HbC)",
      ],
      correctIndex: 3,
      analogyRationale:
        "Both HbS and HbC strike position 6 of the beta-globin chain! HbS substitutes Valine (sickle drepanocytes), whereas HbC substitutes positively charged LYSINE for negatively charged Glutamic acid (β6 Glu → Lys)—producing abundant target cells, folded cells, and pathognomonic intracellular hexagonal bar-shaped ('Washington Monument') HbC crystals!",
      distractorNotes: [
        "Valine replacing Glutamic acid at β6 produces Hemoglobin S (sickle cell disease), characterized by crescent drepanocytes rather than hexagonal bar crystals.",
        "HbS and HbC are beta-globin chain mutations (not alpha-globin), and normal β6 contains Glutamic acid.",
        "Lysine replacing Glutamic acid at β26 produces Hemoglobin E (microcytic target cells, common in Southeast Asia, lacking HbC hexagonal bar crystals).",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, PT-10); ML 7111 Qualitative Hemoglobinopathies; Rodak's Hematology & Polansky Quick Review Cards.",
    },
    {
      id: "hm4-q13",
      discipline: "hematology",
      moduleId: "hm-4",
      dacumDomain: "PT",
      dacumCode: "PT-5",
      difficulty: "applied",
      stem: "A sodium dithionite sickle solubility screening test produces a cloudy, turbid suspension (positive) on an adult patient's sample, while a separate sample from a 6-week-old infant with homozygous HbSS yields a clear (negative) solubility result. Which statement BEST explains BOTH method limitations?",
      options: [
        "The solubility screen cannot distinguish HbAS trait from HbSS disease (requiring HPLC/electrophoresis), AND yields false-negative results in infants < 6 months due to high HbF masking low HbS",
        "The solubility screen is diagnostic of homozygous HbSS alone in adults, and infants cannot inherit the βS mutation until age 1 year",
        "Sodium dithionite only detects HbC crystals, so HbSS infants always test negative while HbCC adults test positive",
        "High fetal hemoglobin (HbF) causes false-POSITIVE turbidity in newborns, whereas adults with HbAS always test negative",
      ],
      correctIndex: 0,
      analogyRationale:
        "Two classic CAMLPR solubility screen traps in one question! First, ANY sickling hemoglobin (HbSS, HbAS trait, HbSC, HbS/β-thal) precipitates in sodium dithionite—so a positive screen NEVER distinguishes trait from disease and MUST reflex to HPLC/CE/electrophoresis! Second, newborns under 6 months still carry >70% Hemoglobin F and minimal β-chain HbS, causing FALSE-NEGATIVE solubility results (which is why newborn screening uses HPLC/IEF/CE, NEVER dithionite solubility!). Also watch for FALSE-POSITIVE turbidity from multiple myeloma paraproteins!",
      distractorNotes: [
        "The solubility screen CANNOT differentiate HbAS from HbSS, and infants inherit βS at conception (expression rises as γ-to-β switching completes over the first 6 months).",
        "Sodium dithionite precipitates deoxygenated HbS—not HbC (HbCC gives a NEGATIVE solubility test!).",
        "High HbF causes a FALSE-NEGATIVE (not false-positive) solubility test in newborns, and adults with HbAS trait test POSITIVE.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-5, EI-6); ML 7111 Hemoglobinopathies; Harr & Elsevier MLS Review (Sickle Solubility Limitations).",
    },
    {
      id: "hm4-q14",
      discipline: "hematology",
      moduleId: "hm-4",
      dacumDomain: "EI",
      dacumCode: "EI-6",
      difficulty: "case",
      stem: "An asymptomatic adult undergoes hemoglobinopathy evaluation. The sodium dithionite sickle solubility screen is NEGATIVE. Alkaline electrophoresis (pH 8.4) demonstrates two major bands: one at the 'A' position (~58%) and one at the 'S' position (~40%). Subsequent Acid Citrate Agar electrophoresis (pH 6.2) reveals ONLY a single band migrating at the 'A' position (no band at S or C). What is the MOST likely hemoglobin variant?",
      options: [
        "Homozygous Sickle Cell Disease (HbSS)",
        "Hemoglobin C Trait (HbAC)",
        "Heterozygous Hemoglobin D or Hemoglobin G (HbAD or HbAG)",
        "Compound Heterozygous Hemoglobin SC Disease (HbSC)",
      ],
      correctIndex: 2,
      analogyRationale:
        "Run the two-heat Hemoglobin Gel Race! On Alkaline pH 8.4 [(−) C · S · F · A (+)], HbS, HbD, and HbG ALL co-migrate together at the S lane! Two clues immediately prove this is NOT HbS: (1) the sickle solubility test is NEGATIVE, and (2) on Acid Citrate Agar pH 6.2 [(−) F · A · S · C (+)], true HbS stays cleanly separate at lane S, whereas non-sickling HbD and HbG jump over to co-migrate with HbA! Thus an A+S alkaline band that is solubility-negative and merges into A on acid agar is classically HbD or HbG!",
      distractorNotes: [
        "HbSS has 0% HbA, a POSITIVE solubility test, and displays a prominent band at the S position on Acid Citrate Agar pH 6.2.",
        "HbC migrates at the C position (cathodal to S) on Alkaline pH 8.4 AND migrates furthest toward the anode at the C position on Acid Citrate Agar pH 6.2.",
        "HbSC shows bands at S and C (0% HbA) on BOTH Alkaline pH 8.4 and Acid pH 6.2, plus a POSITIVE solubility screen.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-6, PT-5); Polansky Quick Review Cards p. 298–299 (Alkaline vs. Acid Citrate Agar Migration).",
    },
    {
      id: "hm4-q15",
      discipline: "hematology",
      moduleId: "hm-4",
      dacumDomain: "RC",
      dacumCode: "RC-5",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "In 2026 Canadian laboratories, automated Cation-Exchange HPLC and Capillary Zone Electrophoresis serve as primary quantitative hemoglobinopathy methods, backed by orthogonal confirmation.",
      stem: "In a 2026 Canadian reference hematology laboratory, an adult patient's frontline hemoglobinopathy quantification is performed on an automated Cation-Exchange HPLC analyzer, revealing: HbS = 68%, HbA = 21%, HbF = 5.5%, and HbA₂ = 5.5%, alongside MCV = 69 fL and microcytic target cells. Which genotype explains HbS > HbA with microcytosis and elevated HbA₂, and what confirmatory practice applies?",
      options: [
        "Simple Sickle Cell Trait (HbAS); no orthogonal confirmation is ever needed for variant HPLC peaks",
        "Compound Heterozygous HbS / β⁺-Thalassemia; confirm variant identity with a second orthogonal method (e.g., Capillary Electrophoresis, Acid Gel, or Molecular DNA) and refer per SOP",
        "Homozygous Sickle Cell Disease (HbSS); HbSS typically produces 20%–30% HbA on HPLC",
        "Alpha-Thalassemia Silent Carrier; elevated HbA₂ above 5% is pathognomonic for alpha-globin deletion",
      ],
      correctIndex: 1,
      analogyRationale:
        "Watch the HbS-to-HbA ratio like a senior Canadian technologist! In simple Sickle Cell Trait (HbAS), normal beta-chain output exceeds mutant beta-S output so HbA > HbS (~60% A / ~40% S) with normal MCV and normal HbA₂. When a patient inherits HbS on one chromosome and a β⁺-thalassemia mutation on the other (HbS/β⁺-thalassemia), reduced normal β-chain production FLIPS the ratio so HbS > HbA (68% vs. 21%), accompanied by microcytosis (MCV 69 fL) and elevated HbA₂ (5.5%)! Under 2026 Canadian standards, primary Cation-Exchange HPLC variant peaks are verified using a second orthogonal method (CE, acid gel, or molecular DNA) and referred for hematology reporting (RC-5).",
      distractorNotes: [
        "Simple HbAS trait always exhibits HbA > HbS (~55–60% A vs. ~35–40% S) with normocytic indices and normal HbA₂, and Canadian QA standards confirm HPLC variant peaks by a second orthogonal method.",
        "Untransfused homozygous HbSS produces ZERO percent HbA (80–95% HbS, ↑ HbF)—seeing 21% HbA rules out untransfused HbSS!",
        "Alpha-thalassemia produces normal or low HbA₂ (never elevated HbA₂ > 5%) and does not generate 68% HbS.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-6, PT-5, RC-5); 2026 Canadian Hemoglobinopathy HPLC & CE Laboratory Standards; Rodak's Hematology.",
    },
  ],
  sources: [
    "CAMLPR Hematology Field-of-Practice DACUM Competency Profile (Feb 2025): EI-1, EI-2, EI-3, EI-5, EI-6, PT-3–5, PT-9–10, RC-1, RC-3, RC-5, RC-7",
    "ML 7111 Clinical Hematology Topic Checklist (Macrocytic Anemias, Intravascular vs. Extravascular Hemolysis, Intrinsic Membrane/Enzyme Defects, Immune AIHA & Qualitative Hemoglobinopathies)",
    "Polansky Quick Review Cards for Medical Laboratory Science (p. 296 Asynchronous Erythropoiesis; p. 298–299 Alkaline pH 8.4 & Acid Citrate Agar pH 6.2 Electrophoresis)",
    "Rodak's Hematology: Clinical Principles and Applications; Elsevier MLS Review & Harr MLS Review (Converted to 2026 Canadian SI Units)",
    "2026 Canadian Clinical Hematology Standards: EMA-Binding Flow Cytometry (HS), FLAER + CD55/CD59 Flow Cytometry (PNH), Cation-Exchange HPLC / Capillary Electrophoresis (Hemoglobinopathies) & Anti-Intrinsic Factor + MMA Workflow",
  ],
};
