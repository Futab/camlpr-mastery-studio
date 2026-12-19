import type { StudyModule } from "@/types/portal";

export const HM5_MODULE: StudyModule = {
  id: "hm-5",
  code: "HM-5",
  discipline: "hematology",
  order: 5,
  title: "Benign Leukocyte Disorders, Morphologic Anomalies & Body Fluid Analysis",
  subtitle:
    "Granulocyte kinetics and left shift, toxic changes, Leukemoid Reaction vs. CML, infectious mononucleosis reactive lymphocytes, inherited WBC anomalies (Pelger-Huët, Chédiak-Higashi, May-Hegglin), and CSF/serous/synovial fluid cell counts & crystals.",
  status: "ready",
  releasePhase: 4,
  estimatedMinutes: 95,
  dacumDomains: ["SC", "PT", "EI"],
  dacumSummary:
    "Covers CAMLPR Hematology DACUM Specimen Collection (SC-1, SC-3, SC-4, SC-7, SC-8, SC-9: CSF 3-tube collection order, STAT <1-hour cell count triage, room-temperature Microbiology tube protection, synovial fluid anticoagulant rules, traumatic tap vs. xanthochromic SAH inspection), Preparation & Testing (PT-3, PT-4, PT-5, PT-7, PT-9, PT-10: manual Improved Neubauer hemocytometer counts in SI ×10⁶/L, cytospin preparation, Wright-Giemsa vs. compensated polarized light crystal microscopy, automated body-fluid channel limitations and saline/hyaluronidase synovial dilution), and Evaluation & Interpretation (EI-1, EI-2, EI-3, EI-4, EI-5, EI-6: granulocyte circulating vs. marginating kinetics, left shift and toxic changes vs. EDTA aging artifact, Leukemoid Reaction vs. CML with 2026 BCR::ABL1 confirmation, EBV reactive lymphocytes vs. blasts and heterophile kit limitations, benign inherited WBC anomalies vs. MDS Pseudo-Pelger-Huët with digital morphology verification, CSF meningitis SI profiles, and Light's criteria for serous effusions).",
  audioUrl: "/audio/hm-5.mp3",
  audioDurationSec: 1380,
  podcastChapters: [
    {
      index: 0,
      title: "Emergency Response Dispatch — Granulocyte Kinetics, Left Shift & Toxic Changes",
      startSec: 0,
      analogyId: "hm5-a1",
      treeId: "hm5-tree-1",
      summary:
        "Circulating vs. marginating 50/50 neutrophil pools, epinephrine/steroid demargination, regenerative vs. degenerative left shift, toxic granulation, Döhle bodies (rough ER RNA), vacuoles vs. EDTA aging, and benign quantitative shifts (including B. pertussis lymphocytosis).",
    },
    {
      index: 1,
      title: "Leukemoid Reaction vs. CML & Infectious Mononucleosis Reactive Lymphocytes",
      startSec: 260,
      analogyId: "hm5-a1",
      treeId: "hm5-tree-1",
      summary:
        "Extreme leukocytosis (>50 ×10⁹/L): benign Leukemoid Reaction (toxic changes, ↑↑ LAP, BCR::ABL1−) vs. CML (basophilia, myelocyte bulge, ↓↓ LAP, 2026 BCR::ABL1+ RT-PCR/FISH), plus Downey/Reactive CD8+ T lymphocytes vs. blasts and Monospot vs. CMV traps.",
    },
    {
      index: 2,
      title: "Factory Blueprint Quirks — Inherited Benign WBC Anomalies vs. MDS Dysplasia",
      startSec: 560,
      analogyId: "hm5-a2",
      summary:
        "Pelger-Huët bilobed pince-nez spectacles (never count as bands!) vs. acquired MDS Pseudo-Pelger-Huët, Chédiak-Higashi giant fused lysosomes + albinism, May-Hegglin MYH9 Döhle-like inclusions + giant platelets + thrombocytopenia, and Alder-Reilly dense mucopolysaccharide granules.",
    },
    {
      index: 3,
      title: "Three-Numbered-Vaults — CSF, Serous Effusions, Synovial Crystals & Neubauer SI Math",
      startSec: 860,
      analogyId: "hm5-a3",
      treeId: "hm5-tree-2",
      summary:
        "CSF Tubes 1–3 (Chem, Micro [no fridge!], Heme STAT <1h), Traumatic Tap vs. SAH xanthochromia, SI meningitis profiles, Serous Light's criteria, Synovial MSU (needle, yellow parallel) vs. CPPD (rhomboid, blue parallel) polarized crystals, and Neubauer ×10⁶/L math.",
    },
    {
      index: 4,
      title: "Canadian CAMLPR 5-Question Rapid-Fire Oral Drill",
      startSec: 1140,
      analogyId: "hm5-a3",
      summary:
        "Five rapid-fire CAMLPR bench drills with Dr. Maya and Sam covering Leukemoid vs. CML (2026 BCR::ABL1), EBV reactive lymphs vs. blasts, inherited WBC anomalies, CSF tubes/SAH/Neubauer math, and MSU/CPPD crystals with Light's criteria.",
    },
  ],
  podcastTranscript: [
    // === CHAPTER 0: Emergency Response Dispatch — Granulocyte Kinetics, Left Shift & Toxic Changes ===
    {
      id: "hm5-t1",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Welcome back to CAMLPR Mastery Studio! I am Dr. Maya, back at the hematology microscope with Sam for Module Five: Benign Leukocyte Disorders, Morphologic Anomalies, and Body Fluid Analysis. Today we unlock granulocyte dispatch kinetics, separate benign leukemoid surges from leukemia, identify classic inherited white cell quirks, and master Canadian SI body fluids and synovial crystals!",
    },
    {
      id: "hm5-t2",
      speaker: "Sam",
      chapterIndex: 0,
      text: "I love this module because every single topic shows up constantly at the Canadian core lab bench! Let us kick off with granulocyte kinetics, Dr. Maya. When a patient sprints up stairs or gets a sudden adrenaline rush and their neutrophil count doubles in ten minutes, where on earth did those extra neutrophils come from?",
    },
    {
      id: "hm5-t3",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Lock in our first vivid analogy: Emergency Response Dispatch! Inside bone marrow, the mitotic pool of myeloblasts, promyelocytes, and myelocytes makes new responders, while the post-mitotic storage garage of metamyelocytes, bands, and segmented neutrophils holds a huge reserve. In blood, neutrophils split fifty-fifty between the Circulating Pool mid-stream and the Marginating Pool parked along vessel walls!",
    },
    {
      id: "hm5-t4",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Aha! So during intense exercise, emotional stress, epinephrine release, or corticosteroid therapy, those fire trucks parked along the vessel curb simply pull into mid-stream traffic! That rapid shift neutrophilia, or pseudoneutrophilia, spikes the C B C white cell count without pulling immature cells from the marrow, so there is ZERO left shift and ZERO toxic change!",
    },
    {
      id: "hm5-t5",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Spot on! Now contrast demargination with a real bacterial emergency! When pneumonia or sepsis sounds the alarm, cytokines mobilize the marrow storage garage, releasing immature bands, metamyelocytes, and occasional myelocytes: a classic LEFT SHIFT! Watch the prognostic split: a regenerative left shift has high white cells showing strong marrow reserves, while a degenerative left shift shows normal or LOW white cells packed with immature bands, warning of marrow exhaustion!",
    },
    {
      id: "hm5-t6",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Regenerative means the firehouse is roaring at full strength, while degenerative means the station is running empty under overwhelming sepsis! Now when we slide that septic patient's blood smear under oil immersion, what are the THREE classic toxic cytoplasmic changes screaming acute bacterial infection?",
    },
    {
      id: "hm5-t7",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Picture exhausted firefighters sprinting out the door still clutching heavy gear! First: TOXIC GRANULATION, prominent coarse dark purple-black primary azurophilic granules retained when marrow rushes maturation. Second: DOHLE BODIES, small pale sky-blue oval patches near the cell rim made of aggregated rough endoplasmic reticulum ribosomal R N A! Third: CYTOPLASMIC VACUOLES, clear punched-out holes showing active bacterial phagocytosis and degranulation!",
    },
    {
      id: "hm5-t8",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Wait, Dr. Maya, I remember TWO huge pre-analytical artifact traps on toxic changes! First, an alkaline stain buffer above pH six point eight makes normal granules look darkly overstained like fake toxic granulation. Second, if a lavender E D T A tube sits at room temperature for more than two to four hours before smearing, neutrophils develop ARTIFACTUAL cytoplasmic vacuoles!",
    },
    {
      id: "hm5-t9",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Brilliant catch, Sam! That hits CAMLPR Evaluation and Interpretation competency two right on the bullseye: always verify specimen age and background red cell staining before calling true septic vacuoles or toxic granulation! Now let us quickly scan the other benign quantitative white cell elevations. What triggers Eosinophilia and Monocytosis?",
    },
    {
      id: "hm5-t10",
      speaker: "Sam",
      chapterIndex: 0,
      text: "For Eosinophilia, think allergic asthma, hay fever, eczema, drug hypersensitivity reactions, and invasive helminth worm parasites! For Monocytosis, think chronic infections like tuberculosis, subacute bacterial endocarditis, autoimmune inflammation, and early bone marrow recovery after chemotherapy. Now hit me with the TWO famous quantitative exam curveballs!",
    },
    {
      id: "hm5-t11",
      speaker: "Dr. Maya",
      chapterIndex: 0,
      text: "Curveball One: persistent BASOPHILIA is almost NEVER a simple benign infection; treat prominent basophilia as an immediate red flag for Chronic Myeloid Leukemia or another myeloproliferative neoplasm! Curveball Two: while viral infections normally drive lymphocytosis, BORDETELLA PERTUSSIS, whooping cough, is the famous BACTERIAL infection that produces marked mature LYMPHOCYTOSIS with cleaved nuclei instead of neutrophilia!",
    },
    {
      id: "hm5-t12",
      speaker: "Sam",
      chapterIndex: 0,
      text: "Bordetella pertussis causing marked bacterial lymphocytosis and basophilia flagging C M L are gold-standard exam traps! Now that we understand routine emergency dispatch, let us crank the white cell count above fifty times ten to the nine per liter for Chapter One: Leukemoid Reaction versus C M L!",
    },

    // === CHAPTER 1: Leukemoid Reaction vs. CML & Reactive Lymphocytes vs. Blasts ===
    {
      id: "hm5-t13",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Step up to the bench for Chapter One! A critically ill patient's C B C prints a white cell count of sixty-eight times ten to the nine per liter with immature granulocytes flagged. Could this be a benign LEUKEMOID REACTION mimicking leukemia, or true CHRONIC MYELOID LEUKEMIA? Sam, compare our Emergency Dispatch Fire-Alarm Surge against a Runaway Clonal Factory!",
    },
    {
      id: "hm5-t14",
      speaker: "Sam",
      chapterIndex: 1,
      text: "In a benign LEUKEMOID REACTION, severe bacterial sepsis or necrosis pushes white cells above fifty times ten to the nine per liter! You see an orderly neutrophilic left shift of segs, bands, and metamyelocytes LOADED with toxic granulation, pale-blue Dohle bodies, and vacuoles, ZERO basophilia, no massive spleen, and a sky-high legacy Leukocyte Alkaline Phosphatase score!",
    },
    {
      id: "hm5-t15",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Now flip the coin to CHRONIC MYELOID LEUKEMIA, or C M L! Driven by the clonal Philadelphia chromosome translocation nine twenty-two, C M L floods blood with the ENTIRE myeloid spectrum showing a signature MYELOCYTE BULGE, prominent absolute BASOPHILIA and eosinophilia, minimal or absent toxic changes, often elevated platelets and massive splenomegaly, and a legacy L A P score plunged near ZERO!",
    },
    {
      id: "hm5-t16",
      speaker: "Sam",
      chapterIndex: 1,
      text: "And here is our first major 2026 Canada Update! Legacy review cards drill manual L A P scoring, sky-high in Leukemoid Reaction and rock-bottom in C M L. While we still know that direction for exam theory, in 2026 Canadian laboratories the manual L A P stain is OBSOLETE, replaced completely by molecular R T P C R and F I S H for B C R A B L one!",
    },
    {
      id: "hm5-t17",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Exactly! Leukemoid Reaction is B C R A B L one NEGATIVE, while C M L is POSITIVE! Quick bonus: a LEUKOERYTHROBLASTIC reaction combines immature granulocytes, nucleated red cells, and teardrop cells, flagging marrow crowding or myelofibrosis. Now, Sam, let us examine benign lymphoid reactions in Epstein-Barr virus Infectious Mononucleosis!",
    },
    {
      id: "hm5-t18",
      speaker: "Sam",
      chapterIndex: 1,
      text: "A nineteen-year-old university student arrives with fever, sore throat, swollen neck nodes, and seventy percent lymphocytes packed with huge bizarre reactive Downey cells! Wait, Dr. Maya: since Epstein-Barr virus infects B lymphocytes through C D twenty-one receptors, are those giant reactive lymphocytes on the smear infected B cells?",
    },
    {
      id: "hm5-t19",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Classic exam trap dodged! Those giant Downey reactive lymphocytes are actually activated C D EIGHT POSITIVE CYTOTOXIC T LYMPHOCYTES mobilized to destroy the virus-infected B cells! Picture Downey Type Two cells like dancers in flowing skirts: abundant pale-to-deep sky-blue cytoplasm that INDENTS and SCALLOPS snugly around neighboring red blood cells with darker blue peripheral edging, and eccentric oval or indented nuclei with coarse, clumped mature chromatin!",
    },
    {
      id: "hm5-t20",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Scalloped ballerina skirts hugging neighboring red blood cells! Now give us the fail-safe bench rule so a nervous technologist NEVER confuses exuberant reactive lymphocytes for acute leukemia BLASTS at two in the morning!",
    },
    {
      id: "hm5-t21",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "Check three unbreakable features! First, diversity: reactive lymphocytes are PLEOMORPHIC and heterogeneous from cell to cell, whereas blasts are MONOMORPHIC cookie-cutter clones! Second, cytoplasm: reactive lymphs carry abundant hugging cytoplasm, whereas blasts show a high nuclear-to-cytoplasmic ratio with a scant rim! Third, chromatin: reactive lymphs hold CLUMPED, condensed mature chromatin, whereas blasts show FINE, LACY, OPEN immature chromatin with prominent nucleoli and accompanying anemia or thrombocytopenia!",
    },
    {
      id: "hm5-t22",
      speaker: "Sam",
      chapterIndex: 1,
      text: "Pleomorphic skirting cytoplasm plus clumped chromatin equals benign reactive; monomorphic scant cytoplasm plus fine lacy chromatin equals BLAST! Now let us audit the commercial Monospot heterophile antibody kit under CAMLPR Evaluation competency six: what are the major false-negative and differential traps?",
    },
    {
      id: "hm5-t23",
      speaker: "Dr. Maya",
      chapterIndex: 1,
      text: "The rapid Heterophile Monospot kit detects Paul-Bunnell I g M antibodies in Epstein-Barr mononucleosis. However, Cytomegalovirus, Toxoplasma, and acute H I V cause identical reactive lymphocytosis with a NEGATIVE Monospot! Young children under four and week-one patients also test false-negative, so reflex to E B V specific serology showing V C A I g M positive and E B N A I g G negative!",
    },
    {
      id: "hm5-t24",
      speaker: "Sam",
      chapterIndex: 1,
      text: "C M V is heterophile-negative and E B V is heterophile-positive, with specific V C A I g M confirming early or pediatric cases! Ready to inspect our four unforgettable inherited leukocyte blueprint quirks in Chapter Two?",
    },

    // === CHAPTER 2: Factory Blueprint Quirks — Inherited Benign WBC Anomalies ===
    {
      id: "hm5-t25",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Welcome to Chapter Two: Factory Blueprint Quirks! Sometimes every white cell on a healthy patient's smear looks wild, not because of sepsis or leukemia, but because their inherited genetic blueprint folds a nucleus or packs a granule differently! First up, the number-one tested inherited neutrophil quirk: PELGER-HUET ANOMALY!",
    },
    {
      id: "hm5-t26",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Pelger-Huet Anomaly is an autosomal dominant mutation in the lamin B receptor gene! Heterozygous neutrophils fail to segment beyond TWO symmetrical round lobes connected by a thin chromatin thread, looking just like vintage pince-nez eyeglasses, dumbbells, or peanuts! Their chromatin is COARSE, dense, and fully mature, their cytoplasmic granules are normal, and their bacterial killing function is completely NORMAL!",
    },
    {
      id: "hm5-t27",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Now nail the TWO critical Pelger-Huet exam traps! Trap One: NEVER miscount bilobed Pelger-Huet neutrophils as immature BANDS! Calling seventy percent bands on a healthy Pelger-Huet patient fabricates a fake left shift and triggers unnecessary antibiotics! Trap Two: how do we separate benign inherited Pelger-Huet from acquired PSEUDO-PELGER-HUET anomaly?",
    },
    {
      id: "hm5-t28",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Benign hereditary Pelger-Huet affects the vast majority of neutrophils uniformly with rich normal granules and normal blood counts! Acquired PSEUDO-PELGER-HUET occurs in Myelodysplastic Neoplasms, acute myeloid leukemia, or immunosuppressant drug toxicity like mycophenolate: it affects only a subset of neutrophils, often shows pale HYPOGRANULAR cytoplasm, and accompanies anemia, thrombocytopenia, or other dysplastic features!",
    },
    {
      id: "hm5-t29",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Tie that into our second 2026 Canada Update for CAMLPR Evaluation competency four! Modern Canadian digital morphology scanners pre-classify cells, yet subtle hypogranularity in Pseudo-Pelger-Huet can blur digitally, so technologists MUST inspect the glass slide whenever dysplasia or inherited anomalies flag! Now pivot to Blueprint Quirk Two, the ONE clinically severe disorder: CHEDIAK-HIGASHI SYNDROME!",
    },
    {
      id: "hm5-t30",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Chediak-Higashi Syndrome is an autosomal recessive L Y S T gene defect disrupting lysosomal trafficking! Instead of neat tiny granules, lysosomes fuse together into GIANT, bulky gray-blue to red-purple peroxidase-positive granules visible inside neutrophils, lymphocytes, monocytes, and eosinophils!",
    },
    {
      id: "hm5-t31",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Lock in the unmistakable Chediak-Higashi clinical triad! First: partial OCULOCUTANEOUS ALBINISM and silvery hair because melanosomes also fuse into giant clumps! Second: RECURRENT SEVERE PYOGENIC BACTERIAL INFECTIONS because neutrophils suffer crippled chemotaxis and impaired phagolysosomal killing! Third: a MILD BLEEDING TENDENCY caused by absent platelet dense granules, often progressing to a fatal hemophagocytic accelerated phase in childhood!",
    },
    {
      id: "hm5-t32",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Giant fused granules plus albinism plus recurrent infections plus bleeding equals Chediak-Higashi! Now bring on Blueprint Quirk Three: MAY-HEGGLIN ANOMALY! Students always mix up its inclusions with septic Dohle bodies, so how do we lock them apart forever?",
    },
    {
      id: "hm5-t33",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Memorize the autosomal dominant M Y H NINE triad for MAY-HEGGLIN ANOMALY: large, pale-blue spindle-shaped DOHLE-LIKE INCLUSIONS of non-muscle myosin protein rather than rough E R in granulocytes and monocytes, paired with GIANT PLATELETS and THROMBOCYTOPENIA! Unlike transient septic Dohle bodies, May-Hegglin inclusions persist permanently with zero infection and zero toxic granulation!",
    },
    {
      id: "hm5-t34",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Dohle-like myosin spindles plus giant platelets plus thrombocytopenia equals May-Hegglin! Now finish our inherited lineup with Blueprint Quirk Four: ALDER-REILLY ANOMALY! It packs neutrophils with dense dark purple-black granules that look just like brutal toxic granulation!",
    },
    {
      id: "hm5-t35",
      speaker: "Dr. Maya",
      chapterIndex: 2,
      text: "Seen in autosomal recessive mucopolysaccharidoses like Hurler and Hunter syndromes, ALDER-REILLY ANOMALY accumulates undigested mucopolysaccharide granules! Here is your foolproof bench tie-breaker: toxic granulation strikes ONLY neutrophils during acute inflammation, whereas Alder-Reilly dark purple granules pack LYMPHOCYTES AND MONOCYTES alongside neutrophils, persist permanently, and leave white cell function completely NORMAL! And as a quick bonus, JORDANS ANOMALY creates benign persistent lipid vacuoles in granulocytes without sepsis!",
    },
    {
      id: "hm5-t36",
      speaker: "Sam",
      chapterIndex: 2,
      text: "Four unforgettable blueprints locked down: Pelger-Huet bilobed spectacles, Chediak-Higashi giant lysosomes with albinism, May-Hegglin Dohle-like inclusions with giant platelets, and Alder-Reilly purple mucopolysaccharide granules in ALL white cell lineages! Now let us unlock our Three-Numbered-Vaults for Chapter Three: Body Fluid Analysis!",
    },

    // === CHAPTER 3: Three-Numbered-Vaults — Body Fluids, Crystals & Neubauer SI Math ===
    {
      id: "hm5-t37",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Step into Chapter Three with our Three-Numbered-Vaults analogy for Cerebrospinal Fluid, or C S F! Lumbar puncture fills three sterile numbered vaults in strict order: TUBE ONE goes to CHEMISTRY AND IMMUNOLOGY; TUBE TWO goes to MICROBIOLOGY as the cleanest mid-stream tube free of initial skin plug; and TUBE THREE goes to HEMATOLOGY for cell count and differential with the least traumatic blood!",
    },
    {
      id: "hm5-t38",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Tube One Chemistry, Tube Two Microbiology, Tube Three Hematology! And lock in TWO lifesaving pre-analytical C S F rules! Rule One: process C S F STAT within ONE HOUR because white cells, especially fragile neutrophils, lyse rapidly, losing up to forty percent within one to two hours! Rule Two: NEVER refrigerate Tube Two Microbiology because cold kills fastidious Neisseria meningitidis and Haemophilus influenzae!",
    },
    {
      id: "hm5-t39",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Now solve bloody C S F: TRAUMATIC TAP versus SUBARACHNOID HEMORRHAGE! In a Traumatic Tap, blood CLEARS from Tube One to Tube Three, spun supernatant is CRYSTAL CLEAR, and a small clot may form. In SUBARACHNOID HEMORRHAGE, all three tubes stay UNIFORMLY BLOODY, supernatant glows yellow with XANTHOCHROMIA, NO clots form, and cytospin reveals macrophages with ERYTHROPHAGOCYTOSIS and hemosiderin!",
    },
    {
      id: "hm5-t40",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Uniform blood plus yellow xanthochromia plus erythrophagocytosis proves Subarachnoid Hemorrhage! Lock in Canadian SI normal adult C S F values: crystal clear, zero to five times ten to the six white cells per liter mostly lymphocytes, zero red cells, glucose two point two to three point nine millimoles per liter, about sixty to seventy percent of paired serum, and protein zero point fifteen to zero point forty-five grams per liter!",
    },
    {
      id: "hm5-t41",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Now run the Meningitis Matrix! BACTERIAL MENINGITIS: turbid, sky-high NEUTROPHILS, VERY LOW glucose below forty percent of serum, and markedly high protein and lactate! VIRAL MENINGITIS: clear or hazy, moderate LYMPHOCYTES, NORMAL glucose, normal or mildly raised protein! TUBERCULOUS AND FUNGAL CRYPTOCOCCUS MENINGITIS: lymphocytes and monocytes, LOW glucose, and VERY HIGH protein, sometimes forming a web-like pellicle clot in T B!",
    },
    {
      id: "hm5-t42",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Bacterial equals neutrophils plus low glucose; Viral equals lymphocytes plus normal glucose; Fungal and T B equal lymphocytes and monocytes plus low glucose and high protein! Next vault: Serous Fluids from the pleural, pericardial, and peritoneal cavities! How does Light's Criteria separate a benign Transudate from an inflammatory or malignant Exudate?",
    },
    {
      id: "hm5-t43",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Transudates reflect systemic pressure shifts like heart failure, cirrhosis, or nephrotic syndrome; Exudates reflect local damage like infection or malignancy! Under LIGHT'S CRITERIA, ANY ONE finding confirms an EXUDATE: fluid-to-serum Protein ratio ABOVE zero point five, L D H ratio ABOVE zero point six, or fluid L D H GREATER than two-thirds of serum upper limit! Also spot benign fried-egg mesothelial cells on cytospin!",
    },
    {
      id: "hm5-t44",
      speaker: "Sam",
      chapterIndex: 3,
      text: "Protein ratio above zero point five, L D H ratio above zero point six, or fluid L D H above two-thirds of serum upper limit equals Exudate! Now roll into our final fluid vault: SYNOVIAL JOINT FLUID! Before we shine polarized light on crystals, warn us about the TWO nasty pre-analytical synovial fluid traps!",
    },
    {
      id: "hm5-t45",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Trap One: collect crystal synovial fluid in SODIUM HEPARIN or a plain sterile tube; NEVER powdered E D T A or oxalate because powdered anticoagulants create fake crystal artifacts! Trap Two: NEVER dilute synovial fluid with ACETIC ACID because acetic acid precipitates hyaluronic acid into a solid mucin clot! Use normal SALINE or hyaluronidase instead!",
    },
    {
      id: "hm5-t46",
      speaker: "Sam",
      chapterIndex: 3,
      text: "No powdered anticoagulant and NO acetic acid on synovial fluid! Under Compensated Polarized Light with a Red Compensator: MONOSODIUM URATE, or M S U in GOUT, forms sharp NEEDLE-SHAPED crystals that are STRONGLY NEGATIVELY birefringent, glowing YELLOW when PARALLEL to the slow axis and blue perpendicular! C P P D in PSEUDOGOUT forms stubby RHOMBOID crystals that are WEAKLY POSITIVELY birefringent, glowing BLUE when PARALLEL and yellow perpendicular!",
    },
    {
      id: "hm5-t47",
      speaker: "Dr. Maya",
      chapterIndex: 3,
      text: "Remember: Yell-OW Negative Needle for M S U Gout, and Positive Blue Parallel rhomboids for C P P D Pseudogout! Now master Improved Neubauer SI Math! Each large square holds zero point one microliter, so cells times ten to the six per liter equals Count times Dilution, divided by Squares times zero point one! Counting thirty-six white cells across nine squares undiluted gives thirty-six over zero point nine, equaling FORTY times ten to the six per liter!",
    },
    {
      id: "hm5-t48",
      speaker: "Sam",
      chapterIndex: 3,
      text: "And our third 2026 Canada Update: modern Canadian hematology analyzers use validated Body Fluid channels reporting in Canadian SI times ten to the six per liter and flagging high-fluorescence cells! Strict reflex rules still require manual Neubauer counts when C S F falls below the analyzer limit of quantification or fluids are bloody, viscous, or flagged, paired with Cytospin Wright-Giemsa differentials!",
    },

    // === CHAPTER 4: 5-Question Canadian CAMLPR Rapid-Fire Oral Drill ===
    {
      id: "hm5-t49",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Phenomenal work through Chapters Zero to Three! Now lock everything into exam reflex memory with Chapter Four: our five-question Canadian CAMLPR Rapid-Fire Oral Drill! Question One: a patient has a white cell count of seventy-two times ten to the nine per liter with prominent basophilia, a myelocyte bulge, massive splenomegaly, and zero toxic changes. Distinguish this from a Leukemoid Reaction, give the legacy L A P contrast, and name the 2026 Canadian confirmatory test!",
    },
    {
      id: "hm5-t50",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Basophilia, myelocyte bulge, splenomegaly, and absent toxic changes point straight to CHRONIC MYELOID LEUKEMIA, whereas a Leukemoid Reaction shows toxic granulation, Dohle bodies, vacuoles, and NO basophilia! Legacy L A P is LOW in C M L and HIGH in Leukemoid Reaction, and in 2026 Canada molecular R T P C R or F I S H for B C R A B L one confirms C M L!",
    },
    {
      id: "hm5-t51",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "One for one! Question Two: a nineteen-year-old with fever and sore throat has abundant large pleomorphic lymphocytes whose sky-blue cytoplasm scallops snugly around adjacent red blood cells with clumped mature chromatin. Which immune cell lineage are these Downey cells, why are they NOT acute leukemia blasts, and what virus causes an identical smear with a NEGATIVE Monospot?",
    },
    {
      id: "hm5-t52",
      speaker: "Sam",
      chapterIndex: 4,
      text: "They are activated C D eight positive cytotoxic T lymphocytes fighting Epstein-Barr virus infected B cells! They are NOT blasts because reactive lymphocytes are pleomorphic with abundant red-cell-hugging cytoplasm and condensed clumped chromatin, unlike monomorphic scant-cytoplasm blasts with fine lacy chromatin! And Cytomegalovirus, or C M V, produces an identical smear with a NEGATIVE heterophile Monospot test!",
    },
    {
      id: "hm5-t53",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Two for two! Question Three: rapid-fire match three inherited white cell blueprint quirks! First: bilobed pince-nez neutrophils with mature coarse chromatin that must NEVER be counted as immature bands! Second: giant fused peroxidase-positive lysosomal granules with albinism and recurrent pyogenic infections! Third: large pale-blue myosin Dohle-like inclusions paired with giant platelets and thrombocytopenia!",
    },
    {
      id: "hm5-t54",
      speaker: "Sam",
      chapterIndex: 4,
      text: "First is autosomal dominant PELGER-HUET ANOMALY, distinct from hypogranular acquired Pseudo-Pelger-Huet in M D S! Second is autosomal recessive CHEDIAK-HIGASHI SYNDROME! Third is autosomal dominant MAY-HEGGLIN ANOMALY! Plus bonus fourth: ALDER-REILLY ANOMALY packs dense purple mucopolysaccharide granules into lymphocytes and monocytes as well as neutrophils!",
    },
    {
      id: "hm5-t55",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Three for three! Question Four: three bloody numbered C S F tubes arrive STAT. Which tube goes to Hematology, which tube must NEVER be refrigerated, what supernatant and cytospin findings prove Subarachnoid Hemorrhage over a Traumatic Tap, and what is the Canadian SI white cell count if you count forty-five white cells across nine large Neubauer squares undiluted?",
    },
    {
      id: "hm5-t56",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Tube THREE goes to Hematology STAT within one hour, and NEVER refrigerate Tube TWO Microbiology! Uniform blood across Tubes One through Three plus yellow XANTHOCHROMIA supernatant and macrophage erythrophagocytosis proves Subarachnoid Hemorrhage rather than a clearing Traumatic Tap! And Neubauer math: forty-five times dilution one, divided by nine times zero point one, equals forty-five over zero point nine, giving FIFTY times ten to the six per liter!",
    },
    {
      id: "hm5-t57",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Four for four! Final sprint, Question Five: a swollen knee joint yields synovial fluid with intracellular needle-shaped crystals glowing bright YELLOW when PARALLEL to the slow axis under compensated polarized light! Identify the crystal, its birefringence, and the clinical disorder; contrast it with Pseudogout; name the diluent forbidden on synovial fluid; and list all three Light's Criteria cutoffs for a pleural exudate!",
    },
    {
      id: "hm5-t58",
      speaker: "Sam",
      chapterIndex: 4,
      text: "Needle-shaped yellow-parallel crystals are MONOSODIUM URATE, STRONGLY NEGATIVELY birefringent in GOUT, versus stubby rhomboid WEAKLY POSITIVELY birefringent BLUE-parallel C P P D in Pseudogout! NEVER add acetic acid to synovial fluid! And ANY ONE Light's Criterion proves a pleural exudate: protein ratio above zero point five, L D H ratio above zero point six, or fluid L D H above two-thirds of serum upper limit!",
    },
    {
      id: "hm5-t59",
      speaker: "Dr. Maya",
      chapterIndex: 4,
      text: "Five out of five, Sam! Listeners, carry these three vivid visual anchors into your CAMLPR exam: Emergency Response Dispatch for granulocyte pools, toxic sepsis changes, Leukemoid versus C M L, and skirting reactive lymphocytes; Factory Blueprint Quirks for Pelger-Huet, Chediak-Higashi, May-Hegglin, and Alder-Reilly; and Three-Numbered-Vaults for C S F, Light's criteria, Neubauer Canadian SI math, and polarized synovial crystals!",
    },
    {
      id: "hm5-t60",
      speaker: "Sam",
      chapterIndex: 4,
      text: "What a high-yield Hematology bench session, Dr. Maya! Open the two interactive decision trees right below, lock down the eight Canadian SI cheat-sheet cards, and test yourself on all fifteen CAMLPR practice questions before moving on to Module Six: Hematologic Malignancies and WHO 2022 Leukemias!",
    },
  ],
  analogies: [
    {
      id: "hm5-a1",
      title: "Emergency Response Dispatch: Left Shift, Leukemoid vs. CML & Reactive Lymphocytes",
      metaphorTitle: "50/50 Parked vs. Rolling Fire Trucks, Fire-Alarm Surge vs. Runaway Factory & Ballerina-Skirt T-Cells",
      everydayParallel:
        "Picture your bloodstream as a city emergency dispatch network! Half of mature neutrophils cruise mid-stream (Circulating Pool) while half park lightly along the curb (Marginating Pool)—so adrenaline, exercise, or steroids instantly double the WBC count just by pulling parked trucks into traffic (ZERO left shift, ZERO toxic changes!). During real bacterial sepsis, the marrow firehouse dumps immature bands/metamyelocytes (Left Shift) clutching heavy gear: dark purple Toxic Granulation, pale-blue Döhle Body RNA patches, and active phagocytic Vacuoles! Extreme sepsis (>50 ×10⁹/L) is a benign Fire-Alarm Leukemoid Surge (toxic changes, NO basophils), whereas CML is a Runaway Clonal Factory pumping every myeloid stage plus a myelocyte bulge and BASOPHILIA! Meanwhile, in EBV Infectious Mononucleosis, activated CD8+ T-cells dress like pleomorphic dancers whose sky-blue cytoplasm scallops like a skirt hugging neighboring RBCs—never monotonous fine-chromatin blasts!",
      labReality:
        "Neutrophil kinetics: marrow mitotic pool (myeloblast/promyelocyte/myelocyte) + large post-mitotic reserve (meta/band/seg) → blood 50% CGP / 50% MGP (t½ 6–10 h). Shift/pseudoneutrophilia (exercise, epinephrine, corticosteroids) lacks left shift & toxic changes. Acute bacterial sepsis triggers regenerative left shift (or ominous degenerative left shift: low/normal WBC + high % bands), Toxic Granulation (coarse dark primary azurophilic granules), Döhle Bodies (pale-blue oval rough ER ribosomal RNA patches), and Cytoplasmic Vacuoles (phagocytosis/degranulation—rule out >2–4 h EDTA aging artifact!). Quantitative curveballs: Bordetella pertussis causes marked BACTERIAL lymphocytosis; persistent basophilia flags CML/MPN. Leukemoid Reaction (WBC >50 ×10⁹/L, toxic changes+, NO basophilia, ↑↑ legacy LAP, BCR::ABL1−) vs. CML (myelocyte bulge, BASOPHILIA/eosinophilia, splenomegaly, minimal toxic changes, ↓↓ legacy LAP, t(9;22) BCR::ABL1+). EBV IM: Downey/Reactive Lymphocytes (activated CD8+ cytotoxic T cells) are pleomorphic with abundant blue RBC-hugging cytoplasm & clumped chromatin (Monospot/Heterophile+, whereas CMV/Toxoplasma/early HIV are Heterophile−; confirm pediatric/early EBV with VCA-IgM+/EBNA−) vs. Blasts (monomorphic, high N:C ratio, fine lacy chromatin, nucleoli).",
      svgType: "wbc-reactive-fluids",
      keyTakeaways: [
        "Demargination (stress/exercise/steroids) shifts the 50% Marginating Pool into circulation → rapid ↑ WBC with ZERO left shift and ZERO toxic changes!",
        "Sepsis Triad: Toxic Granulation (primary granules) + Döhle Bodies (pale-blue rough ER RNA) + Cytoplasmic Vacuoles (verify fresh EDTA <2–4h to exclude aging artifact!).",
        "Leukemoid Reaction (WBC >50 ×10⁹/L, toxic changes, NO basophils, ↑↑ LAP, BCR::ABL1−) vs. CML (myelocyte bulge, BASOPHILIA, splenomegaly, ↓↓ LAP, BCR::ABL1+).",
        "EBV Reactive Lymphs (CD8+ T cells) = Pleomorphic, sky-blue skirting cytoplasm hugging RBCs, clumped chromatin (Monospot+; CMV is Monospot−!) — NOT monotonous fine-chromatin blasts!",
      ],
      canadaUpdate2026: {
        title: "2026 Canada Update: Molecular BCR::ABL1 (RT-PCR / FISH) Replaces Legacy Manual LAP Score",
        legacyNote:
          "Older 2012–2015 hematology review books teach the manual cytochemical Leukocyte Alkaline Phosphatase (LAP) 100-cell visual score (↑↑ >100 in Leukemoid Reaction vs. ↓↓ <15 in CML) as the primary tie-breaker.",
        modernRule:
          "In 2026 Canadian laboratories, manual LAP cytochemical scoring is obsolete and has been completely replaced by rapid molecular RT-PCR and FISH testing for t(9;22) BCR::ABL1 (negative in Leukemoid Reaction, positive in CML), paired with peripheral smear morphology and CBC review—though understanding the legacy LAP direction remains useful for exam theory!",
      },
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-2, EI-3, EI-6); ML 7111 Non-Malignant Qualitative & Quantitative Leukocyte Disorders; Rodak's Hematology & Polansky Quick Review Cards (2026 Canadian Standards).",
    },
    {
      id: "hm5-a2",
      title: "Factory Blueprint Quirks: Inherited Benign WBC Anomalies vs. MDS Dysplasia",
      metaphorTitle: "Pince-Nez Spectacles, Giant Fused Suitcases, Myosin Spindles + Giant Platelets & Purple-Packed All-Lineage Granules",
      everydayParallel:
        "Think of inherited WBC anomalies as quirky factory blueprints stamped into the cells from birth! (1) Pelger-Huët prints neutrophils with bilobed 'pince-nez' eyeglasses—mature, tough, and fully functional, so NEVER miscount them as rookie bands! (2) Chédiak-Higashi has broken conveyor belts that fuse tiny lysosomal toolkits into GIANT bulky suitcases across all WBCs (causing albinism, recurrent infections, and mild bleeding!). (3) May-Hegglin drops sharp pale-blue myosin spindles (fake Döhle bodies!) into white cells RIGHT NEXT TO GIANT PLATELETS and thrombocytopenia! (4) Alder-Reilly overstuffs dense dark purple mucopolysaccharide boxes into neutrophils, lymphocytes, AND monocytes alike—whereas toxic granulation only loads neutrophils!",
      labReality:
        "Pelger-Huët Anomaly (AD, LBR gene): bilobed pince-nez/dumbbell neutrophils (or round unsegmented spheres in rare homozygotes) with COARSE, DENSELY CLUMPED mature chromatin, normal granulation, and normal function—TRAP: do NOT report as immature bands (false left shift!); differentiate from acquired Pseudo-Pelger-Huët (MDS, AML, mycophenolate/chemo), which affects a subset of neutrophils, often exhibits hypogranular cytoplasm, and accompanies cytopenias/dysplasia. Chédiak-Higashi Syndrome (AR, LYST gene): GIANT fused gray-blue/red-purple peroxidase-positive lysosomal granules in neutrophils, lymphocytes, monocytes, and eosinophils → triad of oculocutaneous albinism, recurrent severe pyogenic infections (defective chemotaxis/killing), and mild bleeding (absent platelet dense granules; fatal HLH accelerated phase). May-Hegglin Anomaly (AD, MYH9 gene): large spindle-shaped pale-blue Döhle-like inclusions (non-muscle myosin IIA aggregates, NOT rough ER) + GIANT PLATELETS + variable THROMBOCYTOPENIA (persistent without infection/toxic granulation!). Alder-Reilly Anomaly (AR, mucopolysaccharidoses e.g., Hurler/Hunter): dense dark purple-black azurophilic granules in neutrophils, lymphocytes, AND monocytes with normal WBC function (unlike neutrophil-only toxic granulation). Jordans Anomaly: persistent benign cytoplasmic lipid vacuoles in granulocytes/monocytes.",
      svgType: "smear-stains",
      keyTakeaways: [
        "Pelger-Huët (AD): Bilobed 'pince-nez' spectacles + coarse mature chromatin + normal function → NEVER count as bands! Contrast acquired hypogranular Pseudo-Pelger-Huët in MDS!",
        "Chédiak-Higashi (AR, LYST): GIANT fused lysosomal granules in all WBCs + Oculocutaneous Albinism + Recurrent Pyogenic Infections + Mild Bleeding (absent PLT dense granules)!",
        "May-Hegglin (AD, MYH9): Classic Triad = Persistent spindle-shaped Döhle-like myosin inclusions + GIANT PLATELETS + Thrombocytopenia (no sepsis, no toxic granulation)!",
        "Alder-Reilly (AR, MPS): Heavy dark purple granules in NEUTROPHILS, LYMPHOCYTES & MONOCYTES (normal function) — distinguishes it immediately from neutrophil-only Toxic Granulation!",
      ],
      canadaUpdate2026: {
        title: "2026 Canada Update: Digital Morphology Verification (DACUM EI-4) & MDS Pseudo-Pelger-Huët Reflex",
        legacyNote:
          "Older bench routines relied exclusively on manual 100-cell light microscopy without digital cell-imaging pre-classification or automated dysplasia reflex criteria.",
        modernRule:
          "Under 2026 Canadian laboratory workflow (CAMLPR DACUM EI-4), automated digital morphology platforms (e.g., CellaVision) pre-classify WBCs and flag anomalies, but technologists MUST verify scan quality and review the physical glass slide monolayer/feather edge whenever subtle hypogranular Pseudo-Pelger-Huët neutrophils (MDS), faint May-Hegglin/Döhle inclusions, or giant platelets are suspected—referring dysplastic cytopenias promptly to a hematopathologist!",
      },
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3, EI-4, PT-10); ML 7111 Qualitative Non-Malignant Leukocyte Disorders; Polansky Quick Review Cards & Elsevier MLS Review.",
    },
    {
      id: "hm5-a3",
      title: "Three-Numbered-Vaults: CSF Tubes, Light's Criteria, Polarized Crystals & Neubauer SI Math",
      metaphorTitle: "Vault 1 Chem · Vault 2 Sterile Micro · Vault 3 Clean Heme + 'Yell-OW Negative Needle' vs. 'Positive Blue Rhomboid'",
      everydayParallel:
        "Picture a lumbar puncture unlocking Three Numbered Vaults in strict order: Vault 1 holds Chemistry/Immunology; Vault 2 holds the cleanest mid-stream fluid for Microbiology (NEVER chill it—fragile meningitis bacteria freeze to death!); Vault 3 holds the cleanest post-puncture fluid for Hematology cell counts (run STAT within 1 hour before WBCs disintegrate!). If blood clears from Vault 1 → 3 with a clear supernatant, the needle merely nicked a vein (Traumatic Tap); if all 3 vaults stay uniformly bloody with a yellow Xanthochromia supernatant, blood leaked inside the brain hours ago (Subarachnoid Hemorrhage!). Over at the joint fluid bench, polarized light with a red compensator turns Gout MSU needles 'Yell-OW!' (Yellow when Parallel = strongly NEGATIVE) while Pseudogout CPPD rhomboid blocks glow 'Positive Blue Parallel'!",
      labReality:
        "CSF Tube Order: Tube 1 Chemistry/Immunology · Tube 2 Microbiology (room temp/35°C, NEVER refrigerate—kills N. meningitidis/H. influenzae!) · Tube 3 Hematology (STAT <1 h to prevent ~40% WBC lysis!). Traumatic Tap (clears 1→3, clear supernatant, ± clot) vs. SAH (uniformly bloody 1–3, yellow/pink XANTHOCHROMIA supernatant, no clot, erythrophagocytosis/siderophages on cytospin). Normal Adult CSF (Canadian SI): 0–5 ×10⁶/L WBC (lymphs/monos), 0 RBC, Glucose 2.2–3.9 mmol/L (60–70% serum), Protein 0.15–0.45 g/L. Meningitis SI: Bacterial (↑↑↑ PMNs, ↓↓ Gluc <40% serum, ↑↑ Prot) · Viral (↑ Lymphs, NORMAL Gluc, normal/mild ↑ Prot) · TB/Fungal (↑ Lymph/Mono, ↓ Gluc, ↑↑ Prot, TB pellicle). Serous Fluid Light's Criteria (ANY ONE = Exudate): Fluid:Serum Protein >0.5, Fluid:Serum LDH >0.6, or Fluid LDH >2/3 serum ULN. Synovial Fluid: Sodium Heparin/plain for crystals (NO powdered EDTA/oxalate → crystal artifacts!); NEVER use acetic acid diluent (precipitates hyaluronic acid mucin clot → use saline/hyaluronidase!). Compensated Polarized Light: MSU (Gout) = needle-shaped, STRONGLY NEGATIVELY birefringent (YELLOW parallel / BLUE perpendicular); CPPD (Pseudogout) = rhomboid, WEAKLY POSITIVELY birefringent (BLUE parallel / YELLOW perpendicular). Improved Neubauer SI Formula: Cells (×10⁶/L) = Count × Dilution / (Large Squares × 0.1).",
      svgType: "wbc-reactive-fluids",
      keyTakeaways: [
        "CSF Vaults: Tube 1 = Chemistry/Immuno · Tube 2 = Microbiology (NO fridge!) · Tube 3 = Hematology Cell Count (STAT < 1 hour before WBCs lyse!).",
        "Traumatic Tap (clears 1→3, clear supernatant, ± clot) vs. SAH (uniformly bloody 1–3, yellow XANTHOCHROMIA supernatant, erythrophagocytosis on cytospin!).",
        "Light's Criteria for Pleural Exudate (ANY 1): Protein ratio > 0.5 · LDH ratio > 0.6 · Fluid LDH > 2/3 serum ULN! Neubauer SI Math: Count × Dilution / (Squares × 0.1) = ×10⁶/L!",
        "Synovial Polarized Crystals: MSU (Gout) = Needle, STRONGLY NEGATIVE, YELLOW parallel | CPPD (Pseudogout) = Rhomboid, WEAKLY POSITIVE, BLUE parallel! (NEVER add acetic acid to synovial fluid!)",
      ],
      canadaUpdate2026: {
        title: "2026 Canada Update: Automated Body-Fluid Channels + Manual Hemocytometer/Cytospin Reflex & SI ×10⁶/L",
        legacyNote:
          "Older textbooks present manual Neubauer chamber counting as the sole routine method for all body fluids and frequently report counts in US conventional units (/µL or /mm³).",
        modernRule:
          "In 2026 Canadian hematology laboratories, validated automated Body Fluid (BF) analyzer channels (e.g., Sysmex XN-BF / DxH BF) handle routine serous, synovial, and elevated CSF counts reported strictly in Canadian SI (×10⁶/L), while mandatory reflex rules require manual Improved Neubauer hemocytometer counts whenever CSF counts fall below the analyzer's limit of quantification (typically <5–10 ×10⁶/L) or samples are bloody, viscous, clotted, or flagged for high-fluorescence cells (HF-BF)—paired with Cytospin Wright-Giemsa differentials!",
      },
      sourceCitation:
        "CAMLPR Hematology DACUM (SC-1, SC-4, SC-7, SC-8, PT-4, PT-7, PT-9, EI-3); ML 7111 Body Fluid Analysis (CSF, Serous, Synovial); Rodak's Hematology & 2026 Canadian SI Standards.",
    },
  ],
  decisionTrees: [
    {
      id: "hm5-tree-1",
      title: "Extreme Leukocytosis (WBC 68 ×10⁹/L): Leukemoid Reaction vs. CML & Reactive Lymph vs. Blast Tree",
      subtitle:
        "Triage severe leukocytosis and atypical mononuclear flags—separating benign Leukemoid Reactions from CML (2026 BCR::ABL1) and EBV Reactive Lymphocytes from Blasts.",
      dacumCodes: ["EI-1", "EI-2", "EI-3", "EI-6", "PT-10"],
      startNodeId: "w1",
      nodes: {
        w1: {
          id: "w1",
          prompt:
            "A hospital CBC flags WBC = 68.4 ×10⁹/L, Hb = 118 g/L, PLT = 390 ×10⁹/L with instrument flags: 'Immature Granulocytes / Atypical Lymphs / Blasts?'. What is your FIRST bench action?",
          analogyHint:
            "Never call leukemia from a raw WBC number alone—both benign Emergency Dispatch surges and runaway clonal factories exceed 50 ×10⁹/L!",
          options: [
            {
              label:
                "Perform a manual 100× oil peripheral blood smear differential (assessing lineage, chromatin maturity, toxic changes, basophils, and blast %) and review patient history/specimen age",
              nextId: "w2",
              isBestPractice: true,
              feedback:
                "Textbook CAMLPR EI-1 & EI-3 triage! Morphologic inspection immediately separates myeloid vs. lymphoid reactions and benign vs. neoplastic features.",
            },
            {
              label:
                "Auto-verify the automated differential immediately and call the ward to report Acute Leukemia because WBC exceeds 50 ×10⁹/L",
              nextId: "w_trap",
              isBestPractice: false,
              feedback:
                "CRITICAL TRAP! Never auto-verify flagged smears or report leukemia without microscopic verification—benign Leukemoid Reactions and severe viral/pertussis lymphocytosis routinely exceed 50 ×10⁹/L!",
            },
          ],
        },
        w_trap: {
          id: "w_trap",
          prompt:
            "BENCH SAFETY TRAP CAUGHT: Releasing an unverified flagged extreme WBC as leukemia can trigger catastrophic misdiagnosis! Let us review the fresh Wright-Giemsa peripheral smear under 100× oil first.",
          analogyHint:
            "Check whether the surge is myeloid (neutrophilic) or lymphoid, and look closely at chromatin texture, toxic changes, and basophils.",
          options: [
            {
              label: "Inspect the peripheral blood smear monolayer under 100× oil",
              nextId: "w2",
              isBestPractice: true,
              feedback:
                "Great recovery! Let us classify the dominant white cell population cleanly.",
            },
          ],
        },
        w2: {
          id: "w2",
          prompt:
            "You examine the fresh Wright-Giemsa monolayer under 100× oil (normal RBC staining, smear made within 1 hour of EDTA collection). Which dominant leukocyte lineage drives this leukocytosis?",
          analogyHint:
            "Split the Emergency Dispatch immediately into Myeloid/Granulocytic surge vs. Lymphoid/Mononuclear surge!",
          options: [
            {
              label:
                "Predominantly Myeloid / Granulocytic series (segmented neutrophils, bands, metamyelocytes, ± myelocytes and basophils)",
              nextId: "w3",
              isBestPractice: true,
              feedback:
                "Myeloid leukocytosis confirmed! Now separate a benign Fire-Alarm Leukemoid Reaction from clonal CML.",
            },
            {
              label:
                "Predominantly Lymphoid / Mononuclear cells (large atypical lymphocytes or uniform immature blast-like cells)",
              nextId: "w4",
              isBestPractice: true,
              feedback:
                "Lymphoid/mononuclear predominance! Now separate benign EBV Reactive Lymphocytes from Acute Leukemia Blasts.",
            },
          ],
        },
        w3: {
          id: "w3",
          prompt:
            "Extreme myeloid leukocytosis (WBC 68.4 ×10⁹/L) is confirmed. You inspect neutrophil cytoplasm, basophil/eosinophil counts, maturation profile, and clinical notes. Which pattern appears?",
          analogyHint:
            "Leukemoid Reaction = toxic sepsis changes + NO basophilia; CML = myelocyte bulge + BASOPHILIA + massive spleen + minimal toxic changes!",
          options: [
            {
              label:
                "Orderly neutrophilic left shift (segs, bands, metas), marked Toxic Granulation, pale-blue Döhle bodies, cytoplasmic vacuoles, ZERO basophilia, and acute bacterial pneumonia/sepsis",
              nextId: "w5",
              isBestPractice: true,
              feedback:
                "Classic Benign Leukemoid Reaction! Toxic sepsis signs + absent basophilia point away from CML.",
            },
            {
              label:
                "Full myeloid spectrum with a prominent 'myelocyte bulge', absolute BASOPHILIA (6%) & eosinophilia (5%), minimal toxic changes, elevated platelets, and massive splenomegaly",
              nextId: "w6",
              isBestPractice: true,
              feedback:
                "Classic Chronic Myeloid Leukemia (CML) signature! Route immediately for hematopathologist review and 2026 BCR::ABL1 molecular confirmation.",
            },
          ],
        },
        w4: {
          id: "w4",
          prompt:
            "Lymphoid/mononuclear predominance is present. You evaluate cell-to-cell uniformity, nuclear-to-cytoplasmic (N:C) ratio, cytoplasmic skirting, and chromatin condensation. Which profile do you see?",
          analogyHint:
            "Reactive Lymphs = pleomorphic ballerina-skirt cytoplasm hugging RBCs + clumped chromatin; Blasts = monomorphic cookie-cutter + scant cytoplasm + fine lacy chromatin!",
          options: [
            {
              label:
                "Heterogeneous/pleomorphic large lymphocytes with abundant sky-blue cytoplasm scalloping/hugging adjacent RBCs and condensed CLUMPED mature chromatin (febrile 19-year-old with pharyngitis)",
              nextId: "w7",
              isBestPractice: true,
              feedback:
                "Textbook Downey / Reactive Lymphocytosis (benign activated CD8+ T cells)! Correlate with Heterophile / EBV serology.",
            },
            {
              label:
                "Monomorphic/uniform cells with HIGH N:C ratio (scant cytoplasm), FINE, LACY, OPEN immature chromatin, prominent nucleoli, plus anemia and thrombocytopenia",
              nextId: "w8",
              isBestPractice: true,
              feedback:
                "CRITICAL BLAST ALERT! Monomorphic fine-chromatin cells with cytopenias require immediate hematopathologist referral and flow cytometry!",
            },
          ],
        },
        w5: {
          id: "w5",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Benign Leukemoid Reaction Confirmed — Acute Bacterial Sepsis Surge (BCR::ABL1 Negative)",
          outcomeAction:
            "Report WBC 68.4 ×10⁹/L with manual differential, left shift (bands/metamyelocytes), and graded toxic granulation, Döhle bodies (rough ER RNA), and cytoplasmic vacuoles (verified on fresh EDTA <2 h). Note absence of basophilia and myelocyte bulge. If clinical suspicion of CML persists despite toxic changes, molecular RT-PCR/FISH for BCR::ABL1 (negative in Leukemoid Reaction, replacing legacy ↑↑ LAP score) definitively excludes CML.",
          canadaRule:
            "2026 Canada Update (EI-1, EI-2, EI-3): Always confirm fresh smear preparation before reporting septic vacuoles, and use molecular BCR::ABL1 (not manual LAP) whenever ruling out CML.",
        },
        w6: {
          id: "w6",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Suspected Chronic Myeloid Leukemia (CML) — Refer for 2026 BCR::ABL1 RT-PCR / FISH",
          outcomeAction:
            "Flag and refer the smear to the hematopathologist immediately per SOP (RC-5/EI-3), documenting full-spectrum myeloid maturation with a myelocyte bulge, prominent absolute basophilia, eosinophilia, and minimal toxic changes. Recommend STAT peripheral blood molecular RT-PCR and/or FISH for t(9;22) BCR::ABL1 (the 2026 Canadian diagnostic standard that completely replaced legacy manual ↓↓ LAP cytochemical scoring) plus cytogenetics.",
          canadaRule:
            "2026 Canada Update (EI-3, PT-5): Absolute basophilia + myelocyte bulge = CML until proven otherwise via molecular t(9;22) BCR::ABL1 RT-PCR / FISH!",
        },
        w7: {
          id: "w7",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Benign Reactive Lymphocytosis — Infectious Mononucleosis (EBV vs. CMV Serology)",
          outcomeAction:
            "Report pleomorphic reactive (variant/Downey) lymphocytes with abundant RBC-hugging cytoplasm and clumped chromatin (activated CD8+ cytotoxic T lymphocytes). Correlate with a QC-verified Heterophile Antibody / Monospot test (positive in acute EBV IM). Remember EI-6 kit limitations: CMV, Toxoplasma, and acute HIV cause identical reactive lymphocytosis with a NEGATIVE Monospot, and children <4 yr or early week-1 EBV may test false-negative → reflex to EBV-specific VCA-IgM / VCA-IgG / EBNA serology!",
          canadaRule:
            "CAMLPR EI-3 & EI-6: Distinguish pleomorphic reactive lymphocytes from blasts morphologically and account for Monospot false-negatives in CMV and early/pediatric EBV.",
        },
        w8: {
          id: "w8",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "STAT Suspected Acute Leukemia (Circulating Blasts) — Urgent Pathologist Referral & Flow Cytometry",
          outcomeAction:
            "Do NOT release unreviewed! Immediately trigger critical-value/new-leukemia SOP: hold smear for urgent hematopathologist verification, inspect for Auer rods (myeloid/APL emergency!), notify the attending physician per critical communication policy, and coordinate fresh EDTA/heparin specimens for multiparameter immunophenotyping (flow cytometry), cytogenetics, and WHO 2022 molecular panel!",
          canadaRule:
            "CAMLPR EI-3 & PT-10: Newly identified circulating blasts (monomorphic, high N:C ratio, fine lacy chromatin, nucleoli) constitute an urgent diagnostic escalation!",
        },
      },
    },
    {
      id: "hm5-tree-2",
      title: "CSF Bloody Tap vs. SAH & Synovial Fluid Crystal Polarized Light Tree",
      subtitle:
        "Master pre-analytical body-fluid vault routing, traumatic tap vs. xanthochromic SAH triage, and compensated polarized light crystal ID (MSU vs. CPPD).",
      dacumCodes: ["SC-4", "SC-7", "SC-8", "PT-4", "EI-3"],
      startNodeId: "f1",
      nodes: {
        f1: {
          id: "f1",
          prompt:
            "Two STAT body fluid samples arrive simultaneously: (1) Three visibly bloody CSF tubes (labeled 1, 2, 3) from a patient with sudden thunderclap headache, and (2) Turbid knee Synovial Fluid for WBC count & crystal exam. What is your FIRST pre-analytical triage action?",
          analogyHint:
            "Three-Numbered-Vaults: CSF cells die fast (STAT <1 h!), Tube 2 Micro hates the fridge, and synovial fluid forms a solid mucin clot if touched by acetic acid!",
          options: [
            {
              label:
                "Route CSF STAT (<1 h): Tube 1 Chemistry/Immuno, Tube 2 Microbiology (keep room temp—NO fridge!), Tube 3 Hematology; verify Synovial crystal tube is Na Heparin/plain (NO powdered EDTA/oxalate; NO acetic acid diluent!)",
              nextId: "f2",
              isBestPractice: true,
              feedback:
                "Spotless CAMLPR SC-4, SC-7 & SC-8 triage! Every pre-analytical trap avoided before testing even starts.",
            },
            {
              label:
                "Refrigerate all three CSF tubes (including Tube 2 Microbiology) until morning batch analysis, and dilute the viscous Synovial Fluid with 3% glacial acetic acid to lyse RBCs",
              nextId: "f_trap",
              isBestPractice: false,
              feedback:
                "DOUBLE CRITICAL ERROR! Delayed CSF testing lyses up to 40% of WBCs within 1–2 h, refrigerating Tube 2 kills N. meningitidis/H. influenzae, AND acetic acid turns synovial hyaluronic acid into a solid mucin clot!",
            },
          ],
        },
        f_trap: {
          id: "f_trap",
          prompt:
            "PRE-ANALYTICAL BODY FLUID TRAP CAUGHT: Never refrigerate CSF Microbiology Tube 2, never delay CSF cell counts past 1 hour, and never add acetic acid to synovial fluid (use saline or hyaluronidase instead!). Let us proceed with proper STAT routing.",
          analogyHint:
            "Tube 1 = Chem, Tube 2 = Micro (room temp), Tube 3 = Heme (<1 h); Synovial crystals = Na Heparin/plain tube!",
          options: [
            {
              label: "Route CSF Tubes 1–3 STAT and verify proper Synovial Fluid tube/saline diluent",
              nextId: "f2",
              isBestPractice: true,
              feedback:
                "Recovered cleanly! Choose which fluid branch to evaluate now.",
            },
          ],
        },
        f2: {
          id: "f2",
          prompt:
            "Both specimens are properly routed and triaged STAT. Which body fluid bench investigation do you perform now?",
          analogyHint:
            "Evaluate CSF Tube 1→3 clearing & supernatant xanthochromia first, or inspect Synovial crystals under Compensated Polarized Light!",
          options: [
            {
              label:
                "CSF Branch — Compare Tubes 1, 2, and 3 grossly, check centrifuged supernatant for xanthochromia, and run SI cell count + cytospin",
              nextId: "f3",
              isBestPractice: true,
              feedback:
                "Let us distinguish a needle Traumatic Tap from a life-threatening Subarachnoid Hemorrhage!",
            },
            {
              label:
                "Synovial Fluid Branch — Perform Compensated Polarized Light Microscopy (with First-Order Red Compensator Plate) on wet prep",
              nextId: "f4",
              isBestPractice: true,
              feedback:
                "Ready to align synovial crystals parallel to the red compensator slow axis!",
            },
          ],
        },
        f3: {
          id: "f3",
          prompt:
            "You compare CSF Tubes 1, 2, and 3 against a white background, centrifuge an aliquot to inspect the supernatant, and review the Wright-Giemsa cytospin. Which pattern do you observe?",
          analogyHint:
            "Traumatic Tap = blood clears Tube 1 → 3 + crystal-clear supernatant + ± clot; SAH = uniformly bloody 1–3 + YELLOW xanthochromia + erythrophagocytosis!",
          options: [
            {
              label:
                "Blood clears progressively from Tube 1 (red) → Tube 2 (pink) → Tube 3 (nearly clear); spun supernatant is CRYSTAL CLEAR/colorless; small fibrin clot in Tube 1; fresh RBCs with NO erythrophagocytosis",
              nextId: "f5",
              isBestPractice: true,
              feedback:
                "Classic Traumatic Lumbar Puncture! Blood entered during needle insertion and cleared by Tube 3.",
            },
            {
              label:
                "Uniformly bloody across Tubes 1, 2, and 3 with NO clearing; spun supernatant is distinctly YELLOW (xanthochromic); NO clots; cytospin shows macrophages containing engulfed RBCs (erythrophagocytosis)",
              nextId: "f6",
              isBestPractice: true,
              feedback:
                "CRITICAL SUBARACHNOID HEMORRHAGE (SAH) SIGNATURE! True in-vivo CNS bleed confirmed!",
            },
          ],
        },
        f4: {
          id: "f4",
          prompt:
            "Under Compensated Polarized Light Microscopy with a First-Order Red Compensator Plate, you observe birefringent intracellular crystals inside synovial neutrophils aligned PARALLEL to the compensator slow axis. What shape and color appear?",
          analogyHint:
            "'Yell-OW! A Negative Needle Paralyzed my toe' = MSU Gout (Yellow parallel) | 'Positive Blue Parallel Rhomboid Blocks' = CPPD Pseudogout (Blue parallel)!",
          options: [
            {
              label:
                "Long, thin NEEDLE-SHAPED crystals showing STRONGLY NEGATIVE birefringence: bright YELLOW when PARALLEL to the slow axis (BLUE when perpendicular)",
              nextId: "f7",
              isBestPractice: true,
              feedback:
                "Textbook Monosodium Urate (MSU) crystals confirming acute Gout!",
            },
            {
              label:
                "Short, stubby RHOMBOID / rectangular crystals showing WEAKLY POSITIVE birefringence: BLUE when PARALLEL to the slow axis (YELLOW when perpendicular)",
              nextId: "f8",
              isBestPractice: true,
              feedback:
                "Textbook Calcium Pyrophosphate Dihydrate (CPPD) crystals confirming Pseudogout!",
            },
          ],
        },
        f5: {
          id: "f5",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Traumatic Lumbar Puncture Confirmed — Perform SI Count on Tube 3",
          outcomeAction:
            "Document progressive clearing from Tube 1 → Tube 3 and clear/colorless supernatant (ruling out xanthochromia). Perform the cell count in Canadian SI (×10⁶/L) on Tube 3 using either validated automated BF channel or manual Improved Neubauer hemocytometer [Count × Dilution / (Squares × 0.1)] if below LoQ or flagged, and prepare a cytospin differential. Note that peripheral blood contamination can mildly elevate Tube 1 protein/WBCs (rule-of-thumb estimate: ~1 WBC per 500–700 RBCs), and always alert the clinician if a clot compromises Tube 3 accuracy.",
          canadaRule:
            "CAMLPR SC-4, PT-4 & EI-2: Progressive Tube 1→3 clearing + clear colorless supernatant distinguishes Traumatic Tap from SAH.",
        },
        f6: {
          id: "f6",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "STAT Critical Alert — Subarachnoid Hemorrhage (SAH) Confirmed by Xanthochromia & Erythrophagocytosis",
          outcomeAction:
            "Immediately notify the attending physician of uniform blood across Tubes 1–3, positive supernatant XANTHOCHROMIA (yellow/orange heme breakdown developing ≥2–4 hours post-bleed; exclude marked hyperbilirubinemia >170 µmol/L or protein >1.5 g/L), absent clots, and cytospin macrophage erythrophagocytosis / hemosiderin-laden siderophages! Report exact SI RBC and WBC counts (×10⁶/L) from Tube 3 promptly.",
          canadaRule:
            "CAMLPR SC-4, SC-7 & EI-3: Uniformly bloody CSF + supernatant xanthochromia + erythrophagocytosis = acute Subarachnoid Hemorrhage requiring urgent physician communication!",
        },
        f7: {
          id: "f7",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Monosodium Urate (MSU) Crystals Confirmed — Acute Gouty Arthritis",
          outcomeAction:
            "Report intracellular and/or extracellular needle-shaped crystals exhibiting STRONGLY NEGATIVE birefringence (YELLOW when parallel to slow axis of first-order red compensator; BLUE when perpendicular) consistent with Monosodium Urate (MSU / Gout). Report SI WBC count (×10⁶/L) using saline/hyaluronidase if viscous (NEVER acetic acid!) and cytospin differential; remember crystal arthritis and septic arthritis can coexist—always correlate with Gram stain and culture!",
          canadaRule:
            "CAMLPR PT-4 & EI-3: Confirm both needle shape AND strongly negative birefringence (yellow parallel / blue perpendicular) under compensated polarized light for MSU.",
        },
        f8: {
          id: "f8",
          isTerminal: true,
          prompt: "",
          outcomeTitle: "Calcium Pyrophosphate Dihydrate (CPPD) Crystals Confirmed — Pseudogout (Chondrocalcinosis)",
          outcomeAction:
            "Report short, stubby rhomboid/rectangular crystals exhibiting WEAKLY POSITIVE birefringence (BLUE when parallel to slow axis of first-order red compensator; YELLOW when perpendicular) consistent with Calcium Pyrophosphate Dihydrate (CPPD / Pseudogout). Report synovial fluid viscosity (reduced string test in inflammation), SI WBC count (×10⁶/L), and neutrophil differential while checking Microbiology Gram stain/culture to exclude concurrent septic arthritis.",
          canadaRule:
            "CAMLPR PT-4 & EI-3: Confirm stubby rhomboid morphology AND weakly positive birefringence (blue parallel / yellow perpendicular) on Na Heparin or plain synovial fluid.",
        },
      },
    },
  ],
  cheatSheet: [
    {
      category: "Granulocyte Pools, Left Shift & Toxic Changes",
      rule: "50% Circulating / 50% Marginating pool; demargination (stress/exercise/steroids) raises WBC fast with NO left shift or toxic changes; acute bacterial sepsis triggers Left Shift + Toxic Triad!",
      siValue:
        "Adult WBC: 4.0–11.0 ×10⁹/L | Toxic Triad: Toxic Granulation (dark primary granules) + Döhle Bodies (pale-blue rough ER RNA) + Cytoplasmic Vacuoles (phagocytosis)",
      examTrap:
        "ARTIFACT TRAP (EI-2): EDTA blood sitting >2–4 hours causes ARTIFACTUAL cytoplasmic vacuoles, and alkaline stain pH >6.8 mimics toxic granulation! Also: Bordetella pertussis is the BACTERIAL infection causing marked mature LYMPHOCYTOSIS!",
    },
    {
      category: "Leukemoid Reaction vs. CML (2026 BCR::ABL1 Update)",
      rule: "Extreme leukocytosis (>50 ×10⁹/L): separate benign sepsis fire-alarm surge from clonal t(9;22) myeloproliferative neoplasm!",
      siValue:
        "Leukemoid: WBC >50 ×10⁹/L, toxic changes+, NO basophils, ↑↑ legacy LAP (>100), BCR::ABL1 (−) | CML: Myelocyte bulge, BASOPHILIA & eosinophilia, splenomegaly, ↓↓ legacy LAP (<15), BCR::ABL1 (+)",
      examTrap:
        "2026 Canada Update: Manual cytochemical LAP scoring is OBSOLETE in Canadian laboratories—molecular RT-PCR / FISH for t(9;22) BCR::ABL1 definitively distinguishes CML from Leukemoid Reaction!",
      is2026Update: true,
    },
    {
      category: "Reactive Lymphocytes (EBV IM) vs. Blasts & Monospot",
      rule: "Downey/Reactive lymphocytes in EBV Infectious Mononucleosis are activated CD8+ cytotoxic T cells fighting EBV-infected B cells!",
      siValue:
        "Reactive Lymphs: Pleomorphic, abundant sky-blue cytoplasm SCALLOPING/HUGGING RBCs, CLUMPED chromatin | Blasts: Monomorphic, HIGH N:C ratio, FINE LACY chromatin + nucleoli",
      examTrap:
        "Heterophile (Monospot) kit is POSITIVE in EBV IM, but NEGATIVE in CMV, Toxoplasma, and acute HIV (which show identical reactive lymphs!), AND often false-negative in kids <4 yr or early week 1 → reflex to EBV VCA-IgM / EBNA serology!",
    },
    {
      category: "Inherited Benign WBC Anomalies vs. MDS Dysplasia",
      rule: "Know all 4 classic genetic WBC blueprints—and NEVER confuse Pelger-Huët with bands or May-Hegglin with septic Döhle bodies!",
      siValue:
        "Pelger-Huët (AD): Bilobed pince-nez + coarse chromatin | Chédiak-Higashi (AR): Giant fused lysosomes + albinism + infections | May-Hegglin (AD): Myosin Döhle-like + GIANT PLTs + ↓ PLT | Alder-Reilly (AR): Dense purple granules in ALL WBCs",
      examTrap:
        "2026 Canada Update (EI-4): Verify digital morphology flags on glass slides to separate uniform benign Pelger-Huët from hypogranular acquired Pseudo-Pelger-Huët in MDS, and remember Alder-Reilly affects lymphs/monos (toxic granulation hits neutrophils ONLY)!",
      is2026Update: true,
    },
    {
      category: "CSF Three-Numbered-Vaults & Traumatic Tap vs. SAH",
      rule: "Strict CSF lumbar puncture tube routing and STAT <1-hour cell count handling prevent rapid WBC lysis and pathogen death!",
      siValue:
        "Tube 1 = Chemistry/Immuno · Tube 2 = Microbiology (Room Temp — NO FRIDGE!) · Tube 3 = Hematology Cell Count (STAT <1 h; up to 40% WBC lysis in 1–2 h!)",
      examTrap:
        "Traumatic Tap = blood CLEARS Tube 1→3 + CLEAR colorless supernatant + ± clot | Subarachnoid Hemorrhage (SAH) = UNIFORMLY bloody Tubes 1–3 + YELLOW XANTHOCHROMIA supernatant + erythrophagocytosis / siderophages on cytospin!",
    },
    {
      category: "CSF Meningitis Differential Matrix (Canadian SI)",
      rule: "Always compare CSF glucose against a paired serum glucose (normal CSF glucose = 60%–70% of serum glucose)!",
      siValue:
        "Normal Adult CSF: WBC 0–5 ×10⁶/L (lymphs), Gluc 2.2–3.9 mmol/L, Prot 0.15–0.45 g/L | Bacterial: ↑↑↑ PMN, ↓↓ Gluc (<40% serum), ↑↑ Prot | Viral: ↑ Lymphs, NORMAL Gluc | TB/Fungal: ↑ Lymph/Mono, ↓ Gluc, ↑↑ Prot",
      examTrap:
        "Very early Viral meningitis can briefly show neutrophil predominance before flipping to lymphocytes—check the NORMAL CSF glucose and normal lactate (<3.5 mmol/L) to separate it from Bacterial meningitis!",
    },
    {
      category: "Serous Fluids (Light's Criteria) & Neubauer SI Math",
      rule: "ANY ONE Light's Criterion classifies a pleural effusion as an Exudate; Improved Neubauer chamber counts report directly in Canadian SI ×10⁶/L!",
      siValue:
        "Light's Exudate (ANY 1): Fluid:Serum Protein >0.5 · Fluid:Serum LDH >0.6 · Fluid LDH >2/3 serum ULN | Neubauer SI: Cells (×10⁶/L) = Count × Dilution / (Large Squares × 0.1)",
      examTrap:
        "2026 Canada Update: Automated Body-Fluid analyzer channels report in Canadian SI ×10⁶/L, with mandatory manual Neubauer hemocytometer reflex for low CSF counts (< LoQ), bloody/viscous/clotted fluids, or HF-BF flags + Cytospin Wright-Giemsa differential!",
      is2026Update: true,
    },
    {
      category: "Synovial Fluid Crystals Under Compensated Polarized Light",
      rule: "Align crystals PARALLEL to the slow axis of the First-Order Red Compensator Plate to lock in Gout (MSU) vs. Pseudogout (CPPD)!",
      siValue:
        "MSU (Gout): Needle-shaped · STRONGLY NEGATIVE birefringence · YELLOW parallel / BLUE perpendicular | CPPD (Pseudogout): Rhomboid · WEAKLY POSITIVE · BLUE parallel / YELLOW perpendicular",
      examTrap:
        "TWO HUGE SYNOVIAL TRAPS: (1) NEVER use powdered EDTA or oxalate for crystal analysis (forms fake crystal artifacts—use Na Heparin or plain tube!). (2) NEVER dilute synovial fluid with ACETIC ACID (precipitates hyaluronic acid mucin clot—use saline/hyaluronidase!).",
    },
  ],
  questions: [
    {
      id: "hm5-q1",
      discipline: "hematology",
      moduleId: "hm-5",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "foundational",
      stem: "A healthy 28-year-old runner completes an intense 10 km sprint and immediately has a CBC drawn: WBC = 16.8 ×10⁹/L with 82% mature segmented neutrophils, 0% bands, normal neutrophil granulation, and no Döhle bodies or vacuoles. Two hours later after rest, WBC normalizes to 7.4 ×10⁹/L. Which granulocyte kinetic mechanism BEST explains this transient neutrophilia?",
      options: [
        "Accelerated release of immature myelocytes from the bone marrow mitotic pool",
        "Clonal proliferation of BCR::ABL1-positive myeloid stem cells",
        "Epinephrine-induced shift of mature neutrophils from the marginating granulocyte pool into the circulating pool (demargination)",
        "Degenerative left shift caused by acute bone marrow granulocyte exhaustion",
      ],
      correctIndex: 2,
      analogyRationale:
        "Remember Emergency Response Dispatch! Mature peripheral neutrophils split 50/50 between the Circulating Pool (flowing mid-stream) and the Marginating Pool (parked along blood vessel walls). Intense exercise, stress, epinephrine, or corticosteroids rapidly shift marginated neutrophils into circulation (pseudoneutrophilia/demargination)—spiking the WBC count quickly with ZERO left shift and ZERO toxic changes!",
      distractorNotes: [
        "The bone marrow mitotic pool (myeloblasts/promyelocytes/myelocytes) takes days to proliferate and would release immature left-shift cells—not 82% mature segmented neutrophils resolving in 2 hours.",
        "Clonal BCR::ABL1 CML produces persistent, progressive leukocytosis with a myelocyte bulge and basophilia that never normalizes after 2 hours of rest.",
        "Degenerative left shift presents with a low or normal WBC count heavily dominated by immature bands/metamyelocytes in overwhelming sepsis.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3); ML 7111 Quantitative Non-Malignant Leukocyte Disorders; Rodak's Hematology.",
    },
    {
      id: "hm5-q2",
      discipline: "hematology",
      moduleId: "hm-5",
      dacumDomain: "EI",
      dacumCode: "EI-2",
      difficulty: "applied",
      stem: "A peripheral blood smear prepared within 20 minutes of EDTA collection from a febrile ICU patient with Gram-negative bacteremia reveals neutrophilia with bands, coarse dark purple primary granules, small pale sky-blue peripheral cytoplasmic patches, and clear round cytoplasmic holes. What are the pale-blue patches composed of, and what pre-analytical check validates the cytoplasmic vacuoles?",
      options: [
        "Aggregated rough endoplasmic reticulum (ribosomal RNA) representing Döhle bodies; verifying fresh smear preparation (<2–4 hours in EDTA) confirms true septic phagocytosis rather than EDTA aging artifact",
        "Fused peroxidase-positive lysosomal enzymes representing Chédiak-Higashi bodies; refrigerating the EDTA tube overnight confirms septic vacuoles",
        "Precipitated non-muscle myosin heavy chain IIA representing May-Hegglin bodies; warming the EDTA tube to 56°C confirms bacterial vacuoles",
        "Undigested mucopolysaccharide complexes representing Alder-Reilly granules; storing EDTA blood for 24 hours prevents false vacuoles",
      ],
      correctIndex: 0,
      analogyRationale:
        "Textbook acute bacterial sepsis triad on Wright-Giemsa: Toxic Granulation (retained coarse dark purple primary azurophilic granules), Döhle Bodies (pale sky-blue peripheral patches of denatured/aggregated rough ER ribosomal RNA), and Cytoplasmic Vacuoles (active bacterial phagocytosis/degranulation)! Under CAMLPR EI-2, checking that the smear was prepared promptly (<2–4 hours) rules out EDTA storage artifact vacuoles!",
      distractorNotes: [
        "Chédiak-Higashi syndrome features giant fused lysosomes across ALL leukocyte lineages with albinism (not sepsis), and overnight EDTA storage creates artifactual vacuoles.",
        "Non-muscle myosin heavy chain IIA inclusions define inherited May-Hegglin anomaly (paired with giant platelets and thrombocytopenia), and 56°C thermally destroys blood cells.",
        "Alder-Reilly granules pack lymphocytes and monocytes as well as neutrophils in mucopolysaccharidoses, and 24-hour EDTA storage produces severe degenerative vacuolation artifacts.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-2, EI-3); ML 7111 Qualitative Non-Malignant Leukocyte Disorders (Toxic Changes); Rodak's Hematology.",
    },
    {
      id: "hm5-q3",
      discipline: "hematology",
      moduleId: "hm-5",
      dacumDomain: "EI",
      dacumCode: "EI-3",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "In 2026 Canadian laboratories, molecular RT-PCR / FISH for t(9;22) BCR::ABL1 definitively distinguishes CML from Leukemoid Reaction, replacing legacy manual LAP cytochemical scoring.",
      stem: "Two adult patients both present with WBC = 68.0 ×10⁹/L. Patient A (severe pneumonia) exhibits toxic granulation, Döhle bodies, cytoplasmic vacuoles, 0% basophils, and no splenomegaly. Patient B (fatigue, massive splenomegaly) exhibits a full myeloid spectrum with a prominent 'myelocyte bulge', 7% basophils, 5% eosinophils, and minimal toxic changes. What are the two diagnoses, legacy LAP scores, and 2026 Canadian confirmatory test?",
      options: [
        "Patient A = CML (↑↑ LAP); Patient B = Leukemoid Reaction (↓↓ LAP); confirm with manual Ham's acid serum test",
        "Patient A = Benign Leukemoid Reaction (↑↑ legacy LAP); Patient B = Chronic Myeloid Leukemia (↓↓ legacy LAP); confirm CML via 2026 molecular RT-PCR / FISH for t(9;22) BCR::ABL1",
        "Patient A = Acute Myeloid Leukemia (↓↓ LAP); Patient B = Infectious Mononucleosis (↑↑ LAP); confirm with Monospot latex agglutination",
        "Patient A = Pelger-Huët Anomaly (normal LAP); Patient B = Leukemoid Reaction (↑↑ LAP); confirm via manual 24-hour osmotic fragility",
      ],
      correctIndex: 1,
      analogyRationale:
        "Contrast the Emergency Dispatch Fire-Alarm Surge against the Runaway Clonal Factory! Patient A has a benign Leukemoid Reaction (WBC >50 ×10⁹/L, severe infection, toxic granulation/Döhle bodies/vacuoles, ZERO basophilia, ↑↑ legacy LAP, BCR::ABL1−). Patient B has textbook Chronic Myeloid Leukemia (myelocyte bulge, marked BASOPHILIA & eosinophilia, massive splenomegaly, minimal toxic changes, ↓↓ legacy LAP). In 2026 Canada, molecular RT-PCR / FISH for t(9;22) BCR::ABL1 has completely replaced manual cytochemical LAP scoring!",
      distractorNotes: [
        "The diagnoses and LAP directions are completely reversed—CML has ↓↓ LAP and basophilia, while Leukemoid Reaction has ↑↑ LAP and toxic changes; Ham's test is an obsolete PNH test.",
        "Neither patient shows circulating blast sheets (AML) or pleomorphic reactive lymphocytes (IM).",
        "Pelger-Huët anomaly causes bilobed neutrophils without extreme leukocytosis (68 ×10⁹/L) or sepsis toxic changes, and osmotic fragility is a legacy RBC HS test.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3, PT-5); Polansky Quick Review Cards (Leukemoid Reaction vs. CML); 2026 Canadian Molecular Hematology Standards.",
    },
    {
      id: "hm5-q4",
      discipline: "hematology",
      moduleId: "hm-5",
      dacumDomain: "EI",
      dacumCode: "EI-6",
      difficulty: "case",
      stem: "A 20-year-old student presents with fever, exudative pharyngitis, and cervical lymphadenopathy. CBC shows WBC = 16.2 ×10⁹/L with 66% lymphocytes, normal Hb (142 g/L), and normal PLT (215 ×10⁹/L). The smear shows heterogeneous, large lymphocytes with abundant sky-blue cytoplasm indenting/scalloping around neighboring RBCs and clumped mature chromatin. Which immune cell population is shown, and what infection produces an identical smear with a NEGATIVE Heterophile (Monospot) test?",
      options: [
        "Clonal B-lymphoblasts; Acute Lymphoblastic Leukemia (ALL) always produces a positive Monospot test",
        "EBV-infected B lymphocytes; Group A Streptococcus causes heterophile-negative reactive lymphocytosis",
        "Malignant Sezary T-cells; Bordetella pertussis produces identical large skirting cells with a positive Monospot",
        "Activated CD8+ cytotoxic T lymphocytes (Downey/reactive lymphocytes); Cytomegalovirus (CMV) causes an identical reactive lymphocytosis with a NEGATIVE Heterophile test",
      ],
      correctIndex: 3,
      analogyRationale:
        "Lock in both CAMLPR Infectious Mononucleosis classics! First, although EBV infects B lymphocytes (via CD21), the abundant pleomorphic Downey/reactive lymphocytes whose sky-blue cytoplasm scallops like a ballerina skirt hugging adjacent RBCs are activated CD8+ CYTOTOXIC T LYMPHOCYTES (clumped mature chromatin—NOT blasts!). Second, while EBV IM gives a positive Heterophile (Monospot) kit result, Cytomegalovirus (CMV), Toxoplasma, and acute HIV cause identical reactive lymphocytosis with a NEGATIVE Monospot!",
      distractorNotes: [
        "ALL blasts are monomorphic with high N:C ratio, fine lacy chromatin, and cytopenias, and ALL does not cause positive heterophile Monospot antibodies.",
        "The giant reactive lymphocytes on the smear are activated CD8+ T cells responding to EBV-infected B cells (not the infected B cells themselves), and Group A Strep drives neutrophilia.",
        "Bordetella pertussis causes small mature cleaved lymphocytosis (not large skirting Downey cells) and is heterophile-negative.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-3, EI-6); ML 7111 Reactive Lymphocytes (Infectious Mononucleosis); Harr & Elsevier MLS Review.",
    },
    {
      id: "hm5-q5",
      discipline: "hematology",
      moduleId: "hm-5",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "applied",
      stem: "An unvaccinated 4-year-old child presents with severe paroxysmal coughing spells ending in an inspiratory 'whoop'. Surprisingly, despite a confirmed BACTERIAL etiology, the CBC demonstrates WBC = 38.5 ×10⁹/L with 84% small, mature lymphocytes (many with cleaved nuclei) and only 12% neutrophils. Which bacterial pathogen classically causes this marked mature lymphocytosis?",
      options: [
        "Bordetella pertussis",
        "Streptococcus pneumoniae",
        "Staphylococcus aureus",
        "Pseudomonas aeruginosa",
      ],
      correctIndex: 0,
      analogyRationale:
        "Huge CAMLPR differential-count curveball! While almost all acute bacterial infections drive neutrophilia with a left shift, Bordetella pertussis produces pertussis toxin that blocks lymphocyte homing from blood into lymph nodes—resulting in dramatic mature LYMPHOCYTOSIS (frequently 20–50+ ×10⁹/L with mature cleaved 'buttock' lymphocytes)!",
      distractorNotes: [
        "Streptococcus pneumoniae causes classic acute neutrophilia with a regenerative left shift and toxic changes.",
        "Staphylococcus aureus triggers intense neutrophilia with toxic granulation, Döhle bodies, and cytoplasmic vacuoles.",
        "Pseudomonas aeruginosa causes neutrophilia with left shift (or leukopenia/degenerative shift in severe neutropenic sepsis), not isolated mature lymphocytosis.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3); ML 7111 Quantitative Non-Malignant Leukocyte Disorders (Lymphocytosis); Rodak's Hematology.",
    },
    {
      id: "hm5-q6",
      discipline: "hematology",
      moduleId: "hm-5",
      dacumDomain: "EI",
      dacumCode: "EI-4",
      difficulty: "case",
      is2026Update: true,
      canadaUpdateNote:
        "Under 2026 Canadian digital morphology workflows (DACUM EI-4), technologists must inspect the glass slide whenever bilobed neutrophils are flagged to distinguish benign Pelger-Huët from hypogranular acquired Pseudo-Pelger-Huët in MDS.",
      stem: "During a routine wellness CBC on an asymptomatic 34-year-old man (WBC = 6.8 ×10⁹/L, Hb = 151 g/L, PLT = 248 ×10⁹/L), the digital morphology scanner flags '68% Bands'. On glass-slide 100× oil review, nearly all neutrophils display symmetrical bilobed 'pince-nez' spectacle/dumbbell nuclei with COARSE, densely clumped mature chromatin and abundant normal cytoplasmic granules. What is the correct bench action and distinction from MDS?",
      options: [
        "Report 68% immature bands immediately and alert the physician for urgent empirical sepsis antibiotics",
        "Report Chédiak-Higashi syndrome and refer urgently for bone marrow transplantation",
        "Recognize benign hereditary Pelger-Huët anomaly—do NOT count as bands (prevents false left shift!); contrast with acquired Pseudo-Pelger-Huët in MDS which shows hypogranular neutrophils and cytopenias",
        "Reject the EDTA specimen because bilobed pince-nez nuclei are caused by prolonged room-temperature storage",
      ],
      correctIndex: 2,
      analogyRationale:
        "Classic Pelger-Huët CAMLPR trap! Hereditary Pelger-Huët anomaly (autosomal dominant LBR mutation) halts nuclear segmentation at two symmetrical pince-nez/dumbbell lobes with COARSE mature chromatin, normal granulation, and completely normal function! Counting them as bands invents a false left shift and triggers unnecessary antibiotics. Under 2026 digital morphology verification (EI-4), glass-slide review confirms uniform normal granules and normal counts—contrasting sharply with acquired Pseudo-Pelger-Huët in MDS (smaller subset, hypogranular pale cytoplasm, cytopenias/dysplasia)!",
      distractorNotes: [
        "Misclassifying mature coarse-chromatin Pelger-Huët neutrophils as bands is the exact dangerous clinical error tested on CAMLPR!",
        "Chédiak-Higashi syndrome is characterized by giant fused lysosomal granules and albinism—not bilobed pince-nez nuclei.",
        "Prolonged EDTA storage causes pyknotic degenerating nuclei and cytoplasmic vacuoles, not uniform healthy bilobed pince-nez neutrophils.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3, EI-4); ML 7111 Qualitative Non-Malignant Leukocyte Disorders (Pelger-Huët Anomaly); 2026 Digital Morphology QA.",
    },
    {
      id: "hm5-q7",
      discipline: "hematology",
      moduleId: "hm-5",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "applied",
      stem: "A 3-year-old child presents with partial oculocutaneous albinism, silvery-blonde hair, recurrent severe staphylococcal skin and respiratory infections, and mild mucocutaneous bruising. Peripheral blood smear review reveals GIANT, coarse gray-blue to red-purple peroxidase-positive granules inside neutrophils, lymphocytes, monocytes, and eosinophils. Which autosomal recessive disorder is present?",
      options: [
        "May-Hegglin anomaly (MYH9 myosin heavy chain mutation)",
        "Chédiak-Higashi syndrome (LYST lysosomal trafficking defect)",
        "Pelger-Huët anomaly (lamin B receptor nuclear segmentation defect)",
        "Alder-Reilly anomaly (mucopolysaccharidosis with normal WBC function)",
      ],
      correctIndex: 1,
      analogyRationale:
        "Lock in the unmistakable Chédiak-Higashi Syndrome triad! Autosomal recessive mutation in the LYST gene disrupts lysosomal trafficking, fusing normal granules into GIANT peroxidase-positive lysosomes in all leukocytes (causing defective chemotaxis/killing → recurrent pyogenic infections), giant melanosomes (oculocutaneous albinism / silvery hair), and absent platelet dense granules (mild bleeding tendency)!",
      distractorNotes: [
        "May-Hegglin anomaly is autosomal dominant (MYH9) with pale-blue spindle Döhle-like inclusions, giant platelets, and thrombocytopenia—NO giant fused lysosomes or albinism.",
        "Pelger-Huët anomaly causes bilobed pince-nez neutrophil nuclei with normal granulation, normal pigmentation, and normal infection defense.",
        "Alder-Reilly anomaly features dense dark purple mucopolysaccharide granules (not giant fused lysosomes), normal WBC killing function, and skeletal/visceral MPS features without oculocutaneous albinism.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3); ML 7111 Qualitative Non-Malignant Leukocyte Disorders (Chédiak-Higashi Syndrome); Polansky Quick Review Cards.",
    },
    {
      id: "hm5-q8",
      discipline: "hematology",
      moduleId: "hm-5",
      dacumDomain: "EI",
      dacumCode: "EI-3",
      difficulty: "case",
      stem: "A 29-year-old healthy woman has a routine pre-operative CBC revealing WBC = 7.1 ×10⁹/L, Hb = 132 g/L, and PLT = 68 ×10⁹/L (confirmed without platelet clumping). Peripheral blood smear review reveals numerous GIANT PLATELETS (macrothrombocytes) alongside large, sharply defined, pale sky-blue spindle-shaped inclusions in nearly all neutrophils, eosinophils, and monocytes—with ZERO toxic granulation and ZERO clinical signs of infection. What is the diagnosis?",
      options: [
        "Acute Gram-negative bacterial sepsis with true rough-ER Döhle bodies",
        "Alder-Reilly anomaly secondary to Hurler mucopolysaccharidosis",
        "Chronic Myeloid Leukemia with reactive thrombocytosis",
        "May-Hegglin anomaly (autosomal dominant MYH9 mutation)",
      ],
      correctIndex: 3,
      analogyRationale:
        "Textbook May-Hegglin Anomaly triad (autosomal dominant MYH9 gene)! (1) Large, sharply defined, pale-blue spindle-shaped Döhle-like inclusions (actually precipitated non-muscle myosin heavy chain IIA, NOT rough ER!) in granulocytes & monocytes, (2) GIANT PLATELETS, and (3) variable THROMBOCYTOPENIA! Unlike transient septic Döhle bodies, May-Hegglin inclusions are persistent across nearly all granulocytes with ZERO toxic granulation and ZERO infection!",
      distractorNotes: [
        "True septic Döhle bodies (rough ER RNA) occur in acute bacterial infection alongside left shift, toxic granulation, and vacuoles—not in an asymptomatic healthy patient with giant platelets.",
        "Alder-Reilly anomaly produces dense dark purple-black azurophilic granules (not pale-blue spindle inclusions or giant platelets with thrombocytopenia).",
        "CML causes extreme leukocytosis with basophilia and a myelocyte bulge—not a normal WBC of 7.1 ×10⁹/L with pale-blue myosin inclusions and thrombocytopenia.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3, PT-10); ML 7111 Qualitative Leukocyte & Platelet Disorders (May-Hegglin Anomaly); Rodak's Hematology.",
    },
    {
      id: "hm5-q9",
      discipline: "hematology",
      moduleId: "hm-5",
      dacumDomain: "EI",
      dacumCode: "EI-1",
      difficulty: "foundational",
      stem: "A pediatric patient with Hurler syndrome (mucopolysaccharidosis) has a normal WBC count and no signs of infection, yet neutrophils are heavily packed with coarse, dense dark purple-black azurophilic granules resembling severe toxic granulation. Which peripheral smear finding definitively distinguishes Alder-Reilly anomaly from acute toxic granulation?",
      options: [
        "Identical dense dark purple mucopolysaccharide granules are ALSO present inside lymphocytes and monocytes (toxic granulation occurs in neutrophils only), and WBC function is normal",
        "Alder-Reilly granules stain positive only with supravital New Methylene Blue and vanish on Wright-Giemsa",
        "Alder-Reilly anomaly is always accompanied by giant platelets and thrombocytopenia",
        "Alder-Reilly granules appear exclusively in bilobed pince-nez neutrophils",
      ],
      correctIndex: 0,
      analogyRationale:
        "Instant bench tie-breaker! Toxic granulation is restricted strictly to NEUTROPHILS during acute inflammation/sepsis. In autosomal recessive Alder-Reilly anomaly (mucopolysaccharidoses such as Hurler and Hunter syndromes), undigested dark purple-black mucopolysaccharide granules pack neutrophils, LYMPHOCYTES, MONOCYTES, and eosinophils persistently while leukocyte phagocytic function remains completely normal!",
      distractorNotes: [
        "Heinz bodies in RBCs require supravital staining; Alder-Reilly granules are vividly dark purple-black directly on standard Wright-Giemsa!",
        "Giant platelets and thrombocytopenia belong to the May-Hegglin anomaly triad, not Alder-Reilly.",
        "Bilobed pince-nez nuclei define Pelger-Huët anomaly, not Alder-Reilly.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, PT-10); ML 7111 Qualitative Non-Malignant Leukocyte Disorders (Alder-Reilly Anomaly); Elsevier MLS Review.",
    },
    {
      id: "hm5-q10",
      discipline: "hematology",
      moduleId: "hm-5",
      dacumDomain: "SC",
      dacumCode: "SC-7",
      difficulty: "applied",
      stem: "Three sterile, sequentially numbered cerebrospinal fluid (CSF) tubes (Tubes 1, 2, and 3) arrive in the core laboratory from an emergency lumbar puncture for suspected bacterial meningitis. Which routing and specimen-handling protocol adheres to CAMLPR Specimen Collection standards?",
      options: [
        "Route Tube 1 to Hematology, Tube 2 to Chemistry, and Tube 3 to Microbiology; refrigerate all tubes at 4°C until day-shift batch testing",
        "Route Tube 1 to Microbiology, Tube 2 to Hematology, and Tube 3 to Chemistry; freeze Tube 2 immediately to preserve Neisseria meningitidis",
        "Route Tube 1 to Chemistry/Immunology, Tube 2 to Microbiology (NEVER refrigerate—keep room temp/35°C!), and Tube 3 to Hematology cell count STAT within 1 hour to prevent rapid WBC lysis",
        "Pool Tubes 1, 2, and 3 into one sterile syringe before splitting equally so all three departments receive identical RBC contamination",
      ],
      correctIndex: 2,
      analogyRationale:
        "Lock in Three-Numbered-Vaults CSF routing! Tube 1 = Chemistry & Immunology; Tube 2 = Microbiology (cleanest mid-stream sterile sample—NEVER refrigerate because cold kills fastidious Neisseria meningitidis and Haemophilus influenzae!); Tube 3 = Hematology Cell Count & Cytospin Differential (least blood contamination from initial puncture, run STAT within 1 hour because up to 40% of CSF WBCs lyse within 1–2 hours at room temperature!).",
      distractorNotes: [
        "Sending Tube 1 to Hematology captures maximal traumatic-tap RBCs, and refrigerating Microbiology Tube 2 kills fragile bacterial meningitis pathogens while delaying cell counts causes severe WBC lysis!",
        "Freezing CSF destroys both intact leukocytes and viable bacterial pathogens.",
        "Pooling Tubes 1–3 ruins the entire diagnostic clearing comparison needed to separate a Traumatic Tap from Subarachnoid Hemorrhage AND introduces skin flora into the Microbiology aliquot!",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (SC-1, SC-4, SC-7, SC-8); ML 7111 Cerebrospinal Fluid Analysis; Rodak's Hematology & Polansky Quick Review Cards.",
    },
    {
      id: "hm5-q11",
      discipline: "hematology",
      moduleId: "hm-5",
      dacumDomain: "SC",
      dacumCode: "SC-4",
      difficulty: "case",
      stem: "A 56-year-old patient presents with the 'worst headache of my life' starting 8 hours ago. All three lumbar puncture CSF tubes (Tubes 1, 2, and 3) appear uniformly blood-tinged with NO visible clearing from Tube 1 to Tube 3 and NO clot formation. After centrifugation, the CSF supernatant appears distinctly yellow-pink, and the Wright-Giemsa cytospin displays macrophages containing engulfed RBCs and hemosiderin granules. What do these findings confirm?",
      options: [
        "A benign Traumatic Lumbar Puncture caused by nicking a spinal epidural vein during collection",
        "True Subarachnoid Hemorrhage (SAH) confirmed by uniform bloody tubes, supernatant xanthochromia, and macrophage erythrophagocytosis",
        "Acute viral aseptic meningitis with artifactual hemolysis from delayed centrifugation",
        "Laboratory contamination from EDTA tube carryover during lumbar puncture",
      ],
      correctIndex: 1,
      analogyRationale:
        "Textbook Subarachnoid Hemorrhage (SAH) triad! Unlike a Traumatic Tap (which clears progressively from Tube 1 → Tube 3, has a crystal-clear colorless supernatant, and may clot from plasma fibrinogen), true in-vivo SAH produces UNIFORMLY bloody Tubes 1–3, NO clots, yellow/pink-orange supernatant XANTHOCHROMIA (hemoglobin/bilirubin breakdown developing ≥2–4 hours post-bleed), and cytospin macrophages showing ERYTHROPHAGOCYTOSIS and hemosiderin-laden siderophages!",
      distractorNotes: [
        "A traumatic tap progressively clears from Tube 1 to Tube 3, leaves a crystal-clear colorless supernatant after prompt centrifugation, and shows fresh RBCs without erythrophagocytosis.",
        "Viral meningitis produces clear/hazy CSF with lymphocytic pleocytosis and normal glucose—not uniformly bloody xanthochromic CSF with erythrophagocytosis.",
        "Lumbar puncture collects CSF directly into sterile plain tubes (never EDTA blood tubes), and EDTA cannot cause in-vivo macrophage erythrophagocytosis.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (SC-4, EI-2, EI-3); ML 7111 Cerebrospinal Fluid Gross & Cytospin Evaluation; Harr & Elsevier MLS Review.",
    },
    {
      id: "hm5-q12",
      discipline: "hematology",
      moduleId: "hm-5",
      dacumDomain: "EI",
      dacumCode: "EI-3",
      difficulty: "case",
      stem: "A 22-year-old patient with fever, nuchal rigidity, and photophobia undergoes lumbar puncture. Canadian SI CSF findings (paired serum glucose = 5.8 mmol/L) show: Turbid appearance; WBC = 2,450 ×10⁶/L with 93% Neutrophils (PMNs); CSF Glucose = 1.1 mmol/L; CSF Protein = 2.15 g/L; CSF Lactate = 6.8 mmol/L. Which meningitis profile matches these SI results?",
      options: [
        "Normal adult CSF reference findings",
        "Viral (aseptic) enteroviral meningitis",
        "Multiple sclerosis oligoclonal demyelination without infection",
        "Acute bacterial meningitis",
      ],
      correctIndex: 3,
      analogyRationale:
        "Every single Canadian SI parameter screams Acute Bacterial Meningitis! Compare against normal adult CSF (clear, WBC 0–5 ×10⁶/L lymphs, Glucose 2.2–3.9 mmol/L [60–70% of serum], Protein 0.15–0.45 g/L): here CSF is turbid with sky-high NEUTROPHILS (2,450 ×10⁶/L, 93% PMNs), severely DECREASED glucose (1.1 mmol/L = 19% of paired serum 5.8 mmol/L!), markedly elevated protein (2.15 g/L), and elevated lactate (>3.5 mmol/L)!",
      distractorNotes: [
        "Normal adult CSF is crystal clear with 0–5 ×10⁶/L lymphocytes, glucose 2.2–3.9 mmol/L, and protein 0.15–0.45 g/L.",
        "Viral meningitis classically shows clear/slightly hazy CSF, mild-to-moderate LYMPHOCYTE predominance (10–500 ×10⁶/L), NORMAL glucose (~60–70% of serum), normal/mildly elevated protein, and normal lactate.",
        "Multiple sclerosis produces clear CSF with normal or mildly elevated lymphocytes (<50 ×10⁶/L), normal glucose, normal/slightly raised protein, and oligoclonal IgG bands—not 2,450 ×10⁶/L PMNs and 1.1 mmol/L glucose.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3, EI-5); ML 7111 Cerebrospinal Fluid Meningitis Matrix (Converted to Canadian SI Units).",
    },
    {
      id: "hm5-q13",
      discipline: "hematology",
      moduleId: "hm-5",
      dacumDomain: "PT",
      dacumCode: "PT-4",
      difficulty: "applied",
      is2026Update: true,
      canadaUpdateNote:
        "2026 Canadian labs use automated Body Fluid channels reporting in Canadian SI (×10⁶/L), with mandatory manual Improved Neubauer hemocytometer reflex for low CSF counts below analyzer LoQ or flagged/bloody samples.",
      stem: "An automated Body Fluid channel flags a slightly hazy CSF sample for manual verification. You load UNDILUTED CSF (dilution factor = 1) onto both chambers of an Improved Neubauer hemocytometer (each large square = 0.1 µL) and count 36 WBCs across all 9 large squares on Side 1 and 36 WBCs across all 9 large squares on Side 2 (total = 72 WBCs across 18 large squares). What is the CSF WBC count in Canadian SI units?",
      options: [
        "40 ×10⁶/L",
        "4.0 ×10⁶/L",
        "400 ×10⁶/L",
        "7.2 ×10⁶/L",
      ],
      correctIndex: 0,
      analogyRationale:
        "Nail the Improved Neubauer Canadian SI formula! Because 1 cell/µL = 1 ×10⁶/L, the SI equation is: Cells (×10⁶/L) = [Total Cells Counted × Dilution Factor] / [Number of Large Squares × 0.1]. Using both sides combined: (72 × 1) / (18 × 0.1) = 72 / 1.8 = 40 ×10⁶/L! (Equivalently, using the average per 9-square chamber: 36 × 1 / (9 × 0.1) = 36 / 0.9 = 40 ×10⁶/L!) Notice this exceeds the normal adult CSF cutoff of 0–5 ×10⁶/L, warranting a Cytospin Wright-Giemsa differential!",
      distractorNotes: [
        "4.0 ×10⁶/L is off by a factor of 10 (forgetting the 0.1 mm chamber depth factor, which would falsely classify an abnormal pleocytosis as normal!).",
        "400 ×10⁶/L is off by a factor of 10 too high (mistakenly using a 1:10 dilution factor on an undiluted CSF sample).",
        "7.2 ×10⁶/L mistakenly multiplied 72 by 0.1 instead of dividing by total volume (1.8 µL).",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (PT-4, PT-5, EI-3); ML 7111 Manual Body Fluid Cell Counts & 2026 Canadian SI Automated/Manual Reflex SOP.",
    },
    {
      id: "hm5-q14",
      discipline: "hematology",
      moduleId: "hm-5",
      dacumDomain: "EI",
      dacumCode: "EI-3",
      difficulty: "case",
      stem: "A 67-year-old patient undergoes thoracentesis for a unilateral cloudy pleural effusion. Canadian SI results are: Pleural Total Protein = 44 g/L (Serum Protein = 68 g/L), Pleural LDH = 360 U/L (Serum LDH = 420 U/L; Serum LDH ULN = 220 U/L), and Pleural WBC = 3,800 ×10⁶/L. Applying Light's Criteria, how is this serous fluid classified and what benign lining cell must NOT be mistaken for malignant clumps on cytospin?",
      options: [
        "Transudate (consistent with uncomplicated congestive heart failure); ependymal cells",
        "Transudate (consistent with hepatic cirrhosis); synovial synoviocytes",
        "Exudate (meets all three Light's Criteria: protein ratio 0.65 > 0.5, LDH ratio 0.86 > 0.6, and pleural LDH 360 > 2/3 of 220 U/L); benign reactive mesothelial cells",
        "Chylothorax (defined solely by LDH ratio < 0.6); choroid plexus cells",
      ],
      correctIndex: 2,
      analogyRationale:
        "Apply Light's Criteria cleanly in Canadian SI! ANY ONE of three cutoffs proves an EXUDATE (local capillary inflammation, infection, pneumonia, or malignancy): (1) Fluid:Serum Protein ratio = 44 / 68 = 0.65 (> 0.5 ✓), (2) Fluid:Serum LDH ratio = 360 / 420 = 0.86 (> 0.6 ✓), and (3) Fluid LDH 360 U/L > 2/3 of serum ULN (147 U/L ✓)! On serous fluid cytospin, recognize benign 'fried-egg' reactive MESOTHELIAL lining cells (often showing clear 'window' gaps between adjacent cells) so you never misreport them as malignant clusters!",
      distractorNotes: [
        "Transudates (CHF, cirrhosis, nephrotic syndrome) fail ALL THREE Light's Criteria (protein ratio ≤ 0.5, LDH ratio ≤ 0.6, fluid LDH ≤ 2/3 serum ULN), and ependymal cells line CSF ventricles—not the pleura.",
        "Synoviocytes line joint cavities (synovial fluid), not serous pleural cavities, and these high ratios definitively prove an exudate.",
        "Chylothorax is defined by milky pleural fluid with markedly elevated triglycerides (> 1.24 mmol/L) and chylomicrons, and choroid plexus cells belong to CSF.",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (EI-1, EI-3, PT-10); ML 7111 Serous Fluid Analysis (Light's Criteria & Mesothelial Cytospin); Rodak's Hematology.",
    },
    {
      id: "hm5-q15",
      discipline: "hematology",
      moduleId: "hm-5",
      dacumDomain: "PT",
      dacumCode: "PT-4",
      difficulty: "case",
      stem: "A 58-year-old man presents with an acutely swollen, exquisitely painful first metatarsophalangeal (big toe) joint. Synovial fluid collected in a Sodium Heparin tube shows low viscosity (short string test) and 28,000 ×10⁶/L WBCs (88% neutrophils). Under Compensated Polarized Light Microscopy with a First-Order Red Compensator Plate, intracellular NEEDLE-SHAPED crystals appear bright YELLOW when aligned PARALLEL to the slow axis and BLUE when perpendicular. Which crystal is confirmed, and what diluent MUST BE AVOIDED if performing a manual synovial cell count?",
      options: [
        "Calcium Pyrophosphate Dihydrate (CPPD — Pseudogout, weakly positive birefringence); avoid normal saline diluent",
        "Monosodium Urate (MSU — Gout, strongly NEGATIVE birefringence); NEVER use glacial acetic acid diluent because it precipitates hyaluronic acid into a mucin clot",
        "Cholesterol plates (chronic rheumatoid effusion); avoid hyaluronidase enzyme pretreatment",
        "Talc starch glove powder artifact (Maltese cross); avoid Sodium Heparin collection tubes",
      ],
      correctIndex: 1,
      analogyRationale:
        "Lock in both gold-standard Synovial Fluid CAMLPR pearls! (1) 'Yell-OW! A Negative Needle Paralyzed my Big Toe!': Intracellular NEEDLE-SHAPED crystals glowing bright YELLOW when PARALLEL to the compensator slow axis (blue perpendicular) = MONOSODIUM URATE (MSU), STRONGLY NEGATIVELY birefringent in acute GOUT! (Contrast Pseudogout CPPD: stubby RHOMBOID, WEAKLY POSITIVELY birefringent, BLUE when parallel!). (2) NEVER dilute viscous synovial fluid with acetic acid (Turk's solution) for a manual count because acetic acid precipitates hyaluronic acid into a solid mucin clot—use normal saline or hyaluronidase instead!",
      distractorNotes: [
        "CPPD (Pseudogout) crystals are short stubby RHOMBOIDS showing WEAKLY POSITIVE birefringence (BLUE when parallel to slow axis, YELLOW perpendicular), and normal saline IS the preferred synovial diluent!",
        "Cholesterol crystals appear as flat notched rectangular plates in chronic effusions, and hyaluronidase is actually USED to reduce extreme synovial viscosity before counting.",
        "Starch/talc artifacts form bright Maltese crosses (not intracellular needles), and Sodium Heparin (or plain tube) is the RECOMMENDED tube for synovial crystals (avoid powdered EDTA/oxalate!).",
      ],
      sourceCitation:
        "CAMLPR Hematology DACUM (SC-4, PT-4, PT-5, EI-3); ML 7111 Synovial Fluid Crystals & Manual Diluent Precautions; Rodak's Hematology & Polansky Quick Review Cards.",
    },
  ],
  sources: [
    "CAMLPR Hematology Field-of-Practice DACUM Competency Profile (Feb 2025): SC-1, SC-3, SC-4, SC-7, SC-8, SC-9, PT-3–5, PT-7, PT-9–10, EI-1–6",
    "ML 7111 Clinical Hematology Topic Checklist (Qualitative & Quantitative Non-Malignant Leukocyte Disorders; CSF, Serous & Synovial Body Fluid Analysis)",
    "Polansky Quick Review Cards for Medical Laboratory Science (Leukemoid Reaction vs. CML, Inherited WBC Anomalies, CSF Tubes/Meningitis & Synovial Polarized Crystals)",
    "Rodak's Hematology: Clinical Principles and Applications; Elsevier MLS Review & Harr MLS Review (Converted to 2026 Canadian SI Units ×10⁹/L & ×10⁶/L)",
    "2026 Canadian Clinical Hematology Standards: Molecular BCR::ABL1 (RT-PCR/FISH) Replacing Manual LAP Score, Digital Morphology Glass-Slide Verification (EI-4) & Automated Body-Fluid Channels with Manual Neubauer/Cytospin Reflex Rules",
  ],
};
